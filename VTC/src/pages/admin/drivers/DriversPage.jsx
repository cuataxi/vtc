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
import {
  formatDate,
  formatFullName,
  formatNumber,
  formatYesNo,
} from '../components/adminFormat.js'
import { toAdminSortNumber, toAdminSortTimestamp } from '../components/adminSortUtils.js'
import useAdminSorting from '../components/useAdminSorting.js'
import {
  accountStatusLabels,
  documentStatusLabels,
  toFilterOptions,
  vehicleStatusLabels,
  verificationStatusLabels,
} from '../components/statusLabels.js'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedDrivers } from './drivers.mock.js'
import './driverReview.css'

const DRIVER_DEMO_STORAGE_KEY = 'vtc.admin.demo.driver-reviews.v1'

function updateDriverReview(drivers, driverId, review) {
  return drivers.map((driver) => {
    if (String(driver.id) !== String(driverId)) return driver

    if (review.type === 'profile') {
      return {
        ...driver,
        profil: {
          ...driver.profil,
          statutVerification: review.status,
          dateValidation: review.status === 'VALIDE' ? new Date().toISOString() : null,
          motifRefus: review.status === 'REFUSE' ? review.reason || null : null,
        },
      }
    }

    if (review.type === 'vehicle') {
      return {
        ...driver,
        vehicles: driver.vehicles.map((vehicle) => (
          String(vehicle.id) === String(review.id)
            ? {
                ...vehicle,
                statutValidation: review.status,
                motifRefus: review.status === 'REFUSE' ? review.reason || null : null,
              }
            : vehicle
        )),
      }
    }

    const updateDocuments = (documents) => documents.map((document) => (
      String(document.id) === String(review.id)
        ? {
            ...document,
            statutVerification: review.status,
            motifRefus: review.status === 'REFUSE' ? review.reason || null : null,
          }
        : document
    ))

    return {
      ...driver,
      documents: updateDocuments(driver.documents),
      vehicles: driver.vehicles.map((vehicle) => ({
        ...vehicle,
        documents: updateDocuments(vehicle.documents),
      })),
    }
  })
}

function ReviewControls({ label, status, pendingStatuses, onReview, enabled = true }) {
  const [refusalOpen, setRefusalOpen] = useState(false)
  const [reason, setReason] = useState('')

  if (!enabled || !pendingStatuses.includes(status)) return null

  function reject(event) {
    event.preventDefault()
    onReview('REFUSE', reason.trim())
    setRefusalOpen(false)
    setReason('')
  }

  return (
    <div className="driver-review-controls" aria-label={`Décision pour ${label}`}>
      {!refusalOpen ? (
        <>
          <button
            type="button"
            className="admin-button"
            onClick={() => onReview('VALIDE', '')}
            aria-label={`Approuver ${label}`}
          >
            Approuver
          </button>
          <button
            type="button"
            className="admin-button admin-button--secondary"
            onClick={() => setRefusalOpen(true)}
            aria-label={`Refuser ${label}`}
          >
            Refuser
          </button>
        </>
      ) : (
        <form
          className="driver-review-controls__form"
          onSubmit={reject}
          aria-label={`Refuser ${label}`}
        >
          <label>
            <span>Motif de refus (facultatif)</span>
            <textarea
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              maxLength={500}
              rows={2}
            />
          </label>
          <div className="driver-review-controls__actions">
            <button type="submit" className="admin-button admin-button--secondary">
              Confirmer le refus
            </button>
            <button
              type="button"
              className="admin-button admin-button--secondary"
              onClick={() => {
                setRefusalOpen(false)
                setReason('')
              }}
            >
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

function getDriverSortValue(driver, key) {
  if (key === 'chauffeur') return formatFullName(driver)
  if (key === 'telephone') return driver.telephone
  if (key === 'compte') return accountStatusLabels[driver.statutCompte] ?? driver.statutCompte
  if (key === 'verification') {
    const status = driver.profil.statutVerification
    return verificationStatusLabels[status] ?? status
  }
  if (key === 'vehicules') return toAdminSortNumber(driver.vehicles.length)
  if (key === 'note') return toAdminSortNumber(driver.profil.noteMoyenne)
  if (key === 'courses') return toAdminSortNumber(driver.profil.nombreCourses)
  return null
}

function getDocumentSortValue(document, key) {
  if (key === 'document') return document.typeDocument
  if (key === 'concerne') return document.subject
  if (key === 'depot') return toAdminSortTimestamp(document.dateDepot)
  if (key === 'expiration') return toAdminSortTimestamp(document.dateExpiration)
  if (key === 'statut') {
    return documentStatusLabels[document.statutVerification] ?? document.statutVerification
  }
  if (key === 'motif') return document.motifRefus
  return null
}

function getVehicleSortValue(vehicle, key) {
  if (key === 'vehicule') {
    return `${vehicle.marque} ${vehicle.modele} ${vehicle.immatriculation}`
  }
  if (key === 'categorie') return vehicle.categorie
  if (key === 'places') return toAdminSortNumber(vehicle.nombrePlaces)
  if (key === 'annee') return toAdminSortNumber(vehicle.annee)
  if (key === 'couleur') return vehicle.couleur
  if (key === 'statut') {
    return vehicleStatusLabels[vehicle.statutValidation] ?? vehicle.statutValidation
  }
  return null
}

export function DriversPage({
  drivers: providedDrivers,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const { items: demoDrivers } = useAdminDemoData(
    DRIVER_DEMO_STORAGE_KEY,
    simulatedDrivers,
  )
  const drivers = providedDrivers ?? demoDrivers
  const [filters, setFilters] = useState([])
  const filterFields = [
    { key: 'nom', label: 'Nom', type: 'text', getValue: (driver) => driver.nom },
    { key: 'prenom', label: 'Prénom', type: 'text', getValue: (driver) => driver.prenom },
    { key: 'email', label: 'E-mail', type: 'text', getValue: (driver) => driver.email },
    {
      key: 'telephone',
      label: 'Téléphone',
      type: 'text',
      getValue: (driver) => driver.telephone,
    },
    {
      key: 'statutCompte',
      label: 'Statut du compte',
      type: 'select',
      options: toFilterOptions(accountStatusLabels),
      getValue: (driver) => driver.statutCompte,
    },
    {
      key: 'statutVerification',
      label: 'Vérification du profil',
      type: 'select',
      options: toFilterOptions(verificationStatusLabels),
      getValue: (driver) => driver.profil.statutVerification,
    },
  ]
  const filteredDrivers = applyAdminFilters(drivers, filters, filterFields)
  const { sort, sortedRows: sortedDrivers, onSort } = useAdminSorting(
    filteredDrivers,
    getDriverSortValue,
  )

  return (
    <main className="admin-management">
      <AdminPageHeader
        title="Gestion des chauffeurs"
        description="Consultez les chauffeurs de la plateforme, leurs véhicules et leurs documents."
        isSimulated={isSimulated}
      />

      <section className="admin-panel" aria-label="Liste des chauffeurs">
        <AdminFilterBuilder
          fields={filterFields}
          filters={filters}
          onChange={setFilters}
        />

        {loading ? (
          <AdminStateMessage variant="loading">Chargement des chauffeurs…</AdminStateMessage>
        ) : error ? (
          <AdminStateMessage variant="error">
            Une erreur est survenue. Veuillez réessayer.
          </AdminStateMessage>
        ) : filteredDrivers.length === 0 ? (
          <AdminStateMessage>
            {drivers.length === 0
              ? 'Aucun chauffeur à afficher.'
              : 'Aucun chauffeur ne correspond aux filtres.'}
          </AdminStateMessage>
        ) : (
          <>
            <p className="admin-result-count" aria-live="polite">
              {filteredDrivers.length} chauffeur{filteredDrivers.length > 1 ? 's' : ''}
            </p>
            <div
              className="admin-table-scroll"
              role="region"
              aria-label="Tableau des chauffeurs"
              tabIndex={0}
            >
              <table className="admin-table">
                <thead>
                  <tr>
                    <AdminSortableHeader label="Chauffeur" sortKey="chauffeur" sort={sort} onSort={onSort} />
                    <AdminSortableHeader label="Téléphone" sortKey="telephone" sort={sort} onSort={onSort} />
                    <AdminSortableHeader label="Compte" sortKey="compte" sort={sort} onSort={onSort} />
                    <AdminSortableHeader
                      label="Vérification"
                      sortKey="verification"
                      sort={sort}
                      onSort={onSort}
                    />
                    <AdminSortableHeader label="Véhicules" sortKey="vehicules" sort={sort} onSort={onSort} />
                    <AdminSortableHeader label="Note moyenne" sortKey="note" sort={sort} onSort={onSort} />
                    <AdminSortableHeader label="Courses" sortKey="courses" sort={sort} onSort={onSort} />
                    <th scope="col">
                      <span className="visually-hidden">Fiche</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedDrivers.map((driver) => (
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
                      <td>
                        {driver.vehicles.length === 0 ? (
                          <span className="admin-table__sub">Aucun véhicule enregistré</span>
                        ) : (
                          driver.vehicles.map((vehicle) => (
                            <div key={vehicle.id}>
                              <span className="admin-table__main">
                                {vehicle.marque} {vehicle.modele}
                              </span>
                              <span className="admin-table__sub">
                                {vehicle.immatriculation || 'Immatriculation non renseignée'}
                              </span>
                            </div>
                          ))
                        )}
                      </td>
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
          </>
        )}
      </section>
    </main>
  )
}

function DocumentsTable({ documents, onReview, canReview }) {
  const { sort, sortedRows: sortedDocuments, onSort } = useAdminSorting(
    documents,
    getDocumentSortValue,
  )

  if (documents.length === 0) {
    return <AdminStateMessage>Aucun document déposé.</AdminStateMessage>
  }

  return (
    <div
      className="admin-table-scroll"
      role="region"
      aria-label="Tableau des documents du chauffeur et de ses véhicules"
      tabIndex={0}
    >
      <table className="admin-table">
        <thead>
          <tr>
              <AdminSortableHeader label="Document" sortKey="document" sort={sort} onSort={onSort} />
              <AdminSortableHeader label="Concerne" sortKey="concerne" sort={sort} onSort={onSort} />
              <AdminSortableHeader label="Dépôt" sortKey="depot" sort={sort} onSort={onSort} />
              <AdminSortableHeader
                label="Expiration"
                sortKey="expiration"
                sort={sort}
                onSort={onSort}
              />
              <AdminSortableHeader label="Statut" sortKey="statut" sort={sort} onSort={onSort} />
              <AdminSortableHeader
                label="Motif de refus"
                sortKey="motif"
                sort={sort}
                onSort={onSort}
              />
              <th scope="col"><span className="visually-hidden">Décision</span></th>
          </tr>
        </thead>
        <tbody>
          {sortedDocuments.map((document) => (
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
              <td>
                <ReviewControls
                  label={`${document.typeDocument} (${document.subject})`}
                  status={document.statutVerification}
                  pendingStatuses={['EN_ATTENTE']}
                  enabled={canReview}
                  onReview={(status, reason) => onReview(document, status, reason)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function DriverDetailsPage({
  id,
  drivers: providedDrivers,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const {
    items: demoDrivers,
    error: demoStorageError,
    message: demoMessage,
    update,
  } = useAdminDemoData(DRIVER_DEMO_STORAGE_KEY, simulatedDrivers)
  const drivers = providedDrivers ?? demoDrivers
  const driver = drivers.find((item) => String(item.id) === String(id))

  function reviewDriver(review) {
    update(
      updateDriverReview(demoDrivers, id, review),
      'Décision de démonstration enregistrée sur cet appareil.',
    )
  }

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
  const { sort: vehicleSort, sortedRows: sortedVehicles, onSort: onVehicleSort } = useAdminSorting(
    driver?.vehicles ?? [],
    getVehicleSortValue,
  )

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
          {isSimulated && (
            <p className="driver-review-demo-note">
              Les décisions modifient uniquement les exemples sur cet appareil. Aucun fichier de
              document réel n’est disponible dans ces données.
            </p>
          )}
          {isSimulated && demoStorageError && (
            <p className="driver-review-message driver-review-message--error" role="alert">
              {demoStorageError}
            </p>
          )}
          {isSimulated && demoMessage && (
            <p className="driver-review-message" role="status">{demoMessage}</p>
          )}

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
            <ReviewControls
              label="profil du chauffeur"
              status={driver.profil.statutVerification}
              pendingStatuses={['EN_ATTENTE', 'EN_VERIFICATION']}
              enabled={isSimulated}
              onReview={(status, reason) => reviewDriver({ type: 'profile', status, reason })}
            />
          </section>

          <section className="admin-panel" aria-label="Véhicules du chauffeur">
            <h2>Véhicules</h2>

            {driver.vehicles.length === 0 ? (
              <AdminStateMessage>Aucun véhicule enregistré.</AdminStateMessage>
            ) : (
              <div
                className="admin-table-scroll"
                role="region"
                aria-label="Tableau des véhicules du chauffeur"
                tabIndex={0}
              >
                <table className="admin-table">
                  <thead>
                    <tr>
                      <AdminSortableHeader
                        label="Véhicule"
                        sortKey="vehicule"
                        sort={vehicleSort}
                        onSort={onVehicleSort}
                      />
                      <AdminSortableHeader
                        label="Catégorie"
                        sortKey="categorie"
                        sort={vehicleSort}
                        onSort={onVehicleSort}
                      />
                      <AdminSortableHeader label="Places" sortKey="places" sort={vehicleSort} onSort={onVehicleSort} />
                      <AdminSortableHeader label="Année" sortKey="annee" sort={vehicleSort} onSort={onVehicleSort} />
                      <AdminSortableHeader label="Couleur" sortKey="couleur" sort={vehicleSort} onSort={onVehicleSort} />
                      <AdminSortableHeader label="Statut" sortKey="statut" sort={vehicleSort} onSort={onVehicleSort} />
                      <th scope="col">Motif de refus</th>
                      <th scope="col"><span className="visually-hidden">Décision</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedVehicles.map((vehicle) => (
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
                        <td>{vehicle.motifRefus || '—'}</td>
                        <td>
                          <ReviewControls
                            label={`véhicule ${vehicle.immatriculation}`}
                            status={vehicle.statutValidation}
                            pendingStatuses={['EN_ATTENTE']}
                            enabled={isSimulated}
                            onReview={(status, reason) => reviewDriver({
                              type: 'vehicle',
                              id: vehicle.id,
                              status,
                              reason,
                            })}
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
            <DocumentsTable
              documents={documents}
              canReview={isSimulated}
              onReview={(document, status, reason) => reviewDriver({
                type: 'document',
                id: document.id,
                status,
                reason,
              })}
            />
          </section>
        </>
      )}
    </main>
  )
}
