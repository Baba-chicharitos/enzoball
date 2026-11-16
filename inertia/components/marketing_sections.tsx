import { Link } from '@adonisjs/inertia/react'
import { useForm, usePage } from '@inertiajs/react'
import { ArrowUpRight, CalendarDays, Plus } from 'lucide-react'
import { ButtonLink } from '~/components/layout'
import { Field, FormErrors } from '~/components/form'
import { money, type Service } from '~/lib/domain'
export function Faq({ text }: { text?: string }) {
  return (
    <section className="faq-section section">
      <div>
        <p className="eyebrow">AVANT LE COUP D’ENVOI</p>
        <h2>
          On répond à
          <br />
          vos questions.
        </h2>
        <Link href="/contact" className="text-link">
          Une autre question ? <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="faq-items">
        {text && <p className="preserve-lines">{text}</p>}
        {[
          [
            'Comment se déroule une séance ?',
            'Un échange permet de préciser vos objectifs, puis la séance s’organise autour d’exercices adaptés. Découvrez le déroulement proposé sur la page Méthode.',
          ],
          [
            'Où ont lieu les entraînements ?',
            'Le lieu exact sera indiqué pour chaque créneau publié. Aucune adresse d’entraînement n’est encore confirmée.',
          ],
          [
            'Quel niveau faut-il avoir ?',
            'Parlez à Enzo de votre pratique et de vos attentes pour vérifier que l’accompagnement convient à votre situation.',
          ],
          [
            'Puis-je réserver pour mon enfant ?',
            'Le compte doit appartenir à un adulte responsable. L’accueil des mineurs reste désactivé jusqu’à validation des conditions d’encadrement.',
          ],
          [
            'Comment réserver et payer ?',
            'Choisissez une prestation et un créneau publié, complétez votre profil, puis réglez via Stripe lorsque le paiement est configuré. La confirmation est effectuée côté serveur.',
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={18} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
export function Services({ services }: { services: Service[] }) {
  return services.length ? (
    <div className="services-grid">
      {services.map((s) => (
        <article className="surface service" key={s.id}>
          <span className="tag">COACHING PERSONNALISÉ</span>
          <h3>{s.name}</h3>
          <p>{s.description}</p>
          <div className="service-price">
            <strong>{money(s.price_cents)}</strong>
            <span>TTC · {s.duration_minutes} min</span>
          </div>
          <ButtonLink href={`/reserver?prestation=${s.id}`}>Choisir cette séance</ButtonLink>
        </article>
      ))}
    </div>
  ) : (
    <div className="services-empty">
      <CalendarDays size={28} strokeWidth={1.3} />
      <div>
        <h3>Votre prochaine séance se prépare.</h3>
        <p>Les prestations et tarifs seront affichés après leur validation par Enzo.</p>
      </div>
      <ButtonLink href="/contact" secondary>
        Parlons de vos objectifs
      </ButtonLink>
    </div>
  )
}
export function Contact({ contents }: { contents: Record<string, string> }) {
  const { user } = usePage().props
  const form = useForm({ name: '', email: user?.email ?? '', body: '', website: '' })
  return (
    <div className="contact-grid section">
      <div>
        <p className="eyebrow">LE PREMIER PAS, C’EST UN ÉCHANGE</p>
        <h2>
          Parlons
          <br />
          football.
        </h2>
        <p className="lead">Un objectif en tête, une question sur une séance ? Écrivez à Enzo.</p>
        {contents.contact && <p className="preserve-lines">{contents.contact}</p>}
        {user && <ButtonLink href="/messages">Ouvrir ma conversation privée</ButtonLink>}
        <p className="muted small">
          N’indiquez aucune donnée médicale. Vos coordonnées servent à répondre à votre demande.
        </p>
        <Link className="text-link" href="/confidentialite">
          Utilisation de vos données <ArrowUpRight size={16} />
        </Link>
      </div>
      <form
        className="surface form-stack"
        onSubmit={(e) => {
          e.preventDefault()
          form.post('/contact', { onSuccess: () => form.reset('body') })
        }}
      >
        <FormErrors errors={form.errors} />
        <Field label="Votre nom" name="name">
          <input
            id="name"
            autoComplete="name"
            value={form.data.name}
            onChange={(e) => form.setData('name', e.target.value)}
            required
            maxLength={120}
          />
        </Field>
        <Field label="Votre adresse email" name="email">
          <input
            id="email"
            autoComplete="email"
            type="email"
            value={form.data.email}
            onChange={(e) => form.setData('email', e.target.value)}
            required
            maxLength={254}
          />
        </Field>
        <Field label="Votre message" name="body">
          <textarea
            id="body"
            value={form.data.body}
            onChange={(e) => form.setData('body', e.target.value)}
            rows={6}
            minLength={10}
            maxLength={4000}
            required
            placeholder="Votre pratique, vos objectifs, vos questions…"
          />
        </Field>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="website">Site internet</label>
          <input
            id="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.data.website}
            onChange={(e) => form.setData('website', e.target.value)}
          />
        </div>
        <p className="muted small">Votre message sera enregistré et consultable par le coach.</p>
        <button className="button" disabled={form.processing}>
          {form.processing ? 'Enregistrement…' : 'Envoyer mon message'}
          <ArrowUpRight size={18} />
        </button>
      </form>
    </div>
  )
}
