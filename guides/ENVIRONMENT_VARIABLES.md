# Environment Variables

Complete configuration reference for all Optimus Pryme services.

## Backend (`grok-admaster/server/.env`)

### Database

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `DATABASE_URL` | Full PostgreSQL connection string | `postgresql://optimus:optimus_secure@db:5432/optimus_pryme` | ✅ |
| `DB_PASSWORD` | Database password (used in Docker) | `optimus_secure` | ✅ Production |
| `POSTGRES_SERVER` | Database host | `localhost` | |
| `POSTGRES_USER` | Database user | `optimus` | |
| `POSTGRES_PASSWORD` | Database password | — | ✅ Production |
| `POSTGRES_DB` | Database name | `optimus_pryme` | |
| `POSTGRES_PORT` | Database port | `5432` | |

### AI Integration

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `OPENROUTER_API_KEY` | OpenRouter API key for AI models | — | ✅ |
| `OPENROUTER_BASE_URL` | OpenRouter API base URL | `https://openrouter.ai/api/v1` | |

### Application

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `ENV` | Environment mode (`development` / `production`) | `development` | ✅ Production |
| `SECRET_KEY` | Session/JWT secret key | — | ✅ Production |
| `CORS_ORIGINS` | Comma-separated allowed origins | `http://localhost:5173,http://127.0.0.1:5173` | |
| `REDIS_URL` | Redis connection string | `redis://redis:6379/0` | |

### Security Notes

> ⚠️ **Production Requirements**
> - `SECRET_KEY` must NOT be the default — generate with: `python -c "import secrets; print(secrets.token_urlsafe(32))"`
> - `DB_PASSWORD` must be a strong, unique password
> - `CORS_ORIGINS` must be restricted to your production domains
> - `ENV` must be set to `production` to enforce secret validation

## Frontend (`grok-admaster/client/.env`)

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `VITE_API_URL` | Backend REST API base URL | `http://localhost:8000/api/v1` | |
| `VITE_WS_URL` | Backend WebSocket base URL | `ws://localhost:8000` | |

> **Note:** Frontend environment variables must be prefixed with `VITE_` to be accessible in the browser.

## Docker Compose Override

These are set in `docker-compose.yml` or via shell environment:

| Variable | Description | Used By |
|----------|-------------|---------|
| `DB_PASSWORD` | PostgreSQL password | `db`, `api`, `operator` |
| `OPENROUTER_API_KEY` | AI API key | `api`, `operator` |
| `CORS_ORIGINS` | Allowed frontend origins | `api` |

## Example `.env` File

```env
# === Database ===
DB_PASSWORD=change_me_to_something_secure

# === AI ===
OPENROUTER_API_KEY=sk-or-v1-your-key-here

# === Application ===
ENV=production
SECRET_KEY=your-32-char-random-secret-here
CORS_ORIGINS=https://your-domain.com

# === Cache ===
REDIS_URL=redis://redis:6379/0
```
