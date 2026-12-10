// Étapes d'une course dans l'ordre. Valeurs provisoires, à confirmer avec le backend.
export const RIDE_STEPS = [
  { status: 'ACCEPTEE', label: 'Demande acceptée' },
  { status: 'CHAUFFEUR_EN_ROUTE', label: 'En route vers le client' },
  { status: 'CHAUFFEUR_ARRIVE', label: 'Arrivé au point de prise en charge' },
  { status: 'EN_COURS', label: 'Course en cours' },
  { status: 'TERMINEE', label: 'Course terminée' },
]

export const RIDE_ACTION_LABELS = {
  start_route: 'Partir vers le client',
  confirm_arrival: 'Je suis arrivé',
  pickup_passenger: 'Le passager est à bord',
  start_ride: 'Démarrer la course',
  complete_ride: 'Terminer la course',
}

export function getStepIndex(status) {
  return RIDE_STEPS.findIndex((step) => step.status === status)
}

export function getStepLabel(status) {
  return RIDE_STEPS[getStepIndex(status)]?.label ?? status
}
