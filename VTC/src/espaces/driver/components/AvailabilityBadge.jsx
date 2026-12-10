export default function AvailabilityBadge({ status }) {
  const isOnline = status === 'online'

  return (
    <span className={`status-badge${isOnline ? ' is-online' : ''}`}>
      <span className="status-dot" aria-hidden="true" />
      {isOnline ? 'En ligne' : 'Hors ligne'}
    </span>
  )
}
