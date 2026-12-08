import { useState } from 'react'

const STORAGE_ERROR =
  'Le navigateur n’a pas pu enregistrer ces données. Elles risquent de réapparaître après rechargement.'
const INVALID_DATA_ERROR =
  'Les données de démonstration enregistrées sont illisibles. Vous pouvez recharger les exemples.'

function initializeDemoData(storageKey, initialData) {
  let storedData

  try {
    storedData = window.localStorage.getItem(storageKey)
  } catch {
    return { items: initialData, message: '', error: STORAGE_ERROR }
  }

  if (storedData !== null) {
    try {
      const items = JSON.parse(storedData)
      return Array.isArray(items)
        ? { items, message: '', error: '' }
        : { items: [], message: '', error: INVALID_DATA_ERROR }
    } catch {
      return { items: [], message: '', error: INVALID_DATA_ERROR }
    }
  }

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(initialData))
    return { items: initialData, message: '', error: '' }
  } catch {
    return { items: initialData, message: '', error: STORAGE_ERROR }
  }
}

export default function useAdminDemoData(storageKey, initialData) {
  const [state, setState] = useState(() => initializeDemoData(storageKey, initialData))

  function save(items, message) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items))
      setState({ items, message, error: '' })
    } catch {
      setState((current) => ({ ...current, error: STORAGE_ERROR }))
    }
  }

  return {
    ...state,
    clear: () => save([], 'Les données de démonstration ont été effacées sur cet appareil.'),
    restore: () => save(initialData, 'Les exemples ont été rechargés sur cet appareil.'),
  }
}
