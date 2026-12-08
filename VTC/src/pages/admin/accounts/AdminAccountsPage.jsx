import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedAdminData } from '../mocks/adminDemoData.js'
import './accounts.css'

export default function AdminAccountsPage() {
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.accounts.v1',
    simulatedAdminData,
  )
  const accounts = items.filter(({ kind }) => kind === 'account')
  const permissions = items.filter(({ kind }) => kind === 'permission')

  return (
    <main className="admin-empty-page admin-accounts">
      <header className="admin-empty-page__header">
        <p className="admin-empty-page__eyebrow">Administration</p>
        <h1>Comptes administrateurs et permissions</h1>
        <p className="admin-empty-page__description">
          Consultez les comptes administrateurs, les rôles et les permissions disponibles.
        </p>
      </header>

      <div className="accounts-content">
        <AdminDemoDataTools
          count={items.length}
          error={error}
          message={message}
          onClear={clear}
          onRestore={restore}
        />

        {items.length === 0 ? (
          <section className="accounts-card accounts-empty" aria-live="polite">
            Aucun exemple de compte ou de permission. Rechargez les exemples pour revoir la mise
            en page.
          </section>
        ) : (
          <>
            <section className="accounts-card">
              <h2>Comptes administrateurs</h2>
              {accounts.length === 0 ? (
                <p className="accounts-empty">Aucun exemple de compte.</p>
              ) : (
                <div className="accounts-card__table-scroll">
                  <table className="accounts-table">
                    <thead>
                      <tr>
                        <th scope="col">Compte</th>
                        <th scope="col">Rôle</th>
                        <th scope="col">Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accounts.map((account) => (
                        <tr key={account.id}>
                          <td>
                            <span className="account-name">{account.name}</span>
                            <br />
                            <span className="account-email">{account.email}</span>
                          </td>
                          <td><span className="account-role">{account.role}</span></td>
                          <td><span className="account-status">{account.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="accounts-card">
              <h2>Permissions disponibles</h2>
              {permissions.length === 0 ? (
                <p className="accounts-empty">Aucun exemple de permission.</p>
              ) : (
                <div className="permissions-list">
                  {permissions.map((permission) => (
                    <article className="permission-item" key={permission.id}>
                      <span className="permission-name">{permission.name}</span>
                      <span className="permission-code">{permission.code}</span>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  )
}
