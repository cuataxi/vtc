import { useState } from 'react'
import { navigateTo } from '../../../routes.jsx'
import AdminFloatingNav from './AdminFloatingNav.jsx'
import Sidebar from './Sidebar.jsx'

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
      <Sidebar
        isOpen={sidebarOpen}
        pathname={pathname}
        onNavigate={navigate}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="admin-main-content">
        <div className="admin-page-content">{children}</div>
      </div>
      <AdminFloatingNav pathname={pathname} onNavigate={navigate} />
    </div>
  )
}
