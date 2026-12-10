import { useEffect, useRef } from 'react'
import './AnimatedSection.css'

const REVEAL_SELECTOR =
  '.topbar, .demo-notice, .content-section, .panel, article, .trip-card, .document-card, .conversation-view, .driver-popover__panel, .page-placeholder, .shortcut-card, .week-chart'

export default function AnimatedSection({
  as: Tag = 'div',
  delay = 0,
  className = '',
  selector,
  children,
  style,
  ...props
}) {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return undefined

    const observedElements = new Set()
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-visible')
                  observer.unobserve(entry.target)
                }
              })
            },
            { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
          )

    function observeTargets() {
      observedElements.forEach((target) => {
        if (!root.contains(target)) {
          target.classList.remove('reveal', 'is-visible')
          target.style.removeProperty('--reveal-delay')
          observedElements.delete(target)
        }
      })

      const targets = selector ? root.querySelectorAll(selector) : [root]

      targets.forEach((target) => {
        if (observedElements.has(target)) return

        observedElements.add(target)
        target.classList.add('reveal')

        const order = Number.parseFloat(target.style.getPropertyValue('--order'))
        const siblingIndex = Array.from(target.parentElement?.children ?? [])
          .filter((sibling) => selector && sibling.matches(selector))
          .indexOf(target)
        const stagger = Number.isFinite(order) ? order : Math.max(0, siblingIndex)
        target.style.setProperty('--reveal-delay', `${Math.max(0, delay) + Math.min(stagger, 4) * 70}ms`)

        if (observer) {
          observer.observe(target)
        } else {
          target.classList.add('is-visible')
        }
      })
    }

    observeTargets()

    const mutationObserver =
      selector && typeof MutationObserver !== 'undefined'
        ? new MutationObserver(observeTargets)
        : null
    mutationObserver?.observe(root, { childList: true, subtree: true })

    return () => {
      observer?.disconnect()
      mutationObserver?.disconnect()
      observedElements.forEach((target) => {
        target.classList.remove('reveal', 'is-visible')
        target.style.removeProperty('--reveal-delay')
      })
    }
  }, [delay, selector])

  const elementClassName = [className, selector ? '' : 'reveal'].filter(Boolean).join(' ')

  return (
    <Tag
      ref={ref}
      className={elementClassName}
      style={{ ...style, ...(selector ? {} : { '--reveal-delay': `${Math.max(0, delay)}ms` }) }}
      {...props}
    >
      {children}
    </Tag>
  )
}

export { REVEAL_SELECTOR }
