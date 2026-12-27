import { cachedJsonFetch } from './cachedFetch';

export interface AuthUser {
  id: string;
  email: string;
  username: string;
}

export interface UserCloudData {
  favorites: string[];
  notifyIds: string[];
  coachThreads?: unknown[];
  clearCoachThreads?: boolean;
  prefs: Record<string, unknown>;
  hasGeminiKey?: boolean;
  geminiKey?: string;
}

export interface AuthResponse {
  ok: boolean;
  user?: AuthUser | null;
  isAdmin?: boolean;
  data?: UserCloudData;
  coachThreadsDeferred?: boolean;
  error?: string;
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'same-origin',
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  const data = (await res.json().catch(() => null)) as T | null;
  if (!data) {
    throw new Error('تعذر الاتصال بالسيرفر');
  }
  return data;
}

const AUTH_HINT_KEY = 'sobek_auth_hint';

function setAuthHint(signedIn: boolean): void {
  try {
    if (signedIn) {
      localStorage.setItem(AUTH_HINT_KEY, '1');
    } else {
      localStorage.removeItem(AUTH_HINT_KEY);
    }
    sessionStorage.removeItem('sobek_cf_v1:/api/auth/me');
  } catch {
    // ignore
  }
}

export async function fetchAuthMe(): Promise<AuthResponse> {
  // Fast path: consume auth state embedded in the initial HTML by the Worker
  // so BOTH anonymous and signed-in visitors take literally 1 Worker request total!
  if (typeof window !== 'undefined') {
    const win = window as unknown as { __SOBEK_AUTH__?: AuthResponse };
    if (win.__SOBEK_AUTH__ !== undefined) {
      const embedded = win.__SOBEK_AUTH__;
      delete win.__SOBEK_AUTH__;
      if (embedded?.user) setAuthHint(true);
      else if (embedded?.ok && !embedded.user) setAuthHint(false);
      return embedded;
    }
  }

  // Skip calling /api/auth/me completely for anonymous visitors (99% of traffic)
  // unless they have signed in before or are returning from Google OAuth.
  let shouldCheck = false;
  let isOAuthReturn = false;
  try {
    const hasHint = localStorage.getItem(AUTH_HINT_KEY) === '1';
    const hasCookieHint =
      typeof document !== 'undefined' &&
      /(?:^|;\s*)(horus_session|sobek_session|session|auth_hint)=/i.test(document.cookie || '');
    isOAuthReturn =
      typeof window !== 'undefined' &&
      /(?:[?&])(auth|code|login|google|oauth|state|error)=/i.test(window.location.search || '');
    shouldCheck = hasHint || hasCookieHint || isOAuthReturn;
  } catch {
    shouldCheck = true;
  }
  if (!shouldCheck) {
    return { ok: true, user: null };
  }

  if (isOAuthReturn) {
    try {
      sessionStorage.removeItem('sobek_cf_v1:/api/auth/me');
    } catch {
      // ignore
    }
    try {
      const freshRes = await fetch('/api/auth/me', {
        credentials: 'same-origin',
        cache: 'no-store',
      });
      const fresh = (await freshRes.json().catch(() => null)) as AuthResponse | null;
      if (fresh?.user) {
        setAuthHint(true);
      }
      return fresh || { ok: false, user: null };
    } catch {
      return { ok: false, user: null };
    }
  }

  try {
    sessionStorage.removeItem('sobek_cf_v1:/api/auth/me');
    const freshRes = await fetch('/api/auth/me', {
      credentials: 'same-origin',
      cache: 'no-store',
    });
    const fresh = (await freshRes.json().catch(() => null)) as AuthResponse | null;
    if (fresh?.user) {
      setAuthHint(true);
    } else if (fresh && fresh.ok && !fresh.user) {
      setAuthHint(false);
    }
    return fresh || { ok: false, user: null };
  } catch {
    return { ok: false, user: null };
  }
}

export async function loginAccount(email: string, password: string): Promise<AuthResponse> {
  setAuthHint(false);
  const res = await requestJson<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  if (res.ok && res.user) setAuthHint(true);
  return res;
}

export async function registerAccount(
  email: string,
  username: string,
  password: string,
  seedData?: Partial<UserCloudData>
): Promise<AuthResponse> {
  setAuthHint(false);
  const res = await requestJson<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, username, password, seedData }),
  });
  if (res.ok && res.user) setAuthHint(true);
  return res;
}

export async function logoutAccount(): Promise<{ ok: boolean }> {
  setAuthHint(false);
  try {
    return await requestJson<{ ok: boolean }>('/api/auth/logout', {
      method: 'POST',
      body: '{}',
    });
  } catch {
    return { ok: false };
  }
}

export async function syncUserCloudData(
  data: Partial<UserCloudData>
): Promise<{ ok: boolean; hasGeminiKey?: boolean; error?: string }> {
  try {
    sessionStorage.removeItem('sobek_cf_v1:/api/auth/me');
  } catch {
    // ignore
  }
  try {
    return await requestJson<{ ok: boolean; hasGeminiKey?: boolean; error?: string }>('/api/user/sync', {
      method: 'POST',
      keepalive: true,
      body: JSON.stringify(data),
    });
  } catch {
    return { ok: false, error: 'تعذر مزامنة البيانات' };
  }
}

export async function fetchUserGeminiKey(): Promise<{ ok: boolean; hasGeminiKey: boolean; geminiKey: string }> {
  try {
    const res = await fetch('/api/user/gemini-key', {
      credentials: 'same-origin',
      cache: 'no-store',
    });
    const json = (await res.json().catch(() => null)) as {
      ok?: boolean;
      hasGeminiKey?: boolean;
      geminiKey?: string;
    } | null;
    if (res.ok && json?.ok) {
      return {
        ok: true,
        hasGeminiKey: Boolean(json.hasGeminiKey && json.geminiKey),
        geminiKey: typeof json.geminiKey === 'string' ? json.geminiKey : '',
      };
    }
    return { ok: false, hasGeminiKey: false, geminiKey: '' };
  } catch {
    return { ok: false, hasGeminiKey: false, geminiKey: '' };
  }
}

export async function syncUserGeminiKey(
  geminiKey: string
): Promise<{ ok: boolean; hasGeminiKey?: boolean; error?: string }> {
  return syncUserCloudData({ geminiKey });
}

export async function fetchDeferredCoachThreads(): Promise<unknown[] | null> {
  try {
    const res = await fetch('/api/auth/me', {
      credentials: 'same-origin',
      cache: 'no-store',
    });
    const json = (await res.json().catch(() => null)) as AuthResponse | null;
    if (json?.ok && Array.isArray(json.data?.coachThreads)) {
      return json.data.coachThreads;
    }
    return null;
  } catch {
    return null;
  }
}

export async function fetchSiteOverrides(): Promise<{ ok: boolean; creators: unknown[]; champions: unknown[] }> {
  // Read the static R2 snapshot first (0 Worker invocations per visitor!),
  // and silently fall back to /api/site-overrides if unavailable.
  const r2 = await cachedJsonFetch<{ ok: boolean; creators: unknown[]; champions: unknown[] }>(
    'https://live.sobekgg.com/overrides.json',
    10 * 60 * 1000,
    { timeoutMs: 3500 }
  );
  if (r2 && r2.ok && Array.isArray(r2.creators)) return r2;

  const data = await cachedJsonFetch<{ ok: boolean; creators: unknown[]; champions: unknown[] }>(
    '/api/site-overrides',
    10 * 60 * 1000,
    { timeoutMs: 4000 }
  );
  return data || { ok: false, creators: [], champions: [] };
}

export interface AdminOverviewData {
  ok: boolean;
  users: Array<{ id: string; email: string; username: string; created_at: number }>;
  banned: Array<{ email: string; reason: string; banned_at: number }>;
  creators: Array<Record<string, unknown>>;
  champions: Array<Record<string, unknown>>;
  error?: string;
}

export async function fetchAdminOverview(): Promise<AdminOverviewData> {
  return requestJson<AdminOverviewData>('/api/admin/overview', { method: 'GET' });
}

export async function adminBanEmail(email: string, reason = ''): Promise<{ ok: boolean; error?: string }> {
  return requestJson<{ ok: boolean; error?: string }>('/api/admin/ban', {
    method: 'POST',
    body: JSON.stringify({ email, reason }),
  });
}

export async function adminUnbanEmail(email: string): Promise<{ ok: boolean; error?: string }> {
  return requestJson<{ ok: boolean; error?: string }>('/api/admin/unban', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export async function adminSaveCreator(creator: Record<string, unknown>): Promise<{ ok: boolean; creator?: unknown; error?: string }> {
  return requestJson<{ ok: boolean; creator?: unknown; error?: string }>('/api/admin/creators', {
    method: 'POST',
    body: JSON.stringify({ creator }),
  });
}

export async function adminDeleteCreator(id: string): Promise<{ ok: boolean; error?: string }> {
  return requestJson<{ ok: boolean; error?: string }>(`/api/admin/creators?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export async function adminSaveChampion(game: 'wild-rift' | 'lol-pc', champion: Record<string, unknown>): Promise<{ ok: boolean; champion?: unknown; error?: string }> {
  return requestJson<{ ok: boolean; champion?: unknown; error?: string }>('/api/admin/champions', {
    method: 'POST',
    body: JSON.stringify({ game, champion }),
  });
}

export async function adminDeleteChampion(id: string): Promise<{ ok: boolean; error?: string }> {
  return requestJson<{ ok: boolean; error?: string }>(`/api/admin/champions?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
