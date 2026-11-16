export type Service = {
  id: number
  name: string
  description: string
  duration_minutes: number
  price_cents: number
  active: boolean
}
export type Slot = {
  id: number
  starts_at: string
  ends_at: string
  location: string
  blocked: boolean
}
export type Profile = {
  id: number
  name: string
  position: string
  level: string
  goals: string
  club: string
  is_minor: boolean
  guardian_confirmed: boolean
  email?: string
}
export type Booking = {
  id: number
  title: string
  status: string
  payment_status: string
  price_cents: number
  starts_at: string
  ends_at: string
  location: string
  cancellation_reason: string | null
  player_name?: string
  email?: string
}
export type Note = {
  id: number
  booking_id: number
  body: string
  shared: boolean
  created_at: string
}
export type Message = {
  id: number
  author_id: number
  body: string
  created_at: string
  read_at: string | null
}
export type Conversation = { id: number; full_name: string; email: string }
export const money = (cents: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(cents / 100)
export const date = (value: string) =>
  new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
export const shortDate = (value: string) =>
  new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(new Date(value))
export const time = (value: string) =>
  new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
export const localDate = (value: string) =>
  new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
    .format(new Date(value))
    .replace(' ', 'T')
export const statusLabel: Record<string, string> = {
  pending_payment: 'Paiement en attente',
  confirmed: 'Confirmée',
  completed: 'Réalisée',
  cancelled: 'Annulée',
  expired: 'Expirée',
  paid_review: 'Paiement à vérifier',
  pending: 'En attente',
  paid: 'Payé',
  failed: 'Échoué',
  review: 'À vérifier',
  refund_required: 'Remboursement à traiter',
}
