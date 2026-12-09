import { icons } from '../icons.js'
import TripStats from './TripStats.jsx'

export default function RequestCard({ request, pendingType, disabled, onAccept, onRefuse }) {
  return (
    <article className="panel request-card">
      <div className="request-route">
        <div className="request-place">
          <span className="is-pickup">
            <icons.pin size={22} />
          </span>
          <div>
            <span className="request-label">Prise en charge</span>
            <span className="request-address">{request.adresse_depart}</span>
          </div>
        </div>
        <div className="request-place">
          <span className="is-destination">
            <icons.flag size={22} />
          </span>
          <div>
            <span className="request-label">Destination</span>
            <span className="request-address">
              {request.adresse_destination ?? 'Non communiquée'}
            </span>
          </div>
        </div>
      </div>

      <TripStats
        distanceKm={request.distance_estimee_km}
        durationMin={request.duree_estimee_minutes}
        amount={request.prix_estime}
      />

      <div className="request-actions">
        <button
          type="button"
          className="button button-secondary"
          onClick={() => onRefuse(request.id_demande)}
          disabled={disabled}
          aria-label={`Refuser la demande depuis ${request.adresse_depart}`}
        >
          {pendingType === 'refuse' ? 'Refus…' : 'Refuser'}
        </button>
        <button
          type="button"
          className="button button-primary"
          onClick={() => onAccept(request.id_demande)}
          disabled={disabled}
          aria-label={`Accepter la demande depuis ${request.adresse_depart}`}
        >
          {pendingType === 'accept' ? 'Acceptation…' : 'Accepter'}
        </button>
      </div>
    </article>
  )
}
