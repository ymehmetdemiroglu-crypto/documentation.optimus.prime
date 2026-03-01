# Directory Map

Complete directory structure of the Optimus Pryme codebase.

```
optimus-prime-deploy/
├── .agent/                         # AI agent skills & workflows
│   ├── skills/                     # Skill definitions (20+)
│   └── workflows/                  # Automation workflows
│
├── .github/                        # GitHub automation
│   ├── ISSUE_TEMPLATE/
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/ci.yml
│
├── .cursor/rules/                  # AI IDE context rules
├── .vscode/                        # VS Code settings
│
├── grok-admaster/                  # Main application
│   ├── client/                     # Frontend (React + TypeScript)
│   │   ├── public/                 # Static assets
│   │   ├── src/
│   │   │   ├── api/                # Axios API client
│   │   │   ├── components/         # Reusable UI components
│   │   │   │   ├── dashboard/      # War Room widgets
│   │   │   │   ├── campaigns/      # Campaign management
│   │   │   │   └── chat/           # Grok AI chat
│   │   │   ├── hooks/              # Custom React hooks
│   │   │   ├── pages/              # Route-level pages
│   │   │   ├── types/              # TypeScript interfaces
│   │   │   └── context/            # React Context providers
│   │   ├── package.json
│   │   ├── tailwind.config.js
│   │   └── vite.config.ts
│   │
│   ├── server/                     # Backend (FastAPI + Python)
│   │   ├── app/
│   │   │   ├── main.py             # Application entry point
│   │   │   ├── api/                # REST route handlers
│   │   │   │   └── v1/             # Versioned API routes
│   │   │   ├── core/               # Config, security, middleware
│   │   │   ├── models/             # Pydantic schemas + DB models
│   │   │   └── services/           # Business logic
│   │   │       ├── bid_optimizer/  # Thompson Sampling engine
│   │   │       ├── campaign/       # Campaign CRUD
│   │   │       └── ai/             # LangChain integration
│   │   ├── migrations/             # SQL migration scripts
│   │   ├── tests/                  # pytest test suite
│   │   └── requirements.txt
│   │
│   ├── deployment/                 # Deploy scripts & systemd
│   ├── docs/                       # Original technical docs
│   └── models/                     # ML model artifacts
│
├── documentation.optimus.prime/    # This documentation repo
│
├── Dockerfile                      # Production container
├── docker-compose.yml              # Multi-service orchestration
├── README.md                       # Project overview
├── LICENSE                         # MIT License
├── CONTRIBUTING.md
├── SECURITY.md
├── CHANGELOG.md
└── .gitignore
```

## Key Directories

| Directory | Purpose |
|-----------|---------|
| `grok-admaster/client/src/components/` | All React UI components |
| `grok-admaster/server/app/api/` | REST API route definitions |
| `grok-admaster/server/app/services/` | Core business logic and AI engines |
| `grok-admaster/server/migrations/` | Database migration scripts |
| `.agent/skills/` | AI agent skill definitions |
