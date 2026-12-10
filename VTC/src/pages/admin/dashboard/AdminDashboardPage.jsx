import { navigateTo } from '../../../routes.jsx'
import AdminPageHeader from '../components/AdminPageHeader.jsx'
import AdminSortableHeader from '../components/AdminSortableHeader.jsx'
import AdminStateMessage from '../components/AdminStateMessage.jsx'
import AdminStatusBadge from '../components/AdminStatusBadge.jsx'
import { formatDate, formatNumber } from '../components/adminFormat.js'
import { toAdminSortTimestamp } from '../components/adminSortUtils.js'
import { rideStatusLabels } from '../components/statusLabels.js'
import useAdminSorting from '../components/useAdminSorting.js'
import { simulatedDashboardSummary } from './dashboard.mock.js'
import './dashboard.css'

function getRideSortValue(ride, key) {
  if (key === 'reference') return ride.reference
  if (key === 'trajet') return `${ride.adresseDepart} ${ride.adresseDestination}`
  if (key === 'date') return toAdminSortTimestamp(ride.dateCreation)
  if (key === 'statut') return rideStatusLabels[ride.statut] ?? ride.statut
  return null
}

const chartColors = ['#f2a900', '#69c4a1', '#ef8f9d', '#7f91c8']

const dashboardGroups = [
  {
    key: 'pending',
    label: 'En attente',
    statuses: ['EN_ATTENTE'],
  },
  {
    key: 'accepted',
    label: 'Acceptées',
    statuses: ['ACCEPTEE'],
  },
  {
    key: 'ongoing',
    label: 'En cours',
    statuses: ['CHAUFFEUR_EN_ROUTE', 'CHAUFFEUR_ARRIVE', 'EN_COURS'],
  },
  {
    key: 'closed',
    label: 'Terminées / annulées',
    statuses: ['TERMINEE', 'ANNULEE'],
  },
]

function DashboardIcon({ name }) {
  const commonProps = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'clients') {
    return (
      <svg {...commonProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" />
      </svg>
    )
  }

  if (name === 'drivers') {
    return (
      <svg {...commonProps}>
        <path d="m4 16 1.5-6a2 2 0 0 1 1.9-1.5h9.2a2 2 0 0 1 1.9 1.5L20 16v3H4v-3Z" />
        <path d="M5 13h14M7 16h.01M17 16h.01" />
      </svg>
    )
  }

  if (name === 'pending') {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <path d="M5 19V5m0 14h15M8 15l3-4 3 2 5-7" />
    </svg>
  )
}

function IndicatorCard({ label, value, linkLabel, href, icon, tone, detail }) {
  return (
    <article className={`dashboard-card dashboard-card--${tone}`}>
      <div className="dashboard-card__top">
        <span className="dashboard-card__icon">
          <DashboardIcon name={icon} />
        </span>
        <span className="dashboard-card__trend" aria-hidden="true">•••</span>
      </div>
      <p className="dashboard-card__label">{label}</p>
      <p className="dashboard-card__value">{formatNumber(value)}</p>
      <p className="dashboard-card__detail">{detail}</p>
      {href && (
        <button type="button" className="dashboard-card__link" onClick={() => navigateTo(href)}>
          {linkLabel}
          <span aria-hidden="true">→</span>
        </button>
      )}
    </article>
  )
}

function StatusDonut({ statuses, total }) {
  return (
    <div className="dashboard-donut">
      <svg viewBox="0 0 120 120" role="img" aria-label={`Répartition de ${total} courses`}>
        <circle className="dashboard-donut__track" cx="60" cy="60" r="48" pathLength="100" />
        {statuses.map(({ key, count, percentage, color }, index) => {
          const dashOffset = -statuses
            .slice(0, index)
            .reduce((sum, item) => sum + item.percentage, 0)

          return count > 0 ? (
            <circle
              key={key}
              className="dashboard-donut__segment"
              cx="60"
              cy="60"
              r="48"
              pathLength="100"
              stroke={color}
              strokeDasharray={`${percentage} ${100 - percentage}`}
              strokeDashoffset={dashOffset}
              style={{ animationDelay: `${index * 80}ms` }}
            />
          ) : null
        })}
      </svg>
      <div className="dashboard-donut__total">
        <strong>{formatNumber(total)}</strong>
        <span>Courses</span>
      </div>
    </div>
  )
}

export default function AdminDashboardPage({
  summary = simulatedDashboardSummary,
  loading = false,
  error = false,
  isSimulated = true,
  isFloatingPanel = false,
}) {
  const PageContainer = isFloatingPanel ? 'div' : 'main'
  const { sort, sortedRows: sortedRides, onSort } = useAdminSorting(
    summary?.recentRides ?? [],
    getRideSortValue,
  )
  const statusEntries = dashboardGroups.map((group, index) => ({
    ...group,
    count: summary
      ? group.statuses.reduce((total, status) => total + (summary.ridesByStatus[status] ?? 0), 0)
      : 0,
    color: chartColors[index],
  }))
  const totalRides = statusEntries.reduce((total, { count }) => total + count, 0)
  const statusesWithPercentages = statusEntries.map((entry) => ({
    ...entry,
    percentage: totalRides === 0 ? 0 : (entry.count / totalRides) * 100,
  }))
  const maxStatusCount = Math.max(...statusesWithPercentages.map(({ count }) => count), 1)

  return (
    <PageContainer className="admin-management">
      <AdminPageHeader
        title="Tableau de bord"
        description="Vue d’ensemble de l’activité de la plateforme."
        isSimulated={isSimulated}
      />
      <div className="dashboard-toolbar" aria-label="Vue du tableau de bord">
        <span>Vue globale</span>
        <span className="dashboard-toolbar__period">Données disponibles</span>
      </div>

      {loading ? (
        <section className="admin-panel">
          <AdminStateMessage variant="loading">Chargement du tableau de bord…</AdminStateMessage>
        </section>
      ) : error ? (
        <section className="admin-panel">
          <AdminStateMessage variant="error">
            Une erreur est survenue. Veuillez réessayer.
          </AdminStateMessage>
        </section>
      ) : !summary ? (
        <section className="admin-panel">
          <AdminStateMessage>Aucune donnée à afficher.</AdminStateMessage>
        </section>
      ) : (
        <>
          <section className="dashboard-indicators" aria-label="Indicateurs globaux">
            <IndicatorCard
              label="Clients"
              value={summary.clientsCount}
              linkLabel="Voir les clients"
              href="/admin/clients"
              icon="clients"
              tone="yellow"
              detail="Comptes enregistrés"
            />
            <IndicatorCard
              label="Chauffeurs"
              value={summary.driversCount}
              linkLabel="Voir les chauffeurs"
              href="/admin/drivers"
              icon="drivers"
              tone="green"
              detail="Chauffeurs enregistrés"
            />
            <IndicatorCard
              label="Dossiers chauffeurs en attente"
              value={summary.pendingDriverFilesCount}
              linkLabel="Voir les dossiers"
              href="/admin/drivers"
              icon="pending"
              tone="pink"
              detail="À examiner"
            />
            <IndicatorCard
              label="Courses au total"
              value={totalRides}
              linkLabel="Voir les transactions"
              href="/admin/transactions"
              icon="rides"
              tone="blue"
              detail="Toutes les courses"
            />
          </section>

          <div className="dashboard-charts">
            <section className="dashboard-chart-card" aria-label="Répartition des courses">
              <header className="dashboard-chart-card__header">
                <div>
                  <p className="dashboard-chart-card__eyebrow">Vue globale</p>
                  <h2>Répartition des courses</h2>
                </div>
              </header>
              <div className="dashboard-donut-layout">
                <StatusDonut statuses={statusesWithPercentages} total={totalRides} />
                <ul className="dashboard-legend">
                  {statusesWithPercentages.map(({ key, label, count, percentage, color }) => (
                    <li key={key}>
                      <span className="dashboard-legend__dot" style={{ backgroundColor: color }} />
                      <span>{label}</span>
                      <strong>{formatNumber(count)}</strong>
                      <small>{Math.round(percentage)} %</small>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="dashboard-chart-card" aria-label="Courses par statut">
              <header className="dashboard-chart-card__header">
                <div>
                  <p className="dashboard-chart-card__eyebrow">Détail des statuts</p>
                  <h2>Courses par statut</h2>
                </div>
              </header>
              <div className="dashboard-bars" role="img" aria-label="Nombre de courses par statut">
                {statusesWithPercentages.map(({ key, label, count, color }) => (
                  <div className="dashboard-bars__item" key={key}>
                    <span className="dashboard-bars__value">{formatNumber(count)}</span>
                    <div className="dashboard-bars__track">
                      <span
                        className="dashboard-bars__fill"
                        style={{
                          height: `${(count / maxStatusCount) * 100}%`,
                          backgroundColor: color,
                        }}
                      />
                    </div>
                    <span className="dashboard-bars__label">{label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="dashboard-recent" aria-label="Dernières courses">
            <header className="dashboard-chart-card__header">
              <div>
                <p className="dashboard-chart-card__eyebrow">Activité récente</p>
                <h2>Dernières courses</h2>
              </div>
            </header>

            {summary.recentRides.length === 0 ? (
              <AdminStateMessage>Aucune course récente.</AdminStateMessage>
            ) : (
              <div
                className="admin-table-scroll"
                role="region"
                aria-label="Tableau des dernières courses"
                tabIndex={0}
              >
                <table className="admin-table">
                  <thead>
                    <tr>
                      <AdminSortableHeader label="Référence" sortKey="reference" sort={sort} onSort={onSort} />
                      <AdminSortableHeader label="Trajet" sortKey="trajet" sort={sort} onSort={onSort} />
                      <AdminSortableHeader label="Date" sortKey="date" sort={sort} onSort={onSort} />
                      <AdminSortableHeader label="Statut" sortKey="statut" sort={sort} onSort={onSort} />
                    </tr>
                  </thead>
                  <tbody>
                    {sortedRides.map((ride) => (
                      <tr key={ride.id}>
                        <td>
                          <span className="admin-table__main">{ride.reference}</span>
                        </td>
                        <td>
                          {ride.adresseDepart} → {ride.adresseDestination}
                        </td>
                        <td>{formatDate(ride.dateCreation)}</td>
                        <td>
                          <AdminStatusBadge status={ride.statut} labels={rideStatusLabels} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </PageContainer>
  )
}