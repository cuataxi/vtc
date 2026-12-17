import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "../components/Icons";
import { vehicleCategories } from "../data/demoData";

const STEPS = [
  { id: 1, title: "Véhicule", description: "Catégorie et caractéristiques" },
  { id: 2, title: "Identité", description: "Informations personnelles" },
  { id: 3, title: "Documents", description: "Permis, CIN et carte grise" },
  { id: 4, title: "Validation", description: "Vérification avant envoi" },
];

export function BecomeDriverPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Étape 1 : Véhicule
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleBrand, setVehicleBrand] = useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleSeats, setVehicleSeats] = useState("4");

  // Étape 2 : Informations personnelles
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [fullName, setFullName] = useState("Client VTC");
  const [birthDate, setBirthDate] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("+261 34 00 000 00");
  const [email, setEmail] = useState("");

  // Étape 3 : Documents officiels
  const [licenseFront, setLicenseFront] = useState(null);
  const [licenseBack, setLicenseBack] = useState(null);
  const [cinFront, setCinFront] = useState(null);
  const [cinBack, setCinBack] = useState(null);
  const [registrationCard, setRegistrationCard] = useState(null);

  // Étape 4 : Engagement
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  useEffect(() => {
    const urls = [profilePhoto, licenseFront, licenseBack, cinFront, cinBack, registrationCard]
      .filter((item) => item?.previewUrl)
      .map((item) => item.previewUrl);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [profilePhoto, licenseFront, licenseBack, cinFront, cinBack, registrationCard]);

  function handleFileSelect(event, setter) {
    const file = event.target.files?.[0];
    if (!file) return;
    setter({
      name: file.name,
      previewUrl: URL.createObjectURL(file),
    });
    setFeedback("");
  }

  function validateStep(currentStep) {
    if (currentStep === 1) {
      if (!vehicleType || !vehicleBrand.trim() || !vehicleColor.trim() || !vehiclePlate.trim()) {
        setFeedback("Veuillez choisir un type de véhicule et renseigner sa marque, sa couleur et son immatriculation.");
        return false;
      }
      return true;
    }

    if (currentStep === 2) {
      if (!profilePhoto || !fullName.trim() || !birthDate || !address.trim() || !phone.trim() || !email.trim()) {
        setFeedback("Veuillez importer votre photo de profil et remplir toutes vos informations personnelles.");
        return false;
      }
      return true;
    }

    if (currentStep === 3) {
      if (!licenseFront || !cinFront || !cinBack || !registrationCard) {
        setFeedback("Veuillez importer le permis de conduire, la CIN (recto et verso) ainsi que la carte grise.");
        return false;
      }
      return true;
    }

    return true;
  }

  function handleNext() {
    if (!validateStep(step)) return;
    setFeedback("");
    setStep((current) => Math.min(4, current + 1));
  }

  function handlePrevious() {
    setFeedback("");
    setStep((current) => Math.max(1, current - 1));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!acceptedTerms) {
      setFeedback("Veuillez confirmer l'exactitude des informations fournies avant d'envoyer votre dossier.");
      return;
    }
    setFeedback("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className="page-layout">
        <div className="page-heading">
          <button
            type="button"
            className="back-button"
            aria-label="Retour au profil"
            onClick={() => navigate("/client/profil")}
          >
            <Icon name="arrowLeft" size={20}/>
          </button>
          <div>
            <p>Candidature chauffeur</p>
            <h1>Dossier enregistré</h1>
          </div>
        </div>

        <section className="driver-submitted-panel" role="status">
          <div className="offer-confirmed-badge">
            <Icon name="check" size={22}/>
          </div>
          <h2>Demande envoyée pour vérification</h2>
          <p>
            Votre dossier pour conduire en catégorie <strong>{vehicleType === "moto" ? "Moto" : "Voiture"}</strong> ({vehicleBrand} • {vehiclePlate}) a bien été préparé.
          </p>
          <p className="offer-confirmed-note">
            Conformément au processus de validation, votre profil et vos documents seront examinés par l'administration avant l'activation de votre espace chauffeur.
          </p>
          <div className="offer-confirmed-actions">
            <button type="button" className="secondary-button" onClick={() => navigate("/client/profil")}>
              Retour au profil
            </button>
            <button type="button" className="primary-button" onClick={() => navigate("/client/accueil")}>
              Retour à l'accueil
            </button>
          </div>
        </section>
      </section>
    );
  }

  return (
    <section className="page-layout">
      <div className="page-heading">
        <button
          type="button"
          className="back-button"
          aria-label="Retour au profil"
          onClick={() => navigate("/client/profil")}
        >
          <Icon name="arrowLeft" size={20}/>
        </button>
        <div>
          <p>Espace client</p>
          <h1>Devenir chauffeur</h1>
        </div>
      </div>

      <ol className="driver-stepper" aria-label="Étapes d'inscription chauffeur">
        {STEPS.map((item) => (
          <li
            key={item.id}
            className={`driver-step ${step === item.id ? "active" : ""} ${step > item.id ? "done" : ""}`}
          >
            <span className="driver-step-number">
              {step > item.id ? <Icon name="check" size={14}/> : item.id}
            </span>
            <div>
              <strong>{item.title}</strong>
              <small>{item.description}</small>
            </div>
          </li>
        ))}
      </ol>

      <form className="driver-wizard-panel" onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="driver-step-content">
            <h2>1. Choix et informations du véhicule</h2>
            <div className="driver-vehicle-options" role="group" aria-label="Choix du véhicule">
              {vehicleCategories.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`driver-vehicle-option ${vehicleType === item.id ? "selected" : ""}`}
                  aria-pressed={vehicleType === item.id}
                  onClick={() => {
                    setVehicleType(item.id);
                    setVehicleSeats(item.id === "moto" ? "1" : "4");
                    setFeedback("");
                  }}
                >
                  <img src={item.image} alt=""/>
                  <div>
                    <strong>{item.name}</strong>
                    <small>{item.description}</small>
                  </div>
                </button>
              ))}
            </div>

            <div className="driver-form-grid">
              <label className="modal-field">
                <span>Marque et modèle</span>
                <input
                  value={vehicleBrand}
                  onChange={(event) => setVehicleBrand(event.target.value)}
                  placeholder={vehicleType === "moto" ? "Ex : Yamaha NMAX" : "Ex : Toyota Yaris"}
                />
              </label>

              <label className="modal-field">
                <span>Couleur du véhicule</span>
                <input
                  value={vehicleColor}
                  onChange={(event) => setVehicleColor(event.target.value)}
                  placeholder="Ex : Jaune, Gris, Noir"
                />
              </label>

              <label className="modal-field">
                <span>Numéro d'immatriculation</span>
                <input
                  value={vehiclePlate}
                  onChange={(event) => setVehiclePlate(event.target.value)}
                  placeholder="Ex : 1234 TAB"
                />
              </label>

              <label className="modal-field">
                <span>Places passagers disponibles</span>
                <select
                  value={vehicleSeats}
                  onChange={(event) => setVehicleSeats(event.target.value)}
                  disabled={vehicleType === "moto"}
                >
                  <option value="1">1 place</option>
                  <option value="3">3 places</option>
                  <option value="4">4 places</option>
                  <option value="6">6 places</option>
                </select>
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="driver-step-content">
            <h2>2. Informations personnelles</h2>

            <div className="driver-photo-upload">
              <div className="driver-photo-preview">
                {profilePhoto ? (
                  <img src={profilePhoto.previewUrl} alt="Aperçu photo de profil"/>
                ) : (
                  <Icon name="user" size={34}/>
                )}
              </div>
              <div className="driver-photo-actions">
                <strong>Photo de profil du chauffeur</strong>
                <p>Une photo claire et récente facilite votre identification par les clients.</p>
                <label className="secondary-button driver-upload-trigger">
                  <Icon name="upload" size={16}/>
                  <span>{profilePhoto ? "Changer la photo" : "Importer une photo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only-input"
                    onChange={(event) => handleFileSelect(event, setProfilePhoto)}
                  />
                </label>
              </div>
            </div>

            <div className="driver-form-grid">
              <label className="modal-field">
                <span>Nom complet</span>
                <input
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Nom et prénoms"
                />
              </label>

              <label className="modal-field">
                <span>Date de naissance</span>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(event) => setBirthDate(event.target.value)}
                />
              </label>

              <label className="modal-field">
                <span>Téléphone</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+261 34 00 000 00"
                />
              </label>

              <label className="modal-field">
                <span>Adresse e-mail</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="exemple@domaine.com"
                />
              </label>

              <label className="modal-field driver-field-full">
                <span>Adresse de résidence</span>
                <input
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Lot, quartier, ville"
                />
              </label>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="driver-step-content">
            <h2>3. Importation des documents</h2>
            <p className="driver-step-subtitle">
              Importez des photos lisibles pour permettre la vérification de votre dossier.
            </p>

            <div className="driver-documents-grid">
              <DocumentUploadCard
                label="Permis de conduire (recto) *"
                fileData={licenseFront}
                onSelect={(event) => handleFileSelect(event, setLicenseFront)}
              />
              <DocumentUploadCard
                label="Permis de conduire (verso)"
                fileData={licenseBack}
                onSelect={(event) => handleFileSelect(event, setLicenseBack)}
              />
              <DocumentUploadCard
                label="CIN (recto) *"
                fileData={cinFront}
                onSelect={(event) => handleFileSelect(event, setCinFront)}
              />
              <DocumentUploadCard
                label="CIN (verso) *"
                fileData={cinBack}
                onSelect={(event) => handleFileSelect(event, setCinBack)}
              />
              <DocumentUploadCard
                label="Carte grise du véhicule *"
                fileData={registrationCard}
                onSelect={(event) => handleFileSelect(event, setRegistrationCard)}
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="driver-step-content">
            <h2>4. Récapitulatif du dossier</h2>
            <div className="driver-summary-grid">
              <div className="trip-detail-list">
                <div><span>Catégorie</span><strong>{vehicleType === "moto" ? "Moto" : "Voiture"}</strong></div>
                <div><span>Véhicule</span><strong>{vehicleBrand} ({vehicleColor})</strong></div>
                <div><span>Immatriculation</span><strong>{vehiclePlate}</strong></div>
                <div><span>Places passagers</span><strong>{vehicleSeats}</strong></div>
              </div>
              <div className="trip-detail-list">
                <div><span>Nom complet</span><strong>{fullName}</strong></div>
                <div><span>Date de naissance</span><strong>{birthDate}</strong></div>
                <div><span>Téléphone</span><strong>{phone}</strong></div>
                <div><span>E-mail</span><strong>{email}</strong></div>
                <div><span>Adresse</span><strong>{address}</strong></div>
              </div>
            </div>

            <div className="driver-summary-docs">
              <span>Documents joints :</span>
              <ul>
                <li>Photo de profil : {profilePhoto?.name}</li>
                <li>Permis recto : {licenseFront?.name}</li>
                {licenseBack && <li>Permis verso : {licenseBack.name}</li>}
                <li>CIN recto : {cinFront?.name}</li>
                <li>CIN verso : {cinBack?.name}</li>
                <li>Carte grise : {registrationCard?.name}</li>
              </ul>
            </div>

            <label className="settings-toggle-item">
              <div>
                <strong>Confirmation sur l'honneur</strong>
                <p>Je certifie que les informations et documents importés sont exacts et à jour.</p>
              </div>
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
              />
            </label>
          </div>
        )}

        {feedback && <p className="inline-feedback" role="status">{feedback}</p>}

        <div className="driver-wizard-actions">
          {step > 1 ? (
            <button type="button" className="secondary-button" onClick={handlePrevious}>
              <Icon name="arrowLeft" size={16}/>
              Précédent
            </button>
          ) : (
            <span/>
          )}

          {step < 4 ? (
            <button type="button" className="primary-button" onClick={handleNext}>
              Étape suivante
              <Icon name="arrowRight" size={18}/>
            </button>
          ) : (
            <button type="submit" className="primary-button">
              <Icon name="check" size={18}/>
              Envoyer ma demande
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

function DocumentUploadCard({ label, fileData, onSelect }) {
  return (
    <label className={`driver-doc-card ${fileData ? "uploaded" : ""}`}>
      <span className="driver-doc-title">{label}</span>
      {fileData ? (
        <div className="driver-doc-preview">
          <img src={fileData.previewUrl} alt={label}/>
          <span>{fileData.name}</span>
        </div>
      ) : (
        <div className="driver-doc-placeholder">
          <Icon name="upload" size={22}/>
          <span>Choisir une image</span>
        </div>
      )}
      <input
        type="file"
        accept="image/*"
        className="sr-only-input"
        onChange={onSelect}
      />
    </label>
  );
}
