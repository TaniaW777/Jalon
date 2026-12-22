<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-jalon-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/logo-jalon.svg">
    <img alt="Jalon" src="docs/logo-jalon.svg" width="280">
  </picture>
</p>

<p align="center"><strong>Postuler. Suivre. Relancer. Avancer.</strong></p>

<p align="center">
  Une application web full-stack pour centraliser ses candidatures tech (stages,
  alternances et emplois), suivre l'avancement en liste ou en Kanban et repérer
  automatiquement les relances à faire.
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white">
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white">
  <img alt="Tailwind CSS 3" src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="Laravel 13" src="https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel&logoColor=white">
  <img alt="PHP 8.3" src="https://img.shields.io/badge/PHP-8.3-777BB4?logo=php&logoColor=white">
  <img alt="MySQL 8" src="https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white">
  <img alt="Licence MIT" src="https://img.shields.io/badge/licence-MIT-blue">
</p>

<p align="center">
  <a href="https://github.com/TaniaW777/Jalon/actions/workflows/backend-ci.yml"><img alt="Back-end CI" src="https://github.com/TaniaW777/Jalon/actions/workflows/backend-ci.yml/badge.svg"></a>
  <a href="https://github.com/TaniaW777/Jalon/actions/workflows/frontend-ci.yml"><img alt="Front-end CI" src="https://github.com/TaniaW777/Jalon/actions/workflows/frontend-ci.yml/badge.svg"></a>
  <a href="https://github.com/TaniaW777/Jalon/actions/workflows/security-ci.yml"><img alt="Security & Secrets Audit" src="https://github.com/TaniaW777/Jalon/actions/workflows/security-ci.yml/badge.svg"></a>
</p>

<p align="center">
  <a href="#captures-décran"><strong>Captures d'écran</strong></a> ·
  <a href="#démarrage-rapide"><strong>Démarrage rapide</strong></a> ·
  <a href="docs/API.md">Référence API</a> ·
  <a href="#tests-et-ci">Tests et CI</a> ·
  <a href="docs/DEVELOPMENT.md">Guide développeur</a>
</p>

<p align="center">
  <img src="docs/captures/01-connexion.png" alt="Écran de connexion Jalon" width="880">
</p>

<p align="center">
  <img src="docs/captures/02-tableau-de-bord.png" alt="Tableau de bord Jalon" width="880">
</p>

## Sommaire

- [À propos](#à-propos)
- [Fonctionnalités](#fonctionnalités)
- [Choix techniques](#choix-techniques)
- [Architecture](#architecture)
- [Données, confidentialité et sécurité](#données-confidentialité-et-sécurité)
- [Structure du dépôt](#structure-du-dépôt)
- [Démarrage rapide](#démarrage-rapide)
- [Aperçu de l'API](#aperçu-de-lapi)
- [Tests et CI](#tests-et-ci)
- [Captures d'écran](#captures-décran)
- [Limites connues](#limites-connues)
- [Documentation](#documentation)
- [Licence](#licence)

## À propos

**Le problème.** Lors d'une recherche de stage, d'alternance ou d'emploi tech, les candidatures s'éparpillent vite entre onglets, e-mails et tableurs : on oublie quand relancer, on perd ses notes d'entretien et on n'a aucune vue claire de son avancement réel.

**Ce que fait Jalon.** L'application regroupe tout le suivi au même endroit :

1. chaque utilisateur crée son espace privé et ajoute ses candidatures (entreprise, poste, type, lien, date d'envoi, statut, notes) ;
2. les candidatures se consultent en **liste filtrable** (recherche, statut, type) ou en **colonnes Kanban** (glisser-déposer et déplacement clavier) ;
3. les envois sans réponse dépassant le délai choisi (7 jours par défaut, réglable à 5, 7, 10 ou 14 jours) apparaissent automatiquement dans **Relances à faire** et **Notifications** ;
4. le **Carnet de route** enregistre automatiquement les notes en cours de frappe et à la perte de focus ;
5. le **Tableau de bord** et les **Statistiques** calculent les indicateurs directement à partir des candidatures enregistrées, sans aucun chiffre fictif.

L'isolation des données, la validation des champs et l'authentification sont garanties côté API Laravel, pas uniquement dans l'interface React.

## Fonctionnalités

**Comptes et sessions.** Inscription (mot de passe de 8 caractères minimum), connexion avec limitation des tentatives, déconnexion révoquant uniquement le jeton courant, restauration de session au rechargement (`/api/auth/me`) et retour automatique sur la page de connexion avec message clair lorsqu'un jeton expire ou renvoie `401`. Champ mot de passe avec affichage/masquage sur la connexion et la confirmation.

**Tableau de bord et statistiques.** Vue d'ensemble des compteurs par statut, courbe de progression sur les 7 derniers jours, taux d'envois ayant reçu une réponse et bilan du mois calculés en direct sur les candidatures réelles (géré proprement sans `NaN` lorsqu'il y a 0 candidature).

**Candidatures (Liste, Kanban et Carnet de route).** Recherche sur entreprise, poste et notes, filtres par statut (`Envoyée`, `Entretien`, `Acceptée`, `Refusée`) et par type (`Stage`, `Alternance`, `Emploi`), présentation en cartes sur petit écran et tableau sur desktop, colonnes Kanban avec glisser-déposer et boutons clavier Précédent/Suivant. La fiche détaillée (*Carnet de route*) permet de changer le statut en un clic, d'éditer les notes avec sauvegarde automatique (debounce 600 ms + `onBlur` + indicateur *« Enregistré »*) et de supprimer avec confirmation en deux étapes.

**Relances et notifications.** Détection automatique des candidatures au statut `Envoyée` dépassant le délai configuré. Vue Notifications sobre et monochrome regroupée par période, filtrable (`Toutes`, `Non lues`, `Relances`, `Entretiens`), avec état lu/non lu persisté en base MySQL.

**Paramètres et expérience.** Édition du profil (`name`, `email`), choix du délai de relance automatique (`5`, `7`, `10` ou `14` jours), activation/désactivation des alertes de relance et d'entretien, densité d'affichage (`Confortable` / `Compacte`), halo des cartes, navigation mobile dépliable, squelettes de chargement, timeout réseau (15 s), détection hors-ligne et accessibilité clavier (lien d'évitement, piège de focus dans les modales centrées, contrastes WCAG AA).

## Choix techniques

| Couche | Technologie | Rôle dans Jalon | Pourquoi ce choix |
|--------|-------------|-----------------|-------------------|
| Front-end | **React 19 + Vite 8** | Interface SPA | Composants modulaires, hooks dédiés (`useAuth`, `useApplications`, `useNotifications`) et build rapide |
| Front-end | **Tailwind CSS 3 + Lucide React** | Style et icônes | Direction visuelle cohérente, responsive mobile-first et icônes filaires sobres |
| Front-end | **Client `fetch` (`src/services/api.js`)** | Appels HTTP JSON | Point d'entrée unique gérant le jeton Bearer, le timeout `AbortController`, le hors-ligne et les messages d'erreur en français |
| Back-end | **Laravel 13 (PHP 8.3)** | API REST `/api` | Structure MVC claire avec Form Requests, API Resources et Policies natifs |
| Back-end | **Laravel Sanctum** | Authentification par jeton | Jetons Bearer adaptés à une SPA découplée, préfixés (`jalon_`), avec expiration 7 jours et révocation par appareil |
| Base | **MySQL 8** | Persistance | Modèle relationnel simple (`users`, `applications`, `user_preferences`, `read_notifications`) avec clés étrangères et index |
| Qualité & CI | **PHPUnit, Pint, Vitest, Oxlint, Playwright, GitHub Actions** | Tests, lint, captures et CI | Vérification automatisée du back-end, du front-end, des parcours E2E et de l'absence de secrets à chaque push |

Quelques décisions comparées à leurs alternatives :

* **Un seul `PATCH /api/applications/{id}` plutôt qu'une route dédiée `/status`.** La même route valide et persiste aussi bien une modification complète, un déplacement Kanban qu'une sauvegarde automatique des notes. *Compromis :* les règles utilisent `sometimes` dans `UpdateApplicationRequest`.
* **Autorisation `ApplicationPolicy` exécutée dès le `FormRequest` sur `PATCH`.** Un utilisateur tiers reçoit systématiquement `403 FORBIDDEN` avant même l'exécution de la validation, ce qui évite toute fuite d'information sur une candidature qui ne lui appartient pas.
* **Base de tests séparée (`jalon_testing`) pour PHPUnit, la CI et Playwright.** Les tests et la régénération des captures (`CaptureSeeder`) n'effacent jamais les données locales de la base `jalon`.
* **Indicateurs calculés à partir des candidatures existantes plutôt que des tables d'objectifs séparées.** Aucun chiffre fictif ni synchronisation manuelle : chaque compteur et courbe reflète fidèlement la base.

## Architecture

```mermaid
flowchart LR
  WEB["Front-end SPA<br/>React 19 + Vite 8"]
  subgraph API["API Jalon : Laravel 13 + Sanctum"]
    AUTH["auth<br/>register · login · me · logout"]
    APPS["applications<br/>CRUD + ApplicationPolicy"]
    PREFS["settings & notifications/read"]
  end
  DB[("MySQL 8<br/>jalon / jalon_testing")]

  WEB -- "HTTP JSON /api<br/>Bearer token + CORS" --> API
  API -- "Eloquent ORM" --> DB
```

Chaque requête suit un trajet unique côté back-end : `routes/api.php` → middleware (`auth:sanctum`, `throttle:*`, CORS) → `FormRequest` (validation française et autorisation `ApplicationPolicy`) → contrôleur → modèle Eloquent → `JsonResource` → `SecurityHeadersMiddleware`.

## Données, confidentialité et sécurité

**Ce que le serveur stocke.** Les comptes (`users` avec mot de passe haché, jamais renvoyé), les jetons Sanctum hachés dans `personal_access_tokens` (supprimés à la déconnexion et purgés quotidiennement après expiration), les candidatures (`applications`), les préférences (`user_preferences`) et les clés de notifications lues (`read_notifications`).

**Ce qui reste dans le navigateur.** Uniquement le jeton Bearer sous `jalon_auth_token` dans `localStorage`, supprimé à la déconnexion ou dès qu'une requête renvoie `401`.

**Mécanismes de sécurité en place.** Mots de passe de 8 caractères minimum (`Password::min(8)` côté Laravel et validation miroir côté React) ; jetons Sanctum préfixés `jalon_` expirant après 7 jours (`SANCTUM_EXPIRATION=10080`) ; limitation de débit (`login` 5/min par email+IP, `register` 5/min par IP, `api` 60/min par utilisateur) ; isolation stricte par `ApplicationPolicy` (`403`) ; validation des URLs (`http`/`https` uniquement) et échappement des jokers SQL `%`/`_` dans la recherche ; en-têtes HTTP défensifs (`SecurityHeadersMiddleware` : `nosniff`, `DENY`, `no-referrer`, `Permissions-Policy`, `Cache-Control: no-store, private`) ; CORS explicite ; contrôle CI bloquant tout fichier `.env` suivi dans Git.

**Ce que Jalon ne garantit pas.** Le projet n'a pas fait l'objet d'un audit de sécurité externe. Le jeton est conservé dans `localStorage` plutôt qu'en cookie `HttpOnly` (choix d'architecture API stateless par jeton Bearer). Il n'existe pas encore de parcours de réinitialisation de mot de passe par e-mail ni de déploiement production hébergé.

## Structure du dépôt

```text
.
├── backend/                        API REST Laravel 13 (PHP 8.3, Sanctum, MySQL)
│   ├── app/
│   │   ├── Http/Controllers/Api/   AuthController, ApplicationController, SettingsController, ReadNotificationController
│   │   ├── Http/Middleware/        SecurityHeadersMiddleware
│   │   ├── Http/Requests/          Validation en français (Auth, Application, Settings, Notification)
│   │   ├── Http/Resources/         UserResource, ApplicationResource
│   │   ├── Models/                 User, Application, UserPreference, ReadNotification
│   │   └── Policies/               ApplicationPolicy
│   ├── config/                     cors.php, sanctum.php, ...
│   ├── database/                   migrations, factories, DatabaseSeeder, CaptureSeeder
│   ├── routes/                     api.php, web.php, console.php
│   └── tests/                      Tests PHPUnit (Feature et Unit)
├── frontend/                       Interface React 19 + Vite 8 + Tailwind CSS
│   ├── src/
│   │   ├── components/             Modales centrées, cartes, filtres, Kanban, squelettes, onglets
│   │   ├── hooks/                  useAuth, useApplications, useApplicationForm, useNotifications, useToast
│   │   ├── pages/                  Auth, Dashboard, Liste, Kanban, Relances, Stats, Notifications, Paramètres
│   │   ├── services/               api.js (+ tests)
│   │   ├── utils/                  dates.js, stats.js, notifications.js (+ tests)
│   │   └── test/                   setup Vitest, tests accessibilité et expiration 401
│   └── e2e/                        Tests Playwright (jalon.spec.js) et script de captures
├── docs/
│   ├── API.md                      Référence complète des endpoints et erreurs JSON
│   ├── DEVELOPMENT.md              Commandes de vérification et génération des captures
│   └── captures/                   7 captures Playwright (desktop et mobile)
└── .github/
    ├── workflows/                  backend-ci.yml, frontend-ci.yml, security-ci.yml
    ├── dependabot.yml              Suivi hebdomadaire Composer, npm et GitHub Actions
    └── pull_request_template.md    Checklist qualité et sécurité
```

## Démarrage rapide

**Prérequis :** PHP 8.3+, Composer, MySQL 8+ (avec deux bases créées : `jalon` et `jalon_testing`), Node.js 22+ et npm. Installation locale, sans Docker.

### 1. Back-end (`backend/`)

```bash
git clone https://github.com/TaniaW777/Jalon.git
cd Jalon/backend
composer install
cp .env.example .env
php artisan key:generate
```

Renseignez vos identifiants MySQL locaux dans `backend/.env` (`DB_DATABASE=jalon`, `DB_USERNAME`, `DB_PASSWORD`), puis :

```bash
php artisan migrate --seed
php artisan serve --port=8000     # http://localhost:8000/ -> {"app":"Jalon","status":"ok"}
```

Compte de démonstration créé par `DatabaseSeeder` : `tania@jalon.fr` / `password123`.

### 2. Front-end (`frontend/`)

```bash
cd ../frontend
npm install
cp .env.example .env              # VITE_API_URL=http://localhost:8000/api
npm run dev                       # http://localhost:5173
```

**Dépannage.** *« Impossible de contacter le serveur » :* vérifiez que `php artisan serve --port=8000` tourne et que `VITE_API_URL` dans `frontend/.env` correspond au port utilisé. *Erreur CORS :* si Vite tourne sur un autre port que `5173`, alignez `FRONTEND_URL` dans `backend/.env`. *Échec des tests Laravel :* assurez-vous que la base `jalon_testing` existe et est accessible par l'utilisateur MySQL défini dans `backend/.env`.

## Aperçu de l'API

Toutes les routes métier sont sous `/api`, renvoient du JSON et formatent les erreurs de manière uniforme (`{ "code", "message", "errors?" }`).

| Domaine | Routes principales |
|---------|--------------------|
| Service | `GET /`, `GET /up` |
| Authentification | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout` |
| Candidatures | `GET /api/applications` (`?statut&type&search`), `POST /api/applications`, `GET /api/applications/{id}`, `PATCH /api/applications/{id}`, `DELETE /api/applications/{id}` |
| Paramètres | `PATCH /api/settings` |
| Notifications lues | `GET /api/notifications/read`, `POST /api/notifications/read`, `DELETE /api/notifications/read` |

Détail complet des payloads, validations, en-têtes de sécurité et codes d'erreur : **[docs/API.md](docs/API.md)**.

## Tests et CI

| Suite | Commande | Ce qui est vérifié |
|-------|----------|--------------------|
| Formatage back-end | `cd backend && composer lint` | Respect strict des règles Laravel Pint (`pint.json`) |
| Tests back-end | `cd backend && composer test` | Suite PHPUnit (Feature et Unit) sur MySQL `jalon_testing` : auth, rate limiting, expiration Sanctum 7 j, en-têtes sécurité, CORS, CRUD, filtres/jokers SQL, Policy, préférences, notifications lues, seeder |
| Lint front-end | `cd frontend && npm run lint` | Analyse statique Oxlint (0 avertissement, 0 erreur) |
| Tests front-end | `cd frontend && npm run test` | Suite Vitest + Testing Library : dates, statistiques (cas 0 candidature), notifications, client `api.js` (timeout/hors-ligne/erreurs), `AuthPage`, modales, filtres, accessibilité clavier/ARIA et retour connexion sur `401` |
| Build front-end | `cd frontend && npm run build` | Compilation de production Vite |
| E2E Playwright | `cd frontend && npm run test:e2e` | Parcours Chromium contre serveur isolé `jalon_testing` : connexion, CRUD + autosave des notes + persistance au rechargement, et redirection `401` |

**CI GitHub Actions.** Trois workflows s'exécutent sur chaque push et pull request sur `main` : [Back-end CI](.github/workflows/backend-ci.yml) (PHP 8.3 + MySQL 8 `jalon_testing` + Pint + PHPUnit), [Front-end CI](.github/workflows/frontend-ci.yml) (Node 22 + Oxlint + Vitest + build) et [Security & Secrets Audit](.github/workflows/security-ci.yml) (absence de `.env` versionné + `composer audit` + `npm audit`). La CI n'exécute pas les tests E2E Playwright.

## Captures d'écran

<p align="center">
  <img src="docs/captures/03-liste-candidatures.png" alt="Liste des candidatures Jalon" width="420">
  <img src="docs/captures/04-kanban.png" alt="Colonnes Kanban Jalon" width="420">
</p>
<p align="center">
  <img src="docs/captures/05-fiche-candidature.png" alt="Carnet de route d'une candidature" width="420">
  <img src="docs/captures/06-parametres.png" alt="Paramètres Jalon" width="420">
</p>
<p align="center">
  <img src="docs/captures/07-mobile.png" alt="Vue mobile Jalon (390x844)" width="240">
</p>
<p align="center"><em>Captures générées automatiquement avec Playwright sous Chromium à partir du jeu de données fictives <code>CaptureSeeder</code> sur <code>jalon_testing</code> : liste des candidatures, colonnes Kanban, Carnet de route, paramètres et vue mobile.</em></p>

## Limites connues

* Pas de réinitialisation de mot de passe par e-mail (aucun serveur SMTP requis en local).
* Pas de pièce jointe stockée (CV ou lettre de motivation) : seul le lien de l'offre est enregistré.
* Le jeton Sanctum est stocké dans `localStorage` (effacé à la déconnexion ou sur `401`).
* Pas d'instance de démonstration hébergée en ligne pour le moment.
* Pas d'audit de sécurité réalisé par un tiers.

## Documentation

| Document | Contenu |
|----------|---------|
| [docs/API.md](docs/API.md) | Endpoints, payloads JSON, codes d'erreur, rate limiting et sécurité |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | Vérifications locales et procédure isolée pour Playwright / captures |
| [backend/README.md](backend/README.md) | Architecture Laravel, sécurité Sanctum, seeders et scripts Composer |
| [frontend/README.md](frontend/README.md) | Structure React, accessibilité, responsive, Vitest et Playwright |

## Licence

Code distribué sous [licence MIT](LICENSE).
