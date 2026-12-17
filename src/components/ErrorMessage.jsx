import { PlugIllustration } from "./Illustrations";

// Message d'erreur réseau avec illustration et bouton de nouvelle tentative
function ErrorMessage({ title, message, onRetry }) {
  return (
    <div className="card state-card">
      <PlugIllustration width={115} />
      <h2 className="state-title">{title}</h2>
      <p className="state-text">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Réessayer
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
