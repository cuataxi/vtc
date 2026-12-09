import './adminSortableHeader.css'

export default function AdminSortableHeader({ label, sortKey, sort, onSort }) {
  const active = sort.key === sortKey

  return (
    <th scope="col" aria-sort={active ? sort.direction : 'none'}>
      <button
        type="button"
        className="admin-sort-button"
        onClick={() => onSort(sortKey)}
      >
        {label}
        <span className="admin-sort-button__indicator" aria-hidden="true">
          {active ? (sort.direction === 'ascending' ? '↑' : '↓') : '↕'}
        </span>
      </button>
    </th>
  )
}
