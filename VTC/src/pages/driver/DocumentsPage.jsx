import { useRef, useState } from 'react'
import FeedbackMessage from '../../driver/components/FeedbackMessage.jsx'
import { icons } from '../../driver/icons.js'
import StatePanel from '../../driver/components/StatePanel.jsx'
import { useAsync } from '../../driver/hooks/useAsync.js'
import {
  getDriverDocuments,
  replaceDriverDocument,
} from '../../driver/services/driverService.js'
import { getErrorMessage } from '../../driver/utils/messages.js'
import { formatDateTime } from '../../driver/utils/format.js'

const DOCUMENT_STATUS_LABELS = {
  EN_ATTENTE: 'En attente',
  VALIDE: 'Validé',
  REFUSE: 'Refusé',
  EXPIRE: 'Expiré',
}

function DocumentsPage() {
  const documents = useAsync(getDriverDocuments)
  const [selectedId, setSelectedId] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const inputRef = useRef(null)

  function chooseDocument(documentId) {
    setSelectedId(documentId)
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
      await replaceDriverDocument(selectedId, file)
      setFeedback({ type: 'success', message: 'Document envoyé. Son statut est maintenant en attente de vérification.' })
      documents.reload()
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
  if (documents.status === 'error') {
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
