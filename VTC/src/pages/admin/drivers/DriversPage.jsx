import { useState } from 'react'
import { navigateTo } from '../../../routes.jsx'
import AdminBackButton from '../components/AdminBackButton.jsx'
import AdminDetailList from '../components/AdminDetailList.jsx'
import AdminFilters from '../components/AdminFilters.jsx'
import AdminPageHeader from '../components/AdminPageHeader.jsx'
import AdminStateMessage from '../components/AdminStateMessage.jsx'
import AdminStatusBadge from '../components/AdminStatusBadge.jsx'
import {
  formatDate,
  formatFullName,
  formatNumber,
  formatYesNo,
} from '../components/adminFormat.js'
import {
  accountStatusLabels,
  documentStatusLabels,
  toFilterOptions,
  vehicleStatusLabels,
  verificationStatusLabels,
} from '../components/statusLabels.js'
import { simulatedDrivers } from './drivers.mock.js'

export function DriversPage({
  drivers = simulatedDrivers,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const [search, setSearch] = useState('')
  const [accountFilter, setAccountFilter] = useState('')
  const [verificationFilter, setVerificationFilter] = useState('')
  const normalizedSearch = search.trim().toLocaleLowerCase('fr-FR')

  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch = [driver.nom, driver.prenom, driver.email, driver.telephone]
      .filter(Boolean)
      .some((value) => value.toLocaleLowerCase('fr-FR').includes(normalizedSearch))

    return (
      matchesSearch &&
      (!accountFilter || driver.statutCompte === accountFilter) &&
      (!verificationFilter || driver.profil.statutVerification === verificationFilter)
    )
  })

  return (
    <main className="admin-management">
      <AdminPageHeader
        title="Gestion des chauffeurs"
        description="Consultez les chauffeurs de la plateforme, leurs véhicules et leurs documents."
        isSimulated={isSimulated}
      />

      <section className="admin-panel" aria-label="Liste des chauffeurs">
        <AdminFilters
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Nom, e-mail ou téléphone"
          filters={[
            {
              label: 'Statut du compte',
              value: accountFilter,
              onChange: setAccountFilter,
              options: toFilterOptions(accountStatusLabels),
              allLabel: 'Tous les statuts',
            },
            {
              label: 'Vérification du profil',
              value: verificationFilter,
              onChange: setVerificationFilter,
              options: toFilterOptions(verificationStatusLabels),
              allLabel: 'Toutes les vérifications',
            },
          ]}
        />

        {loading ? (
          <AdminStateMessage variant="loading">Chargement des chauffeurs…</AdminStateMessage>
        ) : error ? (
          <AdminStateMessage variant="error">
            Une erreur est survenue. Veuillez réessayer.
          </AdminStateMessage>
        ) : filteredDrivers.length === 0 ? (
          <AdminStateMessage>Aucun résultat à afficher.</AdminStateMessage>
        ) : (
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">Chauffeur</th>
                  <th scope="col">Téléphone</th>
                  <th scope="col">Compte</th>
                  <th scope="col">Vérification</th>
                  <th scope="col">Véhicules</th>
                  <th scope="col">Note moyenne</th>
                  <th scope="col">Courses</th>
                  <th scope="col">
                    <span className="visually-hidden">Fiche</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredDrivers.map((driver) => (
                  <tr key={driver.id}>
                    <td>
                      <span className="admin-table__main">{formatFullName(driver)}</span>
                      <span className="admin-table__sub">{driver.email ?? 'E-mail non renseigné'}</span>
                    </td>
                    <td>{driver.telephone}</td>
                    <td>
                      <AdminStatusBadge status={driver.statutCompte} labels={accountStatusLabels} />
                    </td>
                    <td>
                      <AdminStatusBadge
                        status={driver.profil.statutVerification}
                        labels={verificationStatusLabels}
                      />
                    </td>
                    <td>{driver.vehicles.length}</td>
                    <td>{formatNumber(driver.profil.noteMoyenne)}</td>
                    <td>{driver.profil.nombreCourses}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-button"
                        onClick={() => navigateTo(`/admin/drivers/${driver.id}`)}
                      >
                        Voir la fiche
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}

function DocumentsTable({ documents }) {
  if (documents.length === 0) {
    return <AdminStateMessage>Aucun document déposé.</AdminStateMessage>
  }

  return (
    <div className="admin-table-scroll">
      <table className="admin-table">
        <thead>
          <tr>
            <th scope="col">Document</th>
            <th scope="col">Concerne</th>
            <th scope="col">Dépôt</th>
            <th scope="col">Expiration</th>
            <th scope="col">Statut</th>
            <th scope="col">Motif de refus</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((document) => (
            <tr key={document.id}>
              <td>{document.typeDocument}</td>
              <td>{document.subject}</td>
              <td>{formatDate(document.dateDepot)}</td>
              <td>{formatDate(document.dateExpiration, { withTime: false })}</td>
              <td>
                <AdminStatusBadge
                  status={document.statutVerification}
                  labels={documentStatusLabels}
                />
              </td>
              <td>{document.motifRefus ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function DriverDetailsPage({
  id,
  drivers = simulatedDrivers,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const driver = drivers.find((item) => String(item.id) === String(id))

  // Documents du chauffeur et de ses véhicules dans un même tableau
  const documents = driver
    ? [
        ...driver.documents.map((document) => ({ ...document, subject: 'Chauffeur' })),
        ...driver.vehicles.flatMap((vehicle) =>
          vehicle.documents.map((document) => ({
            ...document,
            subject: `Véhicule ${vehicle.immatriculation}`,
          })),
        ),
      ]
    : []

  return (
    <main className="admin-management">
      <AdminBackButton href="/admin/drivers">Retour aux chauffeurs</AdminBackButton>

      {loading ? (
        <AdminStateMessage variant="loading">Chargement de la fiche…</AdminStateMessage>
      ) : error ? (
        <AdminStateMessage variant="error">
          Une erreur est survenue. Veuillez réessayer.
        </AdminStateMessage>
      ) : !driver ? (
        <AdminStateMessage>Chauffeur introuvable.</AdminStateMessage>
      ) : (
        <>
          <AdminPageHeader
            eyebrow="Fiche chauffeur"
            title={formatFullName(driver)}
            description="Compte, profil, véhicules et documents du chauffeur."
            isSimulated={isSimulated}
          />

          <section className="admin-panel" aria-label="Compte du chauffeur">
            <div className="admin-detail-heading">
              <h2>Compte</h2>
              <AdminStatusBadge status={driver.statutCompte} labels={accountStatusLabels} />
            </div>

            <AdminDetailList
              items={[
                { label: 'Adresse e-mail', value: driver.email },
                { label: 'Téléphone', value: driver.telephone },
                { label: 'Téléphone vérifié', value: formatYesNo(driver.telephoneVerifie) },
                { label: 'E-mail vérifié', value: formatYesNo(driver.emailVerifie) },
                { label: 'Date d’inscription', value: formatDate(driver.dateCreation) },
                { label: 'Dernière connexion', value: formatDate(driver.dateDerniereConnexion) },
              ]}
            />
          </section>

          <section className="admin-panel" aria-label="Profil du chauffeur">
            <div className="admin-detail-heading">
              <h2>Profil</h2>
              <AdminStatusBadge
                status={driver.profil.statutVerification}
                labels={verificationStatusLabels}
              />
            </div>

            <AdminDetailList
              items={[
                { label: 'Numéro de permis', value: driver.profil.numeroPermis },
                { label: 'Catégorie de permis', value: driver.profil.categoriePermis },
                {
                  label: 'Expiration du permis',
                  value: formatDate(driver.profil.dateExpirationPermis, { withTime: false }),
                },
                { label: 'Date de validation', value: formatDate(driver.profil.dateValidation) },
                { label: 'Note moyenne', value: formatNumber(driver.profil.noteMoyenne) },
                { label: 'Nombre de courses', value: driver.profil.nombreCourses },
                ...(driver.profil.motifRefus
                  ? [{ label: 'Motif de refus', value: driver.profil.motifRefus }]
                  : []),
              ]}
            />
          </section>

          <section className="admin-panel" aria-label="Véhicules du chauffeur">
            <h2>Véhicules</h2>

            {driver.vehicles.length === 0 ? (
              <AdminStateMessage>Aucun véhicule enregistré.</AdminStateMessage>
            ) : (
              <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th scope="col">Véhicule</th>
                      <th scope="col">Catégorie</th>
                      <th scope="col">Places</th>
                      <th scope="col">Année</th>
                      <th scope="col">Couleur</th>
                      <th scope="col">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {driver.vehicles.map((vehicle) => (
                      <tr key={vehicle.id}>
                        <td>
                          <span className="admin-table__main">
                            {vehicle.marque} {vehicle.modele}
                          </span>
                          <span className="admin-table__sub">{vehicle.immatriculation}</span>
                        </td>
                        <td>{vehicle.categorie}</td>
                        <td>{vehicle.nombrePlaces}</td>
                        <td>{vehicle.annee ?? 'Non disponible'}</td>
                        <td>{vehicle.couleur ?? 'Non disponible'}</td>
                        <td>
                          <AdminStatusBadge
                            status={vehicle.statutValidation}
                            labels={vehicleStatusLabels}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="admin-panel" aria-label="Documents du chauffeur">
            <h2>Documents</h2>
            <DocumentsTable documents={documents} />
          </section>
        </>
      )}
    </main>
  )
}
