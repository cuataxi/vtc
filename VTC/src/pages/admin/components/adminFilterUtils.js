export function getFilterOperators(field) {
  if (field.type === 'date') {
    return [
      { value: 'from', label: 'À partir du' },
      { value: 'through', label: "Jusqu'au" },
    ]
  }

  if (field.type === 'select') {
    return [{ value: 'equals', label: 'Est' }]
  }

  return [{ value: 'contains', label: 'Contient' }]
}

export function getFilterValueLabel(field, value) {
  if (field.type === 'select') {
    return field.options.find((option) => option.value === value)?.label ?? value
  }

  return value
}

export function applyAdminFilters(items, filters, fields) {
  const fieldByKey = new Map(fields.map((field) => [field.key, field]))

  return items.filter((item) =>
    filters.every((filter) => {
      const field = fieldByKey.get(filter.field)
      if (!field) return true

      const rawValue = field.getValue(item)
      if (rawValue === null || rawValue === undefined) return false

      if (filter.operator === 'contains') {
        return String(rawValue)
          .toLocaleLowerCase('fr-FR')
          .includes(filter.value.toLocaleLowerCase('fr-FR'))
      }

      if (filter.operator === 'equals') {
        return String(rawValue) === filter.value
      }

      const timestamp = new Date(rawValue).getTime()
      const filterDate = new Date(`${filter.value}T00:00:00`)
      const filterTimestamp = filterDate.getTime()
      if (!Number.isFinite(timestamp) || !Number.isFinite(filterTimestamp)) return false

      if (filter.operator === 'from') {
        return timestamp >= filterTimestamp
      }

      const nextDay = new Date(filterDate)
      nextDay.setDate(nextDay.getDate() + 1)
      return timestamp < nextDay.getTime()
    }),
  )
}
