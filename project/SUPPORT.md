# Support

## 📖 Documentation
- [Quick Start](../guides/QUICK_START.md)
- [Architecture Overview](../architecture/OVERVIEW.md)
- [API Reference](../api/API_CONTRACTS.md)
- [Docker Guide](../deployment/DOCKER_GUIDE.md)

## 🐛 Bug Reports
[Open an issue](../../issues/new?template=bug_report.md) with steps to reproduce.

## 💡 Feature Requests
[Open a feature request](../../issues/new?template=feature_request.md).

## FAQ

**Q: Docker containers won't start?**
1. Check Docker is running: `docker info`
2. Check ports 8000, 5432, 6379 are free
3. View logs: `docker compose logs -f`
4. Reset: `docker compose down -v && docker compose up -d --build`

**Q: Where do I put API keys?**
Copy `.env.example` to `.env` in `grok-admaster/server/`. Never commit `.env` files.

**Q: How to reset the database?**
```bash
docker compose down -v && docker compose up -d --build
```

## 🔒 Security Issues
See [SECURITY.md](../contributing/SECURITY.md). Do not open public issues.
