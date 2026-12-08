import { useContext } from 'react'
import { DriverContext } from './driverContext.js'

export function useDriver() {
  const value = useContext(DriverContext)

  if (!value) {
    throw new Error('useDriver doit être utilisé dans DriverProvider')
  }

  return value
}
