# 09 — Deployment Plan

## Monorepo

```txt
hitesh-portfolio/
  apps/
    web/
    api/
  packages/
    shared/
  docs/
  scripts/
  README.md
```

## Local development

### Web

```bash
cd apps/web
npm install
npm run dev
```

### API

```bash
cd apps/api
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Environment variables

### Web `.env.local`

```txt
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### API `.env`

```txt
ALLOWED_ORIGINS=http://localhost:3000,https://YOUR_VERCEL_DOMAIN.vercel.app
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
CONTACT_TO_EMAIL=
SMTP_HOST=
SMTP_USER=
SMTP_PASSWORD=
```

## Vercel deployment

1. Push repo to GitHub.
2. Import project in Vercel.
3. Set root directory to `apps/web`.
4. Add env vars:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_API_BASE_URL`
5. Deploy.

## Render deployment

1. Create new Web Service.
2. Connect GitHub repo.
3. Root directory: `apps/api`.
4. Build command:
   ```bash
   pip install -r requirements.txt
   ```
5. Start command:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```
6. Add env vars:
   - `ALLOWED_ORIGINS`
   - optional Supabase/email vars
7. Deploy.

## Free-tier risks

- Render free instance may sleep.
- Contact form may be slow on first request.
- Add fallback `mailto:` link.
- Keep backend lightweight.

## CI checks

Add GitHub Actions later:
- Typecheck web
- Lint web
- Python import check
- API health test

## Launch checklist

Before sharing:
- Replace placeholder email/GitHub/LinkedIn.
- Add resume PDF.
- Check all project links.
- Verify mobile view.
- Run Lighthouse.
- Submit sitemap if custom domain is added.
