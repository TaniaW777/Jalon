# Jalon — Back-end API Laravel

API REST JSON de **Jalon**, développée avec **Laravel**, **Laravel Sanctum** et **MySQL**.

## Architecture

- **Modèles Eloquent** (`app/Models/`) :
  - `User` : utilisateur authentifié (`HasApiTokens`), relations `applications()`, `preference()`, `readNotificationEntries()`.
  - `Application` : candidature (`entreprise`, `poste`, `type`, `lien`, `date_envoi`, `statut`, `notes`, `user_id`).
  - `UserPreference` : préférences utilisateur (`follow_up_days`, `alert_follow_up`, `alert_interview`, `density`, `card_glow`).
  - `ReadNotification` : clés de notifications marquées comme lues par utilisateur (`user_id`, `notification_key`, `read_at`).
- **Validation** (`app/Http/Requests/`) : Form Requests dédiés avec messages d'erreur en français (dont mot de passe de 8 caractères minimum à l'inscription).
- **Sérialisation** (`app/Http/Resources/`) : `UserResource` et `ApplicationResource` pour des réponses JSON homogènes.
- **Autorisation** (`app/Policies/ApplicationPolicy.php`) : interdit toute lecture, modification ou suppression d'une candidature appartenant à un autre utilisateur (`403 Forbidden`).
- **Sécurité** : authentification par jeton Bearer (`auth:sanctum`), limitation des tentatives de connexion (`throttle:login` — 5 essais / minute), CORS configuré via `config/cors.php` et `FRONTEND_URL`.

## Endpoints API (`/api`)

### Authentification

| Méthode | Route | Protection | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Inscription (mot de passe ≥ 8 caractères), retourne `user` + `token` (`201`) |
| `POST` | `/api/auth/login` | `throttle:login` | Connexion, retourne `user` + `token` (`200`) ou `401` |
| `GET` | `/api/auth/me` | `auth:sanctum` | Retourne l'utilisateur connecté, ses `prefs` et `read_notification_ids` (`200`) |
| `POST` | `/api/auth/logout` | `auth:sanctum` | Révoque le jeton courant (`204`) |

### Candidatures

| Méthode | Route | Protection | Description |
| --- | --- | --- | --- |
| `GET` | `/api/applications` | `auth:sanctum` | Liste les candidatures de l'utilisateur (filtres optionnels : `statut`, `type`, `search`) |
| `POST` | `/api/applications` | `auth:sanctum` | Crée une candidature (`201`) |
| `GET` | `/api/applications/{application}` | `auth:sanctum` + Policy | Affiche une candidature (`200` ou `403`) |
| `PATCH` | `/api/applications/{application}` | `auth:sanctum` + Policy | Met à jour partiellement ou totalement une candidature (statut, notes, champs…) (`200` ou `403`) |
| `DELETE` | `/api/applications/{application}` | `auth:sanctum` + Policy | Supprime une candidature (`204` ou `403`) |

### Préférences et notifications lues

| Méthode | Route | Protection | Description |
| --- | --- | --- | --- |
| `PATCH` | `/api/settings` | `auth:sanctum` | Met à jour le profil (`name`, `email`) et les préférences (`prefs`) |
| `GET` | `/api/notifications/read` | `auth:sanctum` | Liste les clés de notifications marquées comme lues |
| `POST` | `/api/notifications/read` | `auth:sanctum` | Marque une ou plusieurs notifications comme lues (`notification_keys`) |
| `DELETE` | `/api/notifications/read` | `auth:sanctum` | Réinitialise toutes les notifications lues de l'utilisateur (`204`) |

## Installation locale

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Configurer MySQL dans `backend/.env` (fichier ignoré par Git) :

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=jalon
DB_USERNAME=jalon
DB_PASSWORD=<votre_mot_de_passe>
FRONTEND_URL=http://localhost:5173
```

Exécuter les migrations, les seeders et lancer le serveur :

```bash
php artisan migrate --seed
php artisan serve --port=8000
```

## Tests Feature

`phpunit.xml` cible automatiquement la base MySQL `jalon_testing` en utilisant les identifiants locaux définis dans `.env` (aucun secret dans Git).

```bash
php artisan test
```
