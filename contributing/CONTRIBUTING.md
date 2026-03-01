# Contributing to Optimus Pryme

Thank you for your interest in contributing! This guide will help you get started.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Commit Conventions](#commit-conventions)
- [Pull Request Process](#pull-request-process)
- [Issue Guidelines](#issue-guidelines)

---

## Getting Started

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/optimus-prime-deploy.git
   cd optimus-prime-deploy
   ```
3. **Create a branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Setup

### Backend (Python)
```bash
cd grok-admaster/server
python -m venv venv
venv\Scripts\activate            # Windows
pip install -r requirements.txt
pip install -r requirements-dev.txt  # Dev dependencies (pytest, black, etc.)
```

### Frontend (React/TypeScript)
```bash
cd grok-admaster/client
npm install
npm run dev
```

### Docker (Full Stack)
```bash
docker compose up -d
```

## Coding Standards

### Python (Backend)
- **Formatting**: [Black](https://black.readthedocs.io/) with 88-character line length
- **Linting**: [Ruff](https://docs.astral.sh/ruff/) or flake8
- **Import sorting**: [isort](https://pycqa.github.io/isort/) (Black-compatible profile)
- **Type hints**: Required on all function signatures
- **Docstrings**: Google style for public functions and classes

### TypeScript/React (Frontend)
- **Formatting**: Prettier (configured via `.prettierrc`)
- **Linting**: ESLint with the project config
- **Components**: Functional components with hooks only (no class components)
- **Naming**: PascalCase for components, camelCase for functions/variables
- **Types**: Explicit TypeScript types — avoid `any`

### General
- Keep functions small and focused (< 50 lines ideally)
- Write descriptive variable and function names
- Add comments only for **why**, not **what**

## Commit Conventions

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short description>
```

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting (no logic change) |
| `refactor` | Code restructuring |
| `test` | Adding/updating tests |
| `chore` | Build, CI, or dependency changes |
| `perf` | Performance improvement |

## Pull Request Process

1. Ensure your branch is up to date with `main`
2. Test your changes (backend: `pytest tests/`, frontend: `npm run lint && npm run build`)
3. Push your branch and open a Pull Request
4. Fill out the PR template completely
5. Wait for review — at least one approval is required

## Issue Guidelines

- **Bug Reports**: Use the Bug Report template. Include steps to reproduce.
- **Feature Requests**: Use the Feature Request template. Describe problem and solution.
- **Questions**: Use GitHub Discussions or see [SUPPORT](../project/SUPPORT.md).

---

Thank you for helping make Optimus Pryme better! 🚀
