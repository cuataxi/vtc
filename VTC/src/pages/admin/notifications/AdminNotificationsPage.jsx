import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedNotifications } from '../mocks/adminDemoData.js'
import formatAdminDate from '../utils/formatAdminDate.js'
import './notifications.css'

const notificationStatusLabels = {
  A_ENVOYER: 'À envoyer',
  ENVOYEE: 'Envoyée',
  ECHEC: 'Échec',
  LUE: 'Lue',
}

export default function AdminNotificationsPage() {
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.notifications.v1',
    simulatedNotifications,
  )

  return (
    <main className="admin-empty-page admin-notifications">
      <header className="admin-empty-page__header">
        <p className="admin-empty-page__eyebrow">Administration</p>
        <h1>Notifications administratives</h1>
        <p className="admin-empty-page__description">
          Consultez les notifications disponibles pour l’administration.
        </p>
      </header>

      <div className="notifications-content">
        <AdminDemoDataTools
          count={items.length}
          error={error}
          message={message}
          onClear={clear}
          onRestore={restore}
        />

        {items.length === 0 ? (
          <section className="notifications-empty" aria-live="polite">
            Aucune notification d’exemple. Rechargez les exemples pour revoir la mise en page.
          </section>
        ) : (
          items.map((notification) => (
            <article className="notification-card" key={notification.id}>
              <span className="notification-card__icon" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
                </svg>
              </span>
              <div className="notification-card__body">
                <h2>{notification.title}</h2>
                <p>{notification.message}</p>
                <div className="notification-card__meta">
                  <span>{notification.type}</span>
                  <span>{notification.channel}</span>
                  <time dateTime={notification.createdAt}>
                    {formatAdminDate(notification.createdAt)}
                  </time>
                </div>
              </div>
              <span
                className={`notification-status notification-status--${notification.status.toLowerCase()}`}
              >
                {notificationStatusLabels[notification.status] ?? notification.status}
              </span>
            </article>
          ))
        )}
      </div>
    </main>
  )
}
