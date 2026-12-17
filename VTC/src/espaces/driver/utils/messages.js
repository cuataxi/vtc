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
  invalidMessage: 'Le message ou la pièce jointe n’est pas valide.',
  conversationNotFound: 'Cette conversation est introuvable.',
  messageNotFound: 'Ce message est introuvable.',
  contactNotFound: 'Ce contact est introuvable.',
}

const ERROR_MESSAGES = {
  unavailable: MESSAGES.requestUnavailable,
  account_not_active: MESSAGES.availabilityNotAllowed,
  active_ride_exists: MESSAGES.activeRideExists,
  action_not_allowed: MESSAGES.actionNotAllowed,
  not_found: MESSAGES.rideNotFound,
  validation_error: MESSAGES.invalidMessage,
  conversation_not_found: MESSAGES.conversationNotFound,
  message_not_found: MESSAGES.messageNotFound,
  contact_not_found: MESSAGES.contactNotFound,
}

// Les détails techniques restent dans la console, le chauffeur ne voit qu'un message simple
export function getErrorMessage(error) {
  return ERROR_MESSAGES[error?.code] ?? MESSAGES.temporaryProblem
}
