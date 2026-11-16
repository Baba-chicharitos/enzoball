import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import { randomUUID } from 'node:crypto'
import BookingService from '#services/booking_service'
import { fixture } from '../helpers.js'

test.group('Autorisations et formulaires', () => {
  test('protège les espaces privés et toutes les écritures admin', async ({ client }) => {
    const guest = await client.get('/admin').redirects(0)
    guest.assertStatus(302)
    guest.assertHeader('location', '/connexion')
    const { user } = await fixture()
    for (const path of [
      '/admin',
      '/admin/prestations',
      '/admin/disponibilites',
      '/admin/joueurs',
      '/admin/messages',
      '/admin/contenus',
      '/admin/reglages',
      '/admin/reservations',
    ]) {
      const response = await client.get(path).loginAs(user)
      response.assertStatus(403)
    }
    for (const path of [
      '/admin/prestations',
      '/admin/disponibilites',
      '/admin/messages/1',
      '/admin/contenus',
      '/admin/reservations/1',
      '/admin/reservations/1/notes',
    ]) {
      const response = await client.post(path).loginAs(user).withCsrfToken().json({})
      response.assertStatus(403)
    }
  })
  test('refuse CSRF absent et valide les champs du profil', async ({ client, assert }) => {
    const { user } = await fixture()
    const csrf = await client
      .post('/profil')
      .loginAs(user)
      .header('accept', 'application/json')
      .json({ name: 'Attaque' })
    csrf.assertStatus(302)
    csrf.assertFlashMessage('error')
    const unchangedProfile = await db
      .from('player_profiles')
      .where('owner_user_id', user.id)
      .firstOrFail()
    assert.equal(unchangedProfile.name, 'Joueur de test')
    const invalid = await client
      .post('/profil')
      .loginAs(user)
      .withCsrfToken()
      .header('accept', 'application/json')
      .json({ name: '', is_minor: false, guardian_confirmed: false })
    invalid.assertStatus(422)
  })
  test('ne révèle pas les séances, notes privées ou messages d’un autre client', async ({
    client,
    assert,
  }) => {
    const first = await fixture()
    const second = await fixture()
    const booking = await BookingService.hold(
      first.user.id,
      first.profile.id,
      first.type.id,
      first.slot.id
    )
    await db.table('session_notes').insert([
      { booking_id: booking.id, author_id: first.user.id, body: 'SECRET_INTERNE', shared: false },
      { booking_id: booking.id, author_id: first.user.id, body: 'PARTAGE_JOUEUR', shared: true },
    ])
    const [conversation] = await db
      .table('conversations')
      .insert({ client_id: first.user.id })
      .returning('*')
    await db.table('messages').insert({
      conversation_id: conversation.id,
      author_id: first.user.id,
      body: 'SECRET_MESSAGE',
    })
    const own = await client.get('/mes-seances').loginAs(first.user).withInertia()
    own.assertStatus(200)
    assert.include(own.text(), 'PARTAGE_JOUEUR')
    assert.notInclude(own.text(), 'SECRET_INTERNE')
    const other = await client
      .get(`/mes-seances?user_id=${first.user.id}`)
      .loginAs(second.user)
      .withInertia()
    other.assertStatus(200)
    assert.notInclude(other.text(), 'PARTAGE_JOUEUR')
    const messages = await client
      .get(`/messages?conversation=${conversation.id}`)
      .loginAs(second.user)
      .withInertia()
    messages.assertStatus(200)
    assert.notInclude(messages.text(), 'SECRET_MESSAGE')
    const send = await client
      .post('/messages')
      .loginAs(second.user)
      .withCsrfToken()
      .json({ body: 'Mon message', conversation_id: conversation.id })
    send.assertStatus(302)
    const forged = await db
      .from('messages')
      .where({ conversation_id: conversation.id, author_id: second.user.id })
      .first()
    assert.isNull(forged)
  })
  test('empêche la réservation du profil appartenant à un autre compte', async ({ assert }) => {
    const first = await fixture()
    const second = await fixture()
    await assert.rejects(() =>
      BookingService.hold(first.user.id, second.profile.id, first.type.id, first.slot.id)
    )
  })
  test('le formulaire contact persiste sans envoi fictif', async ({ client, assert }) => {
    const body = `Demande test ${randomUUID()}`
    const response = await client
      .post('/contact')
      .withCsrfToken()
      .json({ name: 'Contact de test', email: 'test@example.test', body })
    response.assertStatus(302)
    assert.isDefined(await db.from('contact_requests').where('body', body).first())
  })
})
