import ActiveRidePage from './pages/ActiveRidePage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import EarningsPage from './pages/EarningsPage.jsx'
import HistoryPage from './pages/HistoryPage.jsx'
import IncomingRequestsPage from './pages/IncomingRequestsPage.jsx'
import MessagesPage from './pages/MessagesPage.jsx'
import MessageConversationPage from './pages/MessageConversationPage.jsx'
import NotificationsPage from './pages/NotificationsPage.jsx'
import RideDetailPage from './pages/RideDetailPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import DocumentsPage from './pages/DocumentsPage.jsx'
import SupportPage from './pages/SupportPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import { DRIVER_PATHS } from './navigation.js'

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
    element: ProfilePage,
    title: 'Profil et véhicule',
    subtitle: 'Vos informations et celles de votre véhicule.',
  },
  {
    path: DRIVER_PATHS.documents,
    element: DocumentsPage,
    title: 'Documents',
    subtitle: 'Suivez l\'état de vos documents.',
  },
  {
    path: DRIVER_PATHS.support,
    element: SupportPage,
    title: 'Assistance',
    subtitle: 'Accédez aux moyens d\'assistance.',
  },
  {
    path: DRIVER_PATHS.settings,
    element: SettingsPage,
    title: 'Paramètres',
    subtitle: 'Personnalisez les préférences de votre espace chauffeur.',
  },
]
