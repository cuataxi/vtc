import { useState } from "react";
import { Icon } from "../components/Icons";

export function SecurityPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [twoStepEnabled, setTwoStepEnabled] = useState(false);
  const [feedback, setFeedback] = useState("");

  function handlePasswordSubmit(event) {
    event.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      setFeedback("Vérifiez les informations saisies.");
      return;
    }
    if (newPassword.length < 8) {
      setFeedback("Le nouveau mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback("La confirmation du mot de passe ne correspond pas.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setFeedback("La demande de mise à jour est prête. La validation nécessitera la confirmation du système.");
  }

  return (
    <section className="page-layout">
      <div className="page-heading">
        <div>
          <p>Protection du compte</p>
          <h1>Sécurité</h1>
        </div>
      </div>

      <div className="security-layout">
        <section className="security-info-panel">
          <h2>État de sécurité du compte</h2>
          <div className="security-status-list">
            <article>
              <span className="security-icon"><Icon name="phone" size={18}/></span>
              <div>
                <strong>Numéro de téléphone</strong>
                <p>Vérifié pour les confirmations de course</p>
              </div>
              <span className="trip-status">Vérifié</span>
            </article>

            <article>
              <span className="security-icon"><Icon name="shield" size={18}/></span>
              <div>
                <strong>Session active</strong>
                <p>Appareil actuel — Connexion client protégée</p>
              </div>
              <span className="trip-status">Active</span>
            </article>

            <label className="settings-toggle-item">
              <div>
                <strong>Vérification renforcée à la connexion</strong>
                <p>Demander une confirmation supplémentaire lors d'une nouvelle connexion.</p>
              </div>
              <input
                type="checkbox"
                checked={twoStepEnabled}
                onChange={(event) => {
                  setTwoStepEnabled(event.target.checked);
                  setFeedback("Préférence de sécurité mise à jour localement.");
                }}
              />
            </label>
          </div>
        </section>

        <form className="security-form-panel" onSubmit={handlePasswordSubmit}>
          <h2>Modifier le mot de passe</h2>
          <label className="modal-field">
            <span>Mot de passe actuel</span>
            <input
              type="password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              placeholder="Saisissez votre mot de passe actuel"
            />
          </label>
          <label className="modal-field">
            <span>Nouveau mot de passe</span>
            <input
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              placeholder="Au moins 8 caractères"
            />
          </label>
          <label className="modal-field">
            <span>Confirmer le nouveau mot de passe</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Confirmez le nouveau mot de passe"
            />
          </label>

          {feedback && <p className="inline-feedback" role="status">{feedback}</p>}

          <div className="form-actions">
            <button type="submit" className="primary-button">
              Mettre à jour le mot de passe
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
