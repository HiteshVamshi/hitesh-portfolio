# 05 — Frontend Architecture

## App location

```txt
apps/web
```

## Framework

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- lucide-react

## Suggested folder structure

```txt
apps/web/
  app/
    layout.tsx
    page.tsx
    globals.css
    projects/
      page.tsx
      [slug]/
        page.tsx
    skills/
      page.tsx
    about/
      page.tsx
    resume/
      page.tsx
    contact/
      page.tsx
  src/
    components/
      layout/
        SiteHeader.tsx
        Footer.tsx
        MobileNav.tsx
      sections/
        HeroSection.tsx
        RecruiterSnapshot.tsx
        FeaturedProjects.tsx
        SkillProjectMap.tsx
        ExperienceTimeline.tsx
        TechnicalDepthTabs.tsx
        ContactCTA.tsx
      projects/
        ProjectCard.tsx
        ProjectGrid.tsx
        ProjectFilters.tsx
        CaseStudyLayout.tsx
      ui/
        Badge.tsx
        SectionHeading.tsx
        MetricCard.tsx
        EmptyState.tsx
    data/
      profile.ts
      skills.ts
      projects.ts
      experience.ts
    lib/
      project-utils.ts
      seo.ts
      constants.ts
```

## Page behavior

### `/`

Homepage should import static data and render:
- Hero
- Recruiter snapshot
- Featured projects
- Skill project map
- Experience timeline
- Technical depth tabs
- Resume CTA
- Contact CTA

### `/projects`

- Grid of all projects
- Search input
- Filter chips
- Sort dropdown
- Count of visible projects

### `/projects/[slug]`

Case study page:
- Project title
- Outcome summary
- Skill chips
- Architecture section
- Data/modeling section
- Evaluation/impact section
- Links
- Related projects
- Sticky "Contact / Resume" CTA

### `/skills`

- Skill matrix
- Skill categories
- Click skill to see projects
- "Most role-relevant skill bundles"

### `/resume`

- Web resume
- Download PDF link
- Hiring summary
- Role targets

### `/contact`

- Form posts to backend `/api/contact`
- Fallback mailto link

## Component details

### SkillProjectMap

State:
```ts
const [selectedSkillId, setSelectedSkillId] = useState<string | null>("pyspark");
```

Behavior:
- Display skill categories on left/top.
- On selecting skill, show:
  - proof statement
  - related projects
  - related experience bullets
- Add "View all projects using this skill".

### ProjectCard

Props:
```ts
type ProjectCardProps = {
  project: Project;
  variant?: "featured" | "compact" | "mini";
};
```

Must show:
- title
- subtitle
- status
- metrics
- skill chips
- CTA

### CaseStudyLayout

Reusable wrapper for project detail pages.

Sections:
1. Problem
2. Why it matters
3. System architecture
4. Data model
5. ML/algorithm approach
6. Deployment
7. Evaluation
8. What this proves

## SEO

Use metadata per route:
- title
- description
- OpenGraph image
- canonical

Homepage title:
`Hitesh Vamshi — Data Scientist / AI-ML Engineer`

Homepage description:
`IIT Guwahati CSE alumnus with ~5 years in edtech AI, PySpark data pipelines, search, recommendations, knowledge tracing, adaptive learning, and LLM/RAG systems.`

## Performance

- Avoid heavy canvas/WebGL.
- Use CSS gradients instead of large images.
- Lazy load project cards below fold if needed.
- Use static generation for project pages.
- Bundle analyze before deploy.
