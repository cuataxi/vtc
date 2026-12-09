import { useRef, useState } from 'react'
import DriverLink from '../../driver/components/DriverLink.jsx'
import FeedbackMessage from '../../driver/components/FeedbackMessage.jsx'
import { icons } from '../../driver/icons.js'
import InfoList from '../../driver/components/InfoList.jsx'
import RideProgress from '../../driver/components/RideProgress.jsx'
import RouteOverview from '../../driver/components/RouteOverview.jsx'
import StatePanel from '../../driver/components/StatePanel.jsx'
import TripStats from '../../driver/components/TripStats.jsx'
import { useAsync } from '../../driver/hooks/useAsync.js'
import { DRIVER_PATHS } from '../../driver/navigation.js'
import { advanceRide, getActiveRide } from '../../driver/services/driverService.js'
import { getErrorMessage, MESSAGES } from '../../driver/utils/messages.js'
import { getStepLabel, RIDE_ACTION_LABELS } from '../../driver/utils/rideFlow.js'

function ActiveRidePage() {
  const ride = useAsync(getActiveRide)
  const [feedback, setFeedback] = useState(null)
  const [pendingAction, setPendingAction] = useState(null)
  const actionInProgress = useRef(false)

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

  return (
    <div className="page-stack">
      {feedbackMessage}

      <section className="panel" aria-labelledby="progress-title">
        <h2 className="panel-title" id="progress-title">
          Progression de la course
        </h2>
        <RideProgress status={ride.data.statut} />
        <div className="ride-actions">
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

      <div className="ride-grid">
        <section className="panel" aria-labelledby="route-title">
          <h2 className="panel-title" id="route-title">
            Trajet
          </h2>
          <RouteOverview ride={ride.data} />
          <TripStats
            distanceKm={ride.data.distance_reelle_km ?? ride.data.distance_estimee_km}
            durationMin={ride.data.duree_reelle_minutes ?? ride.data.duree_estimee_minutes}
            amount={ride.data.prix_estime}
          />
        </section>

        <div className="page-stack">
          <section className="panel" aria-labelledby="passenger-title">
            <h2 className="panel-title" id="passenger-title">
              Passager
            </h2>
            <InfoList items={[{ label: 'Prénom', value: ride.data.prenom_passager }]} />
          </section>

          <section className="panel map-placeholder" aria-labelledby="map-title">
            <icons.pin size={28} />
            <h2 className="panel-title" id="map-title">
              Carte
            </h2>
            <p>La carte et l'itinéraire seront affichés lorsque le service cartographique sera configuré.</p>
          </section>
        </div>
      </div>

      <p className="ride-help">
        Un problème pendant la course ? <DriverLink to={DRIVER_PATHS.support}>Contacter l'assistance</DriverLink>
      </p>
    </div>
  )
}

export default ActiveRidePage
