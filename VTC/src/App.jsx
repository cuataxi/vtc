import { useEffect, useState } from 'react'
import './App.css'
import './preferences/preferences.css'
import { roleRoutes, resolveRoute, navigateTo } from './routes.jsx'

function App() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const updatePathname = () => setPathname(window.location.pathname)

    window.addEventListener('popstate', updatePathname)
    return () => window.removeEventListener('popstate', updatePathname)
  }, [])

  // Pas encore de page d'accueil commune : on ouvre l'espace chauffeur
  useEffect(() => {
    if (pathname === '/') {
      navigateTo(roleRoutes.driver.prefix)
    }
  }, [pathname])

  const resolvedRoute = resolveRoute(pathname)
  if (resolvedRoute) {
    const { role, route, params } = resolvedRoute
    const Page = route.element
    const Layout = roleRoutes[role].layout
    const page = <Page {...params} />

    if (!Layout) {
      return page
    }

    return (
      <Layout route={route} pathname={pathname}>
        {page}
      </Layout>
    )
  }

  if (pathname === '/') {
    return null
  }

  return (
    <main>
      <h1>Page introuvable</h1>
      <p>Cette page n'est pas disponible.</p>
    </main>
  )
}

export default App
