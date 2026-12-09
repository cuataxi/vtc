import DriverLink from '../../driver/components/DriverLink.jsx'
import StatePanel from '../../driver/components/StatePanel.jsx'
import { icons } from '../../driver/icons.js'
import { useAsync } from '../../driver/hooks/useAsync.js'
import { getConversations } from '../../driver/services/driverService.js'
import { DRIVER_PATHS } from '../../driver/navigation.js'
import { formatDateTime } from '../../driver/utils/format.js'

function MessagesPage() {
  const conversations = useAsync(getConversations)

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

  if (conversations.data.length === 0) {
    return <StatePanel icon="messages" title="Aucune conversation" />
  }

  return (
    <section className="content-section is-first inbox-page" aria-labelledby="messages-title">
      <div className="section-heading">
        <div className="section-title">
          <icons.messages size={30} />
          <h2 id="messages-title">Vos conversations</h2>
        </div>
      </div>
      <div className="inbox-list">
        {conversations.data.map((conversation) => {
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
              <icons.chevron size={18} />
            </DriverLink>
          )
        })}
      </div>
    </section>
  )
}

export default MessagesPage
