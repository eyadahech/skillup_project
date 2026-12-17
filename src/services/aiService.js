// Service d'appel à l'API Google Gemini pour l'assistant pédagogique

const GEMINI_MODEL = "gemini-3.5-flash-lite";

// Envoyer une question à Gemini et retourner la réponse brute en texte
export async function poserQuestionIA(question) {
  const apiKey = import.meta.env.VITE_AI_API_KEY;

  if (!apiKey || apiKey.trim() === "") {
    throw new Error("Clé API VITE_AI_API_KEY manquante dans .env.local.");
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

  const prompt =
    "Réponds en français de manière claire, simple et courte (maximum 2 petits paragraphes en texte brut sans Markdown) à cette question d'étudiant : " +
    question;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }),
  });

  if (!response.ok) {
    let detail = "";
    try {
      const errData = await response.json();
      if (errData && errData.error && errData.error.message) {
        detail = " - " + errData.error.message;
      }
    } catch {
      // Ignorer si le corps d'erreur n'est pas du JSON
    }
    throw new Error("Erreur API Gemini HTTP " + response.status + detail);
  }

  const data = await response.json();


  const candidates = data && Array.isArray(data.candidates) ? data.candidates : [];
  const firstCandidate = candidates.length > 0 ? candidates[0] : null;
  const parts =
    firstCandidate &&
    firstCandidate.content &&
    Array.isArray(firstCandidate.content.parts)
      ? firstCandidate.content.parts
      : [];

  const morceauxTexte = [];
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (part && !part.thought && typeof part.text === "string") {
      morceauxTexte.push(part.text);
    }
  }

  const texte = morceauxTexte.join("").trim();

  if (texte === "") {
    throw new Error("Aucun texte exploitable dans la réponse du modèle.");
  }

  return texte;
}
