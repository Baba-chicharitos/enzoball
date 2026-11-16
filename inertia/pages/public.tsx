import { Link } from '@adonisjs/inertia/react'
import { Head, usePage } from '@inertiajs/react'
import {
  ArrowUpRight,
  Target,
  ScanLine,
  Footprints,
  MoveUpRight,
  CalendarDays,
  MessagesSquare,
  UserRound,
  Check,
  Plus,
} from 'lucide-react'
import { Layout, ButtonLink, PageIntro, Empty, Ball } from '~/components/layout'
import Articles from '~/components/articles'
import FootballArt from '~/components/football_art'
import { type Service } from '~/lib/domain'
import { Faq, Services, Contact } from '~/components/marketing_sections'

type Props = { page: string; services: Service[]; contents: Record<string, string> }
const titles: Record<string, string> = {
  'home': 'Coaching football personnalisé',
  'enzo': 'Qui est Enzo',
  'methode': 'La méthode',
  'seances': 'Les séances',
  'contact': 'Échanger avec Enzo',
  'faq': 'Questions fréquentes',
  'mentions-legales': 'Mentions légales',
  'confidentialite': 'Confidentialité',
  'cgv': 'Conditions générales de vente',
  'paiement/retour': 'Vérification du paiement',
  'paiement/annule': 'Paiement interrompu',
}
const steps = [
  {
    title: 'Comprendre votre jeu.',
    text: 'On échange sur votre pratique, vos attentes et les points que vous souhaitez travailler.',
    icon: ScanLine,
  },
  {
    title: 'Travailler avec intention.',
    text: 'Des exercices ciblés, adaptés à votre niveau et à vos objectifs sur le terrain.',
    icon: Target,
  },
  {
    title: 'Construire la suite.',
    text: 'Un retour sur la séance et des axes concrets pour continuer à progresser.',
    icon: Footprints,
  },
]
export default function Public({ page, services, contents }: Props) {
  const { user } = usePage().props
  const legal = ['mentions-legales', 'confidentialite', 'cgv'].includes(page)
  return (
    <Layout>
      <Head title={titles[page] ?? 'ENZOBALL'}>
        <meta
          name="description"
          content="Découvrez ENZOBALL : coaching football personnalisé, méthode, séances et échanges avec le coach. Préparez votre prochain entraînement."
        />
        {(legal || page.startsWith('paiement/')) && (
          <meta name="robots" content="noindex,nofollow" />
        )}
      </Head>
      {page === 'home' ? (
        <>
          <section className="hero">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span /> COACHING FOOTBALL PERSONNALISÉ
              </div>
              <h1>
                PASSE AU
                <br />
                NIVEAU
                <br />
                <span>SUPÉRIEUR.</span>
                <span className="hero-spark" aria-hidden="true">
                  ↗
                </span>
              </h1>
              <p>
                {contents.hero_subtitle ||
                  'Votre ambition mérite un entraînement à sa mesure. Des séances personnalisées pour faire évoluer votre jeu, un objectif à la fois.'}
              </p>
              <div className="hero-buttons">
                <ButtonLink href="/reserver">Réserver une séance</ButtonLink>
                <Link href="/enzo" className="quiet-link">
                  Découvrir Enzo <ArrowUpRight size={17} />
                </Link>
              </div>
              <div className="hero-note">
                <span className="tiny-ball">
                  <Ball />
                </span>
                <span>
                  Le travail commence ici.
                  <br />
                  <strong>La différence se fait sur le terrain.</strong>
                </span>
              </div>
            </div>
            <div className="hero-visual">
              <FootballArt />
              <div className="visual-top">
                <span>LE TERRAIN VOUS ATTEND</span>
                <span>01 / 03</span>
              </div>
              <div className="visual-stamp">
                <ArrowUpRight />
                <span>
                  DU TRAVAIL.
                  <br />
                  DU JEU.
                  <br />
                  <strong>DU PROGRÈS.</strong>
                </span>
              </div>
            </div>
          </section>
          <div className="ticker" aria-hidden="true">
            <span>VOTRE JEU</span>
            <Plus />
            <span>VOS OBJECTIFS</span>
            <Plus />
            <span>VOTRE PROGRESSION</span>
            <Plus />
            <span>ENZOBALL</span>
            <Plus />
          </div>
          <Articles />
          <section className="coach-section section">
            <div className="coach-placeholder">
              {contents.photo_path ? (
                <img src={contents.photo_path} alt="Enzo, coach de football" loading="lazy" />
              ) : (
                <>
                  <span className="placeholder-label">PORTRAIT À VENIR</span>
                  <div className="coach-monogram">
                    E<span>↗</span>
                  </div>
                  <div className="placeholder-caption">
                    <span>ENZO / LE COACH</span>
                    <span>Votre future photo ici</span>
                  </div>
                </>
              )}
            </div>
            <div className="coach-copy">
              <p className="eyebrow">02 / LE COACH</p>
              <h2>
                Un regard sur
                <br />
                votre jeu.
                <br />
                <span>Un cap pour la suite.</span>
              </h2>
              <p>
                {contents.bio ||
                  'Avant de parler d’exercices, parlons de vous. Votre pratique, vos envies et ce que vous souhaitez faire évoluer : c’est le point de départ de l’accompagnement ENZOBALL.'}
              </p>
              <p className="muted">
                La présentation personnelle et les qualifications vérifiées d’Enzo seront ajoutées
                avant l’ouverture des séances.
              </p>
              <ButtonLink href="/enzo" secondary>
                Faire connaissance avec Enzo
              </ButtonLink>
            </div>
          </section>
          <section className="method-section section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">03 / LA MÉTHODE</p>
                <h2>
                  Pas de raccourci.
                  <br />
                  <span>Une direction.</span>
                </h2>
              </div>
              <Link className="text-link" href="/methode">
                Découvrir l’approche <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="steps-grid">
              {steps.map((s, i) => (
                <article key={s.title}>
                  <span className="step-number">0{i + 1}</span>
                  <s.icon size={34} strokeWidth={1.3} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="section sessions-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">04 / LES SÉANCES</p>
                <h2>Place au terrain.</h2>
              </div>
              <Link href="/seances" className="text-link">
                Voir les prestations <ArrowUpRight size={18} />
              </Link>
            </div>
            <Services services={services} />
          </section>
          <section className="player-preview section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">VOTRE ESPACE, VOTRE SUIVI</p>
                <h2>
                  Le travail continue
                  <br />
                  après la séance.
                </h2>
              </div>
              <ButtonLink secondary href={user ? '/mon-espace' : '/inscription'}>
                {user ? 'Ouvrir mon espace' : 'Créer mon espace'}
              </ButtonLink>
            </div>
            <div className="preview-grid">
              {[
                {
                  title: 'Vos derniers cours',
                  text: 'Retrouvez vos séances et les retours partagés par Enzo.',
                  href: '/mes-seances',
                  icon: CalendarDays,
                },
                {
                  title: 'Conversation avec le coach',
                  text: 'Un échange privé pour préparer la suite.',
                  href: '/messages',
                  icon: MessagesSquare,
                },
                {
                  title: 'Compléter votre profil',
                  text: 'Vos objectifs, votre poste, votre pratique.',
                  href: '/profil',
                  icon: UserRound,
                },
              ].map((p) => (
                <Link className="preview-card" href={user ? p.href : '/connexion'} key={p.title}>
                  <p.icon size={23} />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <span>
                    {user ? 'Accéder' : 'Connectez-vous pour commencer'} <ArrowUpRight size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
          <Faq text={contents.faq} />
          <section className="final-cta section">
            <div>
              <p className="eyebrow">À VOUS DE JOUER</p>
              <h2>
                LE PROCHAIN NIVEAU
                <br />
                COMMENCE AVEC <span>VOUS.</span>
              </h2>
            </div>
            <ButtonLink href="/reserver">Réserver une séance</ButtonLink>
            <MoveUpRight className="cta-arrow" aria-hidden="true" />
          </section>
        </>
      ) : page === 'contact' ? (
        <>
          <PageIntro eyebrow="RESTONS EN CONTACT" title="Échanger avec Enzo." />
          <Contact contents={contents} />
        </>
      ) : legal ? (
        <div className="container narrow">
          <PageIntro eyebrow="INFORMATIONS LÉGALES" title={titles[page]} />
          <div className="notice">
            Document de travail à compléter et à faire valider avant mise en production. Ce contenu
            ne constitue pas un document juridique validé.
          </div>
          <div className="surface preserve-lines">
            {contents[page] ||
              'Contenu non renseigné. Les informations légales, les conditions de vente, les règles de remboursement et la politique de confidentialité doivent être fournies par le professionnel avant l’ouverture commerciale.'}
          </div>
        </div>
      ) : page === 'enzo' ? (
        <>
          <PageIntro eyebrow="LE COACH" title="Qui est Enzo ?">
            Un accompagnement commence par une rencontre.
          </PageIntro>
          <section className="coach-section section">
            <div className="coach-placeholder">
              {contents.photo_path ? (
                <img src={contents.photo_path} alt="Portrait d’Enzo" />
              ) : (
                <>
                  <span className="placeholder-label">PORTRAIT PROVISOIRE</span>
                  <div className="coach-monogram">
                    E<span>↗</span>
                  </div>
                  <p className="placeholder-caption">Une vraie photo d’Enzo sera ajoutée ici.</p>
                </>
              )}
            </div>
            <div className="coach-copy">
              <h2>
                Vous connaître.
                <br />
                <span>Faire avancer votre jeu.</span>
              </h2>
              <p className="preserve-lines">
                {contents.bio ||
                  'La biographie d’Enzo est en cours de préparation. Son parcours et ses qualifications ne seront publiés qu’après renseignement et vérification.'}
              </p>
              <div className="notice">
                Présentation professionnelle et qualifications à vérifier avant l’ouverture des
                séances payantes.
              </div>
              <ButtonLink href="/contact">Faire connaissance</ButtonLink>
            </div>
          </section>
        </>
      ) : page === 'methode' ? (
        <>
          <PageIntro eyebrow="L’APPROCHE ENZOBALL" title="De l’intention au terrain.">
            Une proposition d’accompagnement à préciser ensemble, selon vos objectifs.
          </PageIntro>
          <section className="section">
            <div className="steps-grid">
              {steps.map((s, i) => (
                <article key={s.title}>
                  <span className="step-number">0{i + 1}</span>
                  <s.icon />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
            {contents.method && <div className="surface preserve-lines">{contents.method}</div>}
            <div className="method-details">
              <h2>
                Une séance pensée
                <br />
                autour de vous.
              </h2>
              <ul>
                {[
                  'Un échange initial pour comprendre votre pratique',
                  'Des objectifs définis avant de commencer',
                  'Un travail technique adapté, avec des consignes claires',
                  'Un retour partagé dans votre espace après la séance',
                ].map((t) => (
                  <li key={t}>
                    <Check size={20} />
                    {t}
                  </li>
                ))}
              </ul>
              <ButtonLink href="/contact">Parlons de vos objectifs</ButtonLink>
            </div>
          </section>
          <Faq />
        </>
      ) : page === 'seances' ? (
        <>
          <PageIntro eyebrow="LES PRESTATIONS" title="Votre rendez-vous avec le jeu.">
            Choisissez votre accompagnement parmi les séances publiées par Enzo.
          </PageIntro>
          <section className="section">
            <Services services={services} />
          </section>
          <Faq />
        </>
      ) : page === 'faq' ? (
        <>
          <PageIntro eyebrow="QUESTIONS FRÉQUENTES" title="Avant d’entrer sur le terrain." />
          <Faq text={contents.faq} />
        </>
      ) : page.startsWith('paiement/') ? (
        <div className="container narrow">
          <PageIntro
            eyebrow="VOTRE RÉSERVATION"
            title={
              page === 'paiement/retour' ? 'Vérifions votre paiement.' : 'Paiement interrompu.'
            }
          />
          <Empty
            title={
              page === 'paiement/retour'
                ? 'La confirmation vient du serveur.'
                : 'Aucun paiement confirmé par cette page.'
            }
          >
            Le statut réel de votre réservation est disponible dans « Mes séances ». Un créneau
            provisoire est libéré automatiquement à son expiration.
          </Empty>
          <ButtonLink href="/mes-seances">Consulter mes séances</ButtonLink>
        </div>
      ) : (
        <Empty title="Cette page n’est pas disponible." />
      )}
    </Layout>
  )
}
