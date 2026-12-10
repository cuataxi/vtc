import { useState } from "react";
import { Icon } from "../components/Icons";

export function AssistancePage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");

  function submit(event) {
    event.preventDefault();
    if (!subject.trim() || !message.trim()) {
      setFeedback("Vérifiez les informations saisies.");
      return;
    }
    setFeedback("Votre demande est prête. L'envoi nécessitera le module d'assistance configuré.");
  }

  return (
    <section className="page-layout">
      <div className="assistance-layout">
        <section className="assistance-info">
          <h2>Comment pouvons-nous vous aider ?</h2>
          <p>Consultez les moyens de contact disponibles pour votre compte.</p>
          <div className="contact-list">
            <article>
              <span>
                <Icon name="phone" size={20} />
              </span>
              <div>
                <strong>Service d’assistance</strong>
                <p>Contact configuré par l’application</p>
              </div>
            </article>
            <article>
              <span>
                <Icon name="mail" size={20} />
              </span>
              <div>
                <strong>Adresse électronique</strong>
                <p>Support disponible selon les moyens configurés</p>
              </div>
            </article>
          </div>
        </section>
        <form className="assistance-form" onSubmit={submit}>
          <h2>Envoyer une demande</h2>
          <label>
            <span>Sujet</span>
            <input
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="Exemple : une course terminée"
            />
          </label>
          <label>
            <span>Votre message</span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Décrivez votre demande"
              rows="5"
            />
          </label>
          {feedback && (
            <p className="inline-feedback" role="status">
              {feedback}
            </p>
          )}
          <button type="submit" className="primary-button">
            Envoyer la demande
            <Icon name="arrowRight" size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
