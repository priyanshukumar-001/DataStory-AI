# DataStory AI — AI-Powered Data Analysis & Storytelling Platform

> Transform raw CSV and Excel files into evidence-based visualizations, automated quality diagnostics, explainable AI insights, and executive decision stories.

![DataStory AI](https://img.shields.io/badge/DataStory_AI-v1.0.0-6366f1?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Embedded_Fallback-47A248?style=for-the-badge&logo=mongodb)

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Key Features](#-key-features)
3. [Architecture](#-architecture)
4. [Tech Stack](#-tech-stack)
5. [Prerequisites](#-prerequisites)
6. [Local Setup — Step by Step](#-local-setup--step-by-step)
7. [Environment Variables](#-environment-variables)
8. [Running the Application](#-running-the-application)
9. [API Reference](#-api-reference)
10. [Using the Demo Data](#-using-the-demo-data)
11. [Security Notes](#-security-notes)
12. [Project Structure](#-project-structure)

---

## 🚀 Project Overview

DataStory AI is a full-stack analytics intelligence platform. It accepts CSV/Excel datasets and automatically runs a deterministic analysis pipeline — computing descriptive statistics, Pearson correlations, IQR/Z-score anomaly detection, KPI aggregations, and smart chart recommendations. An AI narrative layer (OpenRouter → Gemini → rule-based fallback) converts all findings into human-readable insights and 10-part executive data stories.

**Works completely offline** — no AI API key is required. The deterministic fallback engine produces high-quality insights from pure mathematical computation.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| **Drag-and-drop Upload** | CSV + Excel (.xlsx, .xls) up to 25 MB |
| **100-Point Quality Score** | Missing data, duplicates, outliers, and consistency graded automatically |
| **Auto Visualizations** | 5+ Recharts auto-selected: line, bar, area, pie, scatter based on column types |
| **KPI Cards** | Total, average, growth metrics derived from primary numeric column |
| **Anomaly Detection** | IQR and Z-Score multi-method outlier identification |
| **AI Insights** | Evidence-grounded narratives (AI or rule-based) |
| **Ask Your Data** | Safe natural language query executor — zero hallucinations |
| **Data Stories** | 10-part executive narrative synthesis |
| **Reports** | Full intelligence briefs with recommendations |
| **Dark / Light Theme** | Persistent system-aware theme switching |
| **Zero-friction DB** | Embedded MongoDB Memory Server starts automatically if no MongoDB is running |

---

## 🏗 Architecture

```
┌──────────────────────────────────────────────────┐
│               Browser Client                      │
│  Next.js 16 + React 19 + Tailwind + Framer Motion │
│           (http://localhost:3000)                  │
└─────────────────────┬────────────────────────────┘
                      │ REST API (Axios)
┌─────────────────────▼────────────────────────────┐
│            Express.js Backend API                  │
│    Node.js + TypeScript + JWT + Multer             │
│           (http://localhost:5000)                  │
│                                                    │
│  ┌──────────────────────────────────┐             │
│  │   Deterministic Analytics Engine  │             │
│  │  dataProfiler → stats → anomaly   │             │
│  │  → chartRecommender → queryPlanner│             │
│  └──────────────────────────────────┘             │
│                                                    │
│  ┌──────────────────────────────────┐             │
│  │       AI Service Cascade          │             │
│  │  OpenRouter → Gemini → Fallback   │             │
│  └──────────────────────────────────┘             │
└─────────────────────┬────────────────────────────┘
                      │ Mongoose ODM
┌─────────────────────▼────────────────────────────┐
│         MongoDB (or embedded in-memory)            │
│   Auto-starts MongoMemoryServer if URI fails       │
└──────────────────────────────────────────────────┘

Optional Sidecar:
┌──────────────────────────────────────────────────┐
│        Python FastAPI Analytics Engine             │
│     pandas + scipy + scikit-learn                  │
│           (http://localhost:8000)                  │
└──────────────────────────────────────────────────┘
```

---

## 🛠 Tech Stack

### Frontend
- **Next.js 16** (App Router, TypeScript)
- **React 19** with Zustand (state management)
- **Tailwind CSS v4** (utility-first styling)
- **Framer Motion** (animations)
- **Recharts** (interactive data visualization)
- **Lucide React** (icon system)
- **Axios** (HTTP client)

### Backend
- **Node.js + Express.js** (REST API)
- **TypeScript** (type safety)
- **Mongoose + MongoDB** (data persistence)
- **mongodb-memory-server** (zero-setup fallback DB)
- **Multer** (file upload handling)
- **jsonwebtoken + bcryptjs** (auth)
- **csv-parse + xlsx** (file parsing)
- **Helmet + express-rate-limit** (security)

### Python Analytics Engine *(Optional Sidecar)*
- **FastAPI** + **uvicorn**
- **pandas + scipy + scikit-learn**

---

## 📦 Prerequisites

Make sure the following are installed **before** you start:

| Tool | Minimum Version | Check |
|---|---|---|
| **Node.js** | v18+ | `node --version` |
| **npm** | v9+ | `npm --version` |
| **Python** | 3.9+ | `python --version` *(optional, for Python engine)* |
| **MongoDB** | Any | **Not required** — embedded DB starts automatically |
| **Git** | Any | For cloning |

> **No MongoDB installation required!** The backend automatically starts an embedded in-memory MongoDB if it cannot reach the configured URI.

---

## 🖥 Local Setup — Step by Step

### Step 1 — Clone the repository

```bash
git clone <your-repo-url> datastory-ai
cd datastory-ai
```

---

### Step 2 — Install backend dependencies

```bash
cd backend
npm install
cd ..
```

---

### Step 3 — Install frontend dependencies

```bash
cd frontend
npm install
cd ..
```

---

### Step 4 — Create environment files

**Backend** — create `backend/.env`:
```bash
# Windows PowerShell:
Copy-Item backend\.env.example backend\.env

# macOS/Linux:
cp backend/.env.example backend/.env
```

**Frontend** — create `frontend/.env.local`:
```bash
# Windows PowerShell:
'NEXT_PUBLIC_API_URL=http://localhost:5000/api' | Out-File -FilePath frontend\.env.local -Encoding utf8

# macOS/Linux:
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > frontend/.env.local
```

> **The `.env` and `.env.local` files are already created for you** if you pulled from this repository.

---

### Step 5 *(Optional)* — Add AI API Keys

Open `backend/.env` and fill in one or both:
```env
# Get a free key at https://openrouter.ai
OPENROUTER_API_KEY=sk-or-...

# Get a free key at https://aistudio.google.com
GEMINI_API_KEY=AIza...
```

> **This step is entirely optional.** Without keys, the deterministic rule engine generates high-quality insights automatically.

---

### Step 6 *(Optional)* — Set up Python Analytics Engine

```bash
cd analytics-engine
python -m venv venv

# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```

---

### Step 7 — Verify everything is ready

```bash
# From root directory:
cd backend && npm run build && cd ..
```

You should see no errors.

---

## 🚦 Running the Application

### Option A — Run both services with one command (Recommended)

From the **root** directory:

```bash
npm install          # installs concurrently
npm run dev          # starts backend + frontend simultaneously
```

You'll see:
- `backend` logs in **blue**
- `frontend` logs in **magenta**

---

### Option B — Run each service separately (Two terminals)

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```
→ API server starts at `http://localhost:5000`
→ Health check: `http://localhost:5000/api/health`

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```
→ UI starts at `http://localhost:3000`

---

### ✅ Startup confirmation

When the backend starts you'll see:
```
========================================================
  DataStory AI Backend Server running on port 5000
  Environment: development
  Health Check: http://localhost:5000/api/health
========================================================
```

And either:
- `MongoDB Connected successfully` — if MongoDB is running locally
- `Connected to embedded in-memory MongoDB` — **automatic zero-setup fallback**

Open `http://localhost:3000` to access the application.

---

## 🔐 Environment Variables

### `backend/.env`

| Variable | Default | Required | Description |
|---|---|---|---|
| `PORT` | `5000` | No | Backend port |
| `NODE_ENV` | `development` | No | Environment |
| `CLIENT_URL` | `http://localhost:3000` | No | Frontend origin for CORS |
| `MONGODB_URI` | `mongodb://localhost:27017/datastory_ai` | No | MongoDB connection URI. Falls back to in-memory if unavailable |
| `JWT_SECRET` | *(default dev key)* | **Production: Yes** | JWT signing secret |
| `JWT_EXPIRES_IN` | `7d` | No | Token lifetime |
| `OPENROUTER_API_KEY` | *(empty)* | No | OpenRouter AI (Tier 1 AI provider) |
| `OPENROUTER_MODEL` | `anthropic/claude-3.5-sonnet` | No | OpenRouter model |
| `GEMINI_API_KEY` | *(empty)* | No | Google Gemini AI (Tier 2 AI provider) |
| `GEMINI_MODEL` | `gemini-1.5-flash` | No | Gemini model |
| `MAX_FILE_SIZE_MB` | `25` | No | Maximum upload size |
| `MAX_ROWS` | `100000` | No | Max rows processed |
| `PYTHON_ANALYTICS_URL` | `http://localhost:8000` | No | Python sidecar URL |

### `frontend/.env.local`

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api` | Backend API base URL |

---

## 📡 API Reference

All endpoints require `Authorization: Bearer <token>` header except `/auth/*` and `/health`.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register new analyst account |
| `POST` | `/api/auth/login` | Login and receive JWT |
| `GET` | `/api/auth/me` | Get current user profile |

### Datasets

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/datasets` | Upload CSV/XLSX file (multipart/form-data) |
| `GET` | `/api/datasets` | List all user datasets |
| `GET` | `/api/datasets/:id` | Get dataset with profile and quality score |
| `GET` | `/api/datasets/:id/rows` | Get paginated raw rows |
| `DELETE` | `/api/datasets/:id` | Delete dataset |

### Analyses

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/analyses` | Run full analysis on a dataset |
| `GET` | `/api/analyses` | List all analyses |
| `GET` | `/api/analyses/:id` | Get complete analysis (KPIs, charts, insights, anomalies) |
| `POST` | `/api/analyses/:id/rerun` | Recalculate analysis |
| `POST` | `/api/analyses/:id/ask` | Ask Your Data — NL query |
| `GET` | `/api/analyses/:id/questions` | Query history |
| `DELETE` | `/api/analyses/:id` | Delete analysis |

### Stories

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/stories` | Generate data story from analysis |
| `GET` | `/api/stories` | List all stories |
| `GET` | `/api/stories/:id` | Get full story |
| `DELETE` | `/api/stories/:id` | Delete story |

### Reports

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/reports` | Generate executive report from analysis |
| `GET` | `/api/reports` | List all reports |
| `GET` | `/api/reports/:id` | Get full report |
| `DELETE` | `/api/reports/:id` | Delete report |

### Health

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | System health: DB status, AI provider config, engine status |

---

## 📊 Using the Demo Data

A pre-packaged 60-row synthetic e-commerce dataset is included at:
- `backend/sample_data/sample_ecommerce.csv`
- `frontend/public/sample_ecommerce.csv`

**Quick Demo Steps:**
1. Open `http://localhost:3000`
2. Click **Get Started** → Register (or use any email/password)
3. Go to **Datasets** → **Upload Dataset**
4. Drop `sample_ecommerce.csv` or click the sample download link on the page
5. Wait for profiling → View quality score and column analysis
6. Click **Run Full Analysis**
7. Explore KPI cards, charts, insights, and anomalies
8. Click **Generate Data Story** → Read the 10-part executive narrative
9. Click **Generate Report** → View/print the executive brief

---

## 🔒 Security Notes

- **Passwords** are hashed with bcrypt (12 salt rounds)
- **JWTs** expire after 7 days and are validated on every request
- **File uploads** are validated by extension + MIME type, size-limited to 25 MB
- **Rate limiting** protects auth routes (20 requests/15 min)
- **SQL/NoSQL injection** is prevented — all queries use Mongoose ODM with typed schemas
- **AI Safety** — AI models receive only pre-computed numbers, never raw data rows. AI cannot fabricate statistics
- **CORS** is configured to allow only `localhost` origins in development

---

## 📁 Project Structure

```
datastory-ai/
├── backend/                    # Express.js + TypeScript API
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.ts           # MongoDB + in-memory fallback
│   │   │   └── env.ts          # Typed environment config
│   │   ├── controllers/        # Request handlers (thin layer)
│   │   ├── middleware/
│   │   │   ├── auth.ts         # JWT authentication
│   │   │   ├── upload.ts       # Multer file security
│   │   │   ├── validation.ts   # express-validator runner
│   │   │   ├── errorHandler.ts # Centralized error handling
│   │   │   └── rateLimiter.ts  # Auth rate limiter
│   │   ├── models/             # Mongoose schemas
│   │   ├── routes/             # Express route definitions
│   │   ├── services/           # Business logic layer
│   │   │   ├── aiService.ts    # OpenRouter → Gemini → Fallback
│   │   │   ├── analysisService.ts
│   │   │   ├── datasetService.ts
│   │   │   ├── storyService.ts
│   │   │   └── reportService.ts
│   │   ├── utils/
│   │   │   ├── dataProfiler.ts       # CSV/XLSX parsing, quality score
│   │   │   ├── deterministicStats.ts # Mean, std, correlation, breakdowns
│   │   │   ├── anomalyDetector.ts    # IQR + Z-score outlier detection
│   │   │   ├── chartRecommender.ts   # Auto chart type selection
│   │   │   ├── queryPlanner.ts       # NL→SQL-safe query executor
│   │   │   ├── errors.ts
│   │   │   └── logger.ts
│   │   └── server.ts           # App entry point
│   ├── sample_data/
│   │   └── sample_ecommerce.csv
│   ├── .env                    # Local dev environment (git-ignored)
│   ├── .env.example
│   └── package.json
│
├── frontend/                   # Next.js 16 App Router
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx          # Root layout with Navbar
│   │   │   ├── page.tsx            # Landing page
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   ├── dashboard/page.tsx  # Analysis management
│   │   │   ├── datasets/
│   │   │   │   ├── page.tsx        # Dataset list
│   │   │   │   ├── upload/page.tsx # Upload flow
│   │   │   │   └── [id]/page.tsx   # Dataset profile + explorer
│   │   │   ├── analysis/
│   │   │   │   └── [id]/page.tsx   # Full analysis dashboard
│   │   │   ├── stories/
│   │   │   │   ├── page.tsx        # Stories list
│   │   │   │   └── [id]/page.tsx   # Story viewer
│   │   │   ├── reports/
│   │   │   │   ├── page.tsx        # Reports list
│   │   │   │   └── [id]/page.tsx   # Report viewer
│   │   │   ├── settings/page.tsx   # Theme + provider status
│   │   │   └── globals.css         # Dark/light design tokens
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   ├── KPICard.tsx
│   │   │   ├── ChartRenderer.tsx
│   │   │   ├── QualityScoreGauge.tsx
│   │   │   ├── AnomalyCard.tsx
│   │   │   ├── InsightCard.tsx
│   │   │   ├── AskDataConsole.tsx
│   │   │   ├── DataExplorerTable.tsx
│   │   │   ├── StoryViewer.tsx
│   │   │   └── ReportViewer.tsx
│   │   ├── services/
│   │   │   └── api.ts              # Axios client + interceptors
│   │   ├── store/
│   │   │   ├── themeStore.ts       # Dark/light persistence
│   │   │   ├── authStore.ts        # Auth state + demo login
│   │   │   ├── datasetStore.ts
│   │   │   └── analysisStore.ts
│   │   └── types/index.ts          # Shared TypeScript interfaces
│   ├── public/
│   │   └── sample_ecommerce.csv
│   ├── .env.local                  # Frontend env (git-ignored)
│   └── package.json
│
├── analytics-engine/           # Python FastAPI sidecar (optional)
│   ├── app.py
│   ├── profiling/profiler.py
│   ├── statistics/stats_engine.py
│   ├── anomalies/anomaly_engine.py
│   └── requirements.txt
│
├── package.json                # Root: concurrent dev runner
├── .gitignore
├── .env.example                # Root env template
└── README.md
```

---

## 🆘 Troubleshooting

**Port already in use:**
```bash
# Kill port 5000
npx kill-port 5000
# Kill port 3000
npx kill-port 3000
```

**Frontend can't reach backend:**
- Check `frontend/.env.local` has `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
- Confirm backend is running: `curl http://localhost:5000/api/health`

**MongoDB connection warning (not an error):**
- The warning `Could not connect to MongoDB URI` is expected when no local MongoDB is installed
- The system automatically falls back to in-memory MongoDB — this is fine for development

**Analysis takes a long time:**
- Large files (>10,000 rows) take 5–15 seconds — this is expected
- Progress is shown via status polling

**Excel files not parsing:**
- Ensure the `.xlsx` file is not password-protected
- Files must have data starting in Row 1 with column headers

---

*Built with ❤️ using the DataStory AI spec — an AI-powered analytics intelligence platform.*
#   D a t a S t o r y - A I  
 