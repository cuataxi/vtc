import { DriverServiceError } from '../services/driverServiceError.js'
import {
  mockActiveRide,
  mockDriver,
  mockIncomingRequests,
  mockPassengerNames,
  mockRideHistory,
} from './driverMockData.js'
import { mockConversations, mockNotifications } from './driverInboxMockData.js'

export const isDemoData = true

const LATENCY_MS = 600
const DAY_MS = 24 * 60 * 60 * 1000

// Scénarios d'essai lus une seule fois au chargement de la page, puisque la navigation interne
// retire les paramètres de l'adresse :
// ?demo=erreur-chargement | erreur-action | vide | expiree | compte-restreint | course-active
const scenario = new URLSearchParams(window.location.search).get('demo')

// Simulation des transitions que le backend définira
const RIDE_TRANSITIONS = {
  accepted: { action: 'start_route', next: 'heading_to_pickup' },
  heading_to_pickup: { action: 'confirm_arrival', next: 'arrived' },
  arrived: { action: 'pickup_passenger', next: 'passenger_on_board' },
  passenger_on_board: { action: 'start_ride', next: 'in_progress' },
  in_progress: { action: 'complete_ride', next: 'completed' },
}

// État en mémoire : il est perdu au rechargement de la page
const store = {
  availabilityStatus: 'offline',
  requests: [...mockIncomingRequests],
  activeRide: scenario === 'course-active' ? { ...mockActiveRide } : null,
  history: scenario === 'vide' ? [] : sortByDateDesc(mockRideHistory),
  notifications: mockNotifications.map((notification) => ({ ...notification })),
  conversations: mockConversations.map((conversation) => ({
    ...conversation,
    messages: conversation.messages.map((message) => ({ ...message })),
  })),
}

function sortByDateDesc(rides) {
  return [...rides].sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt))
}

function accountStatus() {
  return scenario === 'compte-restreint' ? 'pending' : mockDriver.accountStatus
}

function wait() {
  return new Promise((resolve) => setTimeout(resolve, LATENCY_MS))
}

async function simulateRead() {
  await wait()

  if (scenario === 'erreur-chargement') {
    throw new DriverServiceError('unknown', 'Échec simulé du chargement')
  }
}

async function simulateWrite() {
  await wait()

  if (scenario === 'erreur-action') {
    throw new DriverServiceError('unknown', 'Échec simulé de l\'action')
  }
}

function periodStart(period) {
  const now = new Date()

  if (period === 'today') {
    const start = new Date(now)
    start.setHours(0, 0, 0, 0)
    return start
  }

  const days = { week: 7, month: 30 }[period]
  if (!days) {
    throw new DriverServiceError('unknown', 'Période inconnue')
  }

  return new Date(now.getTime() - days * DAY_MS)
}

function completedRidesSince(start) {
  return store.history.filter((ride) => ride.status === 'completed' && new Date(ride.startedAt) >= start)
}

function sumAmounts(rides) {
  return rides.reduce((total, ride) => total + ride.amount, 0)
}

export async function getDriverContext() {
  await simulateRead()

  return {
    driver: { ...mockDriver, accountStatus: accountStatus() },
    availabilityStatus: store.availabilityStatus,
  }
}

export async function updateAvailability(targetStatus) {
  await simulateWrite()

  if (targetStatus === 'online' && accountStatus() !== 'active') {
    throw new DriverServiceError('account_not_active', 'Compte non autorisé à passer en ligne')
  }

  store.availabilityStatus = targetStatus
  return { availabilityStatus: store.availabilityStatus }
}

export async function getDashboardOverview() {
  await simulateRead()

  const todayRides = completedRidesSince(periodStart('today'))

  return {
    todayRideCount: todayRides.length,
    todayEarnings: sumAmounts(todayRides),
    recentRides: store.history.slice(0, 3).map((ride) => ({ ...ride })),
  }
}

export async function getIncomingRequests() {
  await simulateRead()

  if (scenario === 'vide') {
    return []
  }

  return store.requests.map((request) => ({ ...request }))
}

function removeRequest(requestId) {
  const request = store.requests.find((item) => item.id === requestId)
  store.requests = store.requests.filter((item) => item.id !== requestId)
  return request
}

export async function acceptRequest(requestId) {
  await simulateWrite()

  const request = store.requests.find((item) => item.id === requestId)

  if (!request || scenario === 'expiree') {
    removeRequest(requestId)
    throw new DriverServiceError('unavailable', 'Demande plus disponible')
  }

  // Hypothèse de démonstration : une seule course active à la fois
  if (store.activeRide) {
    throw new DriverServiceError('active_ride_exists', 'Une course est déjà en cours')
  }

  removeRequest(requestId)
  store.activeRide = {
    id: `ride-from-${requestId}`,
    status: 'accepted',
    pickupAddress: request.pickupAddress,
    destinationAddress: request.destinationAddress,
    distanceKm: request.distanceKm,
    durationMin: request.durationMin,
    estimatedFare: request.estimatedFare,
    passengerFirstName: mockPassengerNames[requestId] ?? 'Client',
    startedAt: new Date().toISOString(),
  }

  return { requestId, rideId: store.activeRide.id }
}

export async function refuseRequest(requestId) {
  await simulateWrite()

  const request = removeRequest(requestId)

  if (!request || scenario === 'expiree') {
    throw new DriverServiceError('unavailable', 'Demande plus disponible')
  }

  return { requestId }
}

export async function getActiveRide() {
  await simulateRead()

  const ride = store.activeRide
  if (!ride) {
    return null
  }

  return { ...ride, availableActions: [RIDE_TRANSITIONS[ride.status].action] }
}

export async function advanceRide(rideId, action) {
  await simulateWrite()

  const ride = store.activeRide
  if (!ride || ride.id !== rideId) {
    throw new DriverServiceError('not_found', 'Course introuvable')
  }

  const transition = RIDE_TRANSITIONS[ride.status]
  if (transition.action !== action) {
    throw new DriverServiceError('action_not_allowed', 'Action non autorisée dans cet état')
  }

  if (transition.next === 'completed') {
    store.history = sortByDateDesc([
      {
        id: ride.id,
        pickupAddress: ride.pickupAddress,
        destinationAddress: ride.destinationAddress,
        startedAt: ride.startedAt,
        status: 'completed',
        amount: ride.estimatedFare,
        distanceKm: ride.distanceKm,
        durationMin: ride.durationMin,
      },
      ...store.history,
    ])
    store.activeRide = null
  } else {
    ride.status = transition.next
  }

  return { rideId, status: transition.next }
}

export async function getRideHistory() {
  await simulateRead()

  return store.history.map((ride) => ({ ...ride }))
}

export async function getRideDetail(rideId) {
  await simulateRead()

  const ride = store.history.find((item) => item.id === rideId)
  if (!ride) {
    throw new DriverServiceError('not_found', 'Course introuvable')
  }

  return { ...ride }
}

export async function getEarnings(period) {
  await simulateRead()

  const rides = completedRidesSince(periodStart(period))

  return {
    period,
    total: sumAmounts(rides),
    rideCount: rides.length,
    rides: rides.map((ride) => ({ ...ride })),
  }
}

function emitInboxUpdated() {
  window.dispatchEvent(new Event('driver-inbox-updated'))
}

function countUnreadMessages(conversation) {
  return conversation.messages.filter((message) => message.sender !== 'driver' && !message.read).length
}

function getConversationOrThrow(conversationId) {
  const conversation = store.conversations.find((item) => item.id === conversationId)
  if (!conversation) {
    throw new DriverServiceError('not_found', 'Conversation introuvable')
  }
  return conversation
}

export async function getInboxSummary() {
  await simulateRead()
  return {
    unreadNotifications: store.notifications.filter((notification) => !notification.read).length,
    unreadMessages: store.conversations.reduce(
      (total, conversation) => total + countUnreadMessages(conversation),
      0,
    ),
  }
}

export async function getNotifications() {
  await simulateRead()
  return [...store.notifications]
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt))
    .map((notification) => ({ ...notification }))
}

export async function markNotificationRead(notificationId) {
  await simulateWrite()
  const notification = store.notifications.find((item) => item.id === notificationId)
  if (!notification) {
    throw new DriverServiceError('not_found', 'Notification introuvable')
  }
  notification.read = true
  emitInboxUpdated()
}

export async function markAllNotificationsRead() {
  await simulateWrite()
  store.notifications = store.notifications.map((notification) => ({ ...notification, read: true }))
  emitInboxUpdated()
}

export async function getConversations() {
  await simulateRead()
  return [...store.conversations]
    .sort((first, second) => new Date(second.updatedAt) - new Date(first.updatedAt))
    .map((conversation) => ({
      id: conversation.id,
      contactName: conversation.contactName,
      contactRole: conversation.contactRole,
      updatedAt: conversation.updatedAt,
      lastMessage: conversation.messages[conversation.messages.length - 1]?.text ?? '',
      unreadCount: countUnreadMessages(conversation),
    }))
}

export async function getConversation(conversationId) {
  await simulateRead()
  const conversation = getConversationOrThrow(conversationId)
  conversation.messages = conversation.messages.map((message) => ({
    ...message,
    read: message.sender === 'driver' ? message.read : true,
  }))
  emitInboxUpdated()
  return {
    ...conversation,
    messages: conversation.messages.map((message) => ({ ...message })),
  }
}

export async function sendMessage(conversationId, text) {
  await simulateWrite()
  const content = text.trim()
  if (!content) {
    throw new DriverServiceError('unknown', 'Le message ne peut pas être vide')
  }

  const conversation = getConversationOrThrow(conversationId)
  conversation.messages.push({
    id: `message-${Date.now()}`,
    sender: 'driver',
    text: content,
    sentAt: new Date().toISOString(),
    read: true,
  })
  conversation.updatedAt = new Date().toISOString()
  emitInboxUpdated()
}
