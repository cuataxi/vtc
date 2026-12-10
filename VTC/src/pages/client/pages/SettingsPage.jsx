import { useState } from "react";
import { Icon } from "../components/Icons";

const APP_VERSION = "1.0.0";

const THEME_OPTIONS = ["Clair", "Sombre", "Système"];
const DISTANCE_OPTIONS = ["Kilomètres (km)", "Milles (mi)"];
const LANGUAGE_OPTIONS = ["Français", "Malagasy", "English"];

export function SettingsPage() {
  const [openAccordion, setOpenAccordion] = useState("theme");
  const [theme, setTheme] = useState("Clair");
  const [distanceUnit, setDistanceUnit] = useState("Kilomètres (km)");
  const [language, setLanguage] = useState("Français");
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [feedback, setFeedback] = useState("");

  function openSection(section) {
    setOpenAccordion((current) => current === section ? null : section);
    setFeedback("");
  }

  function handleSaveOption(message) {
    setFeedback(message);
  }

  function handleDeleteRequest() {
    setConfirmDeleteOpen(false);
    setFeedback("La suppression du compte nécessite la confirmation du système.");
  }

  const menuItems = [
    { id: "theme", title: "Thème de l'application", value: theme, icon: "settings" },
    { id: "distance", title: "Unité de distance", value: distanceUnit, icon: "target" },
    { id: "language", title: "Langue", value: language, icon: "mail" },
    { id: "version", title: "Version application", value: `v${APP_VERSION}`, icon: "history" },
    { id: "delete", title: "Suppression de compte", value: "Fermer votre compte", icon: "trash", danger: true },
  ];

  return (
    <section className="page-layout">
      <div className="page-heading">
        <div>
          <p>Préférences utilisateur</p>
          <h1>Paramètres</h1>
        </div>
      </div>

      <div className="settings-accordion-list">
        {menuItems.map((item) => {
          const isOpen = openAccordion === item.id;

          return (
            <article className={`settings-accordion ${item.danger ? "danger" : ""} ${isOpen ? "open" : ""}`} key={item.id}>
              <button
                type="button"
                className="settings-accordion-header"
                aria-expanded={isOpen}
                onClick={() => openSection(item.id)}
              >
                <span className="settings-menu-icon"><Icon name={item.icon} size={20}/></span>
                <span className="settings-menu-text">
                  <strong>{item.title}</strong>
                  <small>{item.value}</small>
                </span>
                <span className="settings-accordion-arrow"><Icon name="chevron" size={18}/></span>
              </button>

              {isOpen && (
                <div className="settings-accordion-content">
                  {item.id === "theme" && (
                    <div className="settings-choice-grid" aria-label="Choisir le thème">
                      {THEME_OPTIONS.map((option) => (
                        <button
                          type="button"
                          key={option}
                          className={`settings-choice-button ${theme === option ? "selected" : ""}`}
                          aria-pressed={theme === option}
                          onClick={() => { setTheme(option); handleSaveOption("Thème mis à jour localement."); }}
                        >
                          <span className="settings-choice-icon"><Icon name="settings" size={18}/></span>
                          <span>{option}</span>
                          {theme === option && <Icon name="check" size={17}/>}
                        </button>
                      ))}
                    </div>
                  )}

                  {item.id === "distance" && (
                    <div className="settings-choice-grid" aria-label="Choisir l'unité de distance">
                      {DISTANCE_OPTIONS.map((option) => (
                        <button
                          type="button"
                          key={option}
                          className={`settings-choice-button ${distanceUnit === option ? "selected" : ""}`}
                          aria-pressed={distanceUnit === option}
                          onClick={() => { setDistanceUnit(option); handleSaveOption("Unité de distance mise à jour localement."); }}
                        >
                          <span className="settings-choice-icon"><Icon name="target" size={18}/></span>
                          <span>{option}</span>
                          {distanceUnit === option && <Icon name="check" size={17}/>}
                        </button>
                      ))}
                    </div>
                  )}

                  {item.id === "language" && (
                    <div className="settings-choice-grid" aria-label="Choisir la langue">
                      {LANGUAGE_OPTIONS.map((option) => (
                        <button
                          type="button"
                          key={option}
                          className={`settings-choice-button ${language === option ? "selected" : ""}`}
                          aria-pressed={language === option}
                          onClick={() => { setLanguage(option); handleSaveOption("Langue mise à jour localement."); }}
                        >
                          <span className="settings-choice-icon"><Icon name="mail" size={18}/></span>
                          <span>{option}</span>
                          {language === option && <Icon name="check" size={17}/>}
                        </button>
                      ))}
                    </div>
                  )}

                  {item.id === "version" && (
                    <div className="trip-detail-list">
                      <div><span>Application</span><strong>Espace Client VTC</strong></div>
                      <div><span>Version actuelle</span><strong>v{APP_VERSION}</strong></div>
                      <div><span>État</span><strong>À jour</strong></div>
                    </div>
                  )}

                  {item.id === "delete" && (
                    <div className="settings-danger-zone">
                      <div>
                        <h2>Supprimer votre compte</h2>
                        <p>Cette action demande la fermeture définitive de votre compte client et de ses données associées.</p>
                      </div>
                      <button type="button" className="logout-button settings-delete-button" onClick={() => setConfirmDeleteOpen(true)}>
                        <Icon name="trash" size={17}/>Supprimer mon compte
                      </button>
                    </div>
                  )}

                  {feedback && item.id !== "version" && item.id !== "delete" && (
                    <p className="inline-feedback" role="status">{feedback}</p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {confirmDeleteOpen && (
        <div className="client-modal-backdrop" onClick={() => setConfirmDeleteOpen(false)}>
          <div className="client-modal" role="dialog" aria-modal="true" aria-labelledby="delete-account-title" onClick={(event) => event.stopPropagation()}>
            <div className="client-modal-header">
              <h3 id="delete-account-title">Confirmer la suppression</h3>
              <button type="button" className="client-modal-close" aria-label="Fermer" onClick={() => setConfirmDeleteOpen(false)}><Icon name="close" size={18}/></button>
            </div>
            <div className="client-modal-body">
              <p className="settings-modal-text">Voulez-vous vraiment demander la suppression de votre compte ?</p>
              <div className="client-modal-actions">
                <button type="button" className="secondary-button" onClick={() => setConfirmDeleteOpen(false)}>Annuler</button>
                <button type="button" className="logout-button settings-delete-button" onClick={handleDeleteRequest}>Confirmer la suppression</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
