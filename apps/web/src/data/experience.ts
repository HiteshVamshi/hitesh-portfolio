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

export const experience: Experience[] = [
  {
    id: "iit-guwahati-cse",
    role: "Computer Science & Engineering",
    company: "IIT Guwahati",
    location: "Guwahati, India",
    start: "Foundation",
    end: "Graduate",
    summary:
      "Built the computer science foundation behind Hitesh's applied ML, data engineering, search, and systems work.",
    highlights: [
      "Computer science fundamentals across algorithms, systems, data structures, and engineering discipline.",
      "Strong technical signal for recruiters screening for rigorous engineering background."
    ],
    skills: ["Algorithms", "Systems", "Computer Science", "Problem Solving"],
    projects: ["ml-algorithm-project-lab"]
  },
  {
    id: "edtech-ai-production",
    role: "Data Scientist / AI-ML Engineer",
    company: "EdTech AI production systems",
    location: "Bangalore, India",
    start: "2020",
    end: "2025",
    summary:
      "Worked across learning intelligence systems involving search, recommendations, adaptive learning, concept mastery, reports, test generation, score/rank prediction, data pipelines, and LLM/RAG workflows.",
    highlights: [
      "Built and supported ML/data systems around question banks, attempts, concepts, competencies, and learner outcomes.",
      "Worked on search and discovery flows including Elasticsearch/Solr-style retrieval, autocomplete, filtering, and ranking.",
      "Designed algorithmic learning workflows such as concept mastery, adaptive practice, next-question logic, and auto test generation.",
      "Used Python, PySpark, FastAPI, MongoDB, vector retrieval patterns, analytics, and modern AI workflows."
    ],
    skills: ["Python", "PySpark", "ML", "Search", "Recommendations", "EdTech AI", "LLM/RAG"],
    projects: [
      "adaptive-learning-engine",
      "edtech-pyspark-pipeline",
      "search-ranking-autocomplete",
      "next-best-question-recommender"
    ]
  },
  {
    id: "search-discovery-focus",
    role: "Search, Ranking & Discovery",
    company: "EdTech content platforms",
    location: "Bangalore, India",
    start: "Production work",
    end: "Ongoing proof",
    summary:
      "Improved educational content discovery through indexing, query handling, filters, autocomplete, ranking signals, and product metrics.",
    highlights: [
      "Mapped content metadata into retrieval-friendly indexes.",
      "Balanced relevance, filters, autocomplete quality, and measurable user success.",
      "Connected search metrics to downstream learning and content workflows."
    ],
    skills: ["Elasticsearch", "Solr", "Ranking", "Autocomplete", "Analytics"],
    projects: ["search-ranking-autocomplete", "auto-test-generation-system"]
  },
  {
    id: "current-availability",
    role: "Open for Applied DS / ML / AI Roles",
    company: "Immediate availability",
    location: "Bangalore or remote/hybrid",
    start: "Now",
    end: "Interview-ready",
    summary:
      "Focused on converting production edtech AI experience into high-signal portfolio case studies and interview-ready demonstrations.",
    highlights: [
      "Targeting Applied Data Scientist, ML Engineer, AI Engineer, Product Data Scientist, and EdTech AI roles.",
      "Available immediately for interviews and practical technical discussions.",
      "Building deployable demos and case studies across PySpark, RAG, recommender systems, and product ML."
    ],
    skills: ["Interview readiness", "Portfolio demos", "System design", "Applied ML"],
    projects: ["edtech-rag-content-system", "ml-algorithm-project-lab", "school-ai-platform-architecture"]
  }
];

export const technicalDepth = [
  {
    id: "data-engineering",
    label: "Data Engineering",
    bullets: [
      "PySpark pipelines for attempts, concepts, question metadata, learner windows, and feature tables.",
      "Join strategy, partitioning, broadcast joins, skew handling, and incremental batch outputs.",
      "Data quality contracts for freshness, schema drift, null checks, and downstream feature reliability."
    ]
  },
  {
    id: "machine-learning",
    label: "Machine Learning",
    bullets: [
      "Feature engineering for learner behavior, difficulty, recency, correctness, concept coverage, and readiness.",
      "Predictive modeling, calibration, error analysis, and product-facing interpretation.",
      "Algorithm project lab for regression, classification, clustering, recommenders, NLP, graph ML, and MLOps."
    ]
  },
  {
    id: "search-recommendations",
    label: "Search & Recommendations",
    bullets: [
      "Educational content search with indexing, analyzers, autocomplete, metadata filters, ranking, and relevance metrics.",
      "Next-question recommendation using mastery, difficulty, diversity, constraints, and feedback loops.",
      "Evaluation through search success, recommendation acceptance, repetition, coverage, and learning outcome proxies."
    ]
  },
  {
    id: "edtech-ai",
    label: "EdTech AI",
    bullets: [
      "Knowledge tracing, concept graphs, mastery dashboards, adaptive practice, score/rank prediction, and test generation.",
      "Strong domain vocabulary around questions, concepts, competencies, Bloom levels, exams, and learner states.",
      "Product-first framing: ML systems that improve learning actions, not just model scores."
    ]
  },
  {
    id: "llm-rag",
    label: "LLM/RAG",
    bullets: [
      "RAG architecture for educational content retrieval, explanations, hints, summaries, and metadata workflows.",
      "Prompt templates, grounding checks, human review queues, and quality evaluation for content teams.",
      "FastAPI service boundary for retrieval and generation endpoints."
    ]
  },
  {
    id: "backend-deployment",
    label: "Backend & Deployment",
    bullets: [
      "FastAPI services for health, contact, ML endpoints, recommender APIs, and RAG orchestration.",
      "MongoDB/document modeling for learner state, content metadata, and report artifacts.",
      "Deployable Vercel + Render architecture with static content first and lightweight backend integration."
    ]
  }
] as const;
