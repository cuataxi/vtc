import { NavigationIcon } from './Sidebar.jsx'
import './adminFloatingNav.css'

const quickLinks = [
  { label: 'Dashboard', href: '/admin', icon: 'dashboard' },
  { label: 'Notifications', href: '/admin/notifications', icon: 'notifications' },
  { label: 'Profil', href: '/admin/profile', icon: 'profile' },
  { label: 'Paramètres', href: '/admin/settings', icon: 'settings' },
]

function isActive(href, pathname) {
  if (href === '/admin') {
    return pathname === '/admin' || pathname === '/admin/'
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function AdminFloatingNav({ pathname, onNavigate }) {
  return (
    <nav className="admin-floating-nav" aria-label="Raccourcis administrateur">
      {quickLinks.map(({ label, href, icon }) => {
        const active = isActive(href, pathname)

        return (
          <a
            key={href}
            className={`admin-floating-nav__link${active ? ' active' : ''}`}
            href={href}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            title={label}
            onClick={(event) => onNavigate(event, href)}
          >
            <NavigationIcon name={icon} />
          </a>
        )
      })}
    </nav>
  )
}
