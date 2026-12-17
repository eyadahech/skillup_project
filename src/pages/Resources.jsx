import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import {
  RESOURCE_CATEGORIES,
  searchResources,
} from "../services/openLibraryService";
import {
  BooksPlantIllustration,
  MagnifierBookIllustration,
} from "../components/Illustrations";
import SearchBar from "../components/SearchBar";
import CategoryChips from "../components/CategoryChips";
import ResourceCard from "../components/ResourceCard";
import Pagination from "../components/Pagination";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

// Page Catalogue de ressources pédagogiques
function Resources() {
  const { favoris, basculerFavori } = useOutletContext();

  // États du formulaire de recherche et de la requête réellement soumise
  const [motCle, setMotCle] = useState("");
  const [categorie, setCategorie] = useState("Toutes");
  const [requeteSoumise, setRequeteSoumise] = useState({
    motCle: "",
    categorie: "Toutes",
  });
  const [page, setPage] = useState(1);

  // États de données et d'interface réseau (loading / error / résultats)
  const [ressources, setRessources] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let annule = false;

    async function chargerRessources() {
      setLoading(true);
      setError("");
      try {
        const resultat = await searchResources(
          requeteSoumise.motCle,
          requeteSoumise.categorie,
          page
        );
        if (!annule) {
          setRessources(resultat.resources);
          setTotal(resultat.total);
        }
      } catch (err) {
        if (!annule) {
          setError(err.message || "Erreur lors du chargement des ressources.");
        }
      } finally {
        if (!annule) {
          setLoading(false);
        }
      }
    }

    chargerRessources();

    return () => {
      annule = true;
    };
  }, [requeteSoumise, page, reloadTick]);

  // Soumission du formulaire : relance la recherche à partir de la page 1
  const handleSearchSubmit = () => {
    setPage(1);
    setRequeteSoumise({ motCle, categorie });
  };

  // Clic sur une puce catégorie : sélectionne la catégorie et relance à la page 1
  const handleCategorySelect = (nouvelleCategorie) => {
    setCategorie(nouvelleCategorie);
    setPage(1);
    setRequeteSoumise({ motCle, categorie: nouvelleCategorie });
  };

  // Réinitialiser toute la recherche
  const handleReset = () => {
    setMotCle("");
    setCategorie("Toutes");
    setPage(1);
    setRequeteSoumise({ motCle: "", categorie: "Toutes" });
  };

  // Relancer le dernier appel en cas d'erreur réseau
  const handleRetry = () => {
    setReloadTick((prev) => prev + 1);
  };

  const handlePageChange = (nouvellePage) => {
    setPage(nouvellePage);
    window.scrollTo(0, 0);
  };

  const totalPages = Math.ceil(total / 8);

  return (
    <div>
      <section className="page-banner page-banner--resources">
        <div className="container page-banner-inner">
          <div>
            <h1 className="page-banner-title">Catalogue de ressources</h1>
            <p className="page-banner-subtitle">
              Des milliers de livres pour apprendre et progresser.
            </p>
          </div>
          <div className="page-banner-art">
            <BooksPlantIllustration width={145} />
          </div>
        </div>
      </section>

      <div className="container page-section">
        <section className="card search-card">
          <SearchBar
            valeur={motCle}
            onChange={setMotCle}
            onSubmit={handleSearchSubmit}
          />
          <CategoryChips
            categories={RESOURCE_CATEGORIES}
            activeCategory={categorie}
            onSelect={handleCategorySelect}
          />
        </section>

        {!loading && !error && (
          <p className="results-counter">
            {total} {total <= 1 ? "résultat" : "résultats"}
            {requeteSoumise.motCle.trim() === "" &&
            requeteSoumise.categorie === "Toutes"
              ? " (sélection par défaut : programmation)"
              : ""}
          </p>
        )}

        {loading && <Spinner message="Chargement des ressources..." />}

        {!loading && error && (
          <ErrorMessage
            title="Impossible de charger les ressources"
            message="Vérifiez votre connexion internet et réessayez."
            onRetry={handleRetry}
          />
        )}

        {!loading && !error && ressources.length === 0 && (
          <EmptyState
            illustration={<MagnifierBookIllustration width={130} />}
            title="Aucun résultat ne correspond à votre recherche"
            message="Essayez de modifier vos mots-clés ou de changer de catégorie."
            actionLabel="Réinitialiser la recherche"
            onAction={handleReset}
          />
        )}

        {!loading && !error && ressources.length > 0 && (
          <>
            <div className="resources-grid">
              {ressources.map((resource) => {
                const estFavori = favoris.some((fav) => fav.id === resource.id);
                return (
                  <ResourceCard
                    key={resource.id}
                    resource={resource}
                    isFavorite={estFavori}
                    onToggleFavorite={basculerFavori}
                    categoryLabel={requeteSoumise.categorie}
                  />
                );
              })}
            </div>

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default Resources;
