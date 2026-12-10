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

const mobileLinks = [
  { label: 'Chauffeur', href: '/admin/drivers', icon: 'drivers' },
  { label: 'Client', href: '/admin/clients', icon: 'clients' },
]

const moreLinks = [
  { label: 'Comptes et permissions', href: '/admin/accounts-permissions', icon: 'accounts' },
  { label: 'Courses', href: '/admin/rides', icon: 'transactions' },
  { label: 'Notifications', href: '/admin/notifications', icon: 'notifications' },
  { label: 'Profil', href: '/admin/profile', icon: 'profile' },
  { label: 'Paramètres', href: '/admin/settings', icon: 'settings' },
  { label: 'Rapports', href: '/admin/reports', icon: 'reports' },
]

const panelId = 'admin-floating-nav-panel'
const morePanelId = 'admin-mobile-more-panel'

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
  const [moreOpen, setMoreOpen] = useState(false)
  const moreButtonRef = useRef(null)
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

  useEffect(() => {
    if (!moreOpen) return undefined

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return

      setMoreOpen(false)
      moreButtonRef.current?.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [moreOpen])

  function navigateFromMore(event, href) {
    setMoreOpen(false)
    onNavigate(event, href)
  }

  return (
    <>
      {openLink && (
        <div
          className="admin-floating-nav__backdrop"
          aria-hidden="true"
        />
      )}

      {moreOpen && (
        <button
          type="button"
          className="admin-mobile-bottom-nav__backdrop"
          aria-label="Fermer le menu Plus"
          onClick={() => setMoreOpen(false)}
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

      <nav
        className={`admin-mobile-bottom-nav${moreOpen ? ' admin-mobile-bottom-nav--open' : ''}`}
        aria-label="Navigation administrateur"
      >
        {mobileLinks.map(({ label, href, icon }) => {
          const active = isActive(href, pathname)

          return (
            <a
              key={href}
              className={`admin-mobile-bottom-nav__link${active ? ' active' : ''}`}
              href={href}
              aria-current={active ? 'page' : undefined}
              onClick={(event) => onNavigate(event, href)}
            >
              <NavigationIcon name={icon} />
              <span>{label}</span>
            </a>
          )
        })}
        <a
          className={`admin-mobile-bottom-nav__link admin-mobile-bottom-nav__link--dashboard${isActive('/admin', pathname) ? ' active' : ''}`}
          href="/admin"
          aria-current={isActive('/admin', pathname) ? 'page' : undefined}
          onClick={(event) => onNavigate(event, '/admin')}
        >
          <span className="admin-mobile-bottom-nav__dashboard-icon">
            <NavigationIcon name="dashboard" />
          </span>
          <span>Dashboard</span>
        </a>
        <a
          className={`admin-mobile-bottom-nav__link${isActive('/admin/transactions', pathname) ? ' active' : ''}`}
          href="/admin/transactions"
          aria-current={isActive('/admin/transactions', pathname) ? 'page' : undefined}
          onClick={(event) => onNavigate(event, '/admin/transactions')}
        >
          <NavigationIcon name="transactions" />
          <span>Transactions</span>
        </a>
        <button
          ref={moreButtonRef}
          type="button"
          className={`admin-mobile-bottom-nav__link${moreOpen ? ' active' : ''}`}
          aria-label="Plus"
          aria-expanded={moreOpen}
          aria-controls={moreOpen ? morePanelId : undefined}
          onClick={() => setMoreOpen((open) => !open)}
        >
          <NavigationIcon name="plus" />
          <span>Plus</span>
        </button>
      </nav>

      {moreOpen && (
        <nav
          id={morePanelId}
          className="admin-mobile-bottom-nav__panel"
          aria-label="Autres pages administrateur"
        >
          {moreLinks.map(({ label, href, icon }) => {
            const active = isActive(href, pathname)

            return (
              <a
                key={href}
                className={`admin-mobile-bottom-nav__panel-link${active ? ' active' : ''}`}
                href={href}
                aria-current={active ? 'page' : undefined}
                onClick={(event) => navigateFromMore(event, href)}
              >
                <NavigationIcon name={icon} />
                <span>{label}</span>
              </a>
            )
          })}
        </nav>
      )}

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
