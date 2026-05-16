# 03 — Design System

## Design direction

Style name: **Signal Intelligence Portfolio**

Concept:
- Learner signals
- Knowledge graphs
- AI pipelines
- Production systems
- Clean modern recruiter experience

## Visual references to emulate

Use these references as inspiration, not copies:
- Clean project storytelling and easy-read layout seen in strong software engineer portfolios.
- Modern card-based structure similar to high-quality Framer/Next.js portfolios.
- Interactive skill/project sections inspired by AI/ML portfolio examples with dynamic skill cards.
- Dense authority hub approach for experienced technical profiles, but with better scanability.

## Color palette

Use CSS variables.

### Dark mode first

```css
--background: #070A12;
--surface: #0D1220;
--surface-2: #111827;
--border: rgba(148, 163, 184, 0.18);
--text: #E5E7EB;
--muted: #94A3B8;
--accent: #38BDF8;
--accent-2: #A78BFA;
--accent-3: #22C55E;
--warning: #F59E0B;
```

### Light mode

```css
--background: #F8FAFC;
--surface: #FFFFFF;
--surface-2: #F1F5F9;
--border: rgba(15, 23, 42, 0.12);
--text: #0F172A;
--muted: #475569;
--accent: #0284C7;
--accent-2: #7C3AED;
--accent-3: #16A34A;
--warning: #D97706;
```

## Typography

Recommended:
- Display: Space Grotesk or Sora
- Body: Inter
- Mono: JetBrains Mono

Fallback:
```css
font-family: Inter, system-ui, sans-serif;
```

## Layout

Max width:
- `max-w-7xl` for full sections
- `max-w-4xl` for reading/case studies

Spacing:
- Section padding: `py-20 md:py-28`
- Card padding: `p-5 md:p-6`
- Rounded corners: `rounded-2xl`
- Borders: subtle
- Shadows: soft only, not heavy

## Components

### Core components

- `SiteHeader`
- `MobileNav`
- `ThemeToggle`
- `HeroSection`
- `TrustChips`
- `RecruiterSnapshot`
- `FeaturedProjects`
- `ProjectCard`
- `SkillProjectMap`
- `SkillChip`
- `ExperienceTimeline`
- `TechnicalDepthTabs`
- `CaseStudyLayout`
- `ContactForm`
- `Footer`

### Cards

Use consistent anatomy:

```txt
Top: category + status
Title
Short outcome line
Metrics / scale / proof row
Skill chips
CTA row
```

### Project card variants

1. Featured case study card
2. Compact project grid card
3. Skill-linked mini card
4. Timeline project card

## Animation principles

Use Framer Motion lightly:
- Fade up sections on viewport enter.
- Card hover lift: y -4, scale 1.01.
- Skill map transitions when filtering.
- Hero background subtle motion.
- No slow preloaders.
- Respect `prefers-reduced-motion`.

## Icons

Use lucide-react:
- BrainCircuit
- Database
- Network
- Search
- Sparkles
- GraduationCap
- Workflow
- BarChart3
- Server
- Mail
- Github
- Linkedin
- Download
- MapPin
- Briefcase
- Rocket

## Responsive behavior

Mobile:
- Single column cards.
- Horizontal skill chip scroll.
- Sticky bottom contact/resume CTA optional.
- Project filters collapsible.

Desktop:
- Two-column hero.
- Bento grid sections.
- Sticky table of contents on project pages.

## Accessibility

- Use semantic HTML.
- All buttons keyboard accessible.
- Color contrast must pass WCAG AA.
- Avoid text embedded in images.
- Use visible focus ring.
- Use aria-label for icon buttons.
