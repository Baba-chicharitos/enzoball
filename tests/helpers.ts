import db from '@adonisjs/lucid/services/db'
import User from '#models/user'
import { randomUUID } from 'node:crypto'

export async function fixture() {
  const user = await User.create({
    fullName: 'Compte de test',
    email: `test-${randomUUID()}@example.test`,
    password: 'test-password-long-enough',
    role: 'client',
  })
  const [profile] = await db
    .table('player_profiles')
    .insert({ owner_user_id: user.id, name: 'Joueur de test' })
    .returning('*')
  const [type] = await db
    .table('session_types')
    .insert({
      name: 'TEST uniquement',
      description: 'Prestation technique isolée de test',
      duration_minutes: 60,
      price_cents: 1234,
      active: true,
    })
    .returning('*')
  const start = Date.now() + 86400000 + Math.floor(Math.random() * 10000000)
  const [slot] = await db
    .table('availability_slots')
    .insert({
      starts_at: new Date(start),
      ends_at: new Date(start + 3600000),
      location: 'Lieu de test uniquement',
    })
    .returning('*')
  return { user, profile, type, slot }
}
