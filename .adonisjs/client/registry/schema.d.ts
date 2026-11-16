/* eslint-disable prettier/prettier */
/// <reference path="../manifest.d.ts" />

import type { ExtractBody, ExtractErrorResponse, ExtractQuery, ExtractQueryForGet, ExtractRawResponse, ExtractResponse, Method, PathWithRegistry, PatternsByMethod, RouteWithRegistry } from '@tuyau/core/types'
import type { InferInput, SimpleError } from '@vinejs/vine/types'
import type { routes } from './index.ts'

export type ParamValue = string | number | bigint | boolean

export interface Registry {
  'home': {
    methods: ["GET","HEAD"]
    pattern: '/'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.enzo': {
    methods: ["GET","HEAD"]
    pattern: '/enzo'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.methode': {
    methods: ["GET","HEAD"]
    pattern: '/methode'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.seances': {
    methods: ["GET","HEAD"]
    pattern: '/seances'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.reserver': {
    methods: ["GET","HEAD"]
    pattern: '/reserver'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.contact': {
    methods: ["GET","HEAD"]
    pattern: '/contact'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.faq': {
    methods: ["GET","HEAD"]
    pattern: '/faq'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.mentions_legales': {
    methods: ["GET","HEAD"]
    pattern: '/mentions-legales'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.confidentialite': {
    methods: ["GET","HEAD"]
    pattern: '/confidentialite'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.cgv': {
    methods: ["GET","HEAD"]
    pattern: '/cgv'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.paiement_retour': {
    methods: ["GET","HEAD"]
    pattern: '/paiement/retour'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.paiement_annule': {
    methods: ["GET","HEAD"]
    pattern: '/paiement/annule'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['page']>>>
    }
  }
  'public.send_contact': {
    methods: ["POST"]
    pattern: '/contact'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').contactValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').contactValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_controller').default['contact']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_controller').default['contact']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/public_controller').default['contact']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'booking.webhook': {
    methods: ["POST"]
    pattern: '/stripe/webhook'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['webhook']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['webhook']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['webhook']>>>
    }
  }
  'session.create': {
    methods: ["GET","HEAD"]
    pattern: '/connexion'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/session_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/session_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/session_controller').default['create']>>>
    }
  }
  'session.store': {
    methods: ["POST"]
    pattern: '/connexion'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').loginValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').loginValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/session_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/session_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/session_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'account.create': {
    methods: ["GET","HEAD"]
    pattern: '/inscription'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['create']>>>
    }
  }
  'account.store': {
    methods: ["POST"]
    pattern: '/inscription'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').signupValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').signupValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'password.forgot': {
    methods: ["GET","HEAD"]
    pattern: '/mot-de-passe-oublie'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/password_controller').default['create']>>>
    }
  }
  'password.request': {
    methods: ["POST"]
    pattern: '/mot-de-passe-oublie'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_controller').default['request']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_controller').default['request']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/password_controller').default['request']>>>
    }
  }
  'password.reset_form': {
    methods: ["GET","HEAD"]
    pattern: '/reinitialiser-mot-de-passe'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/password_controller').default['create']>>>
    }
  }
  'password.reset': {
    methods: ["POST"]
    pattern: '/reinitialiser-mot-de-passe'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_controller').default['reset']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_controller').default['reset']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/password_controller').default['reset']>>>
    }
  }
  'session.destroy': {
    methods: ["POST"]
    pattern: '/deconnexion'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/session_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/session_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/session_controller').default['destroy']>>>
    }
  }
  'player.mon_espace': {
    methods: ["GET","HEAD"]
    pattern: '/mon-espace'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/player_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/player_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/player_controller').default['page']>>>
    }
  }
  'player.mes_seances': {
    methods: ["GET","HEAD"]
    pattern: '/mes-seances'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/player_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/player_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/player_controller').default['page']>>>
    }
  }
  'player.profil': {
    methods: ["GET","HEAD"]
    pattern: '/profil'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/player_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/player_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/player_controller').default['page']>>>
    }
  }
  'player.profile': {
    methods: ["POST"]
    pattern: '/profil'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').profileValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').profileValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/player_controller').default['profile']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/player_controller').default['profile']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/player_controller').default['profile']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'player.messages': {
    methods: ["GET","HEAD"]
    pattern: '/messages'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/player_controller').default['messages']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/player_controller').default['messages']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/player_controller').default['messages']>>>
    }
  }
  'player.send': {
    methods: ["POST"]
    pattern: '/messages'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').messageValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').messageValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/player_controller').default['send']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/player_controller').default['send']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/player_controller').default['send']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'booking.store': {
    methods: ["POST"]
    pattern: '/reservations'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').bookingValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').bookingValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.messages': {
    methods: ["GET","HEAD"]
    pattern: '/admin/messages'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['messages']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['messages']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['messages']>>>
    }
  }
  'admin.send': {
    methods: ["POST"]
    pattern: '/admin/messages/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').messageValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').messageValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['send']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['send']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['send']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.overview': {
    methods: ["GET","HEAD"]
    pattern: '/admin'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
    }
  }
  'admin.disponibilites': {
    methods: ["GET","HEAD"]
    pattern: '/admin/disponibilites'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
    }
  }
  'admin.prestations': {
    methods: ["GET","HEAD"]
    pattern: '/admin/prestations'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
    }
  }
  'admin.reservations': {
    methods: ["GET","HEAD"]
    pattern: '/admin/reservations'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
    }
  }
  'admin.joueurs': {
    methods: ["GET","HEAD"]
    pattern: '/admin/joueurs'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
    }
  }
  'admin.contenus': {
    methods: ["GET","HEAD"]
    pattern: '/admin/contenus'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
    }
  }
  'admin.reglages': {
    methods: ["GET","HEAD"]
    pattern: '/admin/reglages'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['page']>>>
    }
  }
  'admin.create_type': {
    methods: ["POST"]
    pattern: '/admin/prestations'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').typeValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').typeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveType']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveType']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveType']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.update_type': {
    methods: ["POST"]
    pattern: '/admin/prestations/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').typeValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').typeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveType']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveType']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveType']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.create_slot': {
    methods: ["POST"]
    pattern: '/admin/disponibilites'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').slotValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').slotValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveSlot']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveSlot']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveSlot']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.update_slot': {
    methods: ["POST"]
    pattern: '/admin/disponibilites/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').slotValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').slotValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveSlot']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveSlot']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['saveSlot']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.booking': {
    methods: ["POST"]
    pattern: '/admin/reservations/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['booking']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['booking']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['booking']>>>
    }
  }
  'admin.note': {
    methods: ["POST"]
    pattern: '/admin/reservations/:id/notes'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').noteValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').noteValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['note']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['note']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['note']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.content': {
    methods: ["POST"]
    pattern: '/admin/contenus'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/coaching').contentValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/coaching').contentValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['content']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['content']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['content']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
}

export namespace Route {
  export type Request<Name extends keyof typeof routes> = RouteWithRegistry.Request<typeof routes, Name>
  export type Response<Name extends keyof typeof routes> = RouteWithRegistry.Response<typeof routes, Name>
  export type Params<Name extends keyof typeof routes> = RouteWithRegistry.Params<typeof routes, Name>
  export type Body<Name extends keyof typeof routes> = RouteWithRegistry.Body<typeof routes, Name>
  export type Query<Name extends keyof typeof routes> = RouteWithRegistry.Query<typeof routes, Name>
  export type Error<Name extends keyof typeof routes> = RouteWithRegistry.Error<typeof routes, Name>
}

export namespace Path {
  export type Request<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Request<typeof routes, M, P>
  export type Response<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Response<typeof routes, M, P>
  export type Params<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Params<typeof routes, M, P>
  export type Body<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Body<typeof routes, M, P>
  export type Query<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Query<typeof routes, M, P>
  export type Error<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Error<typeof routes, M, P>
}
