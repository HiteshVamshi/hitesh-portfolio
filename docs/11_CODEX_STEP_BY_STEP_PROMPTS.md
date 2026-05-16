# 11 — Codex Step-by-Step Prompts

Use these prompts one by one. After each step, run the app and fix errors before moving on.

---

## Prompt 1 — Create monorepo structure

Create a monorepo for Hitesh Vamshi's portfolio with:

```txt
apps/web
apps/api
packages/shared
docs
scripts
```

Initialize `apps/web` with Next.js App Router, TypeScript, Tailwind CSS, ESLint. Add shadcn/ui setup, framer-motion, lucide-react, clsx, tailwind-merge.

Initialize `apps/api` with FastAPI, Pydantic, Uvicorn, python-dotenv.

Add root README with local dev instructions.

Do not implement the full UI yet. Just scaffold cleanly.

---

## Prompt 2 — Add data model and seed content

In `apps/web/src/data`, create:

- `profile.ts`
- `skills.ts`
- `projects.ts`
- `experience.ts`
- `navigation.ts`

Use the content model from `04_CONTENT_MODEL_AND_DATA.md`.

Create at least 10 projects and 25 skills. Make every skill point to one or more project IDs. Make every project include problem, solution, stack, impact, metrics, and case study sections.

Use real Hitesh context:
IIT Guwahati CSE, Bangalore, ~5 years edtech AI, PySpark, Python, search, recommendations, knowledge tracing, adaptive learning, LLM/RAG, FastAPI, MongoDB, Elasticsearch/Solr, available immediately.

---

## Prompt 3 — Build design system and layout

Create:

- `app/globals.css` with CSS variables for dark/light theme
- `SiteHeader`
- `MobileNav`
- `ThemeToggle`
- `Footer`
- shared UI components:
  - `SectionHeading`
  - `MetricCard`
  - `SkillBadge`
  - `ProjectCard`

Use dark-mode-first polished design, bento cards, subtle gradients, and responsive layout.

---

## Prompt 4 — Build homepage

Implement `app/page.tsx` with:

1. Hero section
2. Recruiter snapshot
3. Featured projects
4. Skill → Project Map
5. Experience timeline
6. Technical depth tabs
7. Resume CTA
8. Contact CTA

Use Framer Motion lightly. Keep performance good.

Hero headline:
"Building AI systems that understand learners, content, and outcomes."

---

## Prompt 5 — Build projects pages

Create:

- `/projects`
- `/projects/[slug]`

Projects page:
- Search input
- Skill/category/status filters
- Sort dropdown
- Responsive project grid

Project detail page:
- Case study layout
- Problem
- Context
- Architecture
- Data
- Modeling/logic
- Deployment
- Evaluation
- Skills proven
- Related projects

Generate static params from project slugs.

---

## Prompt 6 — Build skills page

Create `/skills`.

Include:
- Skill categories
- Interactive skill/project matrix
- Skill detail panel
- Related projects
- Role relevance bundles:
  - ML Engineer
  - Applied Data Scientist
  - EdTech AI
  - Data Engineering
  - LLM/RAG Engineer

---

## Prompt 7 — Build about, resume, contact pages

Create:

- `/about`
- `/resume`
- `/contact`

About:
- Hitesh story
- Timeline
- Working style
- What he wants next

Resume:
- Web resume sections
- Download PDF button
- Role targets
- Immediate availability

Contact:
- Contact form
- Fallback mailto
- LinkedIn/GitHub placeholders

---

## Prompt 8 — Build FastAPI backend

In `apps/api`, implement:

- `GET /health`
- `POST /contact`

Use Pydantic validation. Add CORS config from env. Contact endpoint should validate and return success. For v1, log submission. Add TODO comments for Supabase/email.

Add `.env.example`.

---

## Prompt 9 — Connect contact form

In frontend, connect contact form to `NEXT_PUBLIC_API_BASE_URL`.

Handle:
- loading
- success
- API error
- fallback mailto message
- validation errors

Do not break if backend is sleeping.

---

## Prompt 10 — SEO and deployment

Add:
- metadata for all pages
- sitemap
- robots.txt
- JSON-LD Person schema
- Vercel config if needed
- Render deployment notes / `render.yaml`
- README deployment steps

Run:
- TypeScript check
- lint
- local build
- basic API smoke test

Fix all errors.

---

## Prompt 11 — Polish pass

Improve:
- spacing
- mobile nav
- hover states
- empty states
- project cards
- skill map UX
- page transitions
- copy clarity

Make sure the website feels like a serious senior data scientist / ML engineer portfolio, not a student template.

---

## Prompt 12 — Final QA

Check:
- All links valid or clearly marked placeholders
- Resume download path exists
- No lorem ipsum
- No console errors
- Mobile responsive
- Contact form has fallback
- Skill → project links work
- Projects route works
- Case study pages work
- Lighthouse scores are strong

Return a summary of what was built and what Hitesh must replace manually.
