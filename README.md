# Jalon — Suivi de candidatures tech

[![Back-end CI](https://github.com/TaniaW777/Jalon/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/TaniaW777/Jalon/actions/workflows/backend-ci.yml)
[![Front-end CI](https://github.com/TaniaW777/Jalon/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/TaniaW777/Jalon/actions/workflows/frontend-ci.yml)
[![Security & Secrets Audit](https://github.com/TaniaW777/Jalon/actions/workflows/security-ci.yml/badge.svg)](https://github.com/TaniaW777/Jalon/actions/workflows/security-ci.yml)

**Jalon** est une application web full-stack de suivi de candidatures tech (**stages**, **alternances** et **emplois**) composée de :

- `frontend/` : interface **React 19 + Vite 8 + Tailwind CSS**
- `backend/` : API REST JSON **Laravel 13 + Sanctum + MySQL 8**

---

## Aperçu de l'interface

*(Captures générées automatiquement avec Playwright sous Chromium à partir de données fictives dédiées sur `jalon_testing`.)*

### Connexion
![Écran de connexion Jalon](docs/captures/01-connexion.png)

### Tableau de bord (indicateurs calculés en temps réel)
![Tableau de bord Jalon](docs/captures/02-tableau-de-bord.png)

### Liste des candidatures (recherche, filtres statut et type)
![Liste des candidatures Jalon](docs/captures/03-liste-candidatures.png)

### Colonnes Kanban (glisser-déposer et déplacement clavier)
![Vue Kanban Jalon](docs/captures/04-kanban.png)

### Fiche candidature (Carnet de route et sauvegarde auto des notes)
![Carnet de route Jalon](docs/captures/05-fiche-candidature.png)

### Paramètres (profil, délai de relance, apparence et compte)
![Paramètres Jalon](docs/captures/06-parametres.png)

### Vue mobile responsive (390×844)
<p align="center">
  <img src="docs/captures/07-mobile.png" alt="Vue mobile Jalon" width="320" />
</p>

---

## Fonctionnalités implémentées

- **Authentification par jeton (Laravel Sanctum)** : inscription (mot de passe ≥ 8 caractères), connexion limitée à 5 essais/min, restauration de session (`/api/auth/me`), expiration des jetons après 7 jours et retour automatique vers la connexion avec message clair en cas de `401`.
- **Tableau de bord sans chiffres fictifs** : vue d'ensemble, courbe sur 7 jours, taux d'envois ayant reçu une réponse et bilan du mois calculés directement depuis les candidatures (zéro `NaN` lorsqu'il n'y a aucune candidature).
- **Gestion des candidatures** : ajout, modification, changement de statut via `PATCH`, recherche sécurisée (jokers SQL échappés), filtres par statut (`Envoyée`, `Entretien`, `Acceptée`, `Refusée`) et par type (`Stage`, `Alternance`, `Emploi`), vue Liste (cartes sur mobile / tableau sur desktop) et vue Kanban.
- **Carnet de route** : sauvegarde automatique des notes (debounce 600 ms + `onBlur` + flush avant changement de fiche) avec indicateur d'état, et confirmation en deux étapes avant suppression.
- **Relances, notifications et préférences persistées** : détection automatique des relances selon le délai configuré (5, 7, 10 ou 14 jours), notifications lues synchronisées en base, densité d'affichage et halo des cartes configurables.
- **Accessibilité et résilience** : lien d'évitement, piège de focus dans les modales centrées, activation clavier complète, contrastes WCAG AA, squelettes de chargement, timeout réseau (15 s) et détection hors-ligne.

---

## Installation locale (sans Docker)

### Prérequis

- PHP 8.3+ et Composer
- MySQL 8+ avec deux bases créées : `jalon` (développement) et `jalon_testing` (tests et captures)
- Node.js 22+ et npm

### 1. Back-end (`backend/`)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Renseignez vos identifiants MySQL locaux dans `backend/.env` (`DB_DATABASE=jalon`, `DB_USERNAME`, `DB_PASSWORD`), puis :

```bash
php artisan migrate --seed
php artisan serve --port=8000
```

Compte de démonstration créé par `DatabaseSeeder` : `tania@jalon.fr` / `password123`.

### 2. Front-end (`frontend/`)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

L'application est accessible sur `http://localhost:5173` et appelle l'API sur `http://localhost:8000/api`.

---

## API REST

L'API expose des endpoints JSON versionnés par ressource sous `/api` :

- **Auth** : `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- **Candidatures** : `GET /api/applications`, `POST /api/applications`, `GET /api/applications/{id}`, `PATCH /api/applications/{id}`, `DELETE /api/applications/{id}`
- **Préférences & notifications** : `PATCH /api/settings`, `GET|POST|DELETE /api/notifications/read`
- **Service** : `GET /`, `GET /up`

La documentation complète des payloads, codes d'erreur JSON (`code`, `message`, `errors`), en-têtes de sécurité et quotas de rate limiting est disponible dans [docs/API.md](docs/API.md).

---

## Tests et intégration continue

| Couche | Outils | Couverture actuelle | Commande |
| --- | --- | --- | --- |
| **Back-end** | PHPUnit + Laravel Pint (MySQL `jalon_testing`) | **43 tests (217 assertions)** : auth, CRUD, validation, Policy, préférences, notifications, sécurité, seeder | `cd backend && composer check` |
| **Front-end** | Vitest + Testing Library + Oxlint | **23 tests (9 fichiers)** : utilitaires, `api.js`, `AuthPage`, modales, filtres, accessibilité, expiration `401` | `cd frontend && npm run lint && npm run test && npm run build` |
| **E2E & Captures** | Playwright (Chromium) | **2 tests E2E** (CRUD + autosave + reload + `401`) et génération des 7 captures | `cd frontend && npm run test:e2e` |
| **CI GitHub Actions** | 3 workflows + Dependabot | `Back-end CI`, `Front-end CI`, `Security & Secrets Audit` exécutés sur chaque push/PR | `.github/workflows/` |

---

## Choix techniques

- **Sanctum par jetons Bearer + expiration 7 jours** : simple, adapté à une SPA découplée (`localhost:5173` ↔ `localhost:8000`), avec préfixe `jalon_` pour le scan de secrets et purge planifiée.
- **Isolation stricte par `ApplicationPolicy`** : chaque lecture/modification/suppression vérifie `$application->user_id === $user->id` avant même la validation des champs sur `PATCH`, empêchant toute fuite d'information entre comptes.
- **Un seul `PATCH /api/applications/{id}`** : remplace toute route ad hoc `/status` et sert à la fois pour l'édition complète, le changement de statut et la sauvegarde automatique des notes.
- **Base de tests séparée (`jalon_testing`)** : PHPUnit, GitHub Actions et les captures Playwright utilisent exclusivement `jalon_testing` (via `CaptureSeeder` pour les captures) afin de ne jamais altérer la base de développement `jalon`.
- **Sécurité par défaut** : aucun fichier `.env` suivi dans Git (contrôlé en CI), CORS explicite, `SecurityHeadersMiddleware`, rate limiting différencié (`login`, `register`, `api`) et validation française centralisée en Form Requests.

---

## Documentation complémentaire

- [Référence complète de l'API (`docs/API.md`)](docs/API.md)
- [Guide de développement et vérifications (`docs/DEVELOPMENT.md`)](docs/DEVELOPMENT.md)
- [Documentation back-end (`backend/README.md`)](backend/README.md)
- [Documentation front-end (`frontend/README.md`)](frontend/README.md)
