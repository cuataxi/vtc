import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icons";
import { activeTrips, vehicleCategories, recentTrips } from "../data/demoData";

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
      <span className="map-status-note">Glissez sur la carte pour explorer — itinéraire indicatif</span>
    </div>
  );
}

export function HomePage({ onNavigate }) {
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("voiture");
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
    if (!departure.trim() || !destination.trim()) {
      setFeedback("Vérifiez les informations saisies.");
      return;
    }
    setFeedback("Les informations du trajet sont prêtes. L'envoi nécessitera la confirmation du système.");
  }

  function openBookingWithCategory(selectedCategoryId) {
    if (selectedCategoryId) {
      setCategory(selectedCategoryId);
    }
    setIsCardMinimized(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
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
              <h2 className="booking-title"><Icon name="pin" size={26}/><span>Où souhaitez-vous aller ?</span></h2>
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
              <label className="location-input">
                <Icon name="pin" size={20}/>
                <input
                  value={departure}
                  onChange={(event) => setDeparture(event.target.value)}
                  placeholder="Lieu de départ"
                  aria-label="Lieu de départ"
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

              <label className="location-input">
                <Icon name="flag" size={20}/>
                <input
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  placeholder="Destination"
                  aria-label="Destination"
                />
                <button
                  type="button"
                  aria-label="Effacer la destination"
                  onClick={() => setDestination("")}
                >
                  <Icon name="target" size={20}/>
                </button>
              </label>

              <fieldset className="category-fieldset">
                <legend>Type de véhicule</legend>
                <div className="category-options">
                  {vehicleCategories.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className={`category-option ${category === item.id ? "selected" : ""}`}
                      onClick={() => setCategory(item.id)}
                      aria-pressed={category === item.id}
                    >
                      <span className="category-option-icon"><img src={item.image} alt=""/></span>
                      <span><strong>{item.name}</strong><small>{item.description}</small></span>
                      {category === item.id && <span className="selection-check"><Icon name="check" size={12}/></span>}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="trip-summary">
                <span>Estimation</span>
                <strong>Disponible après vérification du trajet</strong>
              </div>

              {feedback && <p className="inline-feedback home-feedback" role="status">{feedback}</p>}

              <button type="submit" className="primary-button">
                Confirmer la demande<Icon name="arrowRight" size={20}/>
              </button>
            </div>
          </form>
        )}
      </div>

      {activeTrips.length > 0 && (
        <section className="content-section home-active-section" aria-label="Course en cours">
          <div className="section-heading">
            <div className="section-title"><Icon name="pin" size={26}/><h2>Course en cours</h2></div>
            <button className="text-link" type="button" onClick={() => onNavigate("Mes courses")}>Voir le suivi<Icon name="arrowRight" size={16}/></button>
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
              <button type="button" className="secondary-button" onClick={() => onNavigate("Mes courses")}>Voir le suivi</button>
            </article>
          ))}
        </section>
      )}

      <section className="content-section">
        <div className="section-heading"><div className="section-title"><Icon name="car" size={28}/><h2>Catégories de véhicules</h2></div><button className="text-link" type="button" onClick={() => openBookingWithCategory()}>Voir toutes les catégories<Icon name="arrowRight" size={16}/></button></div>
        <div className="vehicle-grid">
          {vehicleCategories.map((category) => <button type="button" className="vehicle-card" key={category.id} onClick={() => openBookingWithCategory(category.id)}>
              <div><h3>{category.name}</h3><p>{category.description}</p></div>
              <span className="vehicle-view-label" aria-hidden="true">Voir</span>
              <VehicleIllustration category={category}/>
              <Icon name="arrow" size={18} className="vehicle-arrow"/>
            </button>)}
        </div>
      </section>

      <section className="content-section recent-section">
        <div className="section-heading"><div className="section-title"><Icon name="clock" size={28}/><h2>Vos dernières courses</h2></div><button className="text-link" type="button" onClick={() => onNavigate("Historique")}>Voir tout l'historique<Icon name="arrowRight" size={16}/></button></div>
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
                <button type="button" className="trip-arrow" aria-label="Consulter cette course" onClick={() => onNavigate("Mes courses")}><Icon name="arrow" size={20}/></button>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
