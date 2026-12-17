import { useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import { getCoverUrl } from "../services/openLibraryService";
import {
  BooksPlantIllustration,
  CalendarCheckIllustration,
  ChatBubbleIllustration,
  HeartIllustration,
  RobotIllustration,
} from "../components/Illustrations";
import ProgressBar from "../components/ProgressBar";
import StatCard from "../components/StatCard";

const MINI_BOOK_COLORS = ["#C4B5FD", "#FCA5A5", "#FDE68A"];
const DOT_COLORS = ["#A78BFA", "#F497A9", "#7AD3B1"];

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

// Page d'accueil (/)
function Home() {
  const navigate = useNavigate();
  const { favoris, taches } = useOutletContext();

  const [questionRapide, setQuestionRapide] = useState("");

  // Statistiques globales calculées depuis favoris et taches
  const nbFavoris = favoris.length;
  const totalTaches = taches.length;
  const tachesTerminees = taches.filter((t) => t.status === "terminee").length;
  const pourcentage =
    totalTaches === 0 ? 0 : Math.round((tachesTerminees / totalTaches) * 100);

  // 3 derniers favoris (les plus récents en premier)
  const derniersFavoris = favoris.slice(-3).reverse();

  // 3 prochaines échéances non terminées : à venir d'abord, puis en retard
  const aujourdhui = getAujourdhui();
  const prochainesEcheances = taches
    .filter((t) => t.status === "en_cours" && t.dueDate !== "")
    .slice()
    .sort((a, b) => {
      const aEnRetard = a.dueDate < aujourdhui;
      const bEnRetard = b.dueDate < aujourdhui;
      if (aEnRetard !== bEnRetard) {
        return aEnRetard ? 1 : -1;
      }
      return a.dueDate.localeCompare(b.dueDate);
    })
    .slice(0, 3);

  const handleQuestionSubmit = (e) => {
    e.preventDefault();
    if (questionRapide.trim() === "") return;
    navigate("/assistant", {
      state: { question: questionRapide.trim() },
    });
  };

  return (
    <div className="home-page">
      {/* 1. Carte Hero */}
      <section className="container home-hero-section">
        <div className="blob-bg blob-bg--lilac" aria-hidden="true" />
        <div className="blob-bg blob-bg--blue" aria-hidden="true" />

        <div className="card home-hero-card">
          <div className="home-hero-text">
            <h1 className="home-hero-title">
              Apprenez avec{" "}
              <span className="hero-underline-wrap">
                méthode
                <svg
                  className="hero-underline-svg"
                  viewBox="0 0 180 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 12C48 4 122 3 176 11"
                    stroke="#A78BFA"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              , révisez sereinement.
            </h1>

            <p className="home-hero-subtitle">
              Recherchez des ressources pédagogiques, organisez vos révisions et
              posez vos questions à votre assistant IA.
            </p>

            <div className="home-hero-actions">
              <div className="hero-primary-wrap">
                <Link to="/ressources" className="btn btn-primary">
                  Explorer les ressources
                </Link>
                <svg
                  className="hero-arrow-svg"
                  width="46"
                  height="26"
                  viewBox="0 0 46 26"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M42 20C28 22 14 16 6 5M6 5L5 14M6 5L14 8"
                    stroke="#6B6880"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <Link to="/assistant" className="btn btn-outline">
                Poser une question
              </Link>
            </div>
          </div>

          <div className="home-hero-art">
            <BooksPlantIllustration width={240} />
          </div>
        </div>

        {/* 2. Bandeau "Mon parcours" */}
        <div className="card home-stats-strip">
          <StatCard
            iconBg="var(--tint-favorites)"
            label={`${nbFavoris} ${nbFavoris <= 1 ? "favori" : "favoris"}`}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 20C12 20 5 14.8 5 9.4C5 6.8 7 5 9.3 5C10.7 5 11.5 5.7 12 6.6C12.5 5.7 13.3 5 14.7 5C17 5 19 6.8 19 9.4C19 14.8 12 20 12 20Z"
                  stroke="#BE185D"
                  strokeWidth="1.8"
                />
              </svg>
            }
          />

          <StatCard
            iconBg="var(--tint-resources)"
            label={`${totalTaches} ${totalTaches <= 1 ? "tâche" : "tâches"}`}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect
                  x="4"
                  y="5"
                  width="16"
                  height="15"
                  rx="3"
                  stroke="#5B44B8"
                  strokeWidth="1.8"
                />
                <path
                  d="M8 3V6.5M16 3V6.5M4 10H20M8 14H13M8 17H15"
                  stroke="#5B44B8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            }
          />

          <StatCard
            iconBg="var(--tint-revisions)"
            label={`${tachesTerminees} ${tachesTerminees <= 1 ? "terminée" : "terminées"}`}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle
                  cx="12"
                  cy="12"
                  r="8.5"
                  stroke="#166534"
                  strokeWidth="1.8"
                />
                <path
                  d="M8.5 12.2L11 14.7L15.8 9.8"
                  stroke="#166534"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />

          <StatCard
            iconBg="var(--tint-revisions)"
            label={`${pourcentage} % de progression`}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 16L10 10L14 14L20 8M20 8H15M20 8V13"
                  stroke="#166534"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          >
            <ProgressBar pourcentage={pourcentage} size="sm" />
          </StatCard>
        </div>
      </section>

      {/* 3. Bandeau "Tout pour réviser" */}
      <section className="home-modules-band">
        <div className="container">
          <h2 className="home-section-heading">Tout pour réviser</h2>

          <div className="home-modules-grid">
            <Link to="/ressources" className="module-card module-card--resources">
              <div className="module-card-art">
                <BooksPlantIllustration width={92} />
              </div>
              <h3>Ressources</h3>
              <p>Consultez des livres et supports adaptés à vos cours.</p>
              <span className="module-card-link">Découvrir →</span>
            </Link>

            <Link to="/favoris" className="module-card module-card--favorites">
              <div className="module-card-art">
                <HeartIllustration width={82} />
              </div>
              <h3>Favoris</h3>
              <p>Retrouvez vos ressources enregistrées en un clic.</p>
              <span className="module-card-link">Découvrir →</span>
            </Link>

            <Link to="/revisions" className="module-card module-card--revisions">
              <div className="module-card-art">
                <CalendarCheckIllustration width={88} />
              </div>
              <h3>Révisions</h3>
              <p>Suivez vos tâches et votre progression au quotidien.</p>
              <span className="module-card-link">Découvrir →</span>
            </Link>

            <Link to="/assistant" className="module-card module-card--assistant">
              <div className="module-card-art">
                <ChatBubbleIllustration width={86} />
              </div>
              <h3>Assistant IA</h3>
              <p>Obtenez des explications claires sur vos notions de cours.</p>
              <span className="module-card-link">Découvrir →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Bandeau "Posez une question" */}
      <section className="container home-question-section">
        <form className="home-question-band" onSubmit={handleQuestionSubmit}>
          <div className="home-question-left">
            <RobotIllustration width={64} />
            <h2 className="home-question-title">Posez une question</h2>
          </div>

          <div className="home-question-form-wrap">
            <input
              type="text"
              className="home-question-input"
              placeholder="Ex : C'est quoi useEffect ?"
              value={questionRapide}
              onChange={(e) => setQuestionRapide(e.target.value)}
              aria-label="Poser une question rapide à l'assistant"
            />
            <button
              type="submit"
              className="home-question-btn"
              disabled={questionRapide.trim() === ""}
              aria-label="Envoyer vers l'assistant IA"
            >
              →
            </button>
          </div>
        </form>
      </section>

      {/* 5. Deux cartes côte à côte : Derniers favoris + Prochaines échéances */}
      <section className="container home-bottom-grid">
        <div className="card home-preview-card">
          <h2 className="home-preview-title">Derniers favoris</h2>

          {derniersFavoris.length === 0 ? (
            <div className="home-empty-inline">
              <p className="home-empty-text">
                Vous n'avez pas encore de ressource favorite.
              </p>
              <Link to="/ressources" className="home-inline-link">
                Explorer les ressources →
              </Link>
            </div>
          ) : (
            <div className="home-favorites-row">
              {derniersFavoris.map((item, idx) => {
                const coverUrl = getCoverUrl(item.coverId, "M");
                const bg = MINI_BOOK_COLORS[idx % MINI_BOOK_COLORS.length];
                return (
                  <Link
                    key={item.id}
                    to={`/ressources/${item.id}`}
                    state={{ resource: item }}
                    className="home-fav-mini"
                  >
                    {coverUrl ? (
                      <img
                        src={coverUrl}
                        alt={item.title}
                        className="home-mini-cover-img"
                      />
                    ) : (
                      <div
                        className="home-mini-cover-placeholder"
                        style={{ backgroundColor: bg }}
                      >
                        <span className="book-spine" aria-hidden="true" />
                        <span className="home-mini-cover-title">
                          {item.title}
                        </span>
                      </div>
                    )}
                    <h3 className="home-mini-title" title={item.title}>
                      {item.title}
                    </h3>
                    <p className="home-mini-author">Par {item.author}</p>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="card home-preview-card">
          <h2 className="home-preview-title">Prochaines échéances</h2>

          {prochainesEcheances.length === 0 ? (
            <div className="home-empty-inline">
              <p className="home-empty-text">
                Aucune échéance à venir pour le moment.
              </p>
              <Link to="/revisions" className="home-inline-link">
                Planifier une révision →
              </Link>
            </div>
          ) : (
            <ul className="home-deadlines-list">
              {prochainesEcheances.map((tache, idx) => {
                const enRetard = tache.dueDate < aujourdhui;
                return (
                  <li key={tache.id} className="home-deadline-row">
                    <div className="home-deadline-left">
                      <span
                        className="home-deadline-dot"
                        style={{
                          backgroundColor: DOT_COLORS[idx % DOT_COLORS.length],
                        }}
                        aria-hidden="true"
                      />
                      <span className="home-deadline-title">{tache.title}</span>
                    </div>

                    <div className="home-deadline-right">
                      <span className="home-deadline-date">
                        {formaterDate(tache.dueDate)}
                      </span>
                      <span
                        className={`status-badge ${
                          enRetard
                            ? "status-badge--late"
                            : "status-badge--progress"
                        }`}
                      >
                        {enRetard ? "En retard" : "En cours"}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
