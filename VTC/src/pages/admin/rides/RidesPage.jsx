import { useState } from 'react'
import { navigateTo } from '../../../routes.jsx'
import { simulatedDashboardSummary } from '../dashboard/dashboard.mock.js'
import AdminBackButton from '../components/AdminBackButton.jsx'
import AdminFilterBuilder from '../components/AdminFilterBuilder.jsx'
import AdminPageHeader from '../components/AdminPageHeader.jsx'
import AdminSortableHeader from '../components/AdminSortableHeader.jsx'
import AdminStateMessage from '../components/AdminStateMessage.jsx'
import AdminStatusBadge from '../components/AdminStatusBadge.jsx'
import { applyAdminFilters } from '../components/adminFilterUtils.js'
import { formatDate } from '../components/adminFormat.js'
import { toAdminSortTimestamp } from '../components/adminSortUtils.js'
import useAdminSorting from '../components/useAdminSorting.js'
import { rideStatusLabels, toFilterOptions } from '../components/statusLabels.js'
import '../components/adminListControls.css'
import './rides.css'

function getRideSortValue(ride, key) {
  if (key === 'reference') return ride.reference
  if (key === 'trajet') return `${ride.adresseDepart} ${ride.adresseDestination}`
  if (key === 'dateCreation') return toAdminSortTimestamp(ride.dateCreation)
  if (key === 'statut') return rideStatusLabels[ride.statut] ?? ride.statut
  return null
}

const rideFilterFields = [
  { key: 'reference', label: 'Référence', type: 'text', getValue: (ride) => ride.reference },
  { key: 'adresseDepart', label: 'Départ', type: 'text', getValue: (ride) => ride.adresseDepart },
  {
    key: 'adresseDestination',
    label: 'Destination',
    type: 'text',
    getValue: (ride) => ride.adresseDestination,
  },
  {
    key: 'statut',
    label: 'Statut',
    type: 'select',
    options: toFilterOptions(rideStatusLabels),
    getValue: (ride) => ride.statut,
  },
  { key: 'dateCreation', label: 'Date', type: 'date', getValue: (ride) => ride.dateCreation },
]

function getRides(rides) {
  return Array.isArray(rides) ? rides : []
}

export function RidesPage({
  rides = simulatedDashboardSummary.recentRides,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const [filters, setFilters] = useState([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const filteredRides = applyAdminFilters(getRides(rides), filters, rideFilterFields)
  const { sort, sortedRows, onSort } = useAdminSorting(
    filteredRides,
    getRideSortValue,
    { key: 'dateCreation', direction: 'descending' },
  )
  const pageCount = Math.max(1, Math.ceil(sortedRows.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const visibleRides = sortedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  return (
    <main className="admin-management admin-rides">
      <AdminPageHeader
        title="Supervision des courses"
        description="Consultez les courses et leur état à partir des informations disponibles."
        isSimulated={isSimulated}
      />
      {isSimulated && (
        <p className="admin-rides-note">
          La liste utilise uniquement les courses récentes de démonstration; elle ne représente pas
          l’ensemble des courses de la plateforme.
        </p>
      )}

      <section className="admin-panel" aria-label="Liste des courses">
        <AdminFilterBuilder
          fields={rideFilterFields}
          filters={filters}
          onChange={(nextFilters) => {
            setFilters(nextFilters)
            setPage(1)
          }}
        />

        {loading ? (
          <AdminStateMessage variant="loading">Chargement des courses…</AdminStateMessage>
        ) : error ? (
          <AdminStateMessage variant="error">
            Une erreur est survenue. Veuillez réessayer.
          </AdminStateMessage>
        ) : filteredRides.length === 0 ? (
          <AdminStateMessage>
            {getRides(rides).length === 0
              ? 'Aucune course à afficher.'
              : 'Aucune course ne correspond aux filtres.'}
          </AdminStateMessage>
        ) : (
          <>
            <p className="admin-result-count" aria-live="polite">
              {filteredRides.length} course{filteredRides.length > 1 ? 's' : ''}
            </p>
            <div
              className="admin-table-scroll"
              role="region"
              aria-label="Tableau des courses"
              tabIndex={0}
            >
              <table className="admin-table">
                <thead>
                  <tr>
                    <AdminSortableHeader label="Référence" sortKey="reference" sort={sort} onSort={onSort} />
                    <AdminSortableHeader label="Trajet" sortKey="trajet" sort={sort} onSort={onSort} />
                    <AdminSortableHeader
                      label="Date"
                      sortKey="dateCreation"
                      sort={sort}
                      onSort={onSort}
                    />
                    <AdminSortableHeader label="Statut" sortKey="statut" sort={sort} onSort={onSort} />
                    <th scope="col"><span className="visually-hidden">Détail</span></th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRides.map((ride) => (
                    <tr key={ride.id}>
                      <td><span className="admin-table__main">{ride.reference || 'Référence indisponible'}</span></td>
                      <td>
                        <span className="admin-table__main">{ride.adresseDepart || 'Départ non disponible'}</span>
                        <span className="admin-table__sub">Vers {ride.adresseDestination || 'destination non disponible'}</span>
                      </td>
                      <td>{formatDate(ride.dateCreation)}</td>
                      <td><AdminStatusBadge status={ride.statut} labels={rideStatusLabels} /></td>
                      <td>
                        <button
                          type="button"
                          className="admin-button"
                          onClick={() => navigateTo(`/admin/rides/${encodeURIComponent(ride.id)}`)}
                        >
                          Voir la fiche
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="admin-rides-pagination">
              <p className="admin-result-count">
                Affichage de {(currentPage - 1) * pageSize + 1} à{' '}
                {Math.min(currentPage * pageSize, sortedRows.length)} sur {sortedRows.length}
              </p>
              <div className="admin-rides-pagination__actions">
                <label className="admin-list-control">
                  <span>Par page</span>
                  <select
                    value={pageSize}
                    onChange={(event) => {
                      setPageSize(Number(event.target.value))
                      setPage(1)
                    }}
                  >
                    {[10, 25, 50].map((size) => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  className="admin-list-control__reset"
                  onClick={() => setPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  aria-label="Page précédente"
                >
                  Précédent
                </button>
                <span aria-live="polite">Page {currentPage} sur {pageCount}</span>
                <button
                  type="button"
                  className="admin-list-control__reset"
                  onClick={() => setPage(Math.min(pageCount, currentPage + 1))}
                  disabled={currentPage >= pageCount}
                  aria-label="Page suivante"
                >
                  Suivant
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export function RideDetailsPage({
  id,
  rides = simulatedDashboardSummary.recentRides,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const ride = getRides(rides).find((item) => String(item.id) === String(id))

  return (
    <main className="admin-management admin-rides">
      <AdminBackButton href="/admin/rides">Retour aux courses</AdminBackButton>

      {loading ? (
        <AdminStateMessage variant="loading">Chargement de la course…</AdminStateMessage>
      ) : error ? (
        <AdminStateMessage variant="error">
          Une erreur est survenue. Veuillez réessayer.
        </AdminStateMessage>
      ) : !ride ? (
        <AdminStateMessage>Course introuvable.</AdminStateMessage>
      ) : (
        <>
          <AdminPageHeader
            eyebrow="Fiche course"
            title={ride.reference || 'Référence indisponible'}
            description="Informations de la course disponibles dans l’application."
            isSimulated={isSimulated}
          />
          <section className="admin-panel" aria-label="Détail de la course">
            <div className="admin-detail-heading">
              <h2>Informations</h2>
              <AdminStatusBadge status={ride.statut} labels={rideStatusLabels} />
            </div>
            <dl className="admin-detail-list">
              <div>
                <dt>Départ</dt>
                <dd>{ride.adresseDepart || 'Non disponible'}</dd>
              </div>
              <div>
                <dt>Destination</dt>
                <dd>{ride.adresseDestination || 'Non disponible'}</dd>
              </div>
              <div>
                <dt>Date de création</dt>
                <dd>{formatDate(ride.dateCreation)}</dd>
              </div>
              <div>
                <dt>Référence</dt>
                <dd>{ride.reference || 'Non disponible'}</dd>
              </div>
            </dl>
            {isSimulated && (
              <p className="admin-rides-note">
                Les données d’exemple ne contiennent ni client, ni chauffeur, ni paiement, ni
                historique d’événements pour cette course.
              </p>
            )}
          </section>
        </>
      )}
    </main>
  )
}
