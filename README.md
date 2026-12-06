# 🌱 FloraDesk — Gestion de pépinière & météo agricole

FloraDesk est une application web de gestion de pépinière développée par **Imane Chaoub**, dans le cadre de la formation **Développeur Web et Web Mobile — YouCode / Simplon**.

L'application centralise la gestion de l'inventaire des plantes, le suivi des stocks et la consultation des conditions météorologiques afin de faciliter la gestion quotidienne d'une pépinière.

Développée avec **JavaScript Vanilla ES6+** et **Tailwind CSS**, FloraDesk repose sur une architecture modulaire, une interface responsive et un système de persistance locale des données.

## Liens du projet

- [Dépôt GitHub](https://github.com/itsemmax/FloraDesk)
- [Application déployée](https://floradesk-silk.vercel.app)
- [Tableau Jira](https://youcode-events.atlassian.net/jira/software/projects/FLOR/list?jql=project+%3D+FLOR+ORDER+BY+cf%5B10019%5D+ASC)

## Aperçu de l'application

### Tableau de bord

![Tableau de bord FloraDesk](./assets/images/dashboard.png)

### Gestion de l'inventaire

![Inventaire FloraDesk](./assets/images/inventaire.png)


## Fonctionnalités

### Tableau de bord et indicateurs de performance

Le tableau de bord fournit une vision globale de l'état de la pépinière à travers trois indicateurs calculés dynamiquement.

| Indicateur | Description |
| --- | --- |
| Références en stock | Nombre de références dont la quantité est supérieure à zéro. |
| Quantité totale | Somme des quantités disponibles dans l'inventaire. |
| Valeur financière | Somme des quantités multipliées par leurs prix unitaires, exprimée en DH. |

Les indicateurs sont calculés à l'aide des méthodes JavaScript `filter()` et `reduce()`.

Le tableau de bord permet également d'identifier les plantes en stock critique et de consulter les informations météorologiques.

### Gestion de l'inventaire

Les plantes sont affichées dynamiquement sous forme de cartes présentant :

- Le nom commun et le nom scientifique.
- La catégorie et l'exposition.
- La quantité disponible.
- Le prix unitaire.
- L'image de la plante.
- Le statut du stock.
- Les actions de modification et de suppression.

Les données initiales sont chargées depuis un fichier JSON à l'aide de la Fetch API.

### Opérations CRUD

L'application implémente les quatre opérations CRUD permettant de gérer le cycle de vie des données.

| Opération | Fonctionnalité | Implémentation |
| --- | --- | --- |
| Create | Ajouter une plante | Formulaire, validation et génération d'un identifiant unique. |
| Read | Consulter les plantes | Chargement JSON et affichage dynamique dans le DOM. |
| Update | Modifier une plante | Recherche par identifiant, préremplissage du formulaire et mise à jour. |
| Delete | Supprimer une plante | Confirmation de l'utilisateur et suppression de la référence. |

Un formulaire unique, intégré dans une boîte de dialogue HTML `dialog`, permet de gérer les modes ajout et modification.

Chaque nouvelle plante possède un identifiant unique généré avec `crypto.randomUUID()`.

Après chaque opération de modification, les données sont sauvegardées dans `localStorage` et l'interface est actualisée dynamiquement.

### Validation des données

Les données saisies sont contrôlées avec JavaScript et les expressions régulières (Regex).

| Champ | Règle de validation attendue |
| --- | --- |
| Nom commun | Champ obligatoire et format valide. |
| Nom scientifique | Format contrôlé par Regex. |
| Catégorie | Sélection obligatoire. |
| Exposition | Sélection obligatoire. |
| Quantité | Nombre entier supérieur ou égal à zéro. |
| Prix unitaire | Nombre strictement positif. |
| URL de l'image | Adresse HTTP ou HTTPS valide lorsqu'elle est renseignée. |

Des messages d'erreur permettent d'informer l'utilisateur lorsque les données saisies ne respectent pas les règles de validation.

### Gestion du stock critique

Une plante est considérée en stock critique lorsque sa quantité est inférieure ou égale à 5.

```javascript
quantite <= 5
```

Cette règle métier permet d'identifier rapidement les références nécessitant un réapprovisionnement.

Les plantes concernées sont signalées dans l'inventaire et dans le tableau de bord.

### Recherche, filtrage et tri

L'inventaire propose plusieurs fonctionnalités facilitant la consultation des plantes :

- Recherche dynamique par nom commun ou scientifique.
- Recherche insensible à la casse.
- Filtrage par catégorie.
- Tri alphabétique par nom.
- Tri par prix croissant ou décroissant.
- Tri par quantité croissante ou décroissante.
- Réinitialisation des critères de recherche.

Les différents critères peuvent être combinés.

Les traitements sont réalisés côté navigateur à l'aide des méthodes `filter()` et `sort()`.

Un message est affiché lorsqu'aucune plante ne correspond aux critères sélectionnés.

## Intégration de l'API météo

FloraDesk utilise les services **Open-Meteo** pour récupérer les informations météorologiques d'une ville et proposer des conseils adaptés à l'entretien des plantes.

### Services utilisés

| API | Description |
| --- | --- |
| [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) | Conversion du nom d'une ville en coordonnées géographiques. |
| [Forecast API](https://open-meteo.com/en/docs) | Récupération des données météorologiques à partir des coordonnées géographiques. |

### Endpoints

```text
https://geocoding-api.open-meteo.com/v1/search

https://api.open-meteo.com/v1/forecast
```

### Fonctionnement

```text
Saisie du nom de la ville
          ↓
     Geocoding API
          ↓
  Latitude et longitude
          ↓
      Forecast API
          ↓
  Données météorologiques
          ↓
     Conseil agricole
          ↓
  Affichage dans le DOM
```

Les informations météorologiques exploitées comprennent :

- La température.
- La vitesse du vent.
- Les précipitations.
- Un conseil agricole adapté aux conditions météorologiques.

Les requêtes sont réalisées avec `fetch()` et `async/await`, tandis que `try/catch` permet de gérer les erreurs.

L'interface prend en charge trois états :

| État | Description |
| --- | --- |
| Loading | Chargement des données météorologiques. |
| Success | Affichage des informations récupérées. |
| Error | Affichage d'un message en cas d'échec de la requête. |

Aucune clé API n'est nécessaire pour utiliser les services Open-Meteo dans le cadre de ce projet.

## Gestion de l'état et persistance

Le module `data/state.js` centralise l'état partagé de l'application.

Au démarrage, l'application vérifie si des données sont disponibles dans `localStorage`. Dans le cas contraire, les données initiales sont chargées depuis le fichier JSON.

```text
Chargement de l'application
            ↓
   Vérification de localStorage
            ↓
     Données disponibles ?
        /          \
      Oui          Non
       ↓            ↓
  JSON.parse()   Fetch JSON
       ↓            ↓
       État de l'application
                ↓
         Affichage du DOM
```

### Méthodes utilisées

| Méthode | Utilisation |
| --- | --- |
| `localStorage.setItem()` | Sauvegarder les données. |
| `localStorage.getItem()` | Récupérer les données sauvegardées. |
| `JSON.stringify()` | Convertir les données JavaScript en chaîne JSON. |
| `JSON.parse()` | Restaurer les données JavaScript depuis une chaîne JSON. |

Les modifications de l'inventaire sont conservées après le rechargement de la page.

Les données restent stockées dans le navigateur et ne modifient pas directement le fichier JSON initial.

## Architecture du projet

FloraDesk repose sur une architecture JavaScript modulaire permettant de séparer les responsabilités, de faciliter la maintenance et d'améliorer la lisibilité du code.

### Arborescence

```text
FloraDesk/
├── index.html
├── inventaire.html
│
├── assets/
│   └── images/
│
├── data/
│   ├── plants.json
│   └── state.js
│
├── src/
│   ├── plants.js
│   ├── main.js
│   ├── cards.js
│   ├── form.js
│   ├── validation.js
│   ├── filters.js
│   ├── dashboard.js
│   └── wheater.js
│
├── .gitignore
└── README.md
```

### Rôle des fichiers

| Fichier | Responsabilité |
| --- | --- |
| [index.html](./index.html) | Tableau de bord, indicateurs de stock et widget météo. |
| [inventaire.html](./inventaire.html) | Interface de gestion de l'inventaire. |
| [data/plants.json](./data/plants.json) | Données initiales des plantes. |
| [data/state.js](./data/state.js) | Gestion de l'état partagé et de la persistance locale. |
| [src/plants.js](./src/plants.js) | Chargement asynchrone des données JSON. |
| [src/main.js](./src/main.js) | Initialisation et gestion des opérations principales de l'inventaire. |
| [src/cards.js](./src/cards.js) | Génération dynamique des cartes et gestion des actions associées. |
| [src/form.js](./src/form.js) | Gestion du formulaire et des modes ajout et modification. |
| [src/validation.js](./src/validation.js) | Validation des données et gestion des messages d'erreur. |
| [src/filters.js](./src/filters.js) | Recherche, filtrage, tri et réinitialisation. |
| [src/dashboard.js](./src/dashboard.js) | Calcul des KPIs et affichage des informations du tableau de bord. |
| [src/wheater.js](./src/wheater.js) | Communication avec les services Open-Meteo. |

### Flux des opérations de modification

```text
Interface utilisateur
          ↓
Événement utilisateur
          ↓
Validation si nécessaire
          ↓
Logique métier
          ↓
Mise à jour de l'état
          ↓
Sauvegarde dans localStorage
          ↓
Actualisation du DOM
```

Les modules communiquent entre eux à l'aide des instructions `import` et `export`, permettant une meilleure séparation des responsabilités.

## Technologies utilisées

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)
![Open-Meteo](https://img.shields.io/badge/Open--Meteo-263D36?style=for-the-badge)

| Technologie | Utilisation |
| --- | --- |
| HTML5 | Structure sémantique des pages et des formulaires. |
| Tailwind CSS | Stylisation et responsive design. |
| JavaScript Vanilla ES6+ | Logique métier, événements et manipulation du DOM. |
| JSON | Stockage et échange des données initiales. |
| Fetch API | Chargement des données et requêtes HTTP. |
| localStorage | Persistance locale des données. |
| Regex | Validation des formulaires. |
| Open-Meteo | Récupération des données météorologiques. |
| SweetAlert2 | Boîtes de dialogue et confirmations. |

## Outils de développement

![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Jira](https://img.shields.io/badge/Jira-0052CC?style=for-the-badge&logo=jira&logoColor=white)

| Outil | Utilisation |
| --- | --- |
| Visual Studio Code | Développement et édition du code source. |
| Git | Gestion des versions. |
| GitHub | Hébergement du dépôt et suivi des modifications. |
| Jira | Planification et suivi des tâches. |
| Live Server | Lancement de l'application en local. |
| Chrome DevTools | Débogage et tests de l'interface. |

## Responsive design

L'interface est conçue avec Tailwind CSS afin de s'adapter aux différentes tailles d'écran.

| Appareil | Largeur de référence |
| --- | --- |
| Mobile | 375 px |
| Tablette | 768 px |
| Desktop | 1440 px |

L'objectif est de proposer une interface lisible, intuitive et adaptée aux différents appareils.

## Installation et lancement

### Prérequis

- Un navigateur web moderne.
- Git.
- Visual Studio Code.
- L'extension Live Server ou un serveur HTTP local équivalent.
- Une connexion Internet pour les services externes.

### 1. Cloner le dépôt

```bash
git clone https://github.com/itsemmax/FloraDesk.git
```

### 2. Accéder au dossier du projet

```bash
cd FloraDesk
```

### 3. Ouvrir le projet

```bash
code .
```

### 4. Lancer l'application

1. Ouvrir le fichier `index.html` dans Visual Studio Code.
2. Faire un clic droit sur le fichier.
3. Sélectionner **Open with Live Server**.
4. Accéder à l'application depuis le navigateur.

L'utilisation d'un serveur HTTP local est recommandée, car le projet utilise les modules JavaScript ES6 et la Fetch API pour charger les données JSON.

Aucune configuration de base de données ni installation de framework JavaScript n'est nécessaire.

## Gestion du projet

La planification et le suivi des tâches sont organisés avec Jira, tandis que Git et GitHub permettent de gérer les versions du code source.

### Tableau Jira

![Tableau Jira FloraDesk](./assets/images/jira.png)

### Convention de commits

| Préfixe | Description |
| --- | --- |
| `feat:` | Ajout d'une fonctionnalité. |
| `fix:` | Correction d'un bug. |
| `style:` | Modification de l'apparence ou du formatage. |
| `refactor:` | Amélioration de la structure du code. |
| `docs:` | Modification de la documentation. |
| `chore:` | Configuration et maintenance du projet. |

## Limites actuelles

- Les données sont stockées localement dans le navigateur.
- L'inventaire n'est pas synchronisé entre plusieurs appareils.
- Les services météorologiques nécessitent une connexion Internet.
- La suppression des données locales du navigateur entraîne la perte des modifications enregistrées.

## Perspectives d'amélioration

- Intégration d'un backend et d'une base de données.
- Mise en place d'un système d'authentification.
- Historique des mouvements de stock.
- Gestion des ventes.
- Exportation de l'inventaire au format CSV.
- Planification de l'arrosage.
- Notifications de réapprovisionnement.

## Auteur

**Imane Chaoub**

Apprenante en Développement Web et Web Mobile — YouCode.

[![GitHub](https://img.shields.io/badge/GitHub-itsemmax-181717?style=for-the-badge&logo=github)](https://github.com/itsemmax)

---

Projet réalisé dans le cadre de la formation Développeur Web et Web Mobile — YouCode / Simplon, 2026–2027.