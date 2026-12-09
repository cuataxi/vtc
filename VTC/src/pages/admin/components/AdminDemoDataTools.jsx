import './adminDemoData.css'

export default function AdminDemoDataTools({
  count,
  error,
  message,
  onClear,
  onRestore,
}) {
  return (
    <section className="admin-demo-tools" aria-label="Gestion des données de démonstration">
      <div className="admin-demo-tools__copy">
        <span className="admin-demo-tools__badge">Données simulées</span>
        <p>Exemples locaux uniquement, sans lien avec les données réelles.</p>
        {error && <p className="admin-demo-tools__error" role="alert">{error}</p>}
        {message && <p className="admin-demo-tools__message" role="status">{message}</p>}
      </div>
      <div className="admin-demo-tools__actions">
        <button
          type="button"
          className="admin-demo-tools__button admin-demo-tools__button--danger"
          onClick={onClear}
          disabled={count === 0}
        >
          Tout effacer
        </button>
        <button
          type="button"
          className="admin-demo-tools__button admin-demo-tools__button--primary"
          onClick={onRestore}
          disabled={count > 0}
        >
          Recharger les exemples
        </button>
      </div>
    </section>
  )
}
