import { DRIVER_PATHS } from '../navigation.js'
import { formatAmount, formatDateTime } from '../utils/format.js'
import { RIDE_STATUS_LABELS } from '../utils/labels.js'
import DriverLink from './DriverLink.jsx'
import Icon from './Icon.jsx'

export default function RideSummaryCard({ ride }) {
  const isCancelled = ride.status === 'cancelled'
  const detailPath = DRIVER_PATHS.historyDetail.replace(':rideId', encodeURIComponent(ride.id))

  return (
    <article className="trip-card">
      <div className="trip-icon">
        <Icon name="pin" />
      </div>
      <div className="trip-information">
        <h3>
          {ride.pickupAddress}
          <span>→</span>
          {ride.destinationAddress}
        </h3>
        <p>{formatDateTime(ride.startedAt)}</p>
      </div>
      <span className={`trip-status${isCancelled ? ' is-cancelled' : ''}`}>
        {!isCancelled && (
          <span className="status-check">
            <Icon name="check" size={10} strokeWidth={3} />
          </span>
        )}
        {RIDE_STATUS_LABELS[ride.status] ?? ride.status}
      </span>
      <span className="trip-amount">{formatAmount(ride.amount)}</span>
      <DriverLink className="trip-arrow" to={detailPath} aria-label="Voir le détail de la course">
        <Icon name="chevron" />
      </DriverLink>
    </article>
  )
}
