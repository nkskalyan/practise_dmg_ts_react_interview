// ---------------------------------------------------------------------------
// Domain model
// ---------------------------------------------------------------------------

export interface Asset {
  id: string;
  name: string;
  ticker: string;
  /** Current USD price */
  price: number;
  /** Percentage change over the last 24 hours — can be negative */
  change24h: number;
  category: 'crypto' | 'stock';
  marketCap: number;
  volume24h: number;
}

// ---------------------------------------------------------------------------
// Async state machine — discriminated union
//
// Every consumer must handle all four states. TypeScript enforces exhaustiveness
// when you switch on `status`, which eliminates an entire class of runtime bugs
// (e.g. rendering `data` before it arrives, swallowing errors silently).
// ---------------------------------------------------------------------------

export type AsyncStatus =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: Asset[] }
  | { status: 'error'; error: string };

// ---------------------------------------------------------------------------
// Table UI types
//
// SortField is derived directly from Asset via Pick + keyof so it stays in
// sync automatically if the Asset interface changes.
// ---------------------------------------------------------------------------

export type SortField = keyof Pick<Asset, 'name' | 'price' | 'change24h'>;

export type SortDirection = 'asc' | 'desc';

/** `'all'` is a UI-only sentinel; the backend would omit it entirely. */
export type CategoryFilter = 'all' | Asset['category'];
