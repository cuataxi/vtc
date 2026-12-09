import './adminManagement.css'

// Le bouton n'apparaît que si une vraie action de rechargement est fournie
export default function AdminStateMessage({ variant = 'empty', children, onRetry }) {
  return (
    <div
      className={`admin-state admin-state--${variant}`}
      role={variant === 'error' ? 'alert' : 'status'}
      aria-busy={variant === 'loading' ? 'true' : undefined}
    >
      <p>{children}</p>
      {onRetry && (
        <button type="button" className="admin-button" onClick={onRetry}>
          Réessayer
        </button>
      )}
    </div>
  )
}
