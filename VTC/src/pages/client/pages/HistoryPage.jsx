import { useState } from "react";
import { Icon } from "../components/Icons";
import { tripHistory } from "../data/demoData";

export function HistoryPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Tous");
  const [period, setPeriod] = useState("Tous");
  const [sortOrder, setSortOrder] = useState("recent");
  const [selectedTrip, setSelectedTrip] = useState(null);

  const filtered = tripHistory
    .filter((trip) =>
      (status === "Tous" || trip.status === status) &&
      `${trip.from} ${trip.to}`.toLowerCase().includes(query.toLowerCase())
    );

  if (sortOrder === "oldest") filtered.reverse();

  function resetFilters() {
    setQuery("");
    setStatus("Tous");
    setPeriod("Tous");
    setSortOrder("recent");
  }

  return (
    <section className="history-page-layout">
      <section className="history-filter-panel" aria-labelledby="history-filter-title">
        <h2 id="history-filter-title">Filtrer vos courses</h2>
        <div className="history-filter-actions">
          <div className="history-period-tabs" role="group" aria-label="Période des courses">
            <button type="button" className={status === "Tous" && period === "Tous" ? "active" : ""} onClick={() => { setStatus("Tous"); setPeriod("Tous"); }}>
              <Icon name="car" size={20}/>
              Toutes les courses
            </button>
            <button type="button" className={period === "3mois" ? "active" : ""} onClick={() => setPeriod("3mois")}>
              <Icon name="calendar" size={20}/>
              Derniers 3 mois
            </button>
            <button type="button" className={period === "annee" ? "active" : ""} onClick={() => setPeriod("annee")}>
              <Icon name="calendar" size={20}/>
              Cette année
            </button>
          </div>
          <button type="button" className="history-reset-button" onClick={resetFilters}>
            <Icon name="trash" size={18}/>
            Réinitialiser
          </button>
        </div>
      </section>

      <div className="history-search-toolbar">
        <label className="history-search-field">
          <Icon name="search" size={20}/>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher une course..."
          />
        </label>
        <label className="history-sort-field">
          <span>Trier par :</span>
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="recent">Plus récent</option>
            <option value="oldest">Plus ancien</option>
          </select>
          <Icon name="chevron" size={16}/>
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Icon name="history" size={32}/>
          <h3>Aucun résultat à afficher</h3>
          <p>Modifiez les filtres ou votre recherche.</p>
        </div>
      ) : (
        <div className="history-trip-list">
          {filtered.map((trip) => (
            <article className="history-trip-row" key={trip.id}>
              <span className="history-trip-icon"><Icon name="car" size={25}/></span>
              <div className="history-trip-content">
                <div className="history-trip-route">
                  <span className="history-departure"><Icon name="pin" size={15}/>{trip.from}</span>
                  <Icon name="arrowRight" size={18}/>
                  <strong>{trip.to}</strong>
                </div>
                <div className="history-trip-meta">
                  <span><Icon name="pin" size={14}/>{trip.date}</span>
                  <i aria-hidden="true"/>
                  <span>{trip.amount}</span>
                </div>
              </div>
              <span className={`history-trip-status ${trip.status === "Annulée" ? "cancelled" : trip.status === "En cours" ? "current" : "completed"}`}>
                <Icon name={trip.status === "Annulée" ? "close" : trip.status === "En cours" ? "clock" : "check"} size={16}/>
                {trip.status}
              </span>
              <button
                type="button"
                className="history-detail-button"
                onClick={() => setSelectedTrip(trip)}
              >
                Voir le détail
                <Icon name="arrow" size={17}/>
              </button>
            </article>
          ))}
        </div>
      )}

      <footer className="history-pagination-footer">
        <p>Affichage de 1 à {filtered.length} sur {filtered.length} résultat{filtered.length > 1 ? "s" : ""}</p>
        <div className="history-pagination" aria-label="Pagination">
          <button type="button" className="history-page-arrow" aria-label="Page précédente" disabled><Icon name="arrowLeft" size={18}/></button>
          <button type="button" className="history-page-number active" aria-current="page">1</button>
          <button type="button" className="history-page-arrow" aria-label="Page suivante" disabled><Icon name="arrowRight" size={18}/></button>
        </div>
      </footer>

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
