import Icon from './Icon.jsx'

// Chargement, erreur ou absence de données : même présentation partout
export default function StatePanel({ icon, title, message, loading = false, children }) {
  return (
    <div className="page-placeholder is-compact" role="status" aria-busy={loading}>
      <div className="placeholder-icon">
        <Icon name={icon} size={32} />
      </div>
      <h2>{title}</h2>
      {message && <p>{message}</p>}
      {children}
    </div>
  )
}
