import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import env from '#start/env'
import { profileValidator, messageValidator } from '#validators/coaching'
import DomainError from '#services/domain_error'
import BookingService from '#services/booking_service'

export default class PlayerController {
  async page({ auth, inertia, request }: HttpContext) {
    const user = auth.getUserOrFail()
    await BookingService.expire()
    const profile = await db.from('player_profiles').where('owner_user_id', user.id).first()
    const bookings = await db
      .from('bookings as b')
      .join('availability_slots as s', 's.id', 'b.slot_id')
      .leftJoin('payments as p', 'p.booking_id', 'b.id')
      .where('b.user_id', user.id)
      .select('b.*', 's.starts_at', 's.ends_at', 's.location', 'p.status as payment_status')
      .orderBy('s.starts_at', 'desc')
    const notes = await db
      .from('session_notes')
      .whereIn(
        'booking_id',
        bookings.map((b) => b.id)
      )
      .where('shared', true)
      .orderBy('id', 'desc')
    const conversation = await db.from('conversations').where('client_id', user.id).first()
    const unread = conversation
      ? await db
          .from('messages')
          .where('conversation_id', conversation.id)
          .whereNot('author_id', user.id)
          .whereNull('read_at')
          .count('* as total')
          .first()
      : null
    return inertia.render('player', {
      section: request.url().slice(1),
      profile: profile ?? null,
      bookings,
      notes,
      unread: Number(unread?.total ?? 0),
      minorsEnabled: env.get('MINORS_ENABLED', false),
    })
  }

  async profile({ auth, request, response, session }: HttpContext) {
    const data = await request.validateUsing(profileValidator)
    if (data.is_minor && (!env.get('MINORS_ENABLED', false) || !data.guardian_confirmed))
      throw new DomainError(
        'L’accueil des mineurs n’est pas activé. Un représentant légal est requis.'
      )
    const row = {
      ...data,
      position: data.position ?? '',
      level: data.level ?? '',
      goals: data.goals ?? '',
      club: data.club ?? '',
      owner_user_id: auth.getUserOrFail().id,
      updated_at: new Date(),
    }
    await db.table('player_profiles').insert(row).onConflict('owner_user_id').merge()
    session.flash('success', 'Votre profil sportif a été mis à jour.')
    return response.redirect('/profil')
  }

  async messages({ auth, inertia, request }: HttpContext) {
    const user = auth.getUserOrFail()
    const conversation = await db.from('conversations').where('client_id', user.id).first()
    const page = Math.max(1, Math.min(10000, Number(request.input('page', 1)) || 1))
    const messages = conversation
      ? await db
          .from('messages')
          .where('conversation_id', conversation.id)
          .orderBy('id', 'desc')
          .paginate(page, 30)
      : null
    if (conversation)
      await db
        .from('messages')
        .where('conversation_id', conversation.id)
        .whereNot('author_id', user.id)
        .whereNull('read_at')
        .update({ read_at: new Date() })
    return inertia.render('messages', {
      messages: messages?.all().reverse() ?? [],
      page,
      hasMore: messages?.hasMorePages ?? false,
      conversationId: conversation?.id ?? null,
      admin: false,
      conversations: [],
    })
  }

  async send({ auth, request, response }: HttpContext) {
    const { body } = await request.validateUsing(messageValidator)
    const user = auth.getUserOrFail()
    await db.transaction(async (trx) => {
      await trx
        .table('conversations')
        .insert({ client_id: user.id })
        .onConflict('client_id')
        .ignore()
      const conversation = await trx.from('conversations').where('client_id', user.id).firstOrFail()
      await trx
        .table('messages')
        .insert({ conversation_id: conversation.id, author_id: user.id, body })
      if (env.get('COACH_EMAIL'))
        await trx.table('email_outbox').insert({
          recipient: env.get('COACH_EMAIL')!,
          subject: 'Nouveau message ENZOBALL',
          body: `Un message privé vous attend : ${env.get('APP_URL')}/admin/messages`,
        })
    })
    return response.redirect('/messages')
  }
}
