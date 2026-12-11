import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Icon } from "../components/Icons";
import { initialNotifications } from "../data/demoData";

export function NotificationsPage({ onNavigate }) {
  const outletContext = useOutletContext();
  const routerNavigate = useNavigate();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("Toutes");

  const filtered = notifications.filter((item) => filter === "Toutes" || !item.read);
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
    <section className="page-layout">
      <div className="list-toolbar notifications-toolbar">
        <div className="filter-tabs" aria-label="Filtrer les notifications">
          {["Toutes", "Non lues"].map((tab) => (
            <button
              type="button"
              key={tab}
              className={filter === tab ? "active" : ""}
              onClick={() => setFilter(tab)}
            >
              {tab}
              {tab === "Non lues" && unreadCount > 0 ? ` (${unreadCount})` : ""}
            </button>
          ))}
        </div>
        {unreadCount > 0 && (
          <button type="button" className="secondary-button" onClick={markAllAsRead}>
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
        <div className="notifications-list">
          {filtered.map((item) => (
            <article
              key={item.id}
              className={`notification-card ${item.read ? "read" : "unread"}`}
            >
              <span className="notification-card-icon">
                <Icon name="bell" size={20}/>
              </span>
              <div className="notification-card-content">
                <div className="notification-card-top">
                  <strong>{item.title}</strong>
                  {!item.read && <span className="unread-badge">Non lue</span>}
                </div>
                <p>{item.message}</p>
                <small>{item.date}</small>
              </div>
              <div className="notification-card-actions">
                {!item.read && (
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => markAsRead(item.id)}
                  >
                    Marquer lue
                  </button>
                )}
                {item.target && (
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`Ouvrir ${item.target}`}
                    onClick={() => openNotification(item)}
                  >
                    <Icon name="arrow" size={18}/>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
