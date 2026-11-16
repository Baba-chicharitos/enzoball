import db from '@adonisjs/lucid/services/db'
import env from '#start/env'
import logger from '@adonisjs/core/services/logger'
import nodemailer from 'nodemailer'

export default class MailService {
  /** Transactional outbox: invoke from a periodic command; never report a log as an email sent. */
  static async deliver() {
    return db.transaction(async (trx) => {
      const messages = await trx
        .from('email_outbox')
        .whereNull('sent_at')
        .orderBy('id')
        .forUpdate()
        .skipLocked()
        .limit(30)
      for (const message of messages) {
        if (env.get('MAIL_TRANSPORT', 'log') === 'smtp') {
          if (!env.get('SMTP_HOST') || !env.get('MAIL_FROM')) throw new Error('SMTP non configuré')
          const transport = nodemailer.createTransport({
            host: env.get('SMTP_HOST'),
            port: env.get('SMTP_PORT', 587),
            secure: env.get('SMTP_PORT') === 465,
            requireTLS: env.get('SMTP_PORT') !== 465,
            auth: env.get('SMTP_USER')
              ? { user: env.get('SMTP_USER'), pass: env.get('SMTP_PASSWORD') }
              : undefined,
          })
          await transport.sendMail({
            from: env.get('MAIL_FROM'),
            to: message.recipient,
            subject: message.subject,
            text: message.body,
            messageId: `<enzoball-outbox-${message.id}@${new URL(env.get('APP_URL')).hostname}>`,
          })
        } else {
          logger.info(
            { outboxId: message.id, subject: message.subject },
            'Email local enregistré, aucun envoi. Consulter email_outbox localement.'
          )
        }
        await trx.from('email_outbox').where('id', message.id).update({ sent_at: new Date() })
      }
      return messages.length
    })
  }
}
