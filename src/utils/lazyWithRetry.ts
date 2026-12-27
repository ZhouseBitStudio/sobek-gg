import { lazy, type ComponentType } from 'react';

const RELOAD_KEY = 'sobek_chunk_reload_at';
const RELOAD_COOLDOWN_MS = 8_000;

export function isChunkLoadError(err: unknown): boolean {
  const e = err as { name?: string; message?: string; cause?: unknown } | null | undefined;
  const msg = `${e?.name || ''} ${e?.message || ''} ${e?.cause || ''} ${String(err || '')}`;
  return (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('error loading dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    msg.includes('ChunkLoadError') ||
    msg.includes('Unable to preload CSS') ||
    msg.includes('Failed to load module script') ||
    msg.includes('Load failed') ||
    msg.includes("Unexpected token '<'") ||
    msg.includes('is not a valid JavaScript') ||
    /MIME type|ERR_ABORTED|404|dynamically imported|module script/i.test(msg)
  );
}

/**
 * Reloads the page once when a stale hashed asset fails after a fresh deploy,
 * with a cooldown guard in sessionStorage so it can never loop.
 */
export function tryReloadOnStaleChunk(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || '0');
    const now = Date.now();
    if (!last || now - last > RELOAD_COOLDOWN_MS) {
      sessionStorage.setItem(RELOAD_KEY, String(now));
      // Reload directly from the server (HTML has Cache-Control: no-store).
      window.location.reload();
      return true;
    }
  } catch {
    // sessionStorage unavailable (private browsing edge case) — do not loop.
  }
  return false;
}

/**
 * Wraps React.lazy with one quick retry on transient network blips and a single
 * automatic page refresh if a deployment replaced the chunk filename.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (firstErr) {
      // Wait briefly and retry once for transient network drops.
      await new Promise((r) => setTimeout(r, 350));
      try {
        return await importer();
      } catch (secondErr) {
        if (isChunkLoadError(secondErr) || isChunkLoadError(firstErr)) {
          if (tryReloadOnStaleChunk()) {
            // Keep Suspense pending while the browser reloads fresh HTML.
            return await new Promise<{ default: T }>(() => {});
          }
        }
        throw secondErr;
      }
    }
  });
}
