export function toAdminSortNumber(value) {
  if (value === null || value === undefined || value === '') return null

  const number = Number(value)
  return Number.isFinite(number) ? number : null
}

export function toAdminSortTimestamp(value) {
  if (!value) return null

  const timestamp = Date.parse(value)
  return Number.isFinite(timestamp) ? timestamp : null
}

export function getNextAdminSort(current, key) {
  return {
    key,
    direction: current.key === key && current.direction === 'ascending'
      ? 'descending'
      : 'ascending',
  }
}

export function sortAdminRows(rows, sort, getSortValue) {
  if (!sort.key) return rows

  const direction = sort.direction === 'ascending' ? 1 : -1
  const collator = new Intl.Collator('fr', { numeric: true, sensitivity: 'base' })

  return [...rows].sort((left, right) => {
    const leftValue = getSortValue(left, sort.key)
    const rightValue = getSortValue(right, sort.key)
    const leftMissing = leftValue === null
      || leftValue === undefined
      || leftValue === ''
      || (typeof leftValue === 'number' && !Number.isFinite(leftValue))
    const rightMissing = rightValue === null
      || rightValue === undefined
      || rightValue === ''
      || (typeof rightValue === 'number' && !Number.isFinite(rightValue))

    if (leftMissing) return rightMissing ? 0 : 1
    if (rightMissing) return -1

    const comparison = typeof leftValue === 'number' && typeof rightValue === 'number'
      ? leftValue - rightValue
      : collator.compare(String(leftValue), String(rightValue))

    return comparison * direction
  })
}
