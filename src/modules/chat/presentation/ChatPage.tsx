import { Link, NavLink, useParams } from 'react-router'

const conversations = [
  { id: 'team', name: 'Team prodotto', preview: 'Aggiornamenti sul rilascio' },
  { id: 'anna', name: 'Anna Rossi', preview: 'Ci sentiamo domani' },
]

export function ChatPage() {
  const { conversationId } = useParams()
  const selected = conversations.find(({ id }) => id === conversationId)

  return (
    <main className="chat" data-detail={Boolean(conversationId)}>
      <section className="sidebar" aria-labelledby="conversations-heading">
        <h1 id="conversations-heading">Conversazioni</h1>
        <nav aria-label="Conversazioni">
          <ul>
            {conversations.map(({ id, name, preview }) => (
              <li key={id}>
                <NavLink to={`/conversations/${id}`}>
                  <strong>{name}</strong>
                  <span>{preview}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </section>
      <section className="detail" aria-labelledby="chat-heading">
        {conversationId && <Link to="/">Tutte le conversazioni</Link>}
        <h2 id="chat-heading">
          {selected?.name ??
            (conversationId
              ? 'Conversazione non trovata'
              : 'Seleziona una conversazione')}
        </h2>
        {selected && <p>{selected.preview}</p>}
      </section>
    </main>
  )
}
