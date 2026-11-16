/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'home': {
    methods: ["GET","HEAD"],
    pattern: '/',
    tokens: [[0,"/"]],
    types: placeholder as Registry['home']['types'],
  },
  'public.enzo': {
    methods: ["GET","HEAD"],
    pattern: '/enzo',
    tokens: [[0,"enzo"]],
    types: placeholder as Registry['public.enzo']['types'],
  },
  'public.methode': {
    methods: ["GET","HEAD"],
    pattern: '/methode',
    tokens: [[0,"methode"]],
    types: placeholder as Registry['public.methode']['types'],
  },
  'public.seances': {
    methods: ["GET","HEAD"],
    pattern: '/seances',
    tokens: [[0,"seances"]],
    types: placeholder as Registry['public.seances']['types'],
  },
  'public.reserver': {
    methods: ["GET","HEAD"],
    pattern: '/reserver',
    tokens: [[0,"reserver"]],
    types: placeholder as Registry['public.reserver']['types'],
  },
  'public.contact': {
    methods: ["GET","HEAD"],
    pattern: '/contact',
    tokens: [[0,"contact"]],
    types: placeholder as Registry['public.contact']['types'],
  },
  'public.faq': {
    methods: ["GET","HEAD"],
    pattern: '/faq',
    tokens: [[0,"faq"]],
    types: placeholder as Registry['public.faq']['types'],
  },
  'public.mentions_legales': {
    methods: ["GET","HEAD"],
    pattern: '/mentions-legales',
    tokens: [[0,"mentions-legales"]],
    types: placeholder as Registry['public.mentions_legales']['types'],
  },
  'public.confidentialite': {
    methods: ["GET","HEAD"],
    pattern: '/confidentialite',
    tokens: [[0,"confidentialite"]],
    types: placeholder as Registry['public.confidentialite']['types'],
  },
  'public.cgv': {
    methods: ["GET","HEAD"],
    pattern: '/cgv',
    tokens: [[0,"cgv"]],
    types: placeholder as Registry['public.cgv']['types'],
  },
  'public.paiement_retour': {
    methods: ["GET","HEAD"],
    pattern: '/paiement/retour',
    tokens: [[0,"paiement"],[0,"retour"]],
    types: placeholder as Registry['public.paiement_retour']['types'],
  },
  'public.paiement_annule': {
    methods: ["GET","HEAD"],
    pattern: '/paiement/annule',
    tokens: [[0,"paiement"],[0,"annule"]],
    types: placeholder as Registry['public.paiement_annule']['types'],
  },
  'public.send_contact': {
    methods: ["POST"],
    pattern: '/contact',
    tokens: [[0,"contact"]],
    types: placeholder as Registry['public.send_contact']['types'],
  },
  'booking.webhook': {
    methods: ["POST"],
    pattern: '/stripe/webhook',
    tokens: [[0,"stripe"],[0,"webhook"]],
    types: placeholder as Registry['booking.webhook']['types'],
  },
  'session.create': {
    methods: ["GET","HEAD"],
    pattern: '/connexion',
    tokens: [[0,"connexion"]],
    types: placeholder as Registry['session.create']['types'],
  },
  'session.store': {
    methods: ["POST"],
    pattern: '/connexion',
    tokens: [[0,"connexion"]],
    types: placeholder as Registry['session.store']['types'],
  },
  'account.create': {
    methods: ["GET","HEAD"],
    pattern: '/inscription',
    tokens: [[0,"inscription"]],
    types: placeholder as Registry['account.create']['types'],
  },
  'account.store': {
    methods: ["POST"],
    pattern: '/inscription',
    tokens: [[0,"inscription"]],
    types: placeholder as Registry['account.store']['types'],
  },
  'password.forgot': {
    methods: ["GET","HEAD"],
    pattern: '/mot-de-passe-oublie',
    tokens: [[0,"mot-de-passe-oublie"]],
    types: placeholder as Registry['password.forgot']['types'],
  },
  'password.request': {
    methods: ["POST"],
    pattern: '/mot-de-passe-oublie',
    tokens: [[0,"mot-de-passe-oublie"]],
    types: placeholder as Registry['password.request']['types'],
  },
  'password.reset_form': {
    methods: ["GET","HEAD"],
    pattern: '/reinitialiser-mot-de-passe',
    tokens: [[0,"reinitialiser-mot-de-passe"]],
    types: placeholder as Registry['password.reset_form']['types'],
  },
  'password.reset': {
    methods: ["POST"],
    pattern: '/reinitialiser-mot-de-passe',
    tokens: [[0,"reinitialiser-mot-de-passe"]],
    types: placeholder as Registry['password.reset']['types'],
  },
  'session.destroy': {
    methods: ["POST"],
    pattern: '/deconnexion',
    tokens: [[0,"deconnexion"]],
    types: placeholder as Registry['session.destroy']['types'],
  },
  'player.mon_espace': {
    methods: ["GET","HEAD"],
    pattern: '/mon-espace',
    tokens: [[0,"mon-espace"]],
    types: placeholder as Registry['player.mon_espace']['types'],
  },
  'player.mes_seances': {
    methods: ["GET","HEAD"],
    pattern: '/mes-seances',
    tokens: [[0,"mes-seances"]],
    types: placeholder as Registry['player.mes_seances']['types'],
  },
  'player.profil': {
    methods: ["GET","HEAD"],
    pattern: '/profil',
    tokens: [[0,"profil"]],
    types: placeholder as Registry['player.profil']['types'],
  },
  'player.profile': {
    methods: ["POST"],
    pattern: '/profil',
    tokens: [[0,"profil"]],
    types: placeholder as Registry['player.profile']['types'],
  },
  'player.messages': {
    methods: ["GET","HEAD"],
    pattern: '/messages',
    tokens: [[0,"messages"]],
    types: placeholder as Registry['player.messages']['types'],
  },
  'player.send': {
    methods: ["POST"],
    pattern: '/messages',
    tokens: [[0,"messages"]],
    types: placeholder as Registry['player.send']['types'],
  },
  'booking.store': {
    methods: ["POST"],
    pattern: '/reservations',
    tokens: [[0,"reservations"]],
    types: placeholder as Registry['booking.store']['types'],
  },
  'admin.messages': {
    methods: ["GET","HEAD"],
    pattern: '/admin/messages',
    tokens: [[0,"admin"],[0,"messages"]],
    types: placeholder as Registry['admin.messages']['types'],
  },
  'admin.send': {
    methods: ["POST"],
    pattern: '/admin/messages/:id',
    tokens: [[0,"admin"],[0,"messages"],[1,"id"]],
    types: placeholder as Registry['admin.send']['types'],
  },
  'admin.overview': {
    methods: ["GET","HEAD"],
    pattern: '/admin',
    tokens: [[0,"admin"]],
    types: placeholder as Registry['admin.overview']['types'],
  },
  'admin.disponibilites': {
    methods: ["GET","HEAD"],
    pattern: '/admin/disponibilites',
    tokens: [[0,"admin"],[0,"disponibilites"]],
    types: placeholder as Registry['admin.disponibilites']['types'],
  },
  'admin.prestations': {
    methods: ["GET","HEAD"],
    pattern: '/admin/prestations',
    tokens: [[0,"admin"],[0,"prestations"]],
    types: placeholder as Registry['admin.prestations']['types'],
  },
  'admin.reservations': {
    methods: ["GET","HEAD"],
    pattern: '/admin/reservations',
    tokens: [[0,"admin"],[0,"reservations"]],
    types: placeholder as Registry['admin.reservations']['types'],
  },
  'admin.joueurs': {
    methods: ["GET","HEAD"],
    pattern: '/admin/joueurs',
    tokens: [[0,"admin"],[0,"joueurs"]],
    types: placeholder as Registry['admin.joueurs']['types'],
  },
  'admin.contenus': {
    methods: ["GET","HEAD"],
    pattern: '/admin/contenus',
    tokens: [[0,"admin"],[0,"contenus"]],
    types: placeholder as Registry['admin.contenus']['types'],
  },
  'admin.reglages': {
    methods: ["GET","HEAD"],
    pattern: '/admin/reglages',
    tokens: [[0,"admin"],[0,"reglages"]],
    types: placeholder as Registry['admin.reglages']['types'],
  },
  'admin.create_type': {
    methods: ["POST"],
    pattern: '/admin/prestations',
    tokens: [[0,"admin"],[0,"prestations"]],
    types: placeholder as Registry['admin.create_type']['types'],
  },
  'admin.update_type': {
    methods: ["POST"],
    pattern: '/admin/prestations/:id',
    tokens: [[0,"admin"],[0,"prestations"],[1,"id"]],
    types: placeholder as Registry['admin.update_type']['types'],
  },
  'admin.create_slot': {
    methods: ["POST"],
    pattern: '/admin/disponibilites',
    tokens: [[0,"admin"],[0,"disponibilites"]],
    types: placeholder as Registry['admin.create_slot']['types'],
  },
  'admin.update_slot': {
    methods: ["POST"],
    pattern: '/admin/disponibilites/:id',
    tokens: [[0,"admin"],[0,"disponibilites"],[1,"id"]],
    types: placeholder as Registry['admin.update_slot']['types'],
  },
  'admin.booking': {
    methods: ["POST"],
    pattern: '/admin/reservations/:id',
    tokens: [[0,"admin"],[0,"reservations"],[1,"id"]],
    types: placeholder as Registry['admin.booking']['types'],
  },
  'admin.note': {
    methods: ["POST"],
    pattern: '/admin/reservations/:id/notes',
    tokens: [[0,"admin"],[0,"reservations"],[1,"id"],[0,"notes"]],
    types: placeholder as Registry['admin.note']['types'],
  },
  'admin.content': {
    methods: ["POST"],
    pattern: '/admin/contenus',
    tokens: [[0,"admin"],[0,"contenus"]],
    types: placeholder as Registry['admin.content']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
