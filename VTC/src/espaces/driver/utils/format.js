const TIME_ZONE = 'Indian/Antananarivo'

const amountFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'MGA',
  maximumFractionDigits: 0,
})

const distanceFormatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: TIME_ZONE,
})

const weekdayFormatter = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', timeZone: TIME_ZONE })

const fullDayFormatter = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: TIME_ZONE,
})

const timeFormatter = new Intl.DateTimeFormat('fr-FR', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: TIME_ZONE,
})

export function formatAmount(value) {
  return value === null || value === undefined ? '—' : amountFormatter.format(value)
}

export function formatDistance(kilometers) {
  return kilometers === null || kilometers === undefined ? '—' : `${distanceFormatter.format(kilometers)} km`
}

export function formatDuration(minutes) {
  if (minutes === null || minutes === undefined) {
    return '—'
  }
  if (minutes < 60) {
    return `${minutes} min`
  }

  const hours = Math.floor(minutes / 60)
  const rest = String(minutes % 60).padStart(2, '0')
  return `${hours} h ${rest}`
}

export function formatDateTime(isoDate) {
  const date = new Date(isoDate)
  return `${dateFormatter.format(date)} à ${timeFormatter.format(date)}`
}

export function formatWeekday(isoDate) {
  return weekdayFormatter.format(new Date(isoDate)).replace('.', '')
}

export function formatFullDay(isoDate) {
  return fullDayFormatter.format(new Date(isoDate))
}
