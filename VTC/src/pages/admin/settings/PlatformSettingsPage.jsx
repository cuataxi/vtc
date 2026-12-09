import { useState } from 'react'
import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import AdminFilterBuilder from '../components/AdminFilterBuilder.jsx'
import AdminSortableHeader from '../components/AdminSortableHeader.jsx'
import { applyAdminFilters } from '../components/adminFilterUtils.js'
import { toAdminSortTimestamp } from '../components/adminSortUtils.js'
import useAdminSorting from '../components/useAdminSorting.js'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedSettings } from '../mocks/adminDemoData.js'
import formatAdminDate from '../utils/formatAdminDate.js'
import '../components/adminListControls.css'
import './settings.css'

function getSettingSortValue(setting, key) {
  if (key === 'key') return setting.key
  if (key === 'value') return setting.value
  if (key === 'description') return setting.description
  if (key === 'modifiedAt') return toAdminSortTimestamp(setting.modifiedAt)
  return null
}

export default function PlatformSettingsPage({ isFloatingPanel = false }) {
  const PageContainer = isFloatingPanel ? 'div' : 'main'
  const [filters, setFilters] = useState([])
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.settings.v1',
    simulatedSettings,
  )
  const filterFields = [
    { key: 'key', label: 'Clé', type: 'text', getValue: (setting) => setting.key },
    { key: 'value', label: 'Valeur', type: 'text', getValue: (setting) => setting.value },
    {
      key: 'description',
      label: 'Description',
      type: 'text',
      getValue: (setting) => setting.description,
    },
  ]
  const filteredSettings = applyAdminFilters(items, filters, filterFields)
  const { sort, sortedRows: sortedSettings, onSort } = useAdminSorting(
    filteredSettings,
    getSettingSortValue,
  )

  return (
    <PageContainer className="admin-empty-page admin-settings">
      <header className="admin-empty-page__header">
        <p className="admin-empty-page__eyebrow">Administration</p>
        <h1>Paramètres de la plateforme</h1>
        <p className="admin-empty-page__description">
          Consultez les paramètres disponibles de la plateforme.
        </p>
      </header>

      <div className="admin-settings-content">
        <AdminDemoDataTools
          count={items.length}
          error={error}
          message={message}
          onClear={clear}
          onRestore={restore}
        />

        {items.length > 0 && (
          <AdminFilterBuilder
            fields={filterFields}
            filters={filters}
            onChange={setFilters}
          />
        )}

        {items.length === 0 ? (
          <section className="settings-empty" aria-live="polite">
            Aucun exemple de paramètre. Rechargez les exemples pour revoir la mise en page.
          </section>
        ) : filteredSettings.length === 0 ? (
          <section className="admin-list-empty" aria-live="polite">
            Aucun paramètre ne correspond à la recherche.
          </section>
        ) : (
          <>
            <p className="admin-list-count" aria-live="polite">
              {filteredSettings.length} paramètre{filteredSettings.length > 1 ? 's' : ''}
            </p>
            <div
              className="settings-list"
              role="region"
              aria-label="Tableau des paramètres"
              tabIndex={0}
            >
              <table className="settings-table">
                <caption className="visually-hidden">Paramètres de démonstration</caption>
                <thead>
                  <tr>
                    <AdminSortableHeader label="Clé" sortKey="key" sort={sort} onSort={onSort} />
                    <AdminSortableHeader label="Valeur" sortKey="value" sort={sort} onSort={onSort} />
                    <AdminSortableHeader
                      label="Description"
                      sortKey="description"
                      sort={sort}
                      onSort={onSort}
                    />
                    <AdminSortableHeader
                      label="Modifié le"
                      sortKey="modifiedAt"
                      sort={sort}
                      onSort={onSort}
                    />
                  </tr>
                </thead>
                <tbody>
                  {sortedSettings.map((setting) => (
                    <tr key={setting.id}>
                      <td className="settings-key">{setting.key}</td>
                      <td className="settings-value">{setting.value}</td>
                      <td className="settings-description">{setting.description}</td>
                      <td className="settings-date">{formatAdminDate(setting.modifiedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </PageContainer>
  )
}
