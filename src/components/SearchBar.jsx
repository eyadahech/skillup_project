// Barre de recherche contrôlée pour le catalogue de ressources
function SearchBar({ valeur, onChange, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="search-row" onSubmit={handleSubmit}>
      <div className="search-input-wrap">
        <svg
          className="search-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path
            d="M20 20L16.5 16.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Rechercher un livre, un sujet..."
          value={valeur}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Rechercher une ressource"
        />
      </div>

      <button type="submit" className="btn btn-primary search-submit-btn">
        Rechercher
      </button>
    </form>
  );
}

export default SearchBar;
