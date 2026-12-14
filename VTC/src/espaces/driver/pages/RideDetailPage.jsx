import { useCallback, useState } from 'react'
import DriverLink from '../components/DriverLink.jsx'
import { icons } from '../icons.js'
import InfoList from '../components/InfoList.jsx'
import FeedbackMessage from '../components/FeedbackMessage.jsx'
import RideStatusChip from '../components/RideStatusChip.jsx'
import StatePanel from '../components/StatePanel.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { DRIVER_PATHS } from '../navigation.js'
import { getRideDetail, getRideEvaluation, submitRideEvaluation } from '../services/driverService.js'
import { formatAmount, formatDateTime, formatDistance, formatDuration } from '../utils/format.js'
import { MESSAGES } from '../utils/messages.js'

function BackLink() {
  return (
    <DriverLink className="text-link back-link" to={DRIVER_PATHS.history}>
      <icons.chevron size={16} />
      Retour à l'historique
    </DriverLink>
  )
}

function RideDetailPage({ rideId }) {
  const fetchRide = useCallback(() => getRideDetail(rideId), [rideId])
  const fetchEvaluation = useCallback(() => getRideEvaluation(rideId), [rideId])
  const ride = useAsync(fetchRide)
  const evaluation = useAsync(fetchEvaluation)
  const [rating, setRating] = useState(0)
  const [ratingSubmitting, setRatingSubmitting] = useState(false)
  const [ratingFeedback, setRatingFeedback] = useState(null)

  async function handleRatingSubmit(event) {
    event.preventDefault()
    if (!rating) return
    setRatingSubmitting(true)
    setRatingFeedback(null)
    try {
      await submitRideEvaluation(rideId, rating)
      evaluation.reload()
      setRatingFeedback({ type: 'success', message: 'Évaluation enregistrée.' })
    } catch (error) {
      console.error('Évaluation impossible', error)
      setRatingFeedback({
        type: 'error',
        message: error?.code === 'action_not_allowed'
          ? 'Cette course ne peut plus être évaluée.'
          : 'Impossible d’enregistrer l’évaluation.',
      })
    } finally {
      setRatingSubmitting(false)
    }
  }

  if (ride.status === 'loading') {
    return <StatePanel icon="clock" title="Chargement de la course…" loading />
  }

  if (ride.status === 'error') {
    const notFound = ride.error?.code === 'not_found'

    return (
      <>
        <BackLink />
        <StatePanel icon="alert" title={notFound ? MESSAGES.rideNotFound : MESSAGES.temporaryProblem}>
          {!notFound && (
            <button type="button" className="button button-primary placeholder-button" onClick={ride.reload}>
              Réessayer
            </button>
          )}
        </StatePanel>
      </>
    )
  }

  const { data } = ride

  return (
    <div className="page-stack">
      <BackLink />
      <section className="panel" aria-labelledby="ride-detail-title">
        <div className="detail-header">
          <h2 className="panel-title" id="ride-detail-title">
            {data.adresse_depart} → {data.adresse_destination ?? 'Destination non communiquée'}
          </h2>
          <RideStatusChip status={data.statut} />
        </div>
        <InfoList
          items={[
            { label: 'Date et heure', value: formatDateTime(data.date_fin_course ?? data.date_creation) },
            { label: 'Prise en charge', value: data.adresse_depart },
            { label: 'Destination', value: data.adresse_destination ?? 'Non communiquée' },
            { label: 'Distance', value: formatDistance(data.distance_reelle_km) },
            { label: 'Durée', value: formatDuration(data.duree_reelle_minutes) },
            { label: 'Montant', value: formatAmount(data.prix_final) },
          ]}
        />
      </section>

      {data.statut === 'TERMINEE' && (
        <section className="panel" aria-labelledby="rating-title">
          <h2 className="panel-title" id="rating-title">Évaluation du client</h2>
          {ratingFeedback && (
            <FeedbackMessage type={ratingFeedback.type}>{ratingFeedback.message}</FeedbackMessage>
          )}
          {evaluation.status === 'loading' ? (
            <p className="state-note">Chargement de l’évaluation…</p>
          ) : evaluation.data ? (
            <div className="rating-summary" aria-label={`Note de ${evaluation.data.note} sur 5`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={star <= evaluation.data.note ? 'is-selected' : ''}>★</span>
              ))}
              <strong>{evaluation.data.note}/5</strong>
            </div>
          ) : (
            <form className="rating-form" onSubmit={handleRatingSubmit}>
              <div className="rating-stars" role="radiogroup" aria-label="Note de 1 à 5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={rating === star}
                    key={star}
                    className={star <= rating ? 'is-selected' : ''}
                    onClick={() => setRating(star)}
                    aria-label={`${star} étoile${star > 1 ? 's' : ''}`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <button type="submit" className="button button-primary" disabled={!rating || ratingSubmitting}>
                {ratingSubmitting ? 'Enregistrement…' : 'Enregistrer la note'}
              </button>
            </form>
          )}
        </section>
      )}

      <section className="panel ride-detail-support">
        <div>
          <h2 className="panel-title">Besoin d’assistance ?</h2>
          <p>Cette course peut être ajoutée comme référence à une réclamation.</p>
        </div>
        <DriverLink
          className="button button-secondary"
          to={`${DRIVER_PATHS.support}?course=${encodeURIComponent(rideId)}`}
        >
          Signaler un problème
        </DriverLink>
      </section>
    </div>
  )
}

export default RideDetailPage
