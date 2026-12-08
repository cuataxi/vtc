import { driverMenu, DRIVER_PATHS, isMenuItemActive } from '../navigation.js'
import DriverLink from './DriverLink.jsx'
import Icon from './Icon.jsx'

export default function DriverSidebar({ pathname, isOpen, onNavigate }) {
  return (
    <aside className={`sidebar${isOpen ? ' sidebar-open' : ''}`} id="driver-sidebar">
      <DriverLink
        className="brand"
        to={DRIVER_PATHS.dashboard}
        onNavigate={onNavigate}
        aria-label="VTC, retour au tableau de bord"
      >
        <svg className="brand-car" viewBox="0 0 132 43" fill="none" aria-hidden="true">
          <path
            d="M10 32 28 24 40 9Q44 5 52 5H84Q92 5 97 10L109 24 124 30Q128 32 128 36V39H4V36Q4 33 10 32Z"
            stroke="#f5a900"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
        <span>VTC</span>
      </DriverLink>

      <nav className="sidebar-navigation" aria-label="Menu principal">
        {driverMenu.map((item) => {
          const isActive = isMenuItemActive(item.path, pathname)

          return (
            <DriverLink
              key={item.path}
              className={`nav-item${isActive ? ' active' : ''}`}
              to={item.path}
              onNavigate={onNavigate}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </DriverLink>
          )
        })}
      </nav>

      <div className="sidebar-help">
        <Icon name="headset" size={32} />
        <h3>Besoin d'aide ?</h3>
        <p>Notre équipe est là pour vous accompagner.</p>
        <DriverLink className="contact-button" to={DRIVER_PATHS.support} onNavigate={onNavigate}>
          Nous contacter
        </DriverLink>
      </div>
    </aside>
  )
}
