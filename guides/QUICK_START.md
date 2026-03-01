# Quick Start Guide

Get Optimus Pryme running in under 5 minutes.

## Prerequisites

| Tool | Version | Required |
|------|---------|----------|
| Docker & Docker Compose | 24+ / v2 | ✅ Recommended |
| Node.js | 18+ | For manual frontend setup |
| Python | 3.11+ | For manual backend setup |
| PostgreSQL | 16+ | Included in Docker |
| Redis | 7+ | Included in Docker |

## Option 1: Docker (Recommended)

```bash
# 1. Clone the main repository
git clone https://github.com/your-org/optimus-prime-deploy.git
cd optimus-prime-deploy

# 2. Configure environment
cp grok-admaster/server/.env.example grok-admaster/server/.env
# Edit .env with your API keys (see Environment Variables doc)

# 3. Start all services
docker compose up -d --build

# 4. Verify health
docker compose ps
curl http://localhost:8000/health
```

### Access Points

| Service | URL |
|---------|-----|
| Frontend Dashboard | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| API Docs (Swagger) | http://localhost:8000/docs |
| API Docs (ReDoc) | http://localhost:8000/redoc |

## Option 2: Manual Setup

### Backend

```bash
cd grok-admaster/server
python -m venv venv

# Activate virtual environment
venv\Scripts\activate            # Windows
# source venv/bin/activate       # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your values

# Run the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd grok-admaster/client

# Install dependencies
npm install

# Configure environment (optional)
cp .env.example .env
# Edit .env if backend is not on localhost:8000

# Start dev server
npm run dev
```

## First Steps After Setup

1. **Open the Dashboard** at http://localhost:5173
2. **Explore the War Room** — real-time KPIs and AI action feed
3. **Try Grok Chat** — ask the AI for optimization recommendations
4. **Review Campaigns** — toggle between Auto Pilot, Aggressive, and Profit Guard strategies

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Port already in use | Stop conflicting services: `lsof -i :8000` or `netstat -ano \| findstr 8000` |
| Docker build fails | Ensure Docker daemon is running: `docker info` |
| Database connection error | Wait 10s for PostgreSQL health check, then retry |
| Frontend can't reach API | Check `VITE_API_URL` in `client/.env` matches backend URL |
| Import errors in Python | Ensure virtual environment is activated |

## Next Steps

- 📖 [Environment Variables](ENVIRONMENT_VARIABLES.md) — full configuration reference
- 🏗️ [Architecture Overview](../architecture/OVERVIEW.md) — understand the system design
- 🐳 [Docker Guide](../deployment/DOCKER_GUIDE.md) — advanced deployment options
