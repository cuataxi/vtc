import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "../components/Icons";

export function ProfilePage() {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("Client VTC");
  const [phone, setPhone] = useState("+261 34 00 000 00");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");

  function save(event) {
    event.preventDefault();
    setEditing(false);
    setFeedback("La mise à jour nécessite la confirmation du système.");
  }

  return (
    <section className="page-layout">
      <div className="profile-layout">
        <aside className="profile-summary">
          <div className="profile-avatar">
            <Icon name="user" size={38} />
          </div>
          <h2>{name}</h2>
          <p>Compte client</p>
          <div className="profile-summary-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => setEditing(true)}
            >
              <Icon name="edit" size={16} />
              Modifier le profil
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={() => navigate("/client/devenir-chauffeur")}
            >
              <Icon name="car" size={16} />
              Devenir chauffeur
            </button>
          </div>
        </aside>
        <form className="profile-form" onSubmit={save}>
          <div className="profile-form-heading">
            <h2>Informations personnelles</h2>
            {!editing && (
              <button
                type="button"
                className="text-link"
                onClick={() => setEditing(true)}
              >
                <Icon name="edit" size={16} />
                Modifier
              </button>
            )}
          </div>
          <div className="profile-fields">
            <label>
              <span>Nom complet</span>
              <input
                value={name}
                disabled={!editing}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label>
              <span>Téléphone</span>
              <input
                value={phone}
                disabled={!editing}
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>
            <label>
              <span>Adresse e-mail</span>
              <input
                type="email"
                value={email}
                disabled={!editing}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Non renseignée"
              />
            </label>
          </div>
          {feedback && (
            <p className="inline-feedback" role="status">
              {feedback}
            </p>
          )}
          {editing && (
            <div className="form-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setEditing(false)}
              >
                Annuler
              </button>
              <button type="submit" className="primary-button">
                Enregistrer
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
