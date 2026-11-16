import db from '@adonisjs/lucid/services/db'
import env from '#start/env'
import DomainError from '#services/domain_error'
import Stripe from 'stripe'

export function stripeClient() {
  const key = env.get('STRIPE_SECRET_KEY')
  if (!key) throw new DomainError('Paiement non configuré en environnement local.', 503)
  if (env.get('NODE_ENV') !== 'production' && !key.startsWith('sk_test_'))
    throw new DomainError('Seules les clés Stripe de test sont acceptées hors production.', 503)
  return new Stripe(key)
}

export default class BookingService {
  static async expire() {
    await db
      .from('bookings')
      .where('status', 'pending_payment')
      .where('hold_expires_at', '<=', new Date())
      .update({ status: 'expired' })
  }

  static async hold(userId: number, profileId: number, typeId: number, slotId: number) {
    return db.transaction(async (trx) => {
      const slot = await trx.from('availability_slots').where('id', slotId).forUpdate().first()
      if (!slot || slot.blocked || new Date(slot.starts_at).getTime() <= Date.now() + 35 * 60000)
        throw new DomainError('Ce créneau n’est plus disponible.')
      await trx
        .from('bookings')
        .where('slot_id', slotId)
        .where('status', 'pending_payment')
        .where('hold_expires_at', '<=', new Date())
        .update({ status: 'expired' })
      const occupied = await trx
        .from('bookings')
        .where('slot_id', slotId)
        .whereIn('status', ['pending_payment', 'confirmed', 'completed'])
        .first()
      if (occupied)
        throw new DomainError('Ce créneau vient d’être réservé. Choisissez un autre horaire.', 409)
      const profile = await trx
        .from('player_profiles')
        .where({ id: profileId, owner_user_id: userId })
        .first()
      if (!profile) throw new DomainError('Complétez votre profil joueur avant de réserver.', 403)
      if (profile.is_minor && (!env.get('MINORS_ENABLED', false) || !profile.guardian_confirmed))
        throw new DomainError('Les réservations pour mineurs ne sont pas ouvertes.')
      const type = await trx.from('session_types').where({ id: typeId, active: true }).first()
      if (
        !type ||
        new Date(slot.ends_at).getTime() - new Date(slot.starts_at).getTime() <
          type.duration_minutes * 60000
      )
        throw new DomainError('Prestation incompatible avec ce créneau.')
      const [booking] = await trx
        .table('bookings')
        .insert({
          user_id: userId,
          player_profile_id: profileId,
          session_type_id: typeId,
          slot_id: slotId,
          title: type.name,
          price_cents: type.price_cents,
          status: 'pending_payment',
          hold_expires_at: new Date(Date.now() + 35 * 60000),
        })
        .returning('*')
      await trx
        .table('payments')
        .insert({ booking_id: booking.id, amount_cents: booking.price_cents })
      return booking
    })
  }

  static async checkout(bookingId: number, email: string) {
    const booking = await db.from('bookings').where('id', bookingId).firstOrFail()
    const session = await stripeClient().checkout.sessions.create(
      {
        mode: 'payment',
        allowed_payment_method_types: ['card'],
        customer_email: email,
        client_reference_id: String(booking.id),
        metadata: { booking_id: String(booking.id) },
        expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: 'eur',
              unit_amount: booking.price_cents,
              product_data: { name: booking.title },
            },
          },
        ],
        success_url: `${env.get('APP_URL')}/paiement/retour`,
        cancel_url: `${env.get('APP_URL')}/paiement/annule`,
      },
      { idempotencyKey: `booking-${booking.id}` }
    )
    await db.from('payments').where('booking_id', booking.id).update({ checkout_id: session.id })
    return session.url!
  }

  static async processEvent(event: Stripe.Event) {
    const accepted = [
      'checkout.session.completed',
      'checkout.session.async_payment_succeeded',
      'checkout.session.async_payment_failed',
      'checkout.session.expired',
    ]
    if (!accepted.includes(event.type)) return
    const session = event.data.object as Stripe.Checkout.Session
    await db.transaction(async (trx) => {
      // Serialized event ID, then slot, then booking: consistent locking on all state changes.
      await trx.rawQuery('SELECT pg_advisory_xact_lock(hashtext(?))', [event.id])
      if (await trx.from('processed_stripe_events').where('id', event.id).first()) return
      const bookingId = Number(session.metadata?.booking_id)
      const original = Number.isSafeInteger(bookingId)
        ? await trx.from('bookings').where('id', bookingId).first()
        : null
      if (!original) throw new DomainError('Réservation webhook inconnue.', 409)
      await trx.from('availability_slots').where('id', original.slot_id).forUpdate().first()
      const booking = await trx.from('bookings').where('id', bookingId).forUpdate().firstOrFail()
      const payment = await trx
        .from('payments')
        .where('booking_id', bookingId)
        .forUpdate()
        .firstOrFail()
      // The callback can race the checkout response; recover only with matching server metadata/reference/amount.
      if (
        (payment.checkout_id && payment.checkout_id !== session.id) ||
        session.client_reference_id !== String(bookingId) ||
        session.amount_total !== payment.amount_cents ||
        session.currency !== 'eur'
      ) {
        throw new DomainError('Données Stripe incohérentes.', 409)
      }
      if (
        session.payment_status === 'paid' &&
        ['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(
          event.type
        )
      ) {
        if (!['paid', 'review', 'refund_required'].includes(payment.status)) {
          const valid =
            booking.status === 'pending_payment' && new Date(booking.hold_expires_at) > new Date()
          await trx
            .from('bookings')
            .where('id', bookingId)
            .update({ status: valid ? 'confirmed' : 'paid_review' })
          await trx
            .from('payments')
            .where('id', payment.id)
            .update({
              checkout_id: session.id,
              intent_id: typeof session.payment_intent === 'string' ? session.payment_intent : null,
              status: valid ? 'paid' : 'review',
            })
          const user = await trx.from('users').where('id', booking.user_id).firstOrFail()
          await trx.table('email_outbox').insert({
            recipient: user.email,
            subject: valid
              ? 'Votre réservation ENZOBALL est confirmée'
              : 'Votre paiement nécessite une vérification',
            body: valid
              ? `Votre séance ${booking.title} est confirmée. Retrouvez les détails dans ${env.get('APP_URL')}/mes-seances.`
              : 'Le paiement est arrivé après expiration ou annulation. Contactez le coach pour résolution ou remboursement. La séance n’est pas confirmée.',
          })
        }
      } else if (
        ['checkout.session.expired', 'checkout.session.async_payment_failed'].includes(
          event.type
        ) &&
        payment.status === 'pending'
      ) {
        await trx
          .from('payments')
          .where('id', payment.id)
          .update({
            checkout_id: session.id,
            status: event.type.endsWith('expired') ? 'expired' : 'failed',
          })
        await trx
          .from('bookings')
          .where('id', bookingId)
          .where('status', 'pending_payment')
          .update({ status: 'expired' })
      }
      await trx.table('processed_stripe_events').insert({ id: event.id, type: event.type })
    })
  }

  static async cancel(id: number, reason: string) {
    await db.transaction(async (trx) => {
      const original = await trx.from('bookings').where('id', id).firstOrFail()
      await trx.from('availability_slots').where('id', original.slot_id).forUpdate().first()
      const booking = await trx.from('bookings').where('id', id).forUpdate().firstOrFail()
      if (!['pending_payment', 'confirmed', 'paid_review'].includes(booking.status))
        throw new DomainError('Cette réservation ne peut plus être annulée.')
      await trx
        .from('bookings')
        .where('id', id)
        .update({ status: 'cancelled', cancellation_reason: reason })
      await trx
        .from('payments')
        .where('booking_id', id)
        .whereIn('status', ['paid', 'review'])
        .update({ status: 'refund_required' })
      const user = await trx.from('users').where('id', booking.user_id).firstOrFail()
      await trx.table('email_outbox').insert({
        recipient: user.email,
        subject: 'Annulation de votre séance ENZOBALL',
        body: `${reason}\nUn éventuel remboursement sera traité par le coach selon les conditions applicables. Aucune confirmation de remboursement automatique.`,
      })
    })
  }
}
