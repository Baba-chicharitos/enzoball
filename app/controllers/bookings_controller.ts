import type { HttpContext } from '@adonisjs/core/http'
import env from '#start/env'
import BookingService, { stripeClient } from '#services/booking_service'
import { bookingValidator } from '#validators/coaching'
import DomainError from '#services/domain_error'
import { bookingsOpen } from '#services/launch_readiness'

export default class BookingsController {
  async store({ auth, request, inertia }: HttpContext) {
    if (!(await bookingsOpen()))
      throw new DomainError('Les réservations ne sont pas encore ouvertes.', 503)
    stripeClient()
    const data = await request.validateUsing(bookingValidator)
    const user = auth.getUserOrFail()
    const booking = await BookingService.hold(
      user.id,
      data.profile_id,
      data.session_type_id,
      data.slot_id
    )
    // Uncertain network result keeps the hold: a real Stripe session may already exist.
    // It expires server-side; do not free the slot on an ambiguous network error.
    try {
      const url = await BookingService.checkout(booking.id, user.email)
      return inertia.location(url)
    } catch {
      throw new DomainError(
        'Le paiement n’a pas pu être ouvert. Consultez vos séances avant de réessayer : votre réservation provisoire expire dans 35 minutes maximum. Aucun paiement n’est confirmé ici.',
        503
      )
    }
  }

  async webhook({ request, response }: HttpContext) {
    const secret = env.get('STRIPE_WEBHOOK_SECRET')
    if (!secret) return response.serviceUnavailable({ error: 'Webhook non configuré' })
    const raw = request.raw()
    if (!raw) return response.badRequest({ error: 'Corps brut requis' })
    let event
    try {
      event = stripeClient().webhooks.constructEvent(
        raw,
        request.header('stripe-signature') ?? '',
        secret
      )
    } catch {
      return response.badRequest({ error: 'Signature Stripe invalide' })
    }
    await BookingService.processEvent(event)
    return response.ok({ received: true })
  }
}
