import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    // L'authentification sera connectée au backend ultérieurement.
  };

  return (
    <>
      <style>{`
        .auth-login.auth-page {
          background:
            radial-gradient(
              circle at 12% 18%,
              rgba(245, 169, 0, 0.13),
              transparent 26rem
            ),
            linear-gradient(135deg, #dce6f2 0%, #c8d7e9 100%);
        }
      `}</style>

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

                <button className="auth-submit" type="submit">
                  Se connecter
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
    </>
  );
}

export default Login;
