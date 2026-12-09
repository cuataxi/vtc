import { useMemo, useState } from 'react'
import { getNextAdminSort, sortAdminRows } from './adminSortUtils.js'

export default function useAdminSorting(rows, getSortValue, initialSort = { key: null, direction: 'ascending' }) {
  const [sort, setSort] = useState(initialSort)
  const sortedRows = useMemo(
    () => sortAdminRows(rows, sort, getSortValue),
    [rows, sort, getSortValue],
  )

  function onSort(key) {
    setSort((current) => getNextAdminSort(current, key))
  }

  return { sort, sortedRows, onSort }
}
