import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../components/Icons";
import { driverOffers } from "../data/demoData";

export function OffersPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingDraft = location.state;
  const requestedCategory = bookingDraft?.category || "voiture";
  const initialOffers = driverOffers.filter((item) => item.category === requestedCategory);

  const [offers, setOffers] = useState(initialOffers);
  const [acceptedOffer, setAcceptedOffer] = useState(null);

  function handleDecline(offerId) {
    setOffers((current) => current.filter((item) => item.id !== offerId));
  }

  function handleAccept(offer) {
    setAcceptedOffer(offer);
  }

  function handleResetOffers() {
    setOffers(initialOffers);
    setAcceptedOffer(null);
  }

  const serviceLabel = bookingDraft?.serviceType === "livraison" ? "Livraison colis" : "Course";
  const categoryLabel = requestedCategory === "moto" ? "Moto" : "Voiture";

  return (
    <section className="page-layout">
      <div className="page-heading">
        <button
          type="button"
          className="back-button"
          aria-label="Retour à l'accueil"
          onClick={() => navigate("/client/accueil")}
        >
          <Icon name="arrowLeft" size={20}/>
        </button>
        <div>
          <p>Demande de {serviceLabel.toLowerCase()} • {categoryLabel}</p>
          <h1>Propositions des chauffeurs</h1>
        </div>
      </div>

      <div className="offer-request-summary">
        <div className="offer-route">
          <span><Icon name="pin" size={17}/> {bookingDraft?.departure || "Départ non précisé"}</span>
          <span className="route-arrow">→</span>
          <span><Icon name="flag" size={17}/> {bookingDraft?.destination || "Destination non précisée"}</span>
        </div>
        <div className="offer-request-tags">
          <span>{categoryLabel}</span>
          <span>{serviceLabel}</span>
          <span>{bookingDraft?.paymentMethod || "En Espèces"}</span>
        </div>
      </div>

      {acceptedOffer ? (
        <section className="offer-confirmed-panel" role="status">
          <div className="offer-confirmed-badge">
            <Icon name="check" size={22}/>
          </div>
          <h2>Offre confirmée</h2>
          <p>
            Vous avez accepté la proposition de <strong>{acceptedOffer.driverName}</strong> ({acceptedOffer.vehicle}) pour <strong>{acceptedOffer.price}</strong>.
          </p>
          <p className="offer-confirmed-note">
            Arrivée estimée du chauffeur : {acceptedOffer.eta}. La confirmation définitive dépend de la validation du système.
          </p>
          <div className="offer-confirmed-actions">
            <button type="button" className="secondary-button" onClick={() => navigate("/client/accueil")}>
              Retour à l'accueil
            </button>
            <button type="button" className="primary-button" onClick={() => navigate("/client/historique")}>
              Voir dans l'historique
              <Icon name="arrowRight" size={18}/>
            </button>
          </div>
        </section>
      ) : offers.length === 0 ? (
        <div className="empty-state">
          <Icon name="car" size={32}/>
          <h3>Aucune offre disponible pour le moment</h3>
          <p>Vous avez refusé les propositions actuelles. Vous pouvez actualiser ou modifier votre trajet.</p>
          <div className="offer-empty-actions">
            <button type="button" className="secondary-button" onClick={() => navigate("/client/accueil")}>
              Modifier ma demande
            </button>
            <button type="button" className="primary-button" onClick={handleResetOffers}>
              Actualiser les offres
            </button>
          </div>
        </div>
      ) : (
        <div className="offers-list">
          {offers.map((offer) => (
            <article className="offer-card" key={offer.id}>
              <div className="offer-driver">
                <span className="offer-avatar" aria-hidden="true">
                  <Icon name="user" size={22}/>
                </span>
                <div className="offer-driver-info">
                  <div className="offer-driver-top">
                    <strong>{offer.driverName}</strong>
                    <span className="offer-rating">★ {offer.rating} ({offer.tripsCount})</span>
                  </div>
                  <p>{offer.vehicle} • {offer.plate}</p>
                  <small>Arrivée estimée : {offer.eta}</small>
                </div>
              </div>

              <div className="offer-price-block">
                <span>Prix proposé</span>
                <strong>{offer.price}</strong>
              </div>

              <div className="offer-actions">
                <button
                  type="button"
                  className="offer-decline-button"
                  onClick={() => handleDecline(offer.id)}
                >
                  Refuser
                </button>
                <button
                  type="button"
                  className="primary-button offer-accept-button"
                  onClick={() => handleAccept(offer)}
                >
                  <Icon name="check" size={17}/>
                  Confirmer l'offre
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
