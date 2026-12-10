import { useState } from 'react'
import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedReports } from '../mocks/adminDemoData.js'
import { simulatedDashboardSummary } from '../dashboard/dashboard.mock.js'
import '../components/adminListControls.css'
import './reports.css'

const reportTabLabels = {
  'report-courses': 'Courses',
  'report-payments': 'Paiements',
}

const reportUnits = {
  'report-courses': { singular: 'course', plural: 'courses' },
  'report-payments': { singular: 'paiement', plural: 'paiements' },
}

const courseReportStatuses = [
  'EN_ATTENTE',
  'ACCEPTEE',
  'CHAUFFEUR_EN_ROUTE',
  'CHAUFFEUR_ARRIVE',
  'EN_COURS',
  'TERMINEE',
  'ANNULEE',
]

export default function ReportsPage() {
  const [activeReportId, setActiveReportId] = useState('report-courses')
  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.reports.v1',
    simulatedReports,
  )
  const activeReport = items.find(({ id }) => id === activeReportId) ?? items[0]
  const reportRows = Array.isArray(activeReport?.rows) ? activeReport.rows : []
  const periodData = simulatedDashboardSummary.byPeriod?.[selectedPeriod]
  const rows = activeReport?.id === 'report-courses' && periodData
    ? reportRows.map((row, index) => ({
        ...row,
        value: periodData.ridesByStatus[courseReportStatuses[index]] ?? 0,
      }))
    : reportRows
  const values = rows.map(({ value }) =>
    Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0,
  )
  const maxValue = Math.max(1, ...values)
  const fallbackUnit = reportUnits[activeReport?.id] ?? {
    singular: 'élément',
    plural: 'éléments',
  }
  const unit = {
    singular: activeReport?.unitSingular ?? fallbackUnit.singular,
    plural: activeReport?.unitPlural ?? fallbackUnit.plural,
  }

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
        {items.length === 0 ? (
          <section className="reports-empty" aria-live="polite">
            <h2>Aucun exemple de rapport</h2>
            <p>Rechargez les exemples si vous souhaitez revoir la mise en page.</p>
          </section>
        ) : (
          <section className="reports-chart-card" aria-label="Rapports par statut">
            <div className="reports-tabs" role="group" aria-label="Type de rapport">
              {items.map((report) => {
                const isActive = report.id === activeReport?.id
                const label = reportTabLabels[report.id]
                  ?? report.title?.replace(/ par statut$/i, '')
                  ?? 'Rapport'

                return (
                  <button
                    key={report.id}
                    type="button"
                    className={`reports-tab${isActive ? ' reports-tab--active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveReportId(report.id)}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            {activeReport && (
              <div className="reports-chart-content">
                {activeReport.id === 'report-courses' && periodData ? (
                  <label className="reports-period">
                    <span>Période des courses</span>
                    <select
                      value={selectedPeriod}
                      onChange={(event) => setSelectedPeriod(event.target.value)}
                    >
                      {Object.entries(simulatedDashboardSummary.byPeriod).map(([key, period]) => (
                        <option key={key} value={key}>{period.label}</option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <p className="reports-period" role="note">
                    La période n’est pas renseignée pour ce rapport dans les exemples.
                  </p>
                )}
                <header className="reports-chart-header">
                  <div>
                    <h2>{activeReport.title}</h2>
                    <p>{activeReport.description}</p>
                  </div>
                  <span className="reports-chart-unit">Unité : {unit.plural}</span>
                </header>

                {rows.length === 0 ? (
                  <p className="reports-empty-inline">Aucune donnée à afficher.</p>
                ) : (
                  <div
                    className="reports-chart-scroll"
                    role="region"
                    aria-label={`Graphique : ${activeReport.title}`}
                    tabIndex={0}
                  >
                    <ol className="reports-chart" aria-label={activeReport.title}>
                      {rows.map((row, index) => {
                        const value = values[index]
                        const unitLabel = value === 1 ? unit.singular : unit.plural
                        const highlighted = value === maxValue

                        return (
                          <li
                            className={`reports-chart__column${highlighted ? ' reports-chart__column--highlight' : ''}`}
                            key={row.id}
                          >
                            <span className="reports-chart__value">{value}</span>
                            <span
                              className="reports-chart__track"
                              role="progressbar"
                              aria-label={row.label}
                              aria-valuemin={0}
                              aria-valuemax={maxValue}
                              aria-valuenow={value}
                              aria-valuetext={`${value} ${unitLabel}`}
                            >
                              <span
                                className="reports-chart__bar"
                                aria-hidden="true"
                                style={{ '--report-height': `${(value / maxValue) * 100}%` }}
                              />
                            </span>
                            <span className="reports-chart__label">{row.label}</span>
                          </li>
                        )
                      })}
                    </ol>
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  )
}
