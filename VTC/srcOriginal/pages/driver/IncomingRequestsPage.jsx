import { useState } from 'react'
import DriverLink from '../../driver/components/DriverLink.jsx'
import FeedbackMessage from '../../driver/components/FeedbackMessage.jsx'
import RequestsList from '../../driver/components/RequestsList.jsx'
import StatePanel from '../../driver/components/StatePanel.jsx'
import { useDriver } from '../../driver/hooks/useDriver.js'
import { DRIVER_PATHS } from '../../driver/navigation.js'
import { MESSAGES } from '../../driver/utils/messages.js'

function IncomingRequestsPage() {
  const { status, isOnline, canGoOnline, isChangingAvailability, changeAvailability, reloadSession } =
    useDriver()
  const [feedback, setFeedback] = useState(null)

  async function handleGoOnline() {
    setFeedback(null)
    const result = await changeAvailability('online')
    setFeedback({ type: result.ok ? 'success' : 'error', message: result.message })
  }

  let content

  if (status === 'loading') {
    content = <StatePanel icon="clock" title="Chargement de votre statut…" loading />
  } else if (status === 'error') {
    content = (
      <StatePanel icon="alert" title={MESSAGES.temporaryProblem}>
        <button type="button" className="button button-primary placeholder-button" onClick={reloadSession}>
          Réessayer
        </button>
      </StatePanel>
    )
  } else if (!isOnline) {
    content = (
      <StatePanel
        icon="power"
        title="Vous êtes hors ligne"
        message="Passez en ligne pour recevoir des demandes de courses."
      >
        <button
          type="button"
          className="button button-primary placeholder-button"
          onClick={handleGoOnline}
          disabled={isChangingAvailability || !canGoOnline}
        >
          {isChangingAvailability ? 'Mise à jour…' : 'Passer en ligne'}
        </button>
        {!canGoOnline && <p className="state-note">{MESSAGES.availabilityNotAllowed}</p>}
      </StatePanel>
    )
  } else {
    content = <RequestsList onFeedback={setFeedback} />
  }

  return (
    <>
      {feedback && (
        <FeedbackMessage type={feedback.type}>
          {feedback.showRideLink ? (
            <span className="feedback-row">
              <span>{feedback.message}</span>
              <DriverLink to={DRIVER_PATHS.activeRide}>Voir la course</DriverLink>
            </span>
          ) : (
            feedback.message
          )}
        </FeedbackMessage>
      )}
      {content}
    </>
  )
}

export default IncomingRequestsPage
