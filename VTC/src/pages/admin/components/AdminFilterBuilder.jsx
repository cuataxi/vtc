import { useRef, useState } from 'react'
import { getFilterOperators, getFilterValueLabel } from './adminFilterUtils.js'
import './adminFilterBuilder.css'

export default function AdminFilterBuilder({ fields, filters, onChange }) {
  const [fieldKey, setFieldKey] = useState(fields[0]?.key ?? '')
  const [operator, setOperator] = useState('')
  const [value, setValue] = useState('')
  const nextId = useRef(0)
  const selectedField = fields.find((field) => field.key === fieldKey) ?? fields[0]
  const operators = selectedField ? getFilterOperators(selectedField) : []
  const selectedOperator = operators.find((item) => item.value === operator) ?? operators[0]

  function addFilter(event) {
    event.preventDefault()
    if (!selectedField || !selectedOperator || !value.trim()) return

    onChange([
      ...filters,
      {
        id: nextId.current++,
        field: selectedField.key,
        operator: selectedOperator.value,
        value: value.trim(),
      },
    ])
    setValue('')
  }

  function changeField(nextFieldKey) {
    setFieldKey(nextFieldKey)
    setOperator('')
    setValue('')
  }

  return (
    <section className="admin-filter-builder" aria-label="Filtres de la liste">
      <h2 className="admin-filter-builder__title">Filtrer les données</h2>
      <form className="admin-filter-builder__form" onSubmit={addFilter}>
        <label className="admin-filter-builder__control">
          <span className="visually-hidden">Champ à filtrer</span>
          <select
            value={selectedField?.key ?? ''}
            onChange={(event) => changeField(event.target.value)}
            aria-label="Champ à filtrer"
          >
            {fields.map((field) => (
              <option key={field.key} value={field.key}>{field.label}</option>
            ))}
          </select>
        </label>

        <label className="admin-filter-builder__control admin-filter-builder__operator">
          <span className="visually-hidden">Opérateur de filtre</span>
          <select
            value={selectedOperator?.value ?? ''}
            onChange={(event) => setOperator(event.target.value)}
            aria-label="Opérateur de filtre"
          >
            {operators.map((item) => (
              <option key={item.value} value={item.value}>{item.label}</option>
            ))}
          </select>
        </label>

        <label className="admin-filter-builder__control admin-filter-builder__value">
          <span className="visually-hidden">Valeur du filtre</span>
          {selectedField?.type === 'select' ? (
            <select
              value={value}
              onChange={(event) => setValue(event.target.value)}
              aria-label="Valeur du filtre"
            >
              <option value="">Choisir une valeur</option>
              {selectedField.options.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          ) : (
            <input
              type={selectedField?.type === 'date' ? 'date' : 'search'}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder={selectedField?.type === 'date' ? undefined : 'Saisir une valeur'}
              aria-label="Valeur du filtre"
            />
          )}
        </label>

        <button
          className="admin-filter-builder__add"
          type="submit"
          disabled={!selectedField || !selectedOperator || !value.trim()}
        >
          Ajouter un filtre
        </button>
      </form>

      {filters.length > 0 && (
        <div className="admin-filter-builder__active">
          <div className="admin-filter-builder__active-heading">
            <h3>Filtres actifs</h3>
            <button type="button" onClick={() => onChange([])}>
              Tout effacer
            </button>
          </div>
          <ul className="admin-filter-builder__chips">
            {filters.map((filter, index) => {
              const field = fields.find((item) => item.key === filter.field)
              if (!field) return null

              const filterOperator = getFilterOperators(field)
                .find((item) => item.value === filter.operator)

              return (
                <li className="admin-filter-builder__chip-item" key={filter.id}>
                  {index > 0 && (
                    <span className="admin-filter-builder__and" aria-hidden="true">&amp;</span>
                  )}
                  <span className="admin-filter-builder__chip">
                    <span>{field.label}</span>
                    <strong>{filterOperator?.label}</strong>
                    <span>{getFilterValueLabel(field, filter.value)}</span>
                    <button
                      type="button"
                      aria-label={`Supprimer le filtre ${field.label} ${filterOperator?.label ?? ''} ${getFilterValueLabel(field, filter.value)}`}
                      onClick={() => onChange(filters.filter((item) => item.id !== filter.id))}
                    >
                      <span aria-hidden="true">×</span>
                    </button>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}
