import { BRAND_MARK } from './components/brandMark';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { lazyWithRetry } from './utils/lazyWithRetry';
import { AppShell } from './components/AppShell';
import { MaintenanceGate } from './components/MaintenanceGate';
import { HomeOverview } from './components/HomeOverview';

// Toggle to `false` when reopening the site to the public.
const MAINTENANCE_MODE = true;
import type { SearchSuggestion } from './components/GlobalSearchView';
import { INITIAL_CREATORS } from './data/creatorsData';
import { CROSSHAIR_PRESETS, VALORANT_SETUPS, VALORANT_TRICKS } from './data/valorantData';
import {
  type DDragonChampionSummary,
  type DDragonItemInfo,
  type DDragonSummonerSpell,
  type LiveTwitchStreamInfo,
  type ValorantApiAgent,
  type ValorantApiMap,
  type ValorantApiWeapon,
  fetchAllItems,
  fetchAllLolChampions,
  fetchAllSummonerSpells,
  fetchAllValorantAgents,
  fetchLatestDDragonVersion,
  fetchValorantMaps,
  fetchValorantWeapons,
} from './services/riotApi';
import type { CreatorProfile, CrosshairPreset, Lang, MobaBuild, NavSection, TrickEntry, ValorantSetup } from './types';
import { getRouteParts, navigateRoute, replaceRoute, toCleanPath } from './utils/navigation';
import { loadSiteBootstrap } from './utils/cachedFetch';
import {
  autoSyncAppPushSubscription,
  isStandaloneInstalledApp,
  subscribeToFavoriteLivePush,
  syncPushFavorites,
} from './utils/pushClient';
import { fetchAuthMe, fetchSiteOverrides, fetchUserGeminiKey, logoutAccount, syncUserCloudData, type AuthUser, type UserCloudData } from './utils/authClient';
import { getSavedUserGeminiKey, saveUserGeminiKey } from './utils/directAiClient';
import { loadCoachMemory, mergeCoachMemory, type CoachPlayerMemory } from './utils/coachMemory';

// Lazy-loaded views for high initial performance & small chunks
const ChampionsDirectoryView = lazyWithRetry(() =>
  import('./components/ChampionsDirectoryView').then((m) => ({ default: m.ChampionsDirectoryView }))
);
const ValorantView = lazyWithRetry(() =>
  import('./components/ValorantView').then((m) => ({ default: m.ValorantView }))
);
const LeaksView = lazyWithRetry(() =>
  import('./components/LeaksView').then((m) => ({ default: m.LeaksView }))
);
const RuneterraLoreView = lazyWithRetry(() =>
  import('./components/RuneterraLoreView').then((m) => ({ default: m.RuneterraLoreView }))
);
const SettingsAdminView = lazyWithRetry(() =>
  import('./components/SettingsAdminView').then((m) => ({ default: m.SettingsAdminView }))
);

const GlobalSearchView = lazyWithRetry(() =>
  import('./components/GlobalSearchView').then((m) => ({ default: m.GlobalSearchView }))
);

const GlossaryView = lazyWithRetry(() =>
  import('./components/GlossaryView').then((m) => ({ default: m.GlossaryView }))
);

const TipsGuideView = lazyWithRetry(() =>
  import('./components/TipsGuideView').then((m) => ({ default: m.TipsGuideView }))
);

const PlayerView = lazyWithRetry(() =>
  import('./components/PlayerView').then((m) => ({ default: m.PlayerView }))
);
const CreatorsHubView = lazyWithRetry(() =>
  import('./components/CreatorsHubView').then((m) => ({ default: m.CreatorsHubView }))
);
const ItemsEncyclopediaTab = lazyWithRetry(() =>
  import('./components/ItemsEncyclopediaTab').then((m) => ({ default: m.ItemsEncyclopediaTab }))
);
const MatchDetailView = lazyWithRetry(() =>
  import('./components/MatchDetailView').then((m) => ({ default: m.MatchDetailView }))
);
const DownloadView = lazyWithRetry(() =>
  import('./components/DownloadView').then((m) => ({ default: m.DownloadView }))
);

function getHashParts(): string[] {
  return getRouteParts();
}

const VALID_SECTIONS: NavSection[] = [
  'home',
  'wild-rift',
  'lol-pc',
  'items',
  'valorant',
  'leaks',
  'lore',
  'glossary',
  'tips',
  'player',
  'esports',
  'teams',
  'matches',
  'match-detail',
  'streamers',
  'search',
  'about',
  'contact',
  'privacy',
  'terms',
  'download',
  'settings',
];

function resolveSectionFromParts(rawParts: string[]): NavSection {
  const parts = (rawParts[0] || '').split('?')[0].toLowerCase() === 'en' ? rawParts.slice(1) : rawParts;
  if (parts.length === 0) return 'home';
  // A route can carry its parameters in the hash query, as the player page does,
  // so the first segment is compared without them.
  const head0 = (parts[0] || '').split('?')[0];
  if (head0 === 'tools') return 'items';
  if (head0 === 'matches') return 'matches';
  if (head0 === 'match') return 'match-detail';
  if (head0 === 'glossary') return 'glossary';
  if (head0 === 'terms') return 'terms';
  if (head0 === 'tips' || head0 === 'tricks') return 'tips';
  if (head0 === 'sobek-ai' || head0 === 'horus-ai') return 'home';
  if (head0 === 'player') return 'player';
  // Old links called this page creators; it has always been the streamers page.
  if (head0 === 'creators') return 'streamers';
  if (head0 === 'esports' && parts[1] === 'matches') return 'matches';
  if (head0 === 'esports' && parts[1] === 'teams') return 'teams';
  // Legacy link: the leaks page used to live under /esports/leaks.
  if (head0 === 'esports' && parts[1] === 'leaks') return 'leaks';
  const first = parts[0] as NavSection;
  return VALID_SECTIONS.includes(first) ? first : 'not-found';
}

export function App() {
  const [activeSection, setActiveSection] = useState<NavSection>(() => {
    const fromRoute = resolveSectionFromParts(getHashParts());
    if (fromRoute !== 'home') return fromRoute;
    // A path-based deep link whose first segment is not a section is a wrong
    // address: show the not-found view instead of pretending it is home.
    const seg = (window.location.pathname || '/').split('/').filter(Boolean)[0] || '';
    const legacy = ['tools', 'creators', 'player', 'matches', 'glossary', 'tips', 'tricks', 'horus-ai'];
    if (seg && !VALID_SECTIONS.includes(seg as NavSection) && !legacy.includes(seg)) return 'not-found';
    return 'home';
  });
  const [matchSubTab, setMatchSubTab] = useState<'live' | 'upcoming' | 'results' | undefined>(undefined);
  // The home stat band opens the matches section straight on one filter.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<'live' | 'upcoming' | 'results'>).detail;
      if (detail === 'live' || detail === 'upcoming' || detail === 'results') {
        setMatchSubTab(detail);
        setActiveSection('matches');
      }
    };
    window.addEventListener('horus:open-matches', onOpen as EventListener);
    return () => window.removeEventListener('horus:open-matches', onOpen as EventListener);
  }, []);
  // Whenever the visitor moves to another section, start that section from its
  // top. Without this, a click from deep down a long page (the Items card on the
  // home page, a footer link) kept the old scroll offset and dropped the visitor
  // into the middle, or the end, of the section they had just opened.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return;
      const rawHref = anchor.getAttribute('href') || '';
      if (rawHref.startsWith('/') && !rawHref.startsWith('//') && !rawHref.startsWith('/api/')) {
        e.preventDefault();
        navigateRoute(rawHref);
      }
    };
    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);

  const previousSectionRef = useRef<NavSection | null>(null);
  useEffect(() => {
    const previous = previousSectionRef.current;
    previousSectionRef.current = activeSection;
    if (previous !== null && previous !== activeSection) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [activeSection]);
  const [itemsGame, setItemsGame] = useState<'wild-rift' | 'lol-pc'>(() => {
    const parts = getHashParts();
    return parts[0] === 'items' && parts[1] === 'lol-pc' ? 'lol-pc' : 'wild-rift';
  });
  const [itemSlug, setItemSlug] = useState<string | undefined>(() => {
    const parts = getHashParts();
    if (parts[0] === 'items' && parts[2]) {
      try {
        return decodeURIComponent(parts.slice(2).join('/'));
      } catch {
        return parts.slice(2).join('/');
      }
    }
    return undefined;
  });
  const [navResetNonce, setNavResetNonce] = useState(0);
  const [esportsGame, setEsportsGame] = useState<'all' | 'wild-rift' | 'lol-pc' | 'valorant'>('all');
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const p = (window.location.pathname || '/').toLowerCase();
      if (p === '/en' || p.startsWith('/en/')) return 'en';
      const saved = localStorage.getItem('horus_lang');
      if (saved === 'en' || saved === 'ar') return saved;
      const browserLang = (navigator.languages?.[0] || navigator.language || '').toLowerCase();
      if (browserLang.startsWith('en')) return 'en';
      if (browserLang.startsWith('ar')) return 'ar';
      return 'ar';
    } catch {
      return 'ar';
    }
  });
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('rift_val_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [searchQuery, setSearchQuery] = useState(() => {
    const parts = getHashParts();
    if (parts[0] === 'search' && parts[1]) {
      try {
        return decodeURIComponent(parts.slice(1).join('/'));
      } catch {
        return parts.slice(1).join('/');
      }
    }
    if (parts[0] === 'search') {
      try {
        return new URLSearchParams(window.location.search).get('q')?.trim() || '';
      } catch {
        return '';
      }
    }
    return '';
  });
  const [searchSuggestions, setSearchSuggestions] = useState<SearchSuggestion[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<{
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
  } | null>(null);
  const [isAppInstalled, setIsAppInstalled] = useState(() => isStandaloneInstalledApp());
  const [showAppPushBanner, setShowAppPushBanner] = useState(() => {
    if (typeof window === 'undefined' || !isStandaloneInstalledApp()) return false;
    if (!('Notification' in window)) return false;
    return Notification.permission === 'default';
  });
  const [appPushBusy, setAppPushBusy] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as unknown as {
        prompt: () => Promise<void>;
        userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
      });
    };
    const onAppInstalled = () => {
      setDeferredInstallPrompt(null);
      setIsAppInstalled(true);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const [liveVersion, setLiveVersion] = useState('16.24.1');
  const [allChampions, setAllChampions] = useState<DDragonChampionSummary[]>([]);
  const [allItems, setAllItems] = useState<Record<string, DDragonItemInfo>>({});
  const [allSpells, setAllSpells] = useState<DDragonSummonerSpell[]>([]);
  const [loadingChampions, setLoadingChampions] = useState(true);
  const [allAgents, setAllAgents] = useState<ValorantApiAgent[]>([]);
  const [mobaBuilds, setMobaBuilds] = useState<MobaBuild[]>([]);
  const [proTricks, setProTricks] = useState<TrickEntry[]>([]);
  const [valorantSetups, setValorantSetups] = useState<ValorantSetup[]>([]);
  const [valorantTricks, setValorantTricks] = useState<TrickEntry[]>([]);
  const [crosshairPresets, setCrosshairPresets] = useState<CrosshairPreset[]>([]);
  const [loadingAgents, setLoadingAgents] = useState(true);
  const [allWeapons, setAllWeapons] = useState<ValorantApiWeapon[]>([]);
  const [allMaps, setAllMaps] = useState<ValorantApiMap[]>([]);
  // English champion names (en_US champion.json) are only needed to search by
  // English name, so they are fetched on the first search instead of with the
  // Arabic catalog; the cache lets a later catalog refresh re-apply them.
  const enChampionNamesRef = useRef<Record<string, string>>({});
  const enChampionNamesVersionRef = useRef('');
  const [liveTwitchMap, setLiveTwitchMap] = useState<Record<string, LiveTwitchStreamInfo>>({});
  const [liveKickMap, setLiveKickMap] = useState<Record<string, LiveTwitchStreamInfo>>({});
  const [liveYoutubeMap, setLiveYoutubeMap] = useState<Record<string, LiveTwitchStreamInfo>>({});
  const [syncNonce, setSyncNonce] = useState(0);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('rift_val_saved');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [notifyCreatorIds, setNotifyCreatorIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('horus_live_notify_ids');
      if (raw) return JSON.parse(raw);
      const savedRaw = localStorage.getItem('rift_val_saved');
      return savedRaw ? JSON.parse(savedRaw) : [];
    } catch {
      return [];
    }
  });

  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [adminCreators, setAdminCreators] = useState<CreatorProfile[]>([]);
  const cloudSyncReadyRef = useRef(false);
  const coachThreadsDirtyRef = useRef(false);
  const coachThreadsClearRef = useRef(false);

  const [cloudSyncBump, setCloudSyncBump] = useState(0);

  const readLocalCoachThreads = (): unknown[] => {
    try {
      const raw = localStorage.getItem('horus_coach_threads_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 25) : [];
    } catch {
      return [];
    }
  };

  const readLocalFabHidden = (): boolean => {
    try {
      return localStorage.getItem('horus_fab_hidden_v1') === '1';
    } catch {
      return false;
    }
  };

  // Ids the user explicitly un-favorited on this device. Cloud sync merges
  // by union, so without this tombstone a removal made just before a
  // refresh (before the debounced sync lands) resurrects from cloud data.
  const readRemovedFavoriteIds = (): string[] => {
    try {
      const raw = localStorage.getItem('horus_favorites_removed_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  };

  const applyCloudData = (data?: UserCloudData, userId?: string | null) => {
    if (!data) return;
    if (userId && data.hasGeminiKey && !getSavedUserGeminiKey(userId)) {
      void fetchUserGeminiKey().then((res) => {
        if (res.ok && res.geminiKey) {
          saveUserGeminiKey(res.geminiKey, userId);
          window.dispatchEvent(new CustomEvent('horus:gemini-key-synced', { detail: { accountId: userId, key: res.geminiKey } }));
        }
      });
    }
    const removed = new Set(readRemovedFavoriteIds());
    if (Array.isArray(data.favorites) && data.favorites.length > 0) {
      setSavedIds((prev) =>
        Array.from(new Set([...prev, ...data.favorites])).filter((id) => !removed.has(id)).slice(0, 200)
      );
    }
    if (Array.isArray(data.notifyIds) && data.notifyIds.length > 0) {
      setNotifyCreatorIds((prev) =>
        Array.from(new Set([...prev, ...data.notifyIds])).filter((id) => !removed.has(id)).slice(0, 200)
      );
    }
    if (Array.isArray(data.coachThreads) && data.coachThreads.length > 0) {
      try {
        const local = readLocalCoachThreads() as Array<{ id?: string }>;
        const mergedMap = new Map<string, unknown>();
        for (const t of data.coachThreads as Array<{ id?: string }>) {
          if (t && typeof t === 'object' && typeof t.id === 'string') mergedMap.set(t.id, t);
        }
        for (const t of local) {
          if (t && typeof t === 'object' && typeof t.id === 'string' && !mergedMap.has(t.id)) {
            mergedMap.set(t.id, t);
          }
        }
        const merged = Array.from(mergedMap.values()).slice(0, 25);
        if (merged.length > 0) {
          localStorage.setItem('horus_coach_threads_v1', JSON.stringify(merged));
        }
      } catch {
        // ignore storage errors
      }
    }
    const prefs = data.prefs;
    if (prefs && typeof prefs === 'object') {
      const p = (window.location.pathname || '/').toLowerCase();
      const hasUrlLang = p === '/en' || p.startsWith('/en/');
      let hasLocalLang = false;
      try {
        const saved = localStorage.getItem('horus_lang');
        hasLocalLang = saved === 'ar' || saved === 'en';
      } catch {
        // ignore storage errors
      }
      if (!hasUrlLang && !hasLocalLang && (prefs.lang === 'ar' || prefs.lang === 'en')) {
        setLang(prefs.lang);
      }
      if (prefs.theme === 'dark' || prefs.theme === 'light') {
        let hasLocalTheme = false;
        try {
          const saved = localStorage.getItem('rift_val_theme');
          hasLocalTheme = saved === 'dark' || saved === 'light';
        } catch {
          hasLocalTheme = false;
        }
        if (!hasLocalTheme) setTheme(prefs.theme);
      }
      if (typeof prefs.fabHidden === 'boolean') {
        try {
          localStorage.setItem('horus_fab_hidden_v1', prefs.fabHidden ? '1' : '0');
          window.dispatchEvent(new Event('horus:prefs-synced'));
        } catch {
          // ignore
        }
      }
      if (typeof prefs.avatarUrl === 'string' && prefs.avatarUrl.startsWith('data:image/')) {
        try {
          localStorage.setItem('horus_user_avatar_v1', prefs.avatarUrl);
          window.dispatchEvent(new Event('horus:prefs-synced'));
        } catch {
          // ignore
        }
      }
      if (Array.isArray(prefs.customCreators) && prefs.customCreators.length > 0) {
        const remoteCreators = (prefs.customCreators as CreatorProfile[]).filter(
          (c) => c && typeof c === 'object' && typeof c.id === 'string' && typeof c.name === 'string'
        );
        if (remoteCreators.length > 0) {
          setCustomCreators((prev) => {
            const byId = new Map<string, CreatorProfile>();
            for (const c of prev) byId.set(c.id, c);
            for (const c of remoteCreators) {
              if (!byId.has(c.id)) byId.set(c.id, c);
            }
            return Array.from(byId.values()).slice(0, 50);
          });
        }
      }
      if (prefs.coachMemory && typeof prefs.coachMemory === 'object') {
        mergeCoachMemory(prefs.coachMemory as Partial<CoachPlayerMemory>);
      }
    }
  };

  useEffect(() => {
    const onSyncNeeded = (ev: Event) => {
      const detail = (ev as CustomEvent<{ coachThreads?: boolean; clearCoachThreads?: boolean }>).detail;
      if (detail?.coachThreads) coachThreadsDirtyRef.current = true;
      if (detail?.clearCoachThreads) coachThreadsClearRef.current = true;
      setCloudSyncBump((n) => n + 1);
    };
    window.addEventListener('horus:cloud-sync-needed', onSyncNeeded);
    return () => window.removeEventListener('horus:cloud-sync-needed', onSyncNeeded);
  }, []);

  const loadOverrides = () => {
    void fetchSiteOverrides().then((res) => {
      if (res.ok && Array.isArray(res.creators)) {
        setAdminCreators(res.creators as CreatorProfile[]);
      }
    });
  };

  useEffect(() => {
    let active = true;
    loadOverrides();
    void fetchAuthMe()
      .then((res) => {
        if (!active) return;
        if (res.ok && res.user) {
          setAuthUser(res.user);
          setIsAdmin(Boolean(res.isAdmin));
          try {
            if (res.coachThreadsDeferred) sessionStorage.setItem('sobek_coach_threads_deferred', '1');
            else sessionStorage.removeItem('sobek_coach_threads_deferred');
          } catch {
            // ignore
          }
          applyCloudData(res.data, res.user.id);
        }
        cloudSyncReadyRef.current = true;
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const [customCreators, setCustomCreators] = useState<CreatorProfile[]>(() => {
    try {
      const raw = localStorage.getItem('rift_val_custom_creators');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const buildCloudSnapshot = (): UserCloudData => {
    const includeThreads = coachThreadsDirtyRef.current;
    const clearThreads = coachThreadsClearRef.current;
    coachThreadsDirtyRef.current = false;
    coachThreadsClearRef.current = false;
    const snapshot: UserCloudData = {
      favorites: savedIds,
      notifyIds: notifyCreatorIds,
      prefs: {
        lang,
        theme,
        fabHidden: readLocalFabHidden(),
        avatarUrl: (() => {
          try {
            return localStorage.getItem('horus_user_avatar_v1') || '';
          } catch {
            return '';
          }
        })(),
        customCreators: customCreators.slice(0, 50),
        coachMemory: loadCoachMemory(),
      },
    };
    if (includeThreads) {
      snapshot.coachThreads = readLocalCoachThreads();
      if (clearThreads) snapshot.clearCoachThreads = true;
    }
    return snapshot;
  };

  useEffect(() => {
    if (!authUser || !cloudSyncReadyRef.current) return;
    const timer = window.setTimeout(() => {
      void syncUserCloudData(buildCloudSnapshot());
    }, 600);
    return () => window.clearTimeout(timer);
  }, [authUser, savedIds, notifyCreatorIds, lang, theme, customCreators, cloudSyncBump]);

  const allCreators = useMemo(() => [...adminCreators, ...customCreators, ...INITIAL_CREATORS], [adminCreators, customCreators]);

  useEffect(() => {
    const needsMobaData = activeSection === 'wild-rift' || activeSection === 'lol-pc';
    const needsValorantData = activeSection === 'valorant';
    if (!needsMobaData && !needsValorantData) return;
    let active = true;

    if (needsMobaData) {
      import('./data/buildsData').then((data) => {
        if (!active) return;
        setMobaBuilds(data.MOBA_BUILDS);
        setProTricks(data.PRO_TRICKS);
      });
    }
    // valorantData is imported statically elsewhere (coach, creators hub), so a
    // dynamic import here never split it into its own chunk; set it directly.
    setValorantSetups(VALORANT_SETUPS);
    setValorantTricks(VALORANT_TRICKS);
    setCrosshairPresets(CROSSHAIR_PRESETS);

    return () => {
      active = false;
    };
  }, [activeSection]);

  // Catalog, agents, search data and live polling are separate effects with
  // their own guards, so a section change (or a creators-list refresh) never
  // refetches a catalog that is already loaded for this language.
  const isChampionScreen =
    activeSection === 'lol-pc' ||
    activeSection === 'wild-rift' ||
    activeSection === 'lore' ||
    activeSection === 'search' ||
    searchQuery.trim().length > 0;
  const championCatalogKey = `${lang}:${syncNonce}`;
  const championCatalogDoneRef = useRef('');

  useEffect(() => {
    if (championCatalogDoneRef.current === championCatalogKey) return;
    const run = () => {
      if (championCatalogDoneRef.current === championCatalogKey) return;
      championCatalogDoneRef.current = championCatalogKey;
      setLoadingChampions(true);
      fetchLatestDDragonVersion().then(async (ver) => {
        setLiveVersion(ver);
        let champs: DDragonChampionSummary[] = [];
        if (lang === 'en') {
          champs = await fetchAllLolChampions(ver, 'en');
        } else {
          // Arabic list only here: fetchAllLolChampions would also pull the
          // English champion.json, which is deferred until the first search
          // (see the effect below) and then merged in as nameEn.
          try {
            const res = await fetch(
              `https://ddragon.leagueoflegends.com/cdn/${ver}/data/ar_AE/champion.json`
            );
            if (res.ok) {
              const json = await res.json();
              champs = Object.values(json.data || {}) as DDragonChampionSummary[];
            }
          } catch {
            champs = [];
          }
          const enNames = enChampionNamesRef.current;
          if (enChampionNamesVersionRef.current === ver && Object.keys(enNames).length > 0) {
            champs = champs.map((c) => ({ ...c, nameEn: enNames[c.id] || c.nameEn }));
          }
        }
        // A language/sync change superseded this run; its own effect owns state.
        if (championCatalogDoneRef.current !== championCatalogKey) return;
        if (champs.length === 0) championCatalogDoneRef.current = '';
        // Norra is Wild Rift-only (not in DDragon/LoL PC): inject her summary
        // so the Wild Rift directory/search can list her; LoL PC filters her out.
        if (champs.length > 0 && !champs.some((c) => c.id === 'Norra')) {
          champs = [...champs, {
            id: 'Norra', key: '9999',
            name: lang === 'en' ? 'Norra' : 'نورا', nameEn: 'Norra',
            title: lang === 'en' ? 'the Portal Mistress' : 'سيدة البوابات',
            blurb: lang === 'en'
              ? 'A yordle enchantress from Bandle City and Yuumi\u2019s lost master, Norra opens portals through the Book of Thresholds.'
              : 'ساحرة يوردل من باندل سيتي وسيدة يومي المفقودة، تفتح نورا البوابات عبر كتاب العتبات.',
            tags: ['Mage'], partype: 'Mana',
            info: { attack: 2, defense: 2, magic: 9, difficulty: 6 },
            stats: { hp: 0, hpperlevel: 0, mp: 0, mpperlevel: 0, movespeed: 0, armor: 0, armorperlevel: 0, spellblock: 0, spellblockperlevel: 0, attackrange: 0, hpregen: 0, hpregenperlevel: 0, mpregen: 0, mpregenperlevel: 0, crit: 0, critperlevel: 0, attackdamage: 0, attackdamageperlevel: 0, attackspeedperlevel: 0, attackspeed: 0 },
          } as DDragonChampionSummary];
        }
        const sorted = [...champs].sort((a, b) => Number(b.key) - Number(a.key));
        setAllChampions(sorted);
        setLoadingChampions(false);
      });
    };
    if (!isChampionScreen) return;
    run();
  }, [championCatalogKey, isChampionScreen, lang]);

  // First search only: pull the English champion names so searching "Wukong"
  // works while the UI shows the Arabic name, then merge them into the
  // already-loaded catalog without refetching it.
  useEffect(() => {
    if (lang === 'en' || !searchQuery.trim()) return;
    const ver = liveVersion;
    if (
      enChampionNamesVersionRef.current === ver &&
      Object.keys(enChampionNamesRef.current).length > 0
    ) {
      return;
    }
    let active = true;
    fetch(`https://ddragon.leagueoflegends.com/cdn/${ver}/data/en_US/champion.json`)
      .then(async (res) => {
        if (!active || !res.ok) return;
        const json = await res.json();
        const data = (json.data || {}) as Record<string, { name?: string }>;
        const names: Record<string, string> = {};
        for (const [id, c] of Object.entries(data)) {
          if (c?.name) names[id] = c.name;
        }
        if (!active || Object.keys(names).length === 0) return;
        enChampionNamesRef.current = names;
        enChampionNamesVersionRef.current = ver;
        setAllChampions((prev) =>
          prev.map((c) =>
            names[c.id] && c.nameEn !== names[c.id] ? { ...c, nameEn: names[c.id] } : c
          )
        );
      })
      .catch(() => {
        // English names only improve search; the Arabic catalog still works.
      });
    return () => {
      active = false;
    };
  }, [lang, searchQuery, liveVersion]);

  // VALORANT agents are only needed in the valorant section or for search, so
  // they are not fetched on the home/esports first paint anymore.
  const needsAgents =
    activeSection === 'valorant' || activeSection === 'search' || searchQuery.trim().length > 0;
  const agentsKey = `${lang}:${syncNonce}`;
  const agentsDoneRef = useRef('');

  useEffect(() => {
    if (!needsAgents || agentsDoneRef.current === agentsKey) return;
    agentsDoneRef.current = agentsKey;
    setLoadingAgents(true);
    fetchAllValorantAgents(lang).then((agents) => {
      if (agentsDoneRef.current !== agentsKey) return;
      if (agents.length === 0) agentsDoneRef.current = '';
      const sorted = [...agents].sort(
        (a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      );
      setAllAgents(sorted);
      setLoadingAgents(false);
    });
  }, [needsAgents, agentsKey, lang]);

  // Weapons/maps join global search only on the full /search page so typing in
  // the quick drawer/hero search never downloads ~900 KB of weapon skins on mobile.
  const needsSearchCatalog = activeSection === 'search';
  const searchCatalogDoneRef = useRef('');

  useEffect(() => {
    if (!needsSearchCatalog || searchCatalogDoneRef.current === lang) return;
    searchCatalogDoneRef.current = lang;
    Promise.all([fetchValorantWeapons(lang), fetchValorantMaps(lang)]).then(
      ([weapons, maps]) => {
        if (searchCatalogDoneRef.current !== lang) return;
        if (weapons.length === 0 || maps.length === 0) searchCatalogDoneRef.current = '';
        if (weapons.length > 0) setAllWeapons(weapons);
        if (maps.length > 0) setAllMaps(maps);
      }
    );
  }, [needsSearchCatalog, lang]);

  // Live polling is keyed by the actual channel slugs, not by the
  // allCreators array identity: a creators refresh with the same channels
  // (or moving between two polling sections) must not restart the timers.
  const liveChannels = useMemo(() => {
    const kickSlugs = allCreators
      .flatMap((c) => c.platforms.filter((pl) => pl.platform === 'Kick').map((pl) => pl.url.split('kick.com/')[1]?.split(/[/?#]/)[0] || ''))
      .filter(Boolean);
    const twitchLogins = allCreators
      .flatMap((c) => c.platforms.filter((pl) => pl.platform === 'Twitch').map((pl) => pl.url.split('twitch.tv/')[1]?.split(/[/?#]/)[0] || ''))
      .filter(Boolean);
    const ytHandleList = (c: { platforms: { platform: string; url: string }[] }) =>
      c.platforms
        .filter((pl) => pl.platform === 'YouTube' && pl.url.includes('@'))
        .map((pl) => pl.url.split('@')[1]?.split(/[/?#]/)[0] || '')
        .filter(Boolean);
    const ytHandles = allCreators.flatMap(ytHandleList);
    const ytOfficialHandles = allCreators
      .filter((c) => !c.platforms.some((pl) => pl.platform === 'Twitch' || pl.platform === 'Kick'))
      .flatMap(ytHandleList);
    const key = [twitchLogins, kickSlugs, ytHandles, ytOfficialHandles]
      .map((list) => [...new Set(list)].sort().join(','))
      .join('|');
    return { twitchLogins, kickSlugs, ytHandles, ytOfficialHandles, key };
  }, [allCreators]);
  const liveChannelsRef = useRef(liveChannels);
  useEffect(() => {
    liveChannelsRef.current = liveChannels;
  }, [liveChannels]);

  const needsLivePoll =
    activeSection === 'streamers' ||
    activeSection === 'home' ||
    activeSection === 'matches' ||
    activeSection === 'esports';
  const isStreamersSection = activeSection === 'streamers';
  const liveChannelsKey = liveChannels.key;

  useEffect(() => {
    if (!needsLivePoll) return;
    let active = true;
    const runLiveStreamsSync = () => {
      // Reuse the shared cached R2 bootstrap snapshot so Home/Matches/Streamers
      // never fire duplicate bootstrap.json requests.
      void loadSiteBootstrap()
        .then((snap) => {
          if (!active || !snap) return;
          if (snap.twitchLive?.liveMap) setLiveTwitchMap(snap.twitchLive.liveMap as Record<string, LiveTwitchStreamInfo>);
          const kickLive = (snap as { kickLive?: { liveMap?: Record<string, LiveTwitchStreamInfo> } }).kickLive;
          const youtubeLive = (snap as { youtubeLive?: { liveMap?: Record<string, LiveTwitchStreamInfo> } }).youtubeLive;
          if (kickLive?.liveMap) setLiveKickMap(kickLive.liveMap);
          if (youtubeLive?.liveMap) setLiveYoutubeMap(youtubeLive.liveMap);
          setLastSyncedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        })
        .catch(() => {
          // keep previous state on transient network errors
        });
    };

    const guardedLiveSync = () => {
      if (document.visibilityState !== 'visible') return;
      runLiveStreamsSync();
    };
    const streamTimer = window.setTimeout(guardedLiveSync, isStreamersSection ? 150 : 2500);
    const streamInterval = window.setInterval(guardedLiveSync, 60000);

    return () => {
      active = false;
      window.clearTimeout(streamTimer);
      window.clearInterval(streamInterval);
    };
    // liveChannelsKey restarts polling only when the channel set itself changes.
  }, [liveChannelsKey, needsLivePoll, isStreamersSection]);

  type LiveToastItem = {
    id: string;
    creatorId: string;
    name: string;
    avatar?: string;
    platform: 'Twitch' | 'Kick' | 'YouTube';
    color: string;
    route: string;
    closing?: boolean;
  };
  const [liveToasts, setLiveToasts] = useState<LiveToastItem[]>([]);
  const toastTimersRef = useRef<Map<string, number[]>>(new Map());
  // Keys already seen live during this page load. Fresh on every visit, and
  // seeded silently for the first few seconds while the live feeds hydrate:
  // opening the site must never re-announce streamers who were already live.
  const notifiedLiveRef = useRef<Set<string>>(new Set());
  const liveBaselineUntilRef = useRef<number>(Date.now() + 30000);

  useEffect(() => {
    if (!isAppInstalled) {
      setLiveToasts((prev) => (prev.length > 0 ? [] : prev));
      return;
    }
    const notified = notifiedLiveRef.current;
    const newlyLive: LiveToastItem[] = [];
    const inBaselineWindow = Date.now() < liveBaselineUntilRef.current;
    const platformColor: Record<'Twitch' | 'Kick' | 'YouTube', string> = {
      Twitch: '#9146ff',
      Kick: '#53fc18',
      YouTube: '#ff0033',
    };

    for (const c of allCreators) {
      if (c.kind === 'team' || !notifyCreatorIds.includes(c.id)) continue;
      const tw = c.platforms.find((p) => p.platform === 'Twitch');
      const kick = c.platforms.find((p) => p.platform === 'Kick');
      const yt = c.platforms.find((p) => p.platform === 'YouTube' && p.url.includes('@'));
      const twSlug = tw?.url.split('twitch.tv/')[1]?.split(/[/?#]/)[0]?.toLowerCase() || '';
      const kickSlug = kick?.url.split('kick.com/')[1]?.split(/[/?#]/)[0]?.toLowerCase() || '';
      const ytHandle = yt?.url.split('@')[1]?.split(/[/?#]/)[0]?.toLowerCase() || '';

      const livePlatform: 'Twitch' | 'Kick' | 'YouTube' | null =
        twSlug && liveTwitchMap[twSlug]
          ? 'Twitch'
          : kickSlug && liveKickMap[kickSlug]
          ? 'Kick'
          : ytHandle && liveYoutubeMap[ytHandle]
          ? 'YouTube'
          : null;

      if (!livePlatform) continue;
      const key = `${c.id}:${livePlatform}`;
      if (notified.has(key)) continue;
      notified.add(key);
      if (inBaselineWindow) continue;

      const gameSlug = c.games[0] || 'lol-pc';
      newlyLive.push({
        id: `${key}:${Date.now()}`,
        creatorId: c.id,
        name: c.name,
        avatar: c.avatarUrl,
        platform: livePlatform,
        color: platformColor[livePlatform],
        route: `/streamers/${gameSlug}/${encodeURIComponent(c.id)}`,
      });
    }

    if (newlyLive.length === 0) return;

    // In-page toast only. Device notifications are sent once by the server
    // push worker when a streamer actually goes live, never by the client on load.
    const toShow = newlyLive.slice(0, 2);
    setLiveToasts((prev) => [...toShow, ...prev].slice(0, 3));

    // Two seconds on screen, then the exit animation, then removal.
    for (const item of toShow) {
      const hide = window.setTimeout(() => {
        setLiveToasts((prev) => prev.map((t) => (t.id === item.id ? { ...t, closing: true } : t)));
      }, 2000);
      const remove = window.setTimeout(() => {
        setLiveToasts((prev) => prev.filter((t) => t.id !== item.id));
        toastTimersRef.current.delete(item.id);
      }, 2380);
      toastTimersRef.current.set(item.id, [hide, remove]);
    }
  }, [isAppInstalled, allCreators, liveTwitchMap, liveKickMap, liveYoutubeMap, notifyCreatorIds]);

  const dismissLiveToast = (id: string) => {
    for (const timer of toastTimersRef.current.get(id) || []) window.clearTimeout(timer);
    setLiveToasts((prev) => prev.map((t) => (t.id === id ? { ...t, closing: true } : t)));
    const remove = window.setTimeout(() => {
      setLiveToasts((prev) => prev.filter((t) => t.id !== id));
      toastTimersRef.current.delete(id);
    }, 380);
    toastTimersRef.current.set(id, [remove]);
  };

  useEffect(
    () => () => {
      for (const timers of toastTimersRef.current.values()) {
        for (const timer of timers) window.clearTimeout(timer);
      }
      toastTimersRef.current.clear();
    },
    []
  );

  useEffect(() => {
    try {
      localStorage.setItem('horus_live_notify_ids', JSON.stringify(notifyCreatorIds));
    } catch {
      // ignore
    }
    if (isAppInstalled) {
      void syncPushFavorites(notifyCreatorIds);
    }
  }, [isAppInstalled, notifyCreatorIds]);

  useEffect(() => {
    if (!isAppInstalled) return;
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission === 'granted') {
      void autoSyncAppPushSubscription(notifyCreatorIds);
      setShowAppPushBanner(false);
    } else if (Notification.permission === 'default') {
      setShowAppPushBanner(true);
    }
  }, [isAppInstalled]);

  // Item and summoner data is the heaviest payload the app pulls (item.json alone
  // is ~750KB). Only the sections that actually list items or spells need it, and
  // global search needs it only once there is a query, so it is fetched on demand
  // instead of on every first paint.
  const needsItemData =
    activeSection === 'items' ||
    activeSection === 'wild-rift' ||
    activeSection === 'lol-pc' ||
    activeSection === 'search' ||
    searchQuery.trim().length > 0;

  useEffect(() => {
    if (!needsItemData) return;
    let active = true;
    fetchLatestDDragonVersion().then((ver) => {
      if (!active) return;
      fetchAllItems(ver, lang).then((items) => {
        if (!active) return;
        setAllItems(items);
      });
      fetchAllSummonerSpells(ver, lang).then((spells) => {
        if (!active) return;
        setAllSpells(spells);
      });
    });
    return () => {
      active = false;
    };
  }, [lang, syncNonce, needsItemData]);

  // Auto-Refresh Riot Data Dragon, Valorant-API & Twitch Live every 15 minutes
  useEffect(() => {
    const id = window.setInterval(() => {
      setSyncNonce((n) => n + 1);
    }, 15 * 60 * 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleToggleLang = () => {
    setLang((prev) => {
      const next: Lang = prev === 'ar' ? 'en' : 'ar';
      try {
        localStorage.setItem('horus_lang', next);
        const p = window.location.pathname || '/';
        const isEn = p.toLowerCase() === '/en' || p.toLowerCase().startsWith('/en/');
        if (next === 'ar' && isEn) {
          const stripped = p.slice(3) || '/';
          window.history.replaceState({}, '', `${stripped}${window.location.search || ''}${window.location.hash || ''}`);
        } else if (next === 'en' && !isEn) {
          const prefixed = p === '/' ? '/en' : `/en${p}`;
          window.history.replaceState({}, '', `${prefixed}${window.location.search || ''}${window.location.hash || ''}`);
        }
      } catch {
        // Ignore storage/history errors
      }
      if (authUser) {
        const snap = buildCloudSnapshot();
        void syncUserCloudData({
          ...snap,
          prefs: { ...(snap.prefs || {}), lang: next, theme },
        });
      }
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('horus_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f8fafc' : '#090c11');
    localStorage.setItem('rift_val_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('rift_val_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem('rift_val_custom_creators', JSON.stringify(customCreators));
  }, [customCreators]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const removing = prev.includes(id);
      const nextSaved = removing ? prev.filter((x) => x !== id) : [...prev, id];
      const nextNotify = removing ? notifyCreatorIds.filter((x) => x !== id) : notifyCreatorIds;
      try {
        const removed = new Set(readRemovedFavoriteIds());
        if (removing) removed.add(id);
        else removed.delete(id);
        localStorage.setItem('horus_favorites_removed_v1', JSON.stringify([...removed].slice(0, 200)));
        localStorage.setItem('rift_val_saved', JSON.stringify(nextSaved));
      } catch {
        // ignore storage errors; state update below still applies
      }
      if (removing) {
        setNotifyCreatorIds(nextNotify);
      }
      if (authUser && cloudSyncReadyRef.current) {
        // Flush immediately with keepalive so a refresh right after un-loving
        // cannot lose the removal to the 600ms debounce timer.
        void syncUserCloudData({
          ...buildCloudSnapshot(),
          favorites: nextSaved,
          notifyIds: nextNotify,
        });
      }
      return nextSaved;
    });
  };

  const setCreatorNotifyPref = (id: string, enable: boolean) => {
    setNotifyCreatorIds((prev) => {
      if (enable) return prev.includes(id) ? prev : [...prev, id];
      return prev.filter((x) => x !== id);
    });
  };

  const handleAddCreator = (creator: CreatorProfile) => {
    setCustomCreators((prev) => [creator, ...prev]);
  };

  const q = searchQuery.trim().toLowerCase();

  const filteredBuilds = useMemo(() => {
    return mobaBuilds.filter((b) => {
      if (showSavedOnly && !savedIds.includes(b.id)) return false;
      if (!q) return true;
      return (
        b.champion.toLowerCase().includes(q) ||
        b.titleAr.toLowerCase().includes(q) ||
        b.titleEn.toLowerCase().includes(q) ||
        b.lane.toLowerCase().includes(q)
      );
    });
  }, [mobaBuilds, q, showSavedOnly, savedIds]);

  const filteredTricks = useMemo(() => {
    return [...proTricks, ...valorantTricks].filter((t) => {
      if (!q) return true;
      return (
        t.titleAr.toLowerCase().includes(q) ||
        t.titleEn.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q)
      );
    });
  }, [proTricks, q, valorantTricks]);

  const filteredCreators = useMemo(() => {
    return allCreators.filter((c) => {
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.nameAr.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.specialtyAr.toLowerCase().includes(q)
      );
    });
  }, [allCreators, q]);

  useEffect(() => {
    const query = searchQuery.trim();
    if (!query) {
      // Clear stale suggestions instead of leaving the last query's results up.
      setSearchSuggestions((prev) => (prev.length > 0 ? [] : prev));
      return;
    }
    let active = true;
    const timer = window.setTimeout(() => {
      import('./components/GlobalSearchView').then(({ buildGlobalSearchMatches }) => {
        if (!active) return;
        setSearchSuggestions(buildGlobalSearchMatches(query, lang, allChampions, allItems, allAgents, allCreators, 8, allWeapons, allMaps));
      });
    }, 90);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [searchQuery, lang, allChampions, allItems, allAgents, allCreators, allWeapons, allMaps]);

  useEffect(() => {
    const titles: Record<NavSection, { ar: string; en: string }> = {
      home: { ar: 'SOBEK GG | سوبك GG — منصة الرياضات الإلكترونية', en: 'SOBEK GG — Esports & Gaming Hub' },
      'wild-rift': { ar: 'أبطال وايلد ريفت وبيلداتهم', en: 'Wild Rift Champions & Builds' },
      'lol-pc': { ar: 'أبطال LoL PC وبيلداتهم', en: 'League of Legends Champions & Builds' },
      items: { ar: 'موسوعة الأدوات', en: 'Items Encyclopedia' },
      valorant: { ar: 'عملاء وأسلحة فالورانت', en: 'VALORANT Agents & Weapons' },
      leaks: { ar: 'التسريبات والتحديثات القادمة', en: 'Upcoming Leaks & Updates' },
      lore: { ar: 'رونتيرا: القصة والعوالم', en: 'Runeterra: Story & Worlds' },
      glossary: { ar: 'المصطلحات', en: 'Esports Glossary' },
      tips: { ar: 'النصائح والتريكات', en: 'Tips & Tricks Guide' },
      player: { ar: 'لاعب', en: 'Player' },
      esports: { ar: 'البطولات', en: 'Esports Tournaments' },
      teams: { ar: 'الفرق والمنظمات', en: 'Esports Teams' },
      matches: { ar: 'مباريات اليوم والبث المباشر', en: 'Today Matches & Live Streams' },
      'match-detail': { ar: 'تفاصيل المباراة', en: 'Match Details' },
      streamers: { ar: 'صناع المحتوى', en: 'Content Creators' },
      search: { ar: searchQuery ? `نتائج البحث: ${searchQuery}` : 'البحث الشامل', en: searchQuery ? `Search: ${searchQuery}` : 'Global Search' },
      about: { ar: 'عن الموقع', en: 'About' },
      contact: { ar: 'تواصل معنا', en: 'Contact Us' },
      privacy: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
      terms: { ar: 'شروط الاستخدام', en: 'Terms of Service' },
      download: { ar: 'تحميل وتثبيت التطبيقات', en: 'Download Apps' },
      settings: { ar: 'الإعدادات والتحكم', en: 'Settings & Control Panel' },
      'not-found': { ar: 'الصفحة غير موجودة (404)', en: 'Page Not Found (404)' },
    };
    const rawParts = window.location.pathname.split('/').filter(Boolean).map((p) => {
      try { return decodeURIComponent(p); } catch { return p; }
    });
    const isEnRoute = (rawParts[0] || '').toLowerCase() === 'en';
    const parts = isEnRoute ? rawParts.slice(1) : rawParts;
    const basePath = parts.length ? `/${parts.map((s) => encodeURIComponent(s)).join('/')}` : '/';
    const setHreflang = (hreflang: string, href: string) => {
      let el = document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement('link');
        el.rel = 'alternate';
        el.hreflang = hreflang;
        document.head.appendChild(el);
      }
      el.href = href;
    };
    const arUrl = `https://sobekgg.com${basePath}`;
    const enUrl = `https://sobekgg.com/en${basePath === '/' ? '' : basePath}`;
    setHreflang('ar', arUrl);
    setHreflang('en', enUrl);
    setHreflang('x-default', arUrl);
    const prettySlug = (s: string) =>
      s
        .replace(/[-_]+/g, ' ')
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
    const head0 = (parts[0] || '').toLowerCase();
    const head1 = (parts[1] || '').toLowerCase();
    let dynamicTitle: { ar: string; en: string } | null = null;
    let dynamicDesc: { ar: string; en: string } | null = null;
    if (head0 === 'sobek-ai' || head0 === 'horus-ai') {
      dynamicTitle = { ar: 'سوبك AI — كوتش الألعاب وتحليل الماتشات', en: 'Sobek AI — Coach & Match Analyzer' };
    } else if ((head0 === 'wild-rift' || head0 === 'lol-pc') && parts[2]) {
      const champName = prettySlug(parts[2]);
      const gameAr = head0 === 'wild-rift' ? 'وايلد ريفت' : 'ليج أوف ليجيندز';
      const gameEn = head0 === 'wild-rift' ? 'Wild Rift' : 'LoL PC';
      dynamicTitle = {
        ar: `${champName} — بيلد ورونز ومهارات ${gameAr}`,
        en: `${champName} Build, Runes & Guide — ${gameEn}`,
      };
      dynamicDesc = {
        ar: `أفضل بيلد ورونز ومهارات ونصائح احترافية لـ ${champName} في ${gameAr}.`,
        en: `Best build, runes, abilities, counters, and pro tips for ${champName} in ${gameEn}.`,
      };
    } else if (head0 === 'lore' && head1 === 'champion' && parts[2]) {
      const champName = prettySlug(parts[2]);
      dynamicTitle = {
        ar: `قصة ${champName} الكاملة بالصوت والنص`,
        en: `${champName} Full Lore Story & Audio`,
      };
      dynamicDesc = {
        ar: `اقرأ واستمع إلى قصة ${champName} الكاملة متزامنة مع الصوت والنص.`,
        en: `Read and listen to the full synchronized lore story of ${champName}.`,
      };
    } else if (head0 === 'lore' && head1 === 'region' && parts[2]) {
      const regionName = prettySlug(parts[2]);
      dynamicTitle = {
        ar: `منطقة ${regionName} — قصص رونتيرا`,
        en: `${regionName} — Runeterra Region Lore`,
      };
    } else if (head0 === 'items' && parts[2]) {
      const itemName = prettySlug(parts[2]);
      dynamicTitle = {
        ar: `${itemName} — شرح الأداة ومكوناتها`,
        en: `${itemName} — Item Stats & Recipe`,
      };
    } else if (head0 === 'valorant' && parts[2]) {
      const vName = prettySlug(parts[2]);
      if (head1 === 'agents') {
        dynamicTitle = { ar: `${vName} — دليل وقدرات عميل فالورانت`, en: `${vName} — VALORANT Agent Guide` };
      } else if (head1 === 'weapons') {
        dynamicTitle = { ar: `${vName} — مواصفات السلاح في فالورانت`, en: `${vName} — VALORANT Weapon Stats` };
      } else if (head1 === 'maps') {
        dynamicTitle = { ar: `${vName} — خريطة فالورانت`, en: `${vName} — VALORANT Map Guide` };
      }
    } else if (head0 === 'streamers' && parts[2]) {
      const sName = prettySlug(parts[2]);
      dynamicTitle = { ar: `${sName} — صانع محتوى`, en: `${sName} — Creator Profile` };
    } else if (head0 === 'esports' && head1 === 'teams' && parts[3]) {
      const tName = prettySlug(parts[3]);
      dynamicTitle = { ar: `${tName} — تشكيلة ونتائج الفريق`, en: `${tName} — Esports Team & Roster` };
    } else if (head0 === 'esports' && head1 === 'tournaments' && parts[3]) {
      const trName = prettySlug(parts[3]);
      dynamicTitle = { ar: `${trName} — تفاصيل البطولة`, en: `${trName} — Tournament Details` };
    }
    const t = dynamicTitle || titles[activeSection] || titles.home;
    document.title = lang !== 'en' ? t.ar : t.en;

    // Per-route social and search metadata. One sentence per page, the real
    // page imagery, and the language the visitor is reading in.
    const META: Record<string, { dAr: string; dEn: string; img: string }> = {
      home: { dAr: 'منصة الرياضات الإلكترونية والألعاب: أدلة الأبطال والأدوات والبيلدات، وبطولات ومباريات لول ووايلد ريفت وفالورانت، وصنّاع المحتوى.', dEn: 'An esports & gaming hub: champion and item guides, builds, tournaments and matches for League of Legends, Wild Rift and VALORANT, plus creators.', img: '/hero/wild-rift-card.webp' },
      'wild-rift': { dAr: 'أبطال وايلد ريفت ببيلداتهم وأدواتهم وتعاويذهم، مع حيل ونصائح لكل بطل.', dEn: 'Wild Rift champions with their builds, items, runes and tricks.', img: '/hero/wild-rift-card.webp' },
      'lol-pc': { dAr: 'أبطال ليج أوف ليجيندز بالبيلدات والأدوات والمهارات، وقصصهم الكاملة.', dEn: 'League of Legends champions with builds, items, abilities and full lore.', img: '/champs/Ahri.webp' },
      items: { dAr: 'موسوعة أدوات وايلد ريفت ولول بي سي: خصائص كل أداة ومكوناتها والأبطال الذين تناسبهم.', dEn: 'Item encyclopedia for Wild Rift and League of Legends: stats, components and the champions each item suits.', img: '/hero/renekton-hero.webp' },
      valorant: { dAr: 'عملاء فالورانت وأسلحتهم، مع دليل لكل عميل ورماياته.', dEn: 'VALORANT agents and weapons with a guide and lineups for every agent.', img: '/hero/valorant-card.webp' },
      esports: { dAr: 'سجل البطولات العالمية والإقليمية مع الأبطال والنتائج الموثقة لكل نسخة.', dEn: 'Tournament history with documented champions and results for every edition.', img: '/lore/regions/noxus-hero.webp' },
      teams: { dAr: 'دليل الفرق والمنظمات في لول ووايلد ريفت وفالورانت، مع التشكيلات والألقاب.', dEn: 'Teams and organisations across League, Wild Rift and VALORANT with rosters and titles.', img: '/hero/renekton-hero.webp' },
      matches: { dAr: 'مباريات اليوم المباشرة والقادمة والنتائج السابقة لكل لعبة.', dEn: 'Today live and upcoming matches plus past results for each game.', img: '/hero/wild-rift-card.webp' },
      streamers: { dAr: 'صنّاع المحتوى في الألعاب الثلاث، ومن يبث مباشرًا الآن.', dEn: 'Content creators across League of Legends, Wild Rift and VALORANT, and who is live right now.', img: '/hero/zaahen-card.webp' },
      lore: { dAr: 'عوالم رونتيرا: الخريطة الرسمية، وحكاية كل منطقة وأبطالها.', dEn: 'The world of Runeterra: the official map, each region story and its champions.', img: '/lore/regions/ionia-hero.webp' },
      glossary: { dAr: 'شرح مصطلحات الرياضات الإلكترونية والألعاب، من الميتا للبلاي أوف.', dEn: 'Esports and gaming terms explained clearly, from meta to playoffs.', img: '/hero/wild-rift-card.webp' },
      tips: { dAr: 'دليل عملي لـ 34 نصيحة وتريكة في League of Legends: إعدادات، جانجل، ماكرو، تيم فايت، وأيتمز.', dEn: 'A practical guide of 34 League of Legends tips: settings, jungle, macro, teamfights, and items.', img: '/hero/wild-rift-card.webp' },
      leaks: { dAr: 'التسريبات والتحديثات القادمة لألعاب Riot، مع مصدر لكل خبر.', dEn: 'Upcoming Riot leaks and patch previews with a source for each.', img: '/champs/Ahri.webp' },
      about: { dAr: 'من نحن، ولماذا أُنشئت SOBEK GG، وما الذي نقدمه.', dEn: 'Who we are, why SOBEK GG exists, and what it offers.', img: '/hero/wild-rift-card.webp' },
      contact: { dAr: 'تواصل معنا للاقتراحات أو الإبلاغ عن خطأ أو التعاون.', dEn: 'Reach us with a suggestion, a correction or a partnership.', img: '/hero/wild-rift-card.webp' },
      privacy: { dAr: 'سياسة الخصوصية: ما البيانات التي نحفظها وكيف نستخدمها.', dEn: 'Privacy policy: what we store and how we use it.', img: '/hero/wild-rift-card.webp' },
      terms: { dAr: 'شروط الاستخدام: حقوق الملكية الفكرية، الحسابات، الإعلانات وإخلاء المسؤولية.', dEn: 'Terms of Service: intellectual property, accounts, advertising and disclaimers.', img: '/hero/varus-hero.webp' },
      download: { dAr: 'تحميل برنامج إشعارات اللايف لويندوز (29 KB) وتثبيت تطبيق SOBEK GG على أندرويد وآيفون بتحديثات تلقائية.', dEn: 'Download the 29 KB Windows live notifier and install SOBEK GG on Android and iPhone with automatic updates.', img: '/hero/wild-rift-card.webp' },
      search: { dAr: 'البحث الشامل في الأبطال والأدوات والبطولات وصنّاع المحتوى.', dEn: 'Global search across champions, items, tournaments and creators.', img: '/hero/wild-rift-card.webp' },
      settings: { dAr: 'الإعدادات والتحكم: المظهر واللغة والحساب والإشعارات.', dEn: 'Settings and control panel: theme, language, account and notifications.', img: '/hero/wild-rift-card.webp' },
      player: { dAr: 'صفحة اللاعب: فريقه وألقابه وتاريخه.', dEn: 'Player page: team, titles and history.', img: '/champs/Ahri.webp' },
      'not-found': { dAr: 'الصفحة التي تبحث عنها غير موجودة.', dEn: 'The page you asked for does not exist.', img: '/hero/wild-rift-card.webp' },
    };
    const meta = META[activeSection] || META.home;
    const desc = dynamicDesc ? (lang === 'en' ? dynamicDesc.en : dynamicDesc.ar) : (lang === 'en' ? meta.dEn : meta.dAr);
    const put = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };
    const abs = (u: string) => new URL(u, window.location.origin).toString();
    put('name', 'description', desc);
    put('property', 'og:title', document.title);
    put('property', 'og:description', desc);
    put('property', 'og:image', abs(meta.img));
    put('property', 'og:image:alt', lang === 'en' ? 'SOBEK GG' : 'سوبك GG');
    put('property', 'og:type', 'website');
    put('property', 'og:url', window.location.href);
    put('property', 'og:locale', lang === 'en' ? 'en_US' : 'ar_AR');
    put('name', 'twitter:card', 'summary_large_image');
    put('name', 'twitter:title', document.title);
    put('name', 'twitter:description', desc);
    put('name', 'twitter:image', abs(meta.img));
  }, [activeSection, lang, searchQuery]);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash.startsWith('#/')) {
        window.history.replaceState(null, '', toCleanPath(window.location.hash));
      }
      const parts = getHashParts();
      const first = parts[0] as string | undefined;
      if (first === 'tools') {
        const next = `${lang === 'en' ? '/en' : ''}/items/${itemsGame}`;
        window.history.replaceState(null, '', next);
        setActiveSection('items');
        setItemSlug(undefined);
        return;
      }
      if (first === 'esports' && parts[1] === 'leaks') {
        window.history.replaceState(null, '', `${lang === 'en' ? '/en' : ''}/leaks`);
        setActiveSection('leaks');
        setItemSlug(undefined);
        return;
      }
      if (first === 'matches') {
        const sub = parts[1];
        const valid = sub === 'live' || sub === 'upcoming' || sub === 'results' ? sub : undefined;
        const pfx = lang === 'en' ? '/en' : '';
        window.history.replaceState(null, '', valid ? `${pfx}/esports/matches/${valid}` : `${pfx}/esports/matches`);
        setMatchSubTab(valid);
        setActiveSection('matches');
        setItemSlug(undefined);
        return;
      }
      if (first === 'esports' && parts[1] === 'matches') {
        const sub = parts[2];
        setMatchSubTab(sub === 'live' || sub === 'upcoming' || sub === 'results' ? sub : undefined);
      }
      setActiveSection(resolveSectionFromParts(parts));
      if (first === 'search') {
        if (parts[1]) {
          try {
            setSearchQuery(decodeURIComponent(parts.slice(1).join('/')));
          } catch {
            setSearchQuery(parts.slice(1).join('/'));
          }
        } else {
          try {
            const qParam = new URLSearchParams(window.location.search).get('q')?.trim() || '';
            if (qParam) setSearchQuery(qParam);
          } catch {
            // ignore
          }
        }
        setItemSlug(undefined);
        return;
      }
      if (first === 'items') {
        setItemsGame(parts[1] === 'lol-pc' ? 'lol-pc' : 'wild-rift');
        if (parts[2]) {
          try {
            setItemSlug(decodeURIComponent(parts.slice(2).join('/')));
          } catch {
            setItemSlug(parts.slice(2).join('/'));
          }
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        } else {
          setItemSlug(undefined);
        }
      } else {
        setItemSlug(undefined);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, [itemsGame]);

  const handleSelectSection = (section: NavSection) => {
    if (section === 'wild-rift' || section === 'lol-pc') {
      setItemsGame(section);
    }
    setActiveSection(section);
    if (section === 'wild-rift' || section === 'lol-pc') {
      navigateRoute(`/${section}/all`);
    } else if (section === 'items') {
      navigateRoute(`/items/${itemsGame}`);
    } else if (section === 'matches') {
      navigateRoute(`/esports/matches/${esportsGame}`);
    } else if (section === 'teams') {
      navigateRoute(`/esports/teams/${esportsGame}`);
    } else if (section === 'esports') {
      navigateRoute(`/esports/tournaments/${esportsGame}`);
    } else if (section === 'search') {
      navigateRoute(searchQuery.trim() ? `/search/${encodeURIComponent(searchQuery.trim())}` : '/search');
    } else if (section === 'home') {
      navigateRoute('/');
    } else {
      navigateRoute(`/${section}`);
    }
    setNavResetNonce((n) => n + 1);
  };

  const handleSubmitSearch = (qText: string) => {
    const clean = qText.trim();
    if (!clean) return;
    setSearchQuery(clean);
    setActiveSection('search');
    navigateRoute(`/search/${encodeURIComponent(clean)}`);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const backdropGame: 'wild-rift' | 'lol-pc' | 'valorant' | null =
    activeSection === 'wild-rift'
      ? 'wild-rift'
      : activeSection === 'lol-pc'
        ? 'lol-pc'
        : activeSection === 'valorant'
          ? 'valorant'
          : activeSection === 'items'
            ? itemsGame
            : activeSection === 'esports' || activeSection === 'matches' || activeSection === 'streamers'
              ? (esportsGame === 'all' ? null : esportsGame)
              : null;

  return (
    <AppShell
      activeSection={activeSection}
      onSelectSection={handleSelectSection}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onSubmitSearch={handleSubmitSearch}
      searchSuggestions={searchSuggestions}
      lang={lang}
      onToggleLang={handleToggleLang}
      theme={theme}
      onToggleTheme={() =>
        setTheme((prev) => {
          const next = prev === 'dark' ? 'light' : 'dark';
          try {
            localStorage.setItem('rift_val_theme', next);
          } catch {
            // ignore
          }
          if (authUser && cloudSyncReadyRef.current) {
            const snap = buildCloudSnapshot();
            void syncUserCloudData({ ...snap, prefs: { ...(snap.prefs || {}), theme: next } });
          }
          return next;
        })
      }
      savedCount={savedIds.length}
      showSavedOnly={showSavedOnly}
      onToggleSavedOnly={() => setShowSavedOnly((prev) => !prev)}
      liveVersion={liveVersion}
      backdropGame={backdropGame}
      liveTwitchMap={liveTwitchMap}
      liveKickMap={liveKickMap}
      liveYoutubeMap={liveYoutubeMap}
      authUser={authUser}
      onAuthSuccess={(user, data) => {
        setAuthUser(user);
        applyCloudData(data, user.id);
        cloudSyncReadyRef.current = true;
        void fetchAuthMe().then((res) => {
          if (res.ok && res.user) {
            setIsAdmin(Boolean(res.isAdmin));
          }
        });
      }}
      onLogout={async () => {
        const prevId = authUser?.id || null;
        await logoutAccount();
        if (prevId) {
          saveUserGeminiKey('', prevId);
          window.dispatchEvent(new CustomEvent('horus:gemini-key-synced', { detail: { accountId: null, key: '' } }));
        }
        setAuthUser(null);
        setIsAdmin(false);
      }}
      getLocalSyncSnapshot={() => buildCloudSnapshot()}
      isAppInstalled={isAppInstalled}
    >
      {MAINTENANCE_MODE && !isAdmin ? (
        <MaintenanceGate
          lang={lang}
          checking={!authChecked}
          authUser={authUser}
          onOpenAuth={() => window.dispatchEvent(new Event('horus:open-auth-modal'))}
          onLogout={async () => {
            const prevId = authUser?.id || null;
            await logoutAccount();
            if (prevId) {
              saveUserGeminiKey('', prevId);
              window.dispatchEvent(new CustomEvent('horus:gemini-key-synced', { detail: { accountId: null, key: '' } }));
            }
            setAuthUser(null);
            setIsAdmin(false);
          }}
        />
      ) : (
      <Suspense
        fallback={
          <div className="min-h-[70vh] py-24 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'ar' ? 'جارٍ التحميل...' : 'Loading...'}
          </div>
        }
      >
        {activeSection === 'home' && (
          <HomeOverview
            lang={lang}
            liveVersion={liveVersion}
            totalChampionsCount={allChampions.filter((c) => c.id.toLowerCase() !== 'norra').length}
            totalAgentsCount={allAgents.length}
            creators={allCreators}
            onNavigate={handleSelectSection}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSubmitSearch={handleSubmitSearch}
            searchSuggestions={searchSuggestions}
            theme={theme}
          />
        )}

        {activeSection === 'search' && (
          <GlobalSearchView
            query={searchQuery}
            lang={lang}
            allChampions={allChampions}
            allItems={allItems}
            allAgents={allAgents}
            allWeapons={allWeapons}
            allMaps={allMaps}
            creators={allCreators}
            onSearchChange={setSearchQuery}
            onNavigate={handleSelectSection}
          />
        )}

        {activeSection === 'not-found' && (
          <div className="max-w-[720px] mx-auto px-4 py-20 text-center space-y-5">
            <div className="text-6xl font-display font-black text-[var(--amber-text)]">404</div>
            <h1 className="font-black">
              {lang === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ar'
                ? 'هذا العنوان غير موجود لدينا، إمّا كُتب خطأً وإمّا نُقلت الصفحة. يمكنك العودة إلى الرئيسية أو البحث عن أي بطل أو أداة أو بطولة من شريط البحث.'
                : 'This address does not exist. Either it was typed wrong or the page has moved. Head back home, or search for any champion, item or tournament.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectSection('home');
                }}
                className="px-6 py-3 min-h-[44px] rounded-md bg-[var(--brand-fill)] hover:bg-[var(--amber-hover)] text-[#0b0e14] font-extrabold text-sm inline-flex items-center justify-center"
              >
                {lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
              </a>
              <a
                href="/esports/tournaments/all"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectSection('esports');
                }}
                className="px-6 py-3 min-h-[44px] rounded-md border font-extrabold text-sm inline-flex items-center justify-center"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                {lang === 'ar' ? 'تصفح البطولات' : 'Browse Tournaments'}
              </a>
            </div>
          </div>
        )}

        {(activeSection === 'about' || activeSection === 'contact' || activeSection === 'privacy' || activeSection === 'terms') && (
          <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-12 space-y-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleSelectSection('home');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md border text-xs font-extrabold"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            >
              {lang !== 'en' ? '→ العودة للرئيسية' : '← Back to Home'}
            </a>
            <div className="riot-panel p-6 sm:p-8 space-y-5" style={{ color: 'var(--text-primary)' }}>
              <h1 className="font-black">
                {activeSection === 'about'
                  ? lang !== 'en'
                    ? 'عن منصة SOBEK GG'
                    : 'About SOBEK GG'
                  : activeSection === 'contact'
                    ? lang !== 'en'
                      ? 'تواصل معنا'
                      : 'Contact Us'
                    : activeSection === 'terms'
                      ? lang !== 'en'
                        ? 'شروط الاستخدام'
                        : 'Terms of Service'
                      : lang !== 'en'
                        ? 'سياسة الخصوصية'
                        : 'Privacy Policy'}
              </h1>
              {activeSection === 'about' && (
                <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <p>
                    {lang !== 'en'
                      ? 'SOBEK GG (sobekgg.com) منصة عربية وإنجليزية مستقلة متخصصة في ألعاب Riot Games — League of Legends PC وWild Rift وVALORANT. هدفنا الأساسي هو تقديم محتوى واضح ومبسط وموثّق باللغة العربية والإنجليزية يساعد اللاعبين على فهم الأبطال والأدوات والرونز والتحديثات دون تعقيد أو حشو.'
                      : 'SOBEK GG (sobekgg.com) is an independent bilingual platform dedicated to Riot Games titles — League of Legends PC, Wild Rift, and VALORANT. Our goal is to provide clear, accurate, easy-to-read guides, builds, patch breakdowns, and esports coverage in both Arabic and English.'}
                  </p>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? 'ماذا نقدّم في المنصة؟' : 'What We Offer'}
                    </h2>
                    <ul className="list-disc ps-5 space-y-1.5">
                      <li>
                        {lang !== 'en'
                          ? 'أدلة الأبطال وتجهيزات البيلدات والرونز والتعاويذ لـ LoL PC وWild Rift، مع تريكات وكومبوهات مخصصة لكل بطل وتشكيلات فريق مرتبة حسب الميتا الحالية.'
                          : 'Champion guides, builds, runes, summoner spells, combo tips, and curated team compositions for LoL PC and Wild Rift.'}
                      </li>
                      <li>
                        {lang !== 'en'
                          ? 'موسوعة أدوات مبسطة بالعربية لكل من LoL PC وWild Rift توضح وظيفة كل أداة وسعرها وإحصائياتها وشجرة البناء الخاصة بها وأفضل الأبطال لها.'
                          : 'Simplified item and rune encyclopedias for both LoL PC and Wild Rift with costs, stats, build paths, and practical explanations.'}
                      </li>
                      <li>
                        {lang !== 'en'
                          ? 'دليل شامل للعبة VALORANT يشمل العملاء والقدرات، إحصائيات الأسلحة حسب المسافة، الخرائط، وأكواد التصويب (Crosshairs) الجاهزة للنسخ.'
                          : 'A complete VALORANT hub featuring agent abilities, weapon damage stats, maps, and ready-to-copy pro crosshair codes.'}
                      </li>
                      <li>
                        {lang !== 'en'
                          ? 'مكتبة قصص رونتيرا الكاملة لأكثر من 170 بطلاً و14 منطقة مع تجربة قراءة واستماع متزامنة، بالإضافة إلى قاموس مصطلحات الألعاب بالعربي.'
                          : 'The Runeterra lore library with over 170 champion stories and 14 regions, plus an accessible gaming glossary.'}
                      </li>
                      <li>
                        {lang !== 'en'
                          ? 'تغطية البطولات والمباريات المباشرة ودليل صناع المحتوى والستريمرز العرب والعالميين مع حالة البث المباشر.'
                          : 'Esports tournaments, match schedules and results, and a directory of Arabic and international streamers with live status.'}
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? 'كيف نراجع البيانات ونحدّثها؟' : 'How We Verify & Update Data'}
                    </h2>
                    <p>
                      {lang !== 'en'
                        ? 'نعتمد على بيانات الألعاب الرسمية مثل Riot Data Dragon وVALORANT API إلى جانب مراجعة ملاحظات الباتشات الرسمية (مثل باتش 26.24 لـ LoL PC وباتش 7.3i لـ Wild Rift) لتحديث الأسعار والأرقام وشروحات الأدوات باستمرار. وعندما لا يكون هناك رقم رسمي مؤكد (مثل بعض إحصائيات Wild Rift)، نلتزم بعدم اختلاق أرقام وهمية.'
                        : 'We rely on official public data feeds such as Riot Data Dragon and the VALORANT API alongside manual reviews of official patch notes (such as LoL PC 26.24 and Wild Rift 7.3i). Whenever an official metric is unavailable, we never fabricate numbers.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? 'سياسة الاستخدام والمجتمع' : 'Editorial Independence & Community'}
                    </h2>
                    <p>
                      {lang !== 'en'
                        ? 'المنصة مجانية بالكامل للجميع، ونرحب بأي ملاحظة لتصحيح معلومة أو اقتراح إضافة بطل أو أداة أو صانع محتوى عبر صفحة «تواصل معنا». تصفح أيضاً سياسة الخصوصية وشروط الاستخدام للاطلاع على حقوقك وتفاصيل عمل الموقع.'
                        : 'SOBEK GG is completely free for everyone. We welcome corrections, feature ideas, and creator submissions through our Contact page. Please also review our Privacy Policy and Terms of Service for full details.'}
                    </p>
                  </div>
                  <div className="pt-3 border-t space-y-2 text-xs leading-relaxed" dir="ltr" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                    <p>
                      SOBEK GG was created under Riot Games&apos; &ldquo;Legal Jibber Jabber&rdquo; policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project.
                    </p>
                    <p>
                      SOBEK GG isn&apos;t endorsed by Riot Games. All game assets and trademarks belong to Riot Games, Inc.
                    </p>
                  </div>
                </div>
              )}
              {activeSection === 'contact' && (
                <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <p>
                    {lang !== 'en'
                      ? 'نسعد بتواصلك مع فريق SOBEK GG في أي وقت. يمكنك مراسلتنا مباشرة عبر واتساب الرسمي للمنصة وسنراجع رسالتك ونرد عليك في أقرب فرصة ممكنة.'
                      : 'We welcome messages from players, creators, and community members. Reach out directly through our official WhatsApp channel and we will respond as soon as possible.'}
                  </p>
                  <div className="pt-1">
                    <a
                      href="https://wa.me/201005130715"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[var(--brand-fill)] text-[#0b0e14] font-extrabold text-sm"
                    >
                      {lang !== 'en' ? 'واتساب الرسمي: 01005130715' : 'Official WhatsApp: +20 100 513 0715'}
                    </a>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? 'متى تتواصل معنا؟' : 'What You Can Contact Us About'}
                    </h2>
                    <ul className="list-disc ps-5 space-y-1.5">
                      <li>
                        {lang !== 'en'
                          ? 'الإبلاغ عن خطأ تقني في الموقع أو معلومة قديمة في بيلد أو أداة أو ملاحظات باتش.'
                          : 'Reporting a technical bug, outdated build, item number, or patch note detail.'}
                      </li>
                      <li>
                        {lang !== 'en'
                          ? 'طلب إضافة أو تحديث بيانات صانع محتوى أو فريق إيسبورتس في قسم صناع المحتوى والفرق.'
                          : 'Requesting to add or update a content creator or esports team listing.'}
                      </li>
                      <li>
                        {lang !== 'en'
                          ? 'الاستفسارات المتعلقة بالخصوصية، طلبات حذف بيانات الحساب، أو التعاون والشراكات.'
                          : 'Privacy inquiries, account data deletion requests, or community partnerships.'}
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? 'ملاحظة أمان مهمة' : 'Important Security Notice'}
                    </h2>
                    <p>
                      {lang !== 'en'
                        ? 'فريق SOBEK GG لا يطلب أبداً كلمة مرور حسابك في Riot Games أو بريدك الإلكتروني أو أي بيانات دفع أو رموز تحقق. يرجى عدم مشاركة معلوماتك الحساسة في أي رسالة.'
                        : 'SOBEK GG will never ask for your Riot Games password, email password, payment details, or verification codes. Please never share sensitive credentials in any message.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? 'مواعيد الرد' : 'Response Expectations'}
                    </h2>
                    <p>
                      {lang !== 'en'
                        ? 'نراجع الرسائل يومياً بتوقيت القاهرة (EET)، ونحرص على الرد خلال 24 إلى 48 ساعة في أيام العمل. عند الإبلاغ عن خطأ، يساعدنا إرسال رابط الصفحة ووصف مختصر للمشكلة.'
                        : 'Messages are reviewed daily (Cairo time / EET), and we aim to respond within 24 to 48 hours. When reporting an issue, please include the page URL and a brief description.'}
                    </p>
                  </div>
                </div>
              )}
              {activeSection === 'terms' && (
                <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <p>
                    {lang !== 'en'
                      ? 'آخر تحديث: 27 ديسمبر 2026. باستخدامك لموقع SOBEK GG (sobekgg.com) فإنك توافق على شروط الاستخدام الموضحة أدناه. إذا لم توافق على أي بند منها، يرجى التوقف عن استخدام الموقع.'
                      : 'Last updated: December 27, 2026. By accessing or using SOBEK GG (sobekgg.com), you agree to the terms below. If you do not agree with any part of these terms, please discontinue use of the site.'}
                  </p>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '1. استخدام الموقع' : '1. Use of the Website'}
                    </h2>
                    <p>
                      {lang !== 'en'
                        ? 'يُقدَّم محتوى SOBEK GG للاستخدام الشخصي والتعليمي والترفيهي مجاناً. يُحظر إساءة استخدام الموقع أو محاولة إرسال طلبات آلية مفرطة تؤثر على توفر الخدمة، أو استغلال الموقع في أي نشاط مخالف للقانون أو مضر بالمستخدمين الآخرين.'
                        : 'SOBEK GG is provided free of charge for personal, informational, and educational use. You agree not to misuse the site, send abusive automated traffic that harms service availability, or engage in unlawful or harmful activity through the platform.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '2. المحتوى وحقوق الملكية الفكرية' : '2. Content & Intellectual Property'}
                    </h2>
                    <p>
                      {lang !== 'en'
                        ? 'الشروحات الأصلية وترتيب الصفحات وتصميم الواجهة تعود لمنصة SOBEK GG. أما أسماء الأبطال والصور والأيقونات والعلامات التجارية الخاصة بألعاب League of Legends وWild Rift وVALORANT فهي ملك لشركة Riot Games, Inc.، وقد استُخدمت وفق سياسة «Legal Jibber Jabber». SOBEK GG مشروع مستقل غير معتمد أو مدعوم من Riot Games.'
                        : 'Original editorial guides, page organization, and interface design belong to SOBEK GG. All League of Legends, Wild Rift, and VALORANT game assets, champion names, icons, and trademarks are owned by Riot Games, Inc., used under Riot Games\' "Legal Jibber Jabber" policy. SOBEK GG is not endorsed or sponsored by Riot Games.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '3. حسابات المستخدمين والتخزين المحلي' : '3. User Accounts & Local Storage'}
                    </h2>
                    <p>
                      {lang !== 'en'
                        ? 'يتيح لك الموقع استخدام معظم الميزات دون تسجيل حساب، مع حفظ التفضيلات محلياً في متصفحك. وعند اختيارك إنشاء حساب أو تسجيل الدخول لمزامنة المفضلة والإعدادات، فأنت مسؤول عن الحفاظ على سرية بيانات دخولك، وتوضّح سياسة الخصوصية طريقة تعاملنا مع بياناتك.'
                        : 'Most features work without an account, saving preferences locally in your browser. If you choose to create an account to sync favorites and preferences, you are responsible for keeping your login credentials secure. Please review our Privacy Policy for data handling details.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '4. الإعلانات وروابط الطرف الثالث' : '4. Advertising & Third-Party Links'}
                    </h2>
                    <p>
                      {lang !== 'en'
                        ? 'قد يعرض الموقع إعلانات عبر Google AdSense وخدمات طرف ثالث لدعم استمرارية تشغيله مجاناً، كما قد يحتوي على روابط لمنصات خارجية مثل YouTube وTwitch وKick. لا نتحكم في محتوى أو سياسات تلك المواقع الخارجية، ويخضع استخدامك لها لشروطها الخاصة.'
                        : 'SOBEK GG may display ads through Google AdSense and third-party services to keep the platform free, and may link to external platforms such as YouTube, Twitch, and Kick. We do not control the content or policies of third-party websites.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '5. التعديلات وإخلاء المسؤولية' : '5. Changes & Disclaimer'}
                    </h2>
                    <p>
                      {lang !== 'en'
                        ? 'نبذل قصارى جهدنا للحفاظ على دقة وتحديث بيانات الألعاب والبيلدات والبطولات، لكن المحتوى يُقدَّم «كما هو» دون ضمان خلوه التام من الأخطاء أو التغييرات المفاجئة في تحديثات الألعاب. نحتفظ بالحق في تحديث هذه الشروط في أي وقت، واستمرارك في استخدام الموقع بعد نشر التعديلات يُعد موافقة عليها.'
                        : 'We work hard to keep game data, builds, and esports information accurate and up to date, but the site is provided "as is" without warranties of absolute accuracy or uninterrupted availability. We may update these terms from time to time; continued use after updates means you accept the revised terms.'}
                    </p>
                  </div>
                </div>
              )}
              {activeSection === 'privacy' && (
                <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <p>
                    {lang !== 'en'
                      ? 'يحترم موقع SOBEK GG (sobekgg.com) خصوصيتك. توضّح هذه الصفحة أنواع البيانات التي نجمعها أو نخزّنها، وكيف نستخدمها لحماية تجربتك.'
                      : 'SOBEK GG (sobekgg.com) respects your privacy. This policy explains what information we collect or store and how we use it.'}
                  </p>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '1. التخزين المحلي والحسابات' : '1. Local Storage & Accounts'}
                    </h3>
                    <p>
                      {lang !== 'en'
                        ? 'يحفظ الموقع تفضيلاتك محلياً في متصفحك (اللغة، المظهر، المفضلة، سجل الكوتش، والكلمات المحفوظة). وفي حال اختيارك تسجيل الدخول (بالبريد الإلكتروني أو عبر Google OAuth)، نستخدم فقط اسمك وبريدك الإلكتروني لمزامنة مفضلتك وإعداداتك.'
                        : 'SOBEK GG stores preferences locally in your browser (language, theme, favorites, coach history, and saved vocabulary). If you choose to sign in (via email or Google OAuth), we only use your name and email address to sync your favorites and settings.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '2. الإعلانات وملفات تعريف الارتباط (Google AdSense)' : '2. Advertising & Cookies (Google AdSense)'}
                    </h3>
                    <p>
                      {lang !== 'en'
                        ? 'قد نستخدم خدمة Google AdSense لعرض إعلانات على الموقع. تستخدم Google وملفات تعريف الارتباط (بما في ذلك ملفات تعريف ارتباط الطرف الثالث) لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع أو مواقع أخرى. يمكنك تعطيل الإعلانات المخصّصة في أي وقت عبر إعدادات إعلانات Google (adssettings.google.com) أو حذف ملفات تعريف الارتباط من إعدادات متصفحك.'
                        : 'We may use Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. You may opt out of personalized advertising by visiting Google Ads Settings (adssettings.google.com) or by managing cookies in your browser settings.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '3. التحليلات وخدمات الطرف الثالث' : '3. Analytics & Third-Party Services'}
                    </h3>
                    <p>
                      {lang !== 'en'
                        ? 'نستخدم تحليلات Cloudflare Web Analytics لقياس أداء الموقع وزياراته بشكل مجمّع دون تتبع هويتك الشخصية. كما يعتمد الموقع على خدمات خارجية مثل Cloudflare وYouTube وTwitch وKick وPandaScore وRiot Games API لجلب البيانات العامة والأصول الرسمية.'
                        : 'We use Cloudflare Web Analytics to measure aggregate site performance and traffic without personally identifying visitors. We also integrate with third-party services such as Cloudflare, YouTube, Twitch, Kick, PandaScore, and the Riot Games API to display public game data and media.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '4. حذف البيانات والتواصل' : '4. Data Deletion & Contact'}
                    </h3>
                    <p>
                      {lang !== 'en'
                        ? 'يمكنك مسح بيانات المتصفح المحلية في أي وقت، كما يمكنك طلب حذف بيانات حسابك أو الاستفسار عن سياسة الخصوصية عبر صفحة «تواصل معنا».'
                        : 'You may clear local browser storage at any time, and you may request deletion of your account data or ask privacy-related questions via our Contact page.'}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? '5. إخلاء المسؤولية (Riot Games)' : '5. Disclaimer (Riot Games)'}
                    </h3>
                    <p>
                      {lang !== 'en'
                        ? 'أُنشئ SOBEK GG وفق سياسة «Legal Jibber Jabber» الخاصة بـ Riot Games باستخدام أصول تملكها Riot Games. Riot Games لا تؤيد هذا المشروع ولا ترعاه. SOBEK GG منصة مستقلة غير تابعة لـ Riot Games أو GRID.'
                        : 'SOBEK GG was created under Riot Games\' "Legal Jibber Jabber" policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project. SOBEK GG is an independent platform not affiliated with Riot Games or GRID.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {(activeSection === 'wild-rift' || activeSection === 'lol-pc') && (
          <ChampionsDirectoryView
            key={activeSection}
            game={activeSection}
            lang={lang}
            liveVersion={liveVersion}
            allChampions={activeSection === 'lol-pc' ? allChampions.filter((c) => c.id.toLowerCase() !== 'norra') : allChampions}
            allItems={allItems}
            allSpells={allSpells}
            loadingChampions={loadingChampions}
            curatedBuilds={filteredBuilds.filter((b) => b.game === activeSection)}
            tricks={filteredTricks}
            searchQuery=""
            savedIds={savedIds}
            onToggleSave={toggleSave}
            navResetNonce={navResetNonce}
          />
        )}

        {activeSection === 'items' && (
          <div className="page-wrap py-8 sm:py-10 page-stack">
            {!itemSlug && (
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="min-w-0">
                  <h1 className="text-2xl sm:text-3xl font-black">
                    {lang !== 'en' ? 'الأدوات' : 'Items'}
                  </h1>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                    {lang !== 'en'
                      ? 'اختر اللعبة واضغط على أي أداة لفتح صفحتها الخاصة ومعرفة خصائصها وتأثيرها وطريقة اللعب بها ومكوناتها بالتفصيل.'
                      : 'Choose a game and click any item to open its dedicated page with stats, passives, best champions, and components.'}
                  </p>
                </div>
                <div
                  className="inline-flex items-center gap-1.5 p-1 rounded-lg border self-start sm:self-center shrink-0"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <button
                    onClick={() => {
                      setItemsGame('wild-rift');
                      setItemSlug(undefined);
                      replaceRoute('/items/wild-rift');
                    }}
                    className="px-4 py-1.5 rounded-md text-xs font-extrabold cursor-pointer transition-colors"
                    style={{
                      backgroundColor: itemsGame === 'wild-rift' ? (theme === 'light' ? 'var(--game-wr)' : '#0284c7') : 'transparent',
                      color: itemsGame === 'wild-rift' ? (theme === 'light' ? '#ffffff' : '#030406') : 'var(--text-secondary)',
                    }}
                  >
                    Wild Rift
                  </button>
                  <button
                    onClick={() => {
                      setItemsGame('lol-pc');
                      setItemSlug(undefined);
                      replaceRoute('/items/lol-pc');
                    }}
                    className="px-4 py-1.5 rounded-md text-xs font-extrabold cursor-pointer transition-colors"
                    style={{
                      backgroundColor: itemsGame === 'lol-pc' ? (theme === 'light' ? 'var(--game-lol)' : '#8c661c') : 'transparent',
                      color: itemsGame === 'lol-pc' ? (theme === 'light' ? '#ffffff' : '#030406') : 'var(--text-secondary)',
                    }}
                  >
                    LoL PC
                  </button>
                </div>
              </div>
            )}

            <ItemsEncyclopediaTab
              key={itemsGame}
              game={itemsGame}
              lang={lang}
              liveVersion={liveVersion}
              allItems={allItems}
              searchQuery={searchQuery}
              accent={itemsGame === 'wild-rift' ? '#0284c7' : '#8c661c'}
              resetNonce={navResetNonce}
              initialItemKey={itemSlug}
              onNavigateItem={(slug) => {
                if (slug) {
                  navigateRoute(`/items/${itemsGame}/${encodeURIComponent(slug)}`);
                } else {
                  navigateRoute(`/items/${itemsGame}`);
                }
              }}
            />
          </div>
        )}

        {activeSection === 'valorant' && (
          <ValorantView
            lang={lang}
            allAgents={allAgents}
            loadingAgents={loadingAgents}
            curatedSetups={valorantSetups}
            tricks={filteredTricks.filter((t) => t.game === 'valorant')}
            crosshairs={crosshairPresets}
            searchQuery={searchQuery}
          />
        )}

        {activeSection === 'leaks' && <LeaksView lang={lang} />}
        {activeSection === 'lore' && <RuneterraLoreView lang={lang} allChampions={allChampions} liveVersion={liveVersion} />}
        {activeSection === 'settings' && (
          <SettingsAdminView
            lang={lang}
            theme={theme}
            onToggleLang={handleToggleLang}
            onToggleTheme={() =>
        setTheme((prev) => {
          const next = prev === 'dark' ? 'light' : 'dark';
          try {
            localStorage.setItem('rift_val_theme', next);
          } catch {
            // ignore
          }
          if (authUser && cloudSyncReadyRef.current) {
            const snap = buildCloudSnapshot();
            void syncUserCloudData({ ...snap, prefs: { ...(snap.prefs || {}), theme: next } });
          }
          return next;
        })
      }
            authUser={authUser}
            isAdmin={isAdmin}
            onOpenAuth={() => window.dispatchEvent(new Event('horus:open-auth-modal'))}
            onLogout={async () => {
              const prevId = authUser?.id || null;
              await logoutAccount();
              if (prevId) {
                saveUserGeminiKey('', prevId);
                window.dispatchEvent(new CustomEvent('horus:gemini-key-synced', { detail: { accountId: null, key: '' } }));
              }
              setAuthUser(null);
              setIsAdmin(false);
            }}
            onOverridesChanged={loadOverrides}
          />
        )}

        {activeSection === 'glossary' && <GlossaryView lang={lang} />}
        {activeSection === 'tips' && <TipsGuideView lang={lang} />}

        {activeSection === 'player' && <PlayerView lang={lang} />}

        {activeSection === 'match-detail' && <MatchDetailView lang={lang} />}

        {activeSection === 'download' && (
          <DownloadView
            lang={lang}
            installPrompt={deferredInstallPrompt}
            isAppInstalled={isAppInstalled}
            onClearInstallPrompt={() => setDeferredInstallPrompt(null)}
            onBackHome={() => handleSelectSection('home')}
          />
        )}

        {(activeSection === 'esports' || activeSection === 'matches' || activeSection === 'teams') && (
          <CreatorsHubView
            key={`esports-${activeSection}-${matchSubTab ?? ''}`}
            mode="esports"
            initialTab={activeSection === 'matches' ? 'matches' : activeSection === 'teams' ? 'teams' : 'tournaments'}
            initialMatchSubTab={activeSection === 'matches' ? matchSubTab : undefined}
            lang={lang}
            creators={filteredCreators}
            searchQuery={searchQuery}
            liveTwitchMap={liveTwitchMap}
            liveKickMap={liveKickMap}
            liveYoutubeMap={liveYoutubeMap}
            lastSyncedAt={lastSyncedAt}
            onManualSync={() => setSyncNonce((n) => n + 1)}
            onAddCreator={handleAddCreator}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            notifyCreatorIds={notifyCreatorIds}
            onSetNotifyCreator={setCreatorNotifyPref}
            onGameChange={setEsportsGame}
          />
        )}
        {activeSection === 'streamers' && (
          <CreatorsHubView
            key="streamers"
            mode="streamers"
            lang={lang}
            creators={filteredCreators}
            searchQuery={searchQuery}
            liveTwitchMap={liveTwitchMap}
            liveKickMap={liveKickMap}
            liveYoutubeMap={liveYoutubeMap}
            lastSyncedAt={lastSyncedAt}
            onManualSync={() => setSyncNonce((n) => n + 1)}
            onAddCreator={handleAddCreator}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            notifyCreatorIds={notifyCreatorIds}
            onSetNotifyCreator={setCreatorNotifyPref}
            onGameChange={setEsportsGame}
          />
        )}
      </Suspense>
      )}

      {isAppInstalled && showAppPushBanner && (
        <div
          role="region"
          aria-label={lang !== 'en' ? 'تفعيل إشعارات التطبيق' : 'Enable app notifications'}
          className="fixed top-28 lg:top-20 inset-x-3 sm:inset-x-auto sm:end-4 sm:w-[390px] z-[68] rounded-2xl border p-3.5 shadow-2xl flex items-center gap-3"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--brand-gold)',
            color: 'var(--text-primary)',
          }}
        >
          <div className="min-w-0 flex-1 text-xs leading-snug">
            <div className="font-black" style={{ color: 'var(--amber-text)' }}>
              {lang !== 'en' ? 'فعّل إشعارات الخلفية للتطبيق' : 'Enable Background Live Alerts'}
            </div>
            <p className="mt-0.5 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
              {lang !== 'en'
                ? 'لتصلك إشعارات البثوث المباشرة فورًا حتى لو كان الهاتف مقفلًا أو التطبيق مغلقًا.'
                : 'Get instant live alerts even when your phone is locked or the app is closed.'}
            </p>
          </div>
          <button
            type="button"
            disabled={appPushBusy}
            onClick={async () => {
              setAppPushBusy(true);
              try {
                const res = await subscribeToFavoriteLivePush(notifyCreatorIds);
                if (res.ok) {
                  try { localStorage.setItem('horus_live_notify_enabled', '1'); } catch {}
                }
                setShowAppPushBanner(false);
              } finally {
                setAppPushBusy(false);
              }
            }}
            className="px-3.5 py-2 min-h-[38px] rounded-lg font-extrabold text-xs cursor-pointer shrink-0"
            style={{ backgroundColor: 'var(--brand-fill)', color: '#0b0e14' }}
          >
            {appPushBusy ? '...' : (lang !== 'en' ? 'تفعيل' : 'Enable')}
          </button>
        </div>
      )}

      {isAppInstalled && liveToasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed top-28 lg:top-20 inset-x-0 z-[70] flex flex-col items-center gap-2 px-3 pointer-events-none"
        >
          {liveToasts.map((toast) => (
            <div
              key={toast.id}
              className={`horus-notif-popup${toast.closing ? ' horus-notif-popup--out' : ''} pointer-events-auto flex items-center gap-3 p-3 rounded-2xl border shadow-2xl backdrop-blur-md max-w-[360px] w-full`}
              style={{
                backgroundColor: 'rgba(11, 14, 20, 0.94)',
                borderColor: toast.color,
                boxShadow: `0 0 18px ${toast.color}40`,
              }}
            >
              <a
                href={toast.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigateRoute(toast.route);
                  dismissLiveToast(toast.id);
                }}
                className="flex items-center gap-3 min-w-0 flex-1 text-start"
              >
                {toast.avatar ? (
                  <img
                    src={toast.avatar}
                    alt={toast.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0 ring-2"
                    style={{ ['--tw-ring-color' as string]: toast.color }}
                  />
                ) : (
                  <div
                    className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center font-bold text-xs"
                    style={{ backgroundColor: `${toast.color}22`, color: toast.color }}
                  >
                    LIVE
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full animate-pulse shrink-0" style={{ backgroundColor: toast.color }} />
                    <span className="text-xs font-extrabold text-white truncate">{toast.name}</span>
                  </div>
                  <div className="text-[11px] font-semibold truncate" style={{ color: toast.color }}>
                    {lang !== 'en' ? `طلع لايف على ${toast.platform}` : `LIVE on ${toast.platform}`}
                  </div>
                </div>
              </a>
              <button
                type="button"
                aria-label={lang !== 'en' ? 'إغلاق الإشعار' : 'Dismiss'}
                onClick={() => dismissLiveToast(toast.id)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      <footer
        className="site-footer border-t"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="page-wrap pt-6 pb-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-xs">
            {/* Brand column */}
            <div className="col-span-2 sm:col-span-1 space-y-2.5">
              <a
                href={lang === 'en' ? '/en' : '/'}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectSection('home');
                }}
                className="inline-flex items-center gap-2"
              >
                <img
                  src={BRAND_MARK}
                  alt="SOBEK GG"
                  width={22}
                  height={22}
                  draggable={false}
                  className="w-[22px] h-[22px] shrink-0 object-contain select-none"
                />
                <span
                  dir="ltr"
                  className="font-display font-black text-sm tracking-wider"
                  style={{ color: 'var(--text-primary)' }}
                >
                  SOBEK <span style={{ color: 'var(--brand-gold)' }}>GG</span>
                </span>
              </a>
              <p className="text-[11px] leading-relaxed max-w-[230px]" style={{ color: 'var(--text-secondary)' }}>
                {lang !== 'en'
                  ? 'بيلدات الأبطال، الأدوات، البطولات والمباريات المباشرة لـ LoL PC وWild Rift وVALORANT.'
                  : 'Builds, items, live matches & esports coverage for LoL PC, Wild Rift & VALORANT.'}
              </p>
            </div>

            {/* Games */}
            <div className="space-y-2">
              <div
                className="text-[11px] font-black uppercase tracking-wider"
                style={{ color: 'var(--text-primary)' }}
              >
                {lang !== 'en' ? 'الألعاب' : 'Games'}
              </div>
              <ul className="space-y-1.5 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                <li>
                  <a href="/wild-rift/all" onClick={(e) => { e.preventDefault(); handleSelectSection('wild-rift'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    Wild Rift
                  </a>
                </li>
                <li>
                  <a href="/lol-pc/all" onClick={(e) => { e.preventDefault(); handleSelectSection('lol-pc'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    LoL PC
                  </a>
                </li>
                <li>
                  <a href="/valorant" onClick={(e) => { e.preventDefault(); handleSelectSection('valorant'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    VALORANT
                  </a>
                </li>
                <li>
                  <a href="/lore" onClick={(e) => { e.preventDefault(); handleSelectSection('lore'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'قصص رونتيرا' : 'Runeterra Lore'}
                  </a>
                </li>
              </ul>
            </div>

            {/* Esports & Tools */}
            <div className="space-y-2">
              <div
                className="text-[11px] font-black uppercase tracking-wider"
                style={{ color: 'var(--text-primary)' }}
              >
                {lang !== 'en' ? 'الرياضات الإلكترونية' : 'Esports & Tools'}
              </div>
              <ul className="space-y-1.5 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                <li>
                  <a href="/esports/matches/all" onClick={(e) => { e.preventDefault(); handleSelectSection('matches'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'المباريات المباشرة' : 'Live Matches'}
                  </a>
                </li>
                <li>
                  <a href="/esports/tournaments/all" onClick={(e) => { e.preventDefault(); handleSelectSection('esports'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'البطولات' : 'Tournaments'}
                  </a>
                </li>
                <li>
                  <a href="/esports/teams/all" onClick={(e) => { e.preventDefault(); handleSelectSection('teams'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'الفرق' : 'Teams'}
                  </a>
                </li>
                <li>
                  <a href="/streamers/all" onClick={(e) => { e.preventDefault(); handleSelectSection('streamers'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'صنّاع المحتوى' : 'Creators'}
                  </a>
                </li>
              </ul>
            </div>

            {/* Platform */}
            <div className="col-span-2 sm:col-span-1 space-y-2">
              <div
                className="text-[11px] font-black uppercase tracking-wider"
                style={{ color: 'var(--text-primary)' }}
              >
                {lang !== 'en' ? 'المنصة' : 'Platform'}
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-1.5 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                <li>
                  <a href="/about" onClick={(e) => { e.preventDefault(); handleSelectSection('about'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'عن الموقع' : 'About'}
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => { e.preventDefault(); handleSelectSection('contact'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'تواصل معنا' : 'Contact'}
                  </a>
                </li>
                <li>
                  <a href="/privacy" onClick={(e) => { e.preventDefault(); handleSelectSection('privacy'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'سياسة الخصوصية' : 'Privacy'}
                  </a>
                </li>
                <li>
                  <a href="/terms" onClick={(e) => { e.preventDefault(); handleSelectSection('terms'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'شروط الاستخدام' : 'Terms'}
                  </a>
                </li>
                <li>
                  <a href="/download" onClick={(e) => { e.preventDefault(); handleSelectSection('download'); }} className="hover:text-[var(--brand-gold)] transition-colors">
                    {lang !== 'en' ? 'تحميل التطبيق' : 'Download App'}
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/201005130715" target="_blank" rel="noreferrer" className="hover:text-[#22c55e] transition-colors">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="mt-5 pt-3.5 pb-[68px] lg:pb-0 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-[10.5px]"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <div className="font-semibold">
              <span dir="ltr">© 2026 SOBEK GG</span>
              <span className="mx-1.5 opacity-40">·</span>
              <span>{lang !== 'en' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}</span>
            </div>
            <p className="text-center sm:text-end opacity-75 leading-relaxed" dir="ltr">
              SOBEK GG isn&apos;t endorsed by Riot Games. All game assets and trademarks belong to Riot Games, Inc.
            </p>
          </div>
        </div>
      </footer>
    </AppShell>
  );
}

export default App;

