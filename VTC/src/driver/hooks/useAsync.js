import { useCallback, useEffect, useState } from 'react'

// Charge des données au montage et à chaque changement de `fetcher`, qui doit être une référence stable.
export function useAsync(fetcher) {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState({ fetcher: null, reload: null, data: null, error: null })

  useEffect(() => {
    let cancelled = false

    fetcher().then(
      (data) => {
        if (!cancelled) {
          setResult({ fetcher, reload: reloadCount, data, error: null })
        }
      },
      (error) => {
        console.error('Chargement impossible', error)

        if (!cancelled) {
          setResult({ fetcher, reload: reloadCount, data: null, error })
        }
      },
    )

    return () => {
      cancelled = true
    }
  }, [fetcher, reloadCount])

  const reload = useCallback(() => setReloadCount((count) => count + 1), [])

  // Les données d'un autre `fetcher` ne sont jamais affichées
  const isCurrent = result.fetcher === fetcher

  let status = 'loading'
  if (isCurrent && result.reload === reloadCount) {
    status = result.error ? 'error' : 'success'
  }

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    status,
    reload,
  }
}
