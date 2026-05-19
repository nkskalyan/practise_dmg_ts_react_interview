# Live Financial Asset Tracker — Interview Practice Session

A self-contained React + TypeScript dashboard simulating a real-time financial asset tracker.
The codebase is intentionally incomplete in four specific areas. Your job is to finish it.

---

## Getting Started

```bash
npm install
npm run dev
```

> TypeScript strict-mode is enabled. Run `npm run typecheck` at any point to validate your types.

---

## The Four Interview Challenges

Work through these in order. Each builds on the previous.

---

### Challenge 1 — Live Price Streaming (Intermediate)

**File:** `src/hooks/useAssets.ts`

The hook currently simulates a one-time API fetch. Real dashboards receive continuous price
updates over a WebSocket connection.

**Your task:**
1. Find the `TODO (Interview Task 1)` block inside `useAssets.ts`.
2. Implement the `setInterval` stub to simulate live streaming: every **2 seconds**, update
   between **1 and 3** randomly selected assets with a small random price delta (±0.5–2%).
3. The update must use the **functional form of the state setter** (`setStatus(prev => ...)`)
   to avoid stale-closure bugs — explain why this matters.
4. **Critical:** ensure the interval is properly torn down in the `useEffect` cleanup function
   to avoid memory leaks when the component unmounts.

**Bonus:** Add a brief CSS flash animation (green for price-up, red for price-down) on the
changed table rows. This requires co-locating a `changedIds` Set in state alongside the data.

---

### Challenge 2 — Sortable & Filterable Asset Table (Intermediate)

**File:** `src/components/AssetTable.tsx`

The table renders a static, unsorted list. Users need to sort by column and search by name/ticker.

**Your task:**
1. Find the two `TODO (Interview Task 2)` blocks inside `AssetTable.tsx`.
2. Add **column-header click sorting** for `Name`, `Price`, and `24h Change`. Clicking the
   same header twice reverses direction. Display a `▲` / `▼` indicator on the active column.
3. Add a **text search `<input>`** above the table that filters assets whose `name` or
   `ticker` contains the query (case-insensitive).
4. Derive the final displayed list with a single **`useMemo`** that chains filter → sort.
   Explain to the interviewer why `useMemo` is appropriate here vs. `useEffect + setState`.

**Constraint:** do not mutate the `assets` prop array. The original data must remain intact.

---

### Challenge 3 — Generic Card Component (Advanced TypeScript)

**File:** `src/components/AssetCard.tsx`

The current `AssetCard` component is rigidly typed to `Asset`. It cannot be reused for other
data shapes (e.g., a `NewsItem`, `AlertRule`, or `PortfolioSummary`).

**Your task:**
1. Find the `TODO (Interview Task 3)` block at the bottom of `AssetCard.tsx`.
2. Refactor `AssetCard` into a fully generic component `Card<T>` that accepts:
   - `data: T` — the record to display
   - `title: (item: T) => string` — extracts the card heading
   - `subtitle: (item: T) => string` — extracts the secondary line
   - `badge: (item: T) => { label: string; positive: boolean }` — extracts the badge value
   - `keyExtractor: (item: T) => string` — for React list keys
3. Replace the existing `AssetCard` usage in `App.tsx` with `Card<Asset>`, passing the
   appropriate extractor functions.
4. Write a second usage: `Card<{ id: string; headline: string; source: string }>` with mock
   news data, proving the generic is truly reusable.

**Constraint:** zero use of `any`. The compiler must catch a mis-typed extractor.

---

### Challenge 4 — Portfolio Allocation Chart (Advanced, Open-Ended)

**File:** `src/components/Sidebar.tsx` (and any new files you create)

The sidebar shows raw numbers. A real dashboard visualises allocation.

**Your task:**
1. Add a simple **SVG donut chart** (no charting library — raw SVG only) to the sidebar that
   shows the percentage split of total portfolio value between `crypto` and `stock`.
2. The chart must be **reactive**: when the user changes the category filter, the active
   segment highlights (e.g., stroke-width increase, opacity boost).
3. Extract the chart into its own component `DonutChart` in `src/components/DonutChart.tsx`
   with a typed `segments: Array<{ label: string; value: number; color: string }>` prop.
4. Hover tooltip: on SVG path hover, show the segment label and percentage in a `<title>` or
   a positioned `<div>`. No external tooltip library.

**Hint:** research the SVG `stroke-dasharray` + `stroke-dashoffset` technique for donut arcs.

---

## Project Structure

```
src/
├── types/
│   └── index.ts          ← Asset interface, AsyncStatus discriminated union, sort/filter types
├── data/
│   └── mockData.ts       ← Hardcoded asset fixtures
├── hooks/
│   └── useAssets.ts      ← Data-fetching hook (Challenge 1 lives here)
├── components/
│   ├── Sidebar.tsx       ← Portfolio metrics + filter nav (Challenge 4 lives here)
│   ├── AssetTable.tsx    ← Asset list table (Challenge 2 lives here)
│   └── AssetCard.tsx     ← Rigid card → to be made generic (Challenge 3 lives here)
├── App.tsx               ← Dashboard layout shell
├── App.css               ← Global dark-theme styles
└── main.tsx              ← React 18 entry point
```

## Key TypeScript Patterns to Know

- **Discriminated unions** — `AsyncStatus` forces exhaustive handling of all fetch states.
- **`keyof` / `Pick`** — `SortField` is derived from the `Asset` type, not duplicated.
- **Generic components** — Challenge 3 uses `<T,>` (trailing comma to disambiguate JSX).
- **`noUncheckedIndexedAccess`** is off; be careful with array indexing in Challenge 1.
