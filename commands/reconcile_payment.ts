import { BaseCommand, args } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'
import BookingService, { stripeClient } from '#services/booking_service'
import db from '@adonisjs/lucid/services/db'
import type Stripe from 'stripe'

export default class ReconcilePayment extends BaseCommand {
  static commandName = 'payments:reconcile'
  static description =
    'Relire une Checkout Session depuis Stripe et réconcilier son état côté serveur'
  static options: CommandOptions = { startApp: true }
  @args.string({ description: 'ID de réservation à réconcilier' })
  declare bookingId: string
  async run() {
    if (!/^\d+$/.test(this.bookingId) || !Number.isSafeInteger(Number(this.bookingId))) {
      this.logger.error('ID de réservation invalide.')
      this.exitCode = 1
      return
    }
    const payment = await db.from('payments').where('booking_id', this.bookingId).firstOrFail()
    if (!payment.checkout_id) {
      this.logger.error(
        'Aucun ID Checkout enregistré : retrouver la session dans Stripe à l’aide des métadonnées booking_id. Ne pas recréer de paiement.'
      )
      this.exitCode = 1
      return
    }
    const session = await stripeClient().checkout.sessions.retrieve(payment.checkout_id)
    if (session.payment_status !== 'paid' && session.status !== 'expired') {
      this.logger.info('Stripe indique un paiement encore en attente. Aucun statut confirmé.')
      return
    }
    // Explicitly namespaced operational observation, never a fabricated Stripe event ID.
    const observation = {
      id: `reconcile:${session.id}:${session.payment_status}:${session.status}`,
      type:
        session.payment_status === 'paid'
          ? 'checkout.session.completed'
          : 'checkout.session.expired',
      data: { object: session },
    } as unknown as Stripe.Event
    await BookingService.processEvent(observation)
    this.logger.success(
      'État relu depuis Stripe. Consulter la réservation ; tout paiement tardif reste à résoudre manuellement. Les remboursements se vérifient dans Stripe.'
    )
  }
}
