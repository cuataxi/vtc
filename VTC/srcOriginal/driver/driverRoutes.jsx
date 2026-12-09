import DashboardPage from '../pages/driver/DashboardPage.jsx'
import IncomingRequestsPage from '../pages/driver/IncomingRequestsPage.jsx'
import PlaceholderPage from '../pages/driver/PlaceholderPage.jsx'
import { DRIVER_PATHS } from './navigation.js'

function placeholderPage(icon, title) {
  function ReservedPage() {
    return <PlaceholderPage icon={icon} title={title} />
  }

  return ReservedPage
}

export const driverRoutes = [
  {
    path: DRIVER_PATHS.dashboard,
    element: DashboardPage,
    title: 'Bonjour',
    greeting: true,
    subtitle: 'Gérez votre disponibilité et suivez votre activité du jour.',
  },
  {
    path: DRIVER_PATHS.requests,
    element: IncomingRequestsPage,
    title: 'Demandes entrantes',
    subtitle: 'Consultez les demandes qui vous sont proposées.',
  },
  {
    path: DRIVER_PATHS.activeRide,
    element: placeholderPage('car', 'Course active'),
    title: 'Course active',
    subtitle: 'Suivez la course qui vous est attribuée.',
  },
  {
    path: DRIVER_PATHS.history,
    element: placeholderPage('history', 'Historique'),
    title: 'Historique',
    subtitle: 'Retrouvez vos courses passées.',
  },
  {
    path: DRIVER_PATHS.historyDetail,
    element: placeholderPage('history', 'Détail de la course'),
    title: 'Détail de la course',
    subtitle: 'Consultez les informations de cette course.',
  },
  {
    path: DRIVER_PATHS.earnings,
    element: placeholderPage('earnings', 'Revenus'),
    title: 'Revenus',
    subtitle: 'Consultez vos montants par période.',
  },
  {
    path: DRIVER_PATHS.profile,
    element: placeholderPage('user', 'Profil et véhicule'),
    title: 'Profil et véhicule',
    subtitle: 'Vos informations et celles de votre véhicule.',
  },
  {
    path: DRIVER_PATHS.documents,
    element: placeholderPage('file', 'Documents'),
    title: 'Documents',
    subtitle: 'Suivez l\'état de vos documents.',
  },
  {
    path: DRIVER_PATHS.support,
    element: placeholderPage('headset', 'Assistance'),
    title: 'Assistance',
    subtitle: 'Accédez aux moyens d\'assistance.',
  },
]
