# Guide de développement et vérifications — Jalon

Ce guide regroupe les commandes utiles pour développer, tester et régénérer les captures d'écran en gardant la base locale `jalon` intacte.

## 1. Vérifications complètes avant commit / push

### Back-end (`backend/`)
```bash
cd backend
composer lint          # Vérifie le style Laravel Pint
composer test          # Lance les 43 tests PHPUnit sur jalon_testing
composer check         # Enchaîne lint + test
composer audit --locked --no-interaction
```

### Front-end (`frontend/`)
```bash
cd frontend
npm run lint           # Oxlint (0 warning / 0 error)
npm run test           # Vitest + React Testing Library (23 tests)
npm run build          # Build de production Vite
npm audit --audit-level=high
```

### Audit des secrets Git
```bash
# Vérifie qu'aucun fichier .env n'est versionné
git ls-files | grep -E '(^|/)\.env(\.local|\.testing|\.production)?$' || echo "OK"
```

## 2. Régénérer les captures et exécuter les tests E2E Playwright (sans toucher à `jalon`)

Les captures et les tests Playwright doivent toujours cibler la base **`jalon_testing`** avec **`CaptureSeeder`** (données fictives uniquement) :

```bash
# 1. Réinitialiser uniquement jalon_testing avec les données fictives
cd backend
DB_DATABASE=jalon_testing php artisan migrate:fresh --seed --seeder=CaptureSeeder --force

# 2. Démarrer l'API dédiée aux captures sur le port 8099 (dans un premier terminal)
DB_DATABASE=jalon_testing FRONTEND_URL=http://127.0.0.1:5174 php artisan serve --host=127.0.0.1 --port=8099

# 3. Démarrer Vite sur le port 5174 (dans un second terminal)
cd ../frontend
VITE_API_URL=http://127.0.0.1:8099/api npx vite --host 127.0.0.1 --port 5174 --strictPort

# 4. Générer les 7 captures dans docs/captures/ et lancer les tests E2E Chromium
PLAYWRIGHT_BASE_URL=http://127.0.0.1:5174 npm run screenshots
PLAYWRIGHT_BASE_URL=http://127.0.0.1:5174 npm run test:e2e
```
