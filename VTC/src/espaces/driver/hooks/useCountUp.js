import { useEffect, useRef, useState } from 'react'

// Anime un nombre depuis sa valeur précédente jusqu'à la nouvelle valeur
export function useCountUp(target, duration = 900) {
  const [value, setValue] = useState(0)
  const previous = useRef(0)

  useEffect(() => {
    const end = Number(target) || 0

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      previous.current = end
      setValue(end)
      return undefined
    }

    const start = previous.current
    const startTime = performance.now()
    let frame

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(start + (end - start) * eased)

      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        previous.current = end
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}
