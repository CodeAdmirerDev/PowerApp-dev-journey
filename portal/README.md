# How to Use the Interactive Web Learning Portal

The **Power Platform Senior Architect — 3-Month Upskilling Hub** (`portal/index.html`) is a zero-build, offline-capable web dashboard for tracking your 60-day journey, taking personal study notes, and drilling interview flashcards.

---

## 1. How to Open the Portal

### Option A: Open Locally (Zero Setup)
1. Navigate to `portal/index.html` in your local clone of this repository.
2. Double-click [`index.html`](./index.html) to open it directly in Chrome, Edge, or Firefox. *(No Node.js, npm, or backend server required.)*

### Option B: Host Online via GitHub Pages
1. Open your GitHub repository → **Settings → Pages**.
2. Set **Source** to `Deploy from a branch`, select `master` (`/ (root)`), and save.
3. Visit `https://codeadmirerdev.github.io/PowerApp-dev-journey/portal/` from any device.

---

## 2. Core Features & Daily Workflow

1. **Sidebar Navigation & Filtering:**
   - Browse by **Month → Module → Day** (`Days 1–60` + `Weekend Labs 1–5`).
   - Use the **Search** box to filter by keyword (e.g., `Dataverse`, `OAuth`, `PCF`).
   - Toggle **★ Bookmarked only** to focus on lessons you flagged for review.
2. **Interactive Progress Tracker:**
   - Every day has 3 checkboxes: **Concept Overview**, **Hands-On Practice**, and **Senior Interview Q&A**.
   - Checking boxes updates both **per-module** and **overall** progress bars in real time.
3. **Active Recall Tools on Every Lesson:**
   - **Interview Q&A:** Read the scenario question first, think through your answer, then click **Show Architect Model Answer**.
   - **Quick Self-Check Flashcards:** Click any flashcard to reveal the answer.
4. **Personal Study Notes & Bookmarks:**
   - Type notes in the **Personal Study Notes** box at the bottom of any day—saved automatically to your browser's `localStorage`.
   - Click **☆ Bookmark for Review** in the lesson header to flag tough topics.
5. **Reference Tabs (Top Navigation):**
   - **Capstone Blueprint:** *Employee Onboarding & Offboarding Hub* architecture diagram, Dataverse ERD, and Security Matrix.
   - **Setup & Free Licenses:** Links and steps for Power Apps Developer Plan, M365 Dev Program, Copilot Studio trial, Azure Free Tier, and PL-400/PL-600.
   - **Months 4–6 Job Switch:** Before/After resume bullet rewrites, target employers, and an interactive job-readiness checklist.
6. **Dark / Light Theme & Backup (Export / Import):**
   - Click **☀️ / 🌙** in the top-right to switch themes.
   - **Important:** Because progress and notes live in browser `localStorage`, click **Export** periodically (and at Day 60) to download a JSON backup—and use **Import** if you switch browsers or machines.

---

## Folder Structure

- [`index.html`](./index.html) — Main HTML shell
- [`styles.css`](./styles.css) — Responsive layout & Dark/Light theme styles
- [`app.js`](./app.js) — State persistence, search, flashcards, and progress engine
- `data/` — Static JavaScript datasets powering the 60-day curriculum and reference tabs
