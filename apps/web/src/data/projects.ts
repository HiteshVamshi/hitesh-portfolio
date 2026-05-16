export type ProjectStatus = "Production Experience" | "Portfolio Demo" | "In Progress" | "Planned";

export type Project = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  featured: boolean;
  priority: number;
  roleRelevance: number;
  technicalDepth: number;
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

const caseStudyPath = (slug: string) => `/projects/${slug}`;

export const projects: Project[] = [
  {
    id: "adaptive-learning-engine",
    slug: "adaptive-learning-knowledge-tracing-engine",
    title: "Adaptive Learning & Knowledge Tracing Engine",
    subtitle:
      "Learner-state modeling system using attempts, concept tags, and concept graph signals to estimate mastery and recommend next actions.",
    category: "EdTech AI",
    status: "Production Experience",
    featured: true,
    priority: 1,
    roleRelevance: 99,
    technicalDepth: 96,
    problem:
      "Students answer questions across multiple concepts and difficulty levels. A single attempt can signal strength or weakness across related concepts, so the system needs to update learner understanding over time.",
    solution:
      "Designed a learner-state workflow with attempt ingestion, concept graph propagation, mastery updates, recommendation rules, and report outputs.",
    impact: [
      "Connects edtech domain expertise with production ML thinking.",
      "Turns noisy attempt streams into explainable learner mastery signals.",
      "Supports adaptive practice, reporting, intervention, and product analytics."
    ],
    metrics: ["Concept-level mastery", "Learner timelines", "Difficulty-aware practice", "Prerequisite propagation"],
    stack: ["Python", "PySpark", "FastAPI", "MongoDB", "Graphs", "Analytics"],
    skills: ["knowledge-tracing", "graphs", "recommendation-systems", "pyspark", "mongodb", "python"],
    links: { caseStudy: caseStudyPath("adaptive-learning-knowledge-tracing-engine") },
    sections: {
      context:
        "EdTech products collect rich attempt signals but need a structured way to infer what a learner understands, what is missing, and which next action will help.",
      architecture:
        "Attempt streams feed a feature pipeline, question metadata joins, concept graph propagation, learner-state storage, recommendation service, and mastery dashboard outputs.",
      data:
        "User attempts, question IDs, concept tags, competencies, difficulty, Bloom level, correctness, time spent, historical performance, and prerequisite relationships.",
      modeling:
        "The approach combines mastery update rules, recency weighting, difficulty adjustment, prerequisite propagation, and constrained next-action selection.",
      deployment:
        "Designed as a production-friendly service boundary: batch feature generation with PySpark, state persistence in MongoDB, and FastAPI endpoints for product integration.",
      evaluation:
        "Evaluation uses mastery stability, recommendation acceptance, accuracy movement, practice completion, and teacher/learner interpretability checks.",
      learnings:
        "This project proves the ability to connect ML, domain logic, data scale, and product UX around an outcome that recruiters can understand quickly."
    }
  },
  {
    id: "edtech-pyspark-pipeline",
    slug: "large-scale-edtech-pyspark-pipeline",
    title: "Large-scale EdTech Data Pipeline with PySpark",
    subtitle:
      "Production-style ETL and feature pipeline for question banks, attempt logs, concepts, competencies, and learner analytics.",
    category: "Data Engineering",
    status: "Production Experience",
    featured: true,
    priority: 2,
    roleRelevance: 98,
    technicalDepth: 95,
    problem:
      "Large edtech datasets need reliable joins, window aggregations, partitioning, incremental processing, and data quality checks before they can power ML and dashboards.",
    solution:
      "Built a PySpark pipeline design for raw attempts, metadata joins, concept expansion, learner-window features, quality checks, and model-ready outputs.",
    impact: [
      "Demonstrates scalable data engineering for high-volume learning signals.",
      "Creates reusable features for recommendations, mastery, reports, and score prediction.",
      "Shows practical handling of skew, joins, partitions, and incremental loads."
    ],
    metrics: ["Window features", "Partitioned outputs", "Metadata joins", "Data quality checks"],
    stack: ["PySpark", "Python", "SQL", "Parquet", "Data Quality", "Feature Engineering"],
    skills: ["pyspark", "python", "feature-engineering", "product-analytics"],
    links: { caseStudy: caseStudyPath("large-scale-edtech-pyspark-pipeline") },
    sections: {
      context:
        "Learning platforms depend on clean attempt and question data for analytics, personalization, and operational reporting.",
      architecture:
        "Raw ingestion lands attempt and content data, then Spark jobs normalize schemas, join metadata, explode concepts, compute windows, run checks, and publish feature tables.",
      data:
        "Question metadata, user attempts, sessions, concepts, competencies, difficulty, time spent, correctness, exams, grades, and subject hierarchies.",
      modeling:
        "Feature engineering includes rolling accuracy, recency, streaks, concept exposure, difficulty-adjusted performance, and user-question interaction aggregates.",
      deployment:
        "The pipeline is designed for scheduled batch execution with partitioned Parquet-style outputs and clear contracts for downstream ML consumers.",
      evaluation:
        "Quality is measured through freshness, null drift, schema stability, join coverage, row-count checks, and downstream model usability.",
      learnings:
        "This is the proof point for PySpark, data modeling, and production data reliability in an edtech setting."
    }
  },
  {
    id: "search-ranking-autocomplete",
    slug: "search-autocomplete-ranking-system",
    title: "Search, Autocomplete & Ranking System",
    subtitle:
      "Search and discovery system for educational content using indexing, filters, autocomplete, ranking, and relevance evaluation.",
    category: "Search & Discovery",
    status: "Production Experience",
    featured: true,
    priority: 3,
    roleRelevance: 96,
    technicalDepth: 92,
    problem:
      "Students and teachers need fast, relevant discovery across large content banks with exam, grade, subject, difficulty, and concept constraints.",
    solution:
      "Built search flows around content indexing, query normalization, autocomplete, metadata filters, ranking signals, and search quality metrics.",
    impact: [
      "Proves search relevance and ranking experience.",
      "Maps backend retrieval systems to user-facing discovery quality.",
      "Generalizes beyond edtech to marketplaces, SaaS, and consumer search products."
    ],
    metrics: ["Autocomplete quality", "Filter precision", "Query success", "Search relevance"],
    stack: ["Elasticsearch", "Solr", "Python", "MongoDB", "Ranking", "Analytics"],
    skills: ["search-ranking", "elasticsearch", "mongodb", "product-analytics", "ab-testing"],
    links: { caseStudy: caseStudyPath("search-autocomplete-ranking-system") },
    sections: {
      context:
        "Educational discovery has high intent and high ambiguity: users search by concept, exam, question type, chapter, difficulty, and natural-language fragments.",
      architecture:
        "The system uses ingestion/indexing, analyzers, normalized query handling, autocomplete, metadata filters, ranking features, and analytics feedback.",
      data:
        "Question text, concepts, subjects, exams, grades, difficulty, popularity, click signals, content freshness, and search logs.",
      modeling:
        "Ranking combines lexical retrieval with metadata boosts, popularity, quality signals, query intent, and filter-aware scoring.",
      deployment:
        "Search endpoints are designed as low-latency services backed by Elasticsearch/Solr-style indexes and MongoDB metadata.",
      evaluation:
        "Search quality is evaluated with success rate, zero-result rate, click-through, reformulation rate, and manual relevance checks.",
      learnings:
        "This case study shows a valuable bridge between data science, backend systems, ranking, and product metrics."
    }
  },
  {
    id: "next-best-question-recommender",
    slug: "next-best-question-recommender",
    title: "Next Best Question Recommender",
    subtitle:
      "Recommendation engine for adaptive question selection based on learner state, difficulty, concept coverage, and practice goals.",
    category: "Recommendation Systems",
    status: "Production Experience",
    featured: true,
    priority: 4,
    roleRelevance: 95,
    technicalDepth: 90,
    problem:
      "Practice systems should not serve random questions. They should select questions that maximize learning while avoiding boredom, repetition, and frustration.",
    solution:
      "Designed candidate retrieval, rule constraints, mastery-aware scoring, diversity balancing, difficulty calibration, and feedback loops.",
    impact: [
      "Shows recommender and ranking system thinking.",
      "Strongly aligned with applied ML roles in learning platforms.",
      "Demonstrates practical evaluation and A/B test awareness."
    ],
    metrics: ["Candidate pools", "Mastery-aware scoring", "Difficulty calibration", "Diversity controls"],
    stack: ["Python", "FastAPI", "Recommendation Systems", "Ranking", "Analytics"],
    skills: ["recommendation-systems", "knowledge-tracing", "fastapi", "python", "ab-testing"],
    links: { caseStudy: caseStudyPath("next-best-question-recommender") },
    sections: {
      context:
        "Adaptive practice needs the right next item for the current learner state, goal, available content, and product experience.",
      architecture:
        "A retrieval layer builds eligible candidates, a constraint layer removes poor fits, and a ranking layer balances mastery, difficulty, novelty, and coverage.",
      data:
        "Learner history, concept mastery, question metadata, previous exposure, correctness, time spent, target concepts, and product constraints.",
      modeling:
        "Scoring blends mastery gap, difficulty fit, prerequisite readiness, diversity, recency, and exploration/exploitation tradeoffs.",
      deployment:
        "The recommender can run behind a FastAPI endpoint and consume batch features from Spark-generated learner and question tables.",
      evaluation:
        "Offline checks include coverage, repetition, and difficulty distribution; online metrics include engagement, accuracy movement, and completion.",
      learnings:
        "The strongest lesson is that recommendation quality is a product problem as much as an algorithmic problem."
    }
  },
  {
    id: "edtech-rag-content-system",
    slug: "edtech-rag-content-intelligence-system",
    title: "EdTech LLM/RAG Content Intelligence System",
    subtitle:
      "RAG workflow for retrieving educational content and generating grounded explanations, hints, summaries, and metadata.",
    category: "LLM/RAG",
    status: "Portfolio Demo",
    featured: true,
    priority: 5,
    roleRelevance: 93,
    technicalDepth: 88,
    problem:
      "Content teams need faster workflows for explanations, hints, tags, and learning material without losing factual grounding or review control.",
    solution:
      "Designed ingestion, chunking, embeddings, vector retrieval, prompt templates, validation checks, and human review queues.",
    impact: [
      "Demonstrates modern AI engineering in a real education workflow.",
      "Shows how RAG can be grounded in approved curriculum content.",
      "Connects LLM output to review, evaluation, and product quality."
    ],
    metrics: ["Retrieval quality", "Grounded responses", "Prompt templates", "Review workflow"],
    stack: ["Python", "FastAPI", "Embeddings", "Vector DB", "RAG", "LLM"],
    skills: ["rag", "fastapi", "python", "ab-testing"],
    links: { caseStudy: caseStudyPath("edtech-rag-content-intelligence-system") },
    sections: {
      context:
        "Generative AI becomes useful for edtech only when it is grounded, reviewable, and integrated into real content operations.",
      architecture:
        "Approved content flows through ingestion, chunking, embeddings, vector retrieval, prompt orchestration, guardrails, and human review.",
      data:
        "Textbook snippets, question stems, explanations, concept metadata, learning objectives, prior hints, and reviewer decisions.",
      modeling:
        "The RAG workflow optimizes retrieval quality, context packing, prompt templates, answer validation, citation discipline, and rejection handling.",
      deployment:
        "A lightweight FastAPI service exposes retrieval and generation endpoints, while review data can be stored for iteration.",
      evaluation:
        "Evaluation focuses on grounding, hallucination rate, coverage, reviewer acceptance, correctness, and prompt regression checks.",
      learnings:
        "This proves Hitesh can use LLMs in production-minded workflows rather than treating them as novelty demos."
    }
  },
  {
    id: "concept-mastery-dashboard",
    slug: "concept-mastery-dashboard",
    title: "Concept Mastery Dashboard",
    subtitle:
      "Analytics dashboard that turns learner attempts into concept-level strengths, gaps, trends, and intervention signals.",
    category: "Product Analytics",
    status: "Production Experience",
    featured: true,
    priority: 6,
    roleRelevance: 90,
    technicalDepth: 84,
    problem:
      "Learners, teachers, and product teams need interpretable mastery insights instead of raw attempt logs or isolated scores.",
    solution:
      "Built a mastery analytics model with concept aggregation, trend scoring, gap identification, and report-ready summaries.",
    impact: [
      "Makes ML outputs explainable to non-technical users.",
      "Supports personalized remediation and teacher intervention.",
      "Highlights product analytics and dashboard thinking."
    ],
    metrics: ["Mastery score", "Weak concept clusters", "Trend movement", "Accuracy by difficulty"],
    stack: ["Python", "PySpark", "MongoDB", "Analytics", "Dashboards"],
    skills: ["knowledge-tracing", "graphs", "mongodb", "product-analytics", "feature-engineering", "pyspark"],
    links: { caseStudy: caseStudyPath("concept-mastery-dashboard") },
    sections: {
      context:
        "EdTech users need concise insight: what is strong, what is weak, what changed, and what action should come next.",
      architecture:
        "Attempt features feed concept aggregations, mastery scoring, trend computation, and dashboard/report APIs.",
      data:
        "Concept tags, attempt history, correctness, difficulty, time spent, prerequisite relationships, and benchmark cohorts.",
      modeling:
        "The system combines weighted accuracy, recency, difficulty adjustment, prerequisite influence, and uncertainty flags.",
      deployment:
        "Designed for batch refresh plus fast serving from document stores so product pages can load insights quickly.",
      evaluation:
        "Evaluation checks interpretability, stability, actionability, teacher acceptance, and downstream recommendation value.",
      learnings:
        "The dashboard is a recruiter-friendly proof of translating data into product decisions."
    }
  },
  {
    id: "auto-test-generation-system",
    slug: "auto-test-generation-system",
    title: "Auto Test Generation System",
    subtitle:
      "Blueprint for generating balanced tests from question banks using coverage, difficulty, competency, and quality constraints.",
    category: "EdTech AI",
    status: "Production Experience",
    featured: false,
    priority: 7,
    roleRelevance: 86,
    technicalDepth: 82,
    problem:
      "Teachers and platforms need test papers that match syllabus coverage, difficulty mix, quality thresholds, and time constraints.",
    solution:
      "Created a constraint-led generation workflow with candidate pools, blueprint targets, scoring, diversity, and review readiness.",
    impact: [
      "Shows algorithmic product thinking for education workflows.",
      "Balances automation with quality and human review.",
      "Connects search, ranking, constraints, and content intelligence."
    ],
    metrics: ["Coverage targets", "Difficulty balance", "Duplicate prevention", "Reviewer acceptance"],
    stack: ["Python", "Ranking", "RAG", "FastAPI", "MongoDB"],
    skills: ["rag", "search-ranking", "mongodb", "ab-testing", "python"],
    links: { caseStudy: caseStudyPath("auto-test-generation-system") },
    sections: {
      context:
        "Test generation is a high-value edtech workflow because quality, fairness, and coverage all matter.",
      architecture:
        "The system converts a blueprint into search queries, candidate pools, constraint scoring, assembly, validation, and review.",
      data:
        "Question metadata, syllabus coverage, concepts, competencies, difficulty, past usage, quality tags, and estimated solving time.",
      modeling:
        "Selection uses constraint satisfaction, ranking scores, diversity rules, and optional LLM-assisted explanation or tag checks.",
      deployment:
        "The generator can run as a service with saved drafts, audit trails, and reviewer feedback loops.",
      evaluation:
        "Quality is measured through blueprint fit, duplicate rate, difficulty distribution, reviewer edits, and student outcome consistency.",
      learnings:
        "This project demonstrates practical algorithm design with product constraints."
    }
  },
  {
    id: "score-rank-prediction",
    slug: "score-rank-prediction",
    title: "Score/Rank Prediction",
    subtitle:
      "Predictive modeling workflow for estimating exam outcomes from practice behavior, accuracy, difficulty, and readiness signals.",
    category: "Machine Learning",
    status: "Portfolio Demo",
    featured: false,
    priority: 8,
    roleRelevance: 84,
    technicalDepth: 80,
    problem:
      "Learners want to understand likely outcomes and the actions most likely to improve readiness before high-stakes exams.",
    solution:
      "Designed a feature and modeling workflow using practice history, difficulty-adjusted accuracy, recency, concept coverage, and calibration.",
    impact: [
      "Shows end-to-end predictive modeling.",
      "Links model output to actionable learning recommendations.",
      "Demonstrates evaluation discipline beyond raw accuracy."
    ],
    metrics: ["Calibration", "MAE/RMSE", "Rank bands", "Readiness signals"],
    stack: ["Python", "Scikit-learn", "Feature Engineering", "MLflow", "Analytics"],
    skills: ["python", "feature-engineering", "product-analytics", "mlops"],
    links: { caseStudy: caseStudyPath("score-rank-prediction") },
    sections: {
      context:
        "Exam platforms can help learners act earlier when prediction is paired with explainable readiness signals.",
      architecture:
        "Batch features feed train/evaluate pipelines, calibrated prediction outputs, and dashboard recommendations.",
      data:
        "Practice attempts, mock tests, time spent, question difficulty, concept coverage, recency, accuracy, and historical outcomes.",
      modeling:
        "Regression and classification models predict score bands while feature importance surfaces the drivers of readiness.",
      deployment:
        "The project is designed for reproducible notebooks, model tracking, and a lightweight API or dashboard demo.",
      evaluation:
        "Evaluation includes cross-validation, calibration, error by segment, feature drift, and usefulness of recommended actions.",
      learnings:
        "Prediction is most valuable when it is honest about uncertainty and tied to concrete next steps."
    }
  },
  {
    id: "ml-algorithm-project-lab",
    slug: "ml-algorithm-project-lab",
    title: "ML Algorithm Project Lab",
    subtitle:
      "A structured lab where each ML algorithm is learned through a practical project, public dataset, reproducible notebook, and deployable demo.",
    category: "ML Engineering",
    status: "In Progress",
    featured: true,
    priority: 9,
    roleRelevance: 82,
    technicalDepth: 78,
    problem:
      "Hiring teams need evidence of learning velocity, breadth, and the ability to turn algorithms into usable demos.",
    solution:
      "Built a roadmap that maps regression, classification, clustering, NLP, recommenders, graph ML, LLM/RAG, and MLOps topics to real project deliverables.",
    impact: [
      "Shows active upskilling and disciplined execution.",
      "Creates a reusable proof library for interviews.",
      "Makes algorithm knowledge concrete through products."
    ],
    metrics: ["Algorithm coverage", "Reproducible notebooks", "Deployable demos", "Documentation quality"],
    stack: ["Python", "Scikit-learn", "MLflow", "FastAPI", "Next.js"],
    skills: ["python", "mlops", "feature-engineering"],
    links: { caseStudy: caseStudyPath("ml-algorithm-project-lab") },
    sections: {
      context:
        "The lab turns learning into visible output by pairing each algorithm with a real-life problem and deployment path.",
      architecture:
        "Each project follows a repeatable template: dataset, baseline, feature work, model comparison, evaluation, demo, and write-up.",
      data:
        "Public datasets are selected for practical value across tabular, text, time-series, recommender, graph, and edtech use cases.",
      modeling:
        "The lab intentionally covers classic ML, NLP, recommenders, graph methods, LLM/RAG, and MLOps hygiene.",
      deployment:
        "High-signal projects become FastAPI or Next.js demos with clear documentation and recruiter-friendly summaries.",
      evaluation:
        "Each project lists metric choice, baselines, error analysis, and realistic limitations.",
      learnings:
        "This is the ongoing proof of range, momentum, and practical engineering discipline."
    }
  },
  {
    id: "school-ai-platform-architecture",
    slug: "school-ai-platform-architecture",
    title: "School AI Platform Architecture",
    subtitle:
      "End-to-end architecture for a school AI platform covering learner profiles, content intelligence, recommendations, search, and reporting.",
    category: "AI Platform Architecture",
    status: "Planned",
    featured: false,
    priority: 10,
    roleRelevance: 80,
    technicalDepth: 86,
    problem:
      "Schools need integrated AI workflows without stitching together disconnected dashboards, content tools, and analytics systems.",
    solution:
      "Designed a modular platform architecture with learner intelligence, content graph, search, recommendations, RAG, analytics, and admin workflows.",
    impact: [
      "Shows system design and product architecture thinking.",
      "Connects multiple portfolio strengths into one coherent platform.",
      "Useful for startup and senior IC conversations."
    ],
    metrics: ["Learner profile coverage", "Content graph quality", "Recommendation APIs", "Admin reporting"],
    stack: ["Next.js", "FastAPI", "MongoDB", "Elasticsearch", "PySpark", "RAG"],
    skills: ["recommendation-systems", "search-ranking", "fastapi", "mongodb", "rag"],
    links: { caseStudy: caseStudyPath("school-ai-platform-architecture") },
    sections: {
      context:
        "A credible school AI platform needs a data backbone, content intelligence, adaptive workflows, and transparent analytics.",
      architecture:
        "The design splits web UX, API services, learner-state store, content/search indexes, feature pipelines, RAG services, and reporting.",
      data:
        "Learner profiles, attendance-like engagement, attempts, content metadata, concept graphs, teacher actions, and generated content reviews.",
      modeling:
        "The platform combines recommendations, search relevance, mastery modeling, content generation, analytics, and monitoring.",
      deployment:
        "The first deployable slice uses Next.js, FastAPI, MongoDB, and hosted search/vector services, with PySpark for heavier batch jobs.",
      evaluation:
        "Evaluation covers reliability, response latency, feature freshness, learning signal quality, and human review outcomes.",
      learnings:
        "This case study shows how Hitesh thinks beyond isolated models toward production AI product systems."
    }
  }
];
