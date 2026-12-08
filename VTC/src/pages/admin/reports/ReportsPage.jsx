import './reports.css'

export default function ReportsPage() {
  return (
    <main className="admin-reports">
      <header className="reports-header">
        <p className="reports-eyebrow">Administration</p>
        <h1>Rapports et statistiques</h1>
        <p className="reports-intro">
          Consultez les rapports disponibles pour la plateforme.
        </p>
      </header>

      <section className="reports-empty" aria-live="polite">
        <h2>Aucun rapport disponible</h2>
        <p>Les rapports apparaîtront ici lorsque leurs données seront disponibles.</p>
      </section>
    </main>
  )
}
