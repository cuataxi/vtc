import { useCallback, useEffect, useState } from 'react'

// Charge des données au montage du composant. `fetcher` doit être une référence stable.
export function useAsync(fetcher) {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState({ reload: null, data: null, error: null })

  useEffect(() => {
    let cancelled = false

    fetcher().then(
      (data) => {
        if (!cancelled) {
          setResult({ reload: reloadCount, data, error: null })
        }
      },
      (error) => {
        console.error('Chargement impossible', error)

        if (!cancelled) {
          setResult({ reload: reloadCount, data: null, error })
        }
      },
    )

    return () => {
      cancelled = true
    }
  }, [fetcher, reloadCount])

  const reload = useCallback(() => setReloadCount((count) => count + 1), [])

  let status = 'loading'
  if (result.reload === reloadCount) {
    status = result.error ? 'error' : 'success'
  }

  return { data: result.data, error: result.error, status, reload }
}
