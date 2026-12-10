import DriverLayout from './espaces/driver/layouts/DriverLayout.jsx'
import { driverRoutes } from './espaces/driver/driverRoutes.jsx'

export const roleRoutes = {
  client: {
    prefix: '/client',
    routes: [],
  },
  driver: {
    prefix: '/driver',
    layout: DriverLayout,
    routes: driverRoutes,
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

export { navigateTo } from './navigation.js'
