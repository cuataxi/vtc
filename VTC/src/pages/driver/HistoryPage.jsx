import Icon from '../../driver/components/Icon.jsx'
import RideSummaryCard from '../../driver/components/RideSummaryCard.jsx'
import StatePanel from '../../driver/components/StatePanel.jsx'
import { useAsync } from '../../driver/hooks/useAsync.js'
import { getRideHistory } from '../../driver/services/driverService.js'
import { MESSAGES } from '../../driver/utils/messages.js'

function HistoryPage() {
  const history = useAsync(getRideHistory)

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
          <Icon name="history" size={34} />
          <h2 id="history-title">Courses passées</h2>
        </div>
      </div>
      <div className="trip-list">
        {history.data.map((ride) => (
          <RideSummaryCard key={ride.id} ride={ride} />
        ))}
      </div>
    </section>
  )
}

export default HistoryPage
