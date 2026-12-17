// Barre de progression réutilisable (épaisse sur Révisions, fine sur Accueil)
function ProgressBar({ pourcentage, size = "lg" }) {
  const valeur = Math.max(0, Math.min(100, pourcentage));

  return (
    <div
      className={`progress-track ${size === "sm" ? "progress-track--sm" : ""}`}
      role="progressbar"
      aria-valuenow={valeur}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="progress-fill" style={{ width: `${valeur}%` }} />
    </div>
  );
}

export default ProgressBar;
