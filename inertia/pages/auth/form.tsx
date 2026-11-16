import { Link } from '@adonisjs/inertia/react'
import { Head, useForm } from '@inertiajs/react'
import { ArrowUpRight } from 'lucide-react'
import { Layout } from '~/components/layout'
import { Field, FormErrors } from '~/components/form'

export default function AuthForm({
  mode,
  token = '',
}: {
  mode: 'login' | 'signup' | 'forgot' | 'reset'
  token?: string
}) {
  const form = useForm({
    fullName: '',
    email: '',
    password: '',
    passwordConfirmation: '',
    adult: false,
    token,
  })
  const title = {
    login: 'De retour sur le terrain.',
    signup: 'Votre progression commence ici.',
    forgot: 'Retrouver votre espace.',
    reset: 'Un nouveau départ.',
  }[mode]
  const action = {
    login: '/connexion',
    signup: '/inscription',
    forgot: '/mot-de-passe-oublie',
    reset: '/reinitialiser-mot-de-passe',
  }[mode]
  return (
    <Layout>
      <Head
        title={
          {
            login: 'Connexion',
            signup: 'Inscription',
            forgot: 'Mot de passe oublié',
            reset: 'Nouveau mot de passe',
          }[mode]
        }
      >
        <meta name="robots" content="noindex" />
      </Head>
      <div className="auth-wrap">
        <p className="eyebrow">L’ESPACE ENZOBALL</p>
        <h1>{title}</h1>
        <p className="muted small">
          {mode === 'signup'
            ? 'Un compte adulte pour organiser vos séances ou celles d’un joueur bénéficiaire.'
            : mode === 'forgot'
              ? 'Indiquez l’adresse email associée à votre compte.'
              : 'Vos objectifs, vos séances et votre conversation avec Enzo.'}
        </p>
        <form
          className="surface form-stack"
          onSubmit={(e) => {
            e.preventDefault()
            form.post(action, { onFinish: () => form.reset('password', 'passwordConfirmation') })
          }}
        >
          <FormErrors errors={form.errors} />
          {mode === 'signup' && (
            <Field name="fullName" label="Votre nom complet">
              <input
                id="fullName"
                value={form.data.fullName}
                onChange={(e) => form.setData('fullName', e.target.value)}
                autoComplete="name"
                required
                maxLength={120}
              />
            </Field>
          )}
          {mode !== 'reset' && (
            <Field name="email" label="Adresse email">
              <input
                id="email"
                type="email"
                value={form.data.email}
                onChange={(e) => form.setData('email', e.target.value)}
                autoComplete="email"
                required
                maxLength={254}
              />
            </Field>
          )}
          {mode !== 'forgot' && (
            <Field
              name="password"
              label="Mot de passe"
              hint={mode === 'login' ? undefined : 'Au moins 12 caractères.'}
            >
              <input
                id="password"
                type="password"
                value={form.data.password}
                onChange={(e) => form.setData('password', e.target.value)}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
                minLength={mode === 'login' ? 1 : 12}
                maxLength={128}
              />
            </Field>
          )}
          {(mode === 'signup' || mode === 'reset') && (
            <Field name="passwordConfirmation" label="Confirmer le mot de passe">
              <input
                id="passwordConfirmation"
                type="password"
                value={form.data.passwordConfirmation}
                onChange={(e) => form.setData('passwordConfirmation', e.target.value)}
                autoComplete="new-password"
                required
              />
            </Field>
          )}
          {mode === 'signup' && (
            <label className="check-label">
              <input
                type="checkbox"
                checked={form.data.adult}
                onChange={(e) => form.setData('adult', e.target.checked)}
                required
              />
              Je confirme être majeur et titulaire de ce compte. Pour un mineur bénéficiaire, je
              serai son représentant légal.
            </label>
          )}
          <button className="button" disabled={form.processing}>
            {form.processing
              ? 'Un instant…'
              : {
                  login: 'Me connecter',
                  signup: 'Créer mon compte',
                  forgot: 'Demander un lien',
                  reset: 'Enregistrer le mot de passe',
                }[mode]}
            <ArrowUpRight size={18} />
          </button>
        </form>
        <div className="auth-links">
          <Link href={mode === 'login' ? '/inscription' : '/connexion'}>
            {mode === 'login'
              ? 'Pas encore de compte ? S’inscrire'
              : 'Déjà un compte ? Se connecter'}
          </Link>
          {mode === 'login' && <Link href="/mot-de-passe-oublie">Mot de passe oublié ?</Link>}
        </div>
        {mode === 'signup' && (
          <p className="muted small">
            En savoir plus sur{' '}
            <Link className="text-link" href="/confidentialite">
              l’utilisation de vos données ↗
            </Link>
          </p>
        )}
      </div>
    </Layout>
  )
}
