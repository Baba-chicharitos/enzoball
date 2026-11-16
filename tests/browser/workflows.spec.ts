import { test } from '@japa/runner'
import { randomUUID } from 'node:crypto'
import db from '@adonisjs/lucid/services/db'
import { fixture } from '../helpers.js'

test('inscription, profil, message et déconnexion via les vrais formulaires', async ({
  visit,
  assert,
}) => {
  const email = `browser-${randomUUID()}@example.test`
  const page = await visit('/inscription', { waitUntil: 'networkidle' })
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.getByLabel('Votre nom complet').fill('Adulte de test')
  await page.getByLabel('Adresse email', { exact: true }).fill(email)
  await page.getByLabel('Mot de passe', { exact: true }).fill('test-password-long-enough')
  await page.getByLabel('Confirmer le mot de passe').fill('test-password-long-enough')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Créer mon compte' }).click()
  await page.waitForURL('**/mon-espace')
  await page.getByRole('link', { name: 'Mon profil', exact: true }).click()
  await page.getByLabel('Prénom et nom du joueur bénéficiaire').fill('Bénéficiaire de test')
  await page.getByLabel('Poste préféré').fill('Milieu')
  await page.getByLabel('Niveau déclaré').fill('Loisir')
  await page.getByLabel('Vos objectifs').fill('Améliorer le contrôle et la passe')
  await page.getByRole('button', { name: 'Enregistrer mon profil' }).click()
  await page.getByRole('status').filter({ hasText: 'mis à jour' }).waitFor()
  const user = await db.from('users').where('email', email).firstOrFail()
  const profile = await db.from('player_profiles').where('owner_user_id', user.id).firstOrFail()
  assert.equal(profile.name, 'Bénéficiaire de test')
  await page.getByRole('link', { name: 'Conversation', exact: true }).click()
  await page.getByLabel('Votre message', { exact: true }).fill('Message navigateur de test')
  await page.getByRole('button', { name: 'Envoyer le message' }).click()
  await page.getByText('Message navigateur de test', { exact: true }).waitFor()
  await page.getByRole('button', { name: 'Déconnexion', exact: true }).click()
  await page.waitForURL('**/connexion')
  assert.deepEqual(errors, [])
})

test('un coach peut lire les écrans admin et créer une prestation', async ({
  browserContext,
  assert,
}) => {
  const { user } = await fixture()
  user.role = 'admin'
  await user.save()
  const context = browserContext
  await context.loginAs(user)
  const page = await context.visit('/admin', { waitUntil: 'networkidle' })
  for (const label of [
    'Disponibilités',
    'Prestations',
    'Réservations',
    'Joueurs',
    'Messages',
    'Contenus',
    'Réglages',
  ]) {
    await page
      .getByRole('navigation', { name: 'Administration' })
      .getByRole('link', { name: label, exact: true })
      .click()
    await page.waitForLoadState('networkidle')
    assert.ok(await page.locator('h1').innerText())
  }
  await page
    .getByRole('navigation', { name: 'Administration' })
    .getByRole('link', { name: 'Prestations', exact: true })
    .click()
  const form = page
    .locator('form')
    .filter({ has: page.getByRole('heading', { name: 'Nouvelle prestation' }) })
  const title = `TEST navigateur ${randomUUID()}`
  await form.getByLabel('Nom', { exact: true }).fill(title)
  await form.getByLabel('Description').fill('Prestation isolée en base de test uniquement')
  await form.getByLabel('Prix TTC en centimes').fill('1234')
  await form.getByRole('button', { name: 'Enregistrer la prestation' }).click()
  await page.getByRole('status').filter({ hasText: 'Prestation enregistrée' }).waitFor()
  const service = await db.from('session_types').where('name', title).firstOrFail()
  assert.equal(service.price_cents, 1234)
  assert.isFalse(service.active)
  await context.close()
})
