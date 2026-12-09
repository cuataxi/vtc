export function formatDate(value, { withTime = true } = {}) {
  if (!value) return 'Non disponible'

  // Les colonnes DATE n'ont pas d'heure : on évite le décalage de fuseau
  const options = withTime
    ? { dateStyle: 'medium', timeStyle: 'short' }
    : { dateStyle: 'medium', timeZone: 'UTC' }

  return new Intl.DateTimeFormat('fr-FR', options).format(new Date(value))
}

export function formatFullName({ prenom, nom }) {
  return [prenom, nom].filter(Boolean).join(' ')
}

export function formatYesNo(value) {
  return value ? 'Oui' : 'Non'
}

export function formatNumber(value) {
  return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }).format(value)
}
