import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useAsync } from '../hooks/useAsync.js'
import { DRIVER_PATHS } from '../navigation.js'
import {
  getConversations,
  getInboxSummary,
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../services/driverService.js'
import { formatDateTime } from '../utils/format.js'
import { getErrorMessage } from '../utils/messages.js'
import DriverLink from './DriverLink.jsx'
import { icons } from '../icons.js'

function NotificationsPopover() {
  const notifications = useAsync(getNotifications)
  const [locallyRead, setLocallyRead] = useState(() => new Set())
  const [updatingId, setUpdatingId] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    window.addEventListener('driver-inbox-updated', notifications.reload)
    return () => window.removeEventListener('driver-inbox-updated', notifications.reload)
  }, [notifications.reload])

  async function markRead(notificationId) {
    setUpdatingId(notificationId)
    setError('')
    try {
      await markNotificationRead(notificationId)
      setLocallyRead((current) => new Set(current).add(notificationId))
    } catch (actionError) {
      setError(getErrorMessage(actionError))
    } finally {
      setUpdatingId(null)
    }
  }

  async function markAllRead() {
    setUpdatingId('all')
    setError('')
    try {
      await markAllNotificationsRead()
      setLocallyRead((current) =>
        new Set([...current, ...(notifications.data ?? []).map((notification) => notification.id)]),
      )
    } catch (actionError) {
      setError(getErrorMessage(actionError))
    } finally {
      setUpdatingId(null)
    }
  }

  const items = (notifications.data ?? []).map((notification) =>
    locallyRead.has(notification.id) ? { ...notification, read: true } : notification,
  )
  const unreadCount = items.filter((notification) => !notification.read).length

  return (
    <section className="driver-popover__panel" aria-labelledby="driver-notifications-title">
      <header className="driver-popover__header">
        <h2 id="driver-notifications-title">Notifications</h2>
        {unreadCount > 0 && <span className="driver-popover__unread">{unreadCount} non lue(s)</span>}
      </header>

      {unreadCount > 0 && (
        <button
          type="button"
          className="driver-popover__mark-all"
          disabled={updatingId !== null}
          onClick={markAllRead}
        >
          Tout marquer comme lu
        </button>
      )}

      {error && <p className="driver-popover__error" role="alert">{error}</p>}

      {notifications.status === 'loading' && (
        <p className="driver-popover__state" role="status">Chargement des notifications…</p>
      )}
      {notifications.status === 'error' && (
        <div className="driver-popover__state" role="alert">
          <p>Impossible de charger les notifications.</p>
          <button type="button" onClick={notifications.reload}>Réessayer</button>
        </div>
      )}
      {notifications.status === 'success' && items.length === 0 && (
        <p className="driver-popover__state">Aucune notification pour le moment.</p>
      )}
      {notifications.status === 'success' && items.length > 0 && (
        <ul className="driver-popover__list">
          {items.map((notification) => {
            const NotificationIcon = icons[notification.icon]

            return (
              <li
                key={notification.id}
                className={`driver-popover__notification${notification.read ? '' : ' is-unread'}`}
              >
                <span className="driver-popover__notification-icon" aria-hidden="true">
                  <NotificationIcon size={19} />
                </span>
                <div className="driver-popover__notification-content">
                  <h3>{notification.title}</h3>
                  <p>{notification.body}</p>
                  <time dateTime={notification.createdAt}>{formatDateTime(notification.createdAt)}</time>
                </div>
                {!notification.read && (
                  <button
                    type="button"
                    className="driver-popover__read-button"
                    aria-label={`Marquer « ${notification.title} » comme lue`}
                    title="Marquer comme lu"
                    disabled={updatingId !== null}
                    onClick={() => markRead(notification.id)}
                  >
                    <icons.check size={18} />
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

function MessagesPopover({ onNavigate }) {
  const conversations = useAsync(getConversations)
  const previews = conversations.data?.slice(0, 4) ?? []

  useEffect(() => {
    window.addEventListener('driver-inbox-updated', conversations.reload)
    return () => window.removeEventListener('driver-inbox-updated', conversations.reload)
  }, [conversations.reload])

  return (
    <section className="driver-popover__panel" aria-labelledby="driver-messages-title">
      <header className="driver-popover__header">
        <h2 id="driver-messages-title">Messages</h2>
      </header>

      {conversations.status === 'loading' && (
        <p className="driver-popover__state" role="status">Chargement des messages…</p>
      )}
      {conversations.status === 'error' && (
        <div className="driver-popover__state" role="alert">
          <p>Impossible de charger les messages.</p>
          <button type="button" onClick={conversations.reload}>Réessayer</button>
        </div>
      )}
      {conversations.status === 'success' && previews.length === 0 && (
        <p className="driver-popover__state">Aucun message pour le moment.</p>
      )}
      {conversations.status === 'success' && previews.length > 0 && (
        <ul className="driver-popover__list">
          {previews.map((conversation) => {
            const ContactIcon = icons[conversation.contactRole === 'Assistance' ? 'headset' : 'user']

            return (
              <li key={conversation.id}>
                <DriverLink
                  className={`driver-popover__message${conversation.unreadCount ? ' is-unread' : ''}`}
                  to={`${DRIVER_PATHS.messages}/${conversation.id}`}
                  onNavigate={onNavigate}
                  aria-label={`Conversation avec ${conversation.contactName}${conversation.unreadCount ? `, ${conversation.unreadCount} messages non lus` : ''}`}
                >
                  <span className="driver-popover__message-icon" aria-hidden="true">
                    <ContactIcon size={19} />
                  </span>
                  <span className="driver-popover__message-content">
                    <span className="driver-popover__message-heading">
                      <strong>{conversation.contactName}</strong>
                      <time dateTime={conversation.updatedAt}>
                        {formatDateTime(conversation.updatedAt)}
                      </time>
                    </span>
                    <span className="driver-popover__message-preview">{conversation.lastMessage}</span>
                  </span>
                  {conversation.unreadCount > 0 && (
                    <span className="driver-popover__message-unread" aria-hidden="true" />
                  )}
                </DriverLink>
              </li>
            )
          })}
        </ul>
      )}

      <DriverLink
        className="driver-popover__all-messages"
        to={DRIVER_PATHS.messages}
        onNavigate={onNavigate}
      >
        Voir tous les messages
        <icons.chevron size={17} />
      </DriverLink>
    </section>
  )
}

export default function DriverFloatingNav() {
  const { data, reload } = useAsync(getInboxSummary)
  const [panel, setPanel] = useState(null)
  const [isClosing, setIsClosing] = useState(false)
  const [popoverPosition, setPopoverPosition] = useState(null)
  const navRef = useRef(null)
  const popoverRef = useRef(null)
  const triggerRefs = useRef({})
  const closeTimer = useRef(null)

  useEffect(() => {
    function reloadInbox() {
      reload()
    }

    window.addEventListener('driver-inbox-updated', reloadInbox)
    return () => window.removeEventListener('driver-inbox-updated', reloadInbox)
  }, [reload])

  const closePanel = useCallback(() => {
    if (!panel || isClosing) {
      return
    }

    setIsClosing(true)
    closeTimer.current = window.setTimeout(() => {
      setPanel(null)
      setIsClosing(false)
      setPopoverPosition(null)
      closeTimer.current = null
    }, 180)
  }, [panel, isClosing])

  useEffect(
    () => () => {
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current)
      }
    },
    [],
  )

  useEffect(() => {
    if (!panel) {
      return undefined
    }

    function handlePointerDown(event) {
      if (
        !navRef.current?.contains(event.target) &&
        !popoverRef.current?.contains(event.target)
      ) {
        closePanel()
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closePanel()
        triggerRefs.current[panel]?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [panel, closePanel])

  useLayoutEffect(() => {
    if (!panel) {
      return undefined
    }

    function positionPopover() {
      const anchor = triggerRefs.current[panel]?.getBoundingClientRect()
      const popover = popoverRef.current
      if (!anchor || !popover) {
        return
      }

      const bounds = popover.getBoundingClientRect()
      const margin = 12
      const maxLeft = window.innerWidth - bounds.width - margin
      const left = Math.max(
        margin,
        Math.min(anchor.left + anchor.width / 2 - bounds.width / 2, maxLeft),
      )
      const availableAbove = Math.max(0, anchor.top - margin * 2)
      const availableBelow = Math.max(0, window.innerHeight - anchor.bottom - margin * 2)
      const placeAbove = availableAbove >= bounds.height || availableAbove >= availableBelow
      const availableHeight = Math.max(
        80,
        Math.min(
          window.innerHeight - margin * 2,
          placeAbove ? availableAbove : availableBelow,
        ),
      )
      const height = Math.min(bounds.height, availableHeight)
      const top = placeAbove ? anchor.top - height - margin : anchor.bottom + margin
      setPopoverPosition({ left, top, maxHeight: availableHeight })
    }

    positionPopover()
    const resizeObserver =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(positionPopover)
    if (resizeObserver && popoverRef.current) {
      resizeObserver.observe(popoverRef.current)
    }
    window.addEventListener('resize', positionPopover)
    return () => {
      window.removeEventListener('resize', positionPopover)
      resizeObserver?.disconnect()
    }
  }, [panel])

  function togglePanel(nextPanel) {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }

    if (panel === nextPanel && !isClosing) {
      closePanel()
      return
    }

    setPanel(nextPanel)
    setIsClosing(false)
  }

  const unreadNotifications = data?.unreadNotifications ?? 0
  const unreadMessages = data?.unreadMessages ?? 0
  const popoverStyle = popoverPosition
    ? {
        left: `${popoverPosition.left}px`,
        top: `${popoverPosition.top}px`,
        maxHeight: `${popoverPosition.maxHeight}px`,
      }
    : { visibility: 'hidden' }

  return (
    <nav
      ref={navRef}
      className="driver-floating-nav"
      aria-label="Navigation rapide du chauffeur"
    >
      <button
        ref={(element) => { triggerRefs.current.notifications = element }}
        type="button"
        className="driver-floating-nav__item"
        aria-label={`Notifications${unreadNotifications ? `, ${unreadNotifications} non lues` : ''}`}
        aria-expanded={panel === 'notifications' && !isClosing}
        aria-controls="driver-floating-nav-popover"
        title="Notifications"
        onClick={() => togglePanel('notifications')}
      >
        <icons.notifications size={22} />
        {unreadNotifications > 0 && (
          <span className="driver-floating-nav__count" aria-hidden="true">
            {unreadNotifications > 9 ? '9+' : unreadNotifications}
          </span>
        )}
      </button>
      <button
        ref={(element) => { triggerRefs.current.messages = element }}
        type="button"
        className="driver-floating-nav__item"
        aria-label={`Messages${unreadMessages ? `, ${unreadMessages} non lus` : ''}`}
        aria-expanded={panel === 'messages' && !isClosing}
        aria-controls="driver-floating-nav-popover"
        title="Messages"
        onClick={() => togglePanel('messages')}
      >
        <icons.messages size={22} />
        {unreadMessages > 0 && (
          <span className="driver-floating-nav__count" aria-hidden="true">
            {unreadMessages > 9 ? '9+' : unreadMessages}
          </span>
        )}
      </button>
      <DriverLink
        className="driver-floating-nav__item"
        to={DRIVER_PATHS.profile}
        aria-label="Accéder à mon profil chauffeur"
        aria-current={window.location.pathname === DRIVER_PATHS.profile ? 'page' : undefined}
        title="Mon profil"
        onNavigate={closePanel}
      >
        <icons.user size={22} />
      </DriverLink>
      {panel &&
        createPortal(
          <div
            ref={popoverRef}
            id="driver-floating-nav-popover"
            key={panel}
            className={`driver-popover${isClosing ? ' is-closing' : ''}`}
            role="region"
            aria-label={
              panel === 'notifications' ? 'Panneau des notifications' : 'Panneau des messages'
            }
            aria-hidden={isClosing}
            inert={isClosing}
            style={popoverStyle}
          >
            {panel === 'notifications' ? (
              <NotificationsPopover />
            ) : (
              <MessagesPopover onNavigate={closePanel} />
            )}
          </div>,
          document.body,
        )}
    </nav>
  )
}
