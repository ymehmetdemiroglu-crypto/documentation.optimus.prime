<p align="center">
  <h1 align="center">📚 Optimus Pryme — Documentation</h1>
</p>

<p align="center">
  <strong>Complete documentation for the Optimus Pryme AI-Powered Amazon Advertising Platform</strong>
</p>

<p align="center">
  <a href="#project-overview">Overview</a> •
  <a href="guides/QUICK_START.md">Quick Start</a> •
  <a href="architecture/">Architecture</a> •
  <a href="api/">API</a> •
  <a href="deployment/">Deployment</a> •
  <a href="contributing/">Contributing</a>
</p>

---

## Project Overview

**Optimus Pryme** (Grok AdMaster) is an AI-powered "War Room" dashboard for Amazon sellers that automates PPC, SEO, and DSP strategies. This repository contains all project documentation, organized for maximum clarity.

## Documentation Structure

```
documentation.optimus.prime/
├── README.md                          ← You are here
├── LICENSE
│
├── guides/                            ← Getting started
│   ├── QUICK_START.md
│   └── ENVIRONMENT_VARIABLES.md
│
├── architecture/                      ← System design
│   ├── OVERVIEW.md
│   ├── TECHNICAL_ARCHITECTURE.md
│   ├── DATA_MODELS.md
│   └── DIRECTORY_MAP.md
│
├── api/                               ← API reference
│   ├── API_CONTRACTS.md
│   └── WEBSOCKET_GUIDE.md
│
├── ai-ml/                             ← AI & Machine Learning
│   ├── AI_INTEGRATION_GUIDE.md
│   ├── AI_INTEGRATION_STRATEGY.md
│   ├── ADVANCED_ML_MODELS.md
│   ├── ML_INTEGRATED_OPTIMIZATION.md
│   ├── SPECIALIZED_ML_CAPABILITIES.md
│   └── THOMPSON_SAMPLING.md
│
├── deployment/                        ← Deploy & operate
│   ├── DOCKER_GUIDE.md
│   └── PRODUCTION_CHECKLIST.md
│
├── design/                            ← UI/UX
│   ├── UI_UX_DESIGN.md
│   ├── COMPONENT_LIBRARY.md
│   └── VISUAL_REFERENCE_GUIDE.md
│
├── standards/                         ← Coding & quality
│   ├── CODING_STANDARDS.md
│   └── WORKFLOW_AUTOMATION.md
│
├── contributing/                      ← Collaboration
│   ├── CONTRIBUTING.md
│   ├── CODE_OF_CONDUCT.md
│   └── SECURITY.md
│
├── releases/                          ← Release history
│   ├── CHANGELOG.md
│   └── phases/
│       ├── PHASE_3_SUMMARY.md
│       ├── PHASE_4_SUMMARY.md
│       ├── PHASE_5_SUMMARY.md
│       ├── PHASE_6_SUMMARY.md
│       └── PHASE_7_SUMMARY.md
│
├── project/                           ← Project management
│   ├── PRD.md
│   └── SUPPORT.md
│
├── .github/                           ← GitHub templates
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       └── docs-ci.yml
│
└── .editorconfig
```

## Quick Navigation

| Section | Description | Key Files |
|---------|-------------|-----------|
| 🚀 **[Guides](guides/)** | Setup & configuration | [Quick Start](guides/QUICK_START.md), [Env Vars](guides/ENVIRONMENT_VARIABLES.md) |
| 🏗️ **[Architecture](architecture/)** | System design & data flow | [Overview](architecture/OVERVIEW.md), [Technical](architecture/TECHNICAL_ARCHITECTURE.md) |
| 🔌 **[API](api/)** | Endpoints & contracts | [REST API](api/API_CONTRACTS.md), [WebSocket](api/WEBSOCKET_GUIDE.md) |
| 🤖 **[AI/ML](ai-ml/)** | Models & optimization | [ML Models](ai-ml/ADVANCED_ML_MODELS.md), [Thompson](ai-ml/THOMPSON_SAMPLING.md) |
| 🐳 **[Deployment](deployment/)** | Docker & production | [Docker Guide](deployment/DOCKER_GUIDE.md), [Checklist](deployment/PRODUCTION_CHECKLIST.md) |
| 🎨 **[Design](design/)** | UI/UX & components | [Design System](design/UI_UX_DESIGN.md), [Components](design/COMPONENT_LIBRARY.md) |
| 📏 **[Standards](standards/)** | Code quality | [Coding Standards](standards/CODING_STANDARDS.md) |
| 🤝 **[Contributing](contributing/)** | How to contribute | [Guide](contributing/CONTRIBUTING.md), [CoC](contributing/CODE_OF_CONDUCT.md) |

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Tailwind CSS, Recharts |
| Backend | FastAPI, Pydantic, Uvicorn (ASGI) |
| Database | PostgreSQL 16 + pgvector |
| Cache | Redis 7 |
| AI/ML | LangChain, OpenRouter, Thompson Sampling |
| Infra | Docker, Docker Compose, GitHub Actions |

## Related Repositories

- **[optimus-prime-deploy](https://github.com/your-org/optimus-prime-deploy)** — Main application code

## License

This documentation is licensed under the [MIT License](LICENSE).
