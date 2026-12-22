# Jalon — Front-end React

Interface web de **Jalon**, application de suivi de candidatures tech (stages, alternances et emplois), construite avec **React 19**, **Vite 8**, **Tailwind CSS** et **Lucide React**, reliée à l'API REST **Laravel Sanctum** (`../backend`).

## Fonctionnalités et qualité d'interface

- **Authentification Sanctum** : connexion et inscription (mot de passe ≥ 8 caractères), conservation du jeton, restauration via `/api/auth/me`, et retour automatique sur l'écran de connexion avec message clair si un jeton expire ou renvoie `401`.
- **Tableau de bord réel** : vue d'ensemble, courbe de progression sur 7 jours, taux d'envois ayant reçu une réponse et bilan du mois calculés uniquement à partir des candidatures (sans chiffre fictif, géré sans `NaN` à 0 candidature).
- **Liste et Kanban** : recherche, filtres par statut et par type (`Stage`, `Alternance`, `Emploi`), vue cartes sur mobile (`< sm`), tableau sur desktop, Kanban glisser-déposer + boutons clavier Précédent/Suivant.
- **Carnet de route** : changement de statut via `PATCH`, sauvegarde automatique des notes (debounce 600 ms + `onBlur` + flush avant changement de fiche) avec indicateur *« Enregistrement… »* / *« Enregistré »*, confirmation en deux étapes avant suppression.
- **Accessibilité** : lien d'évitement (*« Aller au contenu principal »*), landmarks ARIA, `aria-current="page"`, piège de focus + restauration du focus + verrouillage du scroll dans `CenteredModal`, activation clavier (`Entrée`/`Espace`) sur les cartes, lignes et notifications, contrastes WCAG AA.
- **Résilience réseau** : timeout 15 s via `AbortController`, détection hors-ligne (`navigator.onLine`), squelettes de chargement (`LoadingSkeleton`) et bannière d'erreur avec bouton *« Réessayer »*.

## Structure du projet

```text
frontend/
├── .env.example            # Exemple de configuration (VITE_API_URL)
├── index.html
├── playwright.config.js    # Configuration Playwright (Chromium uniquement)
├── e2e/
│   ├── capture-screenshots.mjs  # Script de génération des 7 captures dans docs/captures/
│   └── jalon.spec.js            # Tests E2E Playwright (CRUD, autosave, expiration 401)
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx             # Orchestrateur principal
    ├── main.jsx
    ├── assets/             # Illustration auth-hero.png
    ├── components/         # Composants réutilisables (modales, cartes, onglets, squelettes)
    ├── data/constants.js   # Statuts, types de poste et préférences par défaut
    ├── hooks/              # useAuth, useApplications, useApplicationForm, useNotifications, useToast
    ├── pages/              # Auth, Dashboard, Liste, Kanban, Relances, Stats, Notifications, Paramètres
    ├── services/api.js     # Client HTTP JSON (Bearer, timeout, offline, gestion des erreurs)
    ├── styles/index.css    # Styles Tailwind et effets visuels
    ├── test/               # Setup Vitest et tests transverses (accessibilité, expiration 401)
    └── utils/              # dates.js, notifications.js, stats.js (+ tests unitaires)
```

## Démarrage local

Prérequis : **Node.js 22+**, **npm** et le back-end Laravel lancé sur `http://localhost:8000`.

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Vérifications et tests

```bash
# Analyse statique (Oxlint)
npm run lint

# Suite Vitest + Testing Library (9 fichiers, 23 tests)
npm run test

# Build de production Vite
npm run build

# Tests E2E Playwright (Chromium) contre serveur local isolé
PLAYWRIGHT_BASE_URL=http://127.0.0.1:5174 npm run test:e2e

# Régénération des 7 captures (docs/captures/)
PLAYWRIGHT_BASE_URL=http://127.0.0.1:5174 npm run screenshots
```
