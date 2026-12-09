import { useState } from 'react'
import { icons } from '../../driver/icons.js'
import StatePanel from '../../driver/components/StatePanel.jsx'
import { useAsync } from '../../driver/hooks/useAsync.js'
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../../driver/services/driverService.js'
import { formatDateTime } from '../../driver/utils/format.js'
import { getErrorMessage } from '../../driver/utils/messages.js'

function NotificationsPage() {
  const notifications = useAsync(getNotifications)
  const [updatingId, setUpdatingId] = useState(null)
  const [error, setError] = useState('')

  async function markRead(notificationId) {
    setUpdatingId(notificationId)
    setError('')
    try {
      await markNotificationRead(notificationId)
      notifications.reload()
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
      notifications.reload()
    } catch (actionError) {
      setError(getErrorMessage(actionError))
    } finally {
      setUpdatingId(null)
    }
  }

  if (notifications.status === 'loading') {
    return <StatePanel icon="clock" title="Chargement des notifications…" loading />
  }

  if (notifications.status === 'error') {
    return (
      <StatePanel icon="alert" title="Impossible de charger les notifications.">
        <button type="button" className="button button-primary placeholder-button" onClick={notifications.reload}>
          Réessayer
        </button>
      </StatePanel>
    )
  }

  const unreadCount = notifications.data.filter((notification) => !notification.read).length

  return (
    <section className="content-section is-first inbox-page" aria-labelledby="notifications-title">
      <div className="section-heading">
        <div className="section-title">
          <icons.notifications size={30} />
          <h2 id="notifications-title">Votre activité récente</h2>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            className="button button-secondary inbox-mark-all"
            onClick={markAllRead}
            disabled={updatingId !== null}
          >
            Tout marquer comme lu
          </button>
        )}
      </div>

      {error && <p className="inbox-error" role="alert">{error}</p>}

      {notifications.data.length === 0 ? (
        <StatePanel icon="notifications" title="Aucune notification" />
      ) : (
        <div className="inbox-list">
          {notifications.data.map((notification) => {
            const NotificationIcon = icons[notification.icon]

            return (
              <article
                key={notification.id}
                className={`inbox-card notification-card${notification.read ? '' : ' is-unread'}`}
              >
                <span className="inbox-card__icon">
                  <NotificationIcon size={21} />
                </span>
                <div className="inbox-card__content">
                  <div className="inbox-card__heading">
                    <h3>{notification.title}</h3>
                    {!notification.read && <span className="inbox-unread-label">Non lu</span>}
                  </div>
                  <p>{notification.body}</p>
                  <time dateTime={notification.createdAt}>{formatDateTime(notification.createdAt)}</time>
                </div>
                {!notification.read && (
                  <button
                    type="button"
                    className="inbox-icon-button"
                    aria-label={`Marquer « ${notification.title} » comme lue`}
                    title="Marquer comme lu"
                    disabled={updatingId !== null}
                    onClick={() => markRead(notification.id)}
                  >
                    <icons.check size={19} />
                  </button>
                )}
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default NotificationsPage
