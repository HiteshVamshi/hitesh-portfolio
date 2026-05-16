# 07 — Project Case Studies

## Case study writing formula

Each project must answer:

1. What problem did this solve?
2. Why is it valuable?
3. What data did it use?
4. What system/model was built?
5. What scale/complexity existed?
6. How was it evaluated?
7. What skills does it prove?
8. What would be improved next?

## Featured project 1 — Adaptive Learning & Knowledge Tracing Engine

### One-liner

Learner-state modeling system that uses question attempts, concept tags, and concept dependency graphs to estimate mastery and recommend next learning actions.

### Problem

Students answer questions across multiple concepts and difficulties. A correct/incorrect attempt on one concept can signal mastery or weakness across related concepts. The challenge is to update learner understanding over time and power adaptive practice.

### Data

- User attempts
- Question code
- Concept IDs
- Competencies
- Difficulty level
- Bloom level
- Correctness
- Time spent
- Concept dependency graph

### System

- Input attempt stream
- Feature pipeline
- Concept graph propagation
- Mastery update logic
- Recommendation service
- Dashboard/report output

### Skills proven

- EdTech AI
- Knowledge tracing
- Graph modeling
- Recommender systems
- Python
- PySpark
- Product ML
- Evaluation design

### Suggested visuals

- Concept graph diagram
- Learner mastery timeline
- Before/after recommendation flow
- API flow diagram

---

## Featured project 2 — Large-scale EdTech Data Pipeline with PySpark

### One-liner

Production-style PySpark pipeline for processing question banks and user attempt logs at scale for learner analytics and ML features.

### Problem

Edtech products need reliable data features from huge question and attempt datasets. Pipelines must handle joins, skew, partitions, and incremental processing.

### System

- Raw attempt ingestion
- Question metadata joins
- Concept/competency exploding
- Window aggregations
- User-level and concept-level features
- Output to analytics/model tables

### Skills proven

- PySpark
- Data modeling
- Window functions
- Joins
- Partitioning
- Broadcast/skew handling
- ETL design
- Data quality checks

### Suggested visuals

- DAG pipeline
- Partitioning strategy
- Data quality panel
- Feature store table sample

---

## Featured project 3 — Search, Autocomplete & Ranking System

### One-liner

Search and discovery system for educational content using Elasticsearch/Solr-style retrieval, ranking, autocomplete, and metadata filters.

### Problem

Students and teachers need to find the right question/content quickly across large content banks.

### System

- Ingestion/indexing
- Query normalization
- Autocomplete
- Filtering by exam, grade, subject, difficulty
- Ranking signals
- Evaluation using click/search metrics

### Skills proven

- Elasticsearch
- Solr
- Search relevance
- Ranking
- Autocomplete
- Data pipelines
- Product metrics

---

## Featured project 4 — Next Best Question Recommender

### One-liner

Recommendation engine that selects the next best question based on learner history, concept mastery, difficulty, and learning goals.

### Problem

Practice systems should not serve random questions. They should select questions that maximize learning while avoiding frustration.

### System

- Candidate retrieval
- Rule-based constraints
- Mastery-aware scoring
- Diversity balancing
- Difficulty calibration
- Feedback loop

### Skills proven

- Recommendation systems
- Ranking
- Knowledge tracing
- Product ML
- A/B test thinking
- EdTech data modeling

---

## Featured project 5 — EdTech LLM/RAG Content Intelligence System

### One-liner

RAG-based system for retrieving educational content and generating explanations, hints, summaries, or metadata with controlled prompts.

### Problem

Content teams need faster ways to generate/review explanations, hints, tags, and learning material while staying grounded in approved content.

### System

- Content ingestion
- Embedding generation
- Vector search
- Retriever
- Prompt engine
- Response validation
- Human review queue

### Skills proven

- LLM/RAG
- Embeddings
- Vector databases
- Prompt engineering
- FastAPI
- Evaluation
- EdTech content workflows

---

## Featured project 6 — ML Algorithm Project Lab

### One-liner

A structured project lab where each ML algorithm is learned through a real-life useful project with available datasets and deployable demos.

### Purpose

Shows continuous upskilling, practical learning, and breadth.

### Categories

- Regression
- Classification
- Clustering
- Time series
- Recommenders
- NLP
- Computer vision
- Graph ML
- LLM/RAG
- Agents
- MLOps
- EdTech AI projects

### Skills proven

- Learning velocity
- Breadth of ML
- Project execution
- Documentation
- Deployment
- Reproducibility
