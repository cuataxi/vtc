import './adminManagement.css'

export default function AdminFilters({ search, onSearchChange, searchPlaceholder, filters = [] }) {
  return (
    <div className="admin-filters">
      <label className="admin-field">
        <span>Rechercher</span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
        />
      </label>

      {filters.map(({ label, value, onChange, options, allLabel }) => (
        <label key={label} className="admin-field">
          <span>{label}</span>
          <select value={value} onChange={(event) => onChange(event.target.value)}>
            <option value="">{allLabel}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  )
}
