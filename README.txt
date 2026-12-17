============================================================
SkillUp — Application Web React d'Apprentissage
Institut International de Technologie (IIT Sfax)
3ème Licence GLSI — Année Universitaire 2026-2027
Module : Frameworks Web (React.js)
============================================================

Membres du binôme :
- Étudiant 1 : Eya Dehech
- Étudiant 2 : Souad Chtourou

------------------------------------------------------------
1. Prérequis et installation des dépendances
------------------------------------------------------------
Assurez-vous d'avoir Node.js installé (version LTS recommandée),
puis placez-vous à la racine du projet et exécutez :

  npm install

------------------------------------------------------------
2. Configuration de la clé API (Assistant IA)
------------------------------------------------------------
À la racine du projet (à côté de package.json et .env.example),
créez un fichier nommé :

  .env.local

Ajoutez-y votre clé API Google AI Studio (Gemini) :

  VITE_AI_API_KEY=votre_cle_api_ici

Ne partagez jamais ce fichier (il est ignoré par .gitignore).

------------------------------------------------------------
3. Lancement de l'application en développement
------------------------------------------------------------
Exécutez la commande suivante :

  npm run dev

Puis ouvrez l'adresse affichée dans le terminal (par défaut :
http://localhost:5173/).

------------------------------------------------------------
4. Vérification du build de production (optionnel)
------------------------------------------------------------
  npm run build
  npm run preview

------------------------------------------------------------
5. Note importante pour la remise (.zip)
------------------------------------------------------------
Lors de la création de l'archive .zip à remettre, veuillez
impérativement EXCLURE le dossier node_modules/ (ainsi que
le dossier dist/ et votre fichier personnel .env.local).
