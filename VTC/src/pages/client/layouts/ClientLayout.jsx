import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import "../styles/client-app.css";
import { Icon } from "../components/Icons";

const navigation = [
  { label: "Accueil", path: "/client/accueil", icon: "home", description: "Réservez facilement votre trajet en quelques clics." },
  { label: "Historique", path: "/client/historique", icon: "history", description: "Retrouvez tous vos trajets précédents." },
  { label: "Adresses", path: "/client/adresses", icon: "flag", description: "Gérez vos adresses domicile, travail et lieux favoris." },
  { label: "Notifications", path: "/client/notifications", icon: "bell", description: "Consultez vos alertes de compte et de courses." },
  { label: "Paramètres", path: "/client/parametres", icon: "settings", description: "Personnalisez les préférences de l'application." },
  { label: "Sécurité", path: "/client/securite", icon: "shield", description: "Protégez votre compte et vos accès." },
  { label: "Profil", path: "/client/profil", icon: "user", description: "Gérez vos informations personnelles." },
  { label: "Assistance", path: "/client/assistance", icon: "headset", description: "Obtenez de l'aide pour votre compte ou vos courses." },
];

const labelRoutes = {
  "Accueil": "/client/accueil",
  "Offres": "/client/offres",
  "Historique": "/client/historique",
  "Adresses": "/client/adresses",
  "Notifications": "/client/notifications",
  "Paramètres": "/client/parametres",
  "Sécurité": "/client/securite",
  "Profil": "/client/profil",
  "Devenir chauffeur": "/client/devenir-chauffeur",
  "Assistance": "/client/assistance",
};

const subPageMeta = {
  "/client/offres": {
    label: "Offres",
    description: "Comparez les propositions des chauffeurs disponibles.",
  },
  "/client/devenir-chauffeur": {
    label: "Devenir chauffeur",
    description: "Complétez votre dossier chauffeur en quelques étapes.",
  },
};

export function ClientLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const activeNavigation =
    navigation.find((item) => item.path === location.pathname) ||
    subPageMeta[location.pathname] || {
      label: "Page introuvable",
      description: "Cette page n'existe pas dans l'espace client.",
    };

  function navigateTo(destination) {
    const destinationPath = destination.startsWith("/")
      ? destination
      : labelRoutes[destination] || "/client/accueil";
    navigate(destinationPath);
    setMobileOpen(false);
  }

  return (
    <div className="client-shell">
      {mobileOpen && <button type="button" className="sidebar-overlay" aria-label="Fermer le menu" onClick={() => setMobileOpen(false)}/>}
      <aside className={`client-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand"><div className="brand-mark">
          <span>VTC</span></div></div>
        <nav className="client-navigation" aria-label="Navigation principale">
          {navigation.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              <Icon name={item.icon} size={21}/><span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        {/* <div className="sidebar-help"><Icon name="headset" size={30}/><h3>Besoin d'aide ?</h3><p>Notre équipe est là pour vous accompagner.</p><button type="button" className="contact-button" onClick={() => navigateTo("Assistance")}>Nous contacter</button></div> */}
      </aside>

      <main className="client-main">
        <header className="topbar">
          <button type="button" className="mobile-menu-button" aria-label="Ouvrir le menu" onClick={() => setMobileOpen(true)}><Icon name="menu" size={22}/></button>
          <div className="welcome"><h1>{activeNavigation.label}</h1><p>{activeNavigation.description}</p></div>
          <div className="account-actions">
            <button type="button" className="notification-button" aria-label="Notifications" onClick={() => navigateTo("Notifications")}><Icon name="bell" size={18}/></button>
            <button type="button" className="account-button" onClick={() => navigateTo("Profil")}><span className="avatar"><Icon name="user" size={27}/></span><span>Client</span><Icon name="chevron" size={16}/></button>
          </div>
        </header>

        <Outlet context={{ navigate: navigateTo }} />

        <nav className="client-floating-nav" aria-label="Navigation rapide">
          <button
            type="button"
            className="client-floating-nav__item"
            aria-label="Notifications"
            title="Notifications"
            onClick={() => navigateTo("Notifications")}
          >
            <Icon name="bell" size={21}/>
          </button>
          <button
            type="button"
            className="client-floating-nav__item"
            aria-label="Assistance"
            title="Assistance"
            onClick={() => navigateTo("Assistance")}
          >
            <Icon name="headset" size={21}/>
          </button>
          <button
            type="button"
            className="client-floating-nav__item"
            aria-label="Mon profil"
            title="Mon profil"
            onClick={() => navigateTo("Profil")}
          >
            <Icon name="user" size={21}/>
          </button>
        </nav>
      </main>
    </div>
  );
}
