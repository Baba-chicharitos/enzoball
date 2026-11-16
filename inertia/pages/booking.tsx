import { Link } from '@adonisjs/inertia/react'
import { Head, useForm, usePage } from '@inertiajs/react'
import { useMemo, useState } from 'react'
import { ArrowUpRight, LockKeyhole } from 'lucide-react'
import { Layout, PageIntro, Empty, ButtonLink } from '~/components/layout'
import { Field, FormErrors } from '~/components/form'
import { money, date, time, shortDate, type Slot, type Service, type Profile } from '~/lib/domain'

type Props = {
  services: Service[]
  slots: Slot[]
  profile: Profile | null
  enabled: boolean
  stripeReady: boolean
  contents: Record<string, string>
  selectedServiceId: number
}
export default function BookingPage({
  services,
  slots,
  profile,
  enabled,
  stripeReady,
  contents,
  selectedServiceId,
}: Props) {
  const { user } = usePage().props
  const [day, setDay] = useState('')
  const form = useForm({
    session_type_id: services.find((s) => s.id === selectedServiceId)?.id ?? services[0]?.id ?? 0,
    slot_id: 0,
    profile_id: profile?.id ?? 0,
    accept_terms: false,
  })
  const service = services.find((s) => s.id === Number(form.data.session_type_id))
  const slot = slots.find((s) => s.id === form.data.slot_id)
  const compatible = useMemo(
    () =>
      slots.filter(
        (s) =>
          !service ||
          (new Date(s.ends_at).getTime() - new Date(s.starts_at).getTime()) / 60000 >=
            service.duration_minutes
      ),
    [slots, service]
  )
  const days = Array.from(
    new Set(
      compatible.map((s) =>
        new Intl.DateTimeFormat('sv-SE', {
          timeZone: 'Europe/Paris',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }).format(new Date(s.starts_at))
      )
    )
  )
  const visible = day
    ? compatible.filter(
        (s) =>
          new Intl.DateTimeFormat('sv-SE', {
            timeZone: 'Europe/Paris',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          }).format(new Date(s.starts_at)) === day
      )
    : compatible
  const ready = enabled && stripeReady && !!profile && !!user && !!slot && !!service
  return (
    <Layout>
      <Head title="Réserver une séance" />
      <PageIntro eyebrow="VOTRE PROCHAINE SÉANCE" title="On se retrouve sur le terrain ?">
        Choisissez une prestation et un créneau. Horaires affichés en heure de Paris.
      </PageIntro>
      <div className="container">
        {!enabled && (
          <div className="notice">
            Les réservations ne sont pas encore ouvertes. Les informations professionnelles, les
            prestations et les conditions doivent être validées avant l’ouverture.
          </div>
        )}
        {!stripeReady && (
          <div className="notice">
            Paiement non configuré en environnement local. Aucun paiement ne sera simulé.
          </div>
        )}
        {!services.length ? (
          <>
            <Empty title="Les séances arrivent bientôt.">
              Enzo n’a pas encore publié de prestation. Vous pouvez déjà lui parler de vos
              objectifs.
            </Empty>
            <ButtonLink href="/contact">Échanger avec Enzo</ButtonLink>
          </>
        ) : (
          <form
            className="booking-layout"
            onSubmit={(e) => {
              e.preventDefault()
              form.post('/reservations')
            }}
          >
            <div className="stack">
              <div className="surface form-stack">
                <p className="eyebrow">01 / VOTRE ACCOMPAGNEMENT</p>
                <Field name="session_type_id" label="Type de séance">
                  <select
                    id="session_type_id"
                    value={form.data.session_type_id}
                    onChange={(e) => {
                      form.setData('session_type_id', Number(e.target.value))
                      form.setData('slot_id', 0)
                    }}
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} · {s.duration_minutes} min · {money(s.price_cents)}
                      </option>
                    ))}
                  </select>
                </Field>
                {service && <p className="muted small">{service.description}</p>}
              </div>
              <div className="surface">
                <p className="eyebrow">02 / LE BON MOMENT</p>
                <h3>Les disponibilités</h3>
                {!compatible.length ? (
                  <Empty title="Aucun créneau disponible.">
                    Revenez prochainement ou contactez Enzo pour connaître les prochaines
                    disponibilités.
                  </Empty>
                ) : (
                  <>
                    <Field label="Filtrer par date" name="day">
                      <select id="day" value={day} onChange={(e) => setDay(e.target.value)}>
                        <option value="">Toutes les prochaines dates</option>
                        {days.map((d) => (
                          <option key={d} value={d}>
                            {d.split('-').reverse().join('/')}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <div className="calendar-grid" role="group" aria-label="Créneaux disponibles">
                      {visible.map((s) => (
                        <button
                          className={`slot-choice ${form.data.slot_id === s.id ? 'selected' : ''}`}
                          type="button"
                          aria-pressed={form.data.slot_id === s.id}
                          onClick={() => form.setData('slot_id', s.id)}
                          key={s.id}
                        >
                          <span>{shortDate(s.starts_at)}</span>
                          <strong>{time(s.starts_at)}</strong>
                          <span>{s.location}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
            <aside className="surface summary-sticky">
              <p className="eyebrow">03 / VOTRE RÉCAPITULATIF</p>
              <h3>À vous de jouer.</h3>
              <FormErrors errors={form.errors} />
              <div className="summary-line">
                <span>Séance</span>
                <strong>{service?.name}</strong>
              </div>
              <div className="summary-line">
                <span>Durée</span>
                <span>{service?.duration_minutes} min</span>
              </div>
              <div className="summary-line">
                <span>Rendez-vous</span>
                <span>{slot ? date(slot.starts_at) : 'Choisissez un créneau'}</span>
              </div>
              {slot && (
                <div className="summary-line">
                  <span>Lieu</span>
                  <span>{slot.location}</span>
                </div>
              )}
              <div className="summary-line">
                <span>Joueur bénéficiaire</span>
                <span>{profile?.name ?? 'Profil à compléter'}</span>
              </div>
              <p className="summary-total">
                {service ? money(service.price_cents) : '—'}{' '}
                <span className="muted small">TTC</span>
              </p>
              {contents.cancellation_policy && (
                <p className="small preserve-lines">{contents.cancellation_policy}</p>
              )}
              {!user ? (
                <ButtonLink href="/connexion">Me connecter pour continuer</ButtonLink>
              ) : !profile ? (
                <ButtonLink href="/profil">Compléter mon profil</ButtonLink>
              ) : (
                <>
                  <label className="check-label">
                    <input
                      type="checkbox"
                      checked={form.data.accept_terms}
                      onChange={(e) => form.setData('accept_terms', e.target.checked)}
                      required
                    />
                    J’ai lu et j’accepte les conditions de vente.
                  </label>
                  <Link className="text-link" href="/cgv">
                    Lire les CGV <ArrowUpRight size={14} />
                  </Link>
                  <button className="button" disabled={!ready || form.processing}>
                    {form.processing ? 'Préparation du paiement…' : 'Continuer vers le paiement'}
                    <LockKeyhole size={16} />
                  </button>
                </>
              )}
              <p className="muted small" style={{ marginTop: 20 }}>
                Le prix est vérifié par le serveur. La séance est confirmée uniquement après
                validation du paiement par Stripe.
              </p>
            </aside>
          </form>
        )}
      </div>
    </Layout>
  )
}
