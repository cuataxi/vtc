import AvailabilityControl from '../components/AvailabilityControl.jsx'
import DriverLink from '../components/DriverLink.jsx'
import KpiCard from '../components/KpiCard.jsx'
import RideSummaryCard from '../components/RideSummaryCard.jsx'
import StatePanel from '../components/StatePanel.jsx'
import WeekEarningsChart from '../components/WeekEarningsChart.jsx'
import { icons } from '../icons.js'
import { useAsync } from '../hooks/useAsync.js'
import { useDriver } from '../hooks/useDriver.js'
import { driverMenu, DRIVER_PATHS } from '../navigation.js'
import { getDashboardOverview } from '../services/driverService.js'
import { formatAmount } from '../utils/format.js'
import { MESSAGES } from '../utils/messages.js'
import '../styles/dashboard.css'

const SHORTCUT_PATHS = [
  DRIVER_PATHS.requests,
  DRIVER_PATHS.activeRide,
  DRIVER_PATHS.history,
  DRIVER_PATHS.earnings,
]

// Une couleur par raccourci pour les repérer d'un coup d'œil
const SHORTCUT_TONES = ['primary', 'green', 'blue', 'violet']

const shortcuts = driverMenu.filter((item) => SHORTCUT_PATHS.includes(item.path))

const formatRoundedAmount = (value) => formatAmount(Math.round(value))

function DashboardSkeleton() {
  return (
    <div className="dash-skeleton" role="status" aria-label="Chargement de votre activité…">
      <div className="skeleton-block" />
      <div className="skeleton-block" />
      <div className="skeleton-block" />
      <div className="skeleton-block skeleton-wide" />
    </div>
  )
}

function DashboardPage() {
  const overview = useAsync(getDashboardOverview)
  const { status: sessionStatus } = useDriver()
  const data = overview.data

  const averageEarnings =
    data && data.todayRideCount > 0 ? Math.round(data.todayEarnings / data.todayRideCount) : null
  const hasWeekActivity = data?.weekEarnings.some((day) => day.rideCount > 0)

  return (
    <div className="dash">
      <AvailabilityControl />

      {overview.status === 'loading' && !data && (
        <div className="content-section">
          <DashboardSkeleton />
        </div>
      )}

      {overview.status === 'error' && sessionStatus !== 'error' && (
        <div className="content-section">
          <StatePanel icon="alert" title={MESSAGES.temporaryProblem}>
            <button type="button" className="button button-primary placeholder-button" onClick={overview.reload}>
              Réessayer
            </button>
          </StatePanel>
        </div>
      )}

      {data && (
        <>
          <section className="content-section dash-section" style={{ '--order': 2 }} aria-labelledby="today-title">
            <div className="section-heading">
              <div className="section-title">
                <icons.earnings size={34} />
                <h2 id="today-title">Activité du jour</h2>
              </div>
            </div>
            <div className="kpi-grid">
              <KpiCard icon="car" label="Courses du jour" value={data.todayRideCount} tone="blue" />
              <KpiCard
                icon="amount"
                label="Revenus du jour"
                value={data.todayEarnings}
                format={formatRoundedAmount}
                tone="green"
              />
              <KpiCard
                icon="route"
                label="Moyenne par course"
                value={averageEarnings}
                format={formatRoundedAmount}
                tone="primary"
              />
            </div>
          </section>

          <section className="content-section dash-section" style={{ '--order': 3 }} aria-labelledby="week-title">
            <div className="section-heading">
              <div className="section-title">
                <icons.earnings size={34} />
                <h2 id="week-title">Revenus des 7 derniers jours</h2>
              </div>
              <DriverLink className="text-link" to={DRIVER_PATHS.earnings}>
                Voir les revenus
                <icons.chevron size={16} />
              </DriverLink>
            </div>
            {hasWeekActivity ? (
              <WeekEarningsChart days={data.weekEarnings} />
            ) : (
              <StatePanel icon="earnings" title={MESSAGES.noRideInPeriod} />
            )}
          </section>

          <section
            className="content-section recent-section dash-section"
            style={{ '--order': 4 }}
            aria-labelledby="recent-title"
          >
            <div className="section-heading">
              <div className="section-title">
                <icons.history size={34} />
                <h2 id="recent-title">Dernières courses</h2>
              </div>
              <DriverLink className="text-link" to={DRIVER_PATHS.history}>
                Voir tout l'historique
                <icons.chevron size={16} />
              </DriverLink>
            </div>
            {data.recentRides.length === 0 ? (
              <StatePanel icon="car" title={MESSAGES.noRide} />
            ) : (
              <div className="trip-list">
                {data.recentRides.map((ride, index) => (
                  <div key={ride.id_course} style={{ '--i': index }}>
                    <RideSummaryCard ride={ride} />
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}

export default DashboardPage
