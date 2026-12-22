# Référence de l'API REST — Jalon

URL de base locale : `http://localhost:8000/api`

Toutes les requêtes doivent envoyer l'en-tête `Accept: application/json` (et `Content-Type: application/json` lorsqu'un corps JSON est présent). Les routes protégées exigent l'en-tête `Authorization: Bearer <token>`.

## Sécurité et en-têtes transverses

- **Authentification** : jetons personnels Laravel Sanctum (`SANCTUM_TOKEN_PREFIX=jalon_`), valides **7 jours** par défaut (`SANCTUM_EXPIRATION=10080` minutes) avec purge quotidienne planifiée (`sanctum:prune-expired --hours=24`).
- **Limitation de débit** :
  - `POST /api/auth/login` : 5 requêtes / minute (par email normalisé + IP)
  - `POST /api/auth/register` : 5 requêtes / minute (par IP)
  - Routes authentifiées (`throttle:api`) : 60 requêtes / minute (par utilisateur)
- **En-têtes HTTP défensifs** (`SecurityHeadersMiddleware`) : `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Cache-Control: no-store, private`.
- **CORS** : méthodes explicites (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`) et origines configurées via `FRONTEND_URL`.

## Format uniforme des erreurs JSON

Toutes les erreurs sur `/api/*` retournent un objet JSON en français contenant un `code` machine :

| Code HTTP | Champ `code` | Exemple de réponse |
| --- | --- | --- |
| `401` | `UNAUTHENTICATED` | `{"code":"UNAUTHENTICATED","message":"Authentification requise. Veuillez vous connecter."}` |
| `401` | `INVALID_CREDENTIALS` | `{"code":"INVALID_CREDENTIALS","message":"Adresse email ou mot de passe incorrect."}` |
| `403` | `FORBIDDEN` | `{"code":"FORBIDDEN","message":"Vous n'êtes pas autorisé à accéder à cette ressource."}` |
| `404` | `NOT_FOUND` | `{"code":"NOT_FOUND","message":"Candidature introuvable."}` (ou `"Ressource introuvable."`) |
| `405` | `METHOD_NOT_ALLOWED` | `{"code":"METHOD_NOT_ALLOWED","message":"Méthode HTTP non autorisée pour cette route."}` |
| `422` | `VALIDATION_ERROR` | `{"code":"VALIDATION_ERROR","message":"...","errors":{"password":["Le mot de passe doit contenir au moins 8 caractères."]}}` |
| `429` | `TOO_MANY_REQUESTS` | `{"code":"TOO_MANY_REQUESTS","message":"Trop de tentatives de connexion. Veuillez réessayer dans une minute."}` |

---

## État du service

- `GET /` → `200 OK` : `{"app":"Jalon","status":"ok"}`
- `GET /up` → `200 OK` (healthcheck Laravel)

---

## Authentification (`/api/auth`)

### `POST /api/auth/register`
Crée un compte (mot de passe de **8 caractères minimum**, confirmé) et retourne un jeton Sanctum (`201 Created`).

```json
{
  "name": "Camille",
  "email": "camille@example.com",
  "password": "Password2026!",
  "password_confirmation": "Password2026!"
}
```

Réponse `201` :
```json
{
  "user": {
    "id": 1,
    "name": "Camille",
    "email": "camille@example.com",
    "prefs": {
      "followUpDays": 7,
      "alertFollowUp": true,
      "alertInterview": true,
      "density": "comfortable",
      "cardGlow": true
    },
    "read_notification_ids": [],
    "created_at": "2026-12-22T20:00:00.000000Z"
  },
  "token": "1|jalon_..."
}
```

### `POST /api/auth/login`
Authentifie un utilisateur existant (`200 OK` avec `user` + `token`, ou `401 INVALID_CREDENTIALS`).

### `GET /api/auth/me` *(auth:sanctum)*
Retourne l'utilisateur connecté, ses `prefs` et `read_notification_ids` (`200 OK`).

### `POST /api/auth/logout` *(auth:sanctum)*
Révoque le jeton courant (`204 No Content`). Les autres appareils connectés conservent leur propre jeton.

---

## Candidatures (`/api/applications`, *auth:sanctum*)

Toutes les routes isolent strictement les données par `user_id` (via les requêtes scopées sur `$request->user()->applications()` et `ApplicationPolicy`).

### `GET /api/applications`
Liste les candidatures de l'utilisateur connecté, triées par `date_envoi DESC, id DESC`.
Paramètres de requête optionnels :
- `statut` : `envoyee` | `entretien` | `acceptee` | `refusee`
- `type` : `stage` | `alternance` | `emploi`
- `search` : recherche sur `entreprise`, `poste` et `notes` (jokers SQL `%` et `_` échappés)

### `POST /api/applications`
Crée une candidature (`201 Created`).
- `entreprise` (requis, max 255)
- `poste` (requis, max 255)
- `type` (requis : `stage`, `alternance`, `emploi`)
- `lien` (optionnel, URL `http://` ou `https://`, max 2048)
- `date_envoi` (requis, format `YYYY-MM-DD`, ≤ date du jour)
- `statut` (requis : `envoyee`, `entretien`, `acceptee`, `refusee`)
- `notes` (optionnel, max 5000)

### `GET /api/applications/{application}`
Retourne une candidature (`200 OK`, `403 FORBIDDEN` si elle appartient à un autre utilisateur, `404 NOT_FOUND` si inexistante).

### `PATCH /api/applications/{application}`
Met à jour partiellement ou totalement une candidature (`200 OK`). Utilisé aussi bien pour le formulaire d'édition, le changement de statut (Kanban / Carnet de route) que la sauvegarde automatique des notes.

### `DELETE /api/applications/{application}`
Supprime définitivement une candidature (`204 No Content`).

---

## Préférences et notifications lues (*auth:sanctum*)

### `PATCH /api/settings`
Met à jour le profil (`name`, `email`) et les préférences (`prefs.followUpDays` parmi `5, 7, 10, 14`, `prefs.alertFollowUp`, `prefs.alertInterview`, `prefs.density` parmi `comfortable, compact`, `prefs.cardGlow`). Retourne `{ "user": ... }` (`200 OK`).

### `GET /api/notifications/read`
Retourne `{"read_notification_ids": ["followup-1", ...]}` (`200 OK`).

### `POST /api/notifications/read`
Marque une ou plusieurs clés de notifications comme lues de manière idempotente :
```json
{
  "notification_keys": ["followup-1", "interview-2"]
}
```

### `DELETE /api/notifications/read`
Supprime toutes les entrées lues de l'utilisateur connecté (`204 No Content`).
