import { useDriver } from '../hooks/useDriver.js'
import { DRIVER_PATHS } from '../navigation.js'
import AvailabilityBadge from './AvailabilityBadge.jsx'
import DriverLink from './DriverLink.jsx'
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
        <DriverLink className="account-button" to={DRIVER_PATHS.profile} aria-label="Mon profil">
          <span className="avatar">
            <Icon name="user" size={28} />
          </span>
          <span>{driver ? driver.firstName : 'Chauffeur'}</span>
        </DriverLink>
      </div>
    </header>
  )
}
