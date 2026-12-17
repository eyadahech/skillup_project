import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import Favorites from "./pages/Favorites";
import Tasks from "./pages/Tasks";
import Assistant from "./pages/Assistant";
import NotFound from "./pages/NotFound";

// Retourne la date locale du jour au format YYYY-MM-DD
function getAujourdhuiLocal() {
  const d = new Date();
  const annee = d.getFullYear();
  const mois = String(d.getMonth() + 1).padStart(2, "0");
  const jour = String(d.getDate()).padStart(2, "0");
  return `${annee}-${mois}-${jour}`;
}

// Lecture sécurisée d'un tableau JSON depuis localStorage
function lireTableauLocal(cle) {
  try {
    const brut = localStorage.getItem(cle);
    if (!brut) return [];
    const donnees = JSON.parse(brut);
    return Array.isArray(donnees) ? donnees : [];
  } catch {
    return [];
  }
}

// Lecture sécurisée du thème depuis localStorage
function lireThemeLocal() {
  try {
    const valeur = localStorage.getItem("skillup_theme");
    return valeur === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function App() {
  // États globaux partagés de l'application
  const [favoris, setFavoris] = useState(() => lireTableauLocal("skillup_favorites"));
  const [taches, setTaches] = useState(() => lireTableauLocal("skillup_tasks"));
  const [theme, setTheme] = useState(() => lireThemeLocal());

  // Sauvegarde automatique des favoris dans localStorage
  useEffect(() => {
    localStorage.setItem("skillup_favorites", JSON.stringify(favoris));
  }, [favoris]);

  // Sauvegarde automatique des tâches dans localStorage
  useEffect(() => {
    localStorage.setItem("skillup_tasks", JSON.stringify(taches));
  }, [taches]);

  // Sauvegarde du thème et application de l'attribut data-theme sur <html>
  useEffect(() => {
    localStorage.setItem("skillup_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Ajouter ou retirer une ressource des favoris sans doublon
  const basculerFavori = (ressource) => {
    const existeDeja = favoris.some((item) => item.id === ressource.id);
    if (existeDeja) {
      setFavoris(favoris.filter((item) => item.id !== ressource.id));
    } else {
      setFavoris([...favoris, ressource]);
    }
  };

  // Ajouter une nouvelle tâche avec validation de date côté persistance
  const ajouterTache = (nouvelleTache) => {
    const dateLimite = nouvelleTache.dueDate || "";
    if (dateLimite !== "" && dateLimite < getAujourdhuiLocal()) {
      return {
        ok: false,
        error: "La date limite ne peut pas être antérieure à la date d'aujourd'hui.",
      };
    }
    setTaches([nouvelleTache, ...taches]);
    return { ok: true };
  };

  // Basculer le statut d'une tâche ("en_cours" <-> "terminee") avec map()
  const basculerTache = (id) => {
    setTaches(
      taches.map((tache) => {
        if (tache.id === id) {
          const nouveauStatut = tache.status === "terminee" ? "en_cours" : "terminee";
          return { ...tache, status: nouveauStatut };
        }
        return tache;
      })
    );
  };

  // Supprimer une tâche avec filter()
  const supprimerTache = (id) => {
    setTaches(taches.filter((tache) => tache.id !== id));
  };

  // Basculer entre le thème clair et le thème sombre
  const basculerTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <Routes>
      {/* Route parente : gabarit commun MainLayout avec Navbar, Outlet et Footer */}
      <Route
        path="/"
        element={
          <MainLayout
            favoris={favoris}
            taches={taches}
            theme={theme}
            basculerFavori={basculerFavori}
            ajouterTache={ajouterTache}
            basculerTache={basculerTache}
            supprimerTache={supprimerTache}
            basculerTheme={basculerTheme}
          />
        }
      >
        {/* Routes enfants injectées dans <Outlet /> */}
        <Route index element={<Home />} />
        <Route path="ressources" element={<Resources />} />
        <Route path="ressources/:id" element={<ResourceDetails />} />
        <Route path="favoris" element={<Favorites />} />
        <Route path="revisions" element={<Tasks />} />
        <Route path="assistant" element={<Assistant />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
