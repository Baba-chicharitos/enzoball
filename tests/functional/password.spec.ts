import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import User from '#models/user'
import { fixture } from '../helpers.js'

test('réinitialisation : lien à usage unique et révocation des anciennes sessions', async ({
  client,
  assert,
}) => {
  const { user } = await fixture()
  const request = await client
    .post('/mot-de-passe-oublie')
    .withCsrfToken()
    .json({ email: user.email })
  request.assertStatus(302)
  const outbox = await db
    .from('email_outbox')
    .where('recipient', user.email)
    .orderBy('id', 'desc')
    .firstOrFail()
  const token = new URL(outbox.body.split(' : ')[1]).searchParams.get('token')
  assert.ok(token)
  const reset = await client.post('/reinitialiser-mot-de-passe').withCsrfToken().json({
    token,
    password: 'new-test-password-long',
    passwordConfirmation: 'new-test-password-long',
  })
  reset.assertStatus(302)
  reset.assertHeader('location', '/connexion')
  const verified = await User.verifyCredentials(user.email, 'new-test-password-long')
  assert.equal(verified.sessionVersion, 1)
  const oldSession = await client.get('/mon-espace').loginAs(user)
  oldSession.assertStatus(302)
  oldSession.assertHeader('location', '/connexion')
  const tokens = await db.from('password_reset_tokens').where('user_id', user.id)
  assert.isEmpty(tokens)
})
