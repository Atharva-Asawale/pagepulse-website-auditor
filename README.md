# PagePulse — Full-Stack Website & SEO Auditor

PagePulse is a full-stack web application built for the Digital Heroes internship assignment. Given a URL, it fetches the page, parses the HTML, and returns a structured report covering HTTP status, response time, title and meta tags, heading structure, image accessibility, word count, and a deterministic SEO score with recommendations. The backend is a Node.js/Express API; the frontend is a React/Vite single-page app.

---

## 🔗 Live Demo

| Layer | URL |
|---|---|
| **Frontend** | _Deployed URL will appear here after deployment_ |
| **Backend API** | _Deployed API URL will appear here after deployment_ |

---

## 📸 Screenshots

> Screenshots will be captured and added here once the application is deployed. Planned captures: the empty homepage state, an audit result for a real domain, and the SEO score card with recommendations.

---

## 🌟 Key Features

- **Instant URL Diagnostics:** Audits any HTTP/HTTPS website URL in milliseconds.
- **Deterministic 0-100 SEO Score:** Rule-based algorithm allocating exact points across 5 essential technical SEO pillars (Title tag, Meta description, Single H1 tag, 100% Image ALT coverage, and Word count > 300).
- **Smart Recommendations:** Generates context-aware, actionable advice directly from DOM analysis.
- **9 Comprehensive Metric Cards:**
  1. HTTP Status Code
  2. Response Time (latency in ms)
  3. Content-Type MIME Header
  4. Word Count
  5. Character Count
  6. Scan Timestamp
  7. Favicon Resolution
  8. Hostname Extraction
  9. H1 Heading & Missing ALT Image Counts
- **Action Toolbar:** One-click **Copy JSON Response**, **Download JSON Report**, and **Visit Website** links.
- **Recent Scans (Local Storage):** Maintains the last 3 audited URLs in browser storage with instant re-scan capabilities.
- **Robust Error Handling:** Zero backend crashes with structured, user-friendly JSON error responses for invalid URLs, DNS failures, timeouts, 404s/500s, and non-HTML content types.
- **Dark Mode UI:** Dark-themed layout with a responsive grid, keyboard-accessible controls, animated loading skeleton, and colour-coded metric cards.

---

## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js (v18+)
- **Framework:** Express.js
- **HTTP Client:** Axios (configured with 10s timeouts, redirect limits, & custom user agents)
- **HTML Parser:** Cheerio
- **CORS & Middleware:** Express JSON parser & CORS configuration
- **Testing:** Jest & Supertest

### Frontend
- **Framework:** React 18 & Vite
- **Styling:** Tailwind CSS (dark palette, glassmorphism cards, responsive grid)
- **Icons:** Lucide React
- **HTTP Client:** Axios
- **State & Storage:** React Hooks & Web LocalStorage API

---

## 📁 Project Structure

```
PagePulse/
├── backend/
│   ├── package.json
│   └── src/
│       ├── controllers/
│       │   └── auditController.js    # Express controller & try-catch error safety
│       ├── services/
│       │   └── auditService.js       # Axios URL fetcher, timeout & redirect logic
│       ├── validators/
│       │   └── urlValidator.js       # URL format & protocol validation
│       ├── utils/
│       │   ├── htmlParser.js         # Cheerio DOM extractor (Title, Meta, H1, Alt, Words)
│       │   └── seoCalculator.js      # Deterministic 0-100 SEO scoring & recommendations
│       ├── routes/
│       │   └── auditRoutes.js        # Express router mapping POST /api/audit
│       ├── tests/
│       │   └── audit.test.js         # Jest & Supertest automated test suite
│       └── index.js                  # Main server entry point
├── frontend/
│   ├── index.html                    # SEO optimized template with meta description
│   ├── vite.config.js                # Vite build config with API proxying
│   ├── tailwind.config.js            # Tailwind color & font configuration
│   ├── package.json
│   └── src/
│       ├── components/
│       │   ├── Header.jsx            # Navigation header with logo and tagline
│       │   ├── Footer.jsx            # Mandatory footer linking to Digital Heroes
│       │   ├── SearchBar.jsx         # URL input box with clear action
│       │   ├── RecentScans.jsx       # Last 3 URLs from LocalStorage
│       │   ├── SEOScoreCard.jsx      # Visual 0-100 score gauge & grade badge
│       │   ├── RecommendationsCard.jsx # Smart SEO recommendations list
│       │   ├── MetricCard.jsx        # Stat card component
│       │   ├── ResultGrid.jsx        # Grid displaying all 9 technical metrics
│       │   ├── LoadingSkeleton.jsx   # Animated loader during backend scans
│       │   ├── ErrorAlert.jsx        # User-friendly error alert box
│       │   └── EmptyState.jsx        # Interactive feature cards & sample URLs
│       ├── services/
│       │   └── api.js                # Axios HTTP client connecting to backend
│       ├── utils/
│       │   └── storage.js            # LocalStorage helper (capped at 3 items)
│       ├── pages/
│       │   └── Home.jsx              # Main dashboard page
│       ├── index.css                 # Global CSS & scrollbar styling
│       └── main.jsx                 # React root entry point
└── README.md
```

---

## ⚡ API Reference

### Audit Endpoint

`POST /api/audit`

#### Request Body
```json
{
  "url": "https://example.com"
}
```

#### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "url": "https://example.com/",
    "hostname": "example.com",
    "scannedAt": "2026-07-24T20:30:00.000Z",
    "httpStatus": 200,
    "responseTime": 243,
    "contentType": "text/html; charset=UTF-8",
    "title": "Example Domain",
    "metaDescription": "",
    "h1Count": 1,
    "missingAltImages": 0,
    "wordCount": 1342,
    "characterCount": 8613,
    "favicon": "https://example.com/favicon.ico",
    "seoScore": 80,
    "seoGrade": "Good",
    "recommendations": [
      "Meta description is missing. Search engines use this snippet in search results to drive user click-through rates."
    ]
  }
}
```

#### Error Response (`400 / 404 / 415 / 504`)
```json
{
  "success": false,
  "message": "DNS resolution failed for hostname \"invalid-domain-12345.org\". Check domain spelling or server availability."
}
```

---

### Why POST instead of GET for `/api/audit`?

A `GET` request would require passing the target URL as a query parameter (e.g. `?url=https://example.com`), which causes encoding issues with complex URLs, hits browser and server URL-length limits, and may be logged in plain text in server access logs. Using `POST` with a JSON body avoids all of these problems, keeps the interface explicit, and makes it straightforward to extend the payload in the future (e.g. adding options such as `followRedirects`, `timeout`, or `userAgent`).

---

## 📋 Assumptions

A few practical decisions were made during development that are worth stating clearly:

- Only publicly accessible HTTP/HTTPS pages are supported. Pages behind authentication or paywalls will fail at the fetch stage.
- JavaScript-rendered content is not executed. The audit works on the raw HTML returned by the server, so SPAs that render entirely client-side will return limited metadata.
- The SEO score is intentionally rule-based and self-contained rather than relying on an external API. This keeps the tool offline-capable and makes the scoring logic transparent.
- HTTP redirects are followed automatically, up to a reasonable limit configured in Axios. The final resolved URL is what gets audited.
- Word count is derived from visible text nodes in the body. Short boilerplate pages (fewer than 300 words) are flagged in the SEO recommendations.

---

## 🤖 AI Usage

AI tools — specifically ChatGPT and Antigravity (Google DeepMind's coding assistant) — were used during this project for brainstorming the initial architecture, reviewing code for obvious mistakes, suggesting UI layout ideas, and helping refine documentation phrasing.

All implementation decisions were made and verified manually. This includes selecting which SEO pillars to measure, designing the scoring rubric, writing and debugging the Express routes, wiring up the React state logic, and deciding which edge cases to handle (timeouts, non-HTML responses, DNS failures). The tests were written by hand and adjusted after running them against the actual server. AI suggestions were treated as a starting point, not a final answer.

---

## 🚀 Installation & Local Development

### Prerequisites
- Node.js v18+ & npm installed

### 1. Setup Backend
```bash
cd backend
npm install
npm run dev
# Backend runs on http://localhost:5000
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:3000
```

---

## 🧪 Testing

Run backend Jest & Supertest automated tests:
```bash
cd backend
npm test
```

Test coverage includes:
- Input validation (missing URL, invalid syntax)
- DNS resolution failure handling
- Integration happy path with actual URL audit
- Content type & timeout safety checks

---

## 🌐 Deployment Instructions

### Backend (Render / Railway / Heroku)
1. Push repository to GitHub.
2. Create a new **Web Service** on Render selecting the `backend` directory.
3. Build Command: `npm install`
4. Start Command: `node src/index.js`
5. Set `PORT=5000` in Environment Variables.

### Frontend (Vercel / Netlify)
1. Import repository to Vercel selecting the `frontend` directory.
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Environment Variable: Set `VITE_API_URL` to your live deployed backend URL (e.g. `https://pagepulse-api.onrender.com/api`).

---

## 📦 Repository

Clone the repository and run both services locally:

```bash
# Clone
git clone https://github.com/<your-username>/pagepulse.git
cd pagepulse

# Backend
cd backend && npm install && npm run dev

# In a separate terminal — Frontend
cd frontend && npm install && npm run dev
```

The backend starts on `http://localhost:5000` and the frontend on `http://localhost:3000`. Vite proxies `/api` requests to the backend automatically in development, so no manual CORS configuration is needed.

---

## 🎨 Mandatory Footer Compliance

The footer contains the required text and mandatory hyperlink:
- **Text:** `Built for Digital Heroes Training Task`
- **Link:** [https://digitalheroesco.com](https://digitalheroesco.com)

---

## 🏗 Design Decisions

### 1. Layered Backend Architecture

Instead of putting the fetch, parse, and scoring logic directly in the route handler, the backend is split into a controller, service, validator, parser, and calculator. Each file has one job. The trade-off is slightly more boilerplate compared to a flat structure, but it pays off quickly: I can unit-test the SEO calculator without spinning up an HTTP server, swap out Cheerio for a different parser without touching the controller, and read any individual file without needing to understand the whole system. For a project this size it might seem like over-engineering, but it reflects how I'd organise a real backend.

### 2. Deterministic SEO Scoring

The score is computed locally from a fixed rubric: five pillars (title tag, meta description, single H1, full image ALT coverage, word count > 300), each worth a set number of points. I deliberately avoided calling the Google Lighthouse or PageSpeed Insights API for this. The main reasons are reliability — an external API adds a failure mode and a rate limit — and explainability — every point deduction maps directly to a specific recommendation the user can act on. The downside is that the score doesn't account for real-world performance data like CWV, but that's a known gap documented in the Future Improvements section.

### 3. Standardised API Responses

Every response — success or error — uses the same envelope: `{ success: boolean, data?: object, message?: string }`. This was a deliberate choice to keep the frontend simple. The React components don't need to branch on HTTP status codes; they just check `success` and either render the data or display the message string. It also makes the API easier to test, since every assertion starts from the same shape. The trade-off is a slightly larger response body for errors, but that's a non-issue at this scale.

---

## 🔮 Future Improvements

- **Lighthouse Integration:** Run a headless Lighthouse audit alongside the existing metadata checks. This would add real performance, accessibility, and best-practice scores rather than just structural HTML analysis — making the tool genuinely comparable to tools like web.dev.
- **Core Web Vitals:** Pull CrUX field data from the Google PageSpeed Insights API to show real-world LCP, FID, and CLS values. The current tool measures server response time but has no visibility into what users actually experience in the browser.
- **Multi-Page Crawling:** Let users specify a crawl depth so the tool follows internal links and aggregates SEO health across a whole section of a site, rather than a single URL snapshot.
- **PDF Report Export:** Generate a formatted PDF from the audit results so developers can share a clean summary with clients or stakeholders without them needing to access the tool directly.

## Author's Note
I built PagePulse as part of the Digital Heroes Software Development Internship qualification task. While implementing it, I focused on keeping the architecture simple, making the API predictable, and ensuring the application handled invalid inputs gracefully. If I continued this project, my next step would be integrating Lighthouse and Core Web Vitals to provide deeper performance insights alongside the existing metadata analysis.