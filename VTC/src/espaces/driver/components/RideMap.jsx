import routeMap from '../../../assets/route-map-demo.svg'
import { icons } from '../icons.js'
import { formatDuration } from '../utils/format.js'

export default function RideMap({ ride }) {
  const estimatedDuration = ride.duree_reelle_minutes ?? ride.duree_estimee_minutes

  return (
    <section className="ride-map" aria-labelledby="map-title">
      <div className="ride-map-heading">
        <div>
          <h2 className="panel-title" id="map-title">Carte et itinéraire</h2>
          <p>Suivez le trajet de votre course.</p>
        </div>
        <span className="demo-map-badge">Mode démo</span>
      </div>
      <div className="ride-map-canvas">
        <img
          src={routeMap}
          alt={`Itinéraire entre ${ride.adresse_depart} et ${ride.adresse_destination ?? 'la destination'}`}
        />
        <div className="ride-map-top-overlays">
          <span className="map-floating-chip">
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
      </div>
    </section>
  )
}
