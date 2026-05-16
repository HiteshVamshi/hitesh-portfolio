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

export const skills: Skill[] = [
  {
    id: "pyspark",
    name: "PySpark",
    category: "Data Engineering",
    level: "Strong",
    proof:
      "Built large-scale edtech pipelines for question banks, user attempts, concept joins, window features, partitioning, broadcast joins, and skew handling.",
    projectIds: ["edtech-pyspark-pipeline", "adaptive-learning-engine", "concept-mastery-dashboard"]
  },
  {
    id: "python",
    name: "Python",
    category: "Machine Learning",
    level: "Strong",
    proof:
      "Used Python across ML pipelines, ranking logic, FastAPI services, analytics workflows, and algorithm prototypes.",
    projectIds: [
      "adaptive-learning-engine",
      "next-best-question-recommender",
      "score-rank-prediction",
      "ml-algorithm-project-lab"
    ]
  },
  {
    id: "knowledge-tracing",
    name: "Knowledge Tracing",
    category: "EdTech AI",
    level: "Strong",
    proof:
      "Worked on concept mastery, learner-state modeling, adaptive practice, next-question logic, and mastery reports.",
    projectIds: ["adaptive-learning-engine", "next-best-question-recommender", "concept-mastery-dashboard"]
  },
  {
    id: "recommendation-systems",
    name: "Recommendation Systems",
    category: "Search & Recommenders",
    level: "Strong",
    proof:
      "Designed candidate retrieval, mastery-aware scoring, diversity balancing, constraints, and feedback loops for practice recommendations.",
    projectIds: ["next-best-question-recommender", "adaptive-learning-engine", "school-ai-platform-architecture"]
  },
  {
    id: "search-ranking",
    name: "Search & Ranking",
    category: "Search & Recommenders",
    level: "Strong",
    proof:
      "Built search discovery workflows with indexing, autocomplete, filters, query normalization, ranking signals, and relevance metrics.",
    projectIds: ["search-ranking-autocomplete", "school-ai-platform-architecture"]
  },
  {
    id: "elasticsearch",
    name: "Elasticsearch / Solr",
    category: "Search & Recommenders",
    level: "Strong",
    proof:
      "Used search engine concepts for educational content retrieval, autocomplete, metadata filtering, and product search quality.",
    projectIds: ["search-ranking-autocomplete"]
  },
  {
    id: "rag",
    name: "LLM/RAG",
    category: "LLM/RAG",
    level: "Working",
    proof:
      "Built/researched retriever, prompt-engine, embedding, validation, and human review workflows for grounded educational content intelligence.",
    projectIds: ["edtech-rag-content-system", "auto-test-generation-system"]
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Backend",
    level: "Strong",
    proof:
      "Used FastAPI-style services for ML APIs, recommendation endpoints, RAG workflows, health checks, and contact/backend integration.",
    projectIds: [
      "next-best-question-recommender",
      "edtech-rag-content-system",
      "school-ai-platform-architecture"
    ]
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Backend",
    level: "Strong",
    proof:
      "Modeled flexible content, question metadata, learner state, report artifacts, and service-layer documents for edtech products.",
    projectIds: [
      "adaptive-learning-engine",
      "search-ranking-autocomplete",
      "concept-mastery-dashboard",
      "school-ai-platform-architecture"
    ]
  },
  {
    id: "product-analytics",
    name: "Product Analytics",
    category: "Analytics",
    level: "Strong",
    proof:
      "Connected ML features to product outcomes such as mastery growth, search success, practice completion, accuracy, and engagement.",
    projectIds: [
      "concept-mastery-dashboard",
      "search-ranking-autocomplete",
      "score-rank-prediction",
      "edtech-pyspark-pipeline"
    ]
  },
  {
    id: "ab-testing",
    name: "A/B Test Thinking",
    category: "Analytics",
    level: "Working",
    proof:
      "Designed evaluation plans around lift, engagement, search success, recommendation acceptance, and learning outcome proxies.",
    projectIds: ["next-best-question-recommender", "search-ranking-autocomplete", "auto-test-generation-system"]
  },
  {
    id: "graphs",
    name: "Concept Graphs",
    category: "EdTech AI",
    level: "Strong",
    proof:
      "Modeled prerequisite and concept relationships to propagate signals from attempts into mastery and recommendation decisions.",
    projectIds: ["adaptive-learning-engine", "concept-mastery-dashboard"]
  },
  {
    id: "feature-engineering",
    name: "Feature Engineering",
    category: "Machine Learning",
    level: "Strong",
    proof:
      "Created learner, concept, question, time-window, difficulty, correctness, and sequence features for analytics and ML systems.",
    projectIds: [
      "edtech-pyspark-pipeline",
      "score-rank-prediction",
      "adaptive-learning-engine",
      "concept-mastery-dashboard"
    ]
  },
  {
    id: "mlops",
    name: "MLflow / DVC",
    category: "Tools",
    level: "Learning",
    proof:
      "Portfolio lab includes reproducibility, experiment tracking, model comparison, and deployment hygiene for applied ML projects.",
    projectIds: ["ml-algorithm-project-lab", "score-rank-prediction"]
  }
];

export const skillCategories = Array.from(new Set(skills.map((skill) => skill.category)));
