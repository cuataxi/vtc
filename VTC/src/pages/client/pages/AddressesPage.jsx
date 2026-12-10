import { useState } from "react";
import { Icon } from "../components/Icons";
import { initialSavedAddresses } from "../data/demoData";

export function AddressesPage() {
  const [addresses, setAddresses] = useState(initialSavedAddresses);
  const [editingId, setEditingId] = useState(null);
  const [draftAddress, setDraftAddress] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [feedback, setFeedback] = useState("");

  const homeAddress = addresses.find((item) => item.type === "home");
  const workAddress = addresses.find((item) => item.type === "work");
  const otherAddresses = addresses.filter((item) => item.type === "other");

  function startEdit(item) {
    setEditingId(item.id);
    setDraftAddress(item.address);
    setFeedback("");
  }

  function saveEdit(id) {
    if (!draftAddress.trim()) {
      setFeedback("Vérifiez les informations saisies.");
      return;
    }
    setAddresses((current) =>
      current.map((item) => (item.id === id ? { ...item, address: draftAddress.trim() } : item))
    );
    setEditingId(null);
    setDraftAddress("");
    setFeedback("Adresse mise à jour localement. La sauvegarde finale nécessitera le système.");
  }

  function savePreset(type, label) {
    if (!draftAddress.trim()) {
      setFeedback("Vérifiez les informations saisies.");
      return;
    }
    setAddresses((current) => {
      const exists = current.some((item) => item.type === type);
      if (exists) {
        return current.map((item) => (item.type === type ? { ...item, address: draftAddress.trim() } : item));
      }
      return [...current, { id: `addr-${type}`, type, label, address: draftAddress.trim() }];
    });
    setEditingId(null);
    setDraftAddress("");
    setFeedback("Adresse enregistrée localement.");
  }

  function handleAddOther(event) {
    event.preventDefault();
    if (!newLabel.trim() || !newAddress.trim()) {
      setFeedback("Vérifiez les informations saisies.");
      return;
    }
    setAddresses((current) => [
      ...current,
      {
        id: `addr-${Date.now()}`,
        type: "other",
        label: newLabel.trim(),
        address: newAddress.trim(),
      },
    ]);
    setNewLabel("");
    setNewAddress("");
    setFeedback("Nouvelle adresse ajoutée localement.");
  }

  function removeAddress(id) {
    setAddresses((current) => current.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setDraftAddress("");
    }
    setFeedback("Adresse supprimée de la liste.");
  }

  return (
    <section className="page-layout">
      <div className="page-heading">
        <div>
          <p>Espace client</p>
          <h1>Mes adresses</h1>
        </div>
      </div>

      {feedback && <p className="inline-feedback" role="status">{feedback}</p>}

      <div className="addresses-layout">
        <div className="addresses-presets">
          <article className="address-card">
            <div className="address-card-main">
              <span className="address-icon"><Icon name="home" size={20}/></span>
              <div className="address-info">
                <strong>Domicile</strong>
                {editingId === "addr-home" ? (
                  <input
                    className="address-inline-input"
                    value={draftAddress}
                    onChange={(event) => setDraftAddress(event.target.value)}
                    placeholder="Indiquez votre adresse domicile"
                  />
                ) : (
                  <p>{homeAddress ? homeAddress.address : "Aucune adresse enregistrée"}</p>
                )}
              </div>
            </div>
            <div className="address-actions">
              {editingId === "addr-home" ? (
                <>
                  <button type="button" className="secondary-button" onClick={() => setEditingId(null)}>Annuler</button>
                  <button type="button" className="primary-button" onClick={() => savePreset("home", "Domicile")}>Enregistrer</button>
                </>
              ) : (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setEditingId("addr-home");
                    setDraftAddress(homeAddress ? homeAddress.address : "");
                  }}
                >
                  <Icon name="edit" size={16}/>
                  {homeAddress ? "Modifier" : "Ajouter"}
                </button>
              )}
            </div>
          </article>

          <article className="address-card">
            <div className="address-card-main">
              <span className="address-icon"><Icon name="flag" size={20}/></span>
              <div className="address-info">
                <strong>Travail</strong>
                {editingId === "addr-work" ? (
                  <input
                    className="address-inline-input"
                    value={draftAddress}
                    onChange={(event) => setDraftAddress(event.target.value)}
                    placeholder="Indiquez votre adresse de travail"
                  />
                ) : (
                  <p>{workAddress ? workAddress.address : "Aucune adresse enregistrée"}</p>
                )}
              </div>
            </div>
            <div className="address-actions">
              {editingId === "addr-work" ? (
                <>
                  <button type="button" className="secondary-button" onClick={() => setEditingId(null)}>Annuler</button>
                  <button type="button" className="primary-button" onClick={() => savePreset("work", "Travail")}>Enregistrer</button>
                </>
              ) : (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setEditingId("addr-work");
                    setDraftAddress(workAddress ? workAddress.address : "");
                  }}
                >
                  <Icon name="edit" size={16}/>
                  {workAddress ? "Modifier" : "Ajouter"}
                </button>
              )}
            </div>
          </article>

          <section className="other-addresses-section">
            <h2>Autres adresses</h2>
            {otherAddresses.length === 0 ? (
              <div className="empty-state home-empty-state">
                <Icon name="pin" size={28}/>
                <h3>Aucune autre adresse</h3>
                <p>Ajoutez vos lieux fréquents pour les retrouver plus rapidement.</p>
              </div>
            ) : (
              <div className="other-addresses-list">
                {otherAddresses.map((item) => (
                  <article className="address-card" key={item.id}>
                    <div className="address-card-main">
                      <span className="address-icon"><Icon name="pin" size={20}/></span>
                      <div className="address-info">
                        <strong>{item.label}</strong>
                        {editingId === item.id ? (
                          <input
                            className="address-inline-input"
                            value={draftAddress}
                            onChange={(event) => setDraftAddress(event.target.value)}
                            placeholder="Adresse complète"
                          />
                        ) : (
                          <p>{item.address}</p>
                        )}
                      </div>
                    </div>
                    <div className="address-actions">
                      {editingId === item.id ? (
                        <>
                          <button type="button" className="secondary-button" onClick={() => setEditingId(null)}>Annuler</button>
                          <button type="button" className="primary-button" onClick={() => saveEdit(item.id)}>Enregistrer</button>
                        </>
                      ) : (
                        <>
                          <button type="button" className="icon-button" aria-label={`Modifier ${item.label}`} onClick={() => startEdit(item)}>
                            <Icon name="edit" size={17}/>
                          </button>
                          <button type="button" className="icon-button danger" aria-label={`Supprimer ${item.label}`} onClick={() => removeAddress(item.id)}>
                            <Icon name="trash" size={17}/>
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <form className="address-add-form" onSubmit={handleAddOther}>
          <h2>Ajouter une adresse</h2>
          <label>
            <span>Nom du lieu</span>
            <input
              value={newLabel}
              onChange={(event) => setNewLabel(event.target.value)}
              placeholder="Exemple : Université, Salle de sport"
            />
          </label>
          <label>
            <span>Adresse</span>
            <input
              value={newAddress}
              onChange={(event) => setNewAddress(event.target.value)}
              placeholder="Quartier ou repère précis"
            />
          </label>
          <button type="submit" className="primary-button">
            <Icon name="plus" size={18}/>
            Ajouter l'adresse
          </button>
        </form>
      </div>
    </section>
  );
}
