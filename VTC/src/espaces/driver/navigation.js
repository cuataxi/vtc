export const DRIVER_PATHS = {
  dashboard: '/driver',
  requests: '/driver/requests',
  activeRide: '/driver/active-ride',
  history: '/driver/history',
  historyDetail: '/driver/history/:rideId',
  earnings: '/driver/earnings',
  notifications: '/driver/notifications',
  messages: '/driver/messages',
  messageConversation: '/driver/messages/:conversationId',
  profile: '/driver/profile',
  documents: '/driver/documents',
  support: '/driver/support',
  settings: '/driver/settings',
}

export const driverMenu = [
  { path: DRIVER_PATHS.dashboard, label: 'Tableau de bord', icon: 'dashboard' },
  { path: DRIVER_PATHS.requests, label: 'Demandes', icon: 'inbox' },
  { path: DRIVER_PATHS.activeRide, label: 'Course active', icon: 'car' },
  { path: DRIVER_PATHS.history, label: 'Historique', icon: 'history' },
  { path: DRIVER_PATHS.earnings, label: 'Revenus', icon: 'earnings' },
  { path: DRIVER_PATHS.profile, label: 'Profil et véhicule', icon: 'user' },
  { path: DRIVER_PATHS.documents, label: 'Documents', icon: 'file' },
  { path: DRIVER_PATHS.support, label: 'Assistance', icon: 'headset' },
  { path: DRIVER_PATHS.settings, label: 'Paramètres', icon: 'sliders' },
]

export function isMenuItemActive(itemPath, pathname) {
  const current = pathname.replace(/\/+$/, '') || '/'

  if (itemPath === DRIVER_PATHS.dashboard) {
    return current === itemPath
  }

  return current === itemPath || current.startsWith(`${itemPath}/`)
}
