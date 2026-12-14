import { useRef, useState } from 'react'
import FeedbackMessage from '../components/FeedbackMessage.jsx'
import { icons } from '../icons.js'
import StatePanel from '../components/StatePanel.jsx'
import { useAsync } from '../hooks/useAsync.js'
import {
  getDriverDocuments,
  getVehicleDocuments,
  getDriverProfile,
  replaceDriverDocument,
  replaceVehicleDocument,
} from '../services/driverService.js'
import { getErrorMessage } from '../utils/messages.js'
import { formatDateTime } from '../utils/format.js'

const DOCUMENT_STATUS_LABELS = {
  EN_ATTENTE: 'En attente',
  VALIDE: 'Validé',
  REFUSE: 'Refusé',
  EXPIRE: 'Expiré',
}

function DocumentsPage() {
  const documents = useAsync(getDriverDocuments)
  const vehicleDocuments = useAsync(getVehicleDocuments)
  const profile = useAsync(getDriverProfile)
  const [selectedId, setSelectedId] = useState(null)
  const [selectedKind, setSelectedKind] = useState('driver')
  const [selectedVehicleId, setSelectedVehicleId] = useState('all')
  const [uploading, setUploading] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const inputRef = useRef(null)

  function chooseDocument(documentId, kind = 'driver') {
    setSelectedId(documentId)
    setSelectedKind(kind)
    setFeedback(null)
    inputRef.current?.click()
  }

  async function handleFileChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || selectedId === null) return

    setUploading(true)
    setFeedback(null)
    try {
      if (selectedKind === 'vehicle') {
        await replaceVehicleDocument(selectedId, file)
        vehicleDocuments.reload()
      } else {
        await replaceDriverDocument(selectedId, file)
        documents.reload()
      }
      setFeedback({ type: 'success', message: 'Document envoyé. Son statut est maintenant en attente de vérification.' })
    } catch (error) {
      console.error('Dépôt du document impossible', error)
      setFeedback({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setUploading(false)
      setSelectedId(null)
    }
  }

  if (documents.status === 'loading') {
    return <StatePanel icon="clock" title="Chargement des documents…" loading />
  }
  if (documents.status === 'error' || vehicleDocuments.status === 'error' || profile.status === 'error') {
    return (
      <StatePanel icon="alert" title="Impossible de charger vos documents">
        <button type="button" className="button button-primary placeholder-button" onClick={documents.reload}>Réessayer</button>
      </StatePanel>
    )
  }

  return (
    <div className="page-stack">
      {feedback && <FeedbackMessage type={feedback.type}>{feedback.message}</FeedbackMessage>}
      <input ref={inputRef} type="file" accept=".pdf,.jpg,.jpeg,.png" hidden onChange={handleFileChange} />

      <section className="panel" aria-labelledby="documents-title">
        <div className="section-heading">
          <div className="section-title"><icons.file size={34} /><h2 id="documents-title">Mes documents</h2></div>
        </div>
        <p className="document-note">Formats acceptés : PDF, JPG ou PNG — taille maximale 5 Mo.</p>
        <div className="document-list">
          {documents.data.map((document) => (
            <article className="document-card" key={document.id_document_chauffeur}>
              <div className="document-icon"><icons.file size={24} /></div>
              <div className="document-main">
                <h3>{document.type_document}</h3>
                <p>{document.numero_document ?? 'Numéro non renseigné'}</p>
                {document.date_expiration && <p>Expire le {document.date_expiration}</p>}
                {document.statut_verification === 'REFUSE' && document.motif_refus && (
                  <p className="document-reason">Motif : {document.motif_refus}</p>
                )}
              </div>
              <span className={`document-status status-${document.statut_verification.toLowerCase()}`}>
                {DOCUMENT_STATUS_LABELS[document.statut_verification] ?? document.statut_verification}
              </span>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => chooseDocument(document.id_document_chauffeur)}
                disabled={uploading}
              >
                {uploading && selectedId === document.id_document_chauffeur ? 'Envoi…' : 'Dépôt / remplacement'}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="panel" aria-labelledby="vehicle-documents-title">
        <div className="section-heading">
          <div className="section-title">
            <icons.car size={34} />
            <h2 id="vehicle-documents-title">Documents des véhicules</h2>
          </div>
        </div>
        {profile.status === 'loading' || vehicleDocuments.status === 'loading' ? (
          <StatePanel icon="clock" title="Chargement des documents véhicule…" loading />
        ) : (
          <>
            {profile.data.vehicules.length > 1 && (
              <label className="document-filter">
                Véhicule
                <select
                  value={selectedVehicleId}
                  onChange={(event) => setSelectedVehicleId(event.target.value)}
                >
                  <option value="all">Tous les véhicules</option>
                  {profile.data.vehicules.map((vehicle) => (
                    <option key={vehicle.id_vehicule} value={String(vehicle.id_vehicule)}>
                      {vehicle.marque} {vehicle.modele} — {vehicle.immatriculation}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {vehicleDocuments.data
              .filter((document) =>
                selectedVehicleId === 'all' || document.id_vehicule === Number(selectedVehicleId)
              )
              .map((document) => {
                const vehicle = profile.data.vehicules.find((item) => item.id_vehicule === document.id_vehicule)
                return (
                  <article className="document-card" key={document.id_document_vehicule}>
                    <div className="document-icon"><icons.file size={24} /></div>
                    <div className="document-main">
                      <h3>{document.type_document}</h3>
                      <p>{vehicle ? `${vehicle.marque} ${vehicle.modele} — ${vehicle.immatriculation}` : 'Véhicule'}</p>
                      <p>{document.numero_document ?? 'Numéro non renseigné'}</p>
                      {document.date_expiration && <p>Expire le {document.date_expiration}</p>}
                      {document.statut_verification === 'REFUSE' && document.motif_refus && (
                        <p className="document-reason">Motif : {document.motif_refus}</p>
                      )}
                      {document.statut_verification === 'EXPIRE' && document.motif_refus && (
                        <p className="document-reason">Motif : {document.motif_refus}</p>
                      )}
                    </div>
                    <span className={`document-status status-${document.statut_verification.toLowerCase()}`}>
                      {DOCUMENT_STATUS_LABELS[document.statut_verification] ?? document.statut_verification}
                    </span>
                    <button
                      type="button"
                      className="button button-secondary"
                      onClick={() => chooseDocument(document.id_document_vehicule, 'vehicle')}
                      disabled={uploading}
                    >
                      {uploading && selectedKind === 'vehicle' && selectedId === document.id_document_vehicule
                        ? 'Envoi…'
                        : 'Dépôt / remplacement'}
                    </button>
                  </article>
                )
              })}
            {vehicleDocuments.data.filter((document) =>
              selectedVehicleId === 'all' || document.id_vehicule === Number(selectedVehicleId)
            ).length === 0 && <StatePanel icon="file" title="Aucun document pour ce véhicule." />}
          </>
        )}
      </section>

      {documents.data.length > 0 && (
        <p className="document-meta">
          Dernier dépôt suivi : {formatDateTime(documents.data.reduce((latest, item) =>
            new Date(item.date_depot) > new Date(latest.date_depot) ? item : latest
          ).date_depot)}
        </p>
      )}
    </div>
  )
}

export default DocumentsPage
