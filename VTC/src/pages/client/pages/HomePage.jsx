import { useEffect, useRef, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Icon } from "../components/Icons";
import { activeTrips, placeSuggestions, vehicleCategories, recentTrips } from "../data/demoData";
import voitureCourseImage from "../../../assets/img/Voiture jaune en mouvement.png";
import voitureLivraisonImage from "../../../assets/img/Voiture jaune avec coffre ouvert et colis.png";
import motoCourseImage from "../../../assets/img/Moto moderne jaune et noire en profil.png";
import motoLivraisonImage from "../../../assets/img/Moto de livraison jaune et noire.png";
import mvolaImage from "../../../assets/img/YAS Logo PNG Vector (PDF) Free Download.png";
import airtelMoneyImage from "../../../assets/img/airtel money.png";
import orangeMoneyImage from "../../../assets/img/orange money.png";
import cashImage from "../../../assets/img/money.png";

function VehicleIllustration({ category }) {
  return (
    <img
      className={`vehicle-illustration ${category.id === "voiture" ? "vehicle-illustration-car" : "vehicle-illustration-moto"}`}
      src={category.image}
      alt={`Illustration ${category.name.toLowerCase()}`}
    />
  );
}

function MapIllustration({
  departure,
  destination,
  panOffset,
  isDragging,
  onInteractionStart,
  onInteractionMove,
  onInteractionEnd,
  onWheelInteract,
}) {
  const hasRoute = departure.trim() || destination.trim();
  const routeLabel = hasRoute
    ? `${departure.trim() || "Départ"} → ${destination.trim() || "Destination"}`
    : "Antananarivo";

  return (
    <div
      className={`map-illustration ${isDragging ? "dragging" : ""}`}
      role="region"
      aria-label="Carte interactive d'Antananarivo"
      onPointerDown={onInteractionStart}
      onPointerMove={onInteractionMove}
      onPointerUp={onInteractionEnd}
      onPointerCancel={onInteractionEnd}
      onPointerLeave={onInteractionEnd}
      onWheel={onWheelInteract}
    >
      <div
        className="map-canvas"
        style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px)` }}
      >
        <svg viewBox="0 0 800 390" preserveAspectRatio="xMidYMid slice" className="map-svg">
          <rect width="800" height="390" fill="#edf0f2"/>
          <g fill="#dcebdc"><path d="M0 0h120l-25 80H0z"/><path d="M610 0h110l80 65v55H680z"/><path d="M50 260h95l50 130H0z"/><path d="M670 245h130v145H720z"/></g>
          <g stroke="#fff" strokeWidth="4" fill="none"><path d="M-20 50 220 390M30 -20 280 390M150 -20 390 390M270 -20 510 390M390 -20 630 390M510 -20 750 390M650 -20 850 270"/><path d="M-20 100 800 260M-20 170 800 30M-20 235 800 95M-20 310 800 170M-20 375 800 235"/></g>
          <path d="M-20 270Q100 240 190 200T380 210T560 165T820 70" fill="none" stroke="#fff" strokeWidth="10"/><path d="M-20 270Q100 240 190 200T380 210T560 165T820 70" fill="none" stroke="#f5a900" strokeWidth="4"/>
        </svg>
        <span className="map-marker map-marker-start"><Icon name="pin" size={24}/></span>
        <span className="map-marker map-marker-end"><Icon name="pin" size={26}/></span>
      </div>
      <span className="map-city">{routeLabel}</span>
      <span className="map-status-note">Glissez sur la carte pour explorer - itinéraire indicatif</span>
    </div>
  );
}

const serviceOptions = [
  { id: "course", name: "Course", description: "Déplacement de passager" },
  { id: "livraison", name: "Livraison colis", description: "Envoi rapide de colis" },
];

const paymentOptions = [
  "Mvola",
  "Orange Money",
  "Airtel Money",
  "En Espèces",
];

const paymentImages = {
  Mvola: mvolaImage,
  "Orange Money": orangeMoneyImage,
  "Airtel Money": airtelMoneyImage,
  "En Espèces": cashImage,
};

function normalizeText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function getFilteredPlaces(query) {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return placeSuggestions.slice(0, 6);
  }
  return placeSuggestions
    .filter((place) => normalizeText(place).includes(normalizedQuery))
    .slice(0, 6);
}

export function HomePage({ onNavigate }) {
  const outletContext = useOutletContext();
  const routerNavigate = useNavigate();
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [activeField, setActiveField] = useState(null);
  const [category, setCategory] = useState("");
  const [serviceType, setServiceType] = useState("course");
  const [paymentMethod, setPaymentMethod] = useState("En Espèces");
  const [driverInstructions, setDriverInstructions] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [activeModal, setActiveModal] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [locating, setLocating] = useState(false);
  const [isCardMinimized, setIsCardMinimized] = useState(false);
  const [isInteractingWithMap, setIsInteractingWithMap] = useState(false);
  const [isDraggingMap, setIsDraggingMap] = useState(false);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });

  const dragStartRef = useRef(null);
  const interactionTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (interactionTimerRef.current) {
        clearTimeout(interactionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!activeModal) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveModal(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModal]);

  function navigatePage(destination) {
    const routes = {
      Accueil: "/client/accueil",
      Historique: "/client/historique",
    };
    const target = destination.startsWith("/") ? destination : routes[destination] || "/client/accueil";
    if (onNavigate) onNavigate(destination);
    else if (outletContext?.navigate) outletContext.navigate(destination);
    else routerNavigate(target);
  }

  function scheduleShowCard(delay = 650) {
    if (interactionTimerRef.current) {
      clearTimeout(interactionTimerRef.current);
    }
    interactionTimerRef.current = setTimeout(() => {
      setIsInteractingWithMap(false);
    }, delay);
  }

  function handleMapInteractionStart(event) {
    if (interactionTimerRef.current) {
      clearTimeout(interactionTimerRef.current);
    }
    setIsInteractingWithMap(true);
    setIsDraggingMap(true);
    dragStartRef.current = {
      x: event.clientX - panOffset.x,
      y: event.clientY - panOffset.y,
    };
  }

  function handleMapInteractionMove(event) {
    if (!isDraggingMap || !dragStartRef.current) return;
    const nextX = Math.max(-70, Math.min(70, event.clientX - dragStartRef.current.x));
    const nextY = Math.max(-50, Math.min(50, event.clientY - dragStartRef.current.y));
    setPanOffset({ x: nextX, y: nextY });
  }

  function handleMapInteractionEnd() {
    if (!isDraggingMap) return;
    setIsDraggingMap(false);
    dragStartRef.current = null;
    scheduleShowCard(650);
  }

  function handleMapWheel() {
    setIsInteractingWithMap(true);
    scheduleShowCard(850);
  }

  // Récupérer la position actuelle uniquement via l'API navigateur
  function handleUseCurrentLocation() {
    if (!navigator.geolocation) {
      setFeedback("La géolocalisation n’est pas disponible sur cet appareil.");
      return;
    }

    setLocating(true);
    setFeedback("Recherche de votre position en cours...");

    navigator.geolocation.getCurrentPosition(
      () => {
        setLocating(false);
        setDeparture("Position actuelle");
        setFeedback("Position actuelle sélectionnée comme point de départ.");
      },
      () => {
        setLocating(false);
        setFeedback("Impossible d’accéder à votre position. Saisissez votre lieu de départ.");
      },
      { timeout: 8000 }
    );
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    if (!departure.trim() || !destination.trim() || !category) {
      setFeedback("Vérifiez les informations saisies.");
      return;
    }
    setFeedback("Les informations du trajet sont prêtes. L'envoi nécessitera la confirmation du système.");
  }

  return (
    <>
      <div className="booking-layout">
        <MapIllustration
          departure={departure}
          destination={destination}
          panOffset={panOffset}
          isDragging={isDraggingMap}
          onInteractionStart={handleMapInteractionStart}
          onInteractionMove={handleMapInteractionMove}
          onInteractionEnd={handleMapInteractionEnd}
          onWheelInteract={handleMapWheel}
        />

        {isCardMinimized ? (
          <button
            type="button"
            className={`booking-card-minimized ${isInteractingWithMap ? "map-hidden" : ""}`}
            aria-label="Ouvrir le formulaire de trajet"
            onClick={() => setIsCardMinimized(false)}
          >
            <Icon name="pin" size={24}/>
          </button>
        ) : (
          <form
            className={`booking-card ${isInteractingWithMap ? "map-hidden" : ""}`}
            onSubmit={handleBookingSubmit}
          >
            <div className="booking-card-header">
              <h2 className="booking-title"><Icon name="pin" size={26}/><span>Où souhaitez-vous aller et pour combien ?</span></h2>
              <button
                type="button"
                className="booking-minimize-button"
                aria-label="Réduire le formulaire"
                onClick={() => setIsCardMinimized(true)}
              >
                <Icon name="chevron" size={18}/>
              </button>
            </div>

            <div className="booking-fields">
              <div className="location-field-wrapper">
                <label className="location-input">
                  <Icon name="pin" size={20}/>
                  <input
                    value={departure}
                    onFocus={() => setActiveField("departure")}
                    onBlur={() => setActiveField(null)}
                    onChange={(event) => {
                      setDeparture(event.target.value);
                      setActiveField("departure");
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setActiveField(null);
                    }}
                    placeholder="Lieu de départ"
                    aria-label="Lieu de départ"
                    aria-expanded={activeField === "departure"}
                    autoComplete="off"
                  />
                  <button
                    type="button"
                    aria-label="Utiliser ma position"
                    disabled={locating}
                    onClick={handleUseCurrentLocation}
                  >
                    <Icon name="target" size={20}/>
                  </button>
                </label>
                {activeField === "departure" && getFilteredPlaces(departure).length > 0 && (
                  <ul className="location-suggestions" role="listbox" aria-label="Suggestions de lieu de départ">
                    {getFilteredPlaces(departure).map((place) => (
                      <li key={place}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={departure === place}
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => {
                            setDeparture(place);
                            setActiveField(null);
                          }}
                        >
                          <Icon name="pin" size={16}/>
                          <span>{place}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="location-field-wrapper">
                <label className="location-input">
                  <Icon name="flag" size={20}/>
                  <input
                    value={destination}
                    onFocus={() => setActiveField("destination")}
                    onBlur={() => setActiveField(null)}
                    onChange={(event) => {
                      setDestination(event.target.value);
                      setActiveField("destination");
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setActiveField(null);
                    }}
                    placeholder="Destination"
                    aria-label="Destination"
                    aria-expanded={activeField === "destination"}
                    autoComplete="off"
                  />
                  <button
                    type="button"
                    aria-label="Effacer la destination"
                    onClick={() => setDestination("")}
                  >
                    <Icon name="target" size={20}/>
                  </button>
                </label>
                {activeField === "destination" && getFilteredPlaces(destination).length > 0 && (
                  <ul className="location-suggestions" role="listbox" aria-label="Suggestions de destination">
                    {getFilteredPlaces(destination).map((place) => (
                      <li key={place}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={destination === place}
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => {
                            setDestination(place);
                            setActiveField(null);
                          }}
                        >
                          <Icon name="flag" size={16}/>
                          <span>{place}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div
                className={`vehicle-grid ${category ? "category-selected" : ""}`}
                role="group"
                aria-label="Catégories de véhicules"
              >
                {vehicleCategories.map((item) => (
                  <button
                    type="button"
                    className={`vehicle-card ${category === item.id ? "selected" : ""}`}
                    key={item.id}
                    aria-pressed={category === item.id}
                    onClick={() => {
                      setCategory((currentCategory) => currentCategory === item.id ? "" : item.id);
                      setFeedback("");
                    }}
                  >
                    <div><h3>{item.name}</h3><p>{item.description}</p></div>
                    <span className="vehicle-view-label" aria-hidden="true">Voir</span>
                    <VehicleIllustration category={item}/>
                    <Icon name="arrow" size={18} className="vehicle-arrow"/>
                  </button>
                ))}
              </div>

              {category && (
                <div className="service-grid" role="group" aria-label="Type de service">
                  {serviceOptions.map((service) => (
                    <button
                      type="button"
                      key={service.id}
                      className={`service-card ${serviceType === service.id ? "selected" : ""}`}
                      aria-pressed={serviceType === service.id}
                      onClick={() => setServiceType(service.id)}
                    >
                      <span className="service-card-icon">
                        {category === "voiture" ? (
                          <img
                            src={service.id === "course" ? voitureCourseImage : voitureLivraisonImage}
                            alt=""
                            aria-hidden="true"
                          />
                        ) : (
                          <img
                            src={service.id === "course" ? motoCourseImage : motoLivraisonImage}
                            alt=""
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="service-card-text">
                        <strong>{service.name}</strong>
                        <small>{service.description}</small>
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <div className="trip-summary">
                <span>Estimation</span>
                <strong>Disponible après vérification du trajet</strong>
              </div>

              {feedback && <p className="inline-feedback home-feedback" role="status">{feedback}</p>}

              <div className="booking-actions-row">
                <button
                  type="button"
                  className={`booking-option-button ${driverInstructions.trim() || recipientPhone.trim() ? "has-value" : ""}`}
                  aria-label="Options de la course — Personnaliser ma course"
                  title="Options de la course"
                  onClick={() => setActiveModal("settings")}
                >
                  <span className="booking-option-icon" aria-hidden="true"><Icon name="slidersHorizontal" size={21}/></span>
                  <span className="booking-option-copy">
                    <strong>Options de la course</strong>
                    <small>Personnaliser ma course</small>
                  </span>
                </button>
                <button type="submit" className="primary-button booking-submit-button">
                  <span>Confirmer la demande</span>
                  <Icon name="arrowRight" size={20}/>
                </button>
                <button
                  type="button"
                  className="booking-option-button payment-option-button has-value"
                  aria-label={`Paiement — ${paymentMethod}. Choisir comment payer`}
                  title={`Paiement : ${paymentMethod}`}
                  onClick={() => setActiveModal("payment")}
                >
                  <span className="booking-option-icon" aria-hidden="true"><Icon name="wallet" size={21}/></span>
                  <span className="booking-option-copy">
                    <strong>Paiement</strong>
                    <small>Choisir comment payer</small>
                    <span className="selected-payment">{paymentMethod}</span>
                  </span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {activeTrips.length > 0 && (
        <section className="content-section home-active-section" aria-label="Course en cours">
          <div className="section-heading">
            <div className="section-title"><Icon name="pin" size={26}/><h2>Course en cours</h2></div>
            <button className="text-link" type="button" onClick={() => navigatePage("Historique")}>Voir le suivi<Icon name="arrowRight" size={16}/></button>
          </div>
          {activeTrips.map((trip) => (
            <article className="active-trip-card" key={trip.id}>
              <div className="active-trip-status">
                <span className="status-dot"/>
                <div>
                  <span>Statut actuel</span>
                  <strong>{trip.status}</strong>
                </div>
              </div>
              <div className="active-trip-route">
                <div><Icon name="pin" size={19}/><span>{trip.from}</span></div>
                <span className="route-arrow">→</span>
                <div><Icon name="flag" size={19}/><span>{trip.to}</span></div>
              </div>
              <button type="button" className="secondary-button" onClick={() => navigatePage("Historique")}>Voir le suivi</button>
            </article>
          ))}
        </section>
      )}

      <section className="content-section recent-section">
        <div className="section-heading"><div className="section-title"><Icon name="clock" size={28}/><h2>Vos dernières courses</h2></div><button className="text-link" type="button" onClick={() => navigatePage("Historique")}>Voir tout l'historique<Icon name="arrowRight" size={16}/></button></div>
        {recentTrips.length === 0 ? (
          <div className="empty-state home-empty-state">
            <Icon name="history" size={30}/>
            <h3>Aucune course récente</h3>
            <p>Vos prochains trajets apparaîtront ici dès votre première réservation.</p>
          </div>
        ) : (
          <div className="recent-trips-list">
            {recentTrips.map((trip) => (
              <article className="trip-card" key={trip.id}>
                <span className="trip-icon"><Icon name="pin" size={25}/></span>
                <div className="trip-information">
                  <h3>{trip.from} <span>→</span> {trip.to}</h3>
                  <p>{trip.date}</p>
                </div>
                <span className="trip-status"><span className="status-check"><Icon name="check" size={11}/></span>{trip.status}</span>
                <div className="trip-rating" aria-label="Note : 5 sur 5">★★★★★</div>
                <button type="button" className="trip-arrow" aria-label="Consulter cette course" onClick={() => navigatePage("Historique")}><Icon name="arrow" size={20}/></button>
              </article>
            ))}
          </div>
        )}
      </section>

      {activeModal && (
        <div className="client-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div
            className="client-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="home-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="client-modal-header">
              <h3 id="home-modal-title">
                {activeModal === "payment" ? "Mode de paiement" : "Réglages de la course"}
              </h3>
              <button
                type="button"
                className="client-modal-close"
                aria-label="Fermer"
                onClick={() => setActiveModal(null)}
              >
                <Icon name="close" size={18}/>
              </button>
            </div>

            {activeModal === "payment" ? (
              <div className="client-modal-body">
                <div className="glass-radio-group-vertical" role="radiogroup" aria-label="Choisir un mode de paiement">
                  {paymentOptions.map((option) => {
                    const optionId = `payment-${option.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
                    const optionColor = option === "Mvola"
                      ? "mvola"
                      : option === "Orange Money"
                        ? "orange"
                        : option === "Airtel Money"
                          ? "airtel"
                          : "especes";

                    return (
                      <div className="glass-radio-option" key={option}>
                        <input
                          id={optionId}
                          type="radio"
                          name="paymentMethod"
                          value={option}
                          checked={paymentMethod === option}
                          onChange={() => setPaymentMethod(option)}
                        />
                        <label htmlFor={optionId} data-color={optionColor}>
                          <span className="radio-indicator" aria-hidden="true">
                            <img src={paymentImages[option]} alt="" />
                            <span className="checkmark">✓</span>
                          </span>
                          <span className="label-text">
                            {option}
                          </span>
                        </label>
                      </div>
                    );
                  })}
                  <div className="glass-glider-vertical" aria-hidden="true" />
                </div>
                <div className="client-modal-actions">
                  <button type="button" className="primary-button" onClick={() => setActiveModal(null)}>
                    Valider
                  </button>
                </div>
              </div>
            ) : (
              <div className="client-modal-body">
                <label className="modal-field">
                  <span>Instructions pour le conducteur</span>
                  <textarea
                    rows="3"
                    value={driverInstructions}
                    onChange={(event) => setDriverInstructions(event.target.value)}
                    placeholder="Indiquez une précision pour le conducteur"
                  />
                </label>
                <label className="modal-field">
                  <span>Commander pour quelqu'un d'autre</span>
                  <input
                    type="tel"
                    value={recipientPhone}
                    onChange={(event) => setRecipientPhone(event.target.value)}
                    placeholder="Numéro de téléphone du contact"
                  />
                </label>
                <div className="client-modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => {
                      setDriverInstructions("");
                      setRecipientPhone("");
                    }}
                  >
                    Réinitialiser
                  </button>
                  <button type="button" className="primary-button" onClick={() => setActiveModal(null)}>
                    Enregistrer
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
