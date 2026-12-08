import { useCallback, useMemo, useRef, useState } from 'react'
import { getDriverContext, updateAvailability } from '../services/driverService.js'
import { getErrorMessage, MESSAGES } from '../utils/messages.js'
import { DriverContext } from './driverContext.js'
import { useAsync } from './useAsync.js'

export default function DriverProvider({ children }) {
  const session = useAsync(getDriverContext)
  const [confirmedStatus, setConfirmedStatus] = useState(null)
  const [isChangingAvailability, setIsChangingAvailability] = useState(false)
  const changeInProgress = useRef(false)

  const driver = session.data?.driver ?? null
  const availabilityStatus = confirmedStatus ?? session.data?.availabilityStatus ?? 'offline'
  const canGoOnline = driver?.accountStatus === 'active'

  // Le statut affiché n'est mis à jour qu'après la réponse du service
  const changeAvailability = useCallback(async (targetStatus) => {
    if (changeInProgress.current) {
      return { ok: false, message: MESSAGES.temporaryProblem }
    }

    changeInProgress.current = true
    setIsChangingAvailability(true)

    try {
      const response = await updateAvailability(targetStatus)
      setConfirmedStatus(response.availabilityStatus)

      return {
        ok: true,
        message: response.availabilityStatus === 'online' ? MESSAGES.nowOnline : MESSAGES.nowOffline,
      }
    } catch (error) {
      console.error('Changement de disponibilité impossible', error)
      return { ok: false, message: getErrorMessage(error) }
    } finally {
      changeInProgress.current = false
      setIsChangingAvailability(false)
    }
  }, [])

  const value = useMemo(
    () => ({
      status: session.status === 'success' ? 'ready' : session.status,
      driver,
      availabilityStatus,
      isOnline: availabilityStatus === 'online',
      canGoOnline,
      isChangingAvailability,
      changeAvailability,
      reloadSession: session.reload,
    }),
    [session.status, session.reload, driver, availabilityStatus, canGoOnline, isChangingAvailability, changeAvailability],
  )

  return <DriverContext.Provider value={value}>{children}</DriverContext.Provider>
}
