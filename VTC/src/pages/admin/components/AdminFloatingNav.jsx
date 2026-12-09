import { useEffect, useRef, useState } from 'react'
import AdminNotificationsPage from '../notifications/AdminNotificationsPage.jsx'
import AdminProfilePage from '../profile/AdminProfilePage.jsx'
import PlatformSettingsPage from '../settings/PlatformSettingsPage.jsx'
import { NavigationIcon } from './Sidebar.jsx'
import './adminFloatingNav.css'

const quickLinks = [
  { label: 'Notifications', href: '/admin/notifications', icon: 'notifications', Page: AdminNotificationsPage },
  { label: 'Profil', href: '/admin/profile', icon: 'profile', Page: AdminProfilePage },
  { label: 'Paramètres', href: '/admin/settings', icon: 'settings', Page: PlatformSettingsPage },
]

const panelId = 'admin-floating-nav-panel'

function isActive(href, pathname) {
  if (href === '/admin') {
    return pathname === '/admin' || pathname === '/admin/'
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function AdminFloatingNav({ pathname, onNavigate }) {
  const [openPanel, setOpenPanel] = useState(null)
  const openHref = openPanel?.pathname === pathname ? openPanel.href : null
  const navRef = useRef(null)
  const panelRef = useRef(null)
  const buttonRefs = useRef({})
  const openLink = quickLinks.find(({ href }) => href === openHref)

  useEffect(() => {
    if (!openHref) return undefined

    function handlePointerDown(event) {
      if (
        navRef.current?.contains(event.target) ||
        panelRef.current?.contains(event.target)
      ) {
        return
      }

      setOpenPanel(null)
    }

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return

      setOpenPanel(null)
      buttonRefs.current[openHref]?.focus()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [openHref])

  return (
    <>
      {openLink && (
        <div
          className="admin-floating-nav__backdrop"
          aria-hidden="true"
        />
      )}

      <nav
        ref={navRef}
        className={`admin-floating-nav${openLink ? ' admin-floating-nav--panel-open' : ''}`}
        aria-label="Raccourcis administrateur"
      >
        {quickLinks.map(({ label, href, icon }) => {
          const expanded = openHref === href
          const active = isActive(href, pathname) || expanded

          return (
            <button
              key={href}
              ref={(element) => {
                buttonRefs.current[href] = element
              }}
              type="button"
              className={`admin-floating-nav__link${active ? ' active' : ''}`}
              aria-label={`Afficher ${label}`}
              aria-expanded={expanded}
              aria-controls={expanded ? panelId : undefined}
              data-tooltip={label}
              onClick={() => setOpenPanel((current) => (
                current?.href === href && current.pathname === pathname
                  ? null
                  : { href, pathname }
              ))}
            >
              <NavigationIcon name={icon} />
            </button>
          )
        })}
      </nav>

      {openLink && (
        <aside
          ref={panelRef}
          id={panelId}
          className="admin-floating-nav__panel"
          aria-labelledby={`${panelId}-title`}
        >
          <header className="admin-floating-nav__panel-header">
            <h2 id={`${panelId}-title`}>{openLink.label}</h2>
            <div className="admin-floating-nav__panel-actions">
              <a
                href={openLink.href}
                className="admin-floating-nav__open-link"
                onClick={(event) => {
                  setOpenPanel(null)
                  onNavigate(event, openLink.href)
                }}
              >
                Ouvrir la page
              </a>
              <button
                type="button"
                className="admin-floating-nav__close"
                onClick={() => {
                  setOpenPanel(null)
                  buttonRefs.current[openHref]?.focus()
                }}
              >
                Fermer
              </button>
            </div>
          </header>
          <openLink.Page isFloatingPanel />
        </aside>
      )}
    </>
  )
}
