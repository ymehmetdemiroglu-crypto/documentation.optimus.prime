# Architecture Overview

## System Design

Optimus Pryme is a multi-service platform for autonomous Amazon advertising optimization. The system combines real-time data processing, AI-driven decision making, and a modern web dashboard.

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                             │
│  React 18 + TypeScript + Tailwind CSS (Vite)                   │
│  ┌──────────┐ ┌──────────────┐ ┌────────────┐ ┌─────────────┐ │
│  │ War Room │ │ Campaign Mgr │ │ Grok Chat  │ │ Analytics   │ │
│  └────┬─────┘ └──────┬───────┘ └─────┬──────┘ └──────┬──────┘ │
│       └───────────────┼───────────────┼───────────────┘        │
│                       │          WebSocket                     │
└───────────────────────┼───────────────┼────────────────────────┘
                   REST API        WS Connection
                        │               │
┌───────────────────────┼───────────────┼────────────────────────┐
│                    API SERVER (FastAPI)                         │
│  ┌──────────┐ ┌───────────────┐ ┌──────────────┐              │
│  │ Routes   │ │ Services      │ │ AI Engine    │              │
│  │ /api/v1  │→│ Campaign Svc  │→│ LangChain    │              │
│  │          │ │ Analytics Svc │ │ OpenRouter   │              │
│  │          │ │ Bid Optimizer │ │ Thompson     │              │
│  └──────────┘ └───────────────┘ └──────────────┘              │
└────────────────────┬──────────────────┬────────────────────────┘
                     │                  │
         ┌───────────┼──────────────────┼───────────┐
         │           │                  │           │
    ┌────▼────┐ ┌────▼────┐     ┌──────▼──────┐    │
    │PostgreSQL│ │  Redis  │     │ Autonomous  │    │
    │+ pgvector│ │  Cache  │     │  Operator   │    │
    │         │ │         │     │  (AI Pilot)  │    │
    └─────────┘ └─────────┘     └─────────────┘    │
                                                    │
                                        ┌───────────▼──────────┐
                                        │ Amazon Advertising   │
                                        │ API (SP-API / DSP)   │
                                        └──────────────────────┘
```

## Services

| Service             | Container           | Port  | Description                              |
|---------------------|---------------------|-------|------------------------------------------|
| API Server          | `optimus-api`       | 8000  | FastAPI REST API + WebSocket endpoints   |
| Autonomous Operator | `optimus-operator`  | —     | Background AI pilot for bid optimization |
| PostgreSQL          | `optimus-db`        | 5432  | Primary data store with pgvector         |
| Redis               | `optimus-redis`     | 6379  | Caching and scheduler state              |

## Data Flow

1. **Dashboard** → REST API → FastAPI routes → Services → PostgreSQL
2. **AI Chat** → WebSocket → LangChain → OpenRouter → Streaming response
3. **Auto Pilot** → Operator service → Bid optimization → Amazon API → Results to DB
4. **Analytics** → Aggregation queries → Redis cache → Dashboard updates

## Key Design Decisions

- **Thompson Sampling** for bid optimization (Bayesian approach, not rule-based)
- **pgvector** for semantic search across campaigns and keywords
- **Separation of API and Operator** — independent scaling and failure isolation
- **Redis** for scheduler state persistence — operator survives restarts
- **LangChain + OpenRouter** — model-agnostic AI layer, easy to swap providers
