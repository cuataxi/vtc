import { useState } from 'react'
import { navigateTo } from '../../../routes.jsx'

const navigationItems = [
  { label: 'Transactions', href: '/admin/transactions', icon: 'transactions' },
  { label: 'Rapports', href: '/admin/reports', icon: 'reports' },
  { label: 'Paramètres', href: '/admin/settings', icon: 'settings' },
  {
    label: 'Comptes et permissions',
    href: '/admin/accounts-permissions',
    icon: 'accounts',
  },
  { label: 'Notifications', href: '/admin/notifications', icon: 'notifications' },
]

function NavigationIcon({ name }) {
  const commonProps = {
    width: 21,
    height: 21,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'transactions') {
    return (
      <svg {...commonProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </svg>
    )
  }

  if (name === 'reports') {
    return (
      <svg {...commonProps}>
        <path d="M4 19V5m0 14h17M8 15v-4m5 4V7m5 8v-6" />
      </svg>
    )
  }

  if (name === 'settings') {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1 1.1.9-1.1 1.9-1.4-.5a8 8 0 0 1-1.4.8l-.3 1.5h-2.2l-.3-1.5a8 8 0 0 1-1.4-.8l-1.4.5-1.1-1.9 1.1-.9a7 7 0 0 1 0-1.6l-1.1-.9 1.1-1.9 1.4.5a8 8 0 0 1 1.4-.8l.3-1.5h2.2l.3 1.5a8 8 0 0 1 1.4.8l1.4-.5 1.1 1.9-1.1.9a7 7 0 0 1 0 1.6Z" />
      </svg>
    )
  }

  if (name === 'accounts') {
    return (
      <svg {...commonProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 5" />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
    </svg>
  )
}

function BrandCar() {
  return (
    <svg
      className="admin-brand-car"
      viewBox="0 0 132 43"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m23 25 7-11c1.4-2.2 3.8-3.5 6.4-3.5h43.8c3.1 0 6 1.5 7.8 4l7.2 10.5 9.3 2.4c3.2.8 5.5 3.7 5.5 7v1.1H16v-2.1c0-3.5 2.9-6.4 6.4-6.4H23Z"
        fill="currentColor"
      />
      <path d="m36 13-6.2 10h24V13H36Zm22 0v10h31l-6.8-9.2a2 2 0 0 0-1.6-.8H58Z" fill="#fff" />
      <circle cx="34" cy="34" r="5" fill="#fff" stroke="#101820" strokeWidth="2" />
      <circle cx="91" cy="34" r="5" fill="#fff" stroke="#101820" strokeWidth="2" />
    </svg>
  )
}

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = window.location.pathname

  function navigate(event, href) {
    event.preventDefault()
    navigateTo(href)
    setSidebarOpen(false)
  }

  return (
    <div className="admin-app-shell">
      {sidebarOpen && (
        <button
          type="button"
          className="admin-sidebar-overlay"
          aria-label="Fermer le menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        id="admin-sidebar"
        className={`admin-sidebar${sidebarOpen ? ' admin-sidebar--open' : ''}`}
        aria-label="Navigation administrative"
      >
        <a
          className="admin-brand"
          href="/admin/transactions"
          onClick={(event) => navigate(event, '/admin/transactions')}
        >
          <BrandCar />
          <span>VTC</span>
        </a>

        <nav className="admin-sidebar-navigation" aria-label="Administration">
          {navigationItems.map(({ label, href, icon }) => {
            const isActive =
              pathname === href ||
              (href === '/admin/transactions' && pathname.startsWith(`${href}/`))

            return (
              <a
                key={href}
                className={`admin-nav-item${isActive ? ' active' : ''}`}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => navigate(event, href)}
              >
                <NavigationIcon name={icon} />
                <span>{label}</span>
              </a>
            )
          })}
        </nav>
      </aside>

      <div className="admin-main-content">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-mobile-menu-button"
            aria-label={sidebarOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={sidebarOpen}
            aria-controls="admin-sidebar"
            onClick={() => setSidebarOpen((open) => !open)}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {sidebarOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
          <div className="admin-welcome">
            <h1>Espace Administration</h1>
            <p>Gestion de la plateforme VTC</p>
          </div>
        </header>

        <div className="admin-page-content">{children}</div>
      </div>
    </div>
  )
}
