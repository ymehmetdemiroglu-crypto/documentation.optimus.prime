# Security Policy

## Reporting a Vulnerability

1. **Do NOT** open a public GitHub issue for security vulnerabilities.
2. **Email** your findings to **security@optimus-pryme.dev**
3. Include: description, steps to reproduce, potential impact, suggested fix

### Response Timeline
- **Acknowledgment** within 48 hours
- **Assessment** within 5 business days
- **Credit** in security advisory (unless you prefer anonymity)

## Security Best Practices

- **Never commit secrets** — API keys, passwords, tokens stay in `.env`
- **Validate all inputs** — Use Pydantic models and input sanitization
- **Use parameterized queries** — Never interpolate user input into SQL
- **Follow CORS policies** — Only allow specified origins
- **Keep dependencies updated** — Run `pip audit` and `npm audit` regularly
- **Set `ENV=production`** — Enforces strict secret validation
