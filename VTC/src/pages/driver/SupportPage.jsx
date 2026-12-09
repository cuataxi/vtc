import { useState } from 'react'
import DriverLink from '../../driver/components/DriverLink.jsx'
import FeedbackMessage from '../../driver/components/FeedbackMessage.jsx'
import { icons } from '../../driver/icons.js'
import { submitReclamation } from '../../driver/services/driverService.js'
import { getErrorMessage } from '../../driver/utils/messages.js'
import { DRIVER_PATHS } from '../../driver/navigation.js'

function SupportPage() {
  const [feedback, setFeedback] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({ sujet: '', description: '', priorite: 'NORMALE' })

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setFeedback(null)
    try {
      const reclamation = await submitReclamation(form)
      setFeedback({
        type: 'success',
        message: `Réclamation enregistrée (${reclamation.id_reclamation}). Statut : ${reclamation.statut}.`,
      })
      setForm({ sujet: '', description: '', priorite: 'NORMALE' })
    } catch (error) {
      console.error('Création de la réclamation impossible', error)
      setFeedback({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-stack">
      {feedback && <FeedbackMessage type={feedback.type}>{feedback.message}</FeedbackMessage>}

      <div className="support-grid">
        <section className="panel" aria-labelledby="support-contact-title">
          <div className="section-heading">
            <div className="section-title"><icons.headset size={34} /><h2 id="support-contact-title">Contacter l’assistance</h2></div>
          </div>
          <p>Utilisez ce formulaire pour créer une réclamation liée à votre compte ou à une course.</p>
          <p className="support-note">Pour une situation immédiate mettant votre sécurité en danger, utilisez les secours locaux.</p>
        </section>

        <section className="panel" aria-labelledby="support-safety-title">
          <div className="section-heading">
            <div className="section-title"><icons.alert size={34} /><h2 id="support-safety-title">Sécurité</h2></div>
          </div>
          <ul className="safety-list">
            <li>Vérifiez l’identité du passager avant le départ.</li>
            <li>Ne partagez pas vos codes ou documents personnels.</li>
            <li>Arrêtez-vous dans un lieu sûr si une situation devient dangereuse.</li>
            <li>Votre position doit être conforme aux règles de partage prévues par l’application.</li>
          </ul>
        </section>
      </div>

      <section className="panel" aria-labelledby="reclamation-title">
        <h2 className="panel-title" id="reclamation-title">Nouvelle réclamation</h2>
        <form className="support-form" onSubmit={handleSubmit}>
          <label>
            Sujet
            <input value={form.sujet} onChange={(event) => setForm((current) => ({ ...current, sujet: event.target.value }))} required />
          </label>
          <label>
            Priorité
            <select value={form.priorite} onChange={(event) => setForm((current) => ({ ...current, priorite: event.target.value }))}>
              <option value="BASSE">Basse</option>
              <option value="NORMALE">Normale</option>
              <option value="HAUTE">Haute</option>
              <option value="URGENTE">Urgente</option>
            </select>
          </label>
          <label>
            Description
            <textarea rows="5" value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} required />
          </label>
          <div className="support-actions">
            <button type="submit" className="button button-primary" disabled={submitting}>
              {submitting ? 'Envoi…' : 'Envoyer la réclamation'}
            </button>
            <DriverLink className="text-link" to={DRIVER_PATHS.history}>Consulter l’historique</DriverLink>
          </div>
        </form>
      </section>
    </div>
  )
}

export default SupportPage
