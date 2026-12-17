import { useState } from "react";
import { useLocation } from "react-router-dom";
import { poserQuestionIA } from "../services/aiService";
import {
  MagnifierBookIllustration,
  RobotIllustration,
} from "../components/Illustrations";

const SUGGESTIONS = [
  {
    label: "Props vs state ?",
    question: "Quelle est la différence entre props et state en React ?",
  },
  {
    label: "Rôle de useEffect ?",
    question: "Quel est le rôle des dépendances dans useEffect ?",
  },
  {
    label: "C'est quoi le JSX ?",
    question: "C'est quoi le JSX en React et quelles sont ses règles ?",
  },
  {
    label: "Comment fonctionne le routage ?",
    question: "Comment fonctionne le routage SPA avec React Router ?",
  },
];

// Page Assistant pédagogique IA (/assistant)
function Assistant() {
  const location = useLocation();
  const questionInitiale =
    location.state && location.state.question
      ? location.state.question.slice(0, 300)
      : "";

  const [question, setQuestion] = useState(questionInitiale);
  const [reponse, setReponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copie, setCopie] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (question.trim() === "" || loading) {
      return;
    }

    setLoading(true);
    setError("");
    setReponse("");
    setCopie(false);

    try {
      const texte = await poserQuestionIA(question.trim());
      setReponse(texte);
    } catch (err) {
      console.error("Erreur Assistant IA :", err.message);
      setError(
        "Le service est momentanément indisponible. Veuillez réessayer plus tard."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopier = async () => {
    if (!reponse) return;
    try {
      await navigator.clipboard.writeText(reponse);
      setCopie(true);
      setTimeout(() => {
        setCopie(false);
      }, 2000);
    } catch {
    }
  };

  const handleNouvelleQuestion = () => {
    setQuestion("");
    setReponse("");
    setError("");
    setCopie(false);
  };

  const boutonDesactive = loading || question.trim() === "";

  return (
    <div>
      <section className="page-banner page-banner--assistant">
        <div className="container page-banner-inner">
          <div>
            <h1 className="page-banner-title">Assistant pédagogique</h1>
            <p className="page-banner-subtitle">
              Posez une question sur un concept de programmation ou une notion de cours.
            </p>
          </div>
          <div className="page-banner-art">
            <RobotIllustration width={115} />
          </div>
        </div>
      </section>

      <div className="container page-section">
        <form className="card assistant-card" onSubmit={handleSubmit}>
          <p className="assistant-suggestions-label">Suggestions</p>

          <div className="assistant-suggestions">
            {SUGGESTIONS.map((item, index) => (
              <button
                key={item.label}
                type="button"
                className={`suggestion-chip ${
                  index % 2 === 0 ? "suggestion-chip--lilac" : "suggestion-chip--blue"
                }`}
                onClick={() => setQuestion(item.question)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <textarea
            className="assistant-textarea"
            rows={4}
            maxLength={300}
            placeholder="Ex : Quelle est la différence entre props et state en React ?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            aria-label="Votre question pour l'assistant"
          />

          <div className="assistant-form-footer">
            <span className="assistant-counter">{question.length} / 300</span>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={boutonDesactive}
            >
              Poser la question
            </button>
          </div>
        </form>

        {/* Zone résultat : chargement, erreur, réponse ou état vide */}
        {loading && (
          <div className="card assistant-loading" role="status" aria-live="polite">
            <div className="spinner-circle" aria-hidden="true" />
            <p className="state-message">L'assistant réfléchit...</p>
          </div>
        )}

        {!loading && error && (
          <div className="assistant-error" role="alert">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3L22 20H2L12 3Z"
                fill="#E55353"
              />
              <path
                d="M12 9V14M12 17H12.01"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && reponse && (
          <section className="assistant-answer">
            <span className="assistant-answer-badge">
              Réponse de l'assistant
            </span>

            <p className="assistant-answer-text">{reponse}</p>

            <div className="assistant-answer-actions">
              <button
                type="button"
                className="btn btn-outline assistant-small-btn"
                onClick={handleCopier}
              >
                {copie ? "Copié !" : "Copier la réponse"}
              </button>
              <button
                type="button"
                className="btn btn-outline assistant-small-btn"
                onClick={handleNouvelleQuestion}
              >
                Nouvelle question
              </button>
            </div>
          </section>
        )}

        {!loading && !error && !reponse && (
          <div className="assistant-empty">
            <MagnifierBookIllustration width={100} />
            <p className="state-message">Aucune question posée pour l'instant.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Assistant;
