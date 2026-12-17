// Retourne la date locale du jour au format YYYY-MM-DD
function getAujourdhui() {
  const d = new Date();
  const annee = d.getFullYear();
  const mois = String(d.getMonth() + 1).padStart(2, "0");
  const jour = String(d.getDate()).padStart(2, "0");
  return `${annee}-${mois}-${jour}`;
}

// Convertit YYYY-MM-DD vers jj/mm/aaaa
function formaterDate(dateIso) {
  if (!dateIso) return "";
  const parties = dateIso.split("-");
  if (parties.length !== 3) return dateIso;
  return `${parties[2]}/${parties[1]}/${parties[0]}`;
}

// Carte d'une tâche de révision individuelle
function TaskItem({ tache, onToggle, onSupprimer }) {
  const estTerminee = tache.status === "terminee";
  const aujourdhui = getAujourdhui();

  // "En retard" est calculé dynamiquement au rendu (jamais stocké)
  const estEnRetard =
    tache.status === "en_cours" &&
    tache.dueDate !== "" &&
    tache.dueDate < aujourdhui;

  let badgeClasse = "status-badge--progress";
  let badgeTexte = "En cours";

  if (estTerminee) {
    badgeClasse = "status-badge--done";
    badgeTexte = "Terminée";
  } else if (estEnRetard) {
    badgeClasse = "status-badge--late";
    badgeTexte = "En retard";
  }

  return (
    <li className="card task-item">
      <div className="task-item-left">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={estTerminee}
          onChange={() => onToggle(tache.id)}
          aria-label={`Marquer "${tache.title}" comme ${estTerminee ? "en cours" : "terminée"}`}
        />

        <div className="task-content">
          <h3 className={`task-title ${estTerminee ? "is-done" : ""}`}>
            {tache.title}
          </h3>

          {tache.description && (
            <p className="task-description">{tache.description}</p>
          )}

          <p className="task-date">
            {tache.dueDate
              ? `Échéance : ${formaterDate(tache.dueDate)}`
              : "Sans échéance"}
          </p>
        </div>
      </div>

      <div className="task-item-right">
        <span className={`status-badge ${badgeClasse}`}>{badgeTexte}</span>

        <button
          type="button"
          className="task-delete-btn"
          onClick={() => onSupprimer(tache.id)}
          aria-label={`Supprimer "${tache.title}"`}
          title="Supprimer la tâche"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 7H20M9 7V4H15V7M6 7L7 20H17L18 7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
