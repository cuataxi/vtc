// Point d'entrée unique des données de l'espace chauffeur.
// Remplacer cet export par les appels API quand les routes seront validées.
export {
  isDemoData,
  getDriverContext,
  updateAvailability,
  getDashboardOverview,
  getIncomingRequests,
  acceptRequest,
  refuseRequest,
  getActiveRide,
  advanceRide,
  getRideHistory,
  getRideDetail,
  getEarnings,
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  getInboxSummary,
  getConversations,
  getConversation,
  sendMessage,
} from '../mocks/mockDriverApi.js'
