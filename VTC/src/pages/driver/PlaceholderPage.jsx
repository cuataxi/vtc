import DriverLink from '../../driver/components/DriverLink.jsx'
import StatePanel from '../../driver/components/StatePanel.jsx'
import { DRIVER_PATHS } from '../../driver/navigation.js'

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
