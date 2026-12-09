import { useCallback } from 'react'
import DriverLink from '../../driver/components/DriverLink.jsx'
import Icon from '../../driver/components/Icon.jsx'
import InfoList from '../../driver/components/InfoList.jsx'
import RideStatusChip from '../../driver/components/RideStatusChip.jsx'
import StatePanel from '../../driver/components/StatePanel.jsx'
import { useAsync } from '../../driver/hooks/useAsync.js'
import { DRIVER_PATHS } from '../../driver/navigation.js'
import { getRideDetail } from '../../driver/services/driverService.js'
import { formatAmount, formatDateTime, formatDistance, formatDuration } from '../../driver/utils/format.js'
import { MESSAGES } from '../../driver/utils/messages.js'

function BackLink() {
  return (
    <DriverLink className="text-link back-link" to={DRIVER_PATHS.history}>
      <Icon name="chevron" size={16} />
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
            {data.pickupAddress} → {data.destinationAddress ?? 'Destination non communiquée'}
          </h2>
          <RideStatusChip status={data.status} />
        </div>
        <InfoList
          items={[
            { label: 'Date et heure', value: formatDateTime(data.startedAt) },
            { label: 'Prise en charge', value: data.pickupAddress },
            { label: 'Destination', value: data.destinationAddress ?? 'Non communiquée' },
            { label: 'Distance', value: formatDistance(data.distanceKm) },
            { label: 'Durée', value: formatDuration(data.durationMin) },
            { label: 'Montant', value: formatAmount(data.amount) },
          ]}
        />
      </section>
    </div>
  )
}

export default RideDetailPage
