import { Asset } from '../types';

// ---------------------------------------------------------------------------
// Hardcoded fixture data representing a mixed crypto + equity portfolio.
//
// In production this would be replaced by an API call (REST or WebSocket).
// The shape here must remain compatible with the Asset interface — TypeScript
// will catch drift at compile time because of the explicit annotation below.
// ---------------------------------------------------------------------------

export const MOCK_ASSETS: Asset[] = [
  // ── Crypto ──────────────────────────────────────────────────────────────
  {
    id: 'btc',
    name: 'Bitcoin',
    ticker: 'BTC',
    price: 67_432.18,
    change24h: 2.34,
    category: 'crypto',
    marketCap: 1_327_000_000_000,
    volume24h: 28_400_000_000,
  },
  {
    id: 'eth',
    name: 'Ethereum',
    ticker: 'ETH',
    price: 3_541.07,
    change24h: -1.12,
    category: 'crypto',
    marketCap: 425_000_000_000,
    volume24h: 14_200_000_000,
  },
  {
    id: 'sol',
    name: 'Solana',
    ticker: 'SOL',
    price: 172.93,
    change24h: 5.61,
    category: 'crypto',
    marketCap: 79_800_000_000,
    volume24h: 4_100_000_000,
  },
  {
    id: 'bnb',
    name: 'BNB',
    ticker: 'BNB',
    price: 598.44,
    change24h: 0.87,
    category: 'crypto',
    marketCap: 87_300_000_000,
    volume24h: 1_900_000_000,
  },
  {
    id: 'avax',
    name: 'Avalanche',
    ticker: 'AVAX',
    price: 38.21,
    change24h: -3.45,
    category: 'crypto',
    marketCap: 15_700_000_000,
    volume24h: 620_000_000,
  },
  // ── Equities ─────────────────────────────────────────────────────────────
  {
    id: 'aapl',
    name: 'Apple Inc.',
    ticker: 'AAPL',
    price: 213.07,
    change24h: 0.54,
    category: 'stock',
    marketCap: 3_270_000_000_000,
    volume24h: 52_000_000,
  },
  {
    id: 'nvda',
    name: 'NVIDIA Corp.',
    ticker: 'NVDA',
    price: 875.39,
    change24h: 4.22,
    category: 'stock',
    marketCap: 2_160_000_000_000,
    volume24h: 41_000_000,
  },
  {
    id: 'msft',
    name: 'Microsoft Corp.',
    ticker: 'MSFT',
    price: 421.55,
    change24h: -0.33,
    category: 'stock',
    marketCap: 3_130_000_000_000,
    volume24h: 18_000_000,
  },
  {
    id: 'googl',
    name: 'Alphabet Inc.',
    ticker: 'GOOGL',
    price: 176.32,
    change24h: 1.08,
    category: 'stock',
    marketCap: 2_190_000_000_000,
    volume24h: 22_000_000,
  },
  {
    id: 'tsla',
    name: 'Tesla Inc.',
    ticker: 'TSLA',
    price: 177.81,
    change24h: -2.91,
    category: 'stock',
    marketCap: 567_000_000_000,
    volume24h: 98_000_000,
  },
];

/** Utility used by the live-update hook to retrieve an asset index by id. */
export function getAssetIndexById(assets: Asset[], id: string): number {
  return assets.findIndex((a) => a.id === id);
}
