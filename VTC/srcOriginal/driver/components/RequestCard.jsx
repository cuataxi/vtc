import { formatAmount, formatDistance, formatDuration } from '../utils/format.js'
import Icon from './Icon.jsx'

export default function RequestCard({ request, pendingType, disabled, onAccept, onRefuse }) {
  return (
    <article className="panel request-card">
      <div className="request-route">
        <div className="request-place">
          <span className="is-pickup">
            <Icon name="pin" />
          </span>
          <div>
            <span className="request-label">Prise en charge</span>
            <span className="request-address">{request.pickupAddress}</span>
          </div>
        </div>
        <div className="request-place">
          <span className="is-destination">
            <Icon name="flag" />
          </span>
          <div>
            <span className="request-label">Destination</span>
            <span className="request-address">
              {request.destinationAddress ?? 'Non communiquée'}
            </span>
          </div>
        </div>
      </div>

      <dl className="request-stats">
        <div className="request-stat">
          <dt>Distance</dt>
          <dd>{formatDistance(request.distanceKm)}</dd>
        </div>
        <div className="request-stat">
          <dt>Durée</dt>
          <dd>{formatDuration(request.durationMin)}</dd>
        </div>
        <div className="request-stat">
          <dt>Estimation</dt>
          <dd>{formatAmount(request.estimatedFare)}</dd>
        </div>
      </dl>

      <div className="request-actions">
        <button
          type="button"
          className="button button-secondary"
          onClick={() => onRefuse(request.id)}
          disabled={disabled}
          aria-label={`Refuser la demande depuis ${request.pickupAddress}`}
        >
          {pendingType === 'refuse' ? 'Refus…' : 'Refuser'}
        </button>
        <button
          type="button"
          className="button button-primary"
          onClick={() => onAccept(request.id)}
          disabled={disabled}
          aria-label={`Accepter la demande depuis ${request.pickupAddress}`}
        >
          {pendingType === 'accept' ? 'Acceptation…' : 'Accepter'}
        </button>
      </div>
    </article>
  )
}
