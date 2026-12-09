import { useEffect, useRef, useState } from 'react'
import { navigateTo } from '../../../routes.jsx'
import AdminFloatingNav from './AdminFloatingNav.jsx'
import Sidebar from './Sidebar.jsx'

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const pathname = window.location.pathname

  useEffect(() => {
    if (!sidebarOpen) return undefined

    function closeOnEscape(event) {
      if (event.key !== 'Escape') return

      setSidebarOpen(false)
      menuButtonRef.current?.focus()
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [sidebarOpen])

  function navigate(event, href) {
    event.preventDefault()
    navigateTo(href)
    setSidebarOpen(false)
  }

  return (
    <div className="admin-app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        pathname={pathname}
        onNavigate={navigate}
        onClose={() => setSidebarOpen(false)}
      />

      <button
        ref={menuButtonRef}
        type="button"
        className={`admin-mobile-menu-button${sidebarOpen ? ' admin-mobile-menu-button--open' : ''}`}
        aria-label={sidebarOpen ? 'Fermer le menu d’administration' : 'Ouvrir le menu d’administration'}
        aria-controls="admin-sidebar"
        aria-expanded={sidebarOpen}
        onClick={() => setSidebarOpen((open) => !open)}
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div className="admin-main-content">
        <div className="admin-page-content">{children}</div>
      </div>
      <AdminFloatingNav pathname={pathname} onNavigate={navigate} />
    </div>
  )
}
