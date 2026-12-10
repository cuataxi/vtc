import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiAlertCircle,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
} from 'react-icons/fi';
import { register } from '../api/auth';

function getRegistrationErrorMessage(error) {
  const responseData = error?.response?.data;
  const validationErrors = responseData?.errors;
  const messages = Array.isArray(validationErrors)
    ? validationErrors
    : validationErrors && typeof validationErrors === 'object'
      ? Object.values(validationErrors).flat()
      : [];
  const validationMessage = messages.find(
    (message) => typeof message === 'string' && message.trim(),
  );

  if (validationMessage) return validationMessage;
  if (typeof responseData?.message === 'string' && responseData.message.trim()) {
    return responseData.message;
  }
  if (error?.message === 'VITE_API_URL is not configured.') {
    return "Le service d'inscription n'est pas configuré. Contactez l'assistance.";
  }
  if (!error?.response) {
    return "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.";
  }
  if (error.response.status >= 500) {
    return 'Le serveur rencontre un problème. Réessayez dans quelques instants.';
  }
  if (error.response.status === 429) {
    return 'Trop de tentatives. Veuillez patienter avant de réessayer.';
  }

  return "La création du compte a échoué. Vérifiez vos informations et réessayez.";
}

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [requestError, setRequestError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pfpPreview, setPfpPreview] = useState('');
  const [pfpName, setPfpName] = useState('');

  const handlePfpChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (pfpPreview) URL.revokeObjectURL(pfpPreview);
    setPfpPreview(URL.createObjectURL(file));
    setPfpName(file.name);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setRequestError('');
    setSuccessMessage('');

    if (password !== confirmPassword) {
      setPasswordError('Les mots de passe ne correspondent pas.');
      return;
    }

    setPasswordError('');
    setIsSubmitting(true);

    try {
      await register(new FormData(event.currentTarget));
      setSuccessMessage(
        'Votre compte a été créé avec succès. Vous pouvez maintenant vous connecter.',
      );
    } catch (error) {
      setRequestError(getRegistrationErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasswordChange = (event) => {
    const value = event.target.value;
    setPassword(value);

    if (confirmPassword && value !== confirmPassword) {
      setPasswordError('Les mots de passe ne correspondent pas.');
    } else {
      setPasswordError('');
    }
  };

  const handleConfirmPasswordChange = (event) => {
    const value = event.target.value;
    setConfirmPassword(value);

    if (value && value !== password) {
      setPasswordError('Les mots de passe ne correspondent pas.');
    } else {
      setPasswordError('');
    }
  };

  return (
    <>
      <style>{`
        .auth-register.auth-page {
          background:
            radial-gradient(
              circle at 12% 18%,
              rgba(245, 169, 0, 0.13),
              transparent 26rem
            ),
            linear-gradient(135deg, #dce6f2 0%, #c8d7e9 100%);
        }

        .auth-register .auth-form-side {
          padding: 20px clamp(26px, 4vw, 52px);
        }

        .auth-register .auth-form-content {
          max-width: 380px;
          transform: translateY(-12px);
        }

        .auth-register .auth-heading {
          font-size: 29px;
          margin-bottom: 8px;
        }

        .auth-register .auth-subtitle {
          margin-bottom: 25px;
        }

        .auth-register .auth-form {
          gap: 15px;
        }

        .auth-register .auth-field {
          gap: 7px;
        }

        .auth-register .auth-input {
          height: 47px;
        }

        .auth-register .auth-pfp-wrap {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 47px;
        }

        .auth-register .auth-pfp-preview {
          width: 47px;
          height: 47px;
          flex: 0 0 47px;
          display: grid;
          place-items: center;
          overflow: hidden;
          color: #748091;
          background: #edf1f5;
          border: 1px solid #d9dde3;
          border-radius: 50%;
          font-size: 18px;
          font-weight: 700;
        }

        .auth-register .auth-pfp-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .auth-register .auth-pfp-input {
          position: absolute;
          width: 1px;
          height: 1px;
          opacity: 0;
          pointer-events: none;
        }

        .auth-register .auth-pfp-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          width: 100%;
          min-height: 47px;
          padding: 0 13px;
          color: #748091;
          background: #fff;
          border: 1px solid #d9dde3;
          border-radius: 9px;
          font-size: 13px;
          cursor: pointer;
        }

        .auth-register .auth-pfp-label strong {
          color: #293442;
          font-size: 12px;
          font-weight: 700;
        }

        .auth-register .auth-submit {
          min-height: 48px;
          margin-top: 3px;
        }

        .auth-register .auth-feedback {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin: 0;
          padding: 11px 13px;
          border: 1px solid;
          border-radius: 9px;
          font-size: 13px;
          line-height: 1.5;
        }

        .auth-register .auth-feedback svg {
          flex: 0 0 17px;
          width: 17px;
          height: 17px;
          margin-top: 1px;
        }

        .auth-register .auth-feedback-error {
          color: #a93226;
          background: #fff1ef;
          border-color: #f1c5bf;
        }

        .auth-register .auth-feedback-success {
          color: #206c46;
          background: #effaf3;
          border-color: #b9e3ca;
        }

        .auth-register .auth-switch {
          margin-top: 20px;
        }

        @media (max-height: 750px) {
          .auth-register .auth-form-side {
            padding-top: 16px;
            padding-bottom: 16px;
          }

          .auth-register .auth-form-content {
            transform: none;
          }
        }

        @media (max-width: 760px) {
          .auth-register .auth-form-side {
            padding: 30px 26px;
          }

          .auth-register .auth-form-content {
            transform: none;
          }

          .auth-register .auth-mobile-brand {
            margin-bottom: 26px;
          }
        }

        @media (max-width: 380px) {
          .auth-register .auth-form-side {
            padding: 25px 20px;
          }

          .auth-register .auth-subtitle {
            margin-bottom: 20px;
          }
        }
      `}</style>

      <main className="auth-page auth-register">
        <div className="auth-layout">

          <aside className="auth-aside">
            <div className="auth-brand">
              <span className="auth-brand-mark">V</span>
              <span>VTC</span>
            </div>

            <div className="auth-aside-content">
              <span className="auth-eyebrow">Bienvenue</span>

              <h2>
                Votre prochain
                <br />
                trajet commence <span>ici.</span>
              </h2>

              <p className="auth-aside-description">
                Créez votre compte et accédez à votre espace personnel
                pour profiter de nos services de transport.
              </p>
            </div>

            <div className="auth-aside-footer">
              VTC · Votre service de transport
            </div>
          </aside>

          <section className="auth-form-side">
            <div className="auth-form-content">

              <div className="auth-mobile-brand">
                <span className="auth-brand-mark">V</span>
                <span>VTC</span>
              </div>

              <h1 className="auth-heading">Créer un compte</h1>

              <p className="auth-subtitle">
                Renseignez vos informations pour commencer.
              </p>

              <form className="auth-form" onSubmit={handleSubmit}>
                <div className="auth-field">
                  <label htmlFor="profile-pfp">Photo de profil</label>

                  <div className="auth-pfp-wrap">
                    <div className="auth-pfp-preview" aria-hidden="true">
                      {pfpPreview ? (
                        <img src={pfpPreview} alt="" />
                      ) : (
                        'V'
                      )}
                    </div>

                    <label className="auth-pfp-label" htmlFor="register-pfp">
                      <span>{pfpName || 'Choisir une image'}</span>
                      <strong>Parcourir</strong>
                    </label>

                    <input
                      className="auth-pfp-input"
                      type="file"
                      id="register-pfp"
                      name="profile_picture"
                      accept="image/*"
                      onChange={handlePfpChange}
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-name">Nom complet</label>

                  <input
                    className="auth-input"
                    type="text"
                    id="register-name"
                    name="name"
                    placeholder="Votre nom complet"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="register-email">Adresse e-mail</label>

                  <input
                    className="auth-input"
                    type="email"
                    id="register-email"
                    name="email"
                    placeholder="exemple@email.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="register-phone">Numéro de téléphone</label>

                  <input
                    className="auth-input"
                    type="tel"
                    id="register-phone"
                    name="phone_number"
                    placeholder="+261 XX XX XXX XX"
                    autoComplete="tel"
                    required
                  />
                </div>


                <div className="auth-field">
                  <label htmlFor="register-password">
                    Mot de passe
                  </label>

                  <div className="auth-input-wrap">
                    <input
                      className="auth-input has-action"
                      type={showPassword ? 'text' : 'password'}
                      id="register-password"
                      name="password"
                      placeholder="Choisissez un mot de passe"
                      value={password}
                      onChange={handlePasswordChange}
                      autoComplete="new-password"
                      required
                    />

                    <button
                      className="auth-password-toggle"
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword
                          ? 'Masquer le mot de passe'
                          : 'Afficher le mot de passe'
                      }
                    >
                      {showPassword ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
                    </button>
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-confirm-password">
                    Confirmer le mot de passe
                  </label>

                  <div className="auth-input-wrap">
                    <input
                      className="auth-input has-action"
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="register-confirm-password"
                      name="password_confirmation"
                      placeholder="Confirmez votre mot de passe"
                      value={confirmPassword}
                      onChange={handleConfirmPasswordChange}
                      autoComplete="new-password"
                      aria-invalid={Boolean(passwordError)}
                      required
                    />

                    <button
                      className="auth-password-toggle"
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label={
                        showConfirmPassword
                          ? 'Masquer la confirmation'
                          : 'Afficher la confirmation'
                      }
                    >
                      {showConfirmPassword ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
                    </button>
                  </div>

                  {passwordError && (
                    <p className="auth-feedback auth-feedback-error" role="alert">
                      <FiAlertCircle aria-hidden="true" />
                      {passwordError}
                    </p>
                  )}
                </div>

                {requestError && (
                  <p className="auth-feedback auth-feedback-error" role="alert">
                    <FiAlertCircle aria-hidden="true" />
                    {requestError}
                  </p>
                )}

                {successMessage && (
                  <p className="auth-feedback auth-feedback-success" role="status">
                    <FiCheckCircle aria-hidden="true" />
                    {successMessage}
                  </p>
                )}

                <button className="auth-submit" type="submit" disabled={isSubmitting}>
                  Créer mon compte
                </button>

              </form>

              <p className="auth-switch">
                Vous avez déjà un compte ?{' '}
                <Link to="/login">Se connecter</Link>
              </p>

            </div>
          </section>

        </div>
      </main>
    </>
  );
}

export default Register;
