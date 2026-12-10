import { navigateTo } from '../../../navigation.js'

// Lien interne : navigation sans rechargement, comportement normal pour les clics modifiés
export default function DriverLink({ to, onNavigate, children, ...props }) {
  function handleClick(event) {
    const isModifiedClick = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

    if (event.defaultPrevented || event.button !== 0 || isModifiedClick || props.target) {
      return
    }

    event.preventDefault()
    navigateTo(to)
    onNavigate?.()
  }

  return (
    <a {...props} href={to} onClick={handleClick}>
      {children}
    </a>
  )
}
