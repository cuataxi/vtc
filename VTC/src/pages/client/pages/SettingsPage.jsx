import { useEffect, useState } from "react";
import { Icon } from "../components/Icons";

const APP_VERSION = "1.0.0";
const THEME_STORAGE_KEY = "vtc-client-theme";
const LANGUAGE_STORAGE_KEY = "vtc-client-language";

const LANGUAGE_OPTIONS = ["Français", "Anglais", "Malagasy"];

const THEME_OPTIONS = [
  { value: "Clair", description: "Fond clair et contraste doux", icon: "sun" },
  { value: "Sombre", description: "Affichage aux tons foncés", icon: "moon" },
  { value: "Système", description: "Suivre l'appareil", icon: "monitor" },
];

function readSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return THEME_OPTIONS.some((option) => option.value === savedTheme) ? savedTheme : "Clair";
  } catch {
    return "Clair";
  }
}

function readSavedLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return LANGUAGE_OPTIONS.includes(savedLanguage) ? savedLanguage : "Français";
  } catch {
    return "Français";
  }
}

export function SettingsPage() {
  const [theme, setTheme] = useState(readSavedTheme);
  const [language, setLanguage] = useState(readSavedLanguage);
  const [openPreferences, setOpenPreferences] = useState(true);
  const [openAppInfo, setOpenAppInfo] = useState(true);
  const [openDanger, setOpenDanger] = useState(true);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [deleteFeedback, setDeleteFeedback] = useState("");

  useEffect(() => {
    if (!confirmDeleteOpen) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setConfirmDeleteOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [confirmDeleteOpen]);

  function handleThemeChange(nextTheme) {
    setTheme(nextTheme);
    setFeedback("");
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      setFeedback("Votre préférence a été enregistrée sur cet appareil.");
    } catch {
      setFeedback("Le choix est actif pour cette session, mais n'a pas pu être enregistré.");
    }
  }

  function handleLanguageChange(nextLanguage) {
    setLanguage(nextLanguage);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    } catch {
      // Le choix reste actif pour la session si le stockage local est indisponible.
    }
  }

  function handleDeleteRequest() {
    setConfirmDeleteOpen(false);
    setDeleteFeedback("Aucune suppression n'a été effectuée. Le service de suppression n'est pas connecté à cette démonstration.");
  }

  return (
    <section className="settings-page" aria-label="Paramètres du compte">
      <section className={`settings-section ${openPreferences ? "open" : "closed"}`} aria-labelledby="settings-preferences-title">
        <header className="settings-section-heading">
          <span className="settings-section-heading-icon preferences"><Icon name="palette" size={24}/></span>
          <div className="settings-section-heading-copy">
            <h2 id="settings-preferences-title">Préférences de l'application</h2>
            <p>Personnalisez l'apparence et les options d'affichage.</p>
          </div>
          <button type="button" className="settings-section-toggle" aria-expanded={openPreferences} aria-label={`${openPreferences ? "Réduire" : "Développer"} les préférences`} onClick={() => setOpenPreferences((current) => !current)}>
            <Icon name="chevron" size={20}/>
          </button>
        </header>

        {openPreferences && <div className="settings-section-body">
        <div className="settings-preference-block">
          <div className="settings-preference-heading">
            <div className="settings-preference-icon"><Icon name="sun" size={20}/></div>
            <div>
              <h3>Thème</h3>
              <p>Choisissez l'apparence de l'application.</p>
            </div>
          </div>
          <div className="settings-theme-options" role="group" aria-label="Thème de l'application">
            {THEME_OPTIONS.map((option) => (
              <button
                type="button"
                key={option.value}
                className={`settings-theme-option ${theme === option.value ? "selected" : ""}`}
                aria-pressed={theme === option.value}
                onClick={() => handleThemeChange(option.value)}
              >
                <span className="settings-theme-option-icon"><Icon name={option.icon} size={20}/></span>
                <span className="settings-theme-option-copy">
                  <strong>{option.value}</strong>
                </span>
                <span className="settings-theme-option-state" aria-hidden="true">
                  {theme === option.value && <Icon name="check" size={15}/>}
                </span>
              </button>
            ))}
          </div>
          {feedback && <p className="settings-feedback" role="status">{feedback}</p>}
        </div>

        <div className="settings-static-preferences">
          <div className="settings-static-preference">
            <span className="settings-static-icon"><Icon name="ruler" size={19}/></span>
            <span className="settings-static-copy">
              <strong>Unité de distance</strong>
              <small>Choisissez l'unité d'affichage</small>
            </span>
            <label className="settings-select-wrap">
              <span className="visually-hidden">Unité de distance</span>
              <select value="Kilomètres (km)" onChange={() => {}}>
                <option>Kilomètres (km)</option>
                <option>Mètres (m)</option>
              </select>
              <Icon name="chevron" size={16}/>
            </label>
          </div>
          <div className="settings-static-preference">
            <span className="settings-static-icon"><Icon name="globe" size={19}/></span>
            <span className="settings-static-copy">
              <strong>Langue</strong>
              <small>Sélectionnez votre langue</small>
            </span>
            <label className="settings-select-wrap">
              <span className="visually-hidden">Langue</span>
              <select value={language} onChange={(event) => handleLanguageChange(event.target.value)}>
                {LANGUAGE_OPTIONS.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <Icon name="chevron" size={16}/>
            </label>
          </div>
        </div>
        </div>}
      </section>

      <section className={`settings-section ${openAppInfo ? "open" : "closed"}`} aria-labelledby="settings-app-info-title">
        <header className="settings-section-heading">
          <span className="settings-section-heading-icon app-info"><Icon name="info" size={24}/></span>
          <div className="settings-section-heading-copy">
            <h2 id="settings-app-info-title">Informations sur l'application</h2>
            <p>Consultez les informations utiles.</p>
          </div>
          <button type="button" className="settings-section-toggle" aria-expanded={openAppInfo} aria-label={`${openAppInfo ? "Réduire" : "Développer"} les informations`} onClick={() => setOpenAppInfo((current) => !current)}>
            <Icon name="chevron" size={20}/>
          </button>
        </header>
        {openAppInfo && <div className="settings-section-body">
        <div className="settings-app-version">
          <span className="settings-static-icon"><Icon name="receipt" size={19}/></span>
          <span className="settings-static-copy">
            <strong>Version actuelle</strong>
            <small>Espace Client VTC</small>
          </span>
          <span className="settings-version-badge">v{APP_VERSION}</span>
        </div>
        </div>}
      </section>

      <section className={`settings-danger-panel ${openDanger ? "open" : "closed"}`} aria-labelledby="settings-danger-title">
        <div className="settings-danger-heading">
          <span className="settings-danger-icon"><Icon name="trash" size={20}/></span>
          <div className="settings-section-heading-copy">
            <h2 id="settings-danger-title">Gestion de compte</h2>
            <p>Cette action est irréversible. Assurez-vous bien de votre choix.</p>
          </div>
          <button type="button" className="settings-section-toggle" aria-expanded={openDanger} aria-label={`${openDanger ? "Réduire" : "Développer"} la zone de danger`} onClick={() => setOpenDanger((current) => !current)}>
            <Icon name="chevron" size={20}/>
          </button>
        </div>
        {openDanger && <div className="settings-danger-body">
          <div className="settings-danger-content">
            <div>
              <h3>Supprimer mon compte</h3>
              <p>La suppression définitive retire votre compte et les données qui lui sont associées.</p>
            </div>
            <button type="button" className="settings-delete-button" onClick={() => { setDeleteFeedback(""); setConfirmDeleteOpen(true); }}>
              <Icon name="trash" size={17}/>
              Supprimer mon compte
            </button>
          </div>
          {deleteFeedback && <p className="settings-delete-feedback" role="status">{deleteFeedback}</p>}
        </div>}
      </section>

      {confirmDeleteOpen && (
        <div className="client-modal-backdrop" onClick={() => setConfirmDeleteOpen(false)}>
          <div className="client-modal settings-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="delete-account-title" onClick={(event) => event.stopPropagation()}>
            <div className="client-modal-header">
              <h3 id="delete-account-title">Confirmer la demande</h3>
              <button type="button" className="client-modal-close" aria-label="Fermer" onClick={() => setConfirmDeleteOpen(false)}><Icon name="close" size={18}/></button>
            </div>
            <div className="client-modal-body">
              <p className="settings-modal-text">Cette action serait irréversible. Le service de suppression n'est pas connecté à cette démonstration : aucun compte ni aucune donnée ne seront supprimés ici.</p>
              <p className="settings-confirm-note">Vous pouvez contacter l'assistance pour demander la suppression de votre compte.</p>
              <div className="client-modal-actions">
                <button type="button" className="secondary-button" onClick={() => setConfirmDeleteOpen(false)}>Annuler</button>
                <button type="button" className="settings-delete-button" onClick={handleDeleteRequest}>Continuer</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
