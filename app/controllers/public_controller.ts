import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import env from '#start/env'
import { contactValidator } from '#validators/coaching'
import BookingService from '#services/booking_service'
import { bookingsOpen } from '#services/launch_readiness'

export default class PublicController {
  async page({ request, inertia, auth }: HttpContext) {
    const page = request.url().slice(1) || 'home'
    const contentRows = await db.from('site_contents')
    const contents = Object.fromEntries(contentRows.map((row) => [row.key, row.body]))
    const services = await db.from('session_types').where('active', true).orderBy('id')
    if (page === 'reserver') {
      await BookingService.expire()
      const slots = await db
        .from('availability_slots')
        .where('blocked', false)
        .where('starts_at', '>', new Date(Date.now() + 35 * 60000))
        .whereNotIn(
          'id',
          db
            .from('bookings')
            .select('slot_id')
            .whereIn('status', ['pending_payment', 'confirmed', 'completed'])
        )
        .orderBy('starts_at')
        .limit(120)
      const profile = auth.user
        ? await db.from('player_profiles').where('owner_user_id', auth.user.id).first()
        : null
      return inertia.render('booking', {
        services,
        slots,
        profile: profile ?? null,
        enabled: await bookingsOpen(),
        stripeReady: !!env.get('STRIPE_SECRET_KEY'),
        contents,
        selectedServiceId: Number(request.input('prestation', services[0]?.id ?? 0)),
      })
    }
    return inertia.render('public', { page, services, contents })
  }

  async contact({ request, response, session }: HttpContext) {
    const data = await request.validateUsing(contactValidator)
    if (!data.website) {
      await db.transaction(async (trx) => {
        await trx
          .table('contact_requests')
          .insert({ name: data.name, email: data.email, body: data.body })
        if (env.get('COACH_EMAIL'))
          await trx.table('email_outbox').insert({
            recipient: env.get('COACH_EMAIL')!,
            subject: 'Nouvelle demande ENZOBALL',
            body: `${data.name} (${data.email})\n${data.body}`,
          })
      })
    }
    session.flash(
      'success',
      'Votre demande a été enregistrée. Enzo pourra la consulter dans son espace.'
    )
    return response.redirect('/contact')
  }
}
