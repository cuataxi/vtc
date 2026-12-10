import { useState } from 'react'
import AdminDemoDataTools from '../components/AdminDemoDataTools.jsx'
import AdminFilterBuilder from '../components/AdminFilterBuilder.jsx'
import AdminSortableHeader from '../components/AdminSortableHeader.jsx'
import { applyAdminFilters } from '../components/adminFilterUtils.js'
import useAdminSorting from '../components/useAdminSorting.js'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedAdminData } from '../mocks/adminDemoData.js'
import '../components/adminListControls.css'
import './accounts.css'

function getAccountSortValue(account, key) {
  if (key === 'compte') return `${account.name ?? ''} ${account.email ?? ''}`
  if (key === 'role') return account.role
  if (key === 'status') return account.status
  return null
}

export default function AdminAccountsPage() {
  const [accountFilters, setAccountFilters] = useState([])
  const [permissionFilters, setPermissionFilters] = useState([])
  const { items, error, message, clear, restore } = useAdminDemoData(
    'vtc.admin.demo.accounts.v1',
    simulatedAdminData,
  )
  const accounts = items.filter(({ kind }) => kind === 'account')
  const permissions = items.filter(({ kind }) => kind === 'permission')
  const roles = [...new Set(accounts.map(({ role }) => role).filter(Boolean))]
  const statuses = [...new Set(accounts.map(({ status }) => status).filter(Boolean))]
  const accountFilterFields = [
    { key: 'name', label: 'Nom', type: 'text', getValue: (account) => account.name },
    { key: 'email', label: 'E-mail', type: 'text', getValue: (account) => account.email },
    {
      key: 'role',
      label: 'Rôle',
      type: 'select',
      options: roles.map((role) => ({ value: role, label: role })),
      getValue: (account) => account.role,
    },
    {
      key: 'status',
      label: 'Statut',
      type: 'select',
      options: statuses.map((status) => ({ value: status, label: status })),
      getValue: (account) => account.status,
    },
  ]
  const permissionFilterFields = [
    { key: 'name', label: 'Nom', type: 'text', getValue: (permission) => permission.name },
    { key: 'code', label: 'Code', type: 'text', getValue: (permission) => permission.code },
  ]
  const filteredAccounts = applyAdminFilters(accounts, accountFilters, accountFilterFields)
  const { sort: accountSort, sortedRows: sortedAccounts, onSort: onAccountSort } = useAdminSorting(
    filteredAccounts,
    getAccountSortValue,
  )
  const filteredPermissions = applyAdminFilters(
    permissions,
    permissionFilters,
    permissionFilterFields,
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
      <p className="accounts-readonly-note" role="note">
        Cette page est en consultation. Elle ne modifie ni les rôles ni les permissions des comptes.
      </p>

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
                  <AdminFilterBuilder
                    fields={accountFilterFields}
                    filters={accountFilters}
                    onChange={setAccountFilters}
                  />
                  {filteredAccounts.length === 0 ? (
                    <p className="admin-list-empty" role="status">
                      Aucun compte ne correspond aux filtres.
                    </p>
                  ) : (
                    <>
                      <p className="admin-list-count" aria-live="polite">
                        {filteredAccounts.length} compte{filteredAccounts.length > 1 ? 's' : ''}
                      </p>
                      <div
                        className="accounts-card__table-scroll"
                        role="region"
                        aria-label="Tableau des comptes administrateurs"
                        tabIndex={0}
                      >
                        <table className="accounts-table">
                          <caption className="visually-hidden">Comptes administrateurs simulés</caption>
                          <thead>
                            <tr>
                              <AdminSortableHeader
                                label="Compte"
                                sortKey="compte"
                                sort={accountSort}
                                onSort={onAccountSort}
                              />
                              <AdminSortableHeader
                                label="Rôle"
                                sortKey="role"
                                sort={accountSort}
                                onSort={onAccountSort}
                              />
                              <AdminSortableHeader
                                label="Statut"
                                sortKey="status"
                                sort={accountSort}
                                onSort={onAccountSort}
                              />
                            </tr>
                          </thead>
                          <tbody>
                            {sortedAccounts.map((account) => (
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
                  <AdminFilterBuilder
                    fields={permissionFilterFields}
                    filters={permissionFilters}
                    onChange={setPermissionFilters}
                  />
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
