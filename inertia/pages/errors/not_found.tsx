import { Head } from '@inertiajs/react'
import { Layout, PageIntro, ButtonLink } from '~/components/layout'
export default function NotFound() {
  return (
    <Layout>
      <Head title="Page introuvable" />
      <div className="container narrow">
        <PageIntro eyebrow="404 / HORS-JEU" title="Cette page n’est pas sur le terrain." />
        <p className="muted">Vérifiez l’adresse ou revenez à l’accueil pour reprendre le jeu.</p>
        <ButtonLink href="/">Revenir à l’accueil</ButtonLink>
      </div>
    </Layout>
  )
}
