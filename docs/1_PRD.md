# EditorialLens — Product Requirements Document (PRD)

**Version:** 1.0.0  
**Status:** Approved for Blueprint  
**Product:** EditorialLens  
**Target Platform:** Mobile-First Web Application (PWA-ready Next.js)  

---

## 1. Executive Summary & Problem Statement

### 1.1 The Problem
High-tier English journalism—exemplified by **The Hindu** editorials—is the gold standard for competitive examination preparation in India (UPSC Civil Services, CAT, State PSCs, Judicial Services, GRE/GMAT) and for intellectually curious readers. However, these editorials present steep barriers to entry:
1. **Linguistic Density & Archane Vocabulary:** Unexplained idiomatic phrases, Latin legal maxims, and domain-specific political/economic terminology stall reading flow.
2. **Dense Syntactic Complexity:** Multi-clause sentences obscure core policy arguments and nuanced analytical stances.
3. **Lack of Immediate Grounding:** Readers often grasp the literal words but miss the underlying geopolitical, legal, or socio-economic context.
4. **Passive Reading vs. Active Retention:** Readers scan articles passively without testing comprehension, leading to rapid knowledge decay within 24 hours.
5. **Mobile Reading Friction:** Heavy ad bloat, popups, and non-responsive desktop layouts degrade mobile reading experiences.

### 1.2 The Solution: EditorialLens
**EditorialLens** is a free, mobile-first, distraction-free editorial reader and learning companion. Every morning, EditorialLens automatically ingests 5+ daily editorials from The Hindu, transforms them via Google Gemini Flash into paragraph-by-paragraph plain English breakdowns with real-world analogies, provides tap-to-define contextual vocabulary popovers, and tests comprehension through 8–10 high-caliber multiple choice questions (MCQs) with deep pedagogical explanations.

---

## 2. Target Personas

| Persona | Primary Goal | Pain Point | EditorialLens Feature Value |
|---|---|---|---|
| **Aarav (24)**<br>*UPSC Civil Services Aspirant* | Master daily editorial issues, extract policy arguments for Mains GS papers, and build high-register vocabulary. | Spends 2.5 hours daily looking up terms and re-reading dense paragraphs. | Paragraph breakdowns with real-world policy analogies; 1-click export of contextual vocabulary; end-of-article analytical MCQs. |
| **Meera (21)**<br>*CAT / GRE Aspirant* | Boost Reading Comprehension (RC) speed, inference mastery, and tone identification. | Struggles with abstract sentence structures and question traps in RC passages. | Tone/inference-focused MCQs with exhaustive explanations; inline vocabulary popovers without breaking reading state. |
| **Vikram (32)**<br>*Working Professional / Curious Reader* | Stay informed on Indian and global current affairs during short 15-minute commutes. | Paywalls, cluttered newspaper apps with video ads, and intimidating jargon. | Clean mobile-first Substack/Medium aesthetic, reading time estimates, plain English explanations, and dark/sepia reading modes. |

---

## 3. Core User Flows

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                             USER JOURNEY MAP                                │
└─────────────────────────────────────────────────────────────────────────────┘
  [Landing Page]
        │
        ├─► Date Picker / Edition Browser (Browse past or today's 5+ editorials)
        │
        ▼
  [Editorial Feed / Card Selection]
        │  (Cards show topic tag, title, 2-line hook, read time, difficulty)
        ▼
  [Article Reader View]
        │
        ├─► View Mode Switcher: [Split View | Interleaved | Original Only]
        ├─► Font Scaling (A- / A+) & Theme Toggle (Light / Dark / Sepia)
        │
        ├─► [Paragraph Interaction]:
        │       • Original Text with highlighted vocabulary
        │       • Tap Word ──► Bottom Sheet Contextual Definition
        │       • Plain-English Explanation Card + Real-World Analogy
        │
        ▼
  [End of Article Quiz]
        │  (8-10 MCQs: Main Idea, Inference, Tone, Vocabulary-in-Context)
        ├─► Tap Answer ──► Instant Visual Feedback (Green/Red) + Rationale
        ▼
  [Score Card & Review Summary]
        │
        ├─► Review missed questions
        └─► Open "Global Dictionary" to review all day's vocabulary
```

### Flow 1: Daily Digest Discovery
1. User visits `/` on a mobile browser or desktop.
2. The header displays today's date, current edition status ("Edition for Today • 5 Editorials Ready"), and quick topic filters (e.g., *Polity*, *Economy*, *International Relations*, *Environment*).
3. The page renders 5+ editorial cards. Each card displays:
   - Primary topic badge (e.g., `Supreme Court`, `Monetary Policy`).
   - Editorial headline and concise 2-sentence summary hook.
   - Metadata: Estimated reading time (e.g., `4 min read`), difficulty rating (`Intermediate` / `Advanced`), and total vocabulary count (`8 key terms`).
4. User taps an editorial card to enter the Reader view (`/article/[slug]`).

### Flow 2: Immersive Editorial Reading & Paragraph Breakdown
1. The reader displays a clean, distraction-free typographic layout.
2. User selects their preferred reading layout:
   - **Interleaved (Default Mobile):** Each original paragraph is directly succeeded by a subtle, warm-tinted card containing:
     - Plain-English breakdown (distilled core point in simple conversational English).
     - Real-world analogy or concrete policy example.
     - Key takeaway bullet.
   - **Original Only:** Clean traditional newspaper view with vocabulary highlights active.
   - **Split View (Tablet & Desktop):** Side-by-side original text (left) and AI explanation (right) synchronized on scroll.
3. User can adjust font scale (`A-`, `A`, `A+`, `A++`) and switch between Light, Dark, and Sepia themes. The settings persist in `localStorage`.

### Flow 3: Tap-to-Define Contextual Vocabulary Popover
1. High-frequency and competitive-exam words in the original text are styled with a subtle dotted underline and warm highlight.
2. Tapping any highlighted word triggers:
   - **Mobile:** A smooth slide-up bottom sheet drawer (via drag-to-dismiss gesture).
   - **Desktop:** An anchor-aligned floating popover.
3. The popover displays:
   - Word, phonetic pronunciation, part of speech.
   - **In this context:** How the word is specifically used in this editorial sentence.
   - **General dictionary meaning:** Primary standard definition.
   - Synonyms and Antonyms.
   - Button: "Search in Global Dictionary".

### Flow 4: Interactive Comprehension Quiz
1. Located at the bottom of each editorial article.
2. Contains 8 to 10 questions structured along rigorous competitive exam patterns:
   - 2x Main Idea & Central Thesis
   - 2x Critical Inference / Author's Underlying Assumption
   - 2x Author's Tone and Stance (e.g., *Cautiously Optimistic*, *Critical*, *Didactic*)
   - 2x Vocabulary in Context
   - 1-2x Factual / Logical Fallacy Identification
3. Interaction:
   - Tapping an option immediately locks the choice.
   - Correct option illuminates in emerald green with a checkmark; incorrect choice illuminates in crimson red with an error icon.
   - A pedagogical explanation drawer unfolds underneath with citation of the specific paragraph index.
4. Completion:
   - Dynamic score summary card (e.g., `8/10 — Excellent Comprehension`).
   - Retake button and "Share Score" button.

### Flow 5: Global Dictionary Search
1. Accessible from navigation bar or `/dictionary`.
2. Aggregates all vocabulary words across all ingested editions.
3. Instant fuzzy search by word, root, or topic.
4. Each entry displays word, part of speech, contextual editorial citations, and definitions.

---

## 4. Functional Requirements

### 4.1 Ingestion & Parsing
- **FR-1.1:** Automated daily fetch of 5+ editorials from The Hindu via RSS feeds / automated scraper.
- **FR-1.2:** Clean HTML sanitization removing boilerplate, scripts, ads, reporter bylines, and copyright notices.
- **FR-1.3:** Text chunking into strict paragraph arrays preserving original order.

### 4.2 AI Transformation Pipeline (Gemini Flash)
- **FR-2.1:** Utilize Google Gemini 1.5/2.0 Flash with native Structured Outputs (`responseSchema` enforcement).
- **FR-2.2:** For each editorial, the model must return:
  - 2-sentence summary hook.
  - Overall difficulty score (`Beginner`, `Intermediate`, `Advanced`).
  - Tone classification.
  - Array of paragraph breakdowns (original text, simplified explanation, real-world analogy, tokens).
  - Array of vocabulary definitions matching tokens (contextual + general meaning).
  - Array of 8–10 multiple-choice questions with 4 distinct options, correct key, and detailed explanation.

### 4.3 Data Caching & Persistence
- **FR-3.1:** Write processed daily edition into Upstash Redis under key `edition:YYYY-MM-DD` and update pointer `edition:latest`.
- **FR-3.2:** Maintain a global reverse-index in Redis `dictionary:index` for fast cross-editorial vocabulary lookup.
- **FR-3.3:** Static fallback mechanism: If Redis is empty or unreachable, the application automatically loads `/data/fallback-edition.json` without failing.

### 4.4 Client-Side Interactivity
- **FR-4.1:** Reading preferences (font size, theme, view mode) must be persisted in `localStorage`.
- **FR-4.2:** Quiz progress and score state must be preserved during the user's session.
- **FR-4.3:** Mobile drawer must support smooth 60fps gesture dragging and backdrop tap dismiss.

---

## 5. Edge Cases & Resilience Strategy

| Edge Case | Failure Mode | Mitigation & Fallback Strategy |
|---|---|---|
| **Upstash Redis Cache Empty / Network Outage** | 500 error on SSR page load. | Fallback pipeline catches fetch errors and gracefully serves static `/data/fallback-edition.json`. A subtle banner informs user: *"Viewing curated archival edition"*. |
| **The Hindu RSS / Scraper Structure Change** | Scraping failure during daily cron. | GitHub Action alerts via workflow log; pipeline retains previous day's edition as `latest`; does not overwrite valid data. |
| **Gemini API Rate Limit / Quota Exceeded** | Ingestion pipeline fails during JSON generation. | Pipeline implements exponential backoff (3 retries). If all fail, cron generates a draft status and preserves raw text. |
| **Gemini JSON Schema Deviation** | Corrupted or truncated JSON response. | Pipeline validates output with strict **Zod** schema. If validation fails, pipeline discards corrupted payload and retries with a stricter temperature setting (0.1). |
| **Vocabulary Word Not Found in Text** | Popover click fails to match token. | Fuzzy token boundary matcher highlights whole word stems. |
| **Offline Reading** | User loses connection during commute. | Static site generation and browser caching allow full offline access to loaded articles. |

---

## 6. Non-Functional Requirements & KPIs

- **Mobile First Performance:**
  - Largest Contentful Paint (LCP) < 1.8 seconds on 4G network.
  - Cumulative Layout Shift (CLS) = 0.
  - Interaction to Next Paint (INP) < 100ms.
- **Accessibility:**
  - WCAG 2.1 AA compliant contrast ratio (minimum 4.5:1 for normal text).
  - Screen reader friendly labels for popovers and quiz options (`aria-expanded`, `aria-controls`, `role="dialog"`).
- **Zero Cost Architecture:**
  - Gemini Flash free tier (~5 requests/day for daily cron).
  - Upstash Redis free tier (10,000 requests/day).
  - Vercel Hobby plan free hosting.
