import { useState } from "react";
import { Icon } from "../components/Icons";
import { activeTrips, tripHistory } from "../data/demoData";

export function HistoryPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Tous");
  const [selectedTrip, setSelectedTrip] = useState(null);

  const filtered = tripHistory.filter(
    (trip) =>
      (status === "Tous" || trip.status === status) &&
      `${trip.from} ${trip.to}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="page-layout">
      <div className="page-heading">
        <div>
          <p>Espace client</p>
          <h1>Historique des courses</h1>
        </div>
      </div>

      {activeTrips.length > 0 && (
        <section className="active-trip-section" aria-label="Course en cours">
          <h2>Course en cours</h2>
          {activeTrips.map((trip) => (
            <article className="active-trip-card" key={trip.id}>
              <div className="active-trip-status">
                <span className="status-dot"/>
                <div>
                  <span>Statut actuel</span>
                  <strong>{trip.status}</strong>
                </div>
              </div>
              <div className="active-trip-meta">
                <div className="active-trip-route">
                  <div><Icon name="pin" size={19}/><span>{trip.from}</span></div>
                  <span className="route-arrow">→</span>
                  <div><Icon name="flag" size={19}/><span>{trip.to}</span></div>
                </div>
                <p className="active-trip-details">
                  {trip.date} • Catégorie : {trip.category}
                </p>
              </div>
              <button
                type="button"
                className="secondary-button"
                onClick={() => setSelectedTrip(trip)}
              >
                Voir le suivi
              </button>
            </article>
          ))}
        </section>
      )}

      <div className="history-toolbar">
        <label className="search-field">
          <Icon name="search" size={19}/>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher un trajet"
          />
        </label>
        <label className="select-field">
          <span>Statut</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>Tous</option>
            <option>Terminée</option>
            <option>Annulée</option>
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Icon name="history" size={32}/>
          <h3>Aucun résultat à afficher</h3>
          <p>Modifiez les filtres ou votre recherche.</p>
        </div>
      ) : (
        <div className="history-table">
          <div className="history-table-head">
            <span>Trajet</span>
            <span>Date</span>
            <span>Statut</span>
            <span>Montant</span>
            <span/>
          </div>
          {filtered.map((trip) => (
            <article className="history-table-row" key={trip.id}>
              <div className="history-table-trip">
                <span className="history-route-icon"><Icon name="pin" size={19}/></span>
                <div>
                  <strong>{trip.from}</strong>
                  <small>→ {trip.to}</small>
                </div>
              </div>
              <span>{trip.date}</span>
              <span className={`history-status ${trip.status === "Annulée" ? "cancelled" : ""}`}>
                {trip.status}
              </span>
              <span>{trip.amount}</span>
              <button
                type="button"
                className="icon-button"
                aria-label="Voir les détails"
                onClick={() => setSelectedTrip(trip)}
              >
                <Icon name="arrow" size={18}/>
              </button>
            </article>
          ))}
        </div>
      )}

      {selectedTrip && (
        <div className="client-modal-backdrop" onClick={() => setSelectedTrip(null)}>
          <div
            className="client-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="trip-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="client-modal-header">
              <h3 id="trip-detail-title">Détail de la course</h3>
              <button
                type="button"
                className="client-modal-close"
                aria-label="Fermer"
                onClick={() => setSelectedTrip(null)}
              >
                <Icon name="close" size={18}/>
              </button>
            </div>
            <div className="client-modal-body">
              <div className="trip-detail-list">
                <div><span>Départ</span><strong>{selectedTrip.from}</strong></div>
                <div><span>Destination</span><strong>{selectedTrip.to}</strong></div>
                <div><span>Date</span><strong>{selectedTrip.date}</strong></div>
                <div><span>Statut</span><strong>{selectedTrip.status}</strong></div>
                {selectedTrip.category && <div><span>Catégorie</span><strong>{selectedTrip.category}</strong></div>}
                {selectedTrip.amount && <div><span>Montant</span><strong>{selectedTrip.amount}</strong></div>}
              </div>
              <div className="client-modal-actions">
                <button type="button" className="primary-button" onClick={() => setSelectedTrip(null)}>
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
