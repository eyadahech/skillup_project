import { useOutletContext } from "react-router-dom";
import { HeartIllustration } from "../components/Illustrations";
import ResourceCard from "../components/ResourceCard";
import EmptyState from "../components/EmptyState";

// Page Mes favoris : affiche les ressources sauvegardées dans localStorage
function Favorites() {
  const { favoris, basculerFavori } = useOutletContext();

  const countText =
    favoris.length <= 1
      ? `${favoris.length} ressource sauvegardée`
      : `${favoris.length} ressources sauvegardées`;

  return (
    <div>
      <section className="page-banner page-banner--favorites">
        <div className="container page-banner-inner">
          <div className="favorites-banner-title-row">
            <h1 className="page-banner-title">Mes favoris</h1>
            <span className="favorites-count-pill">{countText}</span>
          </div>
          <div className="page-banner-art">
            <HeartIllustration width={110} />
          </div>
        </div>
      </section>

      <div className="container page-section">
        {favoris.length === 0 ? (
          <EmptyState
            illustration={<HeartIllustration width={135} />}
            title="Aucun favori pour le moment"
            message="Explorez le catalogue et cliquez sur le cœur pour sauvegarder vos ressources."
            actionLabel="Découvrir les ressources"
            actionTo="/ressources"
            actionVariant="primary"
          />
        ) : (
          <div className="resources-grid">
            {favoris.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                isFavorite={true}
                onToggleFavorite={basculerFavori}
                showRemoveButton={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Favorites;
