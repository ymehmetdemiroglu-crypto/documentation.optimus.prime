# Grok AdMaster

AI-powered "War Room" dashboard for Amazon sellers that automates PPC, SEO, and DSP strategies.

## Features

- 📊 **War Room Dashboard** - Real-time KPIs, sales velocity charts, and AI action feed
- 🎯 **Campaign Manager** - AI strategy toggles (Auto Pilot, Aggressive, Profit Guard)
- 💬 **Grok AI Chat** - Intelligent assistant for optimization recommendations
- 🌙 **Cyber-Professional UI** - Dark mode with neon accents

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+

### Backend Setup
```bash
cd server
python -m venv venv
venv\Scripts\activate  # Windows (use `source venv/bin/activate` on Mac/Linux)
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

### Access
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## Tech Stack

**Frontend**
- React 18 + TypeScript
- Tailwind CSS (Dark Mode)
- Recharts
- React Router

**Backend**
- FastAPI
- Pydantic
- Uvicorn (ASGI)

## Project Structure

```
grok-admaster/
├── client/           # React Frontend
│   └── src/
│       ├── api/          # API client
│       ├── components/   # UI components
│       ├── pages/        # Route pages
│       └── types/        # TypeScript interfaces
├── server/           # Python Backend
│   └── app/
│       ├── api/          # Route handlers
│       ├── models/       # Pydantic schemas
│       └── services/     # AI simulation
└── docs/             # Documentation
```

## Development

### Backend Development
The backend uses FastAPI with mock data simulation. Key endpoints:
- `GET /api/dashboard` - Dashboard metrics
- `GET /api/campaigns` - Campaign list
- `POST /api/campaigns/{id}/strategy` - Update strategy
- `POST /api/chat` - AI chat interaction

### Frontend Development
The frontend is built with React and Tailwind CSS. Key features:
- Responsive dark mode design
- Real-time data visualization
- Interactive AI chat interface
- Campaign management UI

## Customization

This is a template with mock data. To productionize:
1. Replace mock data with Amazon Advertising API integration
2. Implement real AI/ML models for recommendations
3. Add authentication and user management
4. Set up database persistence
5. Deploy to production environment

## License

MIT License - See LICENSE file for details
