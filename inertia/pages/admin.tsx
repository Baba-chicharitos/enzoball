import { TypeForm, SlotForm, ReservationAdmin, ContentForm } from '~/components/admin_forms'
import { Link } from '@adonisjs/inertia/react'
import { Head } from '@inertiajs/react'
import { ArrowUpRight } from 'lucide-react'
import { Layout, PageIntro, Empty } from '~/components/layout'
import { Field } from '~/components/form'
import { BookingCard } from '~/pages/player'
import { date, type Service, type Slot, type Booking, type Profile, type Note } from '~/lib/domain'

export function AdminNav({ section }: { section: string }) {
  return (
    <nav className="subnav" aria-label="Administration">
      {[
        ['overview', 'Vue d’ensemble'],
        ['disponibilites', 'Disponibilités'],
        ['prestations', 'Prestations'],
        ['reservations', 'Réservations'],
        ['joueurs', 'Joueurs'],
        ['messages', 'Messages'],
        ['contenus', 'Contenus'],
        ['reglages', 'Réglages'],
      ].map(([key, label]) => (
        <Link
          key={key}
          href={key === 'overview' ? '/admin' : `/admin/${key}`}
          className={section === key ? 'active' : ''}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
type Contact = { id: number; name: string; email: string; body: string; created_at: string }
type Props = {
  section: string
  services: Service[]
  slots: Slot[]
  bookings: Booking[]
  players: Profile[]
  notes: Note[]
  contacts: Contact[]
  contents: Record<string, string>
  stats: { upcoming: number; unread: number; reviews: number } | null
  page: number
  hasMore: boolean
  status: string
}
export default function AdminPage({
  section,
  services,
  slots,
  bookings,
  players,
  notes,
  contacts,
  contents,
  stats,
  page,
  hasMore,
  status,
}: Props) {
  const title: Record<string, string> = {
    overview: 'Votre terrain de contrôle.',
    disponibilites: 'Les prochains rendez-vous.',
    prestations: 'Votre offre de coaching.',
    reservations: 'Chaque séance, en détail.',
    joueurs: 'Vos joueurs.',
    contenus: 'Les mots d’ENZOBALL.',
    reglages: 'Les informations pratiques.',
  }
  return (
    <Layout>
      <Head title="Administration ENZOBALL">
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <PageIntro eyebrow="ESPACE PRIVÉ DU COACH" title={title[section]} />
      <div className="container">
        <AdminNav section={section} />
        {section === 'overview' ? (
          <>
            {stats && (
              <div className="stats-grid">
                {[
                  [stats.upcoming, 'Séances confirmées à venir'],
                  [stats.unread, 'Messages non lus'],
                  [stats.reviews, 'Paiements à résoudre'],
                ].map(([n, label]) => (
                  <div className="surface stat" key={label}>
                    <strong>{n}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="notice">
              Ouverture commerciale à autoriser seulement après validation : statut légal, carte
              professionnelle/qualification, assurances, encadrement des mineurs, CGV, tarifs,
              photos, Stripe et emailing. Les réglages d’ouverture sont des variables serveur.
            </div>
            <div className="two-column">
              <div className="stack">
                <h2>Réservations récentes</h2>
                {bookings.length ? (
                  bookings.map((b) => <BookingCard key={b.id} booking={b} />)
                ) : (
                  <Empty title="Aucune réservation." />
                )}
              </div>
              <div className="stack">
                <h2>Demandes de contact</h2>
                {contacts.length ? (
                  contacts.map((c) => (
                    <article key={c.id} className="surface">
                      <h3>{c.name}</h3>
                      <a className="text-link" href={`mailto:${c.email}`}>
                        {c.email}
                        <ArrowUpRight size={16} />
                      </a>
                      <p className="preserve-lines small">{c.body}</p>
                      <small className="muted">{date(c.created_at)}</small>
                    </article>
                  ))
                ) : (
                  <Empty title="Aucune demande reçue." />
                )}
              </div>
            </div>
          </>
        ) : section === 'prestations' ? (
          <div className="two-column">
            <TypeForm />
            <div className="stack">
              {services.map((s) => (
                <TypeForm key={s.id} service={s} />
              ))}
              {!services.length && (
                <Empty title="Aucune prestation créée.">
                  Renseignez les véritables tarifs validés. Les prestations inactives restent
                  privées.
                </Empty>
              )}
            </div>
          </div>
        ) : section === 'disponibilites' ? (
          <>
            <div className="notice">
              Les horaires sont saisis en heure de Paris et stockés en UTC. Les chevauchements sont
              refusés, même pour les créneaux bloqués. Les créneaux ayant un historique de
              réservation sont conservés sans modification.
            </div>
            <div className="two-column">
              <div>
                <SlotForm />
              </div>
              <div className="stack">
                {slots.length ? (
                  slots.map((s) => <SlotForm key={s.id} slot={s} />)
                ) : (
                  <Empty title="Le calendrier est libre.">
                    Créez vos premiers créneaux avec un lieu exact.
                  </Empty>
                )}
              </div>
            </div>
          </>
        ) : section === 'reservations' ? (
          <>
            <form className="filters" method="get" action="/admin/reservations">
              <Field label="Statut de réservation" name="status">
                <select id="status" name="status" defaultValue={status}>
                  <option value="">Tous les statuts</option>
                  <option value="pending_payment">Paiement en attente</option>
                  <option value="confirmed">Confirmées</option>
                  <option value="completed">Réalisées</option>
                  <option value="cancelled">Annulées</option>
                  <option value="expired">Expirées</option>
                  <option value="paid_review">Paiement à vérifier</option>
                </select>
              </Field>
              <button className="button secondary">Filtrer</button>
            </form>
            <div className="admin-list">
              {bookings.length ? (
                bookings.map((b) => <ReservationAdmin key={b.id} booking={b} notes={notes} />)
              ) : (
                <Empty title="Aucune réservation pour ce filtre." />
              )}
            </div>
          </>
        ) : section === 'joueurs' ? (
          <div className="admin-list">
            {players.length ? (
              players.map((p) => (
                <article className="surface" key={p.id}>
                  <h3>{p.name}</h3>
                  <p className="small">
                    {p.email} · {p.is_minor ? 'Mineur, compte représentant légal' : 'Joueur adulte'}
                  </p>
                  <p className="small muted">
                    {p.position || 'Poste non renseigné'} · {p.level || 'Niveau non renseigné'}
                  </p>
                  <p className="small preserve-lines">{p.goals || 'Aucun objectif renseigné.'}</p>
                  {p.club && <p className="small">Club : {p.club}</p>}
                  <Link className="text-link" href={`/admin/reservations?player=${p.id}`}>
                    Consulter les réservations et leurs bénéficiaires <ArrowUpRight size={16} />
                  </Link>
                </article>
              ))
            ) : (
              <Empty title="Aucun profil joueur." />
            )}
          </div>
        ) : section === 'contenus' || section === 'reglages' ? (
          <>
            <div className="notice">
              Les qualifications, diplômes et résultats ne doivent être publiés qu’après
              vérification. Les textes sont affichés en texte simple, sans HTML. Aucune photo
              fictive ne doit représenter Enzo.
            </div>
            <div className="two-column">
              {(section === 'contenus'
                ? [
                    'hero_subtitle',
                    'bio',
                    'method',
                    'faq',
                    'photo_path',
                    'mentions-legales',
                    'confidentialite',
                    'cgv',
                  ]
                : ['location', 'contact', 'cancellation_policy']
              ).map((key) => (
                <ContentForm key={key} contentKey={key} body={contents[key] ?? ''} />
              ))}
            </div>
          </>
        ) : null}
        {(page > 1 || hasMore) && (
          <div className="pagination">
            {page > 1 && (
              <Link href={`?page=${page - 1}&status=${encodeURIComponent(status)}`}>
                Page précédente
              </Link>
            )}
            <span>Page {page}</span>
            {hasMore && (
              <Link href={`?page=${page + 1}&status=${encodeURIComponent(status)}`}>
                Page suivante
              </Link>
            )}
          </div>
        )}
      </div>
    </Layout>
  )
}
