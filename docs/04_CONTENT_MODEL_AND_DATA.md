# 04 — Content Model and Data

## Use static data first

Create static data files in:

```txt
apps/web/src/data/profile.ts
apps/web/src/data/skills.ts
apps/web/src/data/projects.ts
apps/web/src/data/experience.ts
apps/web/src/data/navigation.ts
```

The backend can later serve this data if needed, but static content is faster and cheaper.

## Profile data

```ts
export const profile = {
  name: "Hitesh Vamshi",
  title: "Data Scientist / AI-ML Engineer",
  location: "Bangalore, India",
  education: "IIT Guwahati CSE",
  experienceYears: "5+",
  availability: "Available immediately",
  headline: "Building AI systems that understand learners, content, and outcomes.",
  summary:
    "IIT Guwahati CSE alumnus with ~5 years of edtech AI experience across PySpark data pipelines, search and ranking, recommendation systems, knowledge tracing, adaptive practice, LLM/RAG workflows, and production ML systems.",
  targetRoles: [
    "Applied Data Scientist",
    "ML Engineer",
    "AI Engineer",
    "Data Scientist - EdTech",
    "Product Data Scientist",
    "Senior Data Analyst with ML"
  ],
  links: {
    email: "mailto:YOUR_EMAIL_HERE",
    github: "YOUR_GITHUB_URL_HERE",
    linkedin: "YOUR_LINKEDIN_URL_HERE",
    resume: "/resume.pdf",
    cv: "https://hiteshvamshi.vercel.app/cv"
  }
};
```

## Skill model

```ts
export type Skill = {
  id: string;
  name: string;
  category:
    | "Data Engineering"
    | "Machine Learning"
    | "Search & Recommenders"
    | "EdTech AI"
    | "LLM/RAG"
    | "Backend"
    | "Analytics"
    | "Tools";
  level: "Strong" | "Working" | "Learning";
  proof: string;
  projectIds: string[];
};
```

## Project model

```ts
export type Project = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: "Production Experience" | "Portfolio Demo" | "In Progress" | "Planned";
  featured: boolean;
  priority: number;
  problem: string;
  solution: string;
  impact: string[];
  metrics: string[];
  stack: string[];
  skills: string[];
  links: {
    demo?: string;
    github?: string;
    caseStudy?: string;
    notebook?: string;
  };
  sections: {
    context: string;
    architecture: string;
    data: string;
    modeling: string;
    deployment: string;
    evaluation: string;
    learnings: string;
  };
};
```

## Experience model

```ts
export type Experience = {
  id: string;
  role: string;
  company: string;
  location?: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  skills: string[];
  projects: string[];
};
```

## Skill-to-project examples

```ts
export const skills = [
  {
    id: "pyspark",
    name: "PySpark",
    category: "Data Engineering",
    level: "Strong",
    proof: "Built large-scale edtech pipelines for question/user attempt data, joins, windows, partitioning, broadcast joins, skew handling.",
    projectIds: ["edtech-pyspark-pipeline", "learner-mastery-analytics"]
  },
  {
    id: "knowledge-tracing",
    name: "Knowledge Tracing",
    category: "EdTech AI",
    level: "Strong",
    proof: "Worked on concept mastery, adaptive practice, next-question logic, and learner state modeling.",
    projectIds: ["adaptive-learning-engine", "concept-mastery-dashboard"]
  },
  {
    id: "rag",
    name: "LLM/RAG",
    category: "LLM/RAG",
    level: "Working",
    proof: "Built/researched retriever and prompt-engine workflows for content intelligence and generation.",
    projectIds: ["edtech-rag-content-system", "question-explanation-generator"]
  }
];
```

## Required project data seed

Create at least these project records:

1. `adaptive-learning-engine`
2. `edtech-pyspark-pipeline`
3. `search-ranking-autocomplete`
4. `next-best-question-recommender`
5. `edtech-rag-content-system`
6. `concept-mastery-dashboard`
7. `auto-test-generation-system`
8. `score-rank-prediction`
9. `ml-algorithm-project-lab`
10. `school-ai-platform-architecture`

## Filter behavior

Projects page filters:
- Role relevance
- Skill
- Domain
- Project type
- Stack
- Status
- Featured only

Sorting:
- Featured first
- Most role-relevant
- Newest
- Technical depth

## Search behavior

Client-side fuzzy search across:
- title
- subtitle
- skills
- stack
- category
- problem
- solution
