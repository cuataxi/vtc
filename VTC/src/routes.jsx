import {
  TransactionDetailsPage,
  TransactionsPage,
} from './pages/admin/transactions/TransactionsPage.jsx'
import ReportsPage from './pages/admin/reports/ReportsPage.jsx'
import PlatformSettingsPage from './pages/admin/settings/PlatformSettingsPage.jsx'
import AdminAccountsPage from './pages/admin/accounts/AdminAccountsPage.jsx'
import AdminNotificationsPage from './pages/admin/notifications/AdminNotificationsPage.jsx'
import AdminProfilePage from './pages/admin/profile/AdminProfilePage.jsx'
import AdminDashboardPage from './pages/admin/dashboard/AdminDashboardPage.jsx'
import { ClientDetailsPage, ClientsPage } from './pages/admin/clients/ClientsPage.jsx'
import { DriverDetailsPage, DriversPage } from './pages/admin/drivers/DriversPage.jsx'
import { RideDetailsPage, RidesPage } from './pages/admin/rides/RidesPage.jsx'


export const roleRoutes = {
  client: {
    prefix: '/client',
    routes: [],
  },
  driver: {
    prefix: '/driver',
    routes: [],
  },
  admin: {
    prefix: '/admin',
    routes: [
      {
        path: '/admin',
        element: AdminDashboardPage,
      },
      {
        path: '/admin/clients/:id',
        element: ClientDetailsPage,
      },
      {
        path: '/admin/clients',
        element: ClientsPage,
      },
      {
        path: '/admin/drivers/:id',
        element: DriverDetailsPage,
      },
      {
        path: '/admin/drivers',
        element: DriversPage,
      },
      {
        path: '/admin/rides/:id',
        element: RideDetailsPage,
      },
      {
        path: '/admin/rides',
        element: RidesPage,
      },
      {
        path: '/admin/transactions/:id',
        element: TransactionDetailsPage,
      },
      {
        path: '/admin/transactions',
        element: TransactionsPage,
      },
      {
        path: '/admin/reports',
        element: ReportsPage,
      },
      {
        path: '/admin/settings',
        element: PlatformSettingsPage,
      },
      {
        path: '/admin/profile',
        element: AdminProfilePage,
      },
      {
        path: '/admin/accounts-permissions',
        element: AdminAccountsPage,
      },
      {
        path: '/admin/notifications',
        element: AdminNotificationsPage,
      },
    ],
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
