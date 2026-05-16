# 02 — Information Architecture

## Recommended site structure

Use a single polished landing page plus detail pages.

### Routes

```txt
/
  Main portfolio homepage

/projects
  All projects with search/filter/sort

/projects/[slug]
  Case study pages

/skills
  Interactive skill-to-project graph/table

/about
  Personal story, career timeline, working style

/resume
  Web resume + downloadable PDF link

/contact
  Contact form + email/social links

/api/health
  Backend health check

/api/contact
  Contact form endpoint

/api/projects
  Optional projects endpoint

/api/skills
  Optional skills endpoint
```

For faster build, all content can initially be static JSON/MDX in the frontend. Backend can support contact form and optional analytics later.

## Homepage sections

### 1. Sticky navigation

Items:
- Home
- Projects
- Skills
- Experience
- Resume
- Contact

Right side:
- Theme toggle
- Download Resume button

Behavior:
- Smooth scroll on homepage.
- Active section indicator.
- Mobile drawer.

### 2. Hero

Content:
- Name
- Role statement
- Location
- Availability
- Short positioning
- CTA buttons
- Trust chips

Visual:
- Abstract graph/network background, representing concept graphs and learner signals.
- Optional small animated "skill console" showing PySpark, Knowledge Tracing, RAG, Recommenders, Search.

### 3. Recruiter snapshot

A compact card grid:

- Experience: ~5 years
- Education: IIT Guwahati CSE
- Domain: EdTech AI
- Core stack: Python, PySpark, FastAPI, Elasticsearch, MongoDB, LLM/RAG
- Strength: Production ML + Data pipelines
- Availability: Immediate

### 4. Featured project case studies

Show 4–6 strongest projects first.

Recommended featured projects:
1. Adaptive Learning & Knowledge Tracing Engine
2. Large-scale EdTech Data Pipeline with PySpark
3. Search, Autocomplete & Ranking System
4. Question Recommendation / Next Best Question Engine
5. LLM/RAG Content Intelligence System
6. ML Project Lab / Algorithm Showcase

Each card:
- Project title
- One-line outcome
- Skills
- Domain
- Impact/proof
- Demo / GitHub / Case Study links
- "Skills proven" chips

### 5. Skill → Project Map

This is the smart differentiator.

User clicks a skill:
- PySpark
- Knowledge Tracing
- Recommendation Systems
- Search/Elasticsearch
- LLM/RAG
- FastAPI
- MongoDB
- Product Analytics
- A/B Testing
- MLflow/DVC
- Graphs
- EdTech Data Modeling

Then show:
- Projects proving the skill
- Short proof statements
- Links to case studies

This can be implemented as:
- Interactive filter chips
- Matrix table
- Graph visualization later

### 6. Experience timeline

Timeline:
- IIT Guwahati CSE
- Embibe / EdTech AI career
- Search & discovery work
- Algorithms team work
- LLM/RAG/content intelligence work
- Freelancing/upskilling period
- Current availability

Each entry:
- What was built
- Scale/context
- Stack
- Business/product value

### 7. Technical depth section

Tabs:
- Data Engineering
- Machine Learning
- Search & Recommendations
- EdTech AI
- LLM/RAG
- Backend & Deployment

Each tab contains 3–5 bullet proofs.

### 8. Case study methodology

Show how Hitesh thinks:

1. Understand product/user problem
2. Model data and metrics
3. Build scalable pipeline
4. Train/evaluate model
5. Deploy service/dashboard
6. Monitor, improve, iterate

### 9. Project lab / learning roadmap

Since Hitesh is building one project per ML algorithm, include a section:

"ML Engineering Project Lab"

Subsections:
- Beginner ML
- Intermediate ML
- Advanced ML
- EdTech-focused AI
- LLM/RAG/Agents
- Data Engineering/PySpark

This demonstrates active learning and structured growth.

### 10. Resume section

Show:
- Download PDF
- Web resume summary
- Key achievements
- Role targets
- Notice: Available immediately

### 11. Contact section

Fields:
- Name
- Email
- Company
- Role / Opportunity
- Message

Contact links:
- Email
- LinkedIn
- GitHub
- Portfolio CV
- Location: Bangalore, India

### 12. Footer

Include:
- Short positioning
- Sitemap
- Social links
- Last updated
- Built with Next.js, FastAPI, Vercel, Render
