import { useEffect, useRef, useState } from 'react'
import DriverLink from '../components/DriverLink.jsx'
import FeedbackMessage from '../components/FeedbackMessage.jsx'
import InfoList from '../components/InfoList.jsx'
import RideProgress from '../components/RideProgress.jsx'
import RouteOverview from '../components/RouteOverview.jsx'
import StatePanel from '../components/StatePanel.jsx'
import TripStats from '../components/TripStats.jsx'
import { icons } from '../icons.js'
import Modal from '../components/Modal.jsx'
import RideMap from '../components/RideMap.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { DRIVER_PATHS } from '../navigation.js'
import { advanceRide, cancelRide, getActiveRide, submitReclamation } from '../services/driverService.js'
import { getErrorMessage, MESSAGES } from '../utils/messages.js'
import { getStepLabel, RIDE_ACTION_LABELS } from '../utils/rideFlow.js'

function formatCoordinate(value) {
  return value == null ? 'Indisponible' : Number(value).toFixed(4)
}

function ActiveRidePage() {
  const ride = useAsync(getActiveRide)
  const [feedback, setFeedback] = useState(null)
  const [pendingAction, setPendingAction] = useState(null)
  const [mapZoom, setMapZoom] = useState(1)
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(true)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [incidentOpen, setIncidentOpen] = useState(false)
  const [cancelMotif, setCancelMotif] = useState('')
  const [incidentForm, setIncidentForm] = useState({ sujet: '', description: '', priorite: 'HAUTE' })
  const [modalSubmitting, setModalSubmitting] = useState(false)
  const actionInProgress = useRef(false)
  const detailsPanelRef = useRef(null)
  const sheetDragRef = useRef(null)

  useEffect(() => {
    const desktopViewport = window.matchMedia('(min-width: 901px)')
    const expandOnDesktop = () => {
      if (desktopViewport.matches) {
        setIsDetailsExpanded(true)
      }
    }

    desktopViewport.addEventListener('change', expandOnDesktop)
    return () => desktopViewport.removeEventListener('change', expandOnDesktop)
  }, [])

  async function handleAction(action) {
    if (actionInProgress.current) {
      return
    }

    actionInProgress.current = true
    setPendingAction(action)
    setFeedback(null)

    try {
      const result = await advanceRide(ride.data.id_course, action)

      if (result.status === 'TERMINEE') {
        setFeedback({ type: 'success', message: MESSAGES.rideCompleted, showHistoryLink: true })
      } else {
        setFeedback({
          type: 'success',
          message: `Statut de la course mis à jour : ${getStepLabel(result.status)}.`,
        })
      }
    } catch (error) {
      console.error('Action sur la course impossible', error)
      setFeedback({ type: 'error', message: getErrorMessage(error) })
    } finally {
      actionInProgress.current = false
      setPendingAction(null)
      ride.reload()
    }
  }

  async function handleCancel() {
    if (!cancelMotif.trim()) {
      setFeedback({ type: 'error', message: 'Sélectionnez ou saisissez un motif d’annulation.' })
      return
    }

    setModalSubmitting(true)
    setFeedback(null)
    try {
      await cancelRide(ride.data.id_course, cancelMotif)
      setCancelOpen(false)
      setCancelMotif('')
      setFeedback({ type: 'success', message: 'La course a été annulée.' })
    } catch (error) {
      console.error('Annulation de la course impossible', error)
      setFeedback({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setModalSubmitting(false)
      ride.reload()
    }
  }

  async function handleIncident(event) {
    event.preventDefault()
    if (!incidentForm.sujet.trim() || !incidentForm.description.trim()) {
      setFeedback({ type: 'error', message: 'Le sujet et la description sont obligatoires.' })
      return
    }

    setModalSubmitting(true)
    setFeedback(null)
    try {
      await submitReclamation({
        ...incidentForm,
        id_course: ride.data.id_course,
      })
      setIncidentOpen(false)
      setIncidentForm({ sujet: '', description: '', priorite: 'HAUTE' })
      setFeedback({ type: 'success', message: 'Incident enregistré et lié à cette course.' })
    } catch (error) {
      console.error('Création de l’incident impossible', error)
      setFeedback({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setModalSubmitting(false)
    }
  }

  const feedbackMessage = feedback && (
    <FeedbackMessage type={feedback.type}>
      {feedback.showHistoryLink ? (
        <span className="feedback-row">
          <span>{feedback.message}</span>
          <DriverLink to={DRIVER_PATHS.history}>Voir l'historique</DriverLink>
        </span>
      ) : (
        feedback.message
      )}
    </FeedbackMessage>
  )

  if (ride.status === 'loading' && !ride.data) {
    return (
      <>
        {feedbackMessage}
        <StatePanel icon="clock" title="Chargement de la course…" loading />
      </>
    )
  }

  if (ride.status === 'error') {
    return (
      <>
        {feedbackMessage}
        <StatePanel icon="alert" title={MESSAGES.temporaryProblem}>
          <button type="button" className="button button-primary placeholder-button" onClick={ride.reload}>
            Réessayer
          </button>
        </StatePanel>
      </>
    )
  }

  if (!ride.data) {
    return (
      <>
        {feedbackMessage}
        <StatePanel icon="car" title={MESSAGES.noActiveRide}>
          <DriverLink className="button button-primary placeholder-button" to={DRIVER_PATHS.requests}>
            Voir les demandes
          </DriverLink> 
        </StatePanel>
      </>
    )
  }

  const actions = ride.data.availableActions.filter((action) => RIDE_ACTION_LABELS[action])
  const isBusy = pendingAction !== null || ride.status === 'loading'
  const passenger = ride.data.passager ?? {
    nom: ride.data.nom_passager,
    prenom: ride.data.prenom_passager,
    telephone: ride.data.telephone_passager,
    email: ride.data.email_passager,
  }
  const passengerName = [passenger.prenom, passenger.nom].filter(Boolean).join(' ') || 'Non communiqué'

  function handleRecenter() {
    setMapZoom(1)
    setFeedback({
      type: 'info',
      message: 'La position actuelle du chauffeur est indisponible en mode démonstration.',
    })
  }

  function handleSheetPointerDown(event) {
    if (!window.matchMedia('(max-width: 900px)').matches || event.button !== 0) {
      return
    }

    const sheet = detailsPanelRef.current
    if (!sheet) {
      return
    }

    const collapsedOffset = Math.max(sheet.getBoundingClientRect().height - 58, 0)
    const startOffset = isDetailsExpanded ? 0 : collapsedOffset
    const now = performance.now()
    sheetDragRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startOffset,
      lastY: event.clientY,
      lastTime: now,
      lastOffset: startOffset,
      velocity: 0,
    }
    sheet.classList.add('is-dragging')
    sheet.style.setProperty('--sheet-drag-offset', `${startOffset}px`)
    event.currentTarget.setPointerCapture(event.pointerId)
    event.preventDefault()
  }

  function handleSheetPointerMove(event) {
    const drag = sheetDragRef.current
    const sheet = detailsPanelRef.current
    if (!drag || drag.pointerId !== event.pointerId || !sheet) {
      return
    }

    const collapsedOffset = Math.max(sheet.getBoundingClientRect().height - 58, 0)
    const offset = Math.min(Math.max(drag.startOffset + event.clientY - drag.startY, 0), collapsedOffset)
    const now = performance.now()
    const elapsed = now - drag.lastTime
    if (elapsed > 0) {
      drag.velocity = (event.clientY - drag.lastY) / elapsed
    }
    drag.lastY = event.clientY
    drag.lastTime = now
    drag.lastOffset = offset
    sheet.style.setProperty('--sheet-drag-offset', `${offset}px`)
  }

  function finishSheetDrag() {
    const drag = sheetDragRef.current
    const sheet = detailsPanelRef.current
    if (!drag || !sheet) {
      return
    }

    const collapsedOffset = Math.max(sheet.getBoundingClientRect().height - 58, 0)
    const shouldExpand = drag.velocity < -0.45
      || (Math.abs(drag.velocity) <= 0.45 && drag.lastOffset < collapsedOffset / 2)

    sheetDragRef.current = null
    sheet.classList.remove('is-dragging')
    sheet.style.removeProperty('--sheet-drag-offset')
    setIsDetailsExpanded(shouldExpand)
  }

  function handleSheetKeyDown(event) {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setIsDetailsExpanded(true)
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setIsDetailsExpanded(false)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setIsDetailsExpanded((expanded) => !expanded)
    }
  }

  return (
    <div className="page-stack">
      {feedbackMessage}

      <div className={`active-ride-layout${isDetailsExpanded ? '' : ' is-details-collapsed'}`}>
        <div className="active-ride-map-panel panel">
          <RideMap ride={ride.data} zoom={mapZoom} onZoomChange={setMapZoom} onRecenter={handleRecenter} />
          <section className="active-ride-progress active-ride-desktop-progress" aria-labelledby="progress-title">
            <h2 className="active-ride-progress-title" id="progress-title">Progression de la course</h2>
            <RideProgress status={ride.data.statut} />
          </section>
          <section className="active-ride-progress active-ride-mobile-controls" aria-labelledby="mobile-progress-title">
            <h2 className="active-ride-progress-title" id="mobile-progress-title">Progression de la course</h2>
            <RideProgress status={ride.data.statut} />
            <div className="ride-actions active-ride-mobile-actions">
              {actions.length === 0 && <p className="state-note">Aucune action disponible pour le moment.</p>}
              {actions.map((action) => (
                <button
                  key={action}
                  type="button"
                  className="button button-primary"
                  onClick={() => handleAction(action)}
                  disabled={isBusy}
                >
                  {pendingAction === action ? 'Mise à jour…' : RIDE_ACTION_LABELS[action]}
                </button>
              ))}
            </div>
          </section>
        </div>

        <section
          ref={detailsPanelRef}
          className={`panel active-ride-details${isDetailsExpanded ? ' is-expanded' : ''}`}
          aria-label="Informations de la course"
        >
          <div
            className="active-ride-sheet-toggle"
            role="button"
            tabIndex={0}
            aria-label="Panneau d’informations de la course, faites glisser pour modifier sa hauteur"
            aria-expanded={isDetailsExpanded}
            aria-controls="active-ride-details-content"
            onKeyDown={handleSheetKeyDown}
            onPointerDown={handleSheetPointerDown}
            onPointerMove={handleSheetPointerMove}
            onPointerUp={finishSheetDrag}
            onPointerCancel={finishSheetDrag}
          >
            <span className="active-ride-sheet-grip" aria-hidden="true" />
          </div>
          <div
            className="active-ride-details-content"
            id="active-ride-details-content"
            aria-hidden={!isDetailsExpanded}
            inert={!isDetailsExpanded}
          >
            <div className="active-ride-section">
              <div className="active-ride-section-header">
                <div>
                  <h2 className="panel-title">Course en cours</h2>
                  <p className="active-ride-reference">{ride.data.reference}</p>
                </div>
                <span className="status-badge is-online">
                  <span className="status-dot" />
                  Active
                </span>
              </div>
              <h3 className="active-ride-section-title" id="route-title">Trajet</h3>
              <RouteOverview ride={ride.data} />
              <TripStats
                distanceKm={ride.data.distance_reelle_km ?? ride.data.distance_estimee_km}
                durationMin={ride.data.duree_reelle_minutes ?? ride.data.duree_estimee_minutes}
                amount={ride.data.prix_estime}
              />
            </div>

            <div className="active-ride-divider" />

            <div className="active-ride-section active-ride-passenger" aria-labelledby="passenger-title">
              <h3 className="active-ride-section-title" id="passenger-title">
                <icons.user size={17} />
                Passager
              </h3>
              <InfoList
                items={[
                  { label: 'Nom complet', value: passengerName },
                  { label: 'Téléphone', value: passenger.telephone ?? 'Non communiqué' },
                  { label: 'E-mail', value: passenger.email ?? 'Non communiqué' },
                ]}
              />
            </div>

            <div className="active-ride-divider active-ride-desktop-divider" />

            <div className="active-ride-section active-ride-geolocation" aria-labelledby="geolocation-title">
              <h3 className="active-ride-section-title" id="geolocation-title">
                <icons.pin size={17} />
                Géolocalisation
              </h3>
              <InfoList
                items={[
                  { label: 'Statut de la position', value: 'Indisponible (mode démo)' },
                  { label: 'Précision', value: 'Indisponible' },
                  { label: 'Dernière mise à jour', value: 'Indisponible' },
                  { label: 'Vitesse', value: 'Indisponible' },
                ]}
              />
              <div className="active-ride-coordinates">
                <h4>Coordonnées du trajet</h4>
                <div>
                  <span>Départ</span>
                  <span>Lat. {formatCoordinate(ride.data.latitude_depart)}</span>
                  <span>Long. {formatCoordinate(ride.data.longitude_depart)}</span>
                </div>
                <div>
                  <span>Destination</span>
                  <span>Lat. {formatCoordinate(ride.data.latitude_destination)}</span>
                  <span>Long. {formatCoordinate(ride.data.longitude_destination)}</span>
                </div>
              </div>
              <button type="button" className="button button-secondary active-ride-recenter" onClick={handleRecenter}>
                <icons.pin size={17} />
                Recentrer sur ma position
              </button>
            </div>

            <div className="ride-actions active-ride-actions active-ride-desktop-actions">
              {actions.length === 0 && <p className="state-note">Aucune action disponible pour le moment.</p>}
              {actions.map((action) => (
                <button
                  key={action}
                  type="button"
                  className="button button-primary"
                  onClick={() => handleAction(action)}
                  disabled={isBusy}
                >
                  {pendingAction === action ? 'Mise à jour…' : RIDE_ACTION_LABELS[action]}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="ride-support-actions">
        <p className="ride-help">
          Un problème pendant la course ? <DriverLink to={DRIVER_PATHS.support}>Contacter l'assistance</DriverLink>
        </p>
        <div className="ride-secondary-actions">
          <button type="button" className="button button-secondary" onClick={() => setIncidentOpen(true)}>
            Signaler un incident
          </button>
          <button type="button" className="button button-danger" onClick={() => setCancelOpen(true)}>
            Annuler la course
          </button>
        </div>
      </div>

      <Modal open={cancelOpen} title="Annuler cette course" onClose={() => setCancelOpen(false)}>
        <form
          className="modal-form"
          onSubmit={(event) => {
            event.preventDefault()
            handleCancel()
          }}
        >
          <label>
            Motif d’annulation
            <select value={cancelMotif} onChange={(event) => setCancelMotif(event.target.value)} required>
              <option value="">Sélectionner un motif</option>
              <option value="Passager introuvable">Passager introuvable</option>
              <option value="Situation de sécurité">Situation de sécurité</option>
              <option value="Problème technique du véhicule">Problème technique du véhicule</option>
              <option value="Impossibilité d’effectuer la course">Impossibilité d’effectuer la course</option>
            </select>
          </label>
          <p className="modal-warning">Cette action mettra fin à la course et enregistrera son statut comme annulée.</p>
          <div className="modal-actions">
            <button type="button" className="button button-secondary" onClick={() => setCancelOpen(false)}>
              Retour
            </button>
            <button type="submit" className="button button-danger" disabled={modalSubmitting}>
              {modalSubmitting ? 'Annulation…' : 'Confirmer l’annulation'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal open={incidentOpen} title="Signaler un incident" onClose={() => setIncidentOpen(false)}>
        <form className="modal-form" onSubmit={handleIncident}>
          <label>
            Sujet
            <input
              value={incidentForm.sujet}
              onChange={(event) => setIncidentForm((current) => ({ ...current, sujet: event.target.value }))}
              required
            />
          </label>
          <label>
            Priorité
            <select
              value={incidentForm.priorite}
              onChange={(event) => setIncidentForm((current) => ({ ...current, priorite: event.target.value }))}
            >
              <option value="BASSE">Basse</option>
              <option value="NORMALE">Normale</option>
              <option value="HAUTE">Haute</option>
              <option value="URGENTE">Urgente</option>
            </select>
          </label>
          <label>
            Description
            <textarea
              rows="5"
              value={incidentForm.description}
              onChange={(event) => setIncidentForm((current) => ({ ...current, description: event.target.value }))}
              required
            />
          </label>
          <div className="modal-actions">
            <button type="button" className="button button-secondary" onClick={() => setIncidentOpen(false)}>
              Retour
            </button>
            <button type="submit" className="button button-primary" disabled={modalSubmitting}>
              {modalSubmitting ? 'Envoi…' : 'Envoyer l’incident'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default ActiveRidePage
