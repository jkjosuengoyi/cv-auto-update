# 📄 CV Auto-Update - Josué NGOYI

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org)
[![SQLite](https://img.shields.io/badge/SQLite-3-blue.svg)](https://www.sqlite.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> Un CV dynamique auto-mis à jour avec administration complète

---

## 📋 Description

Ce projet permet de créer et gérer un CV en ligne avec une interface d'administration.  
Il utilise **Node.js + Express** pour le backend, **SQLite** pour la base de données, et **HTML/CSS/JS pur** pour le frontend.

### ✨ Fonctionnalités

- ✅ CV public avec design moderne et responsive
- ✅ Interface d'administration sécurisée (clé API)
- ✅ Gestion complète des données : contact, langues, expériences, projets, formations, compétences
- ✅ Versioning automatique des modifications
- ✅ API REST pour récupérer les données
- ✅ Base de données SQLite (fichier unique)
- ✅ Support photo de profil

---

## 🏗️ Structure du projet
cv_site/
├── backend/
│ ├── server.js # Serveur Express
│ ├── package.json # Dépendances
│ ├── .env # Variables d'environnement
│ └── database/
│ └── db.js # Configuration SQLite
├── frontend/
│ ├── index.html # CV public
│ ├── admin.html # Interface admin
│ ├── css/
│ │ ├── style.css # Styles du CV
│ │ └── admin.css # Styles admin
│ ├── js/
│ │ ├── main.js # Logique CV public
│ │ └── admin.js # Logique admin
│ └── assets/ # Images, photos
├── cv.db # Base de données SQLite
└── README.md

text

---

## 🚀 Installation et démarrage

### Prérequis

- [Node.js](https://nodejs.org/) (version 18 ou supérieure)
- npm (inclus avec Node.js)

### Étapes

```bash
# 1. Aller dans le dossier backend
cd backend

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur
npm run dev
Accès
PageURLDescription
CV publichttp://localhost:3001/Affichage du CV
Adminhttp://localhost:3001/adminInterface d'administration
API Healthhttp://localhost:3001/api/healthVérification du serveur
🔑 Administration
Clé API
Pour accéder à l'administration, utilise la clé API par défaut :

text
cv-admin-secret-key-2024
Modifier les données
Va sur http://localhost:3001/admin

Entre la clé API

Modifie les champs du CV

Clique sur "Sauvegarder"

📡 API Endpoints
MéthodeEndpointDescription
GET/api/healthVérification du serveur
GET/api/cv/latestRécupérer le dernier CV
GET/api/cv/versionsHistorique des versions
POST/api/cv/updateMettre à jour le CV (protégé)
Exemple d'utilisation
bash
# Récupérer le dernier CV
curl http://localhost:3001/api/cv/latest

# Mettre à jour le CV (avec clé API)
curl -X POST http://localhost:3001/api/cv/update \
  -H "Content-Type: application/json" \
  -H "x-api-key: cv-admin-secret-key-2024" \
  -d '{"full_name":"Josué NGOYI","title":"Développeur Full-Stack"}'
🎨 Personnalisation
Changer les couleurs
Modifie les variables CSS dans frontend/css/style.css :

css
/* Couleur principale */
#6c5ce7  /* Violet */
#667eea  /* Bleu */
#2d3436  /* Gris foncé */
Ajouter une photo
Mets une image profile.jpg dans frontend/assets/

L'image s'affichera automatiquement dans l'en-tête

Modifier le résumé
Dans la page admin, modifie le champ "Résumé" dans les données du CV.

🗄️ Base de données
La base de données cv.db contient 3 tables :

cv_data : Données principales du CV

cv_versions : Historique des versions

admin : Clé API pour l'administration

Voir la base
bash
# Ouvrir avec sqlite3
sqlite3 cv.db

# Voir les données
SELECT * FROM cv_data;
🛠️ Technologies utilisées
TechnologieRôle
Node.jsServeur backend
ExpressFramework web
SQLiteBase de données
better-sqlite3Driver SQLite
HTML/CSSFrontend
JavaScriptLogique frontend/backend
📝 Dépendances
Backend
json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "helmet": "^7.1.0",
  "dotenv": "^16.3.1",
  "better-sqlite3": "^12.10.0"
}
DevDependencies
json
{
  "nodemon": "^3.0.2"
}
🤝 Contribuer
Forker le projet

Créer une branche (git checkout -b feature/amazing)

Committer les changements (git commit -m 'Ajout dune fonctionnalité')

Pousser (git push origin feature/amazing)

Ouvrir une Pull Request

📄 License
Ce projet est sous licence MIT.

📧 Contact
Josué NGOYI

📧 jkjosuengoyii@gmail.com

🐙 github.com/jkjosuengoyi


Fait à Goma, le 20 Juin 2026
