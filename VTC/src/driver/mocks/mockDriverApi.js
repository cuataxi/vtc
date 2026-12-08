import { DriverServiceError } from '../services/driverServiceError.js'
import {
  mockDriver,
  mockIncomingRequests,
  mockRecentRides,
  mockTodaySummary,
} from './driverMockData.js'

export const isDemoData = true

const LATENCY_MS = 600

// État en mémoire : il est perdu au rechargement de la page
const store = {
  availabilityStatus: 'offline',
  requests: [...mockIncomingRequests],
}

// Scénarios d'essai lus une seule fois au chargement de la page, puisque la navigation interne
// retire les paramètres de l'adresse : ?demo=erreur-chargement | erreur-action | vide | expiree | compte-restreint
const scenario = new URLSearchParams(window.location.search).get('demo')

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
    throw new DriverServiceError('forbidden', 'Compte non autorisé à passer en ligne')
  }

  store.availabilityStatus = targetStatus
  return { availabilityStatus: store.availabilityStatus }
}

export async function getDashboardOverview() {
  await simulateRead()

  if (scenario === 'vide') {
    return { todayRideCount: 0, todayEarnings: 0, recentRides: [] }
  }

  return { ...mockTodaySummary, recentRides: mockRecentRides.map((ride) => ({ ...ride })) }
}

export async function getIncomingRequests() {
  await simulateRead()

  if (scenario === 'vide') {
    return []
  }

  return store.requests.map((request) => ({ ...request }))
}

async function answerRequest(requestId) {
  await simulateWrite()

  const exists = store.requests.some((request) => request.id === requestId)
  store.requests = store.requests.filter((request) => request.id !== requestId)

  if (!exists || scenario === 'expiree') {
    throw new DriverServiceError('unavailable', 'Demande plus disponible')
  }

  return { requestId }
}

export function acceptRequest(requestId) {
  return answerRequest(requestId)
}

export function refuseRequest(requestId) {
  return answerRequest(requestId)
}
