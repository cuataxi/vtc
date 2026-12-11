import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Icon } from "../components/Icons";
import { vehicleCategories } from "../data/demoData";

export function BookingPage({ onNavigate }) {
  const outletContext = useOutletContext();
  const routerNavigate = useNavigate();
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("voiture");
  const [feedback, setFeedback] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!departure.trim() || !destination.trim()) {
      setFeedback("Vérifiez les informations saisies.");
      return;
    }
    setFeedback("Les informations du trajet sont prêtes. L'envoi nécessitera la confirmation du système.");
  }

  return (
    <section className="page-layout">
      <div className="page-heading"><button type="button" className="back-button" aria-label="Retour" onClick={() => onNavigate ? onNavigate("Accueil") : outletContext?.navigate ? outletContext.navigate("Accueil") : routerNavigate("/client/accueil") }><Icon name="arrowLeft" size={20}/></button></div>
      <div className="booking-page-grid">
        <form className="booking-form-panel" onSubmit={handleSubmit}>
          <h2>Votre trajet</h2>
          <label className="form-field"><span>Lieu de départ</span><span className="field-control"><Icon name="pin" size={20}/><input value={departure} onChange={(event) => setDeparture(event.target.value)} placeholder="Indiquez le départ"/></span></label>
          <label className="form-field"><span>Destination</span><span className="field-control"><Icon name="flag" size={20}/><input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="Indiquez la destination"/></span></label>

          <fieldset className="category-fieldset"><legend>Type de véhicule</legend><div className="category-options">{vehicleCategories.map((item) => <button type="button" key={item.id} className={`category-option ${category === item.id ? "selected" : ""}`} onClick={() => setCategory(item.id)} aria-pressed={category === item.id}><span className="category-option-icon"><img src={item.image} alt=""/></span><span><strong>{item.name}</strong><small>{item.description}</small></span>{category === item.id && <span className="selection-check"><Icon name="check" size={12}/></span>}</button>)}</div></fieldset>

          <div className="trip-summary"><span>Estimation</span><strong>Disponible après vérification du trajet</strong></div>
          {feedback && <p className="inline-feedback" role="status">{feedback}</p>}
          <button type="submit" className="primary-button">Confirmer la demande<Icon name="arrowRight" size={20}/></button>
        </form>

        <aside className="booking-map-panel"><div className="booking-map-placeholder"><div className="map-route"><span className="route-point start"><Icon name="pin" size={22}/></span><span className="route-line"/><span className="route-point end"><Icon name="target" size={22}/></span></div><span className="map-caption">Itinéraire disponible selon le service cartographique configuré</span></div></aside>
      </div>
    </section>
  );
}
