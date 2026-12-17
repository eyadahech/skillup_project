import { useState } from "react";
import { Link } from "react-router-dom";
import { getCoverUrl } from "../services/openLibraryService";

const COVER_COLORS = [
  "#93C5FD",
  "#FDBA74",
  "#FDE68A",
  "#9FE3C8",
  "#C4B5FD",
  "#FDA4AF",
];

// Carte d'une ressource pédagogique (Catalogue et Favoris)
function ResourceCard({
  resource,
  isFavorite,
  onToggleFavorite,
  categoryLabel,
  showRemoveButton = false,
}) {
  const [imageErreur, setImageErreur] = useState(false);

  const coverUrl = getCoverUrl(resource.coverId, "M");
  const afficherImage = coverUrl !== "" && !imageErreur;

  // Couleur pastel stable selon le titre pour les livres sans couverture
  const colorIndex = resource.title ? resource.title.length % COVER_COLORS.length : 0;
  const bookColor = COVER_COLORS[colorIndex];

  const etiquette =
    categoryLabel && categoryLabel !== "Toutes"
      ? categoryLabel
      : resource.subjects && resource.subjects.length > 0
      ? resource.subjects[0]
      : "Ressource";

  return (
    <article className="card resource-card">
      <button
        type="button"
        className={`heart-btn ${isFavorite ? "is-favorite" : ""}`}
        onClick={() => onToggleFavorite(resource)}
        aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 20.5C12 20.5 4 14.8 4 8.9C4 6.1 6.2 4 8.9 4C10.5 4 11.4 4.8 12 5.8C12.6 4.8 13.5 4 15.1 4C17.8 4 20 6.1 20 8.9C20 14.8 12 20.5 12 20.5Z"
            fill={isFavorite ? "#EB718D" : "none"}
            stroke={isFavorite ? "#EB718D" : "currentColor"}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="resource-cover-wrap">
        <div className="resource-cover-blob" aria-hidden="true" />
        {afficherImage ? (
          <img
            src={coverUrl}
            alt={resource.title}
            className="resource-cover-img"
            onError={() => setImageErreur(true)}
          />
        ) : (
          <div
            className="resource-cover-placeholder"
            style={{ backgroundColor: bookColor }}
          >
            <span className="book-spine" aria-hidden="true" />
            <span className="book-title-preview">{resource.title}</span>
          </div>
        )}
      </div>

      <div className="resource-body">
        <h3 className="resource-title" title={resource.title}>
          {resource.title}
        </h3>
        <p className="resource-author">Par {resource.author}</p>
        <span className="resource-tag" title={etiquette}>
          {etiquette}
        </span>
      </div>

      <div className="resource-actions">
        <Link
          to={`/ressources/${resource.id}`}
          state={{ resource }}
          className="btn btn-outline resource-details-btn"
        >
          Voir détails
        </Link>

        {showRemoveButton && (
          <button
            type="button"
            className="btn btn-danger-outline resource-remove-btn"
            onClick={() => onToggleFavorite(resource)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7H20M9 7V4H15V7M6 7L7 20H17L18 7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Retirer
          </button>
        )}
      </div>
    </article>
  );
}

export default ResourceCard;
