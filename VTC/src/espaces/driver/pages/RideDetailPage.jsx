import { useCallback } from 'react'
import DriverLink from '../components/DriverLink.jsx'
import { icons } from '../icons.js'
import InfoList from '../components/InfoList.jsx'
import RideStatusChip from '../components/RideStatusChip.jsx'
import StatePanel from '../components/StatePanel.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { DRIVER_PATHS } from '../navigation.js'
import { getRideDetail } from '../services/driverService.js'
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
  const ride = useAsync(fetchRide)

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
    </div>
  )
}

export default RideDetailPage
