import { useRef, useState } from 'react'
import { useAsync } from '../hooks/useAsync.js'
import { acceptRequest, getIncomingRequests, refuseRequest } from '../services/driverService.js'
import { getErrorMessage, MESSAGES } from '../utils/messages.js'
import { icons } from '../icons.js'
import RequestCard from './RequestCard.jsx'
import StatePanel from './StatePanel.jsx'

const WARNING_CODES = ['unavailable', 'active_ride_exists']

// Affichée uniquement quand le chauffeur est en ligne : la liste est rechargée à chaque passage en ligne
export default function RequestsList({ onFeedback }) {
  const requests = useAsync(getIncomingRequests)
  const [pendingAction, setPendingAction] = useState(null)
  const actionInProgress = useRef(false)

  async function handleAnswer(requestId, type) {
    if (actionInProgress.current) {
      return
    }

    actionInProgress.current = true
    setPendingAction({ requestId, type })
    onFeedback(null)

    try {
      if (type === 'accept') {
        await acceptRequest(requestId)
        onFeedback({ type: 'success', message: MESSAGES.requestAccepted, showRideLink: true })
      } else {
        await refuseRequest(requestId)
        onFeedback({ type: 'info', message: MESSAGES.requestRefused })
      }
    } catch (error) {
      console.error('Réponse à la demande impossible', error)
      onFeedback({
        type: WARNING_CODES.includes(error.code) ? 'warning' : 'error',
        message: getErrorMessage(error),
      })
    } finally {
      actionInProgress.current = false
      setPendingAction(null)
      requests.reload()
    }
  }

  const isLoading = requests.status === 'loading'

  return (
    <section className="content-section is-first" aria-labelledby="requests-title">
      <div className="section-heading">
        <div className="section-title">
          <icons.inbox size={34} />
          <h2 id="requests-title">Demandes proposées</h2>
        </div>
        <button
          type="button"
          className="text-link"
          onClick={requests.reload}
          disabled={isLoading || pendingAction !== null}
        >
          <icons.refresh size={16} />
          Actualiser
        </button>
      </div>

      {isLoading && !requests.data && (
        <StatePanel icon="clock" title="Chargement des demandes…" loading />
      )}

      {requests.status === 'error' && (
        <StatePanel icon="alert" title={MESSAGES.temporaryProblem}>
          <button type="button" className="button button-primary placeholder-button" onClick={requests.reload}>
            Réessayer
          </button>
        </StatePanel>
      )}

      {requests.data?.length === 0 && (
        <StatePanel icon="inbox" title={MESSAGES.noRequest} message={MESSAGES.waitingForRequest} />
      )}

      {requests.data?.length > 0 && (
        <div className="request-list" aria-busy={isLoading}>
          {requests.data.map((request) => (
            <RequestCard
              key={request.id_demande}
              request={request}
              pendingType={pendingAction?.requestId === request.id_demande ? pendingAction.type : null}
              disabled={pendingAction !== null || isLoading}
              onAccept={(id) => handleAnswer(id, 'accept')}
              onRefuse={(id) => handleAnswer(id, 'refuse')}
            />
          ))}
        </div>
      )}
    </section>
  )
}
