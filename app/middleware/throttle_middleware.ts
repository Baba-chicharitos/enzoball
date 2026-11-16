import { createHash } from 'node:crypto'
import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class ThrottleMiddleware {
  async handle({ request, response, auth }: HttpContext, next: NextFn) {
    const key = createHash('sha256')
      .update(`${auth.user?.id ?? request.ip()}:${request.url()}`)
      .digest('hex')
    const { rows } = await db.rawQuery(
      `INSERT INTO rate_limits(key,hits,expires_at) VALUES (?,1,now()+interval '10 minutes')
      ON CONFLICT(key) DO UPDATE SET hits = CASE WHEN rate_limits.expires_at < now() THEN 1 ELSE rate_limits.hits+1 END,
      expires_at = CASE WHEN rate_limits.expires_at < now() THEN now()+interval '10 minutes' ELSE rate_limits.expires_at END RETURNING hits`,
      [key]
    )
    if (rows[0].hits > 20) {
      response.header('Retry-After', '600')
      return response.tooManyRequests('Trop de tentatives. Réessayez dans dix minutes.')
    }
    return next()
  }
}
