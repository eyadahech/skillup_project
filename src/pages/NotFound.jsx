// Page affichée lorsqu'une URL ne correspond à aucune route connue
import { Link } from "react-router-dom";
import { BrokenBookIllustration } from "../components/Illustrations";

function NotFound() {
  return (
    <div className="container page-section">
      <div className="card state-card">
        <BrokenBookIllustration width={145} />
        <h1 className="state-title">Page introuvable</h1>
        <p className="state-text">
          L'adresse demandée n'existe pas ou a été déplacée.
        </p>
        <Link to="/" className="btn btn-primary">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
