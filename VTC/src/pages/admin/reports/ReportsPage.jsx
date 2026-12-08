import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedReports } from '../mocks/adminDemoData.js'
import './reports.css'

export default function ReportsPage() {
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.reports.v1',
    simulatedReports,
  )

  return (
    <main className="admin-reports">
      <header className="reports-header">
        <p className="reports-eyebrow">Administration</p>
        <h1>Rapports et statistiques</h1>
        <p className="reports-intro">
          Consultez les rapports disponibles pour la plateforme.
        </p>
      </header>

      <div className="reports-content">
        <AdminDemoDataTools
          count={items.length}
          error={error}
          message={message}
          onClear={clear}
          onRestore={restore}
        />
        <p className="reports-period">Période : données de démonstration</p>

        {items.length === 0 ? (
          <section className="reports-empty" aria-live="polite">
            <h2>Aucun exemple de rapport</h2>
            <p>Rechargez les exemples si vous souhaitez revoir la mise en page.</p>
          </section>
        ) : (
          <div className="reports-grid">
            {items.map((report) => {
              const maxValue = Math.max(1, ...report.rows.map(({ value }) => value))

              return (
                <section className="reports-card" key={report.id}>
                  <header className="reports-card__header">
                    <h2>{report.title}</h2>
                    <p>{report.description}</p>
                  </header>
                  <div className="reports-rows">
                    {report.rows.map((row) => (
                      <div className="reports-row" key={row.id}>
                        <span>{row.label}</span>
                        <span className="reports-row__value">{row.value}</span>
                        <span className="reports-row__track" aria-hidden="true">
                          <span
                            className="reports-row__bar"
                            style={{ '--report-width': `${(row.value / maxValue) * 100}%` }}
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
