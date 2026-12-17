import { useState } from 'react'
import DriverLink from '../components/DriverLink.jsx'
import StatePanel from '../components/StatePanel.jsx'
import { icons } from '../icons.js'
import { useAsync } from '../hooks/useAsync.js'
import {
  getConversations,
  getMessageContacts,
  getSavedMessages,
  globalSearch,
  openConversation,
  toggleConversationFavorite,
} from '../services/driverService.js'
import { DRIVER_PATHS } from '../navigation.js'
import { formatDateTime } from '../utils/format.js'
import { navigateTo } from '../../../navigation.js'
import { getErrorMessage } from '../utils/messages.js'

function MessagesPage() {
  const conversations = useAsync(getConversations)
  const contacts = useAsync(getMessageContacts)
  const [isChoosingContact, setIsChoosingContact] = useState(false)
  const [startingContactId, setStartingContactId] = useState(null)
  const [startError, setStartError] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [periodFilter, setPeriodFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('recent')
  const [favoriteActionId, setFavoriteActionId] = useState(null)
  const [savedMessages, setSavedMessages] = useState([])
  const [showSavedMessages, setShowSavedMessages] = useState(false)
  const [savedError, setSavedError] = useState('')
  const [globalQuery, setGlobalQuery] = useState('')
  const [globalResults, setGlobalResults] = useState(null)
  const [globalSearchError, setGlobalSearchError] = useState('')
  const [isGlobalSearching, setIsGlobalSearching] = useState(false)

  async function handleOpenContact(contactId) {
    setStartingContactId(contactId)
    setStartError('')
    try {
      const conversationId = await openConversation(contactId)
      setStartingContactId(null)
      navigateTo(`${DRIVER_PATHS.messages}/${conversationId}`)
    } catch (error) {
      setStartError(getErrorMessage(error))
      setStartingContactId(null)
    }
  }

  async function handleFavorite(conversationId) {
    setFavoriteActionId(conversationId)
    setStartError('')
    try {
      await toggleConversationFavorite(conversationId)
      conversations.reload()
    } catch (error) {
      setStartError(getErrorMessage(error))
    } finally {
      setFavoriteActionId(null)
    }
  }

  async function handleLoadSavedMessages() {
    setShowSavedMessages((current) => !current)
    setSavedError('')
    if (!showSavedMessages) {
      try {
        setSavedMessages(await getSavedMessages())
      } catch (error) {
        setSavedError(getErrorMessage(error))
      }
    }
  }

  async function handleGlobalSearch(event) {
    event.preventDefault()
    setIsGlobalSearching(true)
    setGlobalSearchError('')
    try {
      setGlobalResults(await globalSearch(globalQuery))
    } catch (error) {
      setGlobalSearchError(getErrorMessage(error))
    } finally {
      setIsGlobalSearching(false)
    }
  }

  const latestUpdatedAt = (conversations.data ?? []).reduce(
    (latest, conversation) => {
      const timestamp = new Date(conversation.updatedAt).getTime()
      return Math.max(latest, timestamp)
    },
    0,
  )
  const periodLimit = periodFilter === 'today'
    ? latestUpdatedAt - 24 * 60 * 60 * 1000
    : periodFilter === 'week'
      ? latestUpdatedAt - 7 * 24 * 60 * 60 * 1000
      : null
  const filteredConversations = [...(conversations.data ?? [])]
    .filter((conversation) => typeFilter === 'all' || conversation.conversationType === typeFilter)
    .filter((conversation) => statusFilter === 'all'
      || (statusFilter === 'unread' && conversation.unreadCount > 0)
      || (statusFilter === 'favorite' && conversation.isFavorite))
    .filter((conversation) => !periodLimit || new Date(conversation.updatedAt).getTime() >= periodLimit)
    .sort((first, second) => sortOrder === 'alphabetical'
      ? first.contactName.localeCompare(second.contactName, 'fr-FR')
      : new Date(second.updatedAt) - new Date(first.updatedAt))

  if (conversations.status === 'loading') {
    return <StatePanel icon="clock" title="Chargement des messages…" loading />
  }

  if (conversations.status === 'error') {
    return (
      <StatePanel icon="alert" title="Impossible de charger les messages.">
        <button type="button" className="button button-primary placeholder-button" onClick={conversations.reload}>
          Réessayer
        </button>
      </StatePanel>
    )
  }

  return (
    <section className="content-section is-first inbox-page" aria-labelledby="messages-title">
      <div className="section-heading">
        <div className="section-title">
          <icons.messages size={30} />
          <h2 id="messages-title">Vos conversations</h2>
        </div>
        <div className="inbox-heading-actions">
          <button
            type="button"
            className="button button-secondary"
            aria-expanded={showSavedMessages}
            onClick={handleLoadSavedMessages}
          >
            Éléments enregistrés
          </button>
          <button
            type="button"
            className="button button-primary inbox-new-conversation"
            aria-expanded={isChoosingContact}
            aria-controls="message-contact-picker"
            onClick={() => {
              setIsChoosingContact((current) => !current)
              setStartError('')
            }}
          >
            Nouvelle conversation
          </button>
        </div>
      </div>

      {startError && <p className="inbox-error" role="alert">{startError}</p>}
      {savedError && <p className="inbox-error" role="alert">{savedError}</p>}
      {globalSearchError && <p className="inbox-error" role="alert">{globalSearchError}</p>}

      <form className="inbox-global-search" onSubmit={handleGlobalSearch}>
        <label className="visually-hidden" htmlFor="global-message-search">Recherche globale</label>
        <icons.search size={18} />
        <input
          id="global-message-search"
          type="search"
          value={globalQuery}
          onChange={(event) => setGlobalQuery(event.target.value)}
          placeholder="Rechercher utilisateurs, conversations, messages ou fichiers"
        />
        <button type="submit" className="button button-secondary" disabled={isGlobalSearching || !globalQuery.trim()}>
          {isGlobalSearching ? 'Recherche…' : 'Rechercher'}
        </button>
      </form>

      {globalResults && (
        <section className="inbox-global-results" aria-label="Résultats de la recherche globale">
          {[
            ['Utilisateurs', globalResults.users, 'name'],
            ['Groupes', globalResults.groups, 'name'],
          ].map(([title, items, nameKey]) => items.length > 0 && (
            <div key={title}>
              <h3>{title}</h3>
              {items.map((item) => <p key={item.id}>{item[nameKey]}</p>)}
            </div>
          ))}
          {globalResults.conversations.length > 0 && (
            <div>
              <h3>Conversations</h3>
              {globalResults.conversations.map((item) => (
                <DriverLink key={item.id} className="global-result-link" to={`${DRIVER_PATHS.messages}/${item.id}`}>
                  {item.name}
                </DriverLink>
              ))}
            </div>
          )}
          {globalResults.messages.length > 0 && (
            <div>
              <h3>Messages</h3>
              {globalResults.messages.map((item) => (
                <DriverLink key={item.id} className="global-result-link" to={`${DRIVER_PATHS.messages}/${item.conversationId}`}>
                  <strong>{item.conversationName}</strong> — {item.text}
                </DriverLink>
              ))}
            </div>
          )}
          {globalResults.files.length > 0 && (
            <div>
              <h3>Fichiers</h3>
              {globalResults.files.map((item) => (
                <DriverLink key={item.id} className="global-result-link" to={`${DRIVER_PATHS.messages}/${item.conversationId}`}>
                  {item.name}
                </DriverLink>
              ))}
            </div>
          )}
          {!globalResults.users.length && !globalResults.groups.length && !globalResults.conversations.length &&
            !globalResults.messages.length && !globalResults.files.length && (
              <p>Aucun résultat trouvé.</p>
            )}
        </section>
      )}

      {showSavedMessages && (
        <section className="saved-messages-panel" aria-labelledby="saved-messages-title">
          <h3 id="saved-messages-title">Éléments enregistrés</h3>
          {savedMessages.length === 0 ? (
            <p>Aucun message enregistré.</p>
          ) : (
            savedMessages.map((message) => (
              <DriverLink
                key={message.id}
                className="saved-message-item"
                to={`${DRIVER_PATHS.messages}/${message.conversationId}`}
              >
                <strong>{message.conversationName}</strong>
                <span>{message.text || (message.attachments[0]?.name ?? 'Pièce jointe')}</span>
              </DriverLink>
            ))
          )}
        </section>
      )}

      <div className="inbox-filter-bar" aria-label="Filtres des conversations">
        <label>
          Type
          <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
            <option value="all">Toutes</option>
            <option value="individual">Individuelles</option>
            <option value="group">Groupes</option>
          </select>
        </label>
        <label>
          Statut
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">Toutes</option>
            <option value="unread">Non lues</option>
            <option value="favorite">Favoris</option>
          </select>
        </label>
        <label>
          Période
          <select value={periodFilter} onChange={(event) => setPeriodFilter(event.target.value)}>
            <option value="all">Toute période</option>
            <option value="today">Aujourd’hui</option>
            <option value="week">7 derniers jours</option>
          </select>
        </label>
        <label>
          Trier
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="recent">Activité récente</option>
            <option value="alphabetical">Ordre alphabétique</option>
          </select>
        </label>
      </div>

      {isChoosingContact && (
        <section id="message-contact-picker" className="message-contact-picker" aria-labelledby="message-contact-title">
          <h3 id="message-contact-title">Choisir un contact</h3>
          {contacts.status === 'loading' && <p role="status">Chargement des contacts…</p>}
          {contacts.status === 'error' && (
            <div role="alert">
              <p>Impossible de charger les contacts.</p>
              <button type="button" className="button button-secondary" onClick={contacts.reload}>
                Réessayer
              </button>
            </div>
          )}
          {contacts.status === 'success' && (
            <div className="message-contact-picker__list">
              {contacts.data.map((contact) => {
                const ContactIcon = icons[contact.contactRole === 'Assistance' ? 'headset' : 'user']
                return (
                  <button
                    key={contact.id}
                    type="button"
                    className="message-contact-picker__contact"
                    disabled={startingContactId !== null}
                    onClick={() => handleOpenContact(contact.id)}
                  >
                    <ContactIcon size={19} />
                    <span>{contact.contactName}</span>
                    <small>{contact.contactRole}</small>
                    {startingContactId === contact.id && <span>Ouverture…</span>}
                  </button>
                )
              })}
            </div>
          )}
        </section>
      )}

      {filteredConversations.length === 0 ? (
        <StatePanel icon="messages" title="Aucune conversation" />
      ) : (
        <div className="inbox-list">
          {filteredConversations.map((conversation) => {
            const ContactIcon = icons[conversation.contactRole === 'Assistance' ? 'headset' : 'user']

            return (
              <DriverLink
                key={conversation.id}
                className={`inbox-card conversation-card${conversation.unreadCount ? ' is-unread' : ''}`}
                to={`${DRIVER_PATHS.messages}/${conversation.id}`}
                aria-label={`${conversation.contactName}, ${conversation.contactRole}${conversation.unreadCount ? `, ${conversation.unreadCount} messages non lus` : ''}`}
              >
                <span className="conversation-avatar" aria-hidden="true">
                  <ContactIcon size={22} />
                </span>
                <span className="inbox-card__content">
                  <span className="inbox-card__heading">
                    <span className="conversation-name">{conversation.contactName}</span>
                    <time dateTime={conversation.updatedAt}>{formatDateTime(conversation.updatedAt)}</time>
                  </span>
                  <span className="conversation-role">{conversation.contactRole}</span>
                  <span className="conversation-preview">{conversation.lastMessage}</span>
                </span>
                {conversation.unreadCount > 0 && (
                  <span className="conversation-unread-count" aria-label={`${conversation.unreadCount} messages non lus`}>
                    {conversation.unreadCount}
                  </span>
                )}
                <button
                  type="button"
                  className={`conversation-favorite${conversation.isFavorite ? ' is-selected' : ''}`}
                  aria-label={conversation.isFavorite ? 'Retirer cette conversation des favoris' : 'Ajouter cette conversation aux favoris'}
                  aria-pressed={conversation.isFavorite}
                  disabled={favoriteActionId === conversation.id}
                  onClick={(event) => {
                    event.preventDefault()
                    event.stopPropagation()
                    handleFavorite(conversation.id)
                  }}
                >
                  <icons.star size={17} />
                </button>
                <icons.chevron size={18} />
              </DriverLink>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default MessagesPage
