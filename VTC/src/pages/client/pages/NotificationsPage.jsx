import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Icon } from "../components/Icons";
import { initialNotifications } from "../data/demoData";

export function NotificationsPage({ onNavigate }) {
  const outletContext = useOutletContext();
  const routerNavigate = useNavigate();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("Toutes");

  const categoryOptions = [
    { label: "Toutes", icon: "grid" },
    { label: "Courses", icon: "car" },
    { label: "Paiements", icon: "card" },
    { label: "Sécurité", icon: "shield" },
    { label: "Informations", icon: "megaphone" },
  ];

  function getCategory(item) {
    const title = item.title.toLowerCase();
    if (title.includes("paiement") || title.includes("facture") || title.includes("remboursement")) return "Paiements";
    if (title.includes("sécurité") || title.includes("mot de passe") || title.includes("connexion") || title.includes("profil")) return "Sécurité";
    if (title.includes("version") || title.includes("application") || title.includes("mise à jour")) return "Informations";
    return "Courses";
  }

  const filtered = notifications.filter((item) =>
    filter === "Toutes" || getCategory(item) === filter
  );
  const unreadCount = notifications.filter((item) => !item.read).length;

  function markAsRead(id) {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  }

  function markAllAsRead() {
    setNotifications((current) => current.map((item) => ({ ...item, read: true })));
  }

  function openNotification(item) {
    markAsRead(item.id);
    if (item.target) {
      if (onNavigate) onNavigate(item.target);
      else if (outletContext?.navigate) outletContext.navigate(item.target);
      else {
        const routes = { Historique: "/client/historique", Profil: "/client/profil", Accueil: "/client/accueil" };
        routerNavigate(routes[item.target] || "/client/accueil");
      }
    }
  }

  return (
    <section className="notifications-page-layout">
      <div className="notifications-toolbar">
        <div className="notifications-category-tabs" role="group" aria-label="Filtrer les notifications">
          {categoryOptions.map((tab) => (
            <button
              type="button"
              key={tab.label}
              className={filter === tab.label ? "active" : ""}
              onClick={() => setFilter(tab.label)}
            >
              <Icon name={tab.icon} size={20}/>
              {tab.label}
            </button>
          ))}
        </div>
        {unreadCount > 0 && (
          <button type="button" className="notifications-read-all" onClick={markAllAsRead}>
            Tout marquer comme lu
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Icon name="bell" size={32}/>
          <h3>Aucune notification à afficher</h3>
          <p>Vos alertes de courses et de compte apparaîtront ici.</p>
        </div>
      ) : (
        <>
          <div className="notifications-list">
            {filtered.map((item) => {
              const category = getCategory(item);
              const categoryIcon = category === "Paiements" ? "card" : category === "Sécurité" ? "shield" : category === "Informations" ? "megaphone" : item.title.includes("terminée") ? "check" : "car";

              return (
                <article
                  key={item.id}
                  className={`notification-card ${item.read ? "read" : "unread"}`}
                >
                  <span className="notification-card-icon">
                    <Icon name={categoryIcon} size={26}/>
                  </span>
                  <div className="notification-card-content">
                    <div className="notification-card-top">
                      <strong>{item.title}</strong>
                      {category !== "Sécurité" && <span className="unread-badge">{category}</span>}
                    </div>
                    <p>{item.message}</p>
                    <small><Icon name="clock" size={15}/>{item.date}</small>
                  </div>
                  <div className="notification-card-actions">
                    {!item.read && (
                      <button
                        type="button"
                        className="notification-mark-button"
                        onClick={() => markAsRead(item.id)}
                      >
                        Marquer lue
                      </button>
                    )}
                    {item.target && (
                      <button
                        type="button"
                        className="notification-open-button"
                        aria-label={`Ouvrir ${item.target}`}
                        onClick={() => openNotification(item)}
                      >
                        <Icon name="arrow" size={20}/>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <footer className="notifications-pagination-footer">
            <p>Affichage de 1 à {filtered.length} sur {filtered.length} résultat{filtered.length > 1 ? "s" : ""}</p>
            <div className="notifications-pagination" aria-label="Pagination">
              <button type="button" className="notifications-page-arrow" aria-label="Page précédente" disabled><Icon name="arrowLeft" size={18}/></button>
              <button type="button" className="notifications-page-number active" aria-current="page">1</button>
              <button type="button" className="notifications-page-arrow" aria-label="Page suivante" disabled><Icon name="arrowRight" size={18}/></button>
            </div>
          </footer>
        </>
      )}
    </section>
  );
}
