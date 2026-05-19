import { useState, useEffect } from 'react';
import { AsyncStatus } from '../types';
import { MOCK_ASSETS } from '../data/mockData';

const SIMULATED_FETCH_DELAY_MS = 900;

// ---------------------------------------------------------------------------
// useAssets
//
// Encapsulates all data-fetching concerns so components stay pure UI.
// Returns an AsyncStatus discriminated union — callers must handle every arm.
//
// Current state: simulates a one-shot REST fetch.
// Challenge 1 asks you to extend this into a continuous live-price stream.
// ---------------------------------------------------------------------------

export function useAssets(): AsyncStatus {
  const [status, setStatus] = useState<AsyncStatus>({ status: 'idle' });

  // ── Initial fetch simulation ─────────────────────────────────────────────
  useEffect(() => {
    setStatus({ status: 'loading' });

    const fetchTimer = setTimeout(() => {
      // Simulate a successful API response by resolving with the mock fixture.
      // In production, replace with: const data = await apiClient.get('/assets')
      setStatus({ status: 'success', data: MOCK_ASSETS });
    }, SIMULATED_FETCH_DELAY_MS);

    // Cleanup: cancel the pending timer if the component unmounts before it
    // fires — prevents a setState call on an unmounted component.
    return () => clearTimeout(fetchTimer);
  }, []);

  // ── TODO (Interview Task 1 — Live Price Streaming) ───────────────────────
  //
  // The block below should simulate a WebSocket price-update stream using
  // setInterval. Read the full requirements in README.md (Challenge 1) first.
  //
  // Skeleton to complete:
  //
  // useEffect(() => {
  //   // Guard: only start the stream once data has loaded.
  //   // Hint: what happens if you run this effect when status.status !== 'success'?
  //   if (status.status !== 'success') return;
  //
  //   const intervalId = setInterval(() => {
  //     setStatus((prev) => {
  //       // IMPORTANT: always use the functional updater form here.
  //       // If you write setStatus({ status: 'success', data: updatedData })
  //       // directly, you close over the *stale* `status` from the render
  //       // in which this effect ran — not the latest state. The functional
  //       // form receives the current state as `prev`, sidestepping the bug.
  //       if (prev.status !== 'success') return prev;
  //
  //       // 1. Pick 1–3 random asset indices to update this tick.
  //       // 2. For each, compute a price delta: ±(0.5% – 2%) of current price.
  //       // 3. Return a new state object with a *new* array (immutability matters
  //       //    for React to detect the change and re-render).
  //       //
  //       // const updatedData = prev.data.map((asset, idx) => { ... });
  //       // return { status: 'success', data: updatedData };
  //
  //       return prev; // ← remove this line once implemented
  //     });
  //   }, 2000);
  //
  //   // TODO: return a cleanup function that calls clearInterval(intervalId).
  //   // Without it, the interval fires forever — even after the component that
  //   // called this hook has been removed from the tree (memory leak).
  //
  // }, [status.status]);
  // ── End TODO ─────────────────────────────────────────────────────────────

  return status;
}
