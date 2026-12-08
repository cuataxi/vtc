import { useState } from "react";
import { Icon } from "../components/Icons";
import { tripHistory } from "../data/demoData";

export function HistoryPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Tous");
  const filtered = tripHistory.filter((trip) => (status === "Tous" || trip.status === status) && `${trip.from} ${trip.to}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="page-layout">
      <div className="page-heading"><div><p>Espace client</p><h1>Historique des courses</h1></div></div>
      <div className="history-toolbar"><label className="search-field"><Icon name="search" size={19}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un trajet"/></label><label className="select-field"><span>Statut</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option>Tous</option><option>Terminée</option><option>Annulée</option></select></label></div>
      {filtered.length === 0 ? <div className="empty-state"><Icon name="history" size={32}/><h3>Aucun résultat à afficher</h3><p>Modifiez les filtres ou votre recherche.</p></div> : <div className="history-table"><div className="history-table-head"><span>Trajet</span><span>Date</span><span>Statut</span><span>Montant</span><span/></div>{filtered.map((trip) => <article className="history-table-row" key={trip.id}><div className="history-table-trip"><span className="history-route-icon"><Icon name="pin" size={19}/></span><div><strong>{trip.from}</strong><small>→ {trip.to}</small></div></div><span>{trip.date}</span><span className={`history-status ${trip.status === "Annulée" ? "cancelled" : ""}`}>{trip.status}</span><span>{trip.amount}</span><button type="button" className="icon-button" aria-label="Voir les détails"><Icon name="arrow" size={18}/></button></article>)}</div>}
    </section>
  );
}
