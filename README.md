
```markdown
# 🌐 My Social Network API


DOC POSTMAN : https://documenter.getpostman.com/view/52169221/2sBXc8pPTJ


![Node.js](https://img.shields.io/badge/Node.js-v14+-green.svg)
![Express](https://img.shields.io/badge/Express-v4-blue.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)
![Swagger](https://img.shields.io/badge/Documentation-Swagger-orange.svg)

**My Social Network API** est une solution backend robuste et scalable conçue pour propulser un réseau social moderne. Elle offre une gestion complète des interactions communautaires, allant de la création de groupes à la gestion d'événements et de billetterie, le tout sécurisé par authentification JWT.

Ce projet sert de noyau central pour l'application, exposant une API RESTful documentée via **OpenAPI (Swagger)**.

---

## 📑 Table des Matières

1. [Fonctionnalités Principales](#-fonctionnalités-principales)
2. [Stack Technique](#-stack-technique)
3. [Architecture du Projet](#-architecture-du-projet)
4. [Prérequis et Installation](#-prérequis-et-installation)
5. [Configuration (.env)](#-configuration-env)
6. [Démarrage](#-démarrage)
7. [Documentation API](#-documentation-api)

---

## 🚀 Fonctionnalités Principales

L'API est découpée en micro-services logiques (routes) :

### 👤 Gestion des Utilisateurs (Users)
* **Authentification sécurisée** : Inscription et Connexion via JWT (JSON Web Tokens).
* **Profils** : Gestion des informations personnelles, avatars et préférences.
* **Sécurité** : Hachage des mots de passe.

### 👥 Groupes & Communautés (Groups)
* Création de groupes thématiques (publics ou privés).
* Gestion des membres (invitations, rôles admin/membre).
* Flux d'activité spécifique au groupe.

### 📅 Événements & Billetterie (Events & Tickets)
* **Planification** : Création d'événements avec dates, lieux et descriptions.
* **Billetterie** : Système de gestion de tickets (gratuits ou payants) associé aux événements.
* **Participants** : Suivi des inscrits et génération de QR Codes (extension possible).

### 💬 Interactions Sociales (Threads)
* Système de fils de discussion (Threads) style forum ou mur d'actualité.
* Commentaires hiérarchisés et réactions.

### 📊 Engagement (Polls)
* Création de sondages interactifs pour les groupes ou événements.
* Collecte et visualisation des votes en temps réel.

### 📸 Médias (Albums)
* Gestion de galeries photos (Albums).
* Association d'albums aux utilisateurs ou aux événements.

---

## 🛠 Stack Technique

* **Runtime** : Node.js
* **Framework Web** : Express.js
* **Base de Données** : MongoDB (Hébergé sur MongoDB Atlas pour la haute disponibilité).
* **ORM** : Mongoose (Modélisation des données).
* **Documentation** : Swagger UI Express & Swagger JSDoc.
* **Authentification** : JSON Web Token (JWT).
* **Utilitaires** : Dotenv (variables d'environnement), Nodemon (développement).

---

## 📂 Architecture du Projet

Le projet suit une architecture MVC (Modèle-Vue-Contrôleur) adaptée aux API (sans la Vue) pour une maintenabilité maximale.

```text
my-social-network-api/
├── config/
│   ├── db.js           # Connexion à MongoDB Atlas
│   └── swagger.js      # Configuration OpenAPI/Swagger
├── controllers/        # Logique métier (fonctions)
├── models/             # Schémas de données Mongoose (User, Event, etc.)
├── routes/             # Définitions des endpoints API
│   ├── userRoutes.js
│   ├── groupRoutes.js
│   ├── eventRoutes.js
│   ├── threadRoutes.js
│   ├── ticketRoutes.js
│   ├── pollRoutes.js
│   └── albumRoutes.js
├── middleware/         # Auth, Validation, Error Handling
├── .env                # Variables secrètes (NON INCLUS DANS GIT)
├── server.js           # Point d'entrée de l'application
└── package.json        # Dépendances et scripts

```

---

## ⚙️ Prérequis et Installation

### Prérequis

* [Node.js](https://nodejs.org/) (v16 ou supérieur recommandé)
* Un cluster [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (ou une instance locale).

### Installation

1. **Cloner le dépôt :**
```bash
git clone [https://github.com/votre-pseudo/my-social-network-api.git](https://github.com/votre-pseudo/my-social-network-api.git)
cd my-social-network-api

```


2. **Installer les dépendances :**
```bash
npm install

```



---

## 🔑 Configuration (.env)

Pour des raisons de sécurité, le fichier `.env` n'est pas inclus dans le dépôt. Vous devez le créer à la racine du projet.

Créez un fichier nommé `.env` et ajoutez-y les variables suivantes :

```env
# Port du serveur
PORT=5000

# Chaîne de connexion MongoDB Atlas
# Remplacez <username>, <password> et <dbname> par vos infos
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/my_social_network_db?retryWrites=true&w=majority

# Clé secrète pour la génération des tokens JWT
JWT_SECRET=votre_secret_tres_complexe_et_long
JWT_EXPIRE=30d

```

> **Note :** Assurez-vous d'avoir autorisé votre adresse IP dans la section "Network Access" de MongoDB Atlas.

---

## ▶️ Démarrage

### Mode Développement

Utilise `nodemon` pour le rechargement automatique à chaque modification de fichier.

```bash
npm run dev

```

### Mode Production

Lance le serveur de manière standard avec Node.

```bash
npm start

```

Le serveur sera accessible sur : `http://localhost:5000`

---

## 📚 Documentation API

L'API est entièrement documentée et testable via une interface web interactive (Swagger UI).

Une fois le serveur lancé, accédez à :

👉 **[http://localhost:5000/api-docs](https://www.google.com/search?q=http://localhost:5000/api-docs)**

### Comment utiliser Swagger ?

1. **Explorer** : Cliquez sur les catégories (Users, Groups...) pour voir les routes disponibles.
2. **Tester** : Cliquez sur "Try it out", remplissez les paramètres et exécutez la requête.
3. **Authentification** :
* Utilisez la route `/api/users/login` pour obtenir un `token`.
* Cliquez sur le bouton vert **Authorize** en haut de la page Swagger.
* Entrez `Bearer votre_token_ici`.
* Vous pouvez maintenant tester les routes protégées (cadenas fermé).



---

## 🤝 Auteur

Projet développé par **Franck** - Étudiant en Master Data Engineering.# mon-réseau-social



echo "# mon-réseau-social" >> README.md 
git init 
git add README.md 
git commit -m "premier commit" 
git branch -M main 
git remote add origin https://github.com/FranckRuissel/my-social-network.git
 git push -u origin main