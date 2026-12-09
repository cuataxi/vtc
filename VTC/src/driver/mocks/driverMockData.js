// Données de démonstration : elles n'existent pas dans la base de données.

const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

function ago(milliseconds) {
  return new Date(Date.now() - milliseconds).toISOString()
}

export const mockDriver = {
  firstName: 'Rivo',
  lastName: 'Rakoto',
  accountStatus: 'active',
}

export const mockIncomingRequests = [
  {
    id: 'req-001',
    pickupAddress: 'Analakely, Antananarivo',
    destinationAddress: 'Aéroport d\'Ivato',
    distanceKm: 14.2,
    durationMin: 32,
    estimatedFare: 38000,
  },
  {
    id: 'req-002',
    pickupAddress: 'Ankorondrano, Antananarivo',
    destinationAddress: 'Isoraka, Antananarivo',
    distanceKm: 5.1,
    durationMin: 16,
    estimatedFare: 12500,
  },
  {
    id: 'req-003',
    pickupAddress: 'Antsakaviro, Antananarivo',
    destinationAddress: null,
    distanceKm: 3.4,
    durationMin: 12,
    estimatedFare: 9000,
  },
]

// Prénom du passager communiqué après acceptation (informations visibles à valider)
export const mockPassengerNames = {
  'req-001': 'Hery',
  'req-002': 'Lalaina',
  'req-003': 'Miora',
}

// Course déjà acceptée, utilisée par le scénario ?demo=course-active
export const mockActiveRide = {
  id: 'ride-demo',
  status: 'accepted',
  pickupAddress: 'Analakely, Antananarivo',
  destinationAddress: 'Aéroport d\'Ivato',
  distanceKm: 14.2,
  durationMin: 32,
  estimatedFare: 38000,
  passengerFirstName: 'Hery',
  startedAt: ago(5 * MINUTE),
}

export const mockRideHistory = [
  { id: 'ride-1001', pickupAddress: 'Antananarivo Centre', destinationAddress: 'Ambohijatovo', startedAt: ago(25 * MINUTE), status: 'completed', amount: 24000, distanceKm: 8.4, durationMin: 21 },
  { id: 'ride-1000', pickupAddress: '67 Ha', destinationAddress: 'Ankorondrano', startedAt: ago(75 * MINUTE), status: 'completed', amount: 18500, distanceKm: 6.2, durationMin: 18 },
  { id: 'ride-0999', pickupAddress: 'Ambatobe', destinationAddress: 'Analakely', startedAt: ago(26 * HOUR), status: 'cancelled', amount: null, distanceKm: 7.9, durationMin: 24 },
  { id: 'ride-0998', pickupAddress: 'Aéroport d\'Ivato', destinationAddress: 'Analakely', startedAt: ago(28 * HOUR), status: 'completed', amount: 31000, distanceKm: 14.8, durationMin: 35 },
  { id: 'ride-0997', pickupAddress: 'Isoraka', destinationAddress: 'Ankadifotsy', startedAt: ago(2 * DAY), status: 'completed', amount: 9500, distanceKm: 3.1, durationMin: 11 },
  { id: 'ride-0996', pickupAddress: 'Andraharo', destinationAddress: 'Antsakaviro', startedAt: ago(3 * DAY), status: 'completed', amount: 15000, distanceKm: 5.6, durationMin: 17 },
  { id: 'ride-0995', pickupAddress: 'Analamahitsy', destinationAddress: 'Ivandry', startedAt: ago(5 * DAY), status: 'completed', amount: 12000, distanceKm: 4.4, durationMin: 14 },
  { id: 'ride-0994', pickupAddress: 'Behoririka', destinationAddress: 'Ambohimanarina', startedAt: ago(6 * DAY), status: 'cancelled', amount: null, distanceKm: 6.8, durationMin: 20 },
  { id: 'ride-0993', pickupAddress: 'Ankorondrano', destinationAddress: 'Aéroport d\'Ivato', startedAt: ago(9 * DAY), status: 'completed', amount: 36000, distanceKm: 13.5, durationMin: 31 },
  { id: 'ride-0992', pickupAddress: 'Tsaralalana', destinationAddress: '67 Ha', startedAt: ago(13 * DAY), status: 'completed', amount: 8500, distanceKm: 2.9, durationMin: 10 },
  { id: 'ride-0991', pickupAddress: 'Ivandry', destinationAddress: 'Analakely', startedAt: ago(18 * DAY), status: 'completed', amount: 14500, distanceKm: 5.2, durationMin: 16 },
  { id: 'ride-0990', pickupAddress: 'Ambohijatovo', destinationAddress: 'Andraharo', startedAt: ago(24 * DAY), status: 'completed', amount: 17000, distanceKm: 6.1, durationMin: 19 },
  { id: 'ride-0989', pickupAddress: 'Ankadifotsy', destinationAddress: 'Isotry', startedAt: ago(29 * DAY), status: 'completed', amount: 10500, distanceKm: 3.8, durationMin: 13 },
  { id: 'ride-0988', pickupAddress: 'Analakely', destinationAddress: 'Ambatobe', startedAt: ago(35 * DAY), status: 'completed', amount: 20000, distanceKm: 7.5, durationMin: 22 },
]
