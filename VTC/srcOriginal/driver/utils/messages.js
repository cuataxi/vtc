export const MESSAGES = {
  requestAccepted: 'Votre demande a bien été acceptée.',
  requestRefused: 'Vous avez refusé cette demande.',
  requestUnavailable: 'Cette demande n\'est plus disponible.',
  waitingForRequest: 'En attente d\'une nouvelle demande.',
  noRequest: 'Aucune nouvelle demande pour le moment.',
  nowOnline: 'Vous êtes maintenant disponible.',
  nowOffline: 'Vous êtes maintenant hors ligne.',
  availabilityNotAllowed: 'Votre compte ne vous permet pas de passer en ligne pour le moment.',
  noRide: 'Aucune course pour le moment.',
  temporaryProblem: 'Une erreur est survenue. Veuillez réessayer.',
}

// Les détails techniques restent dans la console, le chauffeur ne voit qu'un message simple
export function getErrorMessage(error) {
  if (error?.code === 'unavailable') {
    return MESSAGES.requestUnavailable
  }

  if (error?.code === 'forbidden') {
    return MESSAGES.availabilityNotAllowed
  }

  return MESSAGES.temporaryProblem
}
