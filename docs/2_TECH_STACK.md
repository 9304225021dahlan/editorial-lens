# EditorialLens — Technology Stack & Architecture (TECH_STACK)

**Version:** 1.0.0  
**Status:** Approved for Blueprint  

---

## 1. Core Technology Stack

| Layer | Technology | Version / Specification | Purpose |
|---|---|---|---|
| **Framework** | Next.js (App Router) | v16.x (React 19) | Server-side rendering (SSR), static generation, fast routing, and API routes. |
| **Language** | TypeScript | v5.x | Strict type safety across frontend components, pipeline scripts, and data models. |
| **Styling** | Tailwind CSS | v4.x | Utility-first responsive design, custom color tokens, typography plugins. |
| **AI Engine** | Google Gemini Flash | `gemini-1.5-flash` / `gemini-2.0-flash` | Ultra-fast, low-cost extraction, plain-English simplification, and MCQ generation with structured JSON. |
| **Caching & KV** | Upstash Redis | `@upstash/redis` | Serverless key-value data store for daily editions and dictionary index. |
| **Automation** | GitHub Actions | YAML Workflow | Cron job executing daily at 04:00 AM IST to fetch, process via Gemini, and store in Upstash Redis. |
| **Deployment** | Vercel | Hobby Tier | Zero-config production deployment, edge caching, and global CDN. |

---

## 2. Directory Structure

```
C:\Users\Dahlan\.cline\data\workspaces\chat\
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout (Theme provider, font scaling, navbar)
│   ├── page.tsx                # Home / Daily Digest feed (List of 5+ editorials)
│   ├── article/
│   │   └── [slug]/
│   │       └── page.tsx        # Immersive Reader + Interactive Quiz
│   ├── dictionary/
│   │   └── page.tsx            # Global Dictionary & Vocabulary Search
│   └── api/
│       ├── cron/
│       │   └── ingest/
│       │       route.ts        # GitHub Actions / Vercel cron ingestion endpoint
│       └── dictionary/
│           └── search/
│               route.ts        # Search API for global vocabulary
├── components/                 # React UI Components
│   ├── Header.tsx              # Top navigation bar & date switcher
│   ├── EditorialCard.tsx       # Digest card with topic, difficulty, read time
│   ├── ReaderView.tsx          # Article viewer (Interleaved / Original / Split)
│   ├── ParagraphCard.tsx       # Paragraph breakdown & real-world analogy
│   ├── VocabularyPopover.tsx   # Tap-to-define bottom sheet (mobile) / popover (desktop)
│   ├── QuizSection.tsx         # 8-10 MCQ component with instant feedback & explanations
│   ├── DictionarySearch.tsx    # Global dictionary search interface
│   └── ThemeSettings.tsx       # Font scaling & Light/Dark/Sepia switcher
├── lib/                        # Shared Utilities & Pipeline
│   ├── redis.ts                # Upstash Redis client configuration
│   ├── fallback.ts             # Static fallback loader (/data/fallback-edition.json)
│   ├── pipeline/               # Ingestion & AI Pipeline
│   │   ├── scraper.ts          # The Hindu RSS & HTML scraper
│   │   ├── gemini.ts           # Gemini Flash structured JSON generator
│   │   └── processor.ts        # Orchestrator (Scrape ➔ Gemini ➔ Validate ➔ Cache)
│   └── types/                  # TypeScript Data Contracts
│       └── index.ts            # Strict interfaces (DailyEdition, Article, Quiz, etc.)
├── data/                       # Local Static Data & Fallbacks
│   └── fallback-edition.json   # Guaranteed working offline/fallback edition dataset
├── docs/                       # Project Blueprint Documents
│   ├── 1_PRD.md
│   ├── 2_TECH_STACK.md
│   ├── 3_DATA_CONTRACTS.md
│   └── 4_DESIGN_SYSTEM.md
├── package.json
├── tsconfig.json
└── tailwind.config.ts / css
