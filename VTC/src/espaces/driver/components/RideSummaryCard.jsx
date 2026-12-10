import { DRIVER_PATHS } from '../navigation.js'
import { formatAmount, formatDateTime } from '../utils/format.js'
import DriverLink from './DriverLink.jsx'
import { icons } from '../icons.js'
import RideStatusChip from './RideStatusChip.jsx'

export default function RideSummaryCard({ ride }) {
  const detailPath = DRIVER_PATHS.historyDetail.replace(':rideId', encodeURIComponent(ride.id_course))

  return (
    <article className="trip-card">
      <div className="trip-icon">
        <icons.pin size={22} />
      </div>
      <div className="trip-information">
        <h3>
          {ride.adresse_depart}
          <span>→</span>
          {ride.adresse_destination ?? 'Non communiquée'}
        </h3>
        <p>{formatDateTime(ride.date_fin_course ?? ride.date_creation)}</p>
      </div>
      <RideStatusChip status={ride.statut} />
      <span className="trip-amount">{formatAmount(ride.prix_final)}</span>
      <DriverLink className="trip-arrow" to={detailPath} aria-label="Voir le détail de la course">
        <icons.chevron size={22} />
      </DriverLink>
    </article>
  )
}
