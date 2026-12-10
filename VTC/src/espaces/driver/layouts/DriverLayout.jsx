import { useEffect, useState } from 'react'
import DriverSidebar from '../components/DriverSidebar.jsx'
import DriverFloatingNav from '../components/DriverFloatingNav.jsx'
import DriverTopbar from '../components/DriverTopbar.jsx'
import AnimatedSection, { REVEAL_SELECTOR } from '../components/AnimatedSection.jsx'
import DriverProvider from '../hooks/DriverProvider.jsx'
import { isDemoData } from '../services/driverService.js'
import '../styles/driver.css'
import '../styles/driver-floating-nav.css'

function DriverShell({ route, pathname, children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  return (
    <div className="app-shell">
      <DriverSidebar pathname={pathname} isOpen={isMenuOpen} onNavigate={() => setIsMenuOpen(false)} />
      {isMenuOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Fermer le menu"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <AnimatedSection as="main" className="main-content" selector={REVEAL_SELECTOR}>
        <DriverTopbar route={route} isMenuOpen={isMenuOpen} onOpenMenu={() => setIsMenuOpen(true)} />
        {isDemoData && (
          <p className="demo-notice">Mode démonstration : les données affichées sont fictives.</p>
        )}
        {children}
      </AnimatedSection>
      <DriverFloatingNav />
    </div>
  )
}

// Le provider reste monté d'une page à l'autre : la disponibilité est conservée
export default function DriverLayout({ route, pathname, children }) {
  return (
    <DriverProvider>
      <DriverShell route={route} pathname={pathname}>
        {children}
      </DriverShell>
    </DriverProvider>
  )
}
