import { useState } from "react";
import { Icon } from "../components/Icons";
import { activeTrips, tripHistory } from "../data/demoData";

export function TripsPage() {
  const [filter, setFilter] = useState("Toutes");
  const trips = tripHistory.filter((trip) => filter === "Toutes" || trip.status === filter);

  return (
    <section className="page-layout">
      {activeTrips.length > 0 && (
        <section className="active-trip-section">
          <h2>Course en cours</h2>
          {activeTrips.map((trip) => (
            <article className="active-trip-card" key={trip.id}>
              <div className="active-trip-status">
                <span className="status-dot" />
                <div>
                  <span>Statut actuel</span>
                  <strong>{trip.status}</strong>
                </div>
              </div>
              <div className="active-trip-route">
                <div>
                  <Icon name="pin" size={19} />
                  <span>{trip.from}</span>
                </div>
                <span className="route-arrow">→</span>
                <div>
                  <Icon name="flag" size={19} />
                  <span>{trip.to}</span>
                </div>
              </div>
              <button type="button" className="secondary-button">
                Voir le suivi
              </button>
            </article>
          ))}
        </section>
      )}

      <section className="history-list-section">
        <div className="list-toolbar">
          <h2>Courses récentes</h2>
          <div className="filter-tabs" aria-label="Filtrer les courses">
            {["Toutes", "Terminée", "Annulée"].map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        {trips.length === 0 ? (
          <div className="empty-state">
            <Icon name="history" size={32} />
            <h3>Aucune course à afficher</h3>
            <p>Aucune course ne correspond à ce filtre.</p>
          </div>
        ) : (
          <div className="history-list">
            {trips.map((trip) => (
              <article className="history-row" key={trip.id}>
                <span className="history-route-icon">
                  <Icon name="pin" size={21} />
                </span>
                <div className="history-route">
                  <h3>
                    {trip.from} <span>→</span> {trip.to}
                  </h3>
                  <p>{trip.date}</p>
                </div>
                <span className={`history-status ${trip.status === "Annulée" ? "cancelled" : ""}`}>
                  {trip.status}
                </span>
                <button type="button" className="icon-button" aria-label="Voir le détail">
                  <Icon name="arrow" size={18} />
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
