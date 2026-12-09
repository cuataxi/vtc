export default function formatAdminDate(value) {
  if (value === null || value === undefined || value === '') {
    return 'Non disponible'
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Non disponible'

  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}
