/**
 * Clean History API routing helpers (no `#/` hashes in visible URLs),
 * with automatic backward-compatibility for legacy `#/...` links.
 */

export function toCleanPath(hashOrPath: string): string {
  const trimmed = hashOrPath.trim();
  if (!trimmed || trimmed === '#' || trimmed === '#/') return '/';
  const withoutHash = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed;
  return withoutHash.startsWith('/') ? withoutHash : `/${withoutHash}`;
}

export function getRouteParts(): string[] {
  if (typeof window === 'undefined') return [];
  const raw = window.location.hash.startsWith('#/')
    ? window.location.hash.replace(/^#\/?/, '').split('?')[0].split('/').filter(Boolean)
    : window.location.pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  return (raw[0] || '').toLowerCase() === 'en' ? raw.slice(1) : raw;
}

export function getRouteQueryParam(name: string): string {
  if (typeof window === 'undefined') return '';
  const hashQuery = window.location.hash.includes('?') ? window.location.hash.split('?')[1] : '';
  if (hashQuery) {
    const v = new URLSearchParams(hashQuery).get(name);
    if (v) return v;
  }
  return new URLSearchParams(window.location.search).get(name) || '';
}

export function getCurrentRoutePath(): string {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash.startsWith('#/')) {
    return toCleanPath(window.location.hash);
  }
  return `${window.location.pathname || '/'}${window.location.search || ''}`;
}

export function isEnActive(): boolean {
  if (typeof window === 'undefined') return false;
  const p = (window.location.pathname || '').toLowerCase();
  if (p === '/en' || p.startsWith('/en/')) return true;
  try {
    return document.documentElement.lang === 'en';
  } catch {
    return false;
  }
}

export function withCurrentLangPrefix(path: string): string {
  const clean = toCleanPath(path);
  if (/^https?:\/\//i.test(clean) || clean.startsWith('/api/') || clean.startsWith('/en/') || clean === '/en' || clean.startsWith('/ar/') || clean === '/ar') {
    return clean;
  }
  if (!isEnActive()) return clean;
  return clean === '/' ? '/en' : `/en${clean}`;
}

export function navigateRoute(target: string, replace = false): void {
  const nextPath = withCurrentLangPrefix(target);
  const current = `${window.location.pathname}${window.location.search}`;
  if (current === nextPath && !window.location.hash) return;
  if (replace) {
    window.history.replaceState(null, '', nextPath);
  } else {
    window.history.pushState(null, '', nextPath);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function replaceRoute(target: string): void {
  const nextPath = withCurrentLangPrefix(target);
  const current = `${window.location.pathname}${window.location.search}`;
  if (current === nextPath && !window.location.hash) return;
  window.history.replaceState(null, '', nextPath);
}
