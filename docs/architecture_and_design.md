# 🚀 Freelance Job Aggregator AI - System Architecture & Design

This document outlines the end-to-end architecture, database schema, API design, UI/UX structure, and deployment strategy for the **Freelance Job Aggregator AI**, a production-ready application that aggregates freelance jobs and accelerates the application process using AI.

---

## 1. 🧱 System Architecture (Textual Diagram)

The system follows a modern microservices architecture built for scale, resilience, and real-time processing.

```text
[ Clients ]
   ├─ Mobile App (React Native / Expo)
   ├─ Web Dashboard (Next.js)
   └─ Chrome Extension (React)
        │
[ API Gateway / Load Balancer ] (Nginx / Cloudflare / AWS API Gateway)
        │
[ Service Layer ] (Containerized via Docker/Kubernetes)
   ├─ 👤 Core Backend Service (FastAPI) -> Auth, Users, Profiles, Applications
   ├─ 🕷️ Job Ingestion Engine (FastAPI + Celery/Airflow) -> Scrapers, API Fetchers, Deduplication
   ├─ 🤖 AI Engine Service (FastAPI + LangChain) -> Matching, Proposals, Resume Optimization
   └─ 🔔 Notification Service (Node.js/WebSockets) -> Push notifications, Real-time alerts
        │
[ Message Broker & Cache ] (Event-Driven Async Layer)
   ├─ RabbitMQ / Apache Kafka (Job queues, decoupled service communication)
   └─ Redis (Caching user sessions, rate limiting, frequent API responses)
        │
[ Data Layer ]
   ├─ 🗄️ Primary DB: PostgreSQL (Relational data: Users, Jobs, Applications)
   ├─ 📊 Data Warehouse: Snowflake (Analytics, historical trend processing)
   ├─ 🔎 Search Engine: Elasticsearch/Algolia (Fast text search on job titles/descriptions)
   └─ 🪣 Object Storage: AWS S3 (Resumes, Profile Pictures)
```

---

## 2. 📂 Folder Structure (Monorepo)

Using a monorepo (e.g., Turborepo) to manage shared types and easily coordinate frontend and backend microservices.

```bash
freelance-aggregator/
├── apps/
│   ├── mobile/                 # React Native / Expo app
│   ├── web/                    # Next.js web dashboard
│   └── extension/              # Chrome extension for 1-click apply
├── packages/
│   ├── ui-kit/                 # Shared UI components (React)
│   ├── config/                 # ESLint, Prettier, TypeScript configs
│   └── shared-types/           # Shared TypeScript interfaces for API contracts
├── services/
│   ├── core-api/               # Python/FastAPI - Auth, User, Jobs CRUD
│   ├── ingestion-worker/       # Python - Celery workers for Upwork/LinkedIn
│   ├── ai-engine/              # Python/FastAPI - LLM integrations
│   └── notification-api/       # Node.js - WebSockets / Push Notifications
├── infra/
│   ├── terraform/              # Infrastructure as Code (AWS/Azure)
│   ├── k8s/                    # Kubernetes manifests
│   └── docker-compose.yml      # Local development setup
└── .github/
    └── workflows/              # CI/CD pipelines
```

---

## 3. 🔌 API Design (RESTful + Async)

### Auth & User (Core Service)
- `POST /api/v1/auth/register` - Register user (Email/Password or OAuth)
- `POST /api/v1/auth/login` - Authenticate and get JWT
- `GET /api/v1/users/me` - Get current user profile
- `PUT /api/v1/users/me` - Update skills, hourly rate, sync resume (uploads to S3)

### Jobs (Core Service / Search Engine)
- `GET /api/v1/jobs` - Get Paginated jobs (Filters: budget, remote, skills)
- `GET /api/v1/jobs/recommended` - Get AI-ranked jobs based on user profile
- `GET /api/v1/jobs/{job_id}` - Get full job details and quality score
- `POST /api/v1/jobs/{job_id}/save` - Bookmark a job
- `POST /api/v1/jobs/{job_id}/track` - Add a job to the Application Tracker (Kanban)

### AI Features (AI Engine Service)
- `POST /api/v1/ai/proposal/generate`
  - Body: `{ "job_id": "123", "tone": "professional" }`
  - Returns: `{ "proposal_text": "...", "tips": ["Mention X project explicitly"] }`
- `POST /api/v1/ai/resume/optimize`
  - Body: `{ "resume_s3_url": "...", "target_job_id": "123" }`
  - Returns: `{ "score": 85, "suggestions": [...], "optimized_resume_url": "..." }`
- `POST /api/v1/ai/simulate-earnings`
  - Body: `{ "target_hours": 40, "skills": ["React"], "tier": "premium" }`
  - Returns: `{ "predicted_monthly": 4500, "confidence": 0.88 }`

---

## 4. 🗄️ Database Schema (PostgreSQL)

**Users Table**
- `id` (UUID, PK)
- `email` (String, Unique)
- `password_hash` (String)
- `subscription_tier` (Enum: FREE, PREMIUM)
- `created_at` (Timestamp)

**Profiles Table**
- `id` (UUID, PK)
- `user_id` (UUID, FK -> Users)
- `skills` (Array of Strings)
- `experience_level` (Enum: JUNIOR, MID, SENIOR, EXPERT)
- `resume_url` (String)
- `target_hourly_rate` (Float)

**Jobs Table**
- `id` (UUID, PK)
- `source_platform` (Enum: UPWORK, LINKEDIN, INDEED)
- `source_id` (String, Unique index per platform)
- `title` (String)
- `description` (Text)
- `budget_min` (Float)
- `budget_max` (Float)
- `required_skills` (Array of Strings)
- `posted_at` (Timestamp)
- `quality_score` (Float, calculated by AI)
- `is_active` (Boolean)

**Applications Table** (Tracker)
- `id` (UUID, PK)
- `user_id` (UUID, FK -> Users)
- `job_id` (UUID, FK -> Jobs)
- `status` (Enum: SAVED, APPLIED, INTERVIEWING, HIRED, REJECTED)
- `generated_proposal` (Text)
- `applied_at` (Timestamp)

---

## 5. 🎨 UI/UX Screen Designs (Description Level)

**Design System:** Dark Mode Default, Deep Purple/Neon Blue accents (Fintech/DevTool aesthetic), Inter or Outfit typography, Glassmorphism cards.

1. **Onboarding Flow:**
   - Step 1: "What do you do?" (Select roles: Dev, Design, Marketing).
   - Step 2: Extract skills instantly by uploading a Resume.
   - Step 3: Set availability and target earnings.
2. **Job Feed (AI-Ranked):**
   - Clean card UI. Each card shows: Title, Platform Logo (Upwork/LinkedIn), Time Ago, Budget, and a prominent **"92% Match"** badge in green.
   - Swipe gestures (Mobile): Swipe right to Save, Swipe left to dismiss.
3. **Job Detail Modal:**
   - Highlights required skills in Green (user has them) or Red (missing).
   - Displays **Job Quality Score** (e.g., "Safe - High Client Spending History").
   - Large floating Action Button: **"🚀 Generate AI Proposal"**.
4. **Draft Proposal Screen:**
   - Split screen (Web) or Tabbed (Mobile).
   - Shows the generated pitch. Includes a "Tone Slider" (Aggressive <-> Professional <-> Friendly).
   - One-click copy or auto-fill (via Chrome Extension).
5. **Analytics Dashboard:**
   - Chart 1: Applications vs. Responses (Funnel metric).
   - Chart 2: Earnings Simulator / Projected Income.
   - Sidebar: "Skills in Demand" (e.g., "If you learn Next.js, your matches increase by 24%").

---

## 6. 🤖 Sample AI Prompt Templates

**Prompt 1: Proposal Generator**
```text
You are an elite freelance {job_role}. Write a concise, professional, and highly persuasive proposal for the following job posting.

User Profile:
- Skills: {user_skills}
- Experience: {user_experience} years
- Portfolio Links: {user_portfolio}

Job Posting:
- Title: {job_title}
- Description: {job_description}

Rules:
1. Do NOT sound like an AI. Do not use words like "delve", "testament", or "tapestry".
2. Keep it under 150 words.
3. Hook the client in the first sentence by addressing their core problem.
4. Mention a relevant past experience.
5. End with a strong Call to Action.
```

**Prompt 2: Job Quality & Scam Detector**
```text
Analyze the following freelance job posting and score its quality from 0-100.
Identify potential red flags (scams, extremely low pay for required skills, vague scope).

Job Posting:
{job_description}

Output strictly in JSON format:
{
  "score": <0-100>,
  "flags": ["list of red flags"],
  "verdict": "Safe" | "Caution" | "Scam"
}
```

---

## 7. 🚀 Deployment Strategy

**Phase 1: CI/CD Pipeline (GitHub Actions)**
- **PR Stage:** Run backend Pytest, frontend Jest, Prettier/ESLint, and Docker build checks.
- **Merge Stage:** Trigger infrastructure updates via Terraform, build and push Docker images to Amazon ECR.

**Phase 2: Infrastructure (AWS/Vercel)**
- **Web Dashboard:** Deployed to Vercel (Next.js Edge Network).
- **Backend Services:** Hosted on AWS Elastic Container Service (ECS Fargate) to scale automatically based on CPU/Memory usage.
- **Job Ingestion:** AWS Lambda for scheduled cron jobs fetching APIs, or dedicated EC2 instances for heavy web scraping.
- **Database:** Amazon RDS for PostgreSQL (Multi-AZ for high availability).
- **Analytics:** Data piped from Postgres to Snowflake via AWS Kinesis or Fivetran nightly.

**Phase 3: Scalability & Queueing**
- When 10,000 jobs are ingested, they are pushed to **RabbitMQ**.
- Multiple Python worker nodes consume the queue to run the "AI Quality Score" and embedding generation without blocking the main API.

**Phase 4: Mobile Release**
- **Expo EAS (Expo Application Services):** Used for OTA (Over-The-Air) updates.
- Fastlane integrated with GitHub Actions to push automatically to Apple TestFlight and Google Play Console.
