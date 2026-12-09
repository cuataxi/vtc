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

function IndicatorCard({ label, value, linkLabel, href }) {
  return (
    <article className="dashboard-card">
      <p className="dashboard-card__label">{label}</p>
      <p className="dashboard-card__value">{formatNumber(value)}</p>
      {href && (
        <button type="button" className="admin-button" onClick={() => navigateTo(href)}>
          {linkLabel}
        </button>
      )}
    </article>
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

  return (
    <PageContainer className="admin-management">
      <AdminPageHeader
        title="Tableau de bord"
        description="Vue d’ensemble de l’activité de la plateforme."
        isSimulated={isSimulated}
      />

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
            />
            <IndicatorCard
              label="Chauffeurs"
              value={summary.driversCount}
              linkLabel="Voir les chauffeurs"
              href="/admin/drivers"
            />
            <IndicatorCard
              label="Dossiers chauffeurs en attente"
              value={summary.pendingDriverFilesCount}
              linkLabel="Voir les dossiers"
              href="/admin/drivers"
            />
          </section>

          <section className="admin-panel" aria-label="Courses par statut">
            <h2>Courses par statut</h2>
            <ul className="dashboard-status-grid">
              {Object.entries(rideStatusLabels).map(([status, label]) => (
                <li key={status}>
                  <span className="dashboard-status-grid__label">{label}</span>
                  <span className="dashboard-status-grid__value">
                    {formatNumber(summary.ridesByStatus[status] ?? 0)}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="admin-panel" aria-label="Dernières courses">
            <h2>Dernières courses</h2>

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