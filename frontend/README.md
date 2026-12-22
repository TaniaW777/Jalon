# Jalon — Front-end React

Interface web de **Jalon**, application de suivi de candidatures tech (stages, alternances et emplois), construite avec **React**, **Vite**, **Tailwind CSS** et **Lucide React**, connectée à l'API REST **Laravel Sanctum** (`../backend`).

## Fonctionnalités

- **Authentification** : écrans de connexion et d'inscription reliés à Laravel Sanctum (mot de passe de 8 caractères minimum, conservation du jeton et restauration de session via `/api/auth/me`).
- **Tableau de bord** : vue d'ensemble, courbe de progression sur 7 jours, taux d'envois ayant reçu une réponse et bilan du mois calculés dynamiquement à partir des candidatures réelles.
- **Candidatures (Liste)** : recherche par entreprise, poste ou notes, filtres par statut et par type de poste (`Stage`, `Alternance`, `Emploi`).
- **Colonnes (Kanban)** : gestion visuelle par statut (`Envoyée`, `Entretien`, `Acceptée`, `Refusée`) avec glisser-déposer synchronisé via `PATCH /api/applications/{id}`.
- **Relances à faire** : détection automatique des candidatures au statut `Envoyée` dépassant le délai configuré (7 jours par défaut).
- **Statistiques** : indicateurs clés et répartition par statut.
- **Notifications** : flux sobre monochrome dérivé des candidatures (relances, entretiens, offres acceptées) avec suivi lu / non lu persisté en base.
- **Paramètres** : édition du profil, délai de relance automatique, alertes, densité d'affichage et effet de halo persistés via `PATCH /api/settings`.
- **Modales centrées & Carnet de route** : ajout, modification, suppression et sauvegarde automatique des notes (debounce + `onBlur`) avec indicateur d'état.

## Structure du projet

```text
frontend/
├── .env.example            # Exemple de configuration (VITE_API_URL)
├── index.html
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx             # Orchestrateur principal relié aux hooks et pages
    ├── main.jsx            # Point d'entrée React
    ├── assets/             # Ressources statiques (illustration auth-hero.png)
    ├── components/         # Composants d'interface et onglets réutilisables
    ├── data/
    │   └── constants.js    # Statuts, types de poste et préférences par défaut
    ├── hooks/
    │   ├── useApplicationForm.js
    │   ├── useApplications.js
    │   ├── useAuth.js
    │   ├── useNotifications.js
    │   └── useToast.js
    ├── pages/              # Vues principales (Auth, Dashboard, Liste, Kanban, Relances, Stats, Notifications, Paramètres)
    ├── services/
    │   └── api.js          # Client HTTP JSON avec gestion du jeton Bearer et des erreurs
    ├── styles/
    │   └── index.css       # Styles Tailwind et effets visuels (.glow-card)
    └── utils/
        ├── dates.js        # Calculs et formatage des dates
        ├── notifications.js # Dérivation et regroupement chronologique des notifications
        └── stats.js        # Calculs du tableau de bord et des statistiques
```

## Démarrage local

Prérequis : **Node.js**, **npm** et le back-end Laravel lancé sur `http://localhost:8000`.

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

L'application est accessible sur `http://localhost:5173`.

## Vérifications

```bash
# Analyse statique (Oxlint)
npm run lint

# Build de production
npm run build

# Aperçu du build de production
npm run preview
```
