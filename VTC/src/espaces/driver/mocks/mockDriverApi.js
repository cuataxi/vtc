import { DriverServiceError } from '../services/driverServiceError.js'
import {
  mockActiveRide,
  mockDriver,
  mockDriverDocuments,
  mockDriverProfile,
  mockDriverVehicles,
  mockVehicleDocuments,
  mockIncomingRequests,
  mockPassengerNames,
  mockPassengerProfiles,
  mockRideHistory,
} from './driverMockData.js'
import {
  mockConversations,
  mockMessageContacts,
  mockNotifications,
} from './driverInboxMockData.js'

export const isDemoData = true

const LATENCY_MS = 600
const DAY_MS = 24 * 60 * 60 * 1000

// Scénarios d'essai lus une seule fois au chargement de la page, puisque la navigation interne
// retire les paramètres de l'adresse :
// ?demo=erreur-chargement | erreur-action | vide | expiree | compte-restreint | course-active
const scenario = new URLSearchParams(window.location.search).get('demo')

// Simulation des transitions que le backend définira
const RIDE_TRANSITIONS = {
  ACCEPTEE: { action: 'start_route', next: 'CHAUFFEUR_EN_ROUTE' },
  CHAUFFEUR_EN_ROUTE: { action: 'confirm_arrival', next: 'CHAUFFEUR_ARRIVE' },
  CHAUFFEUR_ARRIVE: { action: 'pickup_passenger', next: 'EN_COURS' },
  EN_COURS: { action: 'complete_ride', next: 'TERMINEE' },
}

// État en mémoire : il est perdu au rechargement de la page
const store = {
  availabilityStatus: 'offline',
  requests: mockIncomingRequests.map((request) => ({ ...request })),
  activeRide: scenario === 'course-active' ? { ...mockActiveRide } : null,
  history: scenario === 'vide' ? [] : sortByDateDesc(mockRideHistory),
  driverProfile: { ...mockDriverProfile },
  vehicles: mockDriverVehicles.map((vehicle) => ({ ...vehicle })),
  documents: mockDriverDocuments.map((document) => ({ ...document })),
  vehicleDocuments: mockVehicleDocuments.map((document) => ({ ...document })),
  evaluations: [],
  notifications: mockNotifications.map((notification) => ({ ...notification })),
  conversations: mockConversations.map((conversation) => ({
    ...conversation,
    messages: conversation.messages.map((message) => ({
      ...message,
      reactions: [...(message.reactions ?? [])],
      attachments: [...(message.attachments ?? [])],
    })),
  })),
  messageSequence: 1,
}

function sortByDateDesc(rides) {
  return [...rides].sort((a, b) => new Date(b.date_creation) - new Date(a.date_creation))
}

function accountStatus() {
  return scenario === 'compte-restreint' ? 'EN_ATTENTE' : mockDriver.statut_compte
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
  return store.history.filter((ride) => ride.statut === 'TERMINEE' && new Date(ride.date_creation) >= start)
}

function sumAmounts(rides) {
  return rides.reduce((total, ride) => total + ride.prix_final, 0)
}

export async function getDriverContext() {
  await simulateRead()

  return {
    driver: { ...mockDriver, statut_compte: accountStatus() },
    availabilityStatus: store.availabilityStatus,
  }
}

export async function updateAvailability(targetStatus) {
  await simulateWrite()

  if (targetStatus === 'online' && accountStatus() !== 'ACTIF') {
    throw new DriverServiceError('account_not_active', 'Compte non autorisé à passer en ligne')
  }

  store.availabilityStatus = targetStatus
  return { availabilityStatus: store.availabilityStatus }
}

// Revenus par jour (du plus ancien au plus récent), calculés sur les courses terminées
function dailyEarningsForLastDays(dayCount) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return Array.from({ length: dayCount }, (_, index) => {
    const start = new Date(today.getTime() - (dayCount - 1 - index) * DAY_MS)
    const end = new Date(start.getTime() + DAY_MS)
    const rides = store.history.filter((ride) => {
      const date = new Date(ride.date_creation)
      return ride.statut === 'TERMINEE' && date >= start && date < end
    })

    return { date: start.toISOString(), total: sumAmounts(rides), rideCount: rides.length }
  })
}

export async function getDashboardOverview() {
  await simulateRead()

  const todayRides = completedRidesSince(periodStart('today'))

  return {
    todayRideCount: todayRides.length,
    todayEarnings: sumAmounts(todayRides),
    weekEarnings: dailyEarningsForLastDays(7),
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
  const request = store.requests.find((item) => item.id_demande === requestId)
  store.requests = store.requests.filter((item) => item.id_demande !== requestId)
  return request
}

export async function acceptRequest(requestId) {
  await simulateWrite()

  const request = store.requests.find((item) => item.id_demande === requestId)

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
    id_course: `ride-from-${requestId}`,
    reference: `COURSE-2026-${String(requestId).replace(/\D/g, '')}`,
    statut: 'ACCEPTEE',
    adresse_depart: request.adresse_depart,
    adresse_destination: request.adresse_destination,
    latitude_depart: -18.9100,
    longitude_depart: 47.5270,
    latitude_destination: -18.7969,
    longitude_destination: 47.4783,
    distance_estimee_km: request.distance_estimee_km,
    duree_estimee_minutes: request.duree_estimee_minutes,
    distance_reelle_km: null,
    duree_reelle_minutes: null,
    prix_estime: request.prix_estime,
    prix_final: null,
    devise: request.devise,
    commission_plateforme: null,
    montant_chauffeur: null,
    date_acceptation: new Date().toISOString(),
    date_arrivee_chauffeur: null,
    date_debut_course: null,
    date_fin_course: null,
    date_annulation: null,
    motif_annulation: null,
    annule_par: null,
    date_creation: new Date().toISOString(),
    prenom_passager: mockPassengerNames[requestId] ?? 'Client',
    passager: mockPassengerProfiles[requestId] ?? {
      nom: null,
      prenom: mockPassengerNames[requestId] ?? 'Client',
      email: null,
      telephone: null,
      photo_profil: null,
    },
  }

  return { requestId, rideId: store.activeRide.id_course }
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

  return { ...ride, availableActions: [RIDE_TRANSITIONS[ride.statut].action] }
}

export async function advanceRide(rideId, action) {
  await simulateWrite()

  const ride = store.activeRide
  if (!ride || ride.id_course !== rideId) {
    throw new DriverServiceError('not_found', 'Course introuvable')
  }

  const transition = RIDE_TRANSITIONS[ride.statut]
  if (transition.action !== action) {
    throw new DriverServiceError('action_not_allowed', 'Action non autorisée dans cet état')
  }

  if (transition.next === 'TERMINEE') {
    store.history = sortByDateDesc([
      {
        id_course: ride.id_course,
        reference: ride.reference,
        adresse_depart: ride.adresse_depart,
        adresse_destination: ride.adresse_destination,
        date_creation: ride.date_creation,
        date_fin_course: new Date().toISOString(),
        statut: 'TERMINEE',
        prix_final: ride.prix_estime,
        distance_reelle_km: ride.distance_reelle_km ?? ride.distance_estimee_km,
        duree_reelle_minutes: ride.duree_reelle_minutes ?? ride.duree_estimee_minutes,
        devise: ride.devise,
      },
      ...store.history,
    ])
    store.activeRide = null
  } else {
    ride.statut = transition.next
  }

  return { rideId, status: transition.next }
}

export async function cancelRide(rideId, motifAnnulation) {
  await simulateWrite()

  const ride = store.activeRide
  if (!ride || ride.id_course !== rideId) {
    throw new DriverServiceError('not_found', 'Course introuvable')
  }
  if (!motifAnnulation?.trim()) {
    throw new DriverServiceError('validation_error', 'Le motif d’annulation est obligatoire')
  }

  const cancelledRide = {
    id_course: ride.id_course,
    reference: ride.reference,
    adresse_depart: ride.adresse_depart,
    adresse_destination: ride.adresse_destination,
    date_creation: ride.date_creation,
    date_annulation: new Date().toISOString(),
    date_fin_course: null,
    statut: 'ANNULEE',
    prix_final: null,
    distance_reelle_km: ride.distance_reelle_km,
    duree_reelle_minutes: ride.duree_reelle_minutes,
    devise: ride.devise,
    motif_annulation: motifAnnulation.trim(),
    annule_par: 'CHAUFFEUR',
  }

  store.history = sortByDateDesc([cancelledRide, ...store.history])
  store.activeRide = null

  return { rideId, status: 'ANNULEE' }
}

export async function getRideHistory() {
  await simulateRead()

  return store.history.map((ride) => ({ ...ride }))
}

export async function getRideDetail(rideId) {
  await simulateRead()

  const ride = store.history.find((item) => item.id_course === rideId)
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

const ALLOWED_ATTACHMENT_EXTENSIONS = new Set([
  'jpg', 'jpeg', 'png', 'gif', 'webp', 'pdf', 'doc', 'docx', 'xls', 'xlsx',
  'ppt', 'pptx', 'mp3', 'wav', 'ogg', 'm4a',
])
const MAX_MESSAGE_ATTACHMENT_SIZE = 5 * 1024 * 1024
const ALLOWED_REACTIONS = new Set(['👍', '❤️', '😂', '😮', '🙏'])

function getAttachmentExtension(fileName) {
  return fileName.split('.').pop()?.toLowerCase() ?? ''
}

function getMessageOrThrow(conversationId, messageId) {
  const conversation = getConversationOrThrow(conversationId)
  const message = conversation.messages.find((item) => item.id === messageId)
  if (!message) {
    throw new DriverServiceError('message_not_found', 'Message introuvable')
  }
  return message
}

function getConversationOrThrow(conversationId) {
  const conversation = store.conversations.find((item) => item.id === conversationId)
  if (!conversation) {
    throw new DriverServiceError('conversation_not_found', 'Conversation introuvable')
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

export async function getMessageContacts() {
  await simulateRead()
  return mockMessageContacts.map((contact) => ({ ...contact }))
}

export async function openConversation(contactId) {
  await simulateWrite()
  const contact = mockMessageContacts.find((item) => item.id === contactId)
  if (!contact) {
    throw new DriverServiceError('contact_not_found', 'Contact introuvable')
  }

  const existing = store.conversations.find((item) => item.contactId === contactId)
  if (existing) {
    return existing.id
  }

  const conversation = {
    id: `conversation-${contactId}`,
    contactId,
    contactName: contact.contactName,
    contactRole: contact.contactRole,
    updatedAt: new Date().toISOString(),
    messages: [],
  }
  store.conversations.push(conversation)
  emitInboxUpdated()
  return conversation.id
}

export async function getConversations() {
  await simulateRead()
  return [...store.conversations]
    .sort((first, second) => new Date(second.updatedAt) - new Date(first.updatedAt))
    .map((conversation) => ({
      id: conversation.id,
      contactName: conversation.contactName,
      contactRole: conversation.contactRole,
      conversationType: conversation.conversationType ?? 'individual',
      isFavorite: conversation.isFavorite ?? false,
      updatedAt: conversation.updatedAt,
      lastMessage: (() => {
        const latestMessage = conversation.messages[conversation.messages.length - 1]
        if (!latestMessage) {
          return 'Démarrer la conversation'
        }
        if (latestMessage.deleted) {
          return 'Message supprimé'
        }
        if (latestMessage.text) {
          return latestMessage.text
        }
        return `Pièce jointe : ${latestMessage.attachments?.[0]?.name ?? ''}`
      })(),
      unreadCount: countUnreadMessages(conversation),
    }))
}

export async function toggleConversationFavorite(conversationId) {
  await simulateWrite()
  const conversation = getConversationOrThrow(conversationId)
  conversation.isFavorite = !conversation.isFavorite
  emitInboxUpdated()
  return { isFavorite: conversation.isFavorite }
}

export async function toggleSavedMessage(conversationId, messageId) {
  await simulateWrite()
  const message = getMessageOrThrow(conversationId, messageId)
  message.saved = !message.saved
  emitInboxUpdated()
  return { saved: message.saved }
}

export async function getSavedMessages() {
  await simulateRead()
  return store.conversations.flatMap((conversation) =>
    conversation.messages
      .filter((message) => message.saved && !message.deleted)
      .map((message) => ({
        id: message.id,
        conversationId: conversation.id,
        conversationName: conversation.contactName,
        text: message.text ?? '',
        attachments: [...(message.attachments ?? [])],
        sentAt: message.sentAt,
      })),
  ).sort((first, second) => new Date(second.sentAt) - new Date(first.sentAt))
}

export async function searchMessages(conversationId, query) {
  await simulateRead()
  const conversation = getConversationOrThrow(conversationId)
  const normalizedQuery = query.trim().toLocaleLowerCase('fr-FR')
  if (!normalizedQuery) {
    return []
  }
  return conversation.messages
    .filter((message) => !message.deleted)
    .filter((message) =>
      (message.text ?? '').toLocaleLowerCase('fr-FR').includes(normalizedQuery) ||
      (message.attachments ?? []).some((attachment) =>
        attachment.name.toLocaleLowerCase('fr-FR').includes(normalizedQuery),
      ),
    )
    .map((message) => ({
      id: message.id,
      text: message.text ?? '',
      attachmentNames: (message.attachments ?? []).map((attachment) => attachment.name),
      sentAt: message.sentAt,
    }))
}

export async function globalSearch(query) {
  await simulateRead()
  const normalizedQuery = query.trim().toLocaleLowerCase('fr-FR')
  if (!normalizedQuery) {
    return { users: [], groups: [], conversations: [], messages: [], files: [] }
  }

  const users = mockMessageContacts
    .filter((contact) => contact.contactRole !== 'Assistance')
    .filter((contact) =>
      contact.contactName.toLocaleLowerCase('fr-FR').includes(normalizedQuery),
    )
    .map((contact) => ({ id: contact.id, name: contact.contactName, role: contact.contactRole }))

  const groups = []
  const conversations = store.conversations
    .filter((conversation) =>
      conversation.contactName.toLocaleLowerCase('fr-FR').includes(normalizedQuery),
    )
    .map((conversation) => ({ id: conversation.id, name: conversation.contactName }))

  const messages = []
  const files = []
  store.conversations.forEach((conversation) => {
    conversation.messages.forEach((message) => {
      if (
        !message.deleted &&
        (message.text ?? '').toLocaleLowerCase('fr-FR').includes(normalizedQuery)
      ) {
        messages.push({
          id: message.id,
          conversationId: conversation.id,
          conversationName: conversation.contactName,
          text: message.text,
          sentAt: message.sentAt,
        })
      }
      ;(message.attachments ?? []).forEach((attachment) => {
        if (attachment.name.toLocaleLowerCase('fr-FR').includes(normalizedQuery)) {
          files.push({
            id: attachment.id,
            conversationId: conversation.id,
            conversationName: conversation.contactName,
            messageId: message.id,
            name: attachment.name,
            type: attachment.type,
            size: attachment.size,
          })
        }
      })
    })
  })

  return { users, groups, conversations, messages, files }
}

export async function getConversation(conversationId) {
  await simulateRead()
  const conversation = getConversationOrThrow(conversationId)
  conversation.messages = conversation.messages.map((message) => ({
    ...message,
    read: message.sender === 'driver' || message.deleted ? message.read : true,
  }))
  emitInboxUpdated()
  return {
    ...conversation,
    messages: conversation.messages.map((message) => ({
      ...message,
      reactions: [...(message.reactions ?? [])],
      attachments: [...(message.attachments ?? [])],
    })),
  }
}

export async function sendMessage(conversationId, text, files = []) {
  await simulateWrite()
  const content = text.trim()
  if (content.length > 1000) {
    throw new DriverServiceError('validation_error', 'Le message dépasse la longueur autorisée')
  }
  if (!content && files.length === 0) {
    throw new DriverServiceError('validation_error', 'Le message ne peut pas être vide')
  }
  for (const file of files) {
    if (
      file.size > MAX_MESSAGE_ATTACHMENT_SIZE ||
      !ALLOWED_ATTACHMENT_EXTENSIONS.has(getAttachmentExtension(file.name))
    ) {
      throw new DriverServiceError('validation_error', 'Pièce jointe non autorisée ou trop volumineuse')
    }
  }

  const conversation = getConversationOrThrow(conversationId)
  conversation.messages.push({
    id: `message-${Date.now()}-${store.messageSequence++}`,
    sender: 'driver',
    text: content,
    sentAt: new Date().toISOString(),
    read: true,
    edited: false,
    deleted: false,
    reactions: [],
    attachments: files.map((file, index) => ({
      id: `attachment-${Date.now()}-${index}`,
      name: file.name,
      type: file.type,
      size: file.size,
      url: URL.createObjectURL(file),
    })),
  })
  conversation.updatedAt = new Date().toISOString()
  emitInboxUpdated()
}

export async function toggleMessageReaction(conversationId, messageId, emoji) {
  await simulateWrite()
  if (!ALLOWED_REACTIONS.has(emoji)) {
    throw new DriverServiceError('validation_error', 'Réaction non autorisée')
  }

  const message = getMessageOrThrow(conversationId, messageId)
  if (message.deleted) {
    throw new DriverServiceError('action_not_allowed', 'Un message supprimé ne peut pas recevoir de réaction')
  }

  message.reactions ??= []
  const existingIndex = message.reactions.findIndex(
    (reaction) => reaction.emoji === emoji && reaction.userId === 'driver',
  )
  if (existingIndex === -1) {
    message.reactions.push({ emoji, userId: 'driver' })
  } else {
    message.reactions.splice(existingIndex, 1)
  }
  emitInboxUpdated()
}

export async function editMessage(conversationId, messageId, text) {
  await simulateWrite()
  const content = text.trim()
  if (!content || content.length > 1000) {
    throw new DriverServiceError('validation_error', 'Le message doit contenir entre 1 et 1000 caractères')
  }

  const message = getMessageOrThrow(conversationId, messageId)
  if (message.sender !== 'driver' || message.deleted) {
    throw new DriverServiceError('action_not_allowed', 'Ce message ne peut pas être modifié')
  }

  message.text = content
  message.edited = true
  message.editedAt = new Date().toISOString()
  emitInboxUpdated()
}

export async function deleteMessage(conversationId, messageId) {
  await simulateWrite()
  const message = getMessageOrThrow(conversationId, messageId)
  if (message.sender !== 'driver' || message.deleted) {
    throw new DriverServiceError('action_not_allowed', 'Ce message ne peut pas être supprimé')
  }

  message.attachments?.forEach((attachment) => URL.revokeObjectURL(attachment.url))
  message.text = ''
  message.attachments = []
  message.reactions = []
  message.deleted = true
  message.deletedAt = new Date().toISOString()
  emitInboxUpdated()
}

export async function getDriverProfile() {
  await simulateRead()
  return {
    utilisateur: { ...mockDriver, statut_compte: accountStatus() },
    profil_chauffeur: { ...store.driverProfile },
    vehicules: store.vehicles.map((vehicle) => ({ ...vehicle })),
  }
}

export async function updateDriverProfile(input) {
  await simulateWrite()

  const allowedUserFields = ['nom', 'prenom', 'email', 'telephone', 'photo_profil']
  const allowedProfileFields = [
    'numero_permis',
    'categorie_permis',
    'date_expiration_permis',
    'date_naissance',
  ]
  const allowedVehicleFields = [
    'marque',
    'modele',
    'immatriculation',
    'couleur',
    'annee',
    'nombre_places',
    'categorie',
    'photo',
  ]

  allowedUserFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(input.utilisateur ?? {}, field)) {
      mockDriver[field] = input.utilisateur[field]
    }
  })
  allowedProfileFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(input.profil_chauffeur ?? {}, field)) {
      store.driverProfile[field] = input.profil_chauffeur[field]
    }
  })
  if (input.vehicule) {
    const vehicle = store.vehicles.find((item) => item.id_vehicule === input.vehicule.id_vehicule)
    if (!vehicle) {
      throw new DriverServiceError('not_found', 'Véhicule introuvable')
    }
    allowedVehicleFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(input.vehicule, field)) {
        vehicle[field] = input.vehicule[field]
      }
    })
  }

  return getDriverProfile()
}

export async function getDriverDocuments() {
  await simulateRead()
  return store.documents.map((document) => ({ ...document }))
}

export async function getVehicleDocuments(vehicleId) {
  await simulateRead()
  return store.vehicleDocuments
    .filter((document) => !vehicleId || document.id_vehicule === vehicleId)
    .map((document) => ({ ...document }))
}

export async function replaceVehicleDocument(documentId, file) {
  await simulateWrite()

  if (!file || file.size > 5 * 1024 * 1024) {
    throw new DriverServiceError('validation_error', 'Le fichier ne doit pas dépasser 5 Mo')
  }
  if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
    throw new DriverServiceError('validation_error', 'Format accepté : PDF, JPG ou PNG')
  }

  const document = store.vehicleDocuments.find((item) => item.id_document_vehicule === documentId)
  if (!document) {
    throw new DriverServiceError('not_found', 'Document introuvable')
  }
  document.fichier = file.name
  document.statut_verification = 'EN_ATTENTE'
  document.motif_refus = null
  document.date_depot = new Date().toISOString()
  document.date_verification = null
  return { ...document }
}

export async function replaceDriverDocument(documentId, file) {
  await simulateWrite()

  if (!file || file.size > 5 * 1024 * 1024) {
    throw new DriverServiceError('validation_error', 'Le fichier ne doit pas dépasser 5 Mo')
  }
  if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
    throw new DriverServiceError('validation_error', 'Format accepté : PDF, JPG ou PNG')
  }

  const document = store.documents.find((item) => item.id_document_chauffeur === documentId)
  if (!document) {
    throw new DriverServiceError('not_found', 'Document introuvable')
  }
  document.fichier = file.name
  document.statut_verification = 'EN_ATTENTE'
  document.motif_refus = null
  document.date_depot = new Date().toISOString()
  document.date_verification = null
  return { ...document }
}

export async function submitReclamation({ sujet, description, priorite, id_course = null }) {
  await simulateWrite()
  if (!sujet?.trim() || !description?.trim()) {
    throw new DriverServiceError('validation_error', 'Le sujet et la description sont obligatoires')
  }
  return {
    id_reclamation: `reclamation-${Date.now()}`,
    id_course,
    id_auteur: mockDriver.id_utilisateur,
    sujet: sujet.trim(),
    description: description.trim(),
    statut: 'OUVERTE',
    priorite: priorite || 'NORMALE',
    reponse: null,
    date_creation: new Date().toISOString(),
    date_cloture: null,
  }
}

export async function getRideEvaluation(rideId) {
  await simulateRead()
  return store.evaluations.find(
    (evaluation) =>
      evaluation.id_course === rideId &&
      evaluation.id_auteur === mockDriver.id_utilisateur &&
      evaluation.cible_type === 'CLIENT',
  ) ?? null
}

export async function submitRideEvaluation(rideId, note) {
  await simulateWrite()

  const ride = store.history.find((item) => item.id_course === rideId)
  if (!ride || ride.statut !== 'TERMINEE') {
    throw new DriverServiceError('action_not_allowed', 'Évaluation disponible uniquement pour une course terminée')
  }
  if (!Number.isInteger(note) || note < 1 || note > 5) {
    throw new DriverServiceError('validation_error', 'La note doit être comprise entre 1 et 5')
  }

  const existing = store.evaluations.find(
    (evaluation) =>
      evaluation.id_course === rideId &&
      evaluation.id_auteur === mockDriver.id_utilisateur &&
      evaluation.cible_type === 'CLIENT',
  )
  if (existing) {
    throw new DriverServiceError('action_not_allowed', 'Cette course a déjà été évaluée')
  }

  const evaluation = {
    id_evaluation: `evaluation-${Date.now()}`,
    id_course: rideId,
    id_auteur: mockDriver.id_utilisateur,
    auteur_type: 'CHAUFFEUR',
    id_cible: 200,
    cible_type: 'CLIENT',
    note,
    date_creation: new Date().toISOString(),
  }
  store.evaluations.push(evaluation)
  return { ...evaluation }
}
