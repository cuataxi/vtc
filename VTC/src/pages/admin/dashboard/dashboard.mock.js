import { simulatedClients } from '../clients/clients.mock.js'
import { simulatedDrivers } from '../drivers/drivers.mock.js'

// Données simulées : à remplacer par les indicateurs globaux du backend.
// Les nombres de clients, de chauffeurs et de dossiers viennent des listes simulées.
export const simulatedDashboardSummary = {
  clientsCount: simulatedClients.length,
  driversCount: simulatedDrivers.length,
  pendingDriverFilesCount: simulatedDrivers.filter(
    (driver) => driver.profil.statutVerification === 'EN_ATTENTE',
  ).length,
  ridesByStatus: {
    EN_ATTENTE: 3,
    ACCEPTEE: 2,
    CHAUFFEUR_EN_ROUTE: 1,
    CHAUFFEUR_ARRIVE: 0,
    EN_COURS: 2,
    TERMINEE: 14,
    ANNULEE: 3,
  },
  recentRides: [
    {
      id: 'sim-ride-001',
      reference: 'SIM-RIDE-001',
      statut: 'EN_COURS',
      dateCreation: '2026-12-08T07:40:00Z',
      adresseDepart: 'Analakely',
      adresseDestination: 'Ivato',
    },
    {
      id: 'sim-ride-002',
      reference: 'SIM-RIDE-002',
      statut: 'TERMINEE',
      dateCreation: '2026-12-08T06:15:00Z',
      adresseDepart: 'Ankorondrano',
      adresseDestination: 'Andraharo',
    },
    {
      id: 'sim-ride-003',
      reference: 'SIM-RIDE-003',
      statut: 'ANNULEE',
      dateCreation: '2026-12-07T19:05:00Z',
      adresseDepart: 'Ambohijatovo',
      adresseDestination: 'Itaosy',
    },
    {
      id: 'sim-ride-004',
      reference: 'SIM-RIDE-004',
      statut: 'EN_ATTENTE',
      dateCreation: '2026-12-07T17:30:00Z',
      adresseDepart: 'Isoraka',
      adresseDestination: 'Ambohimanarina',
    },
  ],
  byPeriod: {
    month: {
      label: 'Ce mois-ci',
      clientsCount: simulatedClients.length,
      driversCount: simulatedDrivers.length,
      pendingDriverFilesCount: simulatedDrivers.filter(
        (driver) => driver.profil.statutVerification === 'EN_ATTENTE',
      ).length,
      ridesByStatus: {
        EN_ATTENTE: 3,
        ACCEPTEE: 2,
        CHAUFFEUR_EN_ROUTE: 1,
        CHAUFFEUR_ARRIVE: 0,
        EN_COURS: 2,
        TERMINEE: 14,
        ANNULEE: 3,
      },
    },
    week: {
      label: 'Cette semaine',
      clientsCount: simulatedClients.filter(
        (client) => client.dateCreation >= '2026-12-01T00:00:00Z' || (client.dateDerniereConnexion ?? '') >= '2026-12-01T00:00:00Z',
      ).length,
      driversCount: simulatedDrivers.filter(
        (driver) => driver.dateCreation >= '2026-12-01T00:00:00Z' || (driver.dateDerniereConnexion ?? '') >= '2026-12-01T00:00:00Z',
      ).length,
      pendingDriverFilesCount: simulatedDrivers.filter(
        (driver) => driver.profil.statutVerification === 'EN_ATTENTE',
      ).length,
      ridesByStatus: {
        EN_ATTENTE: 2,
        ACCEPTEE: 1,
        CHAUFFEUR_EN_ROUTE: 1,
        CHAUFFEUR_ARRIVE: 0,
        EN_COURS: 2,
        TERMINEE: 6,
        ANNULEE: 1,
      },
    },
    day: {
      label: 'Dernières 24 h',
      clientsCount: simulatedClients.filter(
        (client) => (client.dateDerniereConnexion ?? '') >= '2026-12-08T00:00:00Z',
      ).length,
      driversCount: simulatedDrivers.filter(
        (driver) => (driver.dateDerniereConnexion ?? '') >= '2026-12-08T00:00:00Z',
      ).length,
      pendingDriverFilesCount: simulatedDrivers.filter(
        (driver) => driver.profil.statutVerification === 'EN_ATTENTE',
      ).length,
      ridesByStatus: {
        EN_ATTENTE: 1,
        ACCEPTEE: 0,
        CHAUFFEUR_EN_ROUTE: 0,
        CHAUFFEUR_ARRIVE: 0,
        EN_COURS: 1,
        TERMINEE: 2,
        ANNULEE: 0,
      },
    },
  },
}
