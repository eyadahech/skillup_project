import { useState } from "react";

const INITIAL_FORM = {
  title: "",
  description: "",
  dueDate: "",
};

const ERREUR_DATE_PASSEE =
  "La date limite ne peut pas être antérieure à la date d'aujourd'hui.";

// Retourne la date locale du jour au format YYYY-MM-DD (fuseau horaire local)
function getAujourdhuiLocal() {
  const d = new Date();
  const annee = d.getFullYear();
  const mois = String(d.getMonth() + 1).padStart(2, "0");
  const jour = String(d.getDate()).padStart(2, "0");
  return `${annee}-${mois}-${jour}`;
}

// Formulaire contrôlé pour ajouter une tâche de révision
function TaskForm({ onAjouter }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [erreurTitre, setErreurTitre] = useState("");
  const [erreurDate, setErreurDate] = useState("");

  const aujourdhui = getAujourdhuiLocal();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (name === "title" && erreurTitre !== "") {
      setErreurTitre("");
    }
    if (name === "dueDate") {
      if (value !== "" && value < aujourdhui) {
        setErreurDate(ERREUR_DATE_PASSEE);
      } else if (erreurDate !== "") {
        setErreurDate("");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const dateJour = getAujourdhuiLocal();
    const titreVide = formData.title.trim() === "";
    const dateInvalide =
      formData.dueDate !== "" && formData.dueDate < dateJour;

    if (titreVide) {
      setErreurTitre("Le titre est obligatoire");
    }
    if (dateInvalide) {
      setErreurDate(ERREUR_DATE_PASSEE);
    }
    if (titreVide || dateInvalide) {
      return;
    }

    const resultat = onAjouter({
      id: Date.now(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate,
      status: "en_cours",
    });

    if (resultat && resultat.ok === false) {
      setErreurDate(resultat.error || ERREUR_DATE_PASSEE);
      return;
    }

    // Réinitialiser le formulaire et effacer les erreurs après ajout
    setFormData(INITIAL_FORM);
    setErreurTitre("");
    setErreurDate("");
  };

  return (
    <form className="card task-form-card" onSubmit={handleSubmit} noValidate>
      <h2 className="task-form-title">Nouvelle tâche</h2>

      <div className="form-group">
        <label htmlFor="task-title" className="form-label">
          Titre <span className="required-star">*</span>
        </label>
        <input
          id="task-title"
          type="text"
          name="title"
          className={`form-input ${erreurTitre ? "form-input--error" : ""}`}
          placeholder="Ex : Réviser le chapitre 3"
          value={formData.title}
          onChange={handleChange}
        />
        {erreurTitre && <p className="field-error">{erreurTitre}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="task-description" className="form-label">
          Description (optionnel)
        </label>
        <textarea
          id="task-description"
          name="description"
          rows={3}
          className="form-textarea"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-due-date" className="form-label">
          Date limite
        </label>
        <input
          id="task-due-date"
          type="date"
          name="dueDate"
          min={aujourdhui}
          className={`form-input ${erreurDate ? "form-input--error" : ""}`}
          value={formData.dueDate}
          onChange={handleChange}
        />
        {erreurDate && <p className="field-error">{erreurDate}</p>}
      </div>

      <button type="submit" className="btn btn-primary task-submit-btn">
        Ajouter la tâche
      </button>
    </form>
  );
}

export default TaskForm;
