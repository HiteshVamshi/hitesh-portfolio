# Hitesh Vamshi Portfolio

Production-focused personal portfolio for Hitesh Vamshi, IIT Guwahati CSE alumnus and Data Scientist / AI-ML Engineer with EdTech AI experience.

## Monorepo

```txt
apps/web       Next.js App Router, TypeScript, Tailwind CSS, shadcn-style UI, Framer Motion
apps/api       FastAPI backend for health and contact endpoints
packages/shared Optional shared TypeScript types
docs           Planning documents
```

## Local Development

```bash
npm install
npm run dev:web
```

```bash
cd apps/api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Deployment

- Vercel root directory: `apps/web`
- Render root directory: `apps/api`
- Web env: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_BASE_URL`
- API env: `ALLOWED_ORIGINS`

Replace contact/profile links and `apps/web/public/resume.pdf` before launch.
