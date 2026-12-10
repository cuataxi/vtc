import { useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_THEME_COLOR,
  LANGUAGES,
  PREFERENCE_TEXT,
  PREFERENCES_VERSION,
  STORAGE_KEY,
  THEME_COLORS,
} from './preferences.js'
import { PreferencesContext } from './preferencesContext.js'

function isValidHexColor(color) {
  return typeof color === 'string' && /^#[\da-f]{6}$/i.test(color)
}

function readPreferences() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return {
        color: DEFAULT_THEME_COLOR,
        colorMode: 'preset',
        customColor: null,
        mode: 'light',
        language: 'fr',
      }
    }

    const preferences = JSON.parse(stored)
    const color =
      (preferences.version === undefined || preferences.version === null) &&
      preferences.color === '#2563EB'
        ? DEFAULT_THEME_COLOR
        : preferences.color
    const colorMode =
      isValidHexColor(color) &&
      (preferences.colorMode === 'custom' ||
        ((preferences.colorMode === undefined || preferences.colorMode === null) &&
          !THEME_COLORS.some(({ value }) => value === color)))
        ? 'custom'
        : 'preset'
    const customColor = isValidHexColor(preferences.customColor)
      ? preferences.customColor
      : colorMode === 'custom' && isValidHexColor(color)
        ? color
        : null
    return {
      color: isValidHexColor(color) ? color : DEFAULT_THEME_COLOR,
      colorMode,
      customColor,
      mode: preferences.mode === 'dark' ? 'dark' : 'light',
      language: LANGUAGES.some(({ value }) => value === preferences.language)
        ? preferences.language
        : 'fr',
    }
  } catch (error) {
    console.error('Impossible de lire les préférences enregistrées', error)
    return {
      color: DEFAULT_THEME_COLOR,
      colorMode: 'preset',
      customColor: null,
      mode: 'light',
      language: 'fr',
    }
  }
}

export default function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(readPreferences)

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--primary', preferences.color)
    root.style.setProperty(
      '--primary-dark',
      preferences.color === DEFAULT_THEME_COLOR
        ? '#e99d00'
        : `color-mix(in srgb, ${preferences.color} 86%, black)`,
    )
    root.dataset.theme = preferences.mode
    root.lang = preferences.language
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...preferences, version: PREFERENCES_VERSION }),
      )
    } catch (error) {
      console.error('Impossible d’enregistrer les préférences', error)
    }
  }, [preferences])

  const value = useMemo(
    () => ({
      ...preferences,
      setColor: (color) =>
        setPreferences((current) => ({ ...current, color, colorMode: 'preset' })),
      setCustomColor: (color) =>
        setPreferences((current) => ({
          ...current,
          color,
          colorMode: 'custom',
          customColor: color,
        })),
      setMode: (mode) => setPreferences((current) => ({ ...current, mode })),
      setLanguage: (language) => setPreferences((current) => ({ ...current, language })),
      text: PREFERENCE_TEXT[preferences.language],
    }),
    [preferences],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}
