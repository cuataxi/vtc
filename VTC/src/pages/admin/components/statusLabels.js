// Statuts définis dans le modèle physique (Conception MERISE, section 6)
export const accountStatusLabels = {
  ACTIF: 'Actif',
  EN_ATTENTE: 'En attente',
  SUSPENDU: 'Suspendu',
  DESACTIVE: 'Désactivé',
}

export const verificationStatusLabels = {
  EN_ATTENTE: 'En attente',
  EN_VERIFICATION: 'En vérification',
  VALIDE: 'Validé',
  REFUSE: 'Refusé',
}

export const vehicleStatusLabels = {
  EN_ATTENTE: 'En attente',
  VALIDE: 'Validé',
  REFUSE: 'Refusé',
  INACTIF: 'Inactif',
}

export const documentStatusLabels = {
  EN_ATTENTE: 'En attente',
  VALIDE: 'Validé',
  REFUSE: 'Refusé',
  EXPIRE: 'Expiré',
}

export const rideStatusLabels = {
  EN_ATTENTE: 'En attente',
  ACCEPTEE: 'Acceptée',
  CHAUFFEUR_EN_ROUTE: 'Chauffeur en route',
  CHAUFFEUR_ARRIVE: 'Chauffeur arrivé',
  EN_COURS: 'En cours',
  TERMINEE: 'Terminée',
  ANNULEE: 'Annulée',
}

const positiveStatuses = ['ACTIF', 'VALIDE', 'TERMINEE']
const negativeStatuses = ['SUSPENDU', 'DESACTIVE', 'REFUSE', 'EXPIRE', 'INACTIF', 'ANNULEE']

export function getStatusTone(status) {
  if (positiveStatuses.includes(status)) return 'positive'
  if (negativeStatuses.includes(status)) return 'negative'
  return 'neutral'
}

export function toFilterOptions(labels) {
  return Object.entries(labels).map(([value, label]) => ({ value, label }))
}
