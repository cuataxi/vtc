import { useState } from 'react'
import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedAdminData } from '../mocks/adminDemoData.js'
import '../components/adminListControls.css'
import './accounts.css'

export default function AdminAccountsPage() {
  const [accountSearch, setAccountSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [permissionSearch, setPermissionSearch] = useState('')
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.accounts.v1',
    simulatedAdminData,
  )
  const accounts = items.filter(({ kind }) => kind === 'account')
  const permissions = items.filter(({ kind }) => kind === 'permission')
  const normalizedAccountSearch = accountSearch.trim().toLocaleLowerCase('fr-FR')
  const normalizedPermissionSearch = permissionSearch.trim().toLocaleLowerCase('fr-FR')
  const roles = [...new Set(accounts.map(({ role }) => role).filter(Boolean))]
  const statuses = [...new Set(accounts.map(({ status }) => status).filter(Boolean))]
  const filteredAccounts = accounts.filter((account) => {
    const matchesSearch = [account.name, account.email]
      .filter(Boolean)
      .some((value) => String(value).toLocaleLowerCase('fr-FR').includes(normalizedAccountSearch))
    return matchesSearch &&
      (!roleFilter || account.role === roleFilter) &&
      (!statusFilter || account.status === statusFilter)
  })
  const filteredPermissions = permissions.filter((permission) =>
    [permission.name, permission.code]
      .filter(Boolean)
      .some((value) => String(value).toLocaleLowerCase('fr-FR').includes(normalizedPermissionSearch)),
  )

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
                <>
                  <div className="admin-list-controls">
                    <label className="admin-list-control">
                      <span>Rechercher un compte</span>
                      <input
                        type="search"
                        value={accountSearch}
                        onChange={(event) => setAccountSearch(event.target.value)}
                        placeholder="Nom ou adresse e-mail"
                      />
                    </label>
                    <label className="admin-list-control">
                      <span>Rôle</span>
                      <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}>
                        <option value="">Tous les rôles</option>
                        {roles.map((role) => <option key={role} value={role}>{role}</option>)}
                      </select>
                    </label>
                    <label className="admin-list-control">
                      <span>Statut</span>
                      <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                        <option value="">Tous les statuts</option>
                        {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                      </select>
                    </label>
                    <button
                      type="button"
                      className="admin-list-control__reset"
                      onClick={() => {
                        setAccountSearch('')
                        setRoleFilter('')
                        setStatusFilter('')
                      }}
                      disabled={!accountSearch && !roleFilter && !statusFilter}
                    >
                      Réinitialiser
                    </button>
                  </div>
                  {filteredAccounts.length === 0 ? (
                    <p className="admin-list-empty" role="status">
                      Aucun compte ne correspond aux filtres.
                    </p>
                  ) : (
                    <>
                      <p className="admin-list-count" aria-live="polite">
                        {filteredAccounts.length} compte{filteredAccounts.length > 1 ? 's' : ''}
                      </p>
                      <div className="accounts-card__table-scroll">
                        <table className="accounts-table">
                          <caption className="visually-hidden">Comptes administrateurs simulés</caption>
                          <thead>
                            <tr>
                              <th scope="col">Compte</th>
                              <th scope="col">Rôle</th>
                              <th scope="col">Statut</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredAccounts.map((account) => (
                              <tr key={account.id}>
                                <td>
                                  <span className="account-name">{account.name || 'Non disponible'}</span>
                                  {account.email && (
                                    <>
                                      <br />
                                      <span className="account-email">{account.email}</span>
                                    </>
                                  )}
                                </td>
                                <td><span className="account-role">{account.role || 'Non disponible'}</span></td>
                                <td><span className="account-status">{account.status || 'Non disponible'}</span></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                </>
              )}
            </section>

            <section className="accounts-card">
              <h2>Permissions disponibles</h2>
              {permissions.length === 0 ? (
                <p className="accounts-empty">Aucun exemple de permission.</p>
              ) : (
                <>
                  <div className="admin-list-controls">
                    <label className="admin-list-control">
                      <span>Rechercher une permission</span>
                      <input
                        type="search"
                        value={permissionSearch}
                        onChange={(event) => setPermissionSearch(event.target.value)}
                        placeholder="Nom ou code"
                      />
                    </label>
                    <button
                      type="button"
                      className="admin-list-control__reset"
                      onClick={() => setPermissionSearch('')}
                      disabled={!permissionSearch}
                    >
                      Effacer la recherche
                    </button>
                  </div>
                  {filteredPermissions.length === 0 ? (
                    <p className="admin-list-empty" role="status">
                      Aucune permission ne correspond à la recherche.
                    </p>
                  ) : (
                    <>
                      <p className="admin-list-count" aria-live="polite">
                        {filteredPermissions.length} permission{filteredPermissions.length > 1 ? 's' : ''}
                      </p>
                      <div className="permissions-list">
                        {filteredPermissions.map((permission) => (
                          <article className="permission-item" key={permission.id}>
                            <span className="permission-name">{permission.name || 'Non disponible'}</span>
                            <span className="permission-code">{permission.code || 'Code non disponible'}</span>
                          </article>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  )
}
