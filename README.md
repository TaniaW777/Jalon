# Jalon — Suivi de candidatures tech

**Jalon** est une application web full-stack de suivi de candidatures (stages, alternances et emplois) composée de :

- `frontend/` : interface **React + Vite + Tailwind CSS**
- `backend/` : API REST JSON **Laravel + Sanctum + MySQL**

## Fonctionnalités

- **Authentification par jeton (Sanctum)** : inscription (mot de passe de 8 caractères minimum), connexion avec limitation des tentatives, persistance de session et déconnexion.
- **Suivi complet des candidatures** : tableau de bord calculé à partir des données réelles, liste filtrable (recherche, statut, type), vue Kanban glisser-déposer, relances à faire et statistiques.
- **Carnet de route** : changement de statut en un clic, sauvegarde automatique des notes (debounce + perte de focus) avec indicateur d'état, modification et suppression.
- **Isolation stricte des données** : chaque utilisateur accède uniquement à ses propres candidatures, préférences et notifications lues (`ApplicationPolicy`).
- **Préférences et notifications persistées** : profil, délai de relance automatique (5, 7, 10 ou 14 jours), alertes, densité d'affichage, effet de halo et suivi des notifications lues.

## Démarrage rapide (local, sans Docker)

### Prérequis

- PHP 8.3+, Composer
- MySQL 8+ (avec deux bases : `jalon` et `jalon_testing`)
- Node.js 20+ et npm

### 1. Lancer le back-end (`backend/`)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Renseignez ensuite vos identifiants MySQL locaux dans `backend/.env` (`DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`), puis :

```bash
php artisan migrate --seed
php artisan serve --port=8000
```

Compte de démonstration créé par le seeder :
- Email : `tania@jalon.fr`
- Mot de passe : `password123`

### 2. Lancer le front-end (`frontend/`)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

L'application est accessible sur `http://localhost:5173` et communique avec `http://localhost:8000/api`.

## Vérifications et tests

```bash
# Back-end (tests Feature sur jalon_testing)
cd backend && php artisan test

# Front-end (lint et build de production)
cd frontend && npm run lint && npm run build
```

## Documentation détaillée

- [Documentation du back-end (`backend/README.md`)](./backend/README.md)
- [Documentation du front-end (`frontend/README.md`)](./frontend/README.md)
