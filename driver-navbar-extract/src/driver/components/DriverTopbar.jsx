import { useDriver } from '../hooks/useDriver.js'
import AvailabilityBadge from './AvailabilityBadge.jsx'
import Icon from './Icon.jsx'

export default function DriverTopbar({ route, isMenuOpen, onOpenMenu }) {
  const { status, driver, availabilityStatus } = useDriver()

  let title = route.title
  if (route.greeting) {
    title = driver ? `${route.title}, ${driver.firstName} !` : `${route.title} !`
  }

  return (
    <header className="topbar">
      <button
        type="button"
        className="mobile-menu-button"
        aria-label="Ouvrir le menu"
        aria-expanded={isMenuOpen}
        aria-controls="driver-sidebar"
        onClick={onOpenMenu}
      >
        <Icon name="menu" />
      </button>

      <div className="welcome">
        <h1>{title}</h1>
        <p>{route.subtitle}</p>
      </div>

      <div className="topbar-side">
        {status === 'ready' && <AvailabilityBadge status={availabilityStatus} />}
      </div>
    </header>
  )
}
