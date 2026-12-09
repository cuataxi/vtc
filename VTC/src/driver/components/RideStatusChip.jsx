import { RIDE_STATUS_LABELS } from '../utils/labels.js'
import Icon from './Icon.jsx'

export default function RideStatusChip({ status }) {
  const isCancelled = status === 'cancelled'

  return (
    <span className={`trip-status${isCancelled ? ' is-cancelled' : ''}`}>
      {!isCancelled && (
        <span className="status-check">
          <Icon name="check" size={10} strokeWidth={3} />
        </span>
      )}
      {RIDE_STATUS_LABELS[status] ?? status}
    </span>
  )
}
