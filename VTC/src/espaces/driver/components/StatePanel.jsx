import { icons } from '../icons.js'

// Chargement, erreur ou absence de données : même présentation partout
export default function StatePanel({ icon, title, message, loading = false, children }) {
  const Icon = icons[icon]

  return (
    <div className="page-placeholder is-compact" role="status" aria-busy={loading}>
      <div className="placeholder-icon">
        <Icon size={32} />
      </div>
      <h2>{title}</h2>
      {message && <p>{message}</p>}
      {children}
    </div>
  )
}
