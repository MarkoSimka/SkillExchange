# SkillExchange

SkillExchange is a mentoring platform for sharing skills, finding mentors, and
organizing learning sessions.

## Features

- User accounts, profiles, skills, and mentor discovery
- Session requests, scheduling, Jitsi meetings, and reviews
- Community posts, comments, likes, and member connections
- Dashboards, projects, and achievements

Some profile content uses mock data; file uploads and badges are currently
backend-only.

## Tech stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Symfony, Doctrine, JWT authentication
- **Database:** MySQL
- **CI:** GitLab CI; the source is hosted on GitHub

## Local setup

Requirements: PHP 8.3–8.5 with Composer and the PDO MySQL, XML, mbstring and
intl extensions; MySQL; and Node.js 22.12+ with npm.

### Backend

The local environment files and JWT keys are not in the repository. Create an
empty `backend/.env`, then create `backend/.env.local` with your own values:

```dotenv
APP_ENV=dev
APP_SECRET=replace_with_a_random_secret
DATABASE_URL="mysql://DB_USER:DB_PASSWORD@127.0.0.1:3306/skillexchange?serverVersion=8.0&charset=utf8mb4"
DEFAULT_URI=http://localhost
MESSENGER_TRANSPORT_DSN=sync://
MAILER_DSN=null://null
CORS_ALLOW_ORIGIN='^https?://localhost(:[0-9]+)?$'
JWT_SECRET_KEY=%kernel.project_dir%/config/jwt/private.pem
JWT_PUBLIC_KEY=%kernel.project_dir%/config/jwt/public.pem
JWT_PASSPHRASE=replace_with_a_random_passphrase
```

Use your database credentials and strong, unique secrets; URL-encode special
characters in the database URL. Never commit secrets or private keys.

```bash
cd backend
composer install
php bin/console lexik:jwt:generate-keypair
php bin/console doctrine:database:create --if-not-exists
php bin/console doctrine:migrations:migrate
php -S 127.0.0.1:8000 -t public
```

Optional demo data: `php bin/console app:seed-demo-data`.

### Frontend

In another terminal:

```bash
cd frontend
npm ci
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` to the backend on port 8000;
`VITE_API_BASE_URL` can override the default `/api/v1` API URL.

## Checks and documentation

Run `npm run lint` and `npm run build` in `frontend/`. GitLab CI also checks
the Symfony container and Doctrine mappings; it does not deploy the application.
The [thesis documentation](docs/thesis/) contains further project details.
