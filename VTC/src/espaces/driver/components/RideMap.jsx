import routeMap from '../../../assets/route-map-demo.svg'
import { icons } from '../icons.js'
import { formatDuration } from '../utils/format.js'

export default function RideMap({ ride, zoom, onZoomChange, onRecenter }) {
  const estimatedDuration = ride.duree_reelle_minutes ?? ride.duree_estimee_minutes

  return (
    <section className="ride-map" aria-label="Carte du trajet">
      <div className="ride-map-canvas" style={{ '--ride-map-zoom': zoom }}>
        <img
          src={routeMap}
          alt={`Itinéraire entre ${ride.adresse_depart} et ${ride.adresse_destination ?? 'la destination'}`}
        />
        <div className="ride-map-top-overlays">
          <span className="map-floating-chip map-location-status">
            <icons.pin size={15} />
            Position chauffeur indisponible
          </span>
          <span className="map-floating-chip map-mobile-status">
            <span className="status-dot" />
            Course active
          </span>
          {estimatedDuration != null && (
            <span className="map-floating-chip">
              <icons.clock size={15} />
              {formatDuration(estimatedDuration)} estimées
            </span>
          )}
        </div>
        <div className="ride-map-addresses" aria-label="Adresses du trajet">
          <span><strong>Départ</strong>{ride.adresse_depart}</span>
          <span><strong>Arrivée</strong>{ride.adresse_destination ?? 'Destination non communiquée'}</span>
        </div>
        <div className="ride-map-controls" aria-label="Contrôles de la carte">
          <button type="button" aria-label="Zoomer" onClick={() => onZoomChange(Math.min(zoom + 0.15, 1.6))}>
            +
          </button>
          <button type="button" aria-label="Dézoomer" onClick={() => onZoomChange(Math.max(zoom - 0.15, 0.85))}>
            −
          </button>
          <button type="button" aria-label="Recentrer la carte" onClick={onRecenter}>
            <span aria-hidden="true">◎</span>
          </button>
        </div>
      </div>
    </section>
  )
}
