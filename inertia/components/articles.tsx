import { Link } from '@adonisjs/inertia/react'
import { usePage } from '@inertiajs/react'
import { useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  UserRound,
  Footprints,
  CalendarDays,
  MessagesSquare,
  Plus,
} from 'lucide-react'

export default function Articles() {
  const { user } = usePage().props
  const rail = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const articles = [
    {
      title: 'Qui est Enzo',
      text: 'Une rencontre avant le premier entraînement.',
      href: '/enzo',
      icon: UserRound,
    },
    {
      title: 'Manière de travailler',
      text: 'Un cadre. Des objectifs. Votre progression.',
      href: '/methode',
      icon: Footprints,
    },
    {
      title: 'Réserver une séance',
      text: 'Trouvez votre prochain rendez-vous sur le terrain.',
      href: '/reserver',
      icon: CalendarDays,
    },
    {
      title: 'Échanger avec Enzo',
      text: 'Parlons de votre jeu et de vos envies.',
      href: user ? '/messages' : '/contact',
      icon: MessagesSquare,
    },
    {
      title: 'En savoir plus',
      text: 'Toutes les réponses avant de vous lancer.',
      href: '/faq',
      icon: Plus,
    },
  ]
  function go(next: number) {
    const i = Math.max(0, Math.min(4, next))
    rail.current?.children[i]?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'nearest',
      inline: 'start',
    })
    setIndex(i)
  }
  return (
    <section className="articles-section section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">01 / LES ARTICLES</p>
          <h2>Entrez dans le jeu.</h2>
        </div>
        <div className="rail-arrows">
          <button
            className="icon-button"
            aria-label="Article précédent"
            onClick={() => go(index - 1)}
            disabled={index === 0}
          >
            <ArrowLeft />
          </button>
          <button
            className="icon-button"
            aria-label="Article suivant"
            onClick={() => go(index + 1)}
            disabled={index === 4}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        className="articles-rail"
        ref={rail}
        role="region"
        aria-label="Les cinq articles"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            go(index + 1)
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            go(index - 1)
          }
        }}
        onScroll={() => {
          const first = rail.current?.children[0] as HTMLElement | undefined
          if (first && rail.current)
            setIndex(Math.min(4, Math.round(rail.current.scrollLeft / (first.offsetWidth + 16))))
        }}
      >
        {articles.map((article, i) => (
          <Link href={article.href} className={`article-card article-${i}`} key={article.href}>
            <div className="article-top">
              <span>0{i + 1}</span>
              <ArrowUpRight size={20} />
            </div>
            <article.icon className="article-icon" strokeWidth={1.3} />
            <h3>{article.title}</h3>
            <p>{article.text}</p>
          </Link>
        ))}
      </div>
      <div className="rail-dots" aria-label="Choisir un article">
        {articles.map((a, i) => (
          <button
            key={a.href}
            className={i === index ? 'active' : ''}
            aria-label={`Article ${i + 1} : ${a.title}`}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  )
}
