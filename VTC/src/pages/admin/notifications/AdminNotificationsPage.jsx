import { useState } from 'react'
import { navigateTo, resolveRoute } from '../../../routes.jsx'
import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import AdminFilterBuilder from '../components/AdminFilterBuilder.jsx'
import { applyAdminFilters } from '../components/adminFilterUtils.js'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedNotifications } from '../mocks/adminDemoData.js'
import formatAdminDate from '../utils/formatAdminDate.js'
import '../components/adminListControls.css'
import './notifications.css'

const notificationStatusLabels = {
  A_ENVOYER: 'À envoyer',
  ENVOYEE: 'Envoyée',
  ECHEC: 'Échec',
}

function getDeliveryStatus(notification) {
  return notification.status === 'LUE' ? 'ENVOYEE' : notification.status
}

function isRead(notification) {
  return Boolean(notification.readAt) || notification.status === 'LUE'
}

function getReadState(notification) {
  if (getDeliveryStatus(notification) !== 'ENVOYEE') return 'NON_APPLICABLE'
  return isRead(notification) ? 'LUE' : 'NON_LUE'
}

function getReadStateLabel(notification) {
  const state = getReadState(notification)
  if (state === 'LUE') return 'Lue'
  if (state === 'NON_LUE') return 'Non lue'
  return 'Non applicable'
}

function getAdminTarget(notification) {
  const { targetPath } = notification
  if (typeof targetPath !== 'string' || !/^\/admin(?:\/|$)/.test(targetPath)) {
    return null
  }

  try {
    return resolveRoute(targetPath)?.role === 'admin' ? targetPath : null
  } catch (error) {
    if (error instanceof URIError) return null
    throw error
  }
}

function StatusBadge({ status, label, prefix }) {
  const statusClass = String(status)
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '')

  return (
    <span className={`notification-status notification-status--${statusClass}`}>
      {prefix}{label}
    </span>
  )
}

export default function AdminNotificationsPage({ isFloatingPanel = false }) {
  const PageContainer = isFloatingPanel ? 'div' : 'main'
  const [filters, setFilters] = useState([])
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.notifications.v1',
    simulatedNotifications,
  )

  const statuses = [...new Set(items.map(getDeliveryStatus).filter(Boolean))]
  const filterFields = [
    { key: 'title', label: 'Titre', type: 'text', getValue: (item) => item.title },
    { key: 'message', label: 'Contenu', type: 'text', getValue: (item) => item.message },
    { key: 'type', label: 'Type', type: 'text', getValue: (item) => item.type },
    { key: 'channel', label: 'Canal', type: 'text', getValue: (item) => item.channel },
    {
      key: 'deliveryStatus',
      label: 'État d’envoi',
      type: 'select',
      options: statuses.map((status) => ({
        value: status,
        label: notificationStatusLabels[status] ?? status,
      })),
      getValue: getDeliveryStatus,
    },
    {
      key: 'readState',
      label: 'Lecture',
      type: 'select',
      options: [
        { value: 'LUE', label: 'Lue' },
        { value: 'NON_LUE', label: 'Non lue' },
      ],
      getValue: getReadState,
    },
  ]
  const filteredNotifications = applyAdminFilters(items, filters, filterFields)
    .sort((left, right) => {
      const leftTime = Date.parse(left.createdAt)
      const rightTime = Date.parse(right.createdAt)
      const leftIsValid = Number.isFinite(leftTime)
      const rightIsValid = Number.isFinite(rightTime)
      if (!leftIsValid) return rightIsValid ? 1 : 0
      if (!rightIsValid) return -1
      return rightTime - leftTime
    })

  return (
    <PageContainer className="admin-empty-page admin-notifications">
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

        {items.length > 0 && (
          <AdminFilterBuilder
            fields={filterFields}
            filters={filters}
            onChange={setFilters}
          />
        )}

        {items.length === 0 ? (
          <section className="notifications-empty" aria-live="polite">
            Aucune notification d’exemple. Rechargez les exemples pour revoir la mise en page.
          </section>
        ) : filteredNotifications.length === 0 ? (
          <section className="admin-list-empty" aria-live="polite">
            Aucune notification ne correspond aux filtres.
          </section>
        ) : (
          <>
            <p className="admin-list-count" aria-live="polite">
              {filteredNotifications.length} notification{filteredNotifications.length > 1 ? 's' : ''}
            </p>
            {filteredNotifications.map((notification) => {
              const deliveryStatus = getDeliveryStatus(notification)
              const readState = getReadState(notification)
              const targetPath = getAdminTarget(notification)

              return (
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
                    <h2>{notification.title || 'Notification sans titre'}</h2>
                    <p>{notification.message || 'Contenu non disponible.'}</p>
                    {targetPath && (
                      <a
                        className="notification-card__target"
                        href={targetPath}
                        onClick={(event) => {
                          event.preventDefault()
                          navigateTo(targetPath)
                        }}
                      >
                        Ouvrir l’élément concerné
                      </a>
                    )}
                    <div className="notification-card__meta">
                      <span>{notification.type || 'Type non disponible'}</span>
                      <span>{notification.channel || 'Canal non disponible'}</span>
                      <time dateTime={notification.createdAt}>
                        {formatAdminDate(notification.createdAt)}
                      </time>
                    </div>
                  </div>
                  <div className="notification-card__statuses">
                    <StatusBadge
                      status={deliveryStatus}
                      label={notificationStatusLabels[deliveryStatus] ?? deliveryStatus ?? 'Non disponible'}
                    />
                    <StatusBadge
                      status={readState}
                      label={getReadStateLabel(notification)}
                      prefix="Lecture : "
                    />
                  </div>
                </article>
              )
            })}
          </>
        )}
      </div>
    </PageContainer>
  )
}
