import { useContext } from 'react'
import { PreferencesContext } from './preferencesContext.js'

export function usePreferences() {
  const preferences = useContext(PreferencesContext)
  if (!preferences) {
    throw new Error('usePreferences doit être utilisé dans PreferencesProvider')
  }
  return preferences
}
