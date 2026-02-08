# NaCCER Proposal System - Comprehensive Technical Documentation

## 1. Abstract
The NaCCER (National Centre for Coal and Energy Research) Proposal System is an automated, AI-driven platform designed to streamline the submission and evaluation of Research & Development (R&D) proposals in the energy sector. By implementing a microservices-based architecture and leveraging Zero-Shot Learning (ZSL) with Large Language Models (LLMs), the system provides objective, consistent, and instant feasibility analysis of grant proposals. This solution mitigates human bias, accelerates the review cycle, and ensures alignment with national coal utilization goals.

## 2. System Architecture

### 2.1 High-Level Design
The system follows a typical 3-Tier Architecture designed for scalability and maintainability:
1.  **Presentation Layer (Frontend)**: A responsive Single Page Application (SPA) built with React.js.
2.  **Application Layer (Backend)**: A high-performance RESTful API built with FastAPI (Python).
3.  **Data Layer (Storage)**: A relational database storage using SQLite (for development/portability) or PostgreSQL (production ready).

### 2.2 Tech Stack Details
*   **Frontend**:
    *   **Framework**: React.js (v18)
    *   **State Management**: React Hooks (useState, useEffect)
    *   **Routing**: React Router DOM (v6)
    *   **Styling**: Custom CSS3 variables with Coal-Industry specific color palette (Charcoal #292524, Ember Orange #F97316).
    *   **HTTP Client**: Native Fetch API for asynchronous backend communication.

*   **Backend**:
    *   **Framework**: FastAPI (v0.104) - Chosen for its high speed (Starlette) and automatic validation (Pydantic).
    *   **Concurrency**: Asynchronous Request Handling (`async`/`await`) to handle multiple concurrent evaluations.
    *   **ORM**: SQLAlchemy (v2.0) for database abstraction.
    *   **ML Integration**: Hugging Face `transformers` library.

### 2.3 Data Flow
1.  **Submission**: Researcher submits text-based proposal data (Title, Abstract, Technical Approach, Budget).
2.  **Validation**: Pydantic schemas validate input types, lengths, and required fields.
3.  **Preprocessing**: Backend sanitizes text and checks for duplicate submissions using sequence matching.
4.  **Inference**: Validated text is passed to the ML Engine which performs Zero-Shot Classification.
5.  **Persistence**: Results are stored atomically in the database directly linked to the proposal.
6.  **Response**: The UI receives the JSON response and renders the visualization dashboard.

## 3. Machine Learning Methodology

### 3.1 Model Architecture
Since labeled datasets for "Coal R&D Proposals" are non-existent, supervised learning was infeasible. We utilized **Zero-Shot Learning (ZSL)**.
*   **Model**: Facebook's BART-Large-MNLI (`facebook/bart-large-mnli`).
*   **Type**: Seq2Seq Model pre-trained on the Multi-Genre Natural Language Inference (MNLI) corpus.
*   **Mechanism**: The model treats the classification task as an "entailment" problem. It determines the probability that the premise (Proposal Text) entails the hypothesis (Evaluation Criteria Label).

### 3.2 Evaluation Matrix (The 6-Dimensions)
The system calculates a weighted composite score based on six distinct dimensions.

| Dimension | Weight | Hypothesis Template / Label | Purpose |
|-----------|--------|-----------------------------|---------|
| **1. Industry Relevance** | 30% | "This text is directly applicable to coal mining and power generation" | Ensures alignment with core mandates. |
| **2. Technical Feasibility** | 20% | "This technical approach is feasible and realistic" | Filters out theoretical or impossible sci-fi concepts. |
| **3. Financial Viability** | 15% | "This project is financially viable and cost-effective" | Checks for economic realism. |
| **4. Novelty** | 15% | "This represents a novel innovation in the sector" | Rewards innovation over repetition. |
| **5. Safety Compliance** | 10% | "This addresses mining safety and hazard prevention" | Critical for high-risk mining environments. |
| **6. Environmental Impact** | 10% | "This reduces environmental pollution and carbon footprint" | Aligns with sustainability goals. |

### 3.3 Novel Algorithms Implemented

#### A. Deterministic Pre-Screening (Keywords)
To save compute resources and reject obvious spam, a deterministic filter runs before the LLM.
*   **Logic**: Scans for 50+ ontology terms (e.g., "anthracite", "seam", "subsidence", "gasification").
*   **Action**: If keywords < 1, the proposal is auto-rejected (Relevance Score = 0).

#### B. Plagiarism & Duplication Detection
To prevent "idea recycling" or double-funding:
*   **Algorithm**: `difflib.SequenceMatcher` (computes similarity ratio relative to the total number of elements).
*   **Logic**:
    1.  Concatenate Title + Abstract of incoming proposal.
    2.  Compare against vector/text of all accepted proposals in DB.
    3.  If Similarity Ratio > 0.75 (75%):
        *   Trigger `PlagiarismFlag`.
        *   Apply `NoveltyPenalty`: $Score_{new} = Score_{original} - (Similarity * 40)$.

## 4. Database Schema Design (ERD)

The database is normalized to 3NF to ensure data integrity.

### 4.1 Entities
1.  **User**:
    *   `id` (PK), `email`, `password_hash` (Bcrypt), `institution`, `role` (Researcher/Reviewer).
2.  **Proposal**:
    *   `id` (PK), `user_id` (FK), `title`, `description`, `technical_approach`, `budget`, `duration`, `status` (Enum: PENDING, EVALUATED).
3.  **Evaluation**:
    *   `id` (PK), `proposal_id` (FK), `technical_score`, `financial_score`, `novelty_score`, `final_score`, `recommendation` (PASS/FAIL), `risk_assessment` (Text).

## 5. Security Implementation
*   **Authentication**: Stateless authentication using **JWT (JSON Web Tokens)**. Tokens are signed with a rigorous HS256 algorithm.
*   **Password Storage**: Passwords are **never** stored in plain text. We use `bcrypt` with automatic salting (work factor 12) for hashing.
*   **CORS Protection**: strict `Access-Control-Allow-Origin` policies to prevent unauthorized cross-origin requests.

## 6. Performance Optimization
*   **Asynchronous Processing**: The ML inference is CPU-intensive. By using Python's `asyncio` and running inference in a separate thread pool (via FastAPI's architecture), the API remains non-blocking, ensuring the dashboard remains responsive even during heavy load.
*   **React Optimization**: The frontend utilizes virtual DOM diffing and efficient state updates to render real-time changes without full page reloads.

## 7. Future Scope
*   **Fine-Tuning**: As the database grows, the accepted proposals can be used to fine-tune a smaller BERT model for faster, domain-specific inference.
*   **Multi-Modal Analysis**: Extending the system to analyze diagrams and chemical formulas using Vision Transformers (ViT).
