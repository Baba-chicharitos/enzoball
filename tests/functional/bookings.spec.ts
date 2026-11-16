import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import BookingService from '#services/booking_service'
import type Stripe from 'stripe'
import { randomUUID } from 'node:crypto'
import { fixture } from '../helpers.js'

function event(
  booking: { id: number; price_cents: number },
  type = 'checkout.session.completed',
  changes: Record<string, unknown> = {}
): Stripe.Event {
  return {
    id: `evt_test_${randomUUID()}`,
    type,
    data: {
      object: {
        id: `cs_test_${booking.id}`,
        client_reference_id: String(booking.id),
        metadata: { booking_id: String(booking.id) },
        amount_total: booking.price_cents,
        currency: 'eur',
        payment_status: 'paid',
        payment_intent: 'pi_test_isolated',
        ...changes,
      },
    },
  } as unknown as Stripe.Event
}
test.group('Réservation atomique et paiements', () => {
  test('une seule réservation réussit sur deux demandes concurrentes', async ({ assert }) => {
    const { user, profile, type, slot } = await fixture()
    const results = await Promise.allSettled([
      BookingService.hold(user.id, profile.id, type.id, slot.id),
      BookingService.hold(user.id, profile.id, type.id, slot.id),
    ])
    assert.equal(results.filter((r) => r.status === 'fulfilled').length, 1)
    assert.equal(results.filter((r) => r.status === 'rejected').length, 1)
  })
  test('libère un hold expiré et refuse les créneaux passés/bloqués', async ({ assert }) => {
    const { user, profile, type, slot } = await fixture()
    const first = await BookingService.hold(user.id, profile.id, type.id, slot.id)
    await db
      .from('bookings')
      .where('id', first.id)
      .update({ hold_expires_at: new Date(Date.now() - 1000) })
    const next = await BookingService.hold(user.id, profile.id, type.id, slot.id)
    assert.notEqual(first.id, next.id)
    const other = await fixture()
    await db.from('availability_slots').where('id', other.slot.id).update({ blocked: true })
    await assert.rejects(() =>
      BookingService.hold(other.user.id, other.profile.id, other.type.id, other.slot.id)
    )
    await db
      .from('availability_slots')
      .where('id', other.slot.id)
      .update({
        blocked: false,
        starts_at: new Date(Date.now() - 7200000),
        ends_at: new Date(Date.now() - 3600000),
      })
    await assert.rejects(() =>
      BookingService.hold(other.user.id, other.profile.id, other.type.id, other.slot.id)
    )
  })
  test('webhook payé idempotent et emails uniques, échec tardif sans dégradation', async ({
    assert,
  }) => {
    const { user, profile, type, slot } = await fixture()
    const booking = await BookingService.hold(user.id, profile.id, type.id, slot.id)
    const paid = event(booking)
    await Promise.all([BookingService.processEvent(paid), BookingService.processEvent(paid)])
    const row = await db.from('bookings').where('id', booking.id).firstOrFail()
    assert.equal(row.status, 'confirmed')
    const events = await db.from('processed_stripe_events').where('id', paid.id)
    assert.lengthOf(events, 1)
    const emails = await db.from('email_outbox').where('recipient', user.email)
    assert.lengthOf(emails, 1)
    await BookingService.processEvent(
      event(booking, 'checkout.session.async_payment_failed', { payment_status: 'unpaid' })
    )
    assert.equal(await bookingStatus(booking.id), 'confirmed')
  })
  test('un montant erroné et un événement échoué ne confirment jamais la séance', async ({
    assert,
  }) => {
    const { user, profile, type, slot } = await fixture()
    const booking = await BookingService.hold(user.id, profile.id, type.id, slot.id)
    await assert.rejects(() =>
      BookingService.processEvent(event(booking, 'checkout.session.completed', { amount_total: 1 }))
    )
    assert.equal(await bookingStatus(booking.id), 'pending_payment')
    await BookingService.processEvent(
      event(booking, 'checkout.session.async_payment_failed', { payment_status: 'unpaid' })
    )
    assert.equal(await bookingStatus(booking.id), 'expired')
  })
  test('un paiement tardif passe en résolution sans prendre le créneau réattribué', async ({
    assert,
  }) => {
    const { user, profile, type, slot } = await fixture()
    const old = await BookingService.hold(user.id, profile.id, type.id, slot.id)
    await db
      .from('bookings')
      .where('id', old.id)
      .update({ hold_expires_at: new Date(Date.now() - 1000) })
    const next = await BookingService.hold(user.id, profile.id, type.id, slot.id)
    await BookingService.processEvent(event(old))
    assert.equal(await bookingStatus(old.id), 'paid_review')
    assert.equal(await bookingStatus(next.id), 'pending_payment')
    assert.equal(await paymentStatus(old.id), 'review')
  })
  test('annulation payée requiert remboursement, retour navigateur sans confirmation', async ({
    client,
    assert,
  }) => {
    const { user, profile, type, slot } = await fixture()
    const booking = await BookingService.hold(user.id, profile.id, type.id, slot.id)
    const response = await client.get('/paiement/retour').loginAs(user).withInertia()
    response.assertStatus(200)
    assert.equal(await bookingStatus(booking.id), 'pending_payment')
    await BookingService.processEvent(event(booking))
    await BookingService.cancel(booking.id, 'Annulation isolée de test')
    assert.equal(await paymentStatus(booking.id), 'refund_required')
  })
})

async function bookingStatus(id: number) {
  const row = await db.from('bookings').where('id', id).firstOrFail()
  return row.status
}
async function paymentStatus(id: number) {
  const row = await db.from('payments').where('booking_id', id).firstOrFail()
  return row.status
}
