import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedReports } from '../mocks/adminDemoData.js'
import '../components/adminListControls.css'
import './reports.css'

const reportUnits = {
  'report-courses': { singular: 'course', plural: 'courses' },
  'report-payments': { singular: 'paiement', plural: 'paiements' },
}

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
        <p className="reports-period">
          Période non renseignée dans les exemples de démonstration.
        </p>

        {items.length === 0 ? (
          <section className="reports-empty" aria-live="polite">
            <h2>Aucun exemple de rapport</h2>
            <p>Rechargez les exemples si vous souhaitez revoir la mise en page.</p>
          </section>
        ) : (
          <div className="reports-grid">
            {items.map((report) => {
              const rows = Array.isArray(report.rows) ? report.rows : []
              const values = rows.map(({ value }) =>
                Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0,
              )
              const maxValue = Math.max(1, ...values)
              const fallbackUnit = reportUnits[report.id] ?? {
                singular: 'élément',
                plural: 'éléments',
              }
              const unit = {
                singular: report.unitSingular ?? fallbackUnit.singular,
                plural: report.unitPlural ?? fallbackUnit.plural,
              }

              return (
                <section className="reports-card" key={report.id}>
                  <header className="reports-card__header">
                    <h2>{report.title}</h2>
                    <p>{report.description}</p>
                    <p className="reports-card__unit">
                      Unité : {unit.plural}
                    </p>
                  </header>
                  {rows.length === 0 ? (
                    <p className="reports-empty-inline">Aucune donnée à afficher.</p>
                  ) : (
                    <div className="reports-rows">
                      {rows.map((row, index) => {
                        const value = values[index]
                        const unitLabel = value === 1 ? unit.singular : unit.plural

                        return (
                          <div className="reports-row" key={row.id}>
                            <span>{row.label}</span>
                            <span className="reports-row__value">{value} {unitLabel}</span>
                            <span
                              className="reports-row__track"
                              role="progressbar"
                              aria-label={row.label}
                              aria-valuemin={0}
                              aria-valuemax={maxValue}
                              aria-valuenow={value}
                              aria-valuetext={`${value} ${unitLabel}`}
                            >
                              <span
                                className="reports-row__bar"
                                aria-hidden="true"
                                style={{ '--report-width': `${(value / maxValue) * 100}%` }}
                              />
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </section>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
