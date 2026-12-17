import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Gabarit principal partagé par toutes les routes (Navbar + contenu enfant + Footer)
function MainLayout({
  favoris,
  taches,
  theme,
  basculerFavori,
  ajouterTache,
  basculerTache,
  supprimerTache,
  basculerTheme,
}) {
  return (
    <div className="app-shell">
      <Navbar
        nbFavoris={favoris.length}
        theme={theme}
        basculerTheme={basculerTheme}
      />

      <main className="main-content">
        {/* Transmission de l'état global aux pages enfants via Outlet context */}
        <Outlet
          context={{
            favoris,
            taches,
            theme,
            basculerFavori,
            ajouterTache,
            basculerTache,
            supprimerTache,
            basculerTheme,
          }}
        />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
