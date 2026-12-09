import { useState } from 'react'
import { navigateTo } from '../../../routes.jsx'
import AdminBackButton from '../components/AdminBackButton.jsx'
import AdminDetailList from '../components/AdminDetailList.jsx'
import AdminFilterBuilder from '../components/AdminFilterBuilder.jsx'
import AdminPageHeader from '../components/AdminPageHeader.jsx'
import AdminSortableHeader from '../components/AdminSortableHeader.jsx'
import AdminStateMessage from '../components/AdminStateMessage.jsx'
import AdminStatusBadge from '../components/AdminStatusBadge.jsx'
import { applyAdminFilters } from '../components/adminFilterUtils.js'
import { formatDate, formatFullName, formatYesNo } from '../components/adminFormat.js'
import { toAdminSortTimestamp } from '../components/adminSortUtils.js'
import useAdminSorting from '../components/useAdminSorting.js'
import { accountStatusLabels, toFilterOptions } from '../components/statusLabels.js'
import { simulatedClients } from './clients.mock.js'

function getClientSortValue(client, key) {
  if (key === 'client') return formatFullName(client)
  if (key === 'telephone') return client.telephone
  if (key === 'statutCompte') {
    return accountStatusLabels[client.statutCompte] ?? client.statutCompte
  }
  if (key === 'dateCreation') return toAdminSortTimestamp(client.dateCreation)
  return null
}

export function ClientsPage({
  clients = simulatedClients,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const [filters, setFilters] = useState([])
  const filterFields = [
    { key: 'nom', label: 'Nom', type: 'text', getValue: (client) => client.nom },
    { key: 'prenom', label: 'Prénom', type: 'text', getValue: (client) => client.prenom },
    { key: 'email', label: 'E-mail', type: 'text', getValue: (client) => client.email },
    {
      key: 'telephone',
      label: 'Téléphone',
      type: 'text',
      getValue: (client) => client.telephone,
    },
    {
      key: 'statutCompte',
      label: 'Statut du compte',
      type: 'select',
      options: toFilterOptions(accountStatusLabels),
      getValue: (client) => client.statutCompte,
    },
  ]
  const filteredClients = applyAdminFilters(clients, filters, filterFields)
  const { sort, sortedRows: sortedClients, onSort } = useAdminSorting(
    filteredClients,
    getClientSortValue,
  )

  return (
    <main className="admin-management">
      <AdminPageHeader
        title="Gestion des clients"
        description="Consultez les clients de la plateforme et les informations de leur compte."
        isSimulated={isSimulated}
      />

      <section className="admin-panel" aria-label="Liste des clients">
        <AdminFilterBuilder
          fields={filterFields}
          filters={filters}
          onChange={setFilters}
        />

        {loading ? (
          <AdminStateMessage variant="loading">Chargement des clients…</AdminStateMessage>
        ) : error ? (
          <AdminStateMessage variant="error">
            Une erreur est survenue. Veuillez réessayer.
          </AdminStateMessage>
        ) : filteredClients.length === 0 ? (
          <AdminStateMessage>
            {clients.length === 0
              ? 'Aucun client à afficher.'
              : 'Aucun client ne correspond aux filtres.'}
          </AdminStateMessage>
        ) : (
          <>
            <p className="admin-result-count" aria-live="polite">
              {filteredClients.length} client{filteredClients.length > 1 ? 's' : ''}
            </p>
            <div
              className="admin-table-scroll"
              role="region"
              aria-label="Tableau des clients"
              tabIndex={0}
            >
              <table className="admin-table">
                <thead>
                  <tr>
                    <AdminSortableHeader label="Client" sortKey="client" sort={sort} onSort={onSort} />
                    <AdminSortableHeader label="Téléphone" sortKey="telephone" sort={sort} onSort={onSort} />
                    <AdminSortableHeader
                      label="Statut du compte"
                      sortKey="statutCompte"
                      sort={sort}
                      onSort={onSort}
                    />
                    <AdminSortableHeader
                      label="Inscription"
                      sortKey="dateCreation"
                      sort={sort}
                      onSort={onSort}
                    />
                    <th scope="col">
                      <span className="visually-hidden">Fiche</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedClients.map((client) => (
                    <tr key={client.id}>
                      <td>
                        <span className="admin-table__main">{formatFullName(client)}</span>
                        <span className="admin-table__sub">{client.email ?? 'E-mail non renseigné'}</span>
                      </td>
                      <td>{client.telephone}</td>
                      <td>
                        <AdminStatusBadge status={client.statutCompte} labels={accountStatusLabels} />
                      </td>
                      <td>{formatDate(client.dateCreation)}</td>
                      <td>
                        <button
                          type="button"
                          className="admin-button"
                          onClick={() => navigateTo(`/admin/clients/${client.id}`)}
                        >
                          Voir la fiche
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export function ClientDetailsPage({
  id,
  clients = simulatedClients,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const client = clients.find((item) => String(item.id) === String(id))

  return (
    <main className="admin-management">
      <AdminBackButton href="/admin/clients">Retour aux clients</AdminBackButton>

      {loading ? (
        <AdminStateMessage variant="loading">Chargement de la fiche…</AdminStateMessage>
      ) : error ? (
        <AdminStateMessage variant="error">
          Une erreur est survenue. Veuillez réessayer.
        </AdminStateMessage>
      ) : !client ? (
        <AdminStateMessage>Client introuvable.</AdminStateMessage>
      ) : (
        <>
          <AdminPageHeader
            eyebrow="Fiche client"
            title={formatFullName(client)}
            description="Informations du compte client."
            isSimulated={isSimulated}
          />

          <section className="admin-panel" aria-label="Informations du client">
            <div className="admin-detail-heading">
              <h2>Compte</h2>
              <AdminStatusBadge status={client.statutCompte} labels={accountStatusLabels} />
            </div>

            <AdminDetailList
              items={[
                { label: 'Nom', value: client.nom },
                { label: 'Prénom', value: client.prenom },
                { label: 'Adresse e-mail', value: client.email },
                { label: 'Téléphone', value: client.telephone },
                { label: 'Téléphone vérifié', value: formatYesNo(client.telephoneVerifie) },
                { label: 'E-mail vérifié', value: formatYesNo(client.emailVerifie) },
                { label: 'Date d’inscription', value: formatDate(client.dateCreation) },
                { label: 'Dernière connexion', value: formatDate(client.dateDerniereConnexion) },
              ]}
            />
          </section>
        </>
      )}
    </main>
  )
}
