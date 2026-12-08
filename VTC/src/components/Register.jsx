import { useState } from 'react';
import { Link } from 'react-router-dom';

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setPasswordError('Les mots de passe ne correspondent pas.');
      return;
    }

    setPasswordError('');
    // La création du compte sera connectée au backend ultérieurement.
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

        .auth-register .auth-submit {
          min-height: 48px;
          margin-top: 3px;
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
                      {showPassword ? 'Masquer' : 'Afficher'}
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
                      {showConfirmPassword ? 'Masquer' : 'Afficher'}
                    </button>
                  </div>

                  {passwordError && (
                    <p className="auth-error" role="alert">
                      {passwordError}
                    </p>
                  )}
                </div>

                <button className="auth-submit" type="submit">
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
