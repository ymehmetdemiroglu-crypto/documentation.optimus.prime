# Docker Deployment Guide

## Prerequisites

- Docker Engine 24+ and Docker Compose v2
- Minimum 2 GB RAM available for containers
- Ports 8000, 5432, 6379 available

## Quick Start

```bash
git clone https://github.com/your-org/optimus-prime-deploy.git
cd optimus-prime-deploy
cp grok-admaster/server/.env.example grok-admaster/server/.env
# Edit .env with your API keys
docker compose up -d --build
```

## Services

| Service | Container | Port | Health Check |
|---------|-----------|------|--------------|
| API | `optimus-api` | 8000 | `curl http://localhost:8000/health` |
| Operator | `optimus-operator` | — | Via API health |
| PostgreSQL | `optimus-db` | 5432 | `pg_isready -U optimus` |
| Redis | `optimus-redis` | 6379 | `redis-cli ping` |

## Operations

```bash
# View logs
docker compose logs -f api

# Restart
docker compose restart

# Rebuild after changes
docker compose up -d --build

# Stop (keep data)
docker compose down

# Stop and REMOVE data
docker compose down -v

# Database backup
docker exec optimus-db pg_dump -U optimus optimus_pryme > backup.sql

# Database restore
cat backup.sql | docker exec -i optimus-db psql -U optimus optimus_pryme
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Port conflict | `netstat -tlnp \| grep -E '8000\|5432\|6379'` |
| DB won't start | Check logs: `docker compose logs db` |
| API 500 errors | Verify env: `docker compose exec api env \| grep DATABASE_URL` |
| Full reset | `docker compose down -v && docker compose up -d --build` |
