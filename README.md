# LIV DOT — Host Event Dashboard

A Next.js interface for hosting and managing live, ticketed events. Hosts browse their events, inspect operational readiness, and advance each event through its lifecycle from draft to replay.

## Getting Started

**Requirements:** Node.js 18+

```bash
git clone <repo-url>
cd liv-dot-dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm test` | Run the test suite (97 tests) |
| `npm run lint` | Run ESLint |

## What Was Built

### Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Events Overview | Lists all events with filtering, stats summary, and click-through to detail |
| `/events/[id]` | Event Dashboard | Full event management: readiness checklist, lifecycle pipeline, metrics, state transitions |
| `/analytics` | Coming Soon | Placeholder |
| `/team` | Coming Soon | Placeholder |
| `/settings` | Coming Soon | Placeholder |

### Features

- **Event lifecycle visualization** — a 6-node pipeline showing progression from Draft through Replay Available
- **Operational readiness checklist** — 5 toggleable requirements per event; the UI shows which are satisfied, which are blocking, and why an action is unavailable
- **Readiness gating** — the transition to "Ready for Streaming" is blocked until all requirements are met, enforced both client-side (disabled button + warning) and server-side (API throws)
- **State transitions** — single action button per state that advances the event through its lifecycle, with loading states and error handling
- **Live broadcast simulation** — when an event goes live, a timer counts up and viewer count fluctuates in real time
- **Dark / light theme** — toggle on every page, all colors adapt via a unified token system
- **Fully responsive** — mobile (<=640px), tablet (<=1024px), and desktop layouts for every page
- **Simulated API** — all data flows through async mock functions with artificial delays, simulating real network behavior

## State Modeling

### Event Lifecycle

Events progress through a linear state machine:

```
Draft → Scheduled → Ready for Streaming → Live → Completed → Replay Available
```

Each state has exactly one valid forward transition. There is no rollback — this keeps the model simple and matches the real-world constraint that a completed broadcast cannot be "un-completed."

### Readiness Gating

The `Scheduled → Ready for Streaming` transition is **gated**. Five operational requirements must all be satisfied:

1. Production Crew Assigned
2. Streaming Ingest Configured
3. Ticket Pricing Configured
4. Event Thumbnail Uploaded
5. Schedule Confirmed

When any requirement is unmet:
- The action button is disabled
- A warning box lists the specific missing requirements by name
- Unsatisfied items have a red border in the checklist
- The readiness header shows "N Blocking"

Once an event goes live, requirements are locked and can no longer be toggled.

### How the UI Responds to State

| State | Action Button | Readiness | Metrics |
|-------|--------------|-----------|---------|
| Draft | "Schedule Event" | Toggleable | Static |
| Scheduled | "Mark as Ready" or "Complete Requirements" (blocked) | Toggleable, blocking items highlighted | Static |
| Ready | "Go Live" (green) | Toggleable | Static |
| Live | "End Broadcast" (red) | Locked | Live viewers + timer |
| Completed | "Enable Replay" | Locked | Final stats |
| Replay | No action (lifecycle complete) | Locked | Final stats |

## Architecture

### Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Events overview (thin composition)
│   ├── events/[id]/page.tsx      # Event dashboard (thin composition)
│   ├── analytics/page.tsx        # Coming soon
│   ├── team/page.tsx             # Coming soon
│   ├── settings/page.tsx         # Coming soon
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Fonts, keyframes, scrollbar
│
├── components/
│   ├── ui/                       # Shared primitives (reused across pages)
│   │   ├── Icons.tsx             # 17 SVG icon components
│   │   ├── StateBadge.tsx        # Color-coded state pill
│   │   ├── StatCard.tsx          # Metric display card
│   │   ├── Notification.tsx      # Toast notification
│   │   └── Footer.tsx            # Page footer
│   ├── layout/
│   │   └── NavBar.tsx            # Navigation bar with theme toggle
│   ├── overview/                 # Events list feature
│   │   ├── EventCard.tsx         # Responsive event row/card
│   │   ├── FilterBar.tsx         # State filter buttons + search
│   │   └── StatsGrid.tsx         # Summary stats row
│   ├── dashboard/                # Event detail feature
│   │   ├── StatePipeline.tsx     # 6-node lifecycle visualization
│   │   ├── ReadinessChecklist.tsx # Requirements list with progress
│   │   ├── RequirementItem.tsx   # Single requirement row
│   │   ├── EventMetrics.tsx      # Tickets, revenue, viewers, duration
│   │   └── ActionPanel.tsx       # State description + advance button
│   └── ComingSoon.tsx            # Placeholder page component
│
├── hooks/
│   └── useMediaQuery.ts          # Responsive breakpoint hook
│
├── lib/
│   ├── api.ts                    # Mock API (fetch, toggle, advance)
│   ├── types.ts                  # Shared TypeScript types
│   └── theme.ts                  # Unified theme tokens + state config
│
└── __tests__/
    ├── state-lifecycle.test.ts   # State machine logic (22 tests)
    ├── api.test.ts               # Mock API behavior (14 tests)
    ├── components.test.tsx       # Component rendering (43 tests)
    └── theme.test.ts             # Theme system (18 tests)
```

### Component Design

Page files are thin compositions — they manage state, call the API, and compose feature components. All rendering logic lives in the component tree:

- **`ui/`** — Reusable primitives shared across pages (StateBadge, StatCard, Footer, Notification, Icons)
- **`overview/`** — Components specific to the events list page
- **`dashboard/`** — Components specific to the event detail page
- **`layout/`** — Navigation and structural components

### State Management

No external state library. Each page manages its own state with React's `useState` and `useEffect`:

- **Overview page** — `events` (fetched from API), `activeFilter`, `theme`, `hoveredCard`
- **Dashboard page** — `event` (fetched by ID), `eventState`, `requirements`, `transitioning`, `liveTimer`, `viewers`, `theme`, `notification`

State transitions go through the mock API (`advanceEventState`), which validates the transition server-side and returns the new state. The UI disables the action button during the async call to prevent double-clicks.

### Theme System

A single `theme.ts` module provides:
- `getTokens(theme)` — returns ~80 color tokens for dark or light mode
- `getStateStyle(state, theme)` — returns accent colors for each event state per theme
- `FONT_SANS` / `FONT_MONO` — shared font-family constants

Every component receives tokens as props. No hardcoded colors in component files.

### Responsiveness

A `useBreakpoints()` hook returns `{ mobile, tablet }` booleans (mobile <=640px, tablet <=1024px). Components use these to switch layouts:

- **Event cards**: 5-column grid (desktop) → 3-column (tablet) → stacked card (mobile)
- **Stats grid**: 4 columns → 2 columns
- **Dashboard grid**: 2 columns → single column
- **State pipeline**: inline (desktop) → horizontal scroll (mobile)
- **Nav**: full links → collapsed to logo + icon buttons

### Mock API

All data flows through `src/lib/api.ts`, which simulates a backend:

| Function | Delay | Description |
|----------|-------|-------------|
| `fetchEvents()` | 600ms | Returns all events (summary view) |
| `fetchEventById(id)` | 400ms | Returns full event detail |
| `toggleRequirement(eventId, reqId)` | 300ms | Toggles a requirement |
| `advanceEventState(eventId)` | 500ms | Validates and advances state |

The API mutates an in-memory database, so changes persist across navigations within the same session. Refreshing resets to seed data.

## Testing

97 tests across 4 suites:

```bash
npm test
```

| Suite | Tests | What it validates |
|-------|-------|-------------------|
| `state-lifecycle` | 22 | State ordering, readiness gating, blocked transitions, requirement locking, action labels, full lifecycle walkthrough |
| `api` | 14 | Fetch events/details, toggle requirements, advance state, blocked transitions throw, non-existent IDs throw, cloned data |
| `components` | 43 | StateBadge renders all 6 states, Notification types, RequirementItem toggle/lock behavior, ReadinessChecklist counts and blocking display, ActionPanel shows correct action per state + blocked message + disabled button, EventMetrics renders all cards |
| `theme` | 18 | State styles complete for all states/themes, dark vs light differentiation, token completeness, font constants |

## Assumptions and Tradeoffs

- **Linear lifecycle only.** No rollback (e.g., un-scheduling). Adding rollback would mean changing the state machine to support multiple valid transitions per state.
- **No persistence.** Data resets on page refresh. In production the mock API would be replaced with real HTTP calls.
- **Client-side rendering.** Both main pages are `"use client"`. Dashboards are interactive and user-specific — SSR offers no benefit here.
- **Inline styles.** All styling uses React inline styles with a token system, rather than CSS-in-JS or utility classes. This keeps the theme system explicit and avoids build-time dependencies, at the cost of no CSS pseudo-classes (hover effects use JS event handlers instead).
- **No external state library.** React's built-in `useState` is sufficient for single-entity views. If the app grew to need cross-page state (e.g., theme persistence, multi-event selection), a context or external store would be warranted.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript** (strict mode, no `any`)
- **Jest + React Testing Library** (97 tests)
