import { Link } from '@adonisjs/inertia/react'
import { Head, useForm, usePage } from '@inertiajs/react'
import { ArrowUpRight, CalendarDays, MessagesSquare, UserRound } from 'lucide-react'
import { Layout, PageIntro, Empty, ButtonLink } from '~/components/layout'
import { Field, FormErrors } from '~/components/form'
import { money, date, statusLabel, type Profile, type Booking, type Note } from '~/lib/domain'

export function PlayerNav({ section }: { section: string }) {
  return (
    <nav className="subnav" aria-label="Espace joueur">
      {[
        ['mon-espace', 'Vue d’ensemble'],
        ['mes-seances', 'Mes séances'],
        ['messages', 'Conversation'],
        ['profil', 'Mon profil'],
      ].map(([href, label]) => (
        <Link className={section === href ? 'active' : ''} key={href} href={`/${href}`}>
          {label}
        </Link>
      ))}
    </nav>
  )
}
export function BookingCard({ booking, notes = [] }: { booking: Booking; notes?: Note[] }) {
  return (
    <article className="surface booking-card">
      <div className="details-row">
        <span>{date(booking.starts_at)}</span>
        <span
          className={`badge ${['confirmed', 'completed'].includes(booking.status) ? '' : 'warning'}`}
        >
          {statusLabel[booking.status]}
        </span>
      </div>
      <h3>{booking.title}</h3>
      <div className="details-row">
        <span>{booking.location}</span>
        <strong>{money(booking.price_cents)} TTC</strong>
      </div>
      <div className="details-row">
        <span>Paiement : {statusLabel[booking.payment_status] ?? booking.payment_status}</span>
        {booking.player_name && <span>Joueur : {booking.player_name}</span>}
      </div>
      {booking.cancellation_reason && (
        <p className="small">Annulation : {booking.cancellation_reason}</p>
      )}
      {notes
        .filter((n) => n.booking_id === booking.id)
        .map((n) => (
          <div className="note" key={n.id}>
            <strong className="small">Retour d’Enzo</strong>
            <p className="preserve-lines">{n.body}</p>
            <small>{date(n.created_at)}</small>
          </div>
        ))}
    </article>
  )
}
export default function PlayerPage({
  section,
  profile,
  bookings,
  notes,
  unread,
  minorsEnabled,
}: {
  section: string
  profile: Profile | null
  bookings: Booking[]
  notes: Note[]
  unread: number
  minorsEnabled: boolean
}) {
  const { user } = usePage().props
  const form = useForm({
    name: profile?.name ?? '',
    position: profile?.position ?? '',
    level: profile?.level ?? '',
    goals: profile?.goals ?? '',
    club: profile?.club ?? '',
    is_minor: profile?.is_minor ?? false,
    guardian_confirmed: profile?.guardian_confirmed ?? false,
  })
  const completion = profile
    ? Math.round(
        ([profile.name, profile.position, profile.level, profile.goals].filter(Boolean).length /
          4) *
          100
      )
    : 0
  const next = bookings
    .filter(
      (b) =>
        new Date(b.starts_at) > new Date() && ['confirmed', 'pending_payment'].includes(b.status)
    )
    .sort((a, b) => a.starts_at.localeCompare(b.starts_at))[0]
  const past = bookings.filter((b) => b.status === 'completed').slice(0, 3)
  const title =
    section === 'profil'
      ? 'Votre jeu, en quelques mots.'
      : section === 'mes-seances'
        ? 'Vos rendez-vous sur le terrain.'
        : `Bonjour ${user?.fullName?.split(' ')[0] ?? ''}.`
  return (
    <Layout>
      <Head
        title={
          section === 'profil'
            ? 'Mon profil'
            : section === 'mes-seances'
              ? 'Mes séances'
              : 'Mon espace'
        }
      >
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <PageIntro eyebrow="VOTRE ESPACE ENZOBALL" title={title} />
      <div className="container">
        <PlayerNav section={section} />
        {section === 'profil' ? (
          <div className="two-column">
            <form
              className="surface form-stack"
              onSubmit={(e) => {
                e.preventDefault()
                form.post('/profil')
              }}
            >
              <FormErrors errors={form.errors} />
              <Field label="Prénom et nom du joueur bénéficiaire" name="name">
                <input
                  id="name"
                  value={form.data.name}
                  onChange={(e) => form.setData('name', e.target.value)}
                  required
                  maxLength={120}
                />
              </Field>
              <Field label="Poste préféré" name="position">
                <input
                  id="position"
                  value={form.data.position}
                  onChange={(e) => form.setData('position', e.target.value)}
                  maxLength={80}
                  placeholder="Ex. milieu de terrain"
                />
              </Field>
              <Field label="Niveau déclaré" name="level">
                <input
                  id="level"
                  value={form.data.level}
                  onChange={(e) => form.setData('level', e.target.value)}
                  maxLength={80}
                  placeholder="Décrivez votre pratique actuelle"
                />
              </Field>
              <Field
                label="Vos objectifs"
                name="goals"
                hint="Pas de données de santé ou d’informations médicales."
              >
                <textarea
                  id="goals"
                  value={form.data.goals}
                  onChange={(e) => form.setData('goals', e.target.value)}
                  rows={4}
                  maxLength={2000}
                />
              </Field>
              <Field label="Club (facultatif)" name="club">
                <input
                  id="club"
                  value={form.data.club}
                  onChange={(e) => form.setData('club', e.target.value)}
                  maxLength={120}
                />
              </Field>
              <label className="check-label">
                <input
                  type="checkbox"
                  disabled={!minorsEnabled}
                  checked={form.data.is_minor}
                  onChange={(e) => form.setData('is_minor', e.target.checked)}
                />
                Le joueur bénéficiaire est mineur {minorsEnabled ? '' : '(accueil non activé)'}
              </label>
              {form.data.is_minor && (
                <label className="check-label">
                  <input
                    type="checkbox"
                    checked={form.data.guardian_confirmed}
                    onChange={(e) => form.setData('guardian_confirmed', e.target.checked)}
                    required
                  />
                  Je confirme être son représentant légal.
                </label>
              )}
              <button className="button" disabled={form.processing}>
                {form.processing ? 'Enregistrement…' : 'Enregistrer mon profil'}
                <ArrowUpRight size={18} />
              </button>
            </form>
            <aside>
              <h2>
                Un profil utile.
                <br />
                <span>Un suivi personnel.</span>
              </h2>
              <p className="muted">
                Ces informations sont privées et permettent au coach de préparer vos séances. Le
                compte appartient à un adulte ; le joueur bénéficiaire peut être différent du
                titulaire.
              </p>
              <div className="notice">
                Le profil ne contient aucune donnée médicale. Pour une demande d’accès ou de
                suppression, contactez Enzo.
              </div>
              <ButtonLink href="/contact" secondary>
                Contacter Enzo
              </ButtonLink>
            </aside>
          </div>
        ) : section === 'mes-seances' ? (
          <div className="stack">
            <p className="muted small">
              Séances à venir, passées et annulées. Les statuts de paiement sont fournis par le
              serveur.
            </p>
            {bookings.length ? (
              bookings.map((b) => <BookingCard key={b.id} booking={b} notes={notes} />)
            ) : (
              <Empty title="Votre histoire sur le terrain reste à écrire.">
                Vous n’avez pas encore de réservation.
              </Empty>
            )}
            <ButtonLink href="/reserver">Trouver une séance</ButtonLink>
          </div>
        ) : (
          <>
            <div className="two-column">
              <div>
                <p className="eyebrow">VOTRE PROCHAINE SÉANCE</p>
                {next ? (
                  <BookingCard booking={next} />
                ) : (
                  <Empty title="Le terrain vous attend.">
                    Aucune séance à venir pour le moment.
                  </Empty>
                )}
                <ButtonLink href="/reserver">Réserver une séance</ButtonLink>
              </div>
              <div className="stack">
                <Link className="surface preview-card" href="/messages">
                  <MessagesSquare />
                  <h3>Conversation avec le coach</h3>
                  <p>
                    {unread
                      ? `${unread} message(s) non lu(s)`
                      : 'Un espace privé pour échanger avec Enzo.'}
                  </p>
                  <span>
                    Ouvrir la conversation <ArrowUpRight size={18} />
                  </span>
                </Link>
                <Link className="surface preview-card" href="/profil">
                  <UserRound />
                  <h3>Compléter votre profil</h3>
                  <div
                    className="profile-meter"
                    role="progressbar"
                    aria-valuenow={completion}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Profil complété"
                  >
                    <span style={{ width: `${completion}%` }} />
                  </div>
                  <p>{completion} % complété · Vos objectifs préparent la prochaine séance.</p>
                </Link>
              </div>
            </div>
            <div className="divider" />
            <div className="section-heading">
              <div>
                <p className="eyebrow">VOS DERNIERS COURS</p>
                <h2>Le chemin parcouru.</h2>
              </div>
              <Link className="text-link" href="/mes-seances">
                Toutes mes séances <CalendarDays size={16} />
              </Link>
            </div>
            {past.length ? (
              <div className="stack">
                {past.map((b) => (
                  <BookingCard key={b.id} booking={b} notes={notes} />
                ))}
              </div>
            ) : (
              <Empty title="Chaque parcours a sa première séance.">
                Vos cours réalisés et leurs comptes rendus apparaîtront ici.
              </Empty>
            )}
          </>
        )}
      </div>
    </Layout>
  )
}
