import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LogoIcon, MoonIcon, SunIcon } from "./Illustrations";

// Barre de navigation persistante affichée sur toutes les pages
function Navbar({ nbFavoris, theme, basculerTheme }) {
  const [menuOuvert, setMenuOuvert] = useState(false);

  // Fermer le menu mobile après un clic sur un lien
  const fermerMenu = () => {
    setMenuOuvert(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={fermerMenu}>
          <LogoIcon />
          <span>SkillUp</span>
        </Link>

        <nav className={`navbar-links ${menuOuvert ? "is-open" : ""}`}>
          <NavLink
            to="/"
            end
            onClick={fermerMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Accueil
          </NavLink>

          <NavLink
            to="/ressources"
            onClick={fermerMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Ressources
          </NavLink>

          <NavLink
            to="/favoris"
            onClick={fermerMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            <span>Favoris</span>
            <span className="nav-badge">{nbFavoris}</span>
          </NavLink>

          <NavLink
            to="/revisions"
            onClick={fermerMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Révisions
          </NavLink>

          <NavLink
            to="/assistant"
            onClick={fermerMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Assistant IA
          </NavLink>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={basculerTheme}
            aria-label="Changer de thème"
            title={theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOuvert((prev) => !prev)}
            aria-label="Ouvrir le menu"
          >
            {menuOuvert ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
