import { test } from '@japa/runner'
import Stripe from 'stripe'
import env from '#start/env'
import db from '@adonisjs/lucid/services/db'
import BookingService from '#services/booking_service'
import { fixture } from '../helpers.js'
import { randomUUID } from 'node:crypto'

test('webhook HTTP : signature, corps brut et déduplication', async ({ client, assert }) => {
  const oldKey = env.get('STRIPE_SECRET_KEY') ?? ''
  const oldSecret = env.get('STRIPE_WEBHOOK_SECRET') ?? ''
  // Isolated fixture secrets: no calls to Stripe, cannot charge or authenticate a real account.
  const key = 'sk_test_fixture_not_a_real_key'
  const secret = 'whsec_fixture_not_a_real_secret'
  env.set('STRIPE_SECRET_KEY', key)
  env.set('STRIPE_WEBHOOK_SECRET', secret)
  try {
    const { user, profile, type, slot } = await fixture()
    const booking = await BookingService.hold(user.id, profile.id, type.id, slot.id)
    const event = {
      id: `evt_test_${randomUUID()}`,
      type: 'checkout.session.completed',
      data: {
        object: {
          id: `cs_test_${booking.id}`,
          client_reference_id: String(booking.id),
          metadata: { booking_id: String(booking.id) },
          amount_total: booking.price_cents,
          currency: 'eur',
          payment_status: 'paid',
        },
      },
    }
    const stripe = new Stripe(key)
    const signature = stripe.webhooks.generateTestHeaderString({
      payload: JSON.stringify(event),
      secret,
    })
    const invalid = await client
      .post('/stripe/webhook')
      .header('stripe-signature', 't=1,v1=invalid')
      .json(event)
    invalid.assertStatus(400)
    const unchanged = await db.from('bookings').where('id', booking.id).firstOrFail()
    assert.equal(unchanged.status, 'pending_payment')
    for (let i = 0; i < 2; i++) {
      const valid = await client
        .post('/stripe/webhook')
        .header('stripe-signature', signature)
        .json(event)
      valid.assertStatus(200)
    }
    const confirmed = await db.from('bookings').where('id', booking.id).firstOrFail()
    assert.equal(confirmed.status, 'confirmed')
    const events = await db.from('processed_stripe_events').where('id', event.id)
    assert.lengthOf(events, 1)
  } finally {
    env.set('STRIPE_SECRET_KEY', oldKey)
    env.set('STRIPE_WEBHOOK_SECRET', oldSecret)
  }
})
