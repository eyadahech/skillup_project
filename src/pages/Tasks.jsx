import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  CalendarCheckIllustration,
  EmptyCalendarIllustration,
} from "../components/Illustrations";
import ProgressBar from "../components/ProgressBar";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import EmptyState from "../components/EmptyState";

const FILTRES = [
  { id: "toutes", label: "Toutes" },
  { id: "en_cours", label: "En cours" },
  { id: "terminees", label: "Terminées" },
];

// Page Mes révisions (/revisions)
function Tasks() {
  const { taches, ajouterTache, basculerTache, supprimerTache } =
    useOutletContext();

  const [filtre, setFiltre] = useState("toutes");

  const totalTaches = taches.length;
  const tachesTerminees = taches.filter(
    (tache) => tache.status === "terminee"
  ).length;
  const pourcentage =
    totalTaches === 0 ? 0 : Math.round((tachesTerminees / totalTaches) * 100);

  // Filtrage dynamique ("En cours" inclut aussi les tâches en retard)
  const tachesFiltrees = taches.filter((tache) => {
    if (filtre === "en_cours") return tache.status === "en_cours";
    if (filtre === "terminees") return tache.status === "terminee";
    return true;
  });

  return (
    <div>
      <section className="page-banner page-banner--revisions">
        <div className="container page-banner-inner">
          <div>
            <h1 className="page-banner-title">Mes révisions</h1>
            <p className="page-banner-subtitle">
              Suivez votre progression et organisez vos tâches au quotidien.
            </p>
          </div>
          <div className="page-banner-art">
            <CalendarCheckIllustration width={115} />
          </div>
        </div>
      </section>

      <div className="container page-section">
        {/* Carte Progression globale */}
        <section className="card progress-card">
          <div className="progress-header">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 4H17V10C17 12.8 14.8 15 12 15C9.2 15 7 12.8 7 10V4Z"
                fill="#DCDDF8"
                stroke="#7C63C9"
                strokeWidth="1.8"
              />
              <path
                d="M7 6H4V9C4 10.7 5.3 12 7 12M17 6H20V9C20 10.7 18.7 12 17 12M12 15V19M8 20H16"
                stroke="#7C63C9"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <h2 className="progress-title">Progression globale</h2>
          </div>

          <ProgressBar pourcentage={pourcentage} size="lg" />

          <p className="progress-summary">
            {tachesTerminees} / {totalTaches} tâches terminées ({pourcentage} %)
          </p>
        </section>

        {/* Mise en page 2 colonnes : formulaire à gauche, liste à droite */}
        <div className="tasks-layout">
          <aside className="tasks-form-col">
            <TaskForm onAjouter={ajouterTache} />
          </aside>

          <section className="tasks-list-col">
            <h2 className="tasks-list-title">Mes tâches</h2>

            <div className="tasks-filters" role="group" aria-label="Filtrer les tâches">
              {FILTRES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`chip ${filtre === item.id ? "chip--active" : ""}`}
                  onClick={() => setFiltre(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {tachesFiltrees.length === 0 ? (
              <EmptyState
                illustration={<EmptyCalendarIllustration width={120} />}
                title={
                  totalTaches === 0
                    ? "Aucune tâche pour le moment"
                    : "Aucune tâche dans cette catégorie"
                }
                message={
                  totalTaches === 0
                    ? "Ajoutez votre première tâche avec le formulaire pour commencer vos révisions."
                    : "Changez de filtre ou ajoutez une nouvelle tâche."
                }
              />
            ) : (
              <ul className="tasks-list">
                {tachesFiltrees.map((tache) => (
                  <TaskItem
                    key={tache.id}
                    tache={tache}
                    onToggle={basculerTache}
                    onSupprimer={supprimerTache}
                  />
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default Tasks;
