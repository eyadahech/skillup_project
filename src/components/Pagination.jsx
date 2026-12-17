// Pagination autour de la page courante (8 ressources par page)
function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  // Calcul d'une fenêtre de 5 pages maximum autour de currentPage
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, start + 4);
  if (end - start < 4) {
    start = Math.max(1, end - 4);
  }

  const pages = [];
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }

  return (
    <nav className="pagination" aria-label="Pagination du catalogue">
      <button
        type="button"
        className="pagination-nav"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Précédent
      </button>

      <div className="pagination-numbers">
        {pages.map((num) => (
          <button
            key={num}
            type="button"
            className={`pagination-page ${num === currentPage ? "is-active" : ""}`}
            onClick={() => onPageChange(num)}
          >
            {num}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="pagination-nav"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Suivant
      </button>
    </nav>
  );
}

export default Pagination;
