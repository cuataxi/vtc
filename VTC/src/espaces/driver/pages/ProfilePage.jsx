import { useState } from 'react'
import FeedbackMessage from '../components/FeedbackMessage.jsx'
import { icons } from '../icons.js'
import InfoList from '../components/InfoList.jsx'
import StatePanel from '../components/StatePanel.jsx'
import { useAsync } from '../hooks/useAsync.js'
import {
  getDriverProfile,
  updateDriverProfile,
} from '../services/driverService.js'
import { getErrorMessage, MESSAGES } from '../utils/messages.js'
import { formatDateTime } from '../utils/format.js'

const EMPTY_FEEDBACK = null

function ProfilePage() {
  const profile = useAsync(getDriverProfile)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState(EMPTY_FEEDBACK)
  const [form, setForm] = useState(null)
  const [selectedVehicleId, setSelectedVehicleId] = useState(null)


  function beginEditing() {
    const { utilisateur, profil_chauffeur, vehicules } = profile.data
    const selectedVehicle = vehicules.find((vehicle) => vehicle.id_vehicule === selectedVehicleId) ?? vehicules[0]
    setForm({
      utilisateur: {
        nom: utilisateur.nom,
        prenom: utilisateur.prenom,
        email: utilisateur.email ?? '',
        telephone: utilisateur.telephone,
        photo_profil: utilisateur.photo_profil ?? '',
      },
      profil_chauffeur: {
        numero_permis: profil_chauffeur.numero_permis,
        categorie_permis: profil_chauffeur.categorie_permis ?? '',
        date_expiration_permis: profil_chauffeur.date_expiration_permis ?? '',
        date_naissance: profil_chauffeur.date_naissance ?? '',
      },
      vehicule: selectedVehicle ? { ...selectedVehicle } : null,
    })
    setEditing(true)
  }

  function setField(section, field, value) {
    setForm((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setFeedback(null)
    try {
      const data = await updateDriverProfile({
        utilisateur: form.utilisateur,
        profil_chauffeur: form.profil_chauffeur,
        vehicule: form.vehicule,
      })
      profile.reload()
      setEditing(false)
      setFeedback({ type: 'success', message: 'Vos informations ont été enregistrées.' })
      setForm({
        utilisateur: data.utilisateur,
        profil_chauffeur: data.profil_chauffeur,
        vehicule: data.vehicules.find((item) => item.id_vehicule === form.vehicule.id_vehicule) ?? data.vehicules[0] ?? null,
      })
    } catch (error) {
      console.error('Modification du profil impossible', error)
      setFeedback({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setSaving(false)
    }
  }

  if (profile.status === 'loading') {
    return <StatePanel icon="clock" title="Chargement du profil…" loading />
  }
  if (profile.status === 'error') {
    return (
      <StatePanel icon="alert" title={MESSAGES.temporaryProblem}>
        <button type="button" className="button button-primary placeholder-button" onClick={profile.reload}>
          Réessayer
        </button>
      </StatePanel>
    )
  }

  const { utilisateur, profil_chauffeur, vehicules } = profile.data
  const vehicle = vehicules.find((item) => item.id_vehicule === selectedVehicleId) ?? vehicules[0]

  return (
    <div className="page-stack">
      {feedback && <FeedbackMessage type={feedback.type}>{feedback.message}</FeedbackMessage>}

      <div className="profile-actions">
        <button
          type="button"
          className={`button ${editing ? 'button-secondary' : 'button-primary'}`}
          onClick={() => editing ? setEditing(false) : beginEditing()}
        >
          {editing ? 'Annuler' : 'Modifier'}
        </button>
      </div>

      {editing && form ? (
        <form className="profile-form" onSubmit={handleSubmit}>
          <section className="panel" aria-labelledby="user-edit-title">
            <h2 className="panel-title" id="user-edit-title">Informations personnelles</h2>
            <div className="form-grid">
              <label>Nom<input value={form.utilisateur.nom} onChange={(event) => setField('utilisateur', 'nom', event.target.value)} required /></label>
              <label>Prénom<input value={form.utilisateur.prenom} onChange={(event) => setField('utilisateur', 'prenom', event.target.value)} /></label>
              <label>E-mail<input type="email" value={form.utilisateur.email} onChange={(event) => setField('utilisateur', 'email', event.target.value)} /></label>
              <label>Téléphone<input value={form.utilisateur.telephone} onChange={(event) => setField('utilisateur', 'telephone', event.target.value)} required /></label>
            </div>
          </section>

          <section className="panel" aria-labelledby="driver-edit-title">
            <h2 className="panel-title" id="driver-edit-title">Profil chauffeur</h2>
            <div className="form-grid">
              <label>Numéro de permis<input value={form.profil_chauffeur.numero_permis} onChange={(event) => setField('profil_chauffeur', 'numero_permis', event.target.value)} required /></label>
              <label>Catégorie du permis<input value={form.profil_chauffeur.categorie_permis} onChange={(event) => setField('profil_chauffeur', 'categorie_permis', event.target.value)} /></label>
              <label>Date d’expiration<input type="date" value={form.profil_chauffeur.date_expiration_permis} onChange={(event) => setField('profil_chauffeur', 'date_expiration_permis', event.target.value)} /></label>
              <label>Date de naissance<input type="date" value={form.profil_chauffeur.date_naissance} onChange={(event) => setField('profil_chauffeur', 'date_naissance', event.target.value)} /></label>
            </div>
          </section>

          {form.vehicule && (
            <section className="panel" aria-labelledby="vehicle-edit-title">
              <h2 className="panel-title" id="vehicle-edit-title">Véhicule</h2>
              <div className="form-grid">
                <label>Marque<input value={form.vehicule.marque} onChange={(event) => setField('vehicule', 'marque', event.target.value)} required /></label>
                <label>Modèle<input value={form.vehicule.modele} onChange={(event) => setField('vehicule', 'modele', event.target.value)} required /></label>
                <label>Immatriculation<input value={form.vehicule.immatriculation} onChange={(event) => setField('vehicule', 'immatriculation', event.target.value)} required /></label>
                <label>Couleur<input value={form.vehicule.couleur ?? ''} onChange={(event) => setField('vehicule', 'couleur', event.target.value)} /></label>
                <label>Année<input type="number" min="1980" max="2100" value={form.vehicule.annee ?? ''} onChange={(event) => setField('vehicule', 'annee', Number(event.target.value))} /></label>
                <label>Nombre de places<input type="number" min="1" max="20" value={form.vehicule.nombre_places} onChange={(event) => setField('vehicule', 'nombre_places', Number(event.target.value))} required /></label>
              </div>
            </section>
          )}

          <button type="submit" className="button button-primary" disabled={saving}>
            {saving ? 'Enregistrement…' : 'Enregistrer les modifications'}
          </button>
        </form>
      ) : (
        <div className="profile-grid">
          <section className="panel" aria-labelledby="profile-user-title">
            <div className="section-heading">
              <div className="section-title"><icons.user size={30} /><h2 id="profile-user-title">Compte chauffeur</h2></div>
            </div>
            <InfoList items={[
              { label: 'Nom', value: `${utilisateur.prenom ?? ''} ${utilisateur.nom}`.trim() },
              { label: 'E-mail', value: utilisateur.email ?? 'Non renseigné' },
              { label: 'Téléphone', value: utilisateur.telephone },
              { label: 'Statut du compte', value: utilisateur.statut_compte },
              { label: 'Vérification du téléphone', value: utilisateur.telephone_verifie ? 'Vérifié' : 'Non vérifié' },
              { label: 'Dernière connexion', value: utilisateur.date_derniere_connexion ? formatDateTime(utilisateur.date_derniere_connexion) : '—' },
            ]} />
          </section>

          <section className="panel" aria-labelledby="profile-driver-title">
            <div className="section-heading">
              <div className="section-title"><icons.car size={30} /><h2 id="profile-driver-title">Profil professionnel</h2></div>
            </div>
            <InfoList items={[
              { label: 'Numéro de permis', value: profil_chauffeur.numero_permis },
              { label: 'Catégorie', value: profil_chauffeur.categorie_permis ?? '—' },
              { label: 'Expiration', value: profil_chauffeur.date_expiration_permis ?? '—' },
              { label: 'Vérification', value: profil_chauffeur.statut_verification },
              { label: 'Note moyenne', value: `${profil_chauffeur.note_moyenne}/5` },
              { label: 'Nombre de courses', value: profil_chauffeur.nombre_courses },
            ]} />
          </section>

          {vehicules.length > 1 && (
            <section className="panel vehicle-selector-panel" aria-labelledby="vehicle-selector-title">
              <div className="section-heading">
                <div className="section-title"><icons.car size={30} /><h2 id="vehicle-selector-title">Mes véhicules</h2></div>
              </div>
              <div className="vehicle-selector" role="list">
                {vehicules.map((item) => (
                  <button
                    type="button"
                    role="listitem"
                    key={item.id_vehicule}
                    className={`vehicle-option${item.id_vehicule === vehicle.id_vehicule ? ' is-selected' : ''}`}
                    onClick={() => setSelectedVehicleId(item.id_vehicule)}
                  >
                    <strong>{item.marque} {item.modele}</strong>
                    <span>{item.immatriculation}</span>
                    <span className={`vehicle-validation status-${item.statut_validation.toLowerCase()}`}>
                      {item.statut_validation}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {vehicle && (
            <section className="panel profile-vehicle" aria-labelledby="profile-vehicle-title">
              <div className="section-heading">
                <div className="section-title"><icons.car size={30} /><h2 id="profile-vehicle-title">Véhicule</h2></div>
              </div>
              <InfoList items={[
                { label: 'Véhicule', value: `${vehicle.marque} ${vehicle.modele}` },
                { label: 'Immatriculation', value: vehicle.immatriculation },
                { label: 'Couleur', value: vehicle.couleur ?? '—' },
                { label: 'Année', value: vehicle.annee ?? '—' },
                { label: 'Places', value: vehicle.nombre_places },
                { label: 'Catégorie', value: vehicle.categorie },
                { label: 'Validation', value: vehicle.statut_validation },
              ]} />
            </section>
          )}
        </div>
      )}
    </div>
  )
}

export default ProfilePage
