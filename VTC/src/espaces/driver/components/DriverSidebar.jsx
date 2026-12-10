import { driverMenu, DRIVER_PATHS, isMenuItemActive } from '../navigation.js'
import { icons } from '../icons.js'
import DriverLink from './DriverLink.jsx'

export default function DriverSidebar({ pathname, isOpen, onNavigate }) {
  return (
    <aside className={`sidebar${isOpen ? ' sidebar-open' : ''}`} id="driver-sidebar">
      <DriverLink
        className="brand"
        to={DRIVER_PATHS.dashboard}
        onNavigate={onNavigate}
        aria-label="VTC, retour au tableau de bord"
      >
        {/* <icons.car className="brand-car" size={40} aria-hidden="true" /> */}
        <span>VTC</span>
      </DriverLink>

      <nav className="sidebar-navigation" aria-label="Menu principal">
        {driverMenu.map((item) => {
          const isActive = isMenuItemActive(item.path, pathname)
          const Icon = icons[item.icon]

          return (
            <DriverLink
              key={item.path}
              className={`nav-item${isActive ? ' active' : ''}`}
              to={item.path}
              onNavigate={onNavigate}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={22} />
              <span>{item.label}</span>
            </DriverLink>
          )
        })}
      </nav>

      <div className="sidebar-help">
        <icons.headset size={32} />
        <h3>Besoin d'aide ?</h3>
        <p>Notre équipe est là pour vous accompagner.</p>
        <DriverLink className="contact-button" to={DRIVER_PATHS.support} onNavigate={onNavigate}>
          Nous contacter
        </DriverLink>
      </div>
    </aside>
  )
}
