import { useState } from "react";
import "../styles/client-app.css";
import { Icon } from "../components/Icons";
import { HomePage } from "../pages/HomePage";
import { HistoryPage } from "../pages/HistoryPage";
import { AddressesPage } from "../pages/AddressesPage";
import { NotificationsPage } from "../pages/NotificationsPage";
import { SettingsPage } from "../pages/SettingsPage";
import { SecurityPage } from "../pages/SecurityPage";
import { ProfilePage } from "../pages/ProfilePage";
import { AssistancePage } from "../pages/AssistancePage";

const navigation = [
  { label: "Accueil", icon: "home", description: "Réservez facilement votre trajet en quelques clics." },
  { label: "Historique", icon: "history", description: "Suivez votre course en cours et retrouvez vos trajets." },
  { label: "Adresses", icon: "pin", description: "Gérez vos adresses domicile, travail et lieux favoris." },
  { label: "Notifications", icon: "bell", description: "Consultez vos alertes de compte et de courses." },
  { label: "Paramètres", icon: "settings", description: "Personnalisez les préférences de l'application." },
  { label: "Sécurité", icon: "shield", description: "Protégez votre compte et vos accès." },
  { label: "Profil", icon: "user", description: "Gérez vos informations personnelles." },
  { label: "Assistance", icon: "headset", description: "Obtenez de l'aide pour votre compte ou vos courses." },
];

export function ClientApp() {
  const [activePage, setActivePage] = useState("Accueil");
  const [mobileOpen, setMobileOpen] = useState(false);

  function navigate(page) {
    setActivePage(page);
    setMobileOpen(false);
  }

  const activeNavigation = navigation.find((item) => item.label === activePage) || navigation[0];

  return (
    <div className="client-shell">
      {mobileOpen && <button type="button" className="sidebar-overlay" aria-label="Fermer le menu" onClick={() => setMobileOpen(false)}/>}
      <aside className={`client-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand"><div className="brand-mark"><svg viewBox="0 0 150 48" aria-hidden="true"><path d="M9 35Q17 17 37 15L57 6Q83-1 105 13L124 16Q137 18 143 34" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/><path d="M18 30Q27 20 39 21M110 17Q122 19 131 28" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg><span>VTC</span></div></div>
        <nav className="client-navigation" aria-label="Navigation principale">
          {navigation.map((item) => <button type="button" key={item.label} className={`nav-item ${activePage === item.label ? "active" : ""}`} onClick={() => navigate(item.label)}><Icon name={item.icon} size={21}/><span>{item.label}</span></button>)}
        </nav>
        <div className="sidebar-help"><Icon name="headset" size={30}/><h3>Besoin d'aide ?</h3><p>Notre équipe est là pour vous accompagner.</p><button type="button" className="contact-button" onClick={() => navigate("Assistance")}>Nous contacter</button></div>
      </aside>

      <main className="client-main">
        <header className="topbar">
          <button type="button" className="mobile-menu-button" aria-label="Ouvrir le menu" onClick={() => setMobileOpen(true)}><Icon name="menu" size={22}/></button>
          <div className="welcome"><h1>{activeNavigation.label}</h1><p>{activeNavigation.description}</p></div>
          <div className="account-actions">
            <button type="button" className="notification-button" aria-label="Notifications" onClick={() => navigate("Notifications")}><Icon name="bell" size={18}/></button>
            <button type="button" className="account-button" onClick={() => navigate("Profil")}><span className="avatar"><Icon name="user" size={27}/></span><span>Client</span><Icon name="chevron" size={16}/></button>
          </div>
        </header>

        {activePage === "Accueil" && <HomePage onNavigate={navigate}/>} 
        {activePage === "Historique" && <HistoryPage/>} 
        {activePage === "Adresses" && <AddressesPage/>} 
        {activePage === "Notifications" && <NotificationsPage onNavigate={navigate}/>} 
        {activePage === "Paramètres" && <SettingsPage/>} 
        {activePage === "Sécurité" && <SecurityPage/>} 
        {activePage === "Profil" && <ProfilePage/>} 
        {activePage === "Assistance" && <AssistancePage/>} 
      </main>
    </div>
  );
}
