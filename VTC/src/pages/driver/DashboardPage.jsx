import AvailabilityControl from '../../driver/components/AvailabilityControl.jsx'
import DriverLink from '../../driver/components/DriverLink.jsx'
import IndicatorCard from '../../driver/components/IndicatorCard.jsx'
import RideSummaryCard from '../../driver/components/RideSummaryCard.jsx'
import StatePanel from '../../driver/components/StatePanel.jsx'
import { icons } from '../../driver/icons.js'
import { useAsync } from '../../driver/hooks/useAsync.js'
import { useDriver } from '../../driver/hooks/useDriver.js'
import { driverMenu, DRIVER_PATHS } from '../../driver/navigation.js'
import { getDashboardOverview } from '../../driver/services/driverService.js'
import { formatAmount } from '../../driver/utils/format.js'
import { MESSAGES } from '../../driver/utils/messages.js'

const SHORTCUT_PATHS = [
  DRIVER_PATHS.requests,
  DRIVER_PATHS.activeRide,
  DRIVER_PATHS.history,
  DRIVER_PATHS.earnings,
]

const shortcuts = driverMenu.filter((item) => SHORTCUT_PATHS.includes(item.path))

function DashboardPage() {
  const overview = useAsync(getDashboardOverview)
  const { status: sessionStatus } = useDriver()

  return (
    <>
      <AvailabilityControl />

      <section className="content-section" aria-labelledby="shortcuts-title">
        <div className="section-heading">
          <div className="section-title">
            <icons.route size={34} />
            <h2 id="shortcuts-title">Accès rapides</h2>
          </div>
        </div>
        <div className="shortcut-grid">
          {shortcuts.map((item) => {
            const Icon = icons[item.icon]

            return (
              <DriverLink key={item.path} className="shortcut-card" to={item.path}>
                <span className="trip-icon">
                  <Icon size={22} />
                </span>
                <span>{item.label}</span>
              </DriverLink>
            )
          })}
        </div>
      </section>

      {overview.status === 'loading' && !overview.data && (
        <div className="content-section">
          <StatePanel icon="clock" title="Chargement de votre activité…" loading />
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

      {overview.data && (
        <>
          <section className="content-section" aria-labelledby="today-title">
            <div className="section-heading">
              <div className="section-title">
                <icons.earnings size={34} />
                <h2 id="today-title">Activité du jour</h2>
              </div>
            </div>
            <div className="indicator-grid">
              <IndicatorCard icon="car" label="Courses du jour" value={overview.data.todayRideCount} />
              <IndicatorCard
                icon="amount"
                label="Revenus du jour"
                value={formatAmount(overview.data.todayEarnings)}
              />
            </div>
          </section>

          <section className="content-section recent-section" aria-labelledby="recent-title">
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
            {overview.data.recentRides.length === 0 ? (
              <StatePanel icon="car" title={MESSAGES.noRide} />
            ) : (
              <div className="trip-list">
                {overview.data.recentRides.map((ride) => (
                  <RideSummaryCard key={ride.id_course} ride={ride} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </>
  )
}

export default DashboardPage
