export const MESSAGES = {
  requestAccepted: 'Votre demande a bien été acceptée.',
  requestRefused: 'Vous avez refusé cette demande.',
  requestUnavailable: 'Cette demande n\'est plus disponible.',
  waitingForRequest: 'En attente d\'une nouvelle demande.',
  noRequest: 'Aucune nouvelle demande pour le moment.',
  nowOnline: 'Vous êtes maintenant disponible.',
  nowOffline: 'Vous êtes maintenant hors ligne.',
  availabilityNotAllowed: 'Votre compte ne vous permet pas de passer en ligne pour le moment.',
  activeRideExists: 'Terminez votre course en cours avant d\'en accepter une autre.',
  noActiveRide: 'Aucune course en cours pour le moment.',
  rideCompleted: 'Course terminée. Elle apparaît maintenant dans votre historique.',
  actionNotAllowed: 'Cette action n\'est plus disponible.',
  rideNotFound: 'Cette course est introuvable.',
  noRide: 'Aucune course pour le moment.',
  noResult: 'Aucun résultat à afficher.',
  noRideInPeriod: 'Aucune course sur cette période.',
  temporaryProblem: 'Une erreur est survenue. Veuillez réessayer.',
}

const ERROR_MESSAGES = {
  unavailable: MESSAGES.requestUnavailable,
  account_not_active: MESSAGES.availabilityNotAllowed,
  active_ride_exists: MESSAGES.activeRideExists,
  action_not_allowed: MESSAGES.actionNotAllowed,
  not_found: MESSAGES.rideNotFound,
}

// Les détails techniques restent dans la console, le chauffeur ne voit qu'un message simple
export function getErrorMessage(error) {
  return ERROR_MESSAGES[error?.code] ?? MESSAGES.temporaryProblem
}
