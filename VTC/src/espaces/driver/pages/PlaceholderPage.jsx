import DriverLink from '../components/DriverLink.jsx'
import StatePanel from '../components/StatePanel.jsx'
import { DRIVER_PATHS } from '../navigation.js'

// Page réservée : la route et l'entrée de menu existent, le contenu reste à développer
function PlaceholderPage({ icon, title }) {
  return (
    <StatePanel icon={icon} title={title} message="Cette page sera bientôt disponible.">
      <DriverLink className="button button-primary placeholder-button" to={DRIVER_PATHS.dashboard}>
        Retour au tableau de bord
      </DriverLink>
    </StatePanel>
  )
}

export default PlaceholderPage
