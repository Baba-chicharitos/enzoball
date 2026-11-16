import { BaseCommand } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'
import BookingService from '#services/booking_service'
import MailService from '#services/mail_service'
import db from '@adonisjs/lucid/services/db'

export default class Maintenance extends BaseCommand {
  static commandName = 'coaching:maintain'
  static description = 'Expirer les réservations provisoires et traiter la file des emails'
  static options: CommandOptions = { startApp: true }
  async run() {
    await BookingService.expire()
    await db.from('rate_limits').where('expires_at', '<', new Date()).delete()
    await db.from('password_reset_tokens').where('expires_at', '<', new Date()).delete()
    const count = await MailService.deliver()
    this.logger.info(`${count} notification(s) traitée(s). Le mode log n’envoie aucun email.`)
  }
}
