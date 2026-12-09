// Données de démonstration : elles n'existent pas dans la base de données.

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

export const mockTodaySummary = {
  todayRideCount: 2,
  todayEarnings: 42500,
}

export const mockRecentRides = [
  {
    id: 'ride-1001',
    pickupAddress: 'Antananarivo Centre',
    destinationAddress: 'Ambohijatovo',
    startedAt: '2026-12-08T14:30:00+03:00',
    status: 'completed',
    amount: 24000,
  },
  {
    id: 'ride-1000',
    pickupAddress: '67 Ha',
    destinationAddress: 'Ankorondrano',
    startedAt: '2026-12-08T11:05:00+03:00',
    status: 'completed',
    amount: 18500,
  },
  {
    id: 'ride-0999',
    pickupAddress: 'Ambatobe',
    destinationAddress: 'Analakely',
    startedAt: '2026-12-08T09:40:00+03:00',
    status: 'cancelled',
    amount: null,
  },
]
