// Puces de filtrage par catégorie thématique
function CategoryChips({ categories, activeCategory, onSelect }) {
  return (
    <div className="category-chips" role="group" aria-label="Catégories">
      {categories.map((cat) => {
        const estActive = cat.label === activeCategory;
        return (
          <button
            key={cat.label}
            type="button"
            className={`chip ${estActive ? "chip--active" : ""}`}
            onClick={() => onSelect(cat.label)}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryChips;
