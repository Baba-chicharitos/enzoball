import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'
import env from '#start/env'

const Public = () => import('#controllers/public_controller')
const Player = () => import('#controllers/player_controller')
const Admin = () => import('#controllers/admin_controller')
const Booking = () => import('#controllers/bookings_controller')
const Password = () => import('#controllers/password_controller')
const Session = () => import('#controllers/session_controller')
const Account = () => import('#controllers/new_account_controller')

for (const path of [
  '/',
  '/enzo',
  '/methode',
  '/seances',
  '/reserver',
  '/contact',
  '/faq',
  '/mentions-legales',
  '/confidentialite',
  '/cgv',
  '/paiement/retour',
  '/paiement/annule',
])
  router
    .get(path, [Public, 'page'])
    .as(path === '/' ? 'home' : `public.${path.slice(1).replaceAll('/', '_').replaceAll('-', '_')}`)
router.post('/contact', [Public, 'contact']).as('public.send_contact').use(middleware.throttle())
router.post('/stripe/webhook', [Booking, 'webhook'])
router.get('/robots.txt', ({ response }) =>
  response
    .type('text/plain')
    .send(
      'User-agent: *\nDisallow: /admin\nDisallow: /mon-espace\nDisallow: /profil\nDisallow: /messages\nDisallow: /mes-seances\nDisallow: /paiement/\n'
    )
)
router.get('/sitemap.xml', ({ response }) => {
  const origin = new URL(env.get('APP_URL')).origin
  const paths = ['/', '/enzo', '/methode', '/seances', '/reserver', '/contact', '/faq']
  return response
    .type('application/xml')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${origin}${path}</loc></url>`).join('')}</urlset>`
    )
})

router
  .group(() => {
    router.get('/connexion', [Session, 'create'])
    router.post('/connexion', [Session, 'store']).use(middleware.throttle())
    router.get('/inscription', [Account, 'create'])
    router.post('/inscription', [Account, 'store']).use(middleware.throttle())
    router.get('/mot-de-passe-oublie', [Password, 'create']).as('password.forgot')
    router.post('/mot-de-passe-oublie', [Password, 'request']).use(middleware.throttle())
    router.get('/reinitialiser-mot-de-passe', [Password, 'create']).as('password.reset_form')
    router.post('/reinitialiser-mot-de-passe', [Password, 'reset']).use(middleware.throttle())
  })
  .use(middleware.guest())

router
  .group(() => {
    router.post('/deconnexion', [Session, 'destroy'])
    for (const path of ['/mon-espace', '/mes-seances', '/profil'])
      router.get(path, [Player, 'page']).as(`player.${path.slice(1).replaceAll('-', '_')}`)
    router.post('/profil', [Player, 'profile'])
    router.get('/messages', [Player, 'messages'])
    router.post('/messages', [Player, 'send']).use(middleware.throttle())
    router.post('/reservations', [Booking, 'store']).use(middleware.throttle())
  })
  .use(middleware.auth())

router
  .group(() => {
    router.get('/messages', [Admin, 'messages'])
    router.post('/messages/:id', [Admin, 'send']).use(middleware.throttle())
    router.get('/', [Admin, 'page']).as('admin.overview')
    for (const section of [
      'disponibilites',
      'prestations',
      'reservations',
      'joueurs',
      'contenus',
      'reglages',
    ])
      router.get(`/${section}`, [Admin, 'page']).as(`admin.${section}`)
    router.post('/prestations', [Admin, 'saveType']).as('admin.create_type')
    router.post('/prestations/:id', [Admin, 'saveType']).as('admin.update_type')
    router.post('/disponibilites', [Admin, 'saveSlot']).as('admin.create_slot')
    router.post('/disponibilites/:id', [Admin, 'saveSlot']).as('admin.update_slot')
    router.post('/reservations/:id', [Admin, 'booking'])
    router.post('/reservations/:id/notes', [Admin, 'note'])
    router.post('/contenus', [Admin, 'content'])
  })
  .prefix('/admin')
  .use([middleware.auth(), middleware.admin()])
