// Service de communication avec l'API publique Open Library

export const RESOURCE_CATEGORIES = [
  { label: "Toutes", query: "" },
  { label: "Programmation", query: "programming" },
  { label: "Web", query: "web development" },
  { label: "Bases de données", query: "database" },
  { label: "Intelligence artificielle", query: "artificial intelligence" },
  { label: "Réseaux", query: "computer networks" },
];

const FIELDS =
  "key,title,author_name,cover_i,first_publish_year,subject,language,edition_count,publisher,number_of_pages_median";

// Construire l'URL de couverture Open Library (-M pour carte, -L pour détails)
export function getCoverUrl(coverId, size = "M") {
  if (!coverId) return "";
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

// Convertir un résultat brut Open Library vers le format Resource de l'application
function formatResource(doc) {
  const rawKey = doc.key || "";
  const id = rawKey.replace("/works/", "");

  return {
    id,
    title: doc.title || "Titre inconnu",
    author:
      Array.isArray(doc.author_name) && doc.author_name.length > 0
        ? doc.author_name[0]
        : "Auteur inconnu",
    coverId: doc.cover_i || null,
    firstPublishYear: doc.first_publish_year || null,
    subjects: Array.isArray(doc.subject) ? doc.subject.slice(0, 6) : [],
    language:
      Array.isArray(doc.language) && doc.language.length > 0
        ? doc.language[0]
        : "",
    editionCount: doc.edition_count || null,
    publisher:
      Array.isArray(doc.publisher) && doc.publisher.length > 0
        ? doc.publisher[0]
        : "",
    pages: doc.number_of_pages_median || null,
  };
}

// Construire la chaîne de recherche combinant mot-clé et catégorie
function buildSearchQuery(keyword, categoryLabel) {
  const cleanKeyword = keyword.trim();
  const categoryObj = RESOURCE_CATEGORIES.find(
    (item) => item.label === categoryLabel
  );
  const categoryQuery = categoryObj ? categoryObj.query : "";

  if (cleanKeyword && categoryQuery) {
    return `${cleanKeyword} ${categoryQuery}`;
  }
  if (cleanKeyword) {
    return cleanKeyword;
  }
  if (categoryQuery) {
    return categoryQuery;
  }
  // Requête par défaut quand aucune saisie ni catégorie n'est choisie
  return "programming";
}

// Rechercher des livres paginés (8 par page) sur Open Library
export async function searchResources(keyword, categoryLabel, page = 1) {
  const query = buildSearchQuery(keyword, categoryLabel);
  const url =
    `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}` +
    `&page=${page}&limit=8&fields=${FIELDS}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Erreur HTTP : " + response.status);
  }

  const data = await response.json();
  const docs = Array.isArray(data.docs) ? data.docs : [];
  const resources = docs
    .map(formatResource)
    .filter((item) => item.id !== "");

  return {
    resources,
    total: typeof data.numFound === "number" ? data.numFound : 0,
  };
}

// Récupérer les détails complets d'une œuvre Open Library par son id
export async function getResourceDetails(id) {
  const url = `https://openlibrary.org/works/${encodeURIComponent(id)}.json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Ressource introuvable (" + response.status + ")");
  }

  const data = await response.json();

  // La description peut être une chaîne ou un objet { value: "..." }
  let description = "Aucune description disponible.";
  if (typeof data.description === "string" && data.description.trim() !== "") {
    description = data.description;
  } else if (
    data.description &&
    typeof data.description.value === "string" &&
    data.description.value.trim() !== ""
  ) {
    description = data.description.value;
  }

  const coverId =
    Array.isArray(data.covers) && data.covers.length > 0 && data.covers[0] > 0
      ? data.covers[0]
      : null;

  return {
    id,
    title: data.title || "Titre inconnu",
    description,
    coverId,
    subjects: Array.isArray(data.subjects) ? data.subjects.slice(0, 6) : [],
    firstPublishDate: data.first_publish_date || null,
  };
}

// Récupérer les métadonnées (auteur, langue, éditeur, éditions, pages) via la recherche par clé
export async function getResourceMetadataById(id) {
  const query = `key:/works/${id}`;
  const url =
    `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}` +
    `&limit=1&fields=${FIELDS}`;

  const response = await fetch(url);
  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const docs = Array.isArray(data.docs) ? data.docs : [];
  if (docs.length === 0) {
    return null;
  }

  return formatResource(docs[0]);
}
