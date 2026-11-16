import { Head } from '@inertiajs/react'
import { Layout, PageIntro, ButtonLink } from '~/components/layout'
export default function ServerError() {
  return (
    <Layout>
      <Head title="Service temporairement indisponible" />
      <div className="container narrow">
        <PageIntro
          eyebrow="UNE PAUSE DANS LE JEU"
          title="Le service est temporairement indisponible."
        />
        <p className="muted">
          Réessayez dans quelques instants. Pour un paiement, consultez vos séances avant de
          renouveler une tentative.
        </p>
        <ButtonLink href="/">Revenir à l’accueil</ButtonLink>
      </div>
    </Layout>
  )
}
