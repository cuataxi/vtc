import { getStatusTone } from './statusLabels.js'
import './adminManagement.css'

export default function AdminStatusBadge({ status, labels }) {
  if (!status) {
    return <span className="admin-status admin-status--neutral">Non disponible</span>
  }

  return (
    <span className={`admin-status admin-status--${getStatusTone(status)}`}>
      {labels[status] ?? status}
    </span>
  )
}
