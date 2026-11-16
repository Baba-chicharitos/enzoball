import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

/**
 * Silent auth middleware can be used as a global middleware to silent check
 * if the user is logged-in or not.
 *
 * The request continues as usual, even when the user is not logged-in.
 */
export default class SilentAuthMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    ctx.response.header('Referrer-Policy', 'same-origin')
    if (ctx.request.url() === '/reinitialiser-mot-de-passe')
      ctx.response.header('Referrer-Policy', 'no-referrer')
    await ctx.auth.check()
    if (ctx.auth.user) ctx.response.header('Cache-Control', 'private, no-store')
    if (ctx.auth.user && ctx.session.get('authVersion', 0) !== ctx.auth.user.sessionVersion) {
      await ctx.auth.use('web').logout()
      ctx.session.flash('error', 'Votre session a expiré. Reconnectez-vous.')
    }

    return next()
  }
}
