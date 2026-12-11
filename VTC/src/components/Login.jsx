import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiAlertCircle, FiEye, FiEyeOff } from 'react-icons/fi';
import { login } from '../api/auth';
import './Login.css';

function getLoginErrorMessage(error) {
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
    return "Le service de connexion n'est pas configuré. Contactez l'assistance.";
  }
  if (!error?.response) {
    return "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.";
  }
  if (error.response.status === 401 || error.response.status === 422) {
    return 'Adresse e-mail ou mot de passe incorrect.';
  }
  if (error.response.status >= 500) {
    return 'Le serveur rencontre un problème. Réessayez dans quelques instants.';
  }
  if (error.response.status === 429) {
    return 'Trop de tentatives. Veuillez patienter avant de réessayer.';
  }

  return 'La connexion a échoué. Vérifiez vos informations et réessayez.';
}

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [requestError, setRequestError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setRequestError('');
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      await login({
        email: formData.get('email'),
        password: formData.get('password'),
      });
      navigate('/');
    } catch (error) {
      setRequestError(getLoginErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page auth-login">
      <div className="auth-layout">
        <aside className="auth-aside">
          <div className="auth-brand">
            <span className="auth-brand-mark">V</span>
            <span>VTC</span>
          </div>

          <div className="auth-aside-content">
            <span className="auth-eyebrow">Votre mobilité</span>
            <h2>
              Vos trajets,
              <br />
              en toute <span>simplicité.</span>
            </h2>
            <p className="auth-aside-description">
              Retrouvez votre espace personnel et profitez d'une expérience
              de déplacement simple et pratique.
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

            <h1 className="auth-heading">Bon retour parmi nous</h1>
            <p className="auth-subtitle">
              Connectez-vous à votre compte pour continuer.
            </p>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="auth-field">
                <label htmlFor="login-email">Adresse e-mail</label>
                <input
                  className="auth-input"
                  type="email"
                  id="login-email"
                  name="email"
                  placeholder="exemple@email.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-field">
                <div className="auth-password-label">
                  <label htmlFor="login-password">Mot de passe</label>
                  <span className="auth-forgot-password">
                    Mot de passe oublié ?
                  </span>
                </div>

                <div className="auth-input-wrap">
                  <input
                    className="auth-input has-action"
                    type={showPassword ? 'text' : 'password'}
                    id="login-password"
                    name="password"
                    placeholder="Votre mot de passe"
                    autoComplete="current-password"
                    required
                  />

                  <button
                    className="auth-password-toggle"
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword
                        ? 'Masquer le mot de passe'
                        : 'Afficher le mot de passe'
                    }
                  >
                    {showPassword ? (
                      <FiEyeOff aria-hidden="true" />
                    ) : (
                      <FiEye aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {requestError && (
                <p className="auth-feedback auth-feedback-error" role="alert">
                  <FiAlertCircle aria-hidden="true" />
                  {requestError}
                </p>
              )}

              <button
                className="auth-submit"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Connexion en cours…' : 'Se connecter'}
              </button>
            </form>

            <p className="auth-switch">
              Vous n'avez pas encore de compte ?{' '}
              <Link to="/register">Créer un compte</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
