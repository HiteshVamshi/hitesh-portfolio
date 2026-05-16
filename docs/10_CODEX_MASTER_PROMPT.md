# 10 — Codex Master Prompt

Copy this prompt into Codex after creating a fresh repo.

---

You are building a production-quality personal portfolio website for Hitesh Vamshi.

Use the attached planning docs as strict requirements.

## Goal

Build a modern, recruiter-friendly portfolio for Hitesh Vamshi, an IIT Guwahati CSE alumnus and Data Scientist / AI-ML Engineer with ~5 years of edtech AI experience. The site must help him get interviews quickly.

## Tech stack

Use a monorepo:

```txt
apps/web — Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, lucide-react
apps/api — FastAPI backend for health/contact endpoints
packages/shared — optional shared types
docs — planning docs
```

## Product requirements

Homepage must include:
1. Sticky nav
2. Hero with strong positioning
3. Recruiter snapshot
4. Featured projects
5. Interactive Skill → Project Map
6. Experience timeline
7. Technical depth tabs
8. Resume CTA
9. Contact CTA
10. Footer

Routes:
- `/`
- `/projects`
- `/projects/[slug]`
- `/skills`
- `/about`
- `/resume`
- `/contact`

API:
- `GET /health`
- `POST /contact`

## Design requirements

Use a polished dark-mode-first design with light mode support.

Design theme:
- Clean
- Modern
- Technical
- EdTech/AI signal intelligence aesthetic
- Subtle gradients
- Bento cards
- Fast animations
- Excellent mobile UX

Do not use heavy 3D libraries.

## Content requirements

Create static data files for profile, skills, projects, and experience. Every skill should link to relevant projects. Every project should show problem, solution, stack, impact, metrics/proof, and case study details.

Use these key facts:
- Name: Hitesh Vamshi
- Location: Bangalore, India
- Education: IIT Guwahati CSE
- Experience: ~5 years
- Domain: EdTech AI
- Strengths: PySpark, Python, large-scale data pipelines, search/ranking, recommendations, knowledge tracing, adaptive practice, concept mastery, LLM/RAG, FastAPI, MongoDB, Elasticsearch/Solr, product analytics
- Goal: job search ASAP, available immediately
- Target roles: Applied Data Scientist, ML Engineer, AI Engineer, Data Scientist - EdTech, Product Data Scientist, Senior Data Analyst with ML exposure

## Featured projects

Implement these as seed data and pages:
1. Adaptive Learning & Knowledge Tracing Engine
2. Large-scale EdTech Data Pipeline with PySpark
3. Search, Autocomplete & Ranking System
4. Next Best Question Recommender
5. EdTech LLM/RAG Content Intelligence System
6. Concept Mastery Dashboard
7. Auto Test Generation System
8. Score/Rank Prediction
9. ML Algorithm Project Lab
10. School AI Platform Architecture

## Quality bar

- TypeScript strict mode
- Responsive
- Accessible
- Lighthouse-friendly
- Clean reusable components
- No placeholder lorem ipsum
- No broken links
- Easy to edit content
- Deployable to Vercel and Render free tiers

Start by creating the monorepo structure, then implement the frontend, then backend, then deployment configs.

---
