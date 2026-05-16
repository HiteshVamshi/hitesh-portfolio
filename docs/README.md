# Hitesh Vamshi Portfolio Website — Codex Build Kit

## Primary goal

Build a modern, recruiter-friendly, proof-heavy portfolio for **Hitesh Vamshi**, an IIT Guwahati CSE alumnus and Data Scientist / AI-ML Engineer with ~5 years of edtech AI experience. The website should help him get interviews quickly for Applied Data Scientist, ML Engineer, Data Scientist - Edtech, Product Data Scientist, Senior Data Analyst with ML exposure, and AI Engineer roles.

The portfolio must show:
- Production ML/data engineering credibility, not just notebooks.
- Strong edtech domain depth: questions, attempts, concepts, mastery, adaptive practice, search, recommendations, reports, test generation.
- PySpark + large-scale pipeline strength.
- Modern AI/LLM/RAG/agents capability.
- Ability to ship full-stack demos using free hosting.
- Immediate availability and job readiness.

## Hosting target

- Frontend: Vercel free/Hobby.
- Backend/API: Render free web service.
- Optional DB/Auth/Storage: Supabase free tier.
- Repo style: monorepo.

## Recommended stack

Frontend:
- Next.js 15+ App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- lucide-react
- MDX or JSON-driven project data

Backend:
- FastAPI
- Pydantic
- Uvicorn
- Optional: Supabase Postgres
- Optional: lightweight analytics/contact persistence

Deployment:
- Vercel for `/apps/web`
- Render for `/apps/api`
- GitHub repo as source of truth

## Codex execution order

Use the files in this folder in this order:

1. `01_PRODUCT_STRATEGY.md`
2. `02_INFORMATION_ARCHITECTURE.md`
3. `03_DESIGN_SYSTEM.md`
4. `04_CONTENT_MODEL_AND_DATA.md`
5. `05_FRONTEND_ARCHITECTURE.md`
6. `06_BACKEND_ARCHITECTURE.md`
7. `07_PROJECT_CASE_STUDIES.md`
8. `08_SEO_ANALYTICS_PERFORMANCE.md`
9. `09_DEPLOYMENT_PLAN.md`
10. `10_CODEX_MASTER_PROMPT.md`
11. `11_CODEX_STEP_BY_STEP_PROMPTS.md`

## Non-negotiables

- The site must be easy to scan in 30 seconds.
- The first screen must clearly say what Hitesh does and what roles he wants.
- Every important skill should link to projects that prove that skill.
- Project cards must be outcome-driven: problem, scale, stack, impact, proof.
- Do not make it look like a student template.
- Keep animations subtle and fast.
- Use real sections and content schema so Hitesh can edit the content easily.
- Avoid paid services.
