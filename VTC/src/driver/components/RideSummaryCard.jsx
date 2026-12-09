import { DRIVER_PATHS } from '../navigation.js'
import { formatAmount, formatDateTime } from '../utils/format.js'
import DriverLink from './DriverLink.jsx'
import Icon from './Icon.jsx'
import RideStatusChip from './RideStatusChip.jsx'

export default function RideSummaryCard({ ride }) {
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
          {ride.destinationAddress ?? 'Non communiquée'}
        </h3>
        <p>{formatDateTime(ride.startedAt)}</p>
      </div>
      <RideStatusChip status={ride.status} />
      <span className="trip-amount">{formatAmount(ride.amount)}</span>
      <DriverLink className="trip-arrow" to={detailPath} aria-label="Voir le détail de la course">
        <Icon name="chevron" />
      </DriverLink>
    </article>
  )
}
