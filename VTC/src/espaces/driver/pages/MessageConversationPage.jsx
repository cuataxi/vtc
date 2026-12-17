import { useCallback, useRef, useState } from 'react'
import DriverLink from '../components/DriverLink.jsx'
import StatePanel from '../components/StatePanel.jsx'
import { icons } from '../icons.js'
import { useAsync } from '../hooks/useAsync.js'
import {
  deleteMessage,
  editMessage,
  getConversation,
  sendMessage,
  searchMessages,
  toggleSavedMessage,
  toggleMessageReaction,
} from '../services/driverService.js'
import { DRIVER_PATHS } from '../navigation.js'
import { formatDateTime } from '../utils/format.js'
import { getErrorMessage } from '../utils/messages.js'

const MAX_ATTACHMENT_SIZE = 5 * 1024 * 1024
const ALLOWED_ATTACHMENT_EXTENSIONS = new Set([
  'jpg', 'jpeg', 'png', 'gif', 'webp', 'pdf', 'doc', 'docx', 'xls', 'xlsx',
  'ppt', 'pptx', 'mp3', 'wav', 'ogg', 'm4a',
])
const ACCEPTED_ATTACHMENT_TYPES =
  '.jpg,.jpeg,.png,.gif,.webp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.mp3,.wav,.ogg,.m4a'
const MESSAGE_REACTIONS = ['👍', '❤️', '😂', '😮', '🙏']

function formatFileSize(size) {
  if (size < 1024) {
    return `${size} octets`
  }
  if (size < 1024 * 1024) {
    return `${(size / 1024).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} Ko`
  }
  return `${(size / (1024 * 1024)).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} Mo`
}

function getAttachmentExtension(fileName) {
  return fileName.split('.').pop()?.toLowerCase() ?? ''
}

function MessageConversationPage({ conversationId }) {
  const fetchConversation = useCallback(() => getConversation(conversationId), [conversationId])
  const conversation = useAsync(fetchConversation)
  const fileInputRef = useRef(null)
  const attachmentSequence = useRef(0)
  const [draft, setDraft] = useState('')
  const [attachments, setAttachments] = useState([])
  const [isSending, setIsSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [attachmentError, setAttachmentError] = useState('')
  const [actionError, setActionError] = useState('')
  const [editingMessageId, setEditingMessageId] = useState(null)
  const [editDraft, setEditDraft] = useState('')
  const [pendingActionId, setPendingActionId] = useState(null)
  const [reactionMenuMessageId, setReactionMenuMessageId] = useState(null)
  const [conversationSearch, setConversationSearch] = useState('')
  const [conversationSearchResults, setConversationSearchResults] = useState(null)
  const [conversationSearchError, setConversationSearchError] = useState('')
  const [highlightedMessageId, setHighlightedMessageId] = useState(null)
  const [savedActionId, setSavedActionId] = useState(null)
  const ContactIcon = icons[conversation.data?.contactRole === 'Assistance' ? 'headset' : 'user']

  function handleFilesSelected(event) {
    const selectedFiles = Array.from(event.currentTarget.files ?? [])
    const acceptedFiles = []
    const rejectedFiles = []

    selectedFiles.forEach((file) => {
      if (
        file.size > MAX_ATTACHMENT_SIZE ||
        !ALLOWED_ATTACHMENT_EXTENSIONS.has(getAttachmentExtension(file.name))
      ) {
        rejectedFiles.push(file.name)
      } else {
        attachmentSequence.current += 1
        acceptedFiles.push({
          id: `draft-attachment-${Date.now()}-${attachmentSequence.current}`,
          file,
        })
      }
    })

    if (acceptedFiles.length > 0) {
      setAttachments((current) => [...current, ...acceptedFiles])
    }
    setAttachmentError(
      rejectedFiles.length > 0
        ? `Fichier(s) refusé(s) : ${rejectedFiles.join(', ')}. Formats autorisés : images, PDF, documents Office et audio (5 Mo maximum par fichier).`
        : '',
    )
    event.currentTarget.value = ''
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if ((!draft.trim() && attachments.length === 0) || isSending) {
      return
    }

    setIsSending(true)
    setSendError('')
    setAttachmentError('')
    try {
      await sendMessage(conversationId, draft, attachments.map((attachment) => attachment.file))
      setDraft('')
      setAttachments([])
      conversation.reload()
    } catch (error) {
      setSendError(getErrorMessage(error))
    } finally {
      setIsSending(false)
    }
  }

  async function handleReaction(messageId, emoji) {
    setPendingActionId(`${messageId}:${emoji}`)
    setActionError('')
    try {
      await toggleMessageReaction(conversationId, messageId, emoji)
      conversation.reload()
    } catch (error) {
      setActionError(getErrorMessage(error))
    } finally {
      setPendingActionId(null)
    }
  }

  async function handleEdit(event, messageId) {
    event.preventDefault()
    setPendingActionId(messageId)
    setActionError('')
    try {
      await editMessage(conversationId, messageId, editDraft)
      setEditingMessageId(null)
      setEditDraft('')
      conversation.reload()
    } catch (error) {
      setActionError(getErrorMessage(error))
    } finally {
      setPendingActionId(null)
    }
  }

  async function handleDelete(messageId) {
    if (!window.confirm('Supprimer ce message ? Il sera remplacé par une mention dans l’historique.')) {
      return
    }
    setPendingActionId(messageId)
    setActionError('')
    try {
      await deleteMessage(conversationId, messageId)
      conversation.reload()
    } catch (error) {
      setActionError(getErrorMessage(error))
    } finally {
      setPendingActionId(null)
    }
  }

  async function handleConversationSearch(event) {
    event.preventDefault()
    setConversationSearchError('')
    try {
      setConversationSearchResults(await searchMessages(conversationId, conversationSearch))
    } catch (error) {
      setConversationSearchError(getErrorMessage(error))
    }
  }

  async function handleSaveMessage(messageId) {
    setSavedActionId(messageId)
    setActionError('')
    try {
      await toggleSavedMessage(conversationId, messageId)
      conversation.reload()
    } catch (error) {
      setActionError(getErrorMessage(error))
    } finally {
      setSavedActionId(null)
    }
  }

  function openSearchResult(messageId) {
    setHighlightedMessageId(messageId)
    window.requestAnimationFrame(() => {
      document.getElementById(`message-${messageId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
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

      <form className="conversation-search" onSubmit={handleConversationSearch}>
        <label className="visually-hidden" htmlFor="conversation-message-search">Rechercher dans cette conversation</label>
        <icons.search size={17} />
        <input
          id="conversation-message-search"
          type="search"
          value={conversationSearch}
          onChange={(event) => setConversationSearch(event.target.value)}
          placeholder="Rechercher dans cette conversation"
        />
        <button type="submit" className="button button-secondary" disabled={!conversationSearch.trim()}>
          Rechercher
        </button>
      </form>
      {conversationSearchError && <p className="inbox-error" role="alert">{conversationSearchError}</p>}
      {conversationSearchResults && (
        <section className="conversation-search-results" aria-label="Résultats dans la conversation">
          {conversationSearchResults.length === 0 ? (
            <p>Aucun message trouvé.</p>
          ) : conversationSearchResults.map((result) => (
            <button key={result.id} type="button" onClick={() => openSearchResult(result.id)}>
              <time dateTime={result.sentAt}>{formatDateTime(result.sentAt)}</time>
              <span>{result.text || result.attachmentNames.join(', ')}</span>
            </button>
          ))}
        </section>
      )}

      <div className="conversation-messages" aria-live="polite">
        {conversation.data.messages.map((message) => {
          const reactionGroups = (message.reactions ?? []).reduce((groups, reaction) => {
            groups[reaction.emoji] ??= []
            groups[reaction.emoji].push(reaction)
            return groups
          }, {})

          return (
            <article
              key={message.id}
              id={`message-${message.id}`}
              className={`message-bubble${message.sender === 'driver' ? ' is-outgoing' : ''}${highlightedMessageId === message.id ? ' is-highlighted' : ''}`}
            >
              {message.deleted ? (
                <p className="message-deleted">Ce message a été supprimé.</p>
              ) : editingMessageId === message.id ? (
                <form className="message-edit-form" onSubmit={(event) => handleEdit(event, message.id)}>
                  <label className="visually-hidden" htmlFor={`edit-${message.id}`}>Modifier le message</label>
                  <textarea
                    id={`edit-${message.id}`}
                    value={editDraft}
                    onChange={(event) => setEditDraft(event.target.value)}
                    maxLength="1000"
                    rows="3"
                    required
                  />
                  <div className="message-action-buttons">
                    <button
                      type="submit"
                      className="button button-primary"
                      disabled={!editDraft.trim() || pendingActionId !== null}
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      className="button button-secondary"
                      onClick={() => setEditingMessageId(null)}
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <span className="message-author">
                    {message.sender === 'driver' ? 'Vous' : conversation.data.contactName}
                  </span>
                  {message.text && <p>{message.text}</p>}
                  {message.attachments?.map((attachment) => {
                    const attachmentUrl = attachment.url
                    return (
                      <div className="message-attachment" key={attachment.id}>
                        {attachment.type?.startsWith('image/') && attachmentUrl && (
                          <a href={attachmentUrl} target="_blank" rel="noreferrer">
                            <img src={attachmentUrl} alt={`Aperçu de ${attachment.name}`} />
                          </a>
                        )}
                        <div className="message-attachment__details">
                          <span>{attachment.name}</span>
                          <small>
                            {attachment.type || 'Type inconnu'} · {formatFileSize(attachment.size)}
                          </small>
                          {attachmentUrl && (
                            <a href={attachmentUrl} download={attachment.name}>
                              Télécharger
                            </a>
                          )}
                        </div>
                      </div>
                    )
                  })}
                  {message.edited && <span className="message-edited">Modifié</span>}

                  {Object.entries(reactionGroups).length > 0 && (
                    <div className="message-reactions" aria-label="Réactions">
                      {Object.entries(reactionGroups).map(([emoji, reactions]) => {
                        const hasReacted = reactions.some((reaction) => reaction.userId === 'driver')
                        return (
                          <button
                            key={emoji}
                            type="button"
                            className={`message-reaction${hasReacted ? ' is-selected' : ''}`}
                            aria-pressed={hasReacted}
                            aria-label={`${emoji}, ${reactions.length} réaction(s)${hasReacted ? ', votre réaction' : ''}`}
                            disabled={pendingActionId !== null}
                            onClick={() => handleReaction(message.id, emoji)}
                          >
                            {emoji} {reactions.length}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  <div className="message-actions">
                    <button
                      type="button"
                      className={`message-action-button${message.saved ? ' is-selected' : ''}`}
                      aria-pressed={message.saved}
                      disabled={savedActionId === message.id}
                      onClick={() => handleSaveMessage(message.id)}
                    >
                      {message.saved ? 'Retirer des favoris' : 'Enregistrer'}
                    </button>
                    <button
                      type="button"
                      className="message-action-button"
                      aria-expanded={reactionMenuMessageId === message.id}
                      onClick={() => setReactionMenuMessageId(
                        reactionMenuMessageId === message.id ? null : message.id,
                      )}
                    >
                      Réagir
                    </button>
                    {message.sender === 'driver' && (
                      <>
                        {message.text && (
                          <button
                            type="button"
                            className="message-action-button"
                            onClick={() => {
                              setEditingMessageId(message.id)
                              setEditDraft(message.text)
                              setActionError('')
                            }}
                          >
                            Modifier
                          </button>
                        )}
                        <button
                          type="button"
                          className="message-action-button is-danger"
                          disabled={pendingActionId !== null}
                          onClick={() => handleDelete(message.id)}
                        >
                          Supprimer
                        </button>
                      </>
                    )}
                  </div>
                  {reactionMenuMessageId === message.id && (
                    <div className="message-reaction-picker" aria-label="Choisir une réaction">
                      {MESSAGE_REACTIONS.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          aria-label={`Réagir avec ${emoji}`}
                          disabled={pendingActionId !== null}
                          onClick={() => handleReaction(message.id, emoji)}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
              <time dateTime={message.sentAt}>{formatDateTime(message.sentAt)}</time>
            </article>
          )
        })}
      </div>

      {actionError && <p className="inbox-error" role="alert">{actionError}</p>}
      {attachmentError && <p className="inbox-error" role="alert">{attachmentError}</p>}
      {sendError && <p className="inbox-error" role="alert">{sendError}</p>}
      {attachments.length > 0 && (
        <ul className="conversation-pending-attachments" aria-label="Pièces jointes à envoyer">
          {attachments.map(({ id, file }) => (
            <li key={id}>
              <span>{file.name} · {formatFileSize(file.size)}</span>
              <button
                type="button"
                className="message-action-button is-danger"
                aria-label={`Retirer ${file.name}`}
                onClick={() => setAttachments((current) => current.filter((item) => item.id !== id))}
              >
                Retirer
              </button>
            </li>
          ))}
        </ul>
      )}
      <form className="conversation-compose" onSubmit={handleSubmit}>
        <div className="conversation-compose__input">
          <label className="visually-hidden" htmlFor="message-draft">Votre message</label>
          <textarea
            id="message-draft"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Écrire un message…"
            rows="2"
            maxLength="1000"
            required={attachments.length === 0}
          />
          <input
            ref={fileInputRef}
            className="visually-hidden"
            type="file"
            accept={ACCEPTED_ATTACHMENT_TYPES}
            multiple
            onChange={handleFilesSelected}
          />
          <button
            type="button"
            className="button button-secondary conversation-attach"
            onClick={() => fileInputRef.current?.click()}
          >
            Joindre un fichier
          </button>
        </div>
        <button
          type="submit"
          className="button button-primary"
          aria-label={isSending ? 'Envoi du message' : sendError ? 'Réessayer l’envoi' : 'Envoyer le message'}
          disabled={(!draft.trim() && attachments.length === 0) || isSending}
        >
          <icons.send size={20} />
          <span>{isSending ? 'Envoi…' : sendError ? 'Réessayer' : 'Envoyer'}</span>
        </button>
      </form>
    </section>
  )
}

export default MessageConversationPage
