import { Link } from '@adonisjs/inertia/react'
import { Head, router, useForm, usePage } from '@inertiajs/react'
import { RefreshCw, Send } from 'lucide-react'
import { Layout, PageIntro, Empty } from '~/components/layout'
import { Field, FormErrors } from '~/components/form'
import { PlayerNav } from '~/pages/player'
import { AdminNav } from '~/pages/admin'
import { date, type Message, type Conversation } from '~/lib/domain'

export default function Messages({
  messages,
  admin,
  conversations,
  conversationId,
  page,
  hasMore,
}: {
  messages: Message[]
  admin: boolean
  conversations: Conversation[]
  conversationId: number | null
  page: number
  hasMore: boolean
}) {
  const { user } = usePage().props
  const form = useForm({ body: '' })
  const base = admin ? `/admin/messages?conversation=${conversationId}&` : '/messages?'
  return (
    <Layout>
      <Head title="Conversation privée">
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <PageIntro
        eyebrow={admin ? 'ESPACE COACH' : 'VOTRE ESPACE ENZOBALL'}
        title={admin ? 'Vos conversations.' : 'Conversation avec Enzo.'}
      />
      <div className="container">
        {admin ? <AdminNav section="messages" /> : <PlayerNav section="messages" />}
        <div className={admin ? 'message-layout' : ''}>
          {admin && (
            <aside className="surface conversation-list">
              <h3>Joueurs</h3>
              {conversations.map((c) => (
                <Link
                  className={c.id === conversationId ? 'active' : ''}
                  key={c.id}
                  href={`/admin/messages?conversation=${c.id}`}
                >
                  {c.full_name}
                  <small>{c.email}</small>
                </Link>
              ))}
              {!conversations.length && <p className="small muted">Aucune conversation.</p>}
            </aside>
          )}
          <div className="surface">
            <div className="section-heading">
              <div>
                <p className="eyebrow">ÉCHANGE PRIVÉ</p>
                <p className="muted small">
                  Seuls le titulaire du compte et le coach ont accès à cet échange.
                </p>
              </div>
              <button
                className="icon-button"
                aria-label="Actualiser les messages"
                onClick={() => router.reload()}
              >
                <RefreshCw size={18} />
              </button>
            </div>
            <div className="messages-thread">
              {messages.length ? (
                messages.map((m) => (
                  <article
                    className={`message ${m.author_id === user?.id ? 'mine' : ''}`}
                    key={m.id}
                  >
                    <p>{m.body}</p>
                    <small>
                      {m.author_id === user?.id ? 'Vous' : 'Votre interlocuteur'} ·{' '}
                      {date(m.created_at)}
                      {m.author_id === user?.id && m.read_at ? ' · Lu' : ''}
                    </small>
                  </article>
                ))
              ) : (
                <Empty title="Le premier échange vous appartient.">
                  Préparez votre prochaine séance ou posez votre question à Enzo.
                </Empty>
              )}
            </div>
            <div className="pagination">
              {hasMore && <Link href={`${base}page=${page + 1}`}>Messages précédents</Link>}
              {page > 1 && <Link href={`${base}page=${page - 1}`}>Messages récents</Link>}
            </div>
            {(!admin || conversationId) && (
              <form
                className="form-stack"
                onSubmit={(e) => {
                  e.preventDefault()
                  form.post(admin ? `/admin/messages/${conversationId}` : '/messages', {
                    onSuccess: () => form.reset(),
                  })
                }}
              >
                <FormErrors errors={form.errors} />
                <Field
                  label="Votre message"
                  name="body"
                  hint="4 000 caractères maximum. Ne partagez pas de données médicales."
                >
                  <textarea
                    id="body"
                    value={form.data.body}
                    onChange={(e) => form.setData('body', e.target.value)}
                    maxLength={4000}
                    rows={3}
                    required
                  />
                </Field>
                <button className="button" disabled={form.processing}>
                  {form.processing ? 'Envoi…' : 'Envoyer le message'}
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
