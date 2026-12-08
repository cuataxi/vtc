import { Icon } from "../components/Icons";
import { vehicleCategories, recentTrips } from "../data/demoData";

function VehicleIllustration() {
  return (
    <svg className="vehicle-illustration" viewBox="0 0 190 95" role="img" aria-label="Illustration d'une voiture">
      <ellipse cx="95" cy="78" rx="78" ry="7" fill="#e8e8e8" />
      <path d="M25 60 34 42Q39 34 54 32L73 16Q79 11 91 11H126Q139 11 147 23L163 43 171 51 174 68H18L20 61Z" fill="#f8f9fa" stroke="#69717a" strokeWidth="2" />
      <path d="m77 18-18 15h35V17H83Q79 17 77 18Z" fill="#b9d1df" stroke="#68727c" strokeWidth="1.5" />
      <path d="M98 17v16h43l-12-15q-3-3-8-3h-23Z" fill="#b9d1df" stroke="#68727c" strokeWidth="1.5" />
      <circle cx="53" cy="67" r="13" fill="#252a30"/><circle cx="53" cy="67" r="6" fill="#cbd0d5"/><circle cx="145" cy="67" r="13" fill="#252a30"/><circle cx="145" cy="67" r="6" fill="#cbd0d5" />
    </svg>
  );
}

function MapIllustration() {
  return (
    <div className="map-illustration" role="img" aria-label="Carte illustrative d'Antananarivo">
      <svg viewBox="0 0 800 390" preserveAspectRatio="xMidYMid slice" className="map-svg">
        <rect width="800" height="390" fill="#edf0f2"/>
        <g fill="#dcebdc"><path d="M0 0h120l-25 80H0z"/><path d="M610 0h110l80 65v55H680z"/><path d="M50 260h95l50 130H0z"/><path d="M670 245h130v145H720z"/></g>
        <g stroke="#fff" strokeWidth="4" fill="none"><path d="M-20 50 220 390M30 -20 280 390M150 -20 390 390M270 -20 510 390M390 -20 630 390M510 -20 750 390M650 -20 850 270"/><path d="M-20 100 800 260M-20 170 800 30M-20 235 800 95M-20 310 800 170M-20 375 800 235"/></g>
        <path d="M-20 270Q100 240 190 200T380 210T560 165T820 70" fill="none" stroke="#fff" strokeWidth="10"/><path d="M-20 270Q100 240 190 200T380 210T560 165T820 70" fill="none" stroke="#f5a900" strokeWidth="4"/>
      </svg>
      <span className="map-city">Antananarivo</span>
      <span className="map-marker map-marker-start"><Icon name="pin" size={24}/></span>
      <span className="map-marker map-marker-end"><Icon name="pin" size={26}/></span>
    </div>
  );
}

export function HomePage({ onNavigate }) {
  return (
    <>
      <div className="booking-layout">
        <section className="booking-card">
          <h2 className="booking-title"><Icon name="pin" size={28}/><span>Où souhaitez-vous aller ?</span></h2>
          <div className="booking-fields">
            <label className="location-input"><Icon name="pin" size={20}/><input placeholder="Lieu de départ" aria-label="Lieu de départ"/><button type="button" aria-label="Utiliser ma position"><Icon name="target" size={20}/></button></label>
            <label className="location-input"><Icon name="flag" size={20}/><input placeholder="Destination" aria-label="Destination"/><button type="button" aria-label="Choisir une destination"><Icon name="target" size={20}/></button></label>
            <button type="button" className="primary-button" onClick={() => onNavigate("Réserver une course")}><Icon name="search" size={20}/>Rechercher un trajet</button>
          </div>
        </section>
        <MapIllustration/>
      </div>

      <section className="content-section">
        <div className="section-heading"><div className="section-title"><Icon name="car" size={28}/><h2>Catégories de véhicules</h2></div><button className="text-link" type="button" onClick={() => onNavigate("Réserver une course")}>Voir toutes les catégories<Icon name="arrowRight" size={16}/></button></div>
        <div className="vehicle-grid">
          {vehicleCategories.map((category) => <button type="button" className="vehicle-card" key={category.id} onClick={() => onNavigate("Réserver une course")}><div><h3>{category.name}</h3><p>{category.description}</p></div><VehicleIllustration/><Icon name="arrow" size={18} className="vehicle-arrow"/></button>)}
        </div>
      </section>

      <section className="content-section recent-section">
        <div className="section-heading"><div className="section-title"><Icon name="clock" size={28}/><h2>Vos dernières courses</h2></div><button className="text-link" type="button" onClick={() => onNavigate("Historique")}>Voir tout l'historique<Icon name="arrowRight" size={16}/></button></div>
        {recentTrips.map((trip) => <article className="trip-card" key={trip.id}><span className="trip-icon"><Icon name="pin" size={25}/></span><div className="trip-information"><h3>{trip.from} <span>→</span> {trip.to}</h3><p>{trip.date}</p></div><span className="trip-status"><span className="status-check"><Icon name="check" size={11}/></span>{trip.status}</span><div className="trip-rating" aria-label="Note : 5 sur 5">★★★★★</div><button type="button" className="trip-arrow" aria-label="Consulter cette course" onClick={() => onNavigate("Mes courses")}><Icon name="arrow" size={20}/></button></article>)}
      </section>
    </>
  );
}
