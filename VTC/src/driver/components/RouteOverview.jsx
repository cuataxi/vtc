import { getStepIndex } from '../utils/rideFlow.js'
import { icons } from '../icons.js'

// Schéma du trajet, sans position réelle : la carte dépend du service cartographique à choisir
export default function RouteOverview({ ride }) {
  const currentIndex = getStepIndex(ride.statut)
  const pickupReached = currentIndex >= getStepIndex('CHAUFFEUR_ARRIVE')
  const toDestination = currentIndex >= getStepIndex('EN_COURS')

  return (
    <div className="route-overview">
      <div className={`route-point${pickupReached ? ' is-reached' : ''}`}>
        <span className="route-marker">
          <icons.pin size={18} />
        </span>
        <div>
          <span className="request-label">Prise en charge</span>
          <span className="request-address">{ride.adresse_depart}</span>
        </div>
      </div>
      <span className={`route-line${toDestination ? ' is-active' : ''}`} aria-hidden="true" />
      <div className="route-point">
        <span className="route-marker">
          <icons.flag size={18} />
        </span>
        <div>
          <span className="request-label">Destination</span>
          <span className="request-address">{ride.adresse_destination ?? 'Non communiquée'}</span>
        </div>
      </div>
    </div>
  )
}
