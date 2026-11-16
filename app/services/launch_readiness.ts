import db from '@adonisjs/lucid/services/db'
import env from '#start/env'

export async function bookingsOpen() {
  if (
    !env.get('BOOKINGS_ENABLED', false) ||
    !env.get('PROFESSIONAL_REVIEW_CONFIRMED', false) ||
    !env.get('LEGAL_REVIEW_CONFIRMED', false)
  )
    return false
  const rows = await db
    .from('site_contents')
    .whereIn('key', ['cgv', 'mentions-legales', 'confidentialite'])
    .whereRaw('length(trim(body)) > 0')
  return rows.length === 3
}
