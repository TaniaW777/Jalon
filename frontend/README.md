# Jalon — Front-end React

Interface web de **Jalon**, application de suivi de candidatures tech (stages, alternances et emplois), construite avec **React**, **Vite**, **Tailwind CSS** et **Lucide React**.

> **Statut actuel :** le front-end fonctionne de manière autonome à partir de **données de démonstration** (`src/data/mockData.js`). **L'API Laravel (Sanctum + MySQL) est en cours de développement** et remplacera prochainement les données simulées.

## Fonctionnalités

- **Authentification** : écrans de connexion et d'inscription avec validation des champs en français.
- **Tableau de bord** : vue d'ensemble, courbe de progression sur 7 jours, taux d'envois ayant reçu une réponse et bilan du mois calculés dynamiquement à partir des candidatures (sans données fictives).
- **Candidatures (Liste)** : recherche par entreprise, poste ou notes, filtres par statut et par type de poste (`Stage`, `Alternance`, `Emploi`).
- **Colonnes (Kanban)** : gestion visuelle par statut (`Envoyée`, `Entretien`, `Acceptée`, `Refusée`) avec glisser-déposer.
- **Relances à faire** : détection automatique des candidatures au statut `Envoyée` dépassant le délai configuré (7 jours par défaut).
- **Statistiques** : indicateurs clés et répartition par statut.
- **Notifications** : flux sobre monochrome dérivé des candidatures (relances, entretiens, offres acceptées) avec suivi lu / non lu.
- **Paramètres** : édition du profil, délai de relance automatique, alertes, densité d'affichage et effet de halo.
- **Modales centrées** : ajout, modification et fiche détaillée (*Carnet de route*) avec fermeture à la croix, au clic extérieur ou via `Échap`.

## Structure du projet

```text
frontend/
├── index.html
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx             # Orchestrateur principal relié aux hooks et pages
    ├── main.jsx            # Point d'entrée React
    ├── assets/             # Ressources statiques (illustration auth-hero.png)
    ├── components/         # Composants d'interface et onglets réutilisables
    ├── data/
    │   ├── constants.js    # Statuts, types de poste et préférences par défaut
    │   └── mockData.js     # Données de démonstration locales
    ├── hooks/
    │   ├── useApplicationForm.js
    │   ├── useApplications.js
    │   ├── useAuth.js
    │   ├── useNotifications.js
    │   └── useToast.js
    ├── pages/              # Vues principales (Auth, Dashboard, Liste, Kanban, Relances, Stats, Notifications, Paramètres)
    ├── styles/
    │   └── index.css       # Styles Tailwind et effets visuels (.glow-card)
    └── utils/
        ├── dates.js        # Calculs et formatage des dates
        ├── notifications.js # Dérivation et regroupement chronologique des notifications
        └── stats.js        # Calculs du tableau de bord et des statistiques
```

## Démarrage local

Prérequis : **Node.js** et **npm**.

```bash
cd frontend
npm install
npm run dev
```

L'application est ensuite accessible sur `http://localhost:5173`.

## Vérifications

```bash
# Analyse statique (Oxlint)
npm run lint

# Build de production
npm run build

# Aperçu du build de production
npm run preview
```
