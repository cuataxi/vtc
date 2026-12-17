import ActiveRidePage from '../pages/driver/ActiveRidePage.jsx'
import DashboardPage from '../pages/driver/DashboardPage.jsx'
import EarningsPage from '../pages/driver/EarningsPage.jsx'
import HistoryPage from '../pages/driver/HistoryPage.jsx'
import IncomingRequestsPage from '../pages/driver/IncomingRequestsPage.jsx'
import MessagesPage from '../pages/driver/MessagesPage.jsx'
import MessageConversationPage from '../pages/driver/MessageConversationPage.jsx'
import NotificationsPage from '../pages/driver/NotificationsPage.jsx'
import PlaceholderPage from '../pages/driver/PlaceholderPage.jsx'
import RideDetailPage from '../pages/driver/RideDetailPage.jsx'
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
    element: ActiveRidePage,
    title: 'Course active',
    subtitle: 'Suivez la course qui vous est attribuée.',
  },
  {
    path: DRIVER_PATHS.history,
    element: HistoryPage,
    title: 'Historique',
    subtitle: 'Retrouvez vos courses passées.',
  },
  {
    path: DRIVER_PATHS.historyDetail,
    element: RideDetailPage,
    title: 'Détail de la course',
    subtitle: 'Consultez les informations de cette course.',
  },
  {
    path: DRIVER_PATHS.earnings,
    element: EarningsPage,
    title: 'Revenus',
    subtitle: 'Consultez vos montants par période.',
  },
  {
    path: DRIVER_PATHS.notifications,
    element: NotificationsPage,
    title: 'Notifications',
    subtitle: 'Retrouvez les actualités et alertes de votre espace chauffeur.',
  },
  {
    path: DRIVER_PATHS.messages,
    element: MessagesPage,
    title: 'Messages',
    subtitle: 'Échangez avec vos passagers et l’assistance.',
  },
  {
    path: DRIVER_PATHS.messageConversation,
    element: MessageConversationPage,
    title: 'Conversation',
    subtitle: 'Consultez et envoyez vos messages.',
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
