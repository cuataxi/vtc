// Étapes d'une course dans l'ordre. Valeurs provisoires, à confirmer avec le backend.
export const RIDE_STEPS = [
  { status: 'accepted', label: 'Demande acceptée' },
  { status: 'heading_to_pickup', label: 'En route vers le client' },
  { status: 'arrived', label: 'Arrivé au point de prise en charge' },
  { status: 'passenger_on_board', label: 'Passager à bord' },
  { status: 'in_progress', label: 'Course en cours' },
  { status: 'completed', label: 'Course terminée' },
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
