import { useState } from 'react';
import { CategoryFilter } from './types';
import { useAssets } from './hooks/useAssets';
import { Sidebar } from './components/Sidebar';
import { AssetTable } from './components/AssetTable';
import { AssetCard } from './components/AssetCard';
import './App.css';

// ---------------------------------------------------------------------------
// View mode toggle — table (default) vs. card grid.
// The card grid deliberately uses the rigid AssetCard to set up Challenge 3.
// ---------------------------------------------------------------------------

type ViewMode = 'table' | 'cards';

function LoadingScreen() {
  return (
    <div className="state-screen">
      <div className="spinner" />
      <p className="state-text">Fetching market data…</p>
    </div>
  );
}

function ErrorScreen({ message }: { message: string }) {
  return (
    <div className="state-screen state-screen--error">
      <span className="state-icon">⚠</span>
      <p className="state-text">Failed to load assets</p>
      <p className="state-detail">{message}</p>
    </div>
  );
}

function IdleScreen() {
  return (
    <div className="state-screen">
      <span className="state-icon">◎</span>
      <p className="state-text">Initialising…</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// App — root layout shell
// ---------------------------------------------------------------------------

export default function App() {
  const asyncStatus = useAssets();
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('table');

  // Derive the visible asset list from the loaded data + active filter.
  // This is a cheap in-memory filter — no memoisation needed at this level
  // because the Sidebar and table each have their own useMemo (once you add
  // them in Challenge 2).
  const visibleAssets =
    asyncStatus.status === 'success'
      ? categoryFilter === 'all'
        ? asyncStatus.data
        : asyncStatus.data.filter((a) => a.category === categoryFilter)
      : [];

  // The Sidebar always receives the FULL asset list for accurate portfolio
  // metrics, regardless of the active category filter.
  const allAssets = asyncStatus.status === 'success' ? asyncStatus.data : [];

  return (
    <div className="app">
      {/* ── Sidebar ────────────────────────────────────────────────────── */}
      <Sidebar
        assets={allAssets}
        activeFilter={categoryFilter}
        onFilterChange={setCategoryFilter}
      />

      {/* ── Main content ───────────────────────────────────────────────── */}
      <main className="main">
        <header className="main-header">
          <div className="main-header__left">
            <h1 className="main-title">Market Overview</h1>
            <p className="main-subtitle">
              {categoryFilter === 'all'
                ? 'All tracked assets'
                : `Showing ${categoryFilter} assets only`}
            </p>
          </div>

          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'table' ? 'view-btn--active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Table view"
            >
              ☰ Table
            </button>
            <button
              className={`view-btn ${viewMode === 'cards' ? 'view-btn--active' : ''}`}
              onClick={() => setViewMode('cards')}
              title="Card view"
            >
              ⊞ Cards
            </button>
          </div>
        </header>

        {/* ── Async state machine — exhaustive switch ──────────────────── */}
        {asyncStatus.status === 'idle' && <IdleScreen />}
        {asyncStatus.status === 'loading' && <LoadingScreen />}
        {asyncStatus.status === 'error' && (
          <ErrorScreen message={asyncStatus.error} />
        )}
        {asyncStatus.status === 'success' && (
          <div className="content-area">
            {viewMode === 'table' ? (
              <AssetTable assets={visibleAssets} />
            ) : (
              // ── Card grid (rigid AssetCard — see Challenge 3) ──────────
              // TODO (Interview Task 3): replace <AssetCard> below with the
              // generic <Card<Asset>> component you build in Challenge 3.
              <div className="card-grid">
                {visibleAssets.map((asset) => (
                  <AssetCard
                    key={asset.id}
                    asset={asset}
                    onClick={(a) => console.info('Selected asset:', a.ticker)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
