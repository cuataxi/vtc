import { useState } from 'react'
import { useDriver } from '../hooks/useDriver.js'
import { MESSAGES } from '../utils/messages.js'
import { icons } from '../icons.js'
import AvailabilityBadge from './AvailabilityBadge.jsx'
import FeedbackMessage from './FeedbackMessage.jsx'
import StatePanel from './StatePanel.jsx'

export default function AvailabilityControl() {
  const { status, isOnline, canGoOnline, isChangingAvailability, changeAvailability, reloadSession } =
    useDriver()
  const [feedback, setFeedback] = useState(null)

  async function handleToggle() {
    setFeedback(null)
    const result = await changeAvailability(isOnline ? 'offline' : 'online')
    setFeedback({ type: result.ok ? 'success' : 'error', message: result.message })
  }

  if (status === 'loading') {
    return <StatePanel icon="clock" title="Chargement de votre statut…" loading />
  }

  if (status === 'error') {
    return (
      <StatePanel icon="alert" title={MESSAGES.temporaryProblem}>
        <button type="button" className="button button-primary placeholder-button" onClick={reloadSession}>
          Réessayer
        </button>
      </StatePanel>
    )
  }

  const blocked = !isOnline && !canGoOnline

  let buttonLabel = isOnline ? 'Passer hors ligne' : 'Passer en ligne'
  if (isChangingAvailability) {
    buttonLabel = 'Mise à jour…'
  }

  return (
    <>
      <section className="panel availability-panel" aria-label="Disponibilité">
        <div className="availability-info">
          <AvailabilityBadge status={isOnline ? 'online' : 'offline'} />
          <h2>{isOnline ? 'Vous êtes en ligne' : 'Vous êtes hors ligne'}</h2>
          <p>
            {isOnline
              ? 'Vous pouvez recevoir des demandes de courses.'
              : 'Passez en ligne pour recevoir des demandes de courses.'}
          </p>
        </div>
        <button
          type="button"
          className={`button ${isOnline ? 'button-secondary' : 'button-primary'}`}
          onClick={handleToggle}
          disabled={isChangingAvailability || blocked}
        >
          <icons.power size={20} />
          {buttonLabel}
        </button>
      </section>
      {blocked && <FeedbackMessage type="warning">{MESSAGES.availabilityNotAllowed}</FeedbackMessage>}
      {feedback && <FeedbackMessage type={feedback.type}>{feedback.message}</FeedbackMessage>}
    </>
  )
}
