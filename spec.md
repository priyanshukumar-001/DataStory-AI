# DataStory AI — Complete Antigravity Project Specification

## 1. Project Overview & Tech Stack

### Project Overview

Build a full-stack AI-powered **Data Analysis, Visualization, Storytelling, and Decision Intelligence Platform** called **DataStory AI**.

The platform must allow users to upload CSV and Excel datasets, automatically profile and validate the data, detect data-quality issues, perform statistical analysis, identify trends and anomalies, generate appropriate visualizations, and use AI to explain the findings in natural language.

The system must transform raw datasets into an evidence-based data story:

**Raw Data → Data Quality → Analysis → Visualization → Insights → Explanation → Story → Recommendations**

The platform must not behave as a simple AI chatbot or static dashboard. All numerical findings must be calculated from the actual uploaded dataset. AI should explain and organize computed results rather than inventing unsupported statistics.

Users must be able to create accounts, upload and manage datasets, run analyses, interact with generated dashboards, ask questions about their datasets using natural language, save analyses, generate data stories, and export reports.

The final application must be fully responsive, production-oriented, testable, secure, and deployable online.

---

## 2. Technology Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Zustand or equivalent lightweight state management
- Axios/fetch for API communication
- Recharts, Plotly, or Apache ECharts for interactive visualizations
- Lucide React for icons
- Responsive design for desktop, tablet, and mobile

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs
- express-validator
- Helmet
- CORS
- Morgan
- Compression
- Multer or equivalent secure upload middleware

### Data Analysis Engine

Use a dedicated Python analytics service where practical:

- Python
- Pandas
- NumPy
- SciPy
- scikit-learn

The analytics engine must perform deterministic calculations on the actual uploaded dataset.

### AI Integration

Support:

- OpenRouter as the preferred AI provider
- Google Gemini as a fallback provider

The AI layer may be used for:

- Insight explanation
- Natural-language dataset questions
- Data-story generation
- Recommendation generation
- Chart interpretation
- Anomaly explanation

The AI must never be treated as the source of truth for numerical calculations.

### Storage / Deployment

Recommended:

- GitHub — source code
- Vercel — frontend
- Render — backend / analytics service
- MongoDB Atlas — database

---

# 3. Core Product Workflow

The primary workflow must be:

**User Login → Upload Dataset → Validate File → Profile Dataset → Detect Data Quality Issues → Analyze Dataset → Generate Visualizations → Generate AI Insights → Generate Data Story → Ask Questions → Save Analysis → Generate Report**

---

# 4. Authentication

The authentication system must support:

- User registration
- User login
- User logout
- JWT-based authentication
- Protected routes
- `/api/auth/me`
- Password hashing using bcrypt
- Session persistence on the client
- Authentication error handling
- Duplicate email prevention
- Password validation

Users must only be able to access their own datasets, analyses, stories, and reports.

### Authentication API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Passwords must never be stored in plaintext.

---

# 5. Dataset Management

Users must be able to:

- Upload CSV files
- Upload XLSX/XLS files
- View uploaded datasets
- Search datasets
- Rename datasets
- View dataset metadata
- Delete datasets
- Re-analyze datasets
- Open previous analyses

### Supported file limits

The application should enforce configurable:

- Maximum file size
- Maximum row count
- Maximum column count

These limits must be defined through environment variables.

The backend must reject unsupported file types and malformed files.

---

# 6. Dataset Processing Pipeline

Every uploaded dataset must pass through:

```text
File Upload
    ↓
File Validation
    ↓
Secure Parsing
    ↓
Schema Detection
    ↓
Data Type Detection
    ↓
Data Profiling
    ↓
Missing Value Analysis
    ↓
Duplicate Detection
    ↓
Outlier Detection
    ↓
Statistical Analysis
    ↓
Visualization Recommendation
    ↓
AI Insight Generation
```

The original uploaded file must never be modified directly.

---

# 7. Automatic Data Profiling

After upload, the system must automatically generate a dataset profile.

The profile should include:

- Dataset name
- Number of rows
- Number of columns
- Column names
- Data types
- Numeric columns
- Categorical columns
- Date/time columns
- Missing values
- Duplicate rows
- Unique values
- Minimum
- Maximum
- Mean
- Median
- Standard deviation
- Cardinality
- Basic distributions

Example:

```text
Dataset: sales_2026.csv

Rows                 48,291
Columns                  14

Numeric Columns           8
Categorical Columns       5
Date Columns              1

Missing Values          2.8%
Duplicate Rows          0.4%

Date Range
Jan 2025 → Aug 2026
```

---

# 8. Data Quality Engine

The platform must automatically detect:

### Missing Values

- Missing count
- Missing percentage
- Columns affected

### Duplicate Records

- Duplicate row count
- Duplicate percentage

### Invalid Data

- Invalid dates
- Invalid numeric values
- Unexpected types
- Empty columns

### Outliers

Detect potential numerical outliers using appropriate statistical methods such as:

- IQR
- Z-score
- Robust statistical methods

The system must clearly label outliers as **potential anomalies**, not automatically treat them as errors.

### Data Quality Score

Generate an overall quality score:

```text
Data Quality

82 / 100

Missing Values       ⚠
Duplicates           ⚠
Invalid Values       ✓
Type Consistency     ✓
Outliers             ⚠
```

The score calculation must be deterministic and documented.

---

# 9. Statistical Analysis Engine

The analytics engine must calculate useful statistics based on detected column types.

### Numerical Analysis

Support:

- Mean
- Median
- Mode where applicable
- Minimum
- Maximum
- Range
- Standard deviation
- Variance
- Percentiles
- Distribution statistics

### Categorical Analysis

Support:

- Frequency
- Unique values
- Top categories
- Category proportions

### Relationship Analysis

Where applicable:

- Correlation
- Grouped aggregation
- Cross-tabulation
- Comparative statistics

### Time-Series Analysis

For datasets containing dates:

- Daily trends
- Weekly trends
- Monthly trends
- Yearly trends
- Growth rates
- Period-over-period comparisons

All calculations must originate from the analytics engine.

---

# 10. Automatic Visualization Engine

The platform must automatically recommend visualizations based on:

- Data types
- Number of variables
- Cardinality
- Time dimensions
- Aggregation requirements
- Analytical objective

Examples:

### Time + Numeric

→ Line chart

### Category + Numeric

→ Bar chart

### Two Numeric Variables

→ Scatter plot

### Category Distribution

→ Bar / appropriate proportion visualization

### Multiple Numeric Variables

→ Correlation visualization

The system must avoid inappropriate charts for high-cardinality data.

Charts must support:

- Tooltips
- Legends where useful
- Zoom where applicable
- Responsive sizing
- Filtering
- Export where practical

---

# 11. Insight Engine

The system must automatically identify meaningful patterns.

Possible insight categories:

- Trend
- Growth
- Decline
- Comparison
- Concentration
- Correlation
- Outlier
- Distribution
- Segment difference
- Time-based change

Each insight must contain:

```text
Insight
Evidence
Metric
Relevant columns
Confidence / support indicator
```

Example:

```text
Revenue increased by 18.4%.

Evidence:
Revenue in the latest period was ₹24.8L
compared with ₹20.9L in the previous period.

Primary contributing segment:
North Region
```

The application must avoid claiming causation unless the dataset genuinely supports causal inference.

Use language such as:

- "associated with"
- "correlated with"
- "appears to be driven by"
- "possible contributing factor"

when causality cannot be established.

---

# 12. AI Insight Generation

The AI layer must receive structured analytical results rather than blindly receiving raw data whenever possible.

Input to AI:

```text
Dataset metadata
Column definitions
Computed statistics
Detected trends
Detected anomalies
Relevant chart metadata
```

AI responsibilities:

- Explain findings
- Summarize important patterns
- Prioritize insights
- Generate human-readable explanations
- Suggest areas for investigation
- Build the data story

AI must not invent:

- Numbers
- Percentages
- Rows
- Trends
- Correlations
- Conclusions not present in analytical results

If there is insufficient evidence, the AI must explicitly state that.

---

# 13. Natural Language "Ask Your Data"

Users must be able to ask questions about their uploaded dataset.

Examples:

- "Which region generated the highest revenue?"
- "What was the revenue in March?"
- "Which product has the highest profit margin?"
- "Show me sales for the last six months."
- "Find unusual transactions."
- "Why did revenue decline in May?"
- "Compare North and South regions."

### Required Pipeline

```text
Natural Language Question
        ↓
Intent Detection
        ↓
Dataset Schema Retrieval
        ↓
Safe Query / Analysis Plan
        ↓
Deterministic Data Computation
        ↓
Result Validation
        ↓
Chart / Table Generation
        ↓
AI Explanation
```

The LLM must not directly fabricate database results.

For numerical questions, the system must execute a real computation against the dataset and then explain the result.

---

# 14. AI Query Safety

The natural-language analytics system must:

- Restrict operations to the selected dataset
- Validate generated operations
- Prevent arbitrary code execution
- Prevent arbitrary database queries
- Reject unsupported requests
- Handle ambiguous questions
- Clearly communicate when data is insufficient

Never execute arbitrary Python or JavaScript generated by the LLM without validation and sandboxing.

---

# 15. Data Story Engine

The platform must generate a structured story from the analysis.

### Story Structure

```text
1. Executive Summary

2. Dataset Overview

3. What Happened?

4. Major Trends

5. Key Drivers / Associations

6. Important Segments

7. Anomalies

8. Risks / Concerns

9. Recommended Investigation Areas

10. Conclusion
```

Example:

```text
Executive Summary

Revenue increased 18.4% during the
analyzed period.

The strongest growth was observed
in the North region.

However, profit margin declined,
indicating that revenue growth did
not translate proportionally into
profitability.
```

Every generated statement must be traceable to an analytical result.

---

# 16. "Why Did This Happen?" Analysis

Users must be able to click an insight and investigate contributing dimensions.

Example:

```text
Revenue Increased
        ↓
Region Analysis
        ↓
Product Analysis
        ↓
Customer Segment
        ↓
Quantity
        ↓
Average Order Value
        ↓
Potential Contributors
```

The system should identify statistical associations and supporting evidence.

It must not present correlation as proven causation.

---

# 17. Anomaly Detection

The system must detect unusual observations.

Possible anomaly types:

- Sudden increase
- Sudden decrease
- Unusual transaction
- Unusual category behavior
- Unexpected time-period behavior
- Statistical outlier

Example:

```text
ANOMALY DETECTED

March Revenue

Expected Range: ₹7.5L–₹9.1L
Observed: ₹14.7L

Deviation: Significant

Possible contributing segments:
North Region
Category A
Enterprise Customers
```

Users must be able to drill down into the records supporting the anomaly.

---

# 18. Dashboard

The dashboard must provide:

### Dataset Metrics

- Total datasets
- Total rows analyzed
- Total analyses
- Recent analyses

### Analysis Metrics

- Number of anomalies
- Data-quality average
- Recent trends

### Recent Activity

- Dataset uploaded
- Analysis completed
- Story generated
- Report generated

### AI Activity

- Recent insights
- Recent questions
- Recent generated stories

---

# 19. Dataset Explorer

Users must be able to inspect actual records.

Features:

- Paginated data table
- Column sorting
- Column filtering
- Search
- Row count
- Column information
- Missing-value highlighting
- Anomaly highlighting

The explorer must never load an unnecessarily large dataset into the browser at once.

Use server-side pagination or controlled data windows where appropriate.

---

# 20. Analysis Management

Users must be able to:

- Create analysis
- Open analysis
- Rename analysis
- Save analysis
- Re-run analysis
- Delete analysis
- Duplicate analysis
- View analysis history

Every analysis should preserve:

- Dataset reference
- Dataset version/hash where practical
- Analysis configuration
- Computed metrics
- Generated insights
- Visualization configuration
- Story
- Creation timestamp

---

# 21. Report Generation

Users must be able to generate a professional report.

Report structure:

```text
DataStory AI Report

1. Executive Summary
2. Dataset Information
3. Data Quality
4. Key Metrics
5. Trends
6. Visualizations
7. Insights
8. Anomalies
9. Recommendations
10. Methodology
```

The report should include the dataset name, analysis timestamp, charts, important metrics, and AI-generated explanations.

---

# 22. Frontend Pages

The application must use a clean, modern analytics/SaaS interface.

### `/`

Landing page.

Must contain:

- Product introduction
- Value proposition
- Example dashboard
- Feature highlights
- How it works
- CTA
- Responsive design

### `/login`

Login form.

### `/register`

Registration form.

### `/dashboard`

Main analytics dashboard.

### `/datasets`

Dataset list and management.

### `/datasets/upload`

Dataset upload interface.

### `/datasets/[id]`

Dataset profile and data explorer.

### `/analysis/[id]`

Full analysis dashboard.

Must contain:

- KPI cards
- Charts
- Data quality
- Insights
- Anomalies
- Filters
- Ask Your Data
- Story panel

### `/stories`

Saved data stories.

### `/stories/[id]`

Full data story.

### `/reports`

Generated reports.

### `/settings`

Profile and application settings.

---

# 23. Frontend UX Requirements

The frontend must include:

- Responsive UI
- Navigation
- Sidebar
- Breadcrumbs
- Forms
- Loading states
- Skeleton loaders
- Empty states
- Error states
- Toast notifications
- Confirmation dialogs
- Upload progress
- Analysis progress
- Responsive charts
- Accessible buttons and forms

Long-running analysis must display meaningful progress instead of appearing frozen.

Example:

```text
Analyzing Dataset...

✓ File validated
✓ Schema detected
✓ Data quality checked
✓ Statistics calculated
● Detecting anomalies
○ Generating insights
○ Building data story
```

---

# 24. Backend Architecture

Use a layered architecture.

```text
Routes
   ↓
Controllers
   ↓
Services
   ↓
Analytics / AI / Database
```

### Routes

Responsible for:

- HTTP routing
- Authentication middleware
- Input validation

### Controllers

Responsible only for:

- Parsing request
- Calling services
- Formatting response

Controllers must never contain large business-logic blocks.

Controllers must never directly perform database operations.

### Services

Business logic must live here:

- Auth service
- Dataset service
- Analysis service
- Analytics service
- AI service
- Story service
- Report service

---

# 25. Backend Modules

Recommended structure:

```text
backend/
└── src/
    ├── config/
    │   ├── env.ts
    │   └── db.ts
    │
    ├── routes/
    │   ├── authRoutes.ts
    │   ├── datasetRoutes.ts
    │   ├── analysisRoutes.ts
    │   ├── insightRoutes.ts
    │   ├── storyRoutes.ts
    │   └── reportRoutes.ts
    │
    ├── controllers/
    │   ├── authController.ts
    │   ├── datasetController.ts
    │   ├── analysisController.ts
    │   ├── storyController.ts
    │   └── reportController.ts
    │
    ├── services/
    │   ├── authService.ts
    │   ├── datasetService.ts
    │   ├── analysisService.ts
    │   ├── analyticsService.ts
    │   ├── aiService.ts
    │   ├── storyService.ts
    │   └── reportService.ts
    │
    ├── middleware/
    │   ├── auth.ts
    │   ├── validation.ts
    │   ├── upload.ts
    │   └── errorHandler.ts
    │
    ├── models/
    │   ├── User.ts
    │   ├── Dataset.ts
    │   ├── Analysis.ts
    │   ├── Insight.ts
    │   ├── Story.ts
    │   └── Report.ts
    │
    └── utils/
        ├── errors.ts
        ├── logger.ts
        └── validators.ts
```

---

# 26. Database Collections

### Users

```text
Users
├── name
├── email
├── password
├── createdAt
└── lastLogin
```

Password must use `select: false`.

---

### Datasets

```text
Datasets
├── owner
├── name
├── originalFileName
├── fileType
├── fileSize
├── rowCount
├── columnCount
├── schema
├── qualityScore
├── fileHash
├── storageReference
├── createdAt
└── updatedAt
```

---

### Analyses

```text
Analyses
├── owner
├── datasetId
├── status
├── configuration
├── datasetSnapshot
├── metrics
├── statistics
├── charts
├── anomalies
├── insights
├── startedAt
├── completedAt
└── error
```

Analysis status:

```text
PENDING
PROCESSING
COMPLETED
FAILED
```

---

### Stories

```text
Stories
├── owner
├── analysisId
├── title
├── executiveSummary
├── sections
├── recommendations
├── generatedBy
└── createdAt
```

---

### Reports

```text
Reports
├── owner
├── analysisId
├── storyId
├── format
├── fileReference
├── createdAt
└── status
```

---

### AIQueryHistory

```text
AIQueryHistory
├── owner
├── datasetId
├── analysisId
├── question
├── analysisPlan
├── computedResult
├── response
└── createdAt
```

---

# 27. Database Relationships

```text
User
 │
 ├──────< Dataset
 │
 ├──────< Analysis
 │
 ├──────< Story
 │
 ├──────< Report
 │
 └──────< AIQueryHistory

Dataset
 │
 └──────< Analysis
              │
              ├──────< Story
              │
              └──────< Report
```

Every child resource must verify ownership before access.

---

# 28. API Endpoints

## Health

`GET /api/health`

Returns:

- API status
- Database status
- AI provider status
- Analytics engine status

---

## Authentication

`POST /api/auth/register`

`POST /api/auth/login`

`POST /api/auth/logout`

`GET /api/auth/me`

---

## Datasets

`GET /api/datasets`

`POST /api/datasets/upload`

`GET /api/datasets/:id`

`PUT /api/datasets/:id`

`DELETE /api/datasets/:id`

`GET /api/datasets/:id/profile`

`GET /api/datasets/:id/rows`

---

## Analysis

`POST /api/analyses`

`GET /api/analyses`

`GET /api/analyses/:id`

`POST /api/analyses/:id/run`

`POST /api/analyses/:id/rerun`

`DELETE /api/analyses/:id`

---

## Insights

`GET /api/analyses/:id/insights`

`GET /api/analyses/:id/anomalies`

`GET /api/analyses/:id/charts`

---

## AI Questions

`POST /api/analyses/:id/ask`

`GET /api/analyses/:id/questions`

---

## Stories

`POST /api/analyses/:id/story`

`GET /api/stories`

`GET /api/stories/:id`

`PUT /api/stories/:id`

`DELETE /api/stories/:id`

---

## Reports

`POST /api/reports`

`GET /api/reports`

`GET /api/reports/:id`

`DELETE /api/reports/:id`

---

# 29. AI Provider Strategy

The AI service must support provider fallback.

Priority:

```text
OPENROUTER
    ↓
if unavailable
    ↓
GOOGLE GEMINI
    ↓
if unavailable
    ↓
Deterministic fallback
```

Environment variables:

```text
OPENROUTER_API_KEY
GEMINI_API_KEY
```

The application must never expose these values to the frontend.

If no AI provider is configured, the platform must still provide:

- Dataset profiling
- Statistical analysis
- Data quality analysis
- Visualization generation
- Basic deterministic insights

The application must remain functional without an AI API key.

---

# 30. AI Output Validation

Every AI response must be validated before being displayed.

AI-generated structured output should use a schema.

Reject malformed responses.

If AI produces unsupported claims or missing required fields:

```text
AI_OUTPUT_INVALID
```

The system should retry or fall back to a deterministic response.

---

# 31. Security Requirements

The application must:

- Hash passwords with bcrypt
- Use JWT securely
- Protect private routes
- Validate every request
- Restrict CORS to configured frontend URL
- Use Helmet
- Rate-limit authentication endpoints
- Validate file uploads
- Restrict file size
- Never expose environment variables
- Never log secrets
- Sanitize user-provided filenames
- Prevent path traversal
- Prevent arbitrary code execution
- Prevent arbitrary AI-generated query execution
- Verify resource ownership

Sensitive values must always come from `process.env`.

---

# 32. Environment Variables

Example:

```text
NODE_ENV=
PORT=
CLIENT_URL=

MONGODB_URI=

JWT_SECRET=
JWT_EXPIRES_IN=

OPENROUTER_API_KEY=
GEMINI_API_KEY=

MAX_FILE_SIZE_MB=
MAX_ROWS=
MAX_COLUMNS=

PYTHON_ANALYTICS_URL=
```

A `.env.example` file must contain variable names only.

Never commit `.env`.

---

# 33. Error Handling

The backend must use centralized error handling.

Errors should have:

```text
code
message
status
details
```

Examples:

```text
INVALID_FILE_TYPE
FILE_TOO_LARGE
INVALID_DATASET
DATASET_NOT_FOUND
ANALYSIS_NOT_FOUND
ANALYSIS_FAILED
AI_PROVIDER_UNAVAILABLE
AI_OUTPUT_INVALID
UNAUTHORIZED
FORBIDDEN
VALIDATION_ERROR
```

Frontend must display user-friendly messages.

Never expose internal stack traces in production.

---

# 34. Loading and Long-Running Jobs

Dataset analysis may take time.

The application should support asynchronous analysis where necessary.

Frontend should display:

```text
Uploading
    ↓
Processing
    ↓
Profiling
    ↓
Analyzing
    ↓
Generating Insights
    ↓
Building Story
    ↓
Completed
```

The user must be able to leave the analysis page and return later.

Analysis status must persist in the database.

---

# 35. Optional Real-Time Layer

If practical, use Socket.IO or Server-Sent Events for live analysis progress.

Events:

```text
analysis:started
analysis:profiling
analysis:quality
analysis:statistics
analysis:anomaly
analysis:insights
analysis:story
analysis:completed
analysis:failed
```

If real-time infrastructure is not available, use polling.

Real-time functionality must not be required for the core application to remain usable.

---

# 36. Dashboard Filtering

Analysis dashboard should support:

- Date filters
- Category filters
- Region filters where applicable
- Numeric range filters
- Search
- Reset filters

Filters must update relevant charts and metrics.

The application should avoid unnecessary recomputation when only frontend filtering is required.

---

# 37. Explainability

Every important insight should provide:

### Finding

What happened?

### Evidence

Which metric supports it?

### Context

Which columns/segments contributed?

### Interpretation

What does it mean?

### Recommendation

What should the user investigate next?

Example:

```text
Finding:
North region generated the highest revenue.

Evidence:
₹8.2L revenue.

Context:
North represented 33% of total revenue.

Interpretation:
North is the strongest revenue-producing region
in this dataset.

Recommended Investigation:
Review product and customer mix in North.
```

---

# 38. Project Folder Structure

```text
datastory-ai/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── store/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
│
├── backend/
│   ├── src/
│   └── package.json
│
├── analytics-engine/
│   ├── profiling/
│   ├── statistics/
│   ├── anomalies/
│   ├── visualization/
│   ├── insights/
│   └── requirements.txt
│
├── README.md
├── .gitignore
├── .env.example
└── LICENSE
```

---

# 39. Development Phases

## Phase 1 — Foundation

Build:

- Repository
- Frontend
- Backend
- Database
- Environment configuration
- Basic navigation
- Landing page

Verify application starts successfully.

---

## Phase 2 — Authentication

Build:

- Register
- Login
- Logout
- JWT
- Protected routes
- User session
- `/auth/me`

Test authentication before continuing.

---

## Phase 3 — Dataset Management

Build:

- Upload
- CSV parsing
- Excel parsing
- Validation
- Dataset storage
- Dataset listing
- Dataset deletion

---

## Phase 4 — Data Profiling

Build:

- Schema detection
- Type detection
- Missing values
- Duplicate detection
- Dataset statistics
- Data-quality score

---

## Phase 5 — Analytics Engine

Build:

- Statistical calculations
- Correlations
- Grouped analysis
- Time-series analysis
- Outlier detection
- Anomaly detection

All calculations must be deterministic.

---

## Phase 6 — Visualization Engine

Build:

- Automatic chart selection
- Interactive charts
- Filters
- Drill-down
- Data explorer

---

## Phase 7 — AI Integration

Build:

- OpenRouter provider
- Gemini fallback
- AI insight generation
- AI explanations
- AI recommendations
- Structured output validation

---

## Phase 8 — Ask Your Data

Build:

- Natural-language question interface
- Schema-aware analysis planning
- Safe computation
- Result validation
- Chart/table response
- AI explanation
- Query history

---

## Phase 9 — Data Story

Build:

- Executive summary
- Findings
- Trends
- Anomalies
- Explanations
- Recommendations
- Story editor
- Saved stories

---

## Phase 10 — Reports

Build:

- Report generation
- Report history
- Export
- Professional formatting

---

## Phase 11 — Security & Testing

Test:

- Authentication
- Authorization
- Upload validation
- API validation
- Database access
- AI failures
- Missing AI provider
- Malformed datasets
- Large datasets
- Invalid questions
- Error states

---

## Phase 12 — Deployment

Deploy:

```text
GitHub
   │
   ├──────────► Vercel
   │              │
   │              ▼
   │          Frontend
   │
   └──────────► Render
                  │
                  ├── Backend API
                  │
                  └── Analytics Service
                           │
                           ▼
                     MongoDB Atlas
```

Verify production environment variables and CORS configuration.

---

# 40. Testing Requirements

At minimum test:

### Authentication

- Valid signup
- Invalid signup
- Duplicate email
- Valid login
- Invalid login
- Protected route

### Dataset

- Valid CSV
- Valid XLSX
- Invalid file
- Empty file
- Oversized file
- Malformed data

### Analytics

- Numeric columns
- Categorical columns
- Date columns
- Missing values
- Duplicate values
- Outliers
- Empty datasets

### AI

- AI available
- AI unavailable
- Malformed AI response
- Ambiguous question
- Unsupported question

### Security

- Unauthorized dataset access
- Invalid JWT
- Cross-user resource access
- Malicious filename
- Oversized upload

---

# 41. Performance Requirements

The application must:

- Paginate large datasets
- Avoid loading full datasets into the browser
- Cache reusable analysis results where appropriate
- Avoid unnecessary AI calls
- Use asynchronous processing for expensive analysis
- Compress API responses where useful
- Display progress during long operations

---

# 42. README Requirements

The final README must contain:

## 1. Project Name

DataStory AI

## 2. Problem Statement

Explain the difficulty of converting raw datasets into meaningful insights and decisions.

## 3. Features

List all implemented core and advanced features.

## 4. Technology Stack

List:

- Frontend
- Backend
- Database
- Analytics engine
- AI provider
- Deployment

## 5. Architecture

Include system architecture diagram.

## 6. Screenshots

Include:

- Landing page
- Dashboard
- Upload page
- Dataset profile
- Analysis dashboard
- AI insights
- Ask Your Data
- Data Story
- Reports

## 7. Live Demo

Provide deployed Vercel URL.

## 8. Backend

Provide deployed backend/API URL.

## 9. Setup Instructions

Explain local development.

## 10. Environment Variables

List variable names without values.

## 11. API Documentation

Document major endpoints.

## 12. Testing

Explain testing strategy and results.

## 13. Security

Explain authentication, validation, secrets, and file-security practices.

---

# 43. GitHub Requirements

Repository must contain:

```text
datastory-ai/
├── frontend/
├── backend/
├── analytics-engine/
├── README.md
├── .gitignore
└── .env.example
```

Repository must NOT contain:

- `.env`
- API keys
- Database passwords
- JWT secrets
- Private credentials
- Uploaded user datasets unless intentionally included as public demo data

---

# 44. Demo Dataset

The application should include an optional **public synthetic/sample dataset** for first-time users.

Example:

**E-commerce Sales Dataset**

Columns:

```text
Order ID
Order Date
Region
Category
Product
Customer Segment
Quantity
Revenue
Cost
Profit
Discount
```

The sample dataset must be synthetic or appropriately licensed.

A new user should be able to click:

**Try Demo Dataset**

and immediately see the full DataStory AI workflow without uploading a file.

---

# 45. Final User Journey

The complete demonstration should be:

```text
Landing Page
      ↓
Register / Login
      ↓
Dashboard
      ↓
Upload CSV/XLSX
      ↓
Dataset Validation
      ↓
Data Quality Report
      ↓
Automatic Analysis
      ↓
Interactive Dashboard
      ↓
AI Insights
      ↓
Anomaly Detection
      ↓
Ask Your Data
      ↓
"Why did revenue change?"
      ↓
Evidence-based Analysis
      ↓
Generate Data Story
      ↓
Generate Report
      ↓
Save Analysis
```

---

# 46. Final Product Positioning

DataStory AI should be positioned as:

> **An AI-powered data intelligence platform that converts raw datasets into explainable insights, interactive visualizations, data stories, and actionable recommendations.**

It is NOT:

- A simple CSV viewer
- A static dashboard
- A generic chatbot
- A basic chart generator
- An LLM wrapper

The platform must combine:

**Data Engineering + Statistics + Visualization + AI + Natural Language Analytics + Explainability + Decision Support**

---

# 47. Antigravity Implementation Rules

The AI coding agent must follow these rules strictly:

1. Build the project phase by phase.
2. Do not generate the entire application blindly in one step.
3. Verify each phase before starting the next.
4. Keep frontend and backend separated.
5. Keep controllers thin.
6. Put business logic inside services.
7. Keep analytics calculations deterministic.
8. Never let the LLM directly become the source of numerical truth.
9. Validate AI structured output.
10. Never execute arbitrary AI-generated code.
11. Never expose API keys.
12. Read all secrets from environment variables.
13. Validate every upload.
14. Validate every API request.
15. Enforce resource ownership.
16. Never expose internal server errors to users.
17. Keep large datasets out of browser memory where unnecessary.
18. Use loading, empty, success, and error states.
19. Build responsive UI.
20. Do not use fake API responses in the final production implementation.
21. Do not hardcode fake analytics when a real dataset is available.
22. Use deterministic fallback behavior when AI providers are unavailable.
23. Maintain clear TypeScript types/interfaces.
24. Add comments only where they improve understanding.
25. Keep the architecture understandable enough for a student to explain in a viva.
26. After every development phase, report:

- files created
- files modified
- APIs added
- database changes
- features completed
- tests performed
- known issues
- next phase

---

# 48. Definition of Done

The project is considered complete only when:

- Authentication works
- Protected routes work
- CSV upload works
- Excel upload works
- Dataset validation works
- Dataset profiling works
- Data-quality analysis works
- Statistical analysis works
- Visualization generation works
- Anomaly detection works
- AI insights work
- AI fallback works
- Ask Your Data works
- Data Story generation works
- Reports work
- Database persistence works
- CRUD operations work
- Error handling works
- Loading states work
- Security checks are implemented
- Frontend is responsive
- Backend is deployed
- Frontend is deployed
- Database is connected
- GitHub repository is complete
- `.env` and secrets are excluded
- README is complete
- Sample/demo dataset works
- Production application has been tested
- The project can be explained end-to-end

---

# 49. Expected Final Experience

The final application should feel like a modern analytics product rather than a college CRUD application.

The user should be able to upload a dataset and see:

**What happened?**

→ **Why might it have happened?**

→ **Where did it happen?**

→ **What is unusual?**

→ **What evidence supports this?**

→ **What should I investigate next?**

The core product philosophy is:

> **Don't just show the data. Tell the user what the data means — and always show the evidence behind the story.**
