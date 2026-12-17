import { Link } from "react-router-dom";

// État vide réutilisable avec illustration, texte et action optionnelle
function EmptyState({
  illustration,
  title,
  message,
  actionLabel,
  onAction,
  actionTo,
  actionVariant = "outline",
}) {
  const btnClass = actionVariant === "primary" ? "btn btn-primary" : "btn btn-outline";

  return (
    <div className="card state-card">
      {illustration}
      <h2 className="state-title">{title}</h2>
      <p className="state-text">{message}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className={btnClass}>
          {actionLabel}
        </Link>
      )}
      {actionLabel && !actionTo && onAction && (
        <button type="button" className={btnClass} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
