import { useState } from 'react'
import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedSettings } from '../mocks/adminDemoData.js'
import formatAdminDate from '../utils/formatAdminDate.js'
import '../components/adminListControls.css'
import './settings.css'

export default function PlatformSettingsPage() {
  const [search, setSearch] = useState('')
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.settings.v1',
    simulatedSettings,
  )
  const normalizedSearch = search.trim().toLocaleLowerCase('fr-FR')
  const filteredSettings = items.filter((setting) =>
    [setting.key, setting.value, setting.description]
      .filter(Boolean)
      .some((value) => String(value).toLocaleLowerCase('fr-FR').includes(normalizedSearch)),
  )

  return (
    <main className="admin-empty-page admin-settings">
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
          <div className="admin-list-controls">
            <label className="admin-list-control">
              <span>Rechercher un paramètre</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Clé, valeur ou description"
              />
            </label>
            <button
              type="button"
              className="admin-list-control__reset"
              onClick={() => setSearch('')}
              disabled={!search}
            >
              Effacer la recherche
            </button>
          </div>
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
            <div className="settings-list">
              <table className="settings-table">
                <caption className="visually-hidden">Paramètres de démonstration</caption>
                <thead>
                  <tr>
                    <th scope="col">Clé</th>
                    <th scope="col">Valeur</th>
                    <th scope="col">Description</th>
                    <th scope="col">Modifié le</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSettings.map((setting) => (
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
    </main>
  )
}
