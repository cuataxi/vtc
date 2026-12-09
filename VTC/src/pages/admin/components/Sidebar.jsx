import { useEffect, useRef, useState } from 'react'
import './adminLayout.css'

const navigationItems = [
  { label: 'Dashboard', href: '/admin', icon: 'dashboard' },
  { label: 'Chauffeur', href: '/admin/drivers', icon: 'drivers' },
  { label: 'Client', href: '/admin/clients', icon: 'clients' },
  { label: 'Transactions', href: '/admin/transactions', icon: 'transactions' },
  { label: 'Rapports', href: '/admin/reports', icon: 'reports' },
  {
    label: 'Comptes et permissions',
    href: '/admin/accounts-permissions',
    icon: 'accounts',
  },
  { label: 'Notifications', href: '/admin/notifications', icon: 'notifications' },
]

export function NavigationIcon({ name }) {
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

  if (name === 'dashboard') {
    return (
      <svg {...commonProps}>
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="5" rx="1.5" />
        <rect x="13" y="10" width="8" height="11" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
      </svg>
    )
  }

  if (name === 'drivers') {
    return (
      <svg {...commonProps}>
        <path d="m5 16 1.4-5.8a2 2 0 0 1 1.9-1.5h7.4a2 2 0 0 1 1.9 1.5L19 16v3H5v-3Z" />
        <path d="M5.5 13h13M7 16h.01M17 16h.01" />
      </svg>
    )
  }

  if (name === 'clients') {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </svg>
    )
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

  if (name === 'profile') {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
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

export default function Sidebar({
  isOpen,
  pathname,
  onNavigate,
  onClose,
  userName,
}) {
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)
  const profileButtonRef = useRef(null)
  const profileLabel = userName?.trim() || 'Administrateur'

  useEffect(() => {
    if (!profileOpen) return

    function closeOnOutsideClick(event) {
      if (!profileRef.current?.contains(event.target)) {
        setProfileOpen(false)
      }
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setProfileOpen(false)
        profileButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [profileOpen])

  function navigateFromProfile(event, href) {
    onNavigate(event, href)
    setProfileOpen(false)
  }

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="admin-sidebar-overlay"
          aria-label="Fermer le menu"
          onClick={onClose}
        />
      )}

      <aside
        id="admin-sidebar"
        className={`admin-sidebar${isOpen ? ' admin-sidebar--open' : ''}`}
        aria-label="Navigation administrative"
      >
        <a
          className="admin-brand"
          href="/admin"
          onClick={(event) => onNavigate(event, '/admin')}
        >
          <BrandCar />
          <span>VTC</span>
        </a>

        <nav className="admin-sidebar-navigation" aria-label="Administration">
          {navigationItems.map(({ label, href, icon }) => {
            const isActive = href === '/admin'
              ? pathname === '/admin' || pathname === '/admin/'
              : pathname === href || pathname.startsWith(`${href}/`)

            return (
              <a
                key={href}
                className={`admin-nav-item${isActive ? ' active' : ''}`}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => onNavigate(event, href)}
              >
                <NavigationIcon name={icon} />
                <span>{label}</span>
              </a>
            )
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <a
            className={`admin-sidebar-settings__link${pathname === '/admin/settings' ? ' active' : ''}`}
            href="/admin/settings"
            aria-label="Paramètres"
            aria-current={pathname === '/admin/settings' ? 'page' : undefined}
            title="Paramètres"
            onClick={(event) => onNavigate(event, '/admin/settings')}
          >
            <NavigationIcon name="settings" />
          </a>

          <div className="admin-sidebar-profile" ref={profileRef}>
            <button
              ref={profileButtonRef}
              type="button"
              className={`admin-sidebar-profile__button${profileOpen || pathname === '/admin/profile' ? ' active' : ''}`}
              aria-label={profileOpen ? 'Fermer le profil' : 'Ouvrir le profil'}
              aria-expanded={profileOpen}
              aria-controls="admin-profile-popover"
              onClick={() => setProfileOpen((open) => !open)}
            >
              <NavigationIcon name="profile" />
            </button>

            <div
              id="admin-profile-popover"
              className="admin-profile-popover"
              role="group"
              aria-labelledby="admin-profile-popover-name"
              hidden={!profileOpen}
            >
              <div className="admin-profile-popover__identity">
                <span className="admin-profile-popover__avatar" aria-hidden="true">
                  <NavigationIcon name="profile" />
                </span>
                <p className="admin-profile-popover__eyebrow">Administration VTC</p>
                <p
                  id="admin-profile-popover-name"
                  className="admin-profile-popover__name"
                >
                  {profileLabel}
                </p>
              </div>
              <a
                className="admin-profile-popover__link"
                href="/admin/profile"
                aria-current={pathname === '/admin/profile' ? 'page' : undefined}
                onClick={(event) => navigateFromProfile(event, '/admin/profile')}
              >
                <span>Voir le profil</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
