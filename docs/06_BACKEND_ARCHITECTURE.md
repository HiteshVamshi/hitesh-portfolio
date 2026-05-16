# 06 — Backend Architecture

## Backend purpose

Keep backend small and free-tier friendly.

Initial backend responsibilities:
1. Contact form endpoint
2. Health check
3. Optional project/skill JSON endpoint
4. Optional analytics event collection
5. Optional resume download tracking

Do not overbuild backend in v1.

## App location

```txt
apps/api
```

## Framework

- FastAPI
- Pydantic
- Uvicorn
- python-dotenv
- Optional: Supabase client
- Optional: Resend/SMTP later for email notifications

## Folder structure

```txt
apps/api/
  app/
    main.py
    config.py
    routers/
      health.py
      contact.py
      projects.py
      analytics.py
    schemas/
      contact.py
      analytics.py
    services/
      mailer.py
      storage.py
    utils/
      rate_limit.py
  requirements.txt
  render.yaml
```

## Endpoints

### GET `/health`

Response:
```json
{
  "status": "ok",
  "service": "hitesh-portfolio-api"
}
```

### POST `/contact`

Request:
```json
{
  "name": "string",
  "email": "string",
  "company": "string optional",
  "role": "string optional",
  "message": "string"
}
```

Validation:
- name min 2 chars
- email valid
- message min 20 chars
- honeypot field optional
- simple in-memory or IP-based rate limit if possible

Response:
```json
{
  "success": true,
  "message": "Thanks, Hitesh will get back soon."
}
```

Storage options:
- v1: log to Render console + return success
- v1.1: save to Supabase
- v1.2: send email notification

## CORS

Allow:
- local dev frontend
- Vercel production domain

Environment variable:
```txt
ALLOWED_ORIGINS=http://localhost:3000,https://YOUR_VERCEL_DOMAIN.vercel.app
```

## Render free tier notes

- Free services may spin down when inactive.
- Contact endpoint should handle cold starts gracefully.
- Frontend should show loading state and fallback mailto link if API fails.

## Backend code principles

- Keep startup fast.
- No heavy ML dependencies.
- No background workers in v1.
- No paid email provider dependency in v1.
- Use `.env.example`.
