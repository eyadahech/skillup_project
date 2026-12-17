import { useState, useEffect } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";
import {
  getCoverUrl,
  getResourceDetails,
  getResourceMetadataById,
} from "../services/openLibraryService";
import { BrokenBookIllustration } from "../components/Illustrations";
import Spinner from "../components/Spinner";

const LANGUES = {
  fre: "Français",
  fra: "Français",
  eng: "Anglais",
  spa: "Espagnol",
  ger: "Allemand",
  deu: "Allemand",
  ita: "Italien",
  ara: "Arabe",
};

// Page de détails d'une ressource (/ressources/:id)
function ResourceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { favoris, taches, basculerFavori, ajouterTache } = useOutletContext();

  // Ordre (a) favoris -> (b) location.state -> (c) recherche Open Library
  const favoriteResource = favoris.find((item) => item.id === id) || null;
  const stateResource =
    location.state && location.state.resource ? location.state.resource : null;

  const [details, setDetails] = useState(null);
  const [fetchedMeta, setFetchedMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageErreur, setImageErreur] = useState(false);

  useEffect(() => {
    let annule = false;

    async function chargerDetails() {
      setLoading(true);
      setError("");
      setImageErreur(false);
      setFetchedMeta(null);

      try {
        const data = await getResourceDetails(id);
        if (!annule) {
          setDetails(data);
        }
      } catch (err) {
        if (!annule) {
          setError(err.message || "Impossible de charger cette ressource.");
        }
      } finally {
        if (!annule) {
          setLoading(false);
        }
      }
    }

    chargerDetails();

    return () => {
      annule = true;
    };
  }, [id]);

  // (c) Si absent des favoris et du state, charger les métadonnées via q=key:/works/{id}
  useEffect(() => {
    if (favoriteResource || stateResource) {
      return;
    }

    let annule = false;

    async function chargerMetadata() {
      try {
        const meta = await getResourceMetadataById(id);
        if (!annule) {
          setFetchedMeta(meta);
        }
      } catch {
        if (!annule) {
          setFetchedMeta(null);
        }
      }
    }

    chargerMetadata();

    return () => {
      annule = true;
    };
  }, [id, favoriteResource, stateResource]);

  // État de chargement : blocs squelettes + spinner
  if (loading) {
    return (
      <div className="container page-section">
        <Link to="/ressources" className="back-link">
          ← Retour aux ressources
        </Link>
        <div className="card details-skeleton">
          <div className="skeleton-cover" />
          <div className="skeleton-lines">
            <div className="skeleton-line skeleton-line--lg" />
            <div className="skeleton-line skeleton-line--sm" />
            <div className="skeleton-line skeleton-line--md" />
            <div className="skeleton-line skeleton-line--md" />
          </div>
        </div>
        <Spinner message="Chargement des détails..." />
      </div>
    );
  }

  // État introuvable / erreur
  if (error || !details) {
    return (
      <div className="container page-section">
        <Link to="/ressources" className="back-link">
          ← Retour aux ressources
        </Link>
        <div className="details-error-wrap">
          <div className="blob-bg blob-bg--lilac" aria-hidden="true" />
          <div className="blob-bg blob-bg--blue" aria-hidden="true" />
          <div className="card state-card details-error-card">
            <BrokenBookIllustration width={150} />
            <h1 className="state-title">Ressource introuvable</h1>
            <p className="state-text">
              Cette ressource n'existe pas ou le service est indisponible.
            </p>
            <Link to="/ressources" className="btn btn-primary">
              Retour aux ressources
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Résolution des métadonnées selon l'ordre (a) favoris -> (b) state -> (c) recherche API
  const extraMeta = favoriteResource || stateResource || fetchedMeta;

  const title =
    details.title || (extraMeta && extraMeta.title) || "Titre inconnu";
  const author = (extraMeta && extraMeta.author) || "Auteur inconnu";
  const coverId = (extraMeta && extraMeta.coverId) || details.coverId || null;
  const firstPublishYear =
    (extraMeta && extraMeta.firstPublishYear) ||
    details.firstPublishDate ||
    null;
  const rawLang = (extraMeta && extraMeta.language) || "";
  const languageLabel = rawLang
    ? LANGUES[rawLang] || rawLang.toUpperCase()
    : "Non disponible";
  const subjects =
    details.subjects && details.subjects.length > 0
      ? details.subjects.slice(0, 6)
      : extraMeta && extraMeta.subjects
      ? extraMeta.subjects.slice(0, 6)
      : [];
  const description = details.description || "Aucune description disponible.";
  const publisher = (extraMeta && extraMeta.publisher) || "Non disponible";
  const editionCount = (extraMeta && extraMeta.editionCount) || "Non disponible";
  const pages = (extraMeta && extraMeta.pages) || "Non disponible";

  const coverUrl = getCoverUrl(coverId, "L");
  const afficherImage = coverUrl !== "" && !imageErreur;

  const estFavori = Boolean(favoriteResource);

  // Objet complet utilisé pour sauvegarder en favori sans refetch
  const resourceComplete = {
    id,
    title,
    author,
    coverId,
    firstPublishYear,
    subjects,
    language: rawLang,
    editionCount: extraMeta ? extraMeta.editionCount : null,
    publisher: extraMeta ? extraMeta.publisher : "",
    pages: extraMeta ? extraMeta.pages : null,
  };

  // Créer une tâche de révision uniquement si elle n'existe pas déjà, puis rediriger
  const handleReviser = () => {
    const titreTache = `Réviser : ${title}`;
    const existeDeja = taches.some((tache) => tache.title === titreTache);

    if (!existeDeja) {
      ajouterTache({
        id: Date.now(),
        title: titreTache,
        description: "Lire et réviser cette ressource.",
        dueDate: "",
        status: "en_cours",
      });
    }

    navigate("/revisions");
  };

  return (
    <div className="container page-section">
      <Link to="/ressources" className="back-link">
        ← Retour aux ressources
      </Link>

      <div className="details-hero-wrap">
        <div className="blob-bg blob-bg--lilac" aria-hidden="true" />
        <div className="blob-bg blob-bg--blue" aria-hidden="true" />

        <section className="card details-card">
          <div className="details-cover-col">
            <div className="details-cover-blob" aria-hidden="true" />
            {afficherImage ? (
              <img
                src={coverUrl}
                alt={title}
                className="details-cover-img"
                onError={() => setImageErreur(true)}
              />
            ) : (
              <div className="details-cover-placeholder">
                <span className="book-spine" aria-hidden="true" />
                <span className="details-book-title">{title}</span>
              </div>
            )}
          </div>

          <div className="details-info-col">
            <h1 className="details-title">{title}</h1>
            <p className="details-author">Par {author}</p>

            <div className="details-meta-pills">
              <span className="meta-pill meta-pill--neutral">
                {firstPublishYear
                  ? `Publié en ${firstPublishYear}`
                  : "Publié en : Non disponible"}
              </span>
              <span className="meta-pill meta-pill--blue">
                Langue : {languageLabel}
              </span>
            </div>

            {subjects.length > 0 && (
              <div className="details-subjects">
                <p className="details-label">Sujets</p>
                <div className="details-subject-list">
                  {subjects.map((subj) => (
                    <span key={subj} className="subject-chip">
                      {subj}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <p className="details-description">{description}</p>

            <div className="details-buttons">
              <button
                type="button"
                className="btn btn-pink"
                onClick={() => basculerFavori(resourceComplete)}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 20.5C12 20.5 4 14.8 4 8.9C4 6.1 6.2 4 8.9 4C10.5 4 11.4 4.8 12 5.8C12.6 4.8 13.5 4 15.1 4C17.8 4 20 6.1 20 8.9C20 14.8 12 20.5 12 20.5Z"
                    fill="#FFFFFF"
                  />
                </svg>
                {estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleReviser}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="16"
                    rx="3"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M8 3V7M16 3V7M3 10H21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                Réviser cette ressource
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate(-1)}
              >
                Retour
              </button>
            </div>
          </div>
        </section>
      </div>

      <section className="card details-extra-card">
        <h2 className="details-extra-title">Autres informations</h2>
        <div className="details-extra-grid">
          <div className="details-extra-row">
            <span className="details-extra-label">Éditeur :</span>
            <span className="details-extra-value">{publisher}</span>
          </div>
          <div className="details-extra-row">
            <span className="details-extra-label">Nombre d'éditions :</span>
            <span className="details-extra-value">{editionCount}</span>
          </div>
          <div className="details-extra-row">
            <span className="details-extra-label">Première publication :</span>
            <span className="details-extra-value">
              {firstPublishYear || "Non disponible"}
            </span>
          </div>
          <div className="details-extra-row">
            <span className="details-extra-label">Nombre de pages :</span>
            <span className="details-extra-value">{pages}</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ResourceDetails;
