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

The hook currently simulates a one-time API fetch. Extend it so that asset prices update
continuously, simulating a live data stream. Make sure the implementation is leak-free.

**Bonus:** Visually indicate in the table which assets changed on each update (e.g. a flash
animation based on direction).

---

### Challenge 2 — Sortable & Filterable Asset Table (Intermediate)

**File:** `src/components/AssetTable.tsx`

The table renders a static, unsorted list. Add the ability to sort by column and search
by asset name or ticker.

**Constraint:** do not mutate the `assets` prop array. The original data must remain intact.

---

### Challenge 3 — Generic Card Component (Advanced TypeScript)

**File:** `src/components/AssetCard.tsx`

The current `AssetCard` component is rigidly typed to `Asset`. Refactor it so the same
component can render any data shape without sacrificing type safety.

**Constraint:** zero use of `any`. The compiler must catch a mis-typed extractor.

---

### Challenge 4 — Portfolio Allocation Chart (Advanced, Open-Ended)

**File:** `src/components/Sidebar.tsx` (and any new files you create)

The sidebar shows raw numbers. Add a visualisation that shows the portfolio split between
asset categories, reacts to the active filter, and includes a hover tooltip. Use raw SVG —
no charting libraries.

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
