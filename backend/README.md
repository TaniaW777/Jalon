# Jalon — Back-end API Laravel

API REST JSON de **Jalon**, développée avec **Laravel 13**, **Laravel Sanctum** et **MySQL 8**.

## Architecture

- **Modèles Eloquent** (`app/Models/`) :
  - `User` : utilisateur authentifié (`HasApiTokens`), relations `applications()`, `preference()`, `readNotificationEntries()`.
  - `Application` : candidature (`entreprise`, `poste`, `type`, `lien`, `date_envoi`, `statut`, `notes`, `user_id`) avec scopes Eloquent `forStatus`, `forType` et `search` (échappement des jokers SQL `%` et `_`).
  - `UserPreference` : préférences utilisateur (`follow_up_days`, `alert_follow_up`, `alert_interview`, `density`, `card_glow`).
  - `ReadNotification` : clés de notifications marquées comme lues par utilisateur (`user_id`, `notification_key`, `read_at`).
- **Validation** (`app/Http/Requests/`) : Form Requests dédiés avec messages en français (`Password::min(8)` à l'inscription, URL `http`/`https`, date d'envoi ≤ aujourd'hui).
- **Sérialisation** (`app/Http/Resources/`) : `UserResource` et `ApplicationResource`.
- **Autorisation** (`app/Policies/ApplicationPolicy.php`) : bloque toute lecture, modification ou suppression d'une candidature d'autrui (`403 FORBIDDEN`), y compris avant validation sur `PATCH`.
- **Gestion d'erreurs cohérente** (`bootstrap/app.php`) : réponses JSON françaises normalisées avec champ `code` (`UNAUTHENTICATED`, `INVALID_CREDENTIALS`, `FORBIDDEN`, `NOT_FOUND`, `METHOD_NOT_ALLOWED`, `VALIDATION_ERROR`, `TOO_MANY_REQUESTS`).

## Sécurité

- **Expiration Sanctum** : jetons valides `10080` minutes (7 jours) par défaut via `SANCTUM_EXPIRATION`, préfixés par `SANCTUM_TOKEN_PREFIX=jalon_`, avec purge quotidienne planifiée dans `routes/console.php`.
- **Rate limiting** (`AppServiceProvider`) : `throttle:login` (5/min), `throttle:register` (5/min), `throttle:api` (60/min).
- **En-têtes HTTP** (`SecurityHeadersMiddleware`) : `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy`, `Cache-Control: no-store, private`.
- **CORS** (`config/cors.php`) : origines, méthodes et en-têtes explicitement listés.

Pour la liste complète des routes et exemples JSON, voir [docs/API.md](../docs/API.md).

## Installation locale

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Configurez vos identifiants MySQL locaux dans `backend/.env` (fichier ignoré par Git), puis :

```bash
php artisan migrate --seed
php artisan serve --port=8000
```

Seeders disponibles :
- `DatabaseSeeder` : compte de démonstration local (`tania@jalon.fr` / `password123`) et 6 candidatures fictives (idempotent).
- `CaptureSeeder` : jeu de données fictives reproductible (`camille.demo@jalon.example`) destiné aux captures et tests E2E sur `jalon_testing` sans toucher à `jalon`.

## Qualité et tests

`phpunit.xml` cible la base MySQL `jalon_testing` en réutilisant les identifiants locaux de `.env` (aucun secret dans Git).

```bash
# Vérifier le formatage (Laravel Pint)
composer lint

# Appliquer le formatage
composer format

# Lancer les 43 tests PHPUnit (Feature + Unit)
composer test

# Vérification complète (Pint + tests)
composer check
```
