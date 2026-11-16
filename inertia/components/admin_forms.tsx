import { useForm } from '@inertiajs/react'
import { useId } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Field, FormErrors } from '~/components/form'
import { BookingCard } from '~/pages/player'
import { date, localDate, type Service, type Slot, type Booking, type Note } from '~/lib/domain'
export function TypeForm({ service }: { service?: Service }) {
  const id = useId()
  const form = useForm({
    name: service?.name ?? '',
    description: service?.description ?? '',
    duration_minutes: service?.duration_minutes ?? 60,
    price_cents: service?.price_cents ?? 0,
    active: service?.active ?? false,
  })
  return (
    <form
      className="surface admin-form"
      onSubmit={(e) => {
        e.preventDefault()
        form.post(service ? `/admin/prestations/${service.id}` : '/admin/prestations')
      }}
    >
      <h3 className="full">{service ? service.name : 'Nouvelle prestation'}</h3>
      <div className="full">
        <FormErrors errors={form.errors} />
      </div>
      <Field name={`${id}-name`} label="Nom">
        <input
          id={`${id}-name`}
          value={form.data.name}
          onChange={(e) => form.setData('name', e.target.value)}
          required
          maxLength={120}
        />
      </Field>
      <Field name={`${id}-duration`} label="Durée en minutes">
        <input
          id={`${id}-duration`}
          type="number"
          min={15}
          max={240}
          value={form.data.duration_minutes}
          onChange={(e) => form.setData('duration_minutes', Number(e.target.value))}
          required
        />
      </Field>
      <div className="full">
        <Field name={`${id}-description`} label="Description">
          <textarea
            id={`${id}-description`}
            rows={3}
            value={form.data.description}
            onChange={(e) => form.setData('description', e.target.value)}
            required
            minLength={10}
            maxLength={3000}
          />
        </Field>
      </div>
      <Field
        name={`${id}-price`}
        label="Prix TTC en centimes"
        hint="Ex. 5000 = 50,00 €. Saisir uniquement le tarif validé."
      >
        <input
          id={`${id}-price`}
          type="number"
          min={1}
          max={1000000}
          value={form.data.price_cents}
          onChange={(e) => form.setData('price_cents', Number(e.target.value))}
          required
        />
      </Field>
      <label className="check-label">
        <input
          type="checkbox"
          checked={form.data.active}
          onChange={(e) => form.setData('active', e.target.checked)}
        />
        Publier cette prestation
      </label>
      <button className="button full" disabled={form.processing}>
        {form.processing ? 'Enregistrement…' : 'Enregistrer la prestation'}
        <ArrowUpRight size={16} />
      </button>
    </form>
  )
}
export function SlotForm({ slot }: { slot?: Slot }) {
  const id = useId()
  const form = useForm({
    starts_at: slot ? localDate(slot.starts_at) : '',
    ends_at: slot ? localDate(slot.ends_at) : '',
    location: slot?.location ?? '',
    blocked: slot?.blocked ?? false,
  })
  return (
    <form
      className="surface admin-form"
      onSubmit={(e) => {
        e.preventDefault()
        form.post(slot ? `/admin/disponibilites/${slot.id}` : '/admin/disponibilites')
      }}
    >
      <h3 className="full">{slot ? date(slot.starts_at) : 'Créer un créneau'}</h3>
      <div className="full">
        <FormErrors errors={form.errors} />
      </div>
      <Field name={`${id}-start`} label="Début · Europe/Paris">
        <input
          id={`${id}-start`}
          type="datetime-local"
          value={form.data.starts_at}
          onChange={(e) => form.setData('starts_at', e.target.value)}
          required
        />
      </Field>
      <Field name={`${id}-end`} label="Fin · Europe/Paris">
        <input
          id={`${id}-end`}
          type="datetime-local"
          value={form.data.ends_at}
          onChange={(e) => form.setData('ends_at', e.target.value)}
          required
        />
      </Field>
      <div className="full">
        <Field name={`${id}-location`} label="Lieu exact">
          <input
            id={`${id}-location`}
            value={form.data.location}
            onChange={(e) => form.setData('location', e.target.value)}
            required
            maxLength={250}
          />
        </Field>
      </div>
      <label className="check-label full">
        <input
          type="checkbox"
          checked={form.data.blocked}
          onChange={(e) => form.setData('blocked', e.target.checked)}
        />
        Bloquer ce créneau (indisponible au public)
      </label>
      <button className="button full" disabled={form.processing}>
        {form.processing ? 'Enregistrement…' : 'Enregistrer le créneau'}
        <ArrowUpRight size={16} />
      </button>
    </form>
  )
}
export function ReservationAdmin({ booking, notes }: { booking: Booking; notes: Note[] }) {
  const id = useId()
  const cancel = useForm({ action: 'cancel', reason: '' })
  const complete = useForm({ action: 'complete' })
  const note = useForm({ body: '', shared: false })
  return (
    <div className="stack">
      <BookingCard booking={booking} />
      <div className="surface">
        <p className="small muted">
          Compte : {booking.email} · Réservation #{booking.id}
        </p>
        {notes
          .filter((n) => n.booking_id === booking.id)
          .map((n) => (
            <div className="note" key={n.id}>
              <span className="badge">{n.shared ? 'Partagé au joueur' : 'Note privée'}</span>
              <p className="preserve-lines">{n.body}</p>
            </div>
          ))}
        <details>
          <summary className="text-link">Ajouter une note ou un compte rendu</summary>
          <form
            className="form-stack"
            onSubmit={(e) => {
              e.preventDefault()
              note.post(`/admin/reservations/${booking.id}/notes`, {
                onSuccess: () => note.reset(),
              })
            }}
          >
            <FormErrors errors={note.errors} />
            <Field name={`${id}-note`} label="Contenu">
              <textarea
                id={`${id}-note`}
                rows={3}
                value={note.data.body}
                onChange={(e) => note.setData('body', e.target.value)}
                required
                maxLength={6000}
              />
            </Field>
            <label className="check-label">
              <input
                type="checkbox"
                checked={note.data.shared}
                onChange={(e) => note.setData('shared', e.target.checked)}
              />
              Partager ce compte rendu au joueur
            </label>
            <button className="button" disabled={note.processing}>
              Enregistrer
            </button>
          </form>
        </details>
        {booking.status === 'confirmed' && new Date(booking.ends_at) < new Date() && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              complete.post(`/admin/reservations/${booking.id}`)
            }}
          >
            <FormErrors errors={complete.errors} />
            <button className="button secondary" disabled={complete.processing}>
              Marquer la séance réalisée
            </button>
          </form>
        )}
        {['confirmed', 'pending_payment', 'paid_review'].includes(booking.status) && (
          <details>
            <summary className="text-link">Annuler la réservation</summary>
            <form
              className="form-stack"
              onSubmit={(e) => {
                e.preventDefault()
                cancel.post(`/admin/reservations/${booking.id}`)
              }}
            >
              <FormErrors errors={cancel.errors} />
              <Field name={`${id}-reason`} label="Motif transmis au client">
                <textarea
                  id={`${id}-reason`}
                  value={cancel.data.reason}
                  onChange={(e) => cancel.setData('reason', e.target.value)}
                  required
                  minLength={5}
                  maxLength={2000}
                />
              </Field>
              <p className="small muted">
                Un paiement encaissé sera signalé « remboursement à traiter ». Effectuez le
                remboursement dans Stripe et vérifiez la réconciliation ; cette action ne rembourse
                pas automatiquement.
              </p>
              <button className="danger-button" disabled={cancel.processing}>
                Confirmer l’annulation
              </button>
            </form>
          </details>
        )}
      </div>
    </div>
  )
}
const contentLabels: Record<string, string> = {
  'hero_subtitle': 'Sous-titre d’accueil',
  'bio': 'Présentation d’Enzo (faits vérifiés uniquement)',
  'method': 'Précisions sur la méthode',
  'faq': 'Questions et informations complémentaires',
  'mentions-legales': 'Mentions légales · à faire valider',
  'confidentialite': 'Confidentialité · à faire valider',
  'cgv': 'CGV et rétractation · à faire valider',
  'photo_path': 'Photo réelle · chemin interne /images/...',
  'location': 'Lieu et informations pratiques',
  'contact': 'Coordonnées de contact',
  'cancellation_policy': 'Politique d’annulation et de remboursement',
}
export function ContentForm({ contentKey, body }: { contentKey: string; body: string }) {
  const form = useForm({ key: contentKey, body })
  return (
    <form
      className="surface form-stack"
      onSubmit={(e) => {
        e.preventDefault()
        form.post('/admin/contenus')
      }}
    >
      <FormErrors errors={form.errors} />
      <Field name={contentKey} label={contentLabels[contentKey]}>
        <textarea
          id={contentKey}
          value={form.data.body}
          onChange={(e) => form.setData('body', e.target.value)}
          required
          maxLength={20000}
          rows={contentKey === 'photo_path' ? 2 : 5}
        />
      </Field>
      <button className="button secondary" disabled={form.processing}>
        {form.processing ? 'Enregistrement…' : 'Enregistrer'}
      </button>
    </form>
  )
}
