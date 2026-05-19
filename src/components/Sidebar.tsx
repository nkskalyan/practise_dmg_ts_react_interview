import { Asset, CategoryFilter } from '../types';

interface SidebarProps {
  assets: Asset[];
  activeFilter: CategoryFilter;
  onFilterChange: (filter: CategoryFilter) => void;
}

// ---------------------------------------------------------------------------
// Sidebar
//
// Shows portfolio-level metrics derived from the full asset list, plus the
// category filter nav. It always receives the *unfiltered* asset array so
// the metrics remain accurate regardless of what filter is active.
// ---------------------------------------------------------------------------

const FILTERS: { label: string; value: CategoryFilter }[] = [
  { label: 'All Assets', value: 'all' },
  { label: 'Crypto', value: 'crypto' },
  { label: 'Stocks', value: 'stock' },
];

function formatCurrency(value: number): string {
  if (value >= 1_000_000_000_000) {
    return `$${(value / 1_000_000_000_000).toFixed(2)}T`;
  }
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)}B`;
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="metric-card">
      <span className="metric-label">{label}</span>
      <span className="metric-value">{value}</span>
      {sub !== undefined && <span className="metric-sub">{sub}</span>}
    </div>
  );
}

export function Sidebar({ assets, activeFilter, onFilterChange }: SidebarProps) {
  const totalMarketCap = assets.reduce((sum, a) => sum + a.marketCap, 0);
  const cryptoCount = assets.filter((a) => a.category === 'crypto').length;
  const stockCount = assets.filter((a) => a.category === 'stock').length;

  const biggestGainer = assets.reduce<Asset | null>((best, a) =>
    best === null || a.change24h > best.change24h ? a : best,
    null,
  );

  const biggestLoser = assets.reduce<Asset | null>((worst, a) =>
    worst === null || a.change24h < worst.change24h ? a : worst,
    null,
  );

  const avgChange =
    assets.length > 0
      ? assets.reduce((sum, a) => sum + a.change24h, 0) / assets.length
      : 0;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">AssetTracker</span>
        </div>
        <span className="sidebar-tagline">Live Market Data</span>
      </div>

      {/* ── Portfolio Metrics ─────────────────────────────────────────── */}
      <section className="sidebar-section">
        <h3 className="sidebar-section-title">Portfolio Overview</h3>
        <div className="metrics-grid">
          <MetricCard
            label="Total Mkt Cap"
            value={formatCurrency(totalMarketCap)}
          />
          <MetricCard
            label="Avg 24h Change"
            value={`${avgChange >= 0 ? '+' : ''}${avgChange.toFixed(2)}%`}
            sub={avgChange >= 0 ? 'trending up' : 'trending down'}
          />
          <MetricCard label="Crypto Assets" value={String(cryptoCount)} />
          <MetricCard label="Stock Assets" value={String(stockCount)} />
        </div>
      </section>

      {/* ── Top Movers ───────────────────────────────────────────────── */}
      <section className="sidebar-section">
        <h3 className="sidebar-section-title">Top Movers</h3>
        {biggestGainer !== null && (
          <div className="mover-row">
            <div className="mover-info">
              <span className="mover-ticker">{biggestGainer.ticker}</span>
              <span className="mover-name">{biggestGainer.name}</span>
            </div>
            <span className="badge badge--positive">
              +{biggestGainer.change24h.toFixed(2)}%
            </span>
          </div>
        )}
        {biggestLoser !== null && (
          <div className="mover-row">
            <div className="mover-info">
              <span className="mover-ticker">{biggestLoser.ticker}</span>
              <span className="mover-name">{biggestLoser.name}</span>
            </div>
            <span className="badge badge--negative">
              {biggestLoser.change24h.toFixed(2)}%
            </span>
          </div>
        )}
      </section>

      {/* ── Category Filter Nav ──────────────────────────────────────── */}
      <section className="sidebar-section">
        <h3 className="sidebar-section-title">Filter by Category</h3>
        <nav className="filter-nav">
          {FILTERS.map(({ label, value }) => (
            <button
              key={value}
              className={`filter-btn ${activeFilter === value ? 'filter-btn--active' : ''}`}
              onClick={() => onFilterChange(value)}
            >
              {label}
            </button>
          ))}
        </nav>
      </section>

      {/* ── TODO (Interview Task 4 — Portfolio Allocation Chart) ─────────
       *
       * Add an SVG donut chart here that visualises the split between
       * crypto and stock market-cap contribution to the total portfolio.
       *
       * Requirements:
       *   - No charting library — raw SVG only (stroke-dasharray technique).
       *   - Extract into a separate <DonutChart segments={...} /> component.
       *   - The active filter segment should be visually highlighted.
       *   - Hovering a segment should reveal a tooltip with label + percentage.
       *
       * Starter data shape for DonutChart:
       *   const cryptoValue = assets
       *     .filter(a => a.category === 'crypto')
       *     .reduce((s, a) => s + a.marketCap, 0);
       *   const stockValue = totalMarketCap - cryptoValue;
       *   const segments = [
       *     { label: 'Crypto', value: cryptoValue, color: '#f7931a' },
       *     { label: 'Stocks', value: stockValue,  color: '#0057ff' },
       *   ];
       *
       ── End TODO ──────────────────────────────────────────────────── */}

      <div className="sidebar-footer">
        <span className="status-dot status-dot--live" />
        <span className="sidebar-footer-text">Simulated feed active</span>
      </div>
    </aside>
  );
}
