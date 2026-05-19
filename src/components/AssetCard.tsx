import { Asset } from '../types';

// ---------------------------------------------------------------------------
// AssetCard — rigid, Asset-specific implementation
//
// This component is intentionally over-specified: it knows too much about the
// `Asset` interface. It cannot render a NewsItem, AlertRule, or any other
// data shape without being rewritten.
//
// Challenge 3 asks you to replace this with a generic Card<T> component that
// works for ANY data shape while remaining fully type-safe.
// ---------------------------------------------------------------------------

interface AssetCardProps {
  asset: Asset;
  onClick?: (asset: Asset) => void;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: price < 10 ? 4 : 2,
    maximumFractionDigits: price < 10 ? 4 : 2,
  }).format(price);
}

export function AssetCard({ asset, onClick }: AssetCardProps) {
  const isPositive = asset.change24h >= 0;

  return (
    <article
      className={`asset-card ${isPositive ? 'asset-card--positive' : 'asset-card--negative'}`}
      onClick={() => onClick?.(asset)}
      role={onClick !== undefined ? 'button' : undefined}
      tabIndex={onClick !== undefined ? 0 : undefined}
    >
      <div className="asset-card__header">
        <div>
          <h4 className="asset-card__name">{asset.name}</h4>
          <span className="asset-card__ticker">{asset.ticker}</span>
        </div>
        <span className={`asset-card__category asset-card__category--${asset.category}`}>
          {asset.category}
        </span>
      </div>

      <div className="asset-card__price">{formatPrice(asset.price)}</div>

      <div className="asset-card__footer">
        <span
          className={`asset-card__change ${isPositive ? 'asset-card__change--up' : 'asset-card__change--down'}`}
        >
          {isPositive ? '▲' : '▼'} {Math.abs(asset.change24h).toFixed(2)}% (24h)
        </span>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// TODO (Interview Task 3 — Generic Card<T>) ──────────────────────────────────
//
// The AssetCard above is rigid. Your task is to create a generic replacement
// directly below (or in a new file `Card.tsx`) that looks like this:
//
//
//   interface CardProps<T> {
//     data: T;
//     title:        (item: T) => string;
//     subtitle:     (item: T) => string;
//     badge:        (item: T) => { label: string; positive: boolean };
//     keyExtractor: (item: T) => string;
//     onClick?:     (item: T) => void;
//   }
//
//   // NOTE the trailing comma after <T, — required to stop TypeScript from
//   // misreading <T> as a JSX tag when this is a .tsx file.
//   export function Card<T,>({ data, title, subtitle, badge, onClick }: CardProps<T>) {
//     // Render a card layout using only the values returned by the extractor
//     // functions — no direct property access on `data` allowed.
//     // This keeps the component truly generic.
//   }
//
//
// ── Consuming the generic (replace AssetCard usages in App.tsx) ─────────────
//
//   <Card<Asset>
//     data={asset}
//     title={(a) => a.name}
//     subtitle={(a) => a.ticker}
//     badge={(a) => ({ label: `${a.change24h >= 0 ? '+' : ''}${a.change24h.toFixed(2)}%`, positive: a.change24h >= 0 })}
//     keyExtractor={(a) => a.id}
//   />
//
//
// ── Proving it is genuinely generic (second usage, different shape) ──────────
//
//   interface NewsItem { id: string; headline: string; source: string; }
//
//   const news: NewsItem[] = [
//     { id: '1', headline: 'Fed holds rates steady', source: 'Reuters' },
//     { id: '2', headline: 'BTC ETF inflows hit record', source: 'Bloomberg' },
//   ];
//
//   {news.map((item) => (
//     <Card<NewsItem>
//       key={item.id}
//       data={item}
//       title={(n) => n.headline}
//       subtitle={(n) => n.source}
//       badge={(n) => ({ label: 'News', positive: true })}
//       keyExtractor={(n) => n.id}
//     />
//   ))}
//
//
// ── TypeScript must catch this mistake at compile time ───────────────────────
//
//   // This should produce a type error because `price` is Asset-specific,
//   // not available on NewsItem:
//   <Card<NewsItem>
//     data={newsItem}
//     title={(n) => String(n.price)}   // ← TS error: Property 'price' does not
//                                      //   exist on type 'NewsItem'
//     ...
//   />
//
// ── End TODO ─────────────────────────────────────────────────────────────────
