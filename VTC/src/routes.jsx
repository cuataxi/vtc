export const roleRoutes = {
  client: {
    prefix: '/client',
    routes: [
      { path: '/client/accueil', label: 'Accueil' },
      { path: '/client/historique', label: 'Historique' },
      { path: '/client/profil', label: 'Profil' },
      { path: '/client/assistance', label: 'Assistance' },
      { path: '/client/adresses', label: 'Adresses' },
      { path: '/client/notifications', label: 'Notifications' },
      { path: '/client/parametres', label: 'Paramètres' },
      { path: '/client/securite', label: 'Sécurité' },
    ],
  },
  driver: {
    prefix: '/driver',
    routes: [],
  },
  admin: {
    prefix: '/admin',
    routes: [],
  },
}

function matchPath(pattern, pathname) {
  const patternSegments = pattern.split('/').filter(Boolean)
  const pathSegments = pathname.split('/').filter(Boolean)

  if (patternSegments.length !== pathSegments.length) {
    return null
  }

  const params = {}

  for (let index = 0; index < patternSegments.length; index += 1) {
    const patternSegment = patternSegments[index]
    const pathSegment = pathSegments[index]

    if (patternSegment.startsWith(':')) {
      params[patternSegment.slice(1)] = decodeURIComponent(pathSegment)
    } else if (patternSegment !== pathSegment) {
      return null
    }
  }

  return params
}

export function resolveRoute(pathname) {
  for (const [role, configuration] of Object.entries(roleRoutes)) {
    for (const route of configuration.routes) {
      const params = matchPath(route.path, pathname)

      if (params) {
        return {
          role,
          route,
          params,
        }
      }
    }
  }

  return null
}

export function navigateTo(path) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}
