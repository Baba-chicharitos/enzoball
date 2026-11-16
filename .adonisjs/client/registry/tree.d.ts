/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  home: typeof routes['home']
  public: {
    enzo: typeof routes['public.enzo']
    methode: typeof routes['public.methode']
    seances: typeof routes['public.seances']
    reserver: typeof routes['public.reserver']
    contact: typeof routes['public.contact']
    faq: typeof routes['public.faq']
    mentionsLegales: typeof routes['public.mentions_legales']
    confidentialite: typeof routes['public.confidentialite']
    cgv: typeof routes['public.cgv']
    paiementRetour: typeof routes['public.paiement_retour']
    paiementAnnule: typeof routes['public.paiement_annule']
    sendContact: typeof routes['public.send_contact']
  }
  booking: {
    webhook: typeof routes['booking.webhook']
    store: typeof routes['booking.store']
  }
  session: {
    create: typeof routes['session.create']
    store: typeof routes['session.store']
    destroy: typeof routes['session.destroy']
  }
  account: {
    create: typeof routes['account.create']
    store: typeof routes['account.store']
  }
  password: {
    forgot: typeof routes['password.forgot']
    request: typeof routes['password.request']
    resetForm: typeof routes['password.reset_form']
    reset: typeof routes['password.reset']
  }
  player: {
    monEspace: typeof routes['player.mon_espace']
    mesSeances: typeof routes['player.mes_seances']
    profil: typeof routes['player.profil']
    profile: typeof routes['player.profile']
    messages: typeof routes['player.messages']
    send: typeof routes['player.send']
  }
  admin: {
    messages: typeof routes['admin.messages']
    send: typeof routes['admin.send']
    overview: typeof routes['admin.overview']
    disponibilites: typeof routes['admin.disponibilites']
    prestations: typeof routes['admin.prestations']
    reservations: typeof routes['admin.reservations']
    joueurs: typeof routes['admin.joueurs']
    contenus: typeof routes['admin.contenus']
    reglages: typeof routes['admin.reglages']
    createType: typeof routes['admin.create_type']
    updateType: typeof routes['admin.update_type']
    createSlot: typeof routes['admin.create_slot']
    updateSlot: typeof routes['admin.update_slot']
    booking: typeof routes['admin.booking']
    note: typeof routes['admin.note']
    content: typeof routes['admin.content']
  }
}
