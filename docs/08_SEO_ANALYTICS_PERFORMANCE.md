# 08 — SEO, Analytics, and Performance

## SEO goals

Rank/appear for:
- Hitesh Vamshi
- Hitesh Vamshi Data Scientist
- Hitesh Vamshi AI ML Engineer
- IIT Guwahati Data Scientist
- EdTech AI Data Scientist
- PySpark Data Scientist India
- ML Engineer EdTech India

## Metadata

Homepage:
```ts
export const metadata = {
  title: "Hitesh Vamshi — Data Scientist / AI-ML Engineer",
  description:
    "IIT Guwahati CSE alumnus with ~5 years in edtech AI, PySpark pipelines, search, recommendations, knowledge tracing, adaptive learning, and LLM/RAG systems.",
};
```

Project pages:
```txt
<Project Title> | Hitesh Vamshi Portfolio
```

## Structured data

Add JSON-LD:
- Person
- WebSite
- CreativeWork for projects

Person JSON-LD fields:
- name
- jobTitle
- alumniOf
- address locality/country
- knowsAbout
- sameAs links

## Analytics

Use privacy-friendly options:
- Vercel Analytics free if available
- Or simple backend event endpoint
- Or Plausible only if paid later

Track:
- resume downloads
- project case study clicks
- contact form submissions
- skill filter clicks
- external links

## Performance targets

- Lighthouse Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+
- First load JS: keep low
- No giant images
- No heavy 3D libraries in v1

## Accessibility checklist

- Keyboard navigation
- Focus states
- Alt text
- Proper heading order
- Button labels
- Reduced motion support
- Sufficient color contrast

## Content freshness

Add:
- Last updated date in footer
- Project status badges
- In-progress labels where needed

## Resume

Place resume at:

```txt
apps/web/public/resume.pdf
```

Also create `/resume` route for web resume.
