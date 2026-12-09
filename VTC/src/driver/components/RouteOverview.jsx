import { getStepIndex } from '../utils/rideFlow.js'
import Icon from './Icon.jsx'

// Schéma du trajet, sans position réelle : la carte dépend du service cartographique à choisir
export default function RouteOverview({ ride }) {
  const currentIndex = getStepIndex(ride.status)
  const pickupReached = currentIndex >= getStepIndex('arrived')
  const toDestination = currentIndex >= getStepIndex('passenger_on_board')

  return (
    <div className="route-overview">
      <div className={`route-point${pickupReached ? ' is-reached' : ''}`}>
        <span className="route-marker">
          <Icon name="pin" size={18} />
        </span>
        <div>
          <span className="request-label">Prise en charge</span>
          <span className="request-address">{ride.pickupAddress}</span>
        </div>
      </div>
      <span className={`route-line${toDestination ? ' is-active' : ''}`} aria-hidden="true" />
      <div className="route-point">
        <span className="route-marker">
          <Icon name="flag" size={18} />
        </span>
        <div>
          <span className="request-label">Destination</span>
          <span className="request-address">{ride.destinationAddress ?? 'Non communiquée'}</span>
        </div>
      </div>
    </div>
  )
}
