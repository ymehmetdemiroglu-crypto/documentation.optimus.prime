# Production Deployment Checklist

## Pre-Deployment

- [ ] Set strong `DB_PASSWORD` (not the default)
- [ ] Set unique `SECRET_KEY` (32+ characters): `python -c "import secrets; print(secrets.token_urlsafe(32))"`
- [ ] Set `ENV=production`
- [ ] Restrict `CORS_ORIGINS` to production domains only
- [ ] Configure Redis authentication
- [ ] Set up SSL/TLS termination (nginx reverse proxy or cloud load balancer)
- [ ] Review and apply all pending database migrations

## Security

- [ ] All secrets in `.env` files, not in code
- [ ] `.env` files excluded from version control
- [ ] CORS restricted to production origins
- [ ] Rate limiting configured
- [ ] Input validation on all endpoints (Pydantic models)
- [ ] SQL injection prevention (parameterized queries only)

## Infrastructure

- [ ] Configure log rotation
- [ ] Set up monitoring (health check endpoints)
- [ ] Configure backup automation (PostgreSQL)
- [ ] Test backup/restore process
- [ ] Set resource limits in `docker-compose.yml`
- [ ] Configure Docker restart policies

## Post-Deployment

- [ ] Verify all health checks pass
- [ ] Test critical user flows (dashboard, campaigns, chat)
- [ ] Monitor error rates for first 24 hours
- [ ] Verify AI/ML pipeline connectivity (OpenRouter)
- [ ] Confirm automated backups are running
