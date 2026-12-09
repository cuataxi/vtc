import { formatAmount, formatDistance, formatDuration } from '../utils/format.js'

export default function TripStats({ distanceKm, durationMin, amount, amountLabel = 'Estimation' }) {
  return (
    <dl className="trip-stats">
      <div className="trip-stat">
        <dt>Distance</dt>
        <dd>{formatDistance(distanceKm)}</dd>
      </div>
      <div className="trip-stat">
        <dt>Durée</dt>
        <dd>{formatDuration(durationMin)}</dd>
      </div>
      <div className="trip-stat">
        <dt>{amountLabel}</dt>
        <dd>{formatAmount(amount)}</dd>
      </div>
    </dl>
  )
}
