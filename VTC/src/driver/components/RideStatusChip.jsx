import { RIDE_STATUS_LABELS } from '../utils/labels.js'
import { icons } from '../icons.js'

export default function RideStatusChip({ status }) {
  const isCancelled = status === 'ANNULEE'

  return (
    <span className={`trip-status${isCancelled ? ' is-cancelled' : ''}`}>
      {!isCancelled && (
        <span className="status-check">
          <icons.check size={10} strokeWidth={3} />
        </span>
      )}
      {RIDE_STATUS_LABELS[status] ?? status}
    </span>
  )
}
