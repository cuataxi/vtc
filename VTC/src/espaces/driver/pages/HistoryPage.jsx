import { useMemo, useState } from 'react'
import { icons } from '../icons.js'
import RideSummaryCard from '../components/RideSummaryCard.jsx'
import StatePanel from '../components/StatePanel.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { getRideHistory } from '../services/driverService.js'
import { MESSAGES } from '../utils/messages.js'

function HistoryPage() {
  const history = useAsync(getRideHistory)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('TOUS')
  const [periodFilter, setPeriodFilter] = useState('TOUS')
  const [page, setPage] = useState(1)
  const pageSize = 8

  const filteredRides = useMemo(() => {
    if (!history.data) return []
    const latestRideTime = history.data.reduce(
      (latest, ride) => Math.max(latest, new Date(ride.date_creation).getTime()),
      0,
    )
    const periods = { TODAY: 1, WEEK: 7, MONTH: 30 }
    const normalizedQuery = query.trim().toLowerCase()

    return history.data.filter((ride) => {
      if (statusFilter !== 'TOUS' && ride.statut !== statusFilter) return false
      if (periodFilter !== 'TOUS') {
        const ageInDays = (latestRideTime - new Date(ride.date_creation).getTime()) / (24 * 60 * 60 * 1000)
        if (ageInDays > periods[periodFilter]) return false
      }
      if (normalizedQuery) {
        const searchable = `${ride.reference ?? ''} ${ride.adresse_depart ?? ''} ${ride.adresse_destination ?? ''}`.toLowerCase()
        if (!searchable.includes(normalizedQuery)) return false
      }
      return true
    })
  }, [history.data, query, statusFilter, periodFilter])

  const totalPages = Math.max(1, Math.ceil(filteredRides.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginatedRides = filteredRides.slice((safePage - 1) * pageSize, safePage * pageSize)

  if (history.status === 'loading') {
    return <StatePanel icon="clock" title="Chargement de l'historique…" loading />
  }

  if (history.status === 'error') {
    return (
      <StatePanel icon="alert" title={MESSAGES.temporaryProblem}>
        <button type="button" className="button button-primary placeholder-button" onClick={history.reload}>
          Réessayer
        </button>
      </StatePanel>
    )
  }

  if (history.data.length === 0) {
    return <StatePanel icon="history" title={MESSAGES.noResult} />
  }

  return (
    <section className="content-section is-first" aria-labelledby="history-title">
      <div className="section-heading">
        <div className="section-title">
          <icons.history size={34} />
          <h2 id="history-title">Courses passées</h2>
        </div>
      </div>
      <div className="history-filters" aria-label="Filtres de l'historique">
        <label>
          Recherche
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder="Adresse ou référence"
          />
        </label>
        <label>
          Statut
          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value)
              setPage(1)
            }}
          >
            <option value="TOUS">Tous les statuts</option>
            <option value="TERMINEE">Terminée</option>
            <option value="ANNULEE">Annulée</option>
            <option value="EN_COURS">En cours</option>
            <option value="CHAUFFEUR_ARRIVE">Chauffeur arrivé</option>
          </select>
        </label>
        <label>
          Période
          <select
            value={periodFilter}
            onChange={(event) => {
              setPeriodFilter(event.target.value)
              setPage(1)
            }}
          >
            <option value="TOUS">Toutes les périodes</option>
            <option value="TODAY">Aujourd'hui</option>
            <option value="WEEK">7 derniers jours</option>
            <option value="MONTH">30 derniers jours</option>
          </select>
        </label>
      </div>
      {paginatedRides.length === 0 ? (
        <StatePanel icon="history" title="Aucun résultat ne correspond à ces filtres." />
      ) : (
        <div className="trip-list">
        {paginatedRides.map((ride) => (
          <RideSummaryCard key={ride.id_course} ride={ride} />
        ))}
        </div>
      )}
      {filteredRides.length > pageSize && (
        <nav className="history-pagination" aria-label="Pagination de l'historique">
          <button
            type="button"
            className="button button-secondary"
            disabled={safePage === 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            Précédent
          </button>
          <span>Page {safePage} sur {totalPages}</span>
          <button
            type="button"
            className="button button-secondary"
            disabled={safePage === totalPages}
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          >
            Suivant
          </button>
        </nav>
      )}
    </section>
  )
}

export default HistoryPage
