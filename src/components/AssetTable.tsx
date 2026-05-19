import { useState } from 'react';
import { Asset, SortField, SortDirection } from '../types';

interface AssetTableProps {
  assets: Asset[];
}

// ---------------------------------------------------------------------------
// AssetTable
//
// Renders the primary data grid. Currently shows a static, unsorted list.
// Challenge 2 asks you to make it interactive (sorting + text filtering).
// ---------------------------------------------------------------------------

function PriceChange({ value }: { value: number }) {
  const isPositive = value >= 0;
  return (
    <span className={`change-badge ${isPositive ? 'change-badge--up' : 'change-badge--down'}`}>
      {isPositive ? '▲' : '▼'} {Math.abs(value).toFixed(2)}%
    </span>
  );
}

function CategoryPill({ category }: { category: Asset['category'] }) {
  return (
    <span className={`category-pill category-pill--${category}`}>
      {category === 'crypto' ? '₿ Crypto' : '📈 Stock'}
    </span>
  );
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: price < 10 ? 4 : 2,
    maximumFractionDigits: price < 10 ? 4 : 2,
  }).format(price);
}

function formatVolume(volume: number): string {
  if (volume >= 1_000_000_000) return `$${(volume / 1_000_000_000).toFixed(1)}B`;
  if (volume >= 1_000_000) return `$${(volume / 1_000_000).toFixed(1)}M`;
  return `$${volume.toLocaleString()}`;
}

// ── Column header with sort indicator ──────────────────────────────────────

interface SortableHeaderProps {
  label: string;
  field: SortField;
  currentField: SortField;
  direction: SortDirection;
  onSort: (field: SortField) => void;
}

function SortableHeader({ label, field, currentField, direction, onSort }: SortableHeaderProps) {
  const isActive = field === currentField;
  return (
    <th
      className={`th-sortable ${isActive ? 'th-sortable--active' : ''}`}
      onClick={() => onSort(field)}
    >
      {label}
      <span className="sort-indicator">
        {isActive ? (direction === 'asc' ? ' ▲' : ' ▼') : ' ⇅'}
      </span>
    </th>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function AssetTable({ assets }: AssetTableProps) {
  // ── Sort state ────────────────────────────────────────────────────────────
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // ── TODO (Interview Task 2 — Text Filter) ────────────────────────────────
  //
  // 1. Add a `searchQuery` state variable (string, default '').
  // 2. Render a controlled <input> above the table bound to `searchQuery`.
  // 3. Wire its onChange to update state.
  //
  // const [searchQuery, setSearchQuery] = useState('');
  //
  // ── End TODO ─────────────────────────────────────────────────────────────

  function handleSort(field: SortField) {
    if (field === sortField) {
      setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  }

  // ── TODO (Interview Task 2 — Sorted & Filtered List) ─────────────────────
  //
  // Replace the direct `assets` reference in the JSX below with a `useMemo`
  // that returns a derived list. Chain two operations:
  //
  //   Step 1 — Filter:
  //     Keep only assets where `name` or `ticker` contains `searchQuery`
  //     (case-insensitive). If searchQuery is empty, keep all.
  //
  //   Step 2 — Sort:
  //     Sort the filtered list by `sortField` in `sortDirection` order.
  //     For string fields (name) use localeCompare; for numbers (price,
  //     change24h) use simple subtraction.
  //
  //   IMPORTANT:
  //     - Do NOT mutate `assets` — use [...arr].sort(), not arr.sort().
  //     - The dependency array must include sortField, sortDirection,
  //       searchQuery, and assets (the prop may change after live updates).
  //
  // const displayedAssets = useMemo(() => {
  //   const filtered = assets.filter((a) => {
  //     const q = searchQuery.toLowerCase();
  //     return (
  //       q === '' ||
  //       a.name.toLowerCase().includes(q) ||
  //       a.ticker.toLowerCase().includes(q)
  //     );
  //   });
  //
  //   return [...filtered].sort((a, b) => {
  //     const multiplier = sortDirection === 'asc' ? 1 : -1;
  //     if (sortField === 'name') return a.name.localeCompare(b.name) * multiplier;
  //     return (a[sortField] - b[sortField]) * multiplier;
  //   });
  // }, [assets, searchQuery, sortField, sortDirection]);
  //
  // ── End TODO ─────────────────────────────────────────────────────────────

  // Temporary: used until the useMemo above is implemented.
  const displayedAssets = assets;

  if (assets.length === 0) {
    return (
      <div className="table-empty">
        <span className="table-empty-icon">◎</span>
        <p>No assets match the current filter.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      {/* ── TODO: render the search <input> here (Task 2 Step 1) ── */}

      <div className="table-meta">
        <span className="table-count">{displayedAssets.length} assets</span>
        <span className="table-hint">Click a column header to sort</span>
      </div>

      <div className="table-scroll">
        <table className="asset-table">
          <thead>
            <tr>
              <SortableHeader
                label="Name"
                field="name"
                currentField={sortField}
                direction={sortDirection}
                onSort={handleSort}
              />
              <th className="th-static">Ticker</th>
              <SortableHeader
                label="Price"
                field="price"
                currentField={sortField}
                direction={sortDirection}
                onSort={handleSort}
              />
              <SortableHeader
                label="24h Change"
                field="change24h"
                currentField={sortField}
                direction={sortDirection}
                onSort={handleSort}
              />
              <th className="th-static">Category</th>
              <th className="th-static">Volume (24h)</th>
            </tr>
          </thead>
          <tbody>
            {displayedAssets.map((asset) => (
              <tr key={asset.id} className="asset-row">
                <td className="td-name">
                  <span className="asset-name">{asset.name}</span>
                </td>
                <td className="td-ticker">
                  <span className="ticker-tag">{asset.ticker}</span>
                </td>
                <td className="td-price">{formatPrice(asset.price)}</td>
                <td className="td-change">
                  <PriceChange value={asset.change24h} />
                </td>
                <td className="td-category">
                  <CategoryPill category={asset.category} />
                </td>
                <td className="td-volume">{formatVolume(asset.volume24h)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
