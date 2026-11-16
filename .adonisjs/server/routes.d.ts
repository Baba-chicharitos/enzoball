import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'public.enzo': { paramsTuple?: []; params?: {} }
    'public.methode': { paramsTuple?: []; params?: {} }
    'public.seances': { paramsTuple?: []; params?: {} }
    'public.reserver': { paramsTuple?: []; params?: {} }
    'public.contact': { paramsTuple?: []; params?: {} }
    'public.faq': { paramsTuple?: []; params?: {} }
    'public.mentions_legales': { paramsTuple?: []; params?: {} }
    'public.confidentialite': { paramsTuple?: []; params?: {} }
    'public.cgv': { paramsTuple?: []; params?: {} }
    'public.paiement_retour': { paramsTuple?: []; params?: {} }
    'public.paiement_annule': { paramsTuple?: []; params?: {} }
    'public.send_contact': { paramsTuple?: []; params?: {} }
    'booking.webhook': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'account.create': { paramsTuple?: []; params?: {} }
    'account.store': { paramsTuple?: []; params?: {} }
    'password.forgot': { paramsTuple?: []; params?: {} }
    'password.request': { paramsTuple?: []; params?: {} }
    'password.reset_form': { paramsTuple?: []; params?: {} }
    'password.reset': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'player.mon_espace': { paramsTuple?: []; params?: {} }
    'player.mes_seances': { paramsTuple?: []; params?: {} }
    'player.profil': { paramsTuple?: []; params?: {} }
    'player.profile': { paramsTuple?: []; params?: {} }
    'player.messages': { paramsTuple?: []; params?: {} }
    'player.send': { paramsTuple?: []; params?: {} }
    'booking.store': { paramsTuple?: []; params?: {} }
    'admin.messages': { paramsTuple?: []; params?: {} }
    'admin.send': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.overview': { paramsTuple?: []; params?: {} }
    'admin.disponibilites': { paramsTuple?: []; params?: {} }
    'admin.prestations': { paramsTuple?: []; params?: {} }
    'admin.reservations': { paramsTuple?: []; params?: {} }
    'admin.joueurs': { paramsTuple?: []; params?: {} }
    'admin.contenus': { paramsTuple?: []; params?: {} }
    'admin.reglages': { paramsTuple?: []; params?: {} }
    'admin.create_type': { paramsTuple?: []; params?: {} }
    'admin.update_type': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.create_slot': { paramsTuple?: []; params?: {} }
    'admin.update_slot': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.booking': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.note': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.content': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'public.enzo': { paramsTuple?: []; params?: {} }
    'public.methode': { paramsTuple?: []; params?: {} }
    'public.seances': { paramsTuple?: []; params?: {} }
    'public.reserver': { paramsTuple?: []; params?: {} }
    'public.contact': { paramsTuple?: []; params?: {} }
    'public.faq': { paramsTuple?: []; params?: {} }
    'public.mentions_legales': { paramsTuple?: []; params?: {} }
    'public.confidentialite': { paramsTuple?: []; params?: {} }
    'public.cgv': { paramsTuple?: []; params?: {} }
    'public.paiement_retour': { paramsTuple?: []; params?: {} }
    'public.paiement_annule': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'account.create': { paramsTuple?: []; params?: {} }
    'password.forgot': { paramsTuple?: []; params?: {} }
    'password.reset_form': { paramsTuple?: []; params?: {} }
    'player.mon_espace': { paramsTuple?: []; params?: {} }
    'player.mes_seances': { paramsTuple?: []; params?: {} }
    'player.profil': { paramsTuple?: []; params?: {} }
    'player.messages': { paramsTuple?: []; params?: {} }
    'admin.messages': { paramsTuple?: []; params?: {} }
    'admin.overview': { paramsTuple?: []; params?: {} }
    'admin.disponibilites': { paramsTuple?: []; params?: {} }
    'admin.prestations': { paramsTuple?: []; params?: {} }
    'admin.reservations': { paramsTuple?: []; params?: {} }
    'admin.joueurs': { paramsTuple?: []; params?: {} }
    'admin.contenus': { paramsTuple?: []; params?: {} }
    'admin.reglages': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'public.enzo': { paramsTuple?: []; params?: {} }
    'public.methode': { paramsTuple?: []; params?: {} }
    'public.seances': { paramsTuple?: []; params?: {} }
    'public.reserver': { paramsTuple?: []; params?: {} }
    'public.contact': { paramsTuple?: []; params?: {} }
    'public.faq': { paramsTuple?: []; params?: {} }
    'public.mentions_legales': { paramsTuple?: []; params?: {} }
    'public.confidentialite': { paramsTuple?: []; params?: {} }
    'public.cgv': { paramsTuple?: []; params?: {} }
    'public.paiement_retour': { paramsTuple?: []; params?: {} }
    'public.paiement_annule': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'account.create': { paramsTuple?: []; params?: {} }
    'password.forgot': { paramsTuple?: []; params?: {} }
    'password.reset_form': { paramsTuple?: []; params?: {} }
    'player.mon_espace': { paramsTuple?: []; params?: {} }
    'player.mes_seances': { paramsTuple?: []; params?: {} }
    'player.profil': { paramsTuple?: []; params?: {} }
    'player.messages': { paramsTuple?: []; params?: {} }
    'admin.messages': { paramsTuple?: []; params?: {} }
    'admin.overview': { paramsTuple?: []; params?: {} }
    'admin.disponibilites': { paramsTuple?: []; params?: {} }
    'admin.prestations': { paramsTuple?: []; params?: {} }
    'admin.reservations': { paramsTuple?: []; params?: {} }
    'admin.joueurs': { paramsTuple?: []; params?: {} }
    'admin.contenus': { paramsTuple?: []; params?: {} }
    'admin.reglages': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'public.send_contact': { paramsTuple?: []; params?: {} }
    'booking.webhook': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'account.store': { paramsTuple?: []; params?: {} }
    'password.request': { paramsTuple?: []; params?: {} }
    'password.reset': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'player.profile': { paramsTuple?: []; params?: {} }
    'player.send': { paramsTuple?: []; params?: {} }
    'booking.store': { paramsTuple?: []; params?: {} }
    'admin.send': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.create_type': { paramsTuple?: []; params?: {} }
    'admin.update_type': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.create_slot': { paramsTuple?: []; params?: {} }
    'admin.update_slot': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.booking': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.note': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.content': { paramsTuple?: []; params?: {} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}