import { useCallback, useState } from 'react'
import Icon from '../../driver/components/Icon.jsx'
import IndicatorCard from '../../driver/components/IndicatorCard.jsx'
import RideSummaryCard from '../../driver/components/RideSummaryCard.jsx'
import StatePanel from '../../driver/components/StatePanel.jsx'
import { useAsync } from '../../driver/hooks/useAsync.js'
import { getEarnings } from '../../driver/services/driverService.js'
import { formatAmount } from '../../driver/utils/format.js'
import { MESSAGES } from '../../driver/utils/messages.js'

const PERIODS = [
  { value: 'today', label: 'Aujourd\'hui' },
  { value: 'week', label: '7 jours' },
  { value: 'month', label: '30 jours' },
]

function EarningsPage() {
  const [period, setPeriod] = useState('today')
  const fetchEarnings = useCallback(() => getEarnings(period), [period])
  const earnings = useAsync(fetchEarnings)

  let content

  if (earnings.status === 'loading') {
    content = <StatePanel icon="clock" title="Chargement des revenus…" loading />
  } else if (earnings.status === 'error') {
    content = (
      <StatePanel icon="alert" title={MESSAGES.temporaryProblem}>
        <button type="button" className="button button-primary placeholder-button" onClick={earnings.reload}>
          Réessayer
        </button>
      </StatePanel>
    )
  } else {
    content = (
      <>
        <div className="indicator-grid">
          <IndicatorCard icon="amount" label="Revenus" value={formatAmount(earnings.data.total)} />
          <IndicatorCard icon="car" label="Courses terminées" value={earnings.data.rideCount} />
        </div>

        <section className="content-section" aria-labelledby="earnings-detail-title">
          <div className="section-heading">
            <div className="section-title">
              <Icon name="history" size={34} />
              <h2 id="earnings-detail-title">Détail des courses</h2>
            </div>
          </div>
          {earnings.data.rides.length === 0 ? (
            <StatePanel icon="earnings" title={MESSAGES.noRideInPeriod} />
          ) : (
            <div className="trip-list">
              {earnings.data.rides.map((ride) => (
                <RideSummaryCard key={ride.id} ride={ride} />
              ))}
            </div>
          )}
        </section>
      </>
    )
  }

  return (
    <div className="page-stack">
      <div className="period-selector" role="group" aria-label="Période">
        {PERIODS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={`period-button${period === item.value ? ' is-active' : ''}`}
            aria-pressed={period === item.value}
            onClick={() => setPeriod(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {content}
    </div>
  )
}

export default EarningsPage
