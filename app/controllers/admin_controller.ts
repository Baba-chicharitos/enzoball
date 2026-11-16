import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import {
  typeValidator,
  slotValidator,
  noteValidator,
  contentValidator,
  messageValidator,
} from '#validators/coaching'
import { parisToUtc } from '#services/dates'
import DomainError from '#services/domain_error'
import BookingService from '#services/booking_service'
import env from '#start/env'
import vine from '@vinejs/vine'

const cancelValidator = vine.create({ reason: vine.string().trim().minLength(5).maxLength(2000) })
export default class AdminController {
  async page({ inertia, request }: HttpContext) {
    await BookingService.expire()
    const section = request.url().split('/')[2] || 'overview'
    const page = Math.max(1, Math.min(10000, Number(request.input('page', 1)) || 1))
    const services = await db.from('session_types').orderBy('id')
    const contentRows = await db.from('site_contents')
    const contents = Object.fromEntries(contentRows.map((row) => [row.key, row.body]))
    const bookingQuery = db
      .from('bookings as b')
      .join('availability_slots as s', 's.id', 'b.slot_id')
      .join('users as u', 'u.id', 'b.user_id')
      .join('player_profiles as pr', 'pr.id', 'b.player_profile_id')
      .leftJoin('payments as p', 'p.booking_id', 'b.id')
      .select(
        'b.*',
        's.starts_at',
        's.ends_at',
        's.location',
        'u.email',
        'pr.name as player_name',
        'p.status as payment_status'
      )
      .orderBy('s.starts_at', 'desc')
    const status = String(request.input('status', ''))
    const playerId = Number(request.input('player', 0))
    if (Number.isSafeInteger(playerId) && playerId > 0)
      bookingQuery.where('b.player_profile_id', playerId)
    if (
      ['pending_payment', 'confirmed', 'completed', 'cancelled', 'expired', 'paid_review'].includes(
        status
      )
    )
      bookingQuery.where('b.status', status)
    const bookings = ['overview', 'reservations'].includes(section)
      ? await bookingQuery.paginate(page, 30)
      : null
    const slots =
      section === 'disponibilites'
        ? await db
            .from('availability_slots')
            .where('ends_at', '>', new Date())
            .orderBy('starts_at')
            .limit(120)
        : []
    const players =
      section === 'joueurs'
        ? await db
            .from('player_profiles as p')
            .join('users as u', 'u.id', 'p.owner_user_id')
            .select('p.*', 'u.email')
            .orderBy('p.id', 'desc')
            .paginate(page, 30)
        : null
    const notes =
      section === 'reservations'
        ? await db
            .from('session_notes')
            .whereIn('booking_id', bookings?.all().map((b) => b.id) ?? [])
            .orderBy('id', 'desc')
        : []
    const contacts =
      section === 'overview'
        ? await db.from('contact_requests').orderBy('id', 'desc').paginate(page, 20)
        : null
    let stats = null
    if (section === 'overview') {
      const [upcoming, unread, reviews] = await Promise.all([
        db
          .from('bookings as b')
          .join('availability_slots as s', 's.id', 'b.slot_id')
          .where('b.status', 'confirmed')
          .where('s.starts_at', '>', new Date())
          .count('* as n')
          .first(),
        db
          .from('messages as m')
          .join('users as u', 'u.id', 'm.author_id')
          .where('u.role', 'client')
          .whereNull('m.read_at')
          .count('* as n')
          .first(),
        db
          .from('payments')
          .whereIn('status', ['review', 'refund_required'])
          .count('* as n')
          .first(),
      ])
      stats = {
        upcoming: Number(upcoming?.n ?? 0),
        unread: Number(unread?.n ?? 0),
        reviews: Number(reviews?.n ?? 0),
      }
    }
    return inertia.render('admin', {
      section,
      services,
      slots,
      bookings: bookings?.all() ?? [],
      players: players?.all() ?? [],
      notes,
      contacts: contacts?.all() ?? [],
      contents,
      stats,
      page,
      hasMore: !!(bookings?.hasMorePages || players?.hasMorePages || contacts?.hasMorePages),
      status,
    })
  }

  async saveType({ request, response, params, session }: HttpContext) {
    const data = await request.validateUsing(typeValidator)
    if (params.id)
      await db
        .from('session_types')
        .where('id', params.id)
        .firstOrFail()
        .then(() => db.from('session_types').where('id', params.id).update(data))
    else await db.table('session_types').insert(data)
    session.flash(
      'success',
      'Prestation enregistrée. Les prix des réservations existantes sont conservés.'
    )
    return response.redirect('/admin/prestations')
  }

  async saveSlot({ request, response, params, session }: HttpContext) {
    const data = await request.validateUsing(slotValidator)
    const start = parisToUtc(data.starts_at)
    const end = parisToUtc(data.ends_at)
    if (start <= new Date() || end <= start || end.getTime() - start.getTime() > 4 * 3600000)
      throw new DomainError('Choisissez un créneau futur de 4 heures maximum.')
    await db.transaction(async (trx) => {
      await trx.rawQuery('SELECT pg_advisory_xact_lock(710420)')
      if (params.id) {
        await trx.from('availability_slots').where('id', params.id).forUpdate().firstOrFail()
        // Any history makes slot dates immutable, including expired attempts.
        if (await trx.from('bookings').where('slot_id', params.id).first())
          throw new DomainError(
            'Un créneau associé à une réservation ne peut plus être modifié. Créez un autre créneau.'
          )
      }
      const collision = trx
        .from('availability_slots')
        .where('starts_at', '<', end)
        .where('ends_at', '>', start)
      if (params.id) collision.whereNot('id', params.id)
      if (await collision.first())
        throw new DomainError('Ce créneau chevauche un autre horaire du coach.')
      const row = { starts_at: start, ends_at: end, location: data.location, blocked: data.blocked }
      if (params.id) await trx.from('availability_slots').where('id', params.id).update(row)
      else await trx.table('availability_slots').insert(row)
    })
    session.flash('success', 'Disponibilité enregistrée en heure de Paris.')
    return response.redirect('/admin/disponibilites')
  }

  async booking({ request, params, response, session }: HttpContext) {
    if (request.input('action') === 'cancel') {
      const { reason } = await request.validateUsing(cancelValidator)
      await BookingService.cancel(Number(params.id), reason)
    } else if (request.input('action') === 'complete') {
      const updated = await db
        .from('bookings')
        .where('id', params.id)
        .where('status', 'confirmed')
        .whereIn(
          'slot_id',
          db.from('availability_slots').select('id').where('ends_at', '<=', new Date())
        )
        .update({ status: 'completed' })
      if (!updated)
        throw new DomainError('Seule une séance confirmée et terminée peut être marquée réalisée.')
    } else throw new DomainError('Action inconnue.')
    session.flash(
      'success',
      'Réservation mise à jour. Les remboursements éventuels sont à traiter dans Stripe puis à réconcilier.'
    )
    return response.redirect('/admin/reservations')
  }

  async note({ request, auth, params, response }: HttpContext) {
    const data = await request.validateUsing(noteValidator)
    await db.from('bookings').where('id', params.id).firstOrFail()
    await db
      .table('session_notes')
      .insert({ ...data, booking_id: params.id, author_id: auth.getUserOrFail().id })
    return response.redirect('/admin/reservations')
  }

  async content({ request, response, session }: HttpContext) {
    const data = await request.validateUsing(contentValidator)
    if (
      data.key === 'photo_path' &&
      !/^\/images\/[a-zA-Z0-9_/-]+\.(webp|png|jpg|jpeg)$/.test(data.body)
    )
      throw new DomainError(
        'Utilisez un chemin interne /images/… vers une vraie photo fournie et autorisée.'
      )
    await db
      .table('site_contents')
      .insert({ ...data, updated_at: new Date() })
      .onConflict('key')
      .merge()
    session.flash(
      'success',
      'Contenu enregistré. Les textes juridiques nécessitent une validation professionnelle avant publication.'
    )
    return response.redirect().back()
  }

  async messages({ request, inertia, auth }: HttpContext) {
    const conversations = await db
      .from('conversations as c')
      .join('users as u', 'u.id', 'c.client_id')
      .select('c.*', 'u.full_name', 'u.email')
      .orderBy('c.id', 'desc')
    const conversationId = Number(request.input('conversation', conversations[0]?.id)) || null
    const page = Math.max(1, Number(request.input('page', 1)) || 1)
    const messages = conversationId
      ? await db
          .from('messages')
          .where('conversation_id', conversationId)
          .orderBy('id', 'desc')
          .paginate(page, 30)
      : null
    if (conversationId)
      await db
        .from('messages')
        .where('conversation_id', conversationId)
        .whereNot('author_id', auth.getUserOrFail().id)
        .whereNull('read_at')
        .update({ read_at: new Date() })
    return inertia.render('messages', {
      admin: true,
      conversations,
      conversationId,
      messages: messages?.all().reverse() ?? [],
      page,
      hasMore: messages?.hasMorePages ?? false,
    })
  }

  async send({ request, auth, params, response }: HttpContext) {
    const { body } = await request.validateUsing(messageValidator)
    const conversation = await db.from('conversations').where('id', params.id).firstOrFail()
    await db.transaction(async (trx) => {
      await trx
        .table('messages')
        .insert({ conversation_id: conversation.id, author_id: auth.getUserOrFail().id, body })
      const client = await trx.from('users').where('id', conversation.client_id).firstOrFail()
      await trx.table('email_outbox').insert({
        recipient: client.email,
        subject: 'Enzo vous a envoyé un message',
        body: `Votre conversation privée : ${env.get('APP_URL')}/messages`,
      })
    })
    return response.redirect(`/admin/messages?conversation=${conversation.id}`)
  }
}
