// Élément statistique du bandeau "Mon parcours" sur la page d'accueil
function StatCard({ icon, label, iconBg, children }) {
  return (
    <div className="stat-item">
      <div
        className="stat-icon"
        style={{ backgroundColor: iconBg }}
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        {children}
      </div>
    </div>
  );
}

export default StatCard;
