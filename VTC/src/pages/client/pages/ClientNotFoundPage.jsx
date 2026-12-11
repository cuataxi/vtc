import { Link } from "react-router-dom";
import { Icon } from "../components/Icons";

export function ClientNotFoundPage() {
  return (
    <section className="page-layout">
      <div className="empty-state">
        <Icon name="search" size={32} />
        <h2>Page introuvable</h2>
        <p>Cette adresse ne correspond à aucune page de l’espace client.</p>
        <Link className="primary-button" to="/client/accueil">
          Retourner à l’accueil
        </Link>
      </div>
    </section>
  );
}
