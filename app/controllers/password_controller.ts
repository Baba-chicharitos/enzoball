import { randomBytes, createHash } from 'node:crypto'
import type { HttpContext } from '@adonisjs/core/http'
import vine from '@vinejs/vine'
import db from '@adonisjs/lucid/services/db'
import User from '#models/user'
import env from '#start/env'
import DomainError from '#services/domain_error'

const requestValidator = vine.create({
  email: vine.string().email().normalizeEmail().maxLength(254),
})
const resetValidator = vine.create({
  token: vine.string().regex(/^[a-f0-9]{64}$/),
  password: vine.string().minLength(12).maxLength(128),
  passwordConfirmation: vine.string().sameAs('password'),
})
export default class PasswordController {
  async create({ inertia, request }: HttpContext) {
    return inertia.render('auth/form', {
      mode: request.url() === '/mot-de-passe-oublie' ? 'forgot' : 'reset',
      token: String(request.input('token', '')),
    })
  }
  async request({ request, response, session }: HttpContext) {
    const { email } = await request.validateUsing(requestValidator)
    const user = await User.findBy('email', email)
    if (user) {
      const token = randomBytes(32).toString('hex')
      await db.transaction(async (trx) => {
        await trx.from('users').where('id', user.id).forUpdate().first()
        await trx.from('password_reset_tokens').where('user_id', user.id).delete()
        await trx.table('password_reset_tokens').insert({
          digest: createHash('sha256').update(token).digest('hex'),
          user_id: user.id,
          expires_at: new Date(Date.now() + 30 * 60000),
        })
        await trx.table('email_outbox').insert({
          recipient: email,
          subject: 'Réinitialiser votre mot de passe ENZOBALL',
          body: `Lien valable 30 minutes : ${env.get('APP_URL')}/reinitialiser-mot-de-passe?token=${token}`,
        })
      })
    }
    session.flash(
      'success',
      'Si ce compte existe, une demande de réinitialisation a été enregistrée. En local, aucun courriel réel n’est envoyé.'
    )
    return response.redirect('/mot-de-passe-oublie')
  }
  async reset({ request, response, session }: HttpContext) {
    const data = await request.validateUsing(resetValidator)
    await db.transaction(async (trx) => {
      const token = await trx
        .from('password_reset_tokens')
        .where('digest', createHash('sha256').update(data.token).digest('hex'))
        .forUpdate()
        .first()
      if (!token || new Date(token.expires_at) <= new Date())
        throw new DomainError('Ce lien est expiré ou a déjà été utilisé.')
      const user = await User.findOrFail(token.user_id, { client: trx })
      user.password = data.password
      user.sessionVersion += 1
      await user.save()
      await trx.from('password_reset_tokens').where('user_id', user.id).delete()
    })
    session.flash('success', 'Mot de passe modifié. Vous pouvez vous connecter.')
    return response.redirect('/connexion')
  }
}
