import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedSettings } from '../mocks/adminDemoData.js'
import formatAdminDate from '../utils/formatAdminDate.js'
import './settings.css'

export default function PlatformSettingsPage() {
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.settings.v1',
    simulatedSettings,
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

        {items.length === 0 ? (
          <section className="settings-empty" aria-live="polite">
            Aucun exemple de paramètre. Rechargez les exemples pour revoir la mise en page.
          </section>
        ) : (
          <div className="settings-list">
            <table className="settings-table">
              <thead>
                <tr>
                  <th scope="col">Clé</th>
                  <th scope="col">Valeur</th>
                  <th scope="col">Description</th>
                  <th scope="col">Modifié le</th>
                </tr>
              </thead>
              <tbody>
                {items.map((setting) => (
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
        )}
      </div>
    </main>
  )
}
