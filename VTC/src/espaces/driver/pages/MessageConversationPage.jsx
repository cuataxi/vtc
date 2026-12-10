import { useCallback, useState } from 'react'
import DriverLink from '../components/DriverLink.jsx'
import StatePanel from '../components/StatePanel.jsx'
import { icons } from '../icons.js'
import { useAsync } from '../hooks/useAsync.js'
import { getConversation, sendMessage } from '../services/driverService.js'
import { DRIVER_PATHS } from '../navigation.js'
import { formatDateTime } from '../utils/format.js'
import { getErrorMessage } from '../utils/messages.js'

function MessageConversationPage({ conversationId }) {
  const fetchConversation = useCallback(() => getConversation(conversationId), [conversationId])
  const conversation = useAsync(fetchConversation)
  const [draft, setDraft] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const ContactIcon = icons[conversation.data?.contactRole === 'Assistance' ? 'headset' : 'user']

  async function handleSubmit(event) {
    event.preventDefault()
    if (!draft.trim() || isSending) {
      return
    }

    setIsSending(true)
    setSendError('')
    try {
      await sendMessage(conversationId, draft)
      setDraft('')
      conversation.reload()
    } catch (error) {
      setSendError(getErrorMessage(error))
    } finally {
      setIsSending(false)
    }
  }

  if (conversation.status === 'loading') {
    return <StatePanel icon="clock" title="Chargement de la conversation…" loading />
  }

  if (conversation.status === 'error') {
    return (
      <StatePanel icon="alert" title="Conversation introuvable ou indisponible.">
        <DriverLink className="button button-primary placeholder-button" to={DRIVER_PATHS.messages}>
          Retour aux messages
        </DriverLink>
      </StatePanel>
    )
  }

  return (
    <section className="conversation-view" aria-labelledby="conversation-title">
      <div className="conversation-view__header">
        <DriverLink
          className="button button-secondary conversation-back"
          to={DRIVER_PATHS.messages}
          aria-label="Retour aux messages"
        >
          <icons.chevron size={18} />
        </DriverLink>
        <span className="conversation-avatar" aria-hidden="true">
          <ContactIcon size={22} />
        </span>
        <div>
          <h2 id="conversation-title">{conversation.data.contactName}</h2>
          <p>{conversation.data.contactRole}</p>
        </div>
      </div>

      <div className="conversation-messages" aria-live="polite">
        {conversation.data.messages.map((message) => (
          <article
            key={message.id}
            className={`message-bubble${message.sender === 'driver' ? ' is-outgoing' : ''}`}
          >
            <p>{message.text}</p>
            <time dateTime={message.sentAt}>{formatDateTime(message.sentAt)}</time>
          </article>
        ))}
      </div>

      {sendError && <p className="inbox-error" role="alert">{sendError}</p>}
      <form className="conversation-compose" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="message-draft">Votre message</label>
        <textarea
          id="message-draft"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Écrire un message…"
          rows="2"
          maxLength="1000"
          required
        />
        <button
          type="submit"
          className="button button-primary"
          aria-label="Envoyer le message"
          disabled={!draft.trim() || isSending}
        >
          <icons.send size={20} />
          <span>{isSending ? 'Envoi…' : 'Envoyer'}</span>
        </button>
      </form>
    </section>
  )
}

export default MessageConversationPage
