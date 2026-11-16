import { Link } from '@adonisjs/inertia/react'
import { router, usePage } from '@inertiajs/react'
import { useState, type ReactNode } from 'react'
import { ArrowUpRight, ArrowRight, Menu, X, UserRound, ArrowLeft, LogOut } from 'lucide-react'

export function Ball({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="currentColor" />
      <g stroke="#101B16" strokeWidth="2.2">
        <path d="m32 19 12 9-5 14H25l-5-14 12-9Z" fill="#101B16" />
        <path d="m32 19-1-16M44 28l16-4M39 42l10 13M25 42 15 55M20 28 5 23M19 6l12 4L46 6M60 35l-7 12-2 9M34 61l-13-5-10-2M5 42l4-15-2-9" />
      </g>
    </svg>
  )
}
export function ButtonLink({
  href,
  children,
  secondary = false,
}: {
  href: string
  children: ReactNode
  secondary?: boolean
}) {
  return (
    <Link href={href} className={`button ${secondary ? 'secondary' : ''}`}>
      {children}
      <ArrowUpRight size={18} />
    </Link>
  )
}
export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <Ball />
      <h3>{title}</h3>
      {children && <p>{children}</p>}
    </div>
  )
}
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="page-intro">
      <Link href="/" className="back">
        <ArrowLeft size={16} /> Retour au terrain
      </Link>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children && <p className="lead">{children}</p>}
    </div>
  )
}
export function Layout({ children }: { children: ReactNode }) {
  const { user } = usePage().props
  const flash = usePage().flash
  const [menu, setMenu] = useState(false)
  const [bounce, setBounce] = useState(false)
  const links = [
    ['/enzo', 'Le coach'],
    ['/methode', 'La méthode'],
    ['/seances', 'Les séances'],
    ['/contact', 'Contact'],
  ]
  return (
    <>
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <button
              className={`brand-ball ${bounce ? 'bong' : ''}`}
              aria-label="Faire rebondir le ballon"
              onClick={() => {
                setBounce(false)
                requestAnimationFrame(() => setBounce(true))
              }}
              onAnimationEnd={() => setBounce(false)}
            >
              <Ball />
            </button>
            <Link href="/" aria-label="ENZOBALL, accueil">
              ENZO<span>BALL</span>
            </Link>
          </div>
          <nav aria-label="Navigation principale" className="desktop-nav">
            {links.map(([href, label]) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link
              className="account-link"
              href={user ? '/mon-espace' : '/connexion'}
              aria-label={user ? 'Mon espace' : 'Se connecter'}
            >
              <UserRound size={20} />
              <span>{user ? 'Mon espace' : 'Connexion'}</span>
            </Link>
            <Link href="/reserver" className="button header-cta">
              Réserver <ArrowUpRight size={16} />
            </Link>
            <button
              className="menu-toggle icon-button"
              aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Menu mobile">
            {links.map(([href, label]) => (
              <Link href={href} key={href} onClick={() => setMenu(false)}>
                {label}
                <ArrowRight size={18} />
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main id="contenu">
        {(flash?.success || flash?.error) && (
          <div
            role={flash.error ? 'alert' : 'status'}
            className={`flash ${flash.error ? 'error' : ''}`}
          >
            {flash.error || flash.success}
          </div>
        )}
        {children}
      </main>
      <footer>
        <div className="footer-top">
          <div>
            <Link className="footer-brand" href="/">
              ENZOBALL<span>↗</span>
            </Link>
            <p>Votre jeu. Votre progression.</p>
            <small>Coaching football personnalisé</small>
          </div>
          <div className="footer-links">
            <Link href="/enzo">Qui est Enzo</Link>
            <Link href="/faq">Questions fréquentes</Link>
            <Link href="/contact">Échanger avec Enzo</Link>
            {user && (
              <>
                <Link href="/mon-espace">Mon espace</Link>
                {user.role === 'admin' && <Link href="/admin">Administration</Link>}
                <button onClick={() => router.post('/deconnexion')}>
                  <LogOut size={14} /> Déconnexion
                </button>
              </>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ENZOBALL</span>
          <div>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Confidentialité</Link>
            <Link href="/cgv">CGV</Link>
          </div>
          <span className="development-dot">Version de développement</span>
        </div>
      </footer>
      <Link href="/reserver" className="mobile-booking">
        Réserver une séance <ArrowUpRight size={19} />
      </Link>
    </>
  )
}
