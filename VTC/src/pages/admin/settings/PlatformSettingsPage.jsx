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
  const [editingId, setEditingId] = useState(null)
  const [draftValue, setDraftValue] = useState('')
  const [validationMessage, setValidationMessage] = useState('')
  const { items, error, message, clear, restore, update } = useAdminDemoData(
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

  function startEditing(setting) {
    setEditingId(setting.id)
    setDraftValue(setting.value)
    setValidationMessage('')
  }

  function cancelEditing() {
    setEditingId(null)
    setDraftValue('')
    setValidationMessage('')
  }

  function saveSetting(event, setting) {
    event.preventDefault()
    const enteredValue = draftValue.trim()

    if (!enteredValue) {
      setValidationMessage('Saisissez une valeur.')
      return
    }

    if (setting.key === 'devise' && !/^[a-z]{3}$/i.test(enteredValue)) {
      setValidationMessage('Saisissez un code devise de trois lettres.')
      return
    }

    if (
      setting.key === 'email_assistance' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enteredValue)
    ) {
      setValidationMessage('Saisissez une adresse e-mail valide.')
      return
    }

    const value = setting.key === 'devise' ? enteredValue.toUpperCase() : enteredValue
    const nextItems = items.map((item) => (
      item.id === setting.id
        ? { ...item, value, modifiedAt: new Date().toISOString() }
        : item
    ))

    if (update(nextItems, 'Modification de démonstration enregistrée sur cet appareil.')) {
      cancelEditing()
    }
  }

  return (
    <PageContainer className="admin-empty-page admin-settings">
      <header className="admin-empty-page__header">
        <p className="admin-empty-page__eyebrow">Administration</p>
        <h1>Paramètres de la plateforme</h1>
        <p className="admin-empty-page__description">
          Consultez ou modifiez les paramètres de démonstration disponibles sur cet appareil.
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
        <p className="settings-demo-warning" role="note">
          Ces modifications sont locales à ce navigateur. Elles ne changent pas les paramètres
          réels de la plateforme.
        </p>
        {validationMessage && (
          <p className="settings-validation-message" role="alert">{validationMessage}</p>
        )}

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
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedSettings.map((setting) => (
                    <tr key={setting.id}>
                      <td className="settings-key" data-label="Clé">{setting.key}</td>
                      <td className="settings-value" data-label="Valeur">
                        {editingId === setting.id ? (
                          <form
                            className="settings-edit-form"
                            onSubmit={(event) => saveSetting(event, setting)}
                          >
                            <label className="visually-hidden" htmlFor={`setting-${setting.id}`}>
                              Nouvelle valeur pour {setting.key}
                            </label>
                            <input
                              id={`setting-${setting.id}`}
                              type={setting.key === 'email_assistance' ? 'email' : 'text'}
                              value={draftValue}
                              onChange={(event) => setDraftValue(event.target.value)}
                              required
                              maxLength={setting.key === 'devise' ? 3 : undefined}
                              autoFocus
                            />
                            <div className="settings-edit-form__actions">
                              <button type="submit" className="admin-button">Enregistrer</button>
                              <button
                                type="button"
                                className="admin-button admin-button--secondary"
                                onClick={cancelEditing}
                              >
                                Annuler
                              </button>
                            </div>
                          </form>
                        ) : setting.value}
                      </td>
                      <td className="settings-description" data-label="Description">{setting.description}</td>
                      <td className="settings-date" data-label="Modifié le">{formatAdminDate(setting.modifiedAt)}</td>
                      <td className="settings-action">
                        {editingId !== setting.id && (
                          <button
                            type="button"
                            className="admin-button admin-button--secondary"
                            onClick={() => startEditing(setting)}
                          >
                            Modifier
                          </button>
                        )}
                      </td>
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
