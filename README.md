<br /># Bharat-Insight — AI-Driven Analytics Platform

<br />> A professional multi-tenant analytics platform for Indian public data, combining high-performance virtualized data grids, real-time Gemini AI reasoning, and a polished dark-mode landing page.

<br />**Live Demo:** [bharat-insight.vercel.app](https://bharat-insight.vercel.app) &nbsp;|&nbsp; **Stack:** Next.js · TypeScript · Tailwind CSS · Zustand · TanStack · Gemini AI · Supabase

<br />---

<br />## 📸 Screenshots

<br />| Landing Page | Dashboard |
|---|---|
| ![Hero](./public/preview-landing.png) | ![Dashboard](./public/preview-dashboard.png) |

<br />---

<br />## 1. Data Handling & Virtualization

<br />**The challenge:** Render 100,000+ rows of government data without freezing the browser.

<br />**Solution — `@tanstack/react-virtual`:**
- A `generateGovData(100000)` function produces a deterministic in-memory dataset of 100,000 rows modelling healthcare, agriculture, education, infrastructure, and sanitation metrics across all 28 Indian states and 50 districts each.
- The `useVirtualizer` hook calculates which rows are currently visible in the scroll viewport (~20-30 at any time) and **only mounts those DOM nodes**. The rest are kept in a tall invisible container, so scroll position is preserved.
- This keeps DOM node count constant at ~30 regardless of dataset size, maintaining **60 fps smooth scrolling** with `<50ms` initial render.
- Filtering uses **`useMemo`** with a dependency array of `[data, searchQuery, categoryFilter, department]` so re-computation only happens when inputs actually change — not on every render.

<br />**Multi-column filtering:**
- **Fuzzy search** across `state`, `district`, and `id` fields simultaneously.
- **Category filter** dropdown (Healthcare / Agriculture / Education / Infrastructure / Sanitation).
- **Department filter** automatically narrows to the relevant category for the active ministry (e.g., Ministry of Health → Healthcare rows only).
- All three filters compose with logical AND — no page reload required.

<br />---

<br />## 2. Design Standards

<br />**Theme & Color:**
- **Dark-first** (#050505 background) with a saffron (`#FF9933`) India-inspired primary accent — the color of the Indian flag's saffron stripe.
- Department-aware color theming: Health = Blue, Agriculture = Green, Finance = Amber, Education = Purple. Colors cascade from the header glow to the StatsBar KPI cards to the data grid row count badge.
- Glassmorphism (`backdrop-filter: blur`) for overlapping panels and cards.

<br />**Typography:**
- **Inter** (via `next/font`) — variable weight axis for crisp rendering at any size. Anti-aliased via `-webkit-font-smoothing: antialiased`.

<br />**Animations:**
- **Framer Motion** for scroll-reveal effects (`ScrollReveal` wrapper with `whileInView`), hero entrance, and the animated terminal card.
- **Count-up animation** on stat counters (landing page hero + dashboard KPI cards) using a custom `useCountUp` hook with cubic-ease-out interpolation.
- **Shimmer skeleton loaders** for all async data-fetching states (custom CSS `@keyframes shimmer`).
- **Micro-interactions:** hover lift on cards, shimmer sweep on CTA buttons, department icon rotation.
- Bento grid cards have **per-color glow shadows** on hover (blue, purple, green, orange).

<br />**Lighthouse optimizations:**
- `next/font` with `display: 'swap'` eliminates render-blocking font requests.
- `@tanstack/react-virtual` prevents the massive layout shift of loading 100K rows at once.
- All images use explicit `width`/`height` to avoid CLS.

<br />---

<br />## 3. Multi-Tenancy Logic

<br />**State Management — Zustand:**
The entire application tenant state lives in a single `useAppStore` Zustand store:
```typescript
interface AppStore {
  department: Department;      // active ministry
  role: 'Admin' | 'Viewer';   // access control
  searchQuery: string;
  categoryFilter: string;
  isCommandPaletteOpen: boolean;
  // ...setters
}
```

<br />**Switching departments is instant** — no page reload, no data fetch. Because all 100K rows are already in memory (via TanStack Query with `staleTime: Infinity`), changing department just updates the Zustand `department` state, which triggers the `useMemo` filter recomputation inside `DataGrid`.

<br />**Dynamic theming** cascades automatically:
1. `DashboardHeader` reads `department` → applies corresponding `glowColor` to the header left-side gradient.
2. `StatsBar` reads `department` → applies matching `text`, `bg`, `border`, `glow` CSS classes.
3. `DataGrid` row-count badge uses the saffron accent (cross-department constant).

<br />**Role-Based Access Control:**
- `Admin` role: Edit and Delete action buttons appear on every row (revealed on hover). Full UI controls visible.
- `Viewer` role: Action columns hidden entirely from DOM (not just visually hidden). Role indicator in header shows a locked eye icon.
- Switch roles via the header button or `Ctrl+K → Switch to Admin/Viewer`.

<br />---

<br />## 4. AI Prompt Design & Streaming

<br />**Architecture — Edge API Route (`/api/insight`):**
The Gemini integration runs as a Next.js Edge API route for minimal cold-start latency.

<br />**Context Injection:**
Before every request, the client serializes the active Zustand filters into a context string:
```
Department: Ministry of Health, Category: Healthcare, Search: Maharashtra
```
This context is prepended to a structured system prompt:
```
You are a senior government data analyst for India.
Context: [context]
The user is asking about the filtered subset of data, NOT the entire dataset.
Answer concisely with specific numbers and state names where relevant.
Use markdown for structure.
```

<br />**Reasoning State:**
The route first yields a `{ type: "thinking", text: "..." }` JSON token before streaming the answer. The client renders this in a glowing indigo reasoning box with an animated Brain icon, giving users transparency into the AI's process.

<br />**Token-by-Token Streaming:**
```typescript
// Server: yields tokens via ReadableStream
const stream = await model.generateContentStream(prompt);
for await (const chunk of stream) {
  controller.enqueue(encoder.encode(
    JSON.stringify({ type: 'token', text: chunk.text() }) + '\n'
  ));
}

// Client: reads line-by-line and appends to message state
const { done, value } = await reader.read();
const data = JSON.parse(chunk);
if (data.type === 'token') setResponse(prev => prev + data.text);
```
This creates a **true real-time typing effect** — users see each word as it's generated, not a delayed full response.

<br />**Chat Interface:**
The InsightPanel is designed as a proper chat UI:
- User messages on the **right** (saffron tinted bubble)
- AI responses on the **left** (glass bubble with ReactMarkdown rendering)
- Chat history is maintained in a `messages: Message[]` array — users can ask follow-up questions in the same session
- A "New Chat" button resets history

<br />---

<br />## 5. Command Palette

<br />**`Ctrl+K` / `Cmd+K` opens a full-featured command palette:**
- Keyboard navigation: `↑↓` to move, `↵` to select, `Esc` to close
- Groups: Navigation, Departments, Roles
- Fuzzy search across action titles and subtitles
- Active state indicator on current department/role
- Built entirely with native browser APIs — no library dependency

<br />---

<br />## ⚙️ Getting Started

<br />```bash
# 1. Clone and install
git clone https://github.com/your-username/bharat-insight
cd bharat-insight
npm install

# 2. Environment variables
cp .env.example .env.local
# Fill in:
# NEXT_PUBLIC_SUPABASE_URL=...
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...
# GEMINI_API_KEY=...

# 3. Run
npm run dev
# Open http://localhost:3000
```

<br />**Quick demo without env vars:** Click "Continue as Demo (Viewer)" on the login page. The Gemini AI panel will show an error if `GEMINI_API_KEY` is missing, but all other features work fully.

<br />**Keyboard shortcut:** Press `Ctrl+K` anywhere to open the Command Palette.

<br />---

<br />## 🗂️ Project Structure

<br />```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/page.tsx    # Analytics dashboard
│   ├── login/page.tsx        # Supabase auth - sign in
│   ├── signup/page.tsx       # Supabase auth - sign up
│   └── api/insight/          # Gemini streaming edge route
├── components/
│   ├── landing/              # Hero, Navbar, BentoGrid, CTA, etc.
│   ├── dashboard/            # DashboardHeader, StatsBar, DataGrid, InsightPanel
│   └── ui/                   # CommandPalette, Skeleton, ScrollReveal
├── lib/
│   └── mockData.ts           # 100K row generator (data.gov.in schema)
├── store/
│   └── useAppStore.ts        # Zustand global state
└── providers/
    └── Providers.tsx         # TanStack Query + Theme provider
```

<br />---

<br />## 🛠️ Tech Stack

<br />| Technology | Purpose |
|---|---|
| **Next.js 16** (App Router) | Framework, Edge API routes, font optimization |
| **TypeScript** | End-to-end type safety |
| **Tailwind CSS v4** | Utility-first styling |
| **Framer Motion** | Scroll animations, entrance effects |
| **Zustand** | Lightweight global state (department, role, filters) |
| **TanStack Query** | Server-state management, background data fetching |
| **TanStack Virtual** | DOM virtualization for 100K+ rows |
| **Google Gemini SDK** | Streaming AI reasoning with context injection |
| **Supabase** | Authentication (email/password + magic link ready) |
| **React Markdown** | AI response rendering with code highlighting |

<br />---

<br />*Built for the Regrip India Private Limited Frontend Engineering Assignment.*
