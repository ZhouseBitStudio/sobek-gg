/**
 * SEO layer for SOBEK GG (sobekgg.com).
 *
 * - Dynamic /sitemap.xml from the generated catalog (worker/seoCatalog.ts,
 *   built by scripts/build-seo-catalog.mjs from the project's real data)
 *   plus live VALORANT weapons/maps/agents from the same valorant-api.com
 *   source the site itself uses. No lastmod is emitted: we do not track a
 *   truthful per-page modification date, and a fabricated one hurts trust.
 * - Per-route Arabic meta injection into the SPA shell (title, description,
 *   canonical, OG/Twitter, JSON-LD) plus crawlable fallback text, so detail
 *   pages are indexable without executing JavaScript. The fallback lives in
 *   <noscript> and a visually-hidden block that React replaces on mount
 *   (createRoot clears #root), so it never breaks the SPA.
 * - Canonical redirects for the HORUS GG -> SOBEK GG rename and legacy paths.
 * - Honest 404 status for detail routes whose entity does not exist.
 *
 * English lives under real /en URLs (the app strips the prefix and renders
 * in English), so injectSeoMeta takes an isEn flag and both the meta block
 * and the sitemap emit ar/en/x-default hreflang alternates server-side.
 */
import { SEO_CATALOG, type SeoEntry } from './seoCatalog';
import { LOL_ITEM_ID_TO_SLUG, LOL_ITEM_SLUG_TO_ID } from './lolItemSlugs';
import { EN_ITEM_DESC } from './enItemDesc';

export const SITE_ORIGIN = 'https://sobekgg.com';
export const SITE_NAME = 'SOBEK GG';
export const SITE_NAME_AR = 'سوبك GG';

const byPath = new Map<string, SeoEntry>(SEO_CATALOG.map((e) => [e.p, e]));

/** Exact legacy -> canonical redirects (301). */
const REDIRECTS: Record<string, string> = {
  '/horus-ai': '/sobek-ai',
  '/horus': '/',
  '/home': '/',
  '/tournaments': '/esports/tournaments/all',
  '/teams': '/esports/teams/all',
  '/matches': '/esports/matches/all',
  '/wildrift': '/wild-rift/all',
  '/wild-rift': '/wild-rift/all',
  '/lol': '/lol-pc/all',
  '/lol/champions': '/lol-pc/all',
  '/lol-pc': '/lol-pc/all',
  '/league-of-legends': '/lol-pc/all',
  '/champions': '/lol-pc/all',
  '/en/champions': '/en/lol-pc/all',
  '/ar': '/',
  '/ar/': '/',
  '/ar/items': '/items/wild-rift',
  '/ar/lore': '/lore',
  '/lore/champion/karma': '/lore/champion/Karma',
  '/en/lore/champion/karma': '/en/lore/champion/Karma',
  '/en/esports/tournaments/wild-rift/wildrift-icons-nova-2022': '/en/esports/tournaments/wild-rift',
  '/esports/tournaments/wild-rift/wildrift-icons-nova-2022': '/esports/tournaments/wild-rift',
  '/creators': '/streamers/all',
  '/streamers': '/streamers/all',
  '/tools': '/items/wild-rift',
  '/runes': '/lol-pc/runes',
  '/patches': '/lol-pc/patches',
  '/esports': '/esports/tournaments/all',
  '/esports/tournaments': '/esports/tournaments/all',
  '/esports/teams': '/esports/teams/all',
  '/esports/matches': '/esports/matches/all',
  '/esports/leaks': '/leaks',
  '/items': '/items/wild-rift',
  '/en/items': '/en/items/wild-rift',
  '/en/items/': '/en/items/wild-rift',
  '/lol-pc/all/Wukong': '/lol-pc/all/MonkeyKing',
  '/lol-pc/all/wukong': '/lol-pc/all/MonkeyKing',
  '/wild-rift/all/Wukong': '/wild-rift/all/MonkeyKing',
  '/wild-rift/all/wukong': '/wild-rift/all/MonkeyKing',
  '/en/lol-pc/all/Wukong': '/en/lol-pc/all/MonkeyKing',
  '/en/wild-rift/all/Wukong': '/en/wild-rift/all/MonkeyKing',
  '/lore/champion/wukong': '/lore/champion/MonkeyKing',
  '/lore/champion/Wukong': '/lore/champion/MonkeyKing',
  '/lore/champions': '/lore',
  '/valorant/agent': '/valorant/agents',
  '/valorant/weapon': '/valorant/weapons',
  '/valorant/map': '/valorant/maps',
};

const DUPLICATE_ITEM_REDIRECTS: Record<string, string> = {
  '323504': '3504',
  '324005': '4005',
  '326616': '6616',
  '326617': '6617',
  '326620': '6620',
  '326621': '6621',
  '326657': '6657',
  '328020': '8020',
};

export function redirectTarget(pathname: string): string | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (REDIRECTS[clean]) return REDIRECTS[clean];
  if (pathname === '/en/') return '/en';
  const dupItem = /^(\/en)?\/items\/lol-pc\/(\d+)\/?$/i.exec(clean);
  if (dupItem) {
    const prefix = dupItem[1] || '';
    const canonId = DUPLICATE_ITEM_REDIRECTS[dupItem[2]] || dupItem[2];
    const slug = LOL_ITEM_ID_TO_SLUG[canonId];
    if (slug) return `${prefix}/items/lol-pc/${slug}`;
    if (DUPLICATE_ITEM_REDIRECTS[dupItem[2]]) return `${prefix}/items/lol-pc/${canonId}`;
  }
  // Legacy HORUS-prefixed paths keep working under the new brand.
  if (clean.startsWith('/horus-ai/')) return `/sobek-ai${clean.slice('/horus-ai'.length)}`;
  if (clean.startsWith('/wildrift/')) return `/wild-rift/${clean.slice('/wildrift'.length)}`;
  if (clean.startsWith('/lol/champions/')) return `/lol-pc/all/${clean.slice('/lol/champions'.length)}`;
  if (clean.startsWith('/tournaments/')) return `/esports/tournaments/${clean.slice('/tournaments'.length)}`;
  if (clean.startsWith('/lore/region/')) return `/lore/${clean.slice('/lore/region'.length)}`;
  // Redirect literal SearchAction template placeholder URLs to /search.
  if (/^(\/en)?\/search\/(?:\{search_term_string\}|%7Bsearch_term_string%7D)\/?$/i.test(clean)) {
    return clean.startsWith('/en/') ? '/en/search' : '/search';
  }
  // Redirect legacy ?n= team slugs without a matching profile ID to canonical profile or game hub.
  const LEGACY_TEAM_REDIRECTS: Record<string, string> = {
    'gen.g-esports': '/esports/teams/lol-pc/profile/geng',
    'g2-esports': '/esports/teams/lol-pc/profile/g2',
    'natus-vincere': '/esports/teams/all',
    'pcific-esports': '/esports/teams/valorant',
    'mibr': '/esports/teams/valorant',
    'bbl-esports': '/esports/teams/valorant',
    'movistar-koi': '/esports/teams/all',
    'leviatán-esports': '/esports/teams/valorant',
    'leviatan-esports': '/esports/teams/valorant',
  };
  const legacyTeam = /^(\/en)?\/esports\/teams\/[^/]+\/profile\/([^/?#]+)\/?$/i.exec(clean);
  if (legacyTeam) {
    let decodedSlug = legacyTeam[2].toLowerCase();
    try { decodedSlug = decodeURIComponent(legacyTeam[2]).toLowerCase(); } catch { /* keep raw */ }
    if (LEGACY_TEAM_REDIRECTS[decodedSlug]) {
      return `${legacyTeam[1] || ''}${LEGACY_TEAM_REDIRECTS[decodedSlug]}`;
    }
  }
  // Temporary 301 for two-word/camelCase lore champion slugs that do not yet have a dedicated
  // lore JSON story file — send visitors and crawlers to the live champion page instead of 404.
  const MISSING_LORE_TO_CHAMP: Record<string, string> = {
    leblanc: 'Leblanc',
    kaisa: 'Kaisa',
    masteryi: 'MasterYi',
    kogmaw: 'KogMaw',
    jarvaniv: 'JarvanIV',
    khazix: 'Khazix',
    aurelionsol: 'AurelionSol',
    leesin: 'LeeSin',
    belveth: 'Belveth',
    xinzhao: 'XinZhao',
    chogath: 'Chogath',
    missfortune: 'MissFortune',
    renata: 'Renata',
    twistedfate: 'TwistedFate',
    velkoz: 'Velkoz',
    tahmkench: 'TahmKench',
    monkeyking: 'MonkeyKing',
    ksante: 'KSante',
  };
  const missingLore = /^(\/en)?\/lore\/champion\/([^/?#]+)\/?$/i.exec(clean);
  if (missingLore) {
    const rawLoreSlug = missingLore[2].toLowerCase();
    const mappedChamp = MISSING_LORE_TO_CHAMP[rawLoreSlug];
    if (mappedChamp && !byPath.has(`/lore/champion/${mappedChamp}`)) {
      return `${missingLore[1] || ''}/lol-pc/all/${mappedChamp}`;
    }
  }
  // Strip legacy /creator- prefix on team and streamer profile URLs (301).
  const legacyCreator = /^(\/en)?(\/(?:streamers\/[^/]+|esports\/teams\/[^/]+\/profile))\/creator-([^/]+)\/?$/i.exec(clean);
  if (legacyCreator) {
    return `${legacyCreator[1] || ''}${legacyCreator[2]}/${legacyCreator[3]}`;
  }
  // Trailing slash on any real AR or EN page -> canonical without slash.
  if (clean !== pathname) {
    const isEn = clean === '/en' || clean.startsWith('/en/');
    const eff = clean === '/en' ? '/' : isEn ? clean.slice(3) : clean;
    if (byPath.has(clean) || byPath.has(eff) || seoEntryFor(eff)) return clean;
    if (/^\/(?:terms|download)$/i.test(eff)) return clean;
    if (/^\/(?:wild-rift\/all|lore\/champion)\/norra$/i.test(eff)) return clean;
  }
  return null;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Resolve a request path to its catalog entry, normalizing detail routes
 * that the SPA also serves under other tabs (canonical stays /all/<id>).
 */
export function seoEntryFor(pathname: string): SeoEntry | null {
  const direct = byPath.get(pathname);
  if (direct) return direct;
  const loreChamp = /^\/lore\/champion\/([^/]+)\/?$/i.exec(pathname);
  if (loreChamp) {
    const target = `/lore/champion/${decodeURIComponent(loreChamp[1]).toLowerCase()}`;
    const hit = [...byPath.values()].find((e) => e.p.toLowerCase() === target);
    if (hit) return hit;
  }
  const loreRegion = /^\/lore\/region\/([^/]+)\/?$/i.exec(pathname);
  if (loreRegion) {
    const hit = byPath.get(`/lore/${loreRegion[1].toLowerCase()}`);
    if (hit) return hit;
  }
  const champ = /^\/(lol-pc|wild-rift)\/(?:all|builds|runes|items|spells|tricks|patches)\/([^/]+)$/.exec(pathname);
  if (champ) {
    const id = decodeURIComponent(champ[2]);
    const hit = [...byPath.values()].find(
      (e) => e.p.startsWith(`/${champ[1]}/all/`) && e.p.slice(champ[1].length + 6).toLowerCase() === id.toLowerCase()
    );
    if (hit) return hit;
  }
  const agent = /^\/valorant\/agents\/([^/]+)$/.exec(pathname);
  if (agent) {
    const slug = decodeURIComponent(agent[1]).toLowerCase();
    const hit = byPath.get(`/valorant/agents/${slug}`);
    if (hit) return hit;
    return null;
  }
  const weapon = /^\/valorant\/weapons\/([^/]+)$/.exec(pathname);
  if (weapon) {
    const hit = byPath.get(`/valorant/weapons/${decodeURIComponent(weapon[1])}`);
    if (hit) return hit;
    return null;
  }
  const lolItem = /^\/items\/lol-pc\/([^/]+)\/?$/i.exec(pathname);
  if (lolItem) {
    const seg = decodeURIComponent(lolItem[1]).toLowerCase();
    const canonId = DUPLICATE_ITEM_REDIRECTS[seg] || LOL_ITEM_SLUG_TO_ID[seg] || seg;
    const hit = byPath.get(`/items/lol-pc/${canonId}`);
    if (hit) return hit;
  }
  return null;
}

const DETAIL_PATTERNS: Array<{ re: RegExp; kind: string }> = [
  { re: /^\/(?:lol-pc|wild-rift)\/(?:all|builds)\/[^/]+$/, kind: 'champion' },
  { re: /^\/valorant\/agents\/[^/]+$/, kind: 'valorant-agent' },
  { re: /^\/valorant\/weapons\/[^/]+$/, kind: 'valorant-weapon' },
  // No map detail page exists in the app; /valorant/maps/<x> is not a page.
  { re: /^\/valorant\/maps\/[^/]+$/, kind: 'valorant-map' },
  { re: /^\/items\/(?:lol-pc|wild-rift)\/[^/]+$/, kind: 'item' },
  { re: /^\/lore\/champion\/[^/]+$/, kind: 'lore-champion' },
  { re: /^\/lore\/[^/]+$/, kind: 'lore-region' },
  { re: /^\/esports\/tournaments\/(?:lol-pc|wild-rift|valorant)\/[^/]+$/, kind: 'tournament' },
  { re: /^\/esports\/teams\/(?:lol-pc|wild-rift|valorant)\/profile\/[^/]+$/, kind: 'team' },
  { re: /^\/streamers\/(?:lol-pc|wild-rift|valorant)\/[^/]+$/, kind: 'creator' },
];

/**
 * True when the path looks like a detail page but no such entity exists, so
 * the Worker can answer an honest 404 instead of a soft-404 SPA shell.
 * VALORANT weapons are validated against the live API list when available;
 * if that fetch fails we do not 404 weapons (unknown != missing).
 */
export async function isMissingDetail(pathname: string): Promise<boolean> {
  if (/^\/(?:en\/)?(?:wild-rift\/all|lore\/champion)\/norra\/?$/i.test(pathname)) return false;
  const hit = DETAIL_PATTERNS.find((d) => d.re.test(pathname));
  if (!hit) return false;
  if (hit.kind === 'valorant-map') return true;
  // Agent/weapon entries can be synthesized for meta, so existence must be
  // checked against the catalog + live API, not seoEntryFor.
  if (hit.kind !== 'valorant-agent' && hit.kind !== 'valorant-weapon' && seoEntryFor(pathname)) return false;
  if (hit.kind === 'valorant-agent' && byPath.has(pathname.toLowerCase())) return false;
  if (hit.kind === 'valorant-weapon') {
    const weapons = await fetchValorantNames('weapons');
    if (!weapons) return false;
    const slug = decodeURIComponent(pathname.split('/').pop() || '').toLowerCase();
    return !weapons.some((w) => w.toLowerCase() === slug);
  }
  if (hit.kind === 'valorant-agent') {
    // A newly released agent may exist in the API before the catalog is
    // regenerated; only 404 when the API also does not know the slug.
    const agents = await fetchValorantNames('agents');
    if (!agents) return true;
    const slug = decodeURIComponent(pathname.split('/').pop() || '').toLowerCase();
    return !agents.some((a) => agentSlug(a) === slug);
  }
  return true;
}

export const agentSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

interface ValorantApiList { data?: Array<{ displayName?: string; splash?: string; isPlayableCharacter?: boolean }> }
const valorantCache = new Map<string, { at: number; names: string[] }>();

/** Live VALORANT entity names from valorant-api.com (the site's own source). */
export async function fetchValorantNames(kind: 'agents' | 'weapons' | 'maps'): Promise<string[] | null> {
  const cached = valorantCache.get(kind);
  if (cached && Date.now() - cached.at < 6 * 60 * 60 * 1000) return cached.names;
  try {
    const query = kind === 'agents' ? '?isPlayableCharacter=true' : '';
    const res = await fetch(`https://valorant-api.com/v1/${kind}${query}`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return cached?.names || null;
    const json = (await res.json()) as ValorantApiList;
    let names = (json.data || []).map((d) => d.displayName || '').filter(Boolean);
    if (kind === 'maps') {
      names = (json.data || [])
        .filter((d) => d.splash && !(d.displayName || '').toLowerCase().includes('the range'))
        .map((d) => d.displayName || '')
        .filter(Boolean);
    }
    names = [...new Set(names)];
    if (names.length > 0) valorantCache.set(kind, { at: Date.now(), names });
    return names.length > 0 ? names : cached?.names || null;
  } catch {
    return cached?.names || null;
  }
}

/** English twin of an Arabic path: '/' -> '/en', '/lore' -> '/en/lore'. */
const enPath = (p: string) => (p === '/' ? '/en' : `/en${p}`);

const PRIORITY: Record<string, string> = {
  home: '1.0', hub: '0.9', tool: '0.8', page: '0.5',
  'lol-champion': '0.8', 'wr-champion': '0.8', 'lore-champion': '0.8',
  'lore-region': '0.7', 'valorant-agent': '0.8', 'valorant-weapon': '0.7',
  'valorant-map': '0.7', 'lol-item': '0.6', 'wr-item': '0.6',
  tournament: '0.7', team: '0.6', creator: '0.6',
};
const CHANGEFREQ: Record<string, string> = {
  home: 'daily', hub: 'daily', tool: 'weekly', page: 'monthly',
};

export async function buildSitemapXml(): Promise<string> {
  const urls = new Map<string, string>(); // path -> kind
  for (const e of SEO_CATALOG) {
    const itemId = /^\/items\/lol-pc\/(\d+)$/.exec(e.p)?.[1];
    if (itemId && DUPLICATE_ITEM_REDIRECTS[itemId]) continue;
    const pathKey = itemId && LOL_ITEM_ID_TO_SLUG[itemId] ? `/items/lol-pc/${LOL_ITEM_ID_TO_SLUG[itemId]}` : e.p;
    urls.set(pathKey, e.k);
  }
  urls.set('/wild-rift/all/Norra', 'wr-champion');
  urls.set('/lore/champion/norra', 'lore-champion');
  urls.set('/lol-pc/modes', 'hub');
  urls.set('/lol-pc/modes/arena/guide', 'hub');
  urls.set('/lol-pc/modes/arena/cards', 'hub');
  urls.set('/lol-pc/modes/arena/items', 'hub');
  urls.set('/lol-pc/modes/aram/guide', 'hub');
  urls.set('/lol-pc/modes/aram/cards', 'hub');
  urls.set('/lol-pc/modes/aram/items', 'hub');
  urls.set('/wild-rift/modes', 'hub');
  urls.set('/wild-rift/modes/arena/guide', 'hub');
  urls.set('/wild-rift/modes/arena/cards', 'hub');
  urls.set('/wild-rift/modes/aram/guide', 'hub');
  urls.set('/wild-rift/modes/aram/cards', 'hub');
  urls.set('/terms', 'page');
  urls.set('/download', 'page');
  // Merge live VALORANT entities so new agents/weapons/maps appear without
  // waiting for a catalog regeneration.
  const [agents, weapons] = await Promise.all([
    fetchValorantNames('agents'),
    fetchValorantNames('weapons'),
  ]);
  for (const name of agents || []) urls.set(`/valorant/agents/${agentSlug(name)}`, 'valorant-agent');
  for (const name of weapons || []) urls.set(`/valorant/weapons/${encodeURIComponent(name)}`, 'valorant-weapon');
  // Maps have no detail route in the app, so only the /valorant/maps hub is
  // listed; inventing /valorant/maps/<name> URLs would be soft duplicates.

  // Every URL is listed twice (Arabic + its /en twin), each carrying the
  // full ar/en/x-default alternate set and a truthful per-section lastmod date.
  const lastmodFor = (p: string, k: string): string => {
    if (p.includes('/wild-rift/patches') || p.startsWith('/items/wild-rift/')) return '2026-12-23';
    if (p.includes('/lol-pc/patches') || p.startsWith('/items/lol-pc/')) return '2026-12-09';
    if (k === 'lol-champ' || k === 'wr-champ') return '2026-12-27';
    if (k === 'lore-champ' || k === 'lore-region') return '2026-12-20';
    if (k === 'creator') return '2026-12-28';
    if (k === 'tournament' || k === 'team') return '2026-12-27';
    if (k === 'valorant-agent' || k === 'valorant-weapon') return '2026-12-15';
    return '2026-12-27';
  };
  const urlXml = (loc: string, arPath: string, k: string) => {
    const ar = esc(SITE_ORIGIN + arPath);
    const en = esc(SITE_ORIGIN + enPath(arPath));
    return (
      `  <url><loc>${esc(loc)}</loc>` +
      `<lastmod>${lastmodFor(arPath, k)}</lastmod>` +
      `<xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>` +
      `<xhtml:link rel="alternate" hreflang="en" href="${en}"/>` +
      `<xhtml:link rel="alternate" hreflang="x-default" href="${ar}"/>` +
      `<changefreq>${CHANGEFREQ[k] || 'weekly'}</changefreq><priority>${PRIORITY[k] || '0.6'}</priority></url>`
    );
  };
  const body = [...urls.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([p, k]) => [urlXml(SITE_ORIGIN + p, p, k), urlXml(SITE_ORIGIN + enPath(p), p, k)])
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
}

export const ROBOTS_TXT = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /settings
Disallow: /en/settings
Disallow: /search
Disallow: /en/search

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;

/**
 * Catalog images are not all usable as og:image (inline data: URIs from
 * team avatars, blanks, junk). Anything that is not an http(s) URL or a
 * site-relative path falls back to the logo.
 */
function safeImageUrl(image: string): string {
  const img = (image || '').trim();
  if (/^https?:\/\/[^\s"'<>]+$/i.test(img)) return img;
  if (/^\/(?!\/)[^\s"'<>]*$/.test(img)) return SITE_ORIGIN + img;
  return `${SITE_ORIGIN}/logo.png`;
}

const CHAMP_DISPLAY_EN: Record<string, string> = {
  AurelionSol: 'Aurelion Sol',
  Belveth: "Bel'Veth",
  Chogath: "Cho'Gath",
  DrMundo: 'Dr. Mundo',
  JarvanIV: 'Jarvan IV',
  KSante: "K'Sante",
  Kaisa: "Kai'Sa",
  Khazix: "Kha'Zix",
  KogMaw: "Kog'Maw",
  Leblanc: 'LeBlanc',
  LeeSin: 'Lee Sin',
  MasterYi: 'Master Yi',
  MissFortune: 'Miss Fortune',
  MonkeyKing: 'Wukong',
  Nunu: 'Nunu & Willump',
  RekSai: "Rek'Sai",
  Renata: 'Renata Glasc',
  TahmKench: 'Tahm Kench',
  TwistedFate: 'Twisted Fate',
  Velkoz: "Vel'Koz",
  XinZhao: 'Xin Zhao',
};

/** Entity display name taken from the path itself (never invented data). */
function entityNameFromPath(pathname: string): string {
  const seg = pathname.split('/').filter(Boolean).pop() || '';
  let decoded = seg;
  try {
    decoded = decodeURIComponent(seg);
  } catch {
    // keep the raw segment
  }
  const exactChamp = Object.keys(CHAMP_DISPLAY_EN).find((k) => k.toLowerCase() === decoded.toLowerCase());
  if (exactChamp) return CHAMP_DISPLAY_EN[exactChamp];
  const cleaned = decoded.replace(/^creator[-_]/i, '').replace(/[-_]+/g, ' ').trim();
  if (!cleaned) return SITE_NAME;
  return cleaned
    .split(' ')
    .map((w) => {
      const lw = w.toLowerCase();
      if (lw === 'lol') return 'LoL';
      if (lw === 'pc') return 'PC';
      if (lw === 'msi') return 'MSI';
      if (lw === 'lec' || lw === 'lck' || lw === 'lpl' || lw === 'ljl' || lw === 'vct') return w.toUpperCase();
      if (lw === 'val') return 'VALORANT';
      if (lw === 't1' || lw === 'g2' || lw === 'blg' || lw === 'drx' || lw === 'hle' || lw === 'nrg' || lw === 'prx') return w.toUpperCase();
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(' ');
}

/**
 * English title/description by entry kind, with the entity name read from
 * the path. Templates only restate what the Arabic catalog entry already
 * covers for that kind; no entity facts are invented.
 */
const HUB_META: Record<string, { ar: [string, string]; en: [string, string] }> = {
  '/': {
    ar: [
      'SOBEK GG — بيلدات الأبطال والرياضات الإلكترونية وقصص رونتيرا',
      'اكتشف أفضل بيلدات ورونز وكاونترز LoL PC ووايلد ريفت، أدلة عملاء وأسلحة فالورانت، البطولات والمباريات المباشرة، وقصص رونتيرا الكاملة بالصوت.',
    ],
    en: [
      'SOBEK GG — Best Builds, Guides, Esports & Runeterra Lore',
      'Champion builds, runes and counters for LoL PC and Wild Rift, VALORANT agents and weapons, esports tournaments, live streams and Runeterra stories.',
    ],
  },
  '/sobek-ai': {
    ar: [
      'سوبك AI — مدربك الذكي في LoL PC ووايلد ريفت وفالورانت',
      'اسأل سوبك AI عن أفضل البيلدات، الرونز، الكاونترز، وتحليل صور الجيم في LoL PC ووايلد ريفت وفالورانت بإجابات سريعة ومبنية على بيانات حقيقية.',
    ],
    en: [
      'Sobek AI — Gaming Coach for LoL, Wild Rift & VALORANT',
      'Ask Sobek AI about builds, runes, counters, matchups and match screenshots across LoL PC, Wild Rift and VALORANT.',
    ],
  },
  '/wild-rift/all': {
    ar: [
      'أبطال وايلد ريفت — أفضل البيلدات، الرونز والتريكات',
      'تصفح كل أبطال وايلد ريفت مع أفضل البيلدات، الرونز والتعاويذ، شرح المهارات بالفيديو، ونصائح اللعب في كل خط للوصول لأعلى رانك.',
    ],
    en: [
      'Wild Rift Champions — Best Builds, Runes & Guides',
      'Browse all Wild Rift champions with best item builds, runes, summoner spells, ability videos and lane tips to climb ranked.',
    ],
  },
  '/wild-rift/builds': {
    ar: [
      'أفضل بيلدات أبطال وايلد ريفت — أدوات كل بطل',
      'موسوعة بيلدات وايلد ريفت لكل الأبطال: أفضل الأدوات الأساسية والموقفية حسب الدور والخط للسيطرة على كل مباراة.',
    ],
    en: [
      'Wild Rift Builds — Best Champion Item Builds',
      'Find the strongest Wild Rift builds for every champion, including core items, boots and situational picks by role.',
    ],
  },
  '/wild-rift/runes': {
    ar: [
      'رونز وايلد ريفت — شرح كل الرونز وأفضل الاستخدامات',
      'دليل رونز وايلد ريفت الكامل: شرح تأثير كل رون رئيسي وفرعي، ومتى تختار كل رون لأبطالك المفضلين.',
    ],
    en: [
      'Wild Rift Runes — Complete Guide & Best Setups',
      'Full guide to Wild Rift runes: keystones, domination, resolve and inspiration effects with the best champion pairings.',
    ],
  },
  '/wild-rift/items': {
    ar: [
      'أدوات وايلد ريفت — الإحصائيات، الأسعار والمكونات',
      'دليل أدوات وايلد ريفت الشامل: ابحث في كل الأدوات والأحذية والتطويرات مع الأسعار والإحصائيات وأفضل الأبطال لكل أداة.',
    ],
    en: [
      'Wild Rift Items — Stats, Prices & Build Paths',
      'Complete Wild Rift items encyclopedia: stats, gold costs, enchantments, build recipes and best champion synergies.',
    ],
  },
  '/wild-rift/spells': {
    ar: [
      'تعاويذ وايلد ريفت — شرح المهارات القتالية والاستدعاء',
      'دليل تعاويذ وايلد ريفت الكامل: وقت التبريد، التأثير، وأفضل توقيت لاستخدام كل تعويذة مثل Flash وIgnite وSmite.',
    ],
    en: [
      'Wild Rift Summoner Spells — Cooldowns & Guide',
      'Complete guide to Wild Rift summoner spells: cooldowns, effects and best champion matchups for every lane.',
    ],
  },
  '/wild-rift/tricks': {
    ar: [
      'تريكات وكومبوهات أبطال وايلد ريفت — نصائح الاحتراف',
      'تعلم أقوى الكومبوهات والتريكات السرية لكل بطل في وايلد ريفت مع نصائح لتحسين أسلوب لعبك والفوز بالمواجهات.',
    ],
    en: [
      'Wild Rift Tricks & Combos — Pro Champion Tips',
      'Master hidden mechanics, combos and lane tricks for every Wild Rift champion to outplay your opponents.',
    ],
  },
  '/wild-rift/patches': {
    ar: [
      'باتش وايلد ريفت 7.3i — كل تغييرات الأبطال والأدوات والميتا',
      'ملاحظات باتش 7.3i في وايلد ريفت: كل الـ Buff والـ Nerf للأبطال والأدوات وأثرها على الميتا الحالية.',
    ],
    en: [
      'Wild Rift Patch Notes — Latest Buffs, Nerfs & Changes',
      'Stay up to date with the latest Wild Rift patch notes, champion buffs, nerfs, item reworks and meta shifts.',
    ],
  },
  '/lol-pc/all': {
    ar: [
      'أبطال LoL PC — أفضل البيلدات، الرونز والكاونترز',
      'تصفح كل أبطال ليج أوف ليجيندز (LoL PC) مع أفضل البيلدات، الرونز، ترتيب المهارات، الكاونترز وقصصهم الكاملة.',
    ],
    en: [
      'LoL PC Champions — Best Builds, Runes & Counters',
      'Explore all League of Legends champions with optimal builds, runes, skill orders, hard counters and full lore.',
    ],
  },
  '/lol-pc/builds': {
    ar: [
      'أفضل بيلدات LoL PC — أدوات كل بطل حسب الميتا',
      'دليل بيلدات League of Legends لجميع الأبطال: الأدوات الأساسية، الأحذية والخيارات الدفاعية والهجومية حسب كل مواجهة.',
    ],
    en: [
      'LoL PC Builds — Best Champion Item Paths',
      'Discover top-performing League of Legends item builds for every champion, role and lane matchup.',
    ],
  },
  '/lol-pc/runes': {
    ar: [
      'رونز LoL PC — شرح كل المسارات وأفضل التركيبات',
      'موسوعة رونز ليج أوف ليجيندز الكاملة: شرح Precision وDomination وSorcery وResolve وInspiration مع أفضل الاستخدامات.',
    ],
    en: [
      'LoL PC Runes — Complete Trees & Best Pages',
      'Explore every League of Legends rune tree, keystone effect and recommended rune page setup for your champions.',
    ],
  },
  '/lol-pc/items': {
    ar: [
      'أدوات LoL PC — الإحصائيات، الأسعار ومسارات البناء',
      'تصفح كل أدوات League of Legends مع الأسعار والإحصائيات الكاملة والمكونات وأفضل الأبطال الذين يشترونها.',
    ],
    en: [
      'LoL PC Items — Stats, Gold Cost & Recipes',
      'Complete League of Legends items database with stats, build paths, prices and top champion synergies.',
    ],
  },
  '/lol-pc/spells': {
    ar: [
      'تعاويذ LoL PC — شرح كل Summoner Spells',
      'تعرف على كل تعاويذ ليج أوف ليجيندز: وقت التبريد، التأثير وأفضل استخدام لكل دور في Summoner’s Rift.',
    ],
    en: [
      'LoL PC Summoner Spells — Cooldowns & Tips',
      'Complete guide to League of Legends summoner spells, cooldowns and optimal usage for every role.',
    ],
  },
  '/lol-pc/tricks': {
    ar: [
      'تريكات وكومبوهات LoL PC — أسرار الأبطال للمحترفين',
      'احترف أقوى التريكات والكومبوهات وميكانيكيات الحركة لكل بطل في League of Legends لتطوير مستواك بسرعة.',
    ],
    en: [
      'LoL PC Tricks & Combos — Master Champion Mechanics',
      'Learn advanced combos, animation cancels and matchup tricks for every League of Legends champion.',
    ],
  },
  '/lol-pc/patches': {
    ar: [
      'باتش LoL PC 26.24 — كل تغييرات الأبطال والأدوات والميتا',
      'ملاحظات باتش 26.24 في ليج أوف ليجيندز: كل الـ Buff والـ Nerf للأبطال والأدوات وأثرها على الميتا الحالية.',
    ],
    en: [
      'LoL PC Patch Notes — Latest Updates & Meta Changes',
      'Read the latest League of Legends patch notes covering champion buffs, nerfs, item changes and balance updates.',
    ],
  },
  '/items/wild-rift': {
    ar: [
      'موسوعة أدوات وايلد ريفت — الأسعار، الإحصائيات والمكونات',
      'ابحث في كل أدوات وايلد ريفت: الأسعار، الإحصائيات الكاملة، المكونات، التطويرات وأفضل الأبطال لكل أداة.',
    ],
    en: [
      'Wild Rift Items Database — Stats, Costs & Recipes',
      'Search every Wild Rift item with full stats, gold cost, build recipe, enchantments and champion recommendations.',
    ],
  },
  '/items/lol-pc': {
    ar: [
      'موسوعة أدوات LoL PC — الأسعار، الإحصائيات والمكونات',
      'ابحث في كل أدوات League of Legends: الإحصائيات الدقيقة، مسار البناء، السعر وأفضل الأبطال لكل أداة.',
    ],
    en: [
      'LoL PC Items Database — Stats, Prices & Build Paths',
      'Search every League of Legends item with detailed stats, gold cost, build components and champion recommendations.',
    ],
  },
  '/valorant': {
    ar: [
      'دليل فالورانت الشامل — العملاء، الأسلحة، الخرائط والتصويب',
      'كل ما تحتاجه لاحتراف فالورانت: شرح العملاء والقدرات، إحصائيات الأسلحة، الخرائط، إعدادات التصويب وأفضل التريكات.',
    ],
    en: [
      'VALORANT Hub — Agents, Weapons, Maps & Crosshairs',
      'Your complete VALORANT guide: agent abilities, weapon damage stats, map strategies, pro crosshairs and patch notes.',
    ],
  },
  '/valorant/agents': {
    ar: [
      'عملاء فالورانت — شرح كل القدرات والأدوار وأفضل النصائح',
      'تصفح كل عملاء فالورانت حسب الدور (Duelist، Controller، Initiator، Sentinel) مع شرح القدرات والأزرار وأفضل الخرائط.',
    ],
    en: [
      'VALORANT Agents — Abilities, Roles & Pro Guides',
      'Browse all VALORANT agents by role with full ability breakdowns, keybinds, best maps and playstyle tips.',
    ],
  },
  '/valorant/weapons': {
    ar: [
      'أسلحة فالورانت — الضرر، الأسعار، سرعة الإطلاق والمقارنة',
      'دليل أسلحة فالورانت الكامل: ضرر الرأس والجسم والقدم حسب المسافة، سرعة الإطلاق، السعر وأفضل نصائح التحكم.',
    ],
    en: [
      'VALORANT Weapons — Damage Stats, Prices & Guide',
      'Complete VALORANT weapons guide: damage by range, fire rate, credit costs, recoil tips and eco loadouts.',
    ],
  },
  '/valorant/maps': {
    ar: [
      'خرائط فالورانت — شرح المواقع والتخطيط التكتيكي',
      'استعرض كل خرائط فالورانت التنافسية مع أسماء المناطق وأفضل العملاء والاستراتيجيات للهجوم والدفاع.',
    ],
    en: [
      'VALORANT Maps — Callouts, Layouts & Best Agents',
      'Explore all VALORANT maps with layouts, site callouts, top agent picks and attack/defense tips.',
    ],
  },
  '/valorant/crosshairs': {
    ar: [
      'إعدادات تصويب محترفي فالورانت — أكواد Crosshair جاهزة',
      'انسخ أفضل أكواد التصويب (Crosshair Codes) لمحترفي فالورانت مباشرة مع معاينة فورية لكل إعداد.',
    ],
    en: [
      'VALORANT Pro Crosshairs — Copy Best Codes Instantly',
      'Browse and copy the best VALORANT crosshair codes used by top pro players with instant live previews.',
    ],
  },
  '/valorant/tricks': {
    ar: [
      'تريكات ونصائح فالورانت — لرفع الرانك وتحسين الأيم',
      'تعلم أفضل تريكات فالورانت، حيل العملاء، التحكم في الحركة وإدارة الاقتصاد للفوز بمبارياتك التنافسية.',
    ],
    en: [
      'VALORANT Tips & Tricks — Rank Up & Outplay Guide',
      'Master essential VALORANT mechanics, agent lineups, economy rules and positioning tips to climb faster.',
    ],
  },
  '/valorant/patches': {
    ar: [
      'تحديثات فالورانت — آخر تعديلات العملاء والأسلحة والخرائط',
      'تابع آخر باتشات فالورانت: تفاصيل كل الـ Buff والـ Nerf للعملاء والأسلحة وتغييرات الخرائط التنافسية.',
    ],
    en: [
      'VALORANT Patch Notes — Latest Agent & Weapon Updates',
      'Read the latest VALORANT patch notes with agent balance changes, weapon updates and map rotations.',
    ],
  },
  '/lore': {
    ar: [
      'قصص رونتيرا — كل قصص الأبطال والعوالم بالصوت والنص',
      'استكشف عالم رونتيرا الكامل: اقرأ واستمع لأكثر من 170 قصة بطل و14 منطقة مع تزامن النص والصوت بالعربية والإنجليزية والألمانية.',
    ],
    en: [
      'Runeterra Lore — Full Champion Stories & Regions',
      'Read and listen to over 170 League of Legends champion stories and 14 Runeterra regions with synchronized audio.',
    ],
  },
  '/leaks': {
    ar: [
      'تسريبات وتحديثات قادمة — LoL PC ووايلد ريفت وفالورانت',
      'تابع أحدث التسريبات والأخبار القادمة لأبطال وأدوات وأسكنات LoL PC ووايلد ريفت وفالورانت في مكان واحد.',
    ],
    en: [
      'Gaming Leaks & Upcoming Updates — LoL, Wild Rift & VALORANT',
      'Track upcoming champions, skins, reworks and balance leaks across League of Legends, Wild Rift and VALORANT.',
    ],
  },
  '/glossary': {
    ar: [
      'قاموس مصطلحات الرياضات الإلكترونية والألعاب',
      'افهم كل مصطلحات الألعاب الشائعة في LoL PC ووايلد ريفت وفالورانت مثل Gank وKite وEco وPeel بشرح مبسط وسريع.',
    ],
    en: [
      'Esports & Gaming Glossary — Terms Explained Simply',
      'Clear definitions for popular League of Legends, Wild Rift and VALORANT terms from Gank and Kiting to Eco and Entry.',
    ],
  },
  '/esports/tournaments/all': {
    ar: [
      'بطولات الرياضات الإلكترونية — الجداول، النتائج والترتيب',
      'تابع أكبر بطولات LoL PC ووايلد ريفت وفالورانت: جدول المباريات، الفرق المشاركة، النتائج المباشرة والترتيب العام.',
    ],
    en: [
      'Esports Tournaments — Schedules, Results & Standings',
      'Follow major LoL PC, Wild Rift and VALORANT tournaments with schedules, teams, results and live standings.',
    ],
  },
  '/esports/tournaments/lol-pc': {
    ar: [
      'بطولات LoL PC — جداول، نتائج وفرق العالم',
      'تابع أقوى بطولات ليج أوف ليجيندز العالمية والإقليمية مثل Worlds وMSI وLCK وLEC مع النتائج والترتيب.',
    ],
    en: [
      'LoL PC Tournaments — Worlds, MSI, LCK & LEC',
      'Track major League of Legends esports tournaments including Worlds, MSI, LCK and LEC schedules and results.',
    ],
  },
  '/esports/tournaments/wild-rift': {
    ar: [
      'بطولات وايلد ريفت — آخر المسابقات والنتائج',
      'تابع بطولات وايلد ريفت الإقليمية والعالمية: المواعيد، الفرق المتنافسة، والنتائج أولاً بأول.',
    ],
    en: [
      'Wild Rift Tournaments — Schedules & Results',
      'Follow competitive Wild Rift tournaments with upcoming schedules, competing teams and final standings.',
    ],
  },
  '/esports/tournaments/valorant': {
    ar: [
      'بطولات فالورانت — VCT وChampions والمنافسات الكبرى',
      'تابع بطولات فالورانت التنافسية: جدول VCT وChampions، الفرق المشاركة والنتائج المباشرة والترتيب.',
    ],
    en: [
      'VALORANT Tournaments — VCT, Masters & Champions',
      'Follow VCT, Masters and VALORANT Champions events with schedules, teams, match results and standings.',
    ],
  },
  '/esports/teams/all': {
    ar: [
      'فرق الرياضات الإلكترونية — القوائم، البطولات والنتائج',
      'تصفح أشهر فرق LoL PC ووايلد ريفت وفالورانت العالمية والعربية مع تشكيلات اللاعبين وأهم الإنجازات.',
    ],
    en: [
      'Esports Teams — Rosters, Achievements & Matches',
      'Browse top global and regional esports teams across LoL PC, Wild Rift and VALORANT with full rosters and stats.',
    ],
  },
  '/esports/teams/lol-pc': {
    ar: [
      'فرق LoL PC — تشكيلات اللاعبين وأبرز البطولات',
      'اكتشف أقوى فرق ليج أوف ليجيندز الاحترافية مثل T1 وGen.G وG2 مع قوائم اللاعبين والإنجازات.',
    ],
    en: [
      'LoL PC Esports Teams — Rosters & Profiles',
      'Explore professional League of Legends teams, current player rosters, tournament history and achievements.',
    ],
  },
  '/esports/teams/wild-rift': {
    ar: [
      'فرق وايلد ريفت — التشكيلات وأبرز الإنجازات',
      'تعرف على أبرز فرق وايلد ريفت التنافسية مع قوائم اللاعبين ومشاركاتها في البطولات الكبرى.',
    ],
    en: [
      'Wild Rift Esports Teams — Rosters & Achievements',
      'Discover competitive Wild Rift teams, active rosters and tournament performances.',
    ],
  },
  '/esports/teams/valorant': {
    ar: [
      'فرق فالورانت — تشكيلات VCT وأبرز المنظمات',
      'تصفح أقوى فرق فالورانت الاحترافية والعربية مع التشكيلات الحالية ومشاركاتها في VCT.',
    ],
    en: [
      'VALORANT Esports Teams — VCT Rosters & Profiles',
      'Explore top VALORANT esports organizations, active VCT rosters, titles and recent match results.',
    ],
  },
  '/esports/matches/all': {
    ar: [
      'مباريات اليوم — مباشر، قادم والنتائج لكل الألعاب',
      'تابع جدول مباريات الرياضات الإلكترونية اليوم في LoL PC ووايلد ريفت وفالورانت: بث مباشر، مواعيد ونتائج دقيقة.',
    ],
    en: [
      'Esports Matches — Live, Upcoming & Recent Results',
      'Check live, upcoming and finished esports matches across LoL PC, Wild Rift and VALORANT in real time.',
    ],
  },
  '/esports/matches/lol-pc': {
    ar: [
      'مباريات LoL PC — مباشر، قادمة والنتائج',
      'تابع مواعيد ونتائج مباريات ليج أوف ليجيندز الاحترافية في LCK وLEC وLPL والبطولات العالمية.',
    ],
    en: [
      'LoL PC Matches — Live Schedule & Results',
      'Follow live and upcoming League of Legends pro matches and latest scores from top leagues worldwide.',
    ],
  },
  '/esports/matches/wild-rift': {
    ar: [
      'مباريات وايلد ريفت — جدول المواجهات والنتائج',
      'تابع مواعيد ونتائج مباريات بطولات وايلد ريفت أولاً بأول مع تحديثات مستمرة.',
    ],
    en: [
      'Wild Rift Matches — Schedule & Results',
      'Track upcoming Wild Rift esports matches, live updates and finished scores.',
    ],
  },
  '/esports/matches/valorant': {
    ar: [
      'مباريات فالورانت — مباشر، قادمة ونتائج VCT',
      'تابع جدول مباريات فالورانت الاحترافية ونتائج المواجهات في VCT والبطولات العالمية والإقليمية.',
    ],
    en: [
      'VALORANT Matches — Live VCT Schedule & Results',
      'Check live and upcoming VALORANT esports matches and verified final scores across all regions.',
    ],
  },
  '/streamers/all': {
    ar: [
      'ستريمرز وصناع محتوى الألعاب — من لايف الآن؟',
      'تابع أشهر ستريمرز LoL PC ووايلد ريفت وفالورانت العرب والعالميين واعرف من يبث الآن مباشرة على Twitch وKick وYouTube.',
    ],
    en: [
      'Gaming Streamers & Creators — Who Is Live Now?',
      'Discover top LoL PC, Wild Rift and VALORANT streamers and see who is live right now on Twitch, Kick and YouTube.',
    ],
  },
  '/streamers/lol-pc': {
    ar: [
      'ستريمرز LoL PC — البث المباشر وصناع المحتوى',
      'اكتشف أفضل ستريمرز وصناع محتوى ليج أوف ليجيندز وتابع حالة البث المباشر لهم لحظة بلحظة.',
    ],
    en: [
      'LoL PC Streamers & Creators — Live Status',
      'Find the best League of Legends streamers and creators with real-time live status across Twitch, Kick and YouTube.',
    ],
  },
  '/streamers/wild-rift': {
    ar: [
      'ستريمرز وايلد ريفت — البث المباشر وأشهر القنوات',
      'تابع أشهر ستريمرز وصناع محتوى وايلد ريفت العرب واعرف من فاتح لايف الآن مباشرة.',
    ],
    en: [
      'Wild Rift Streamers & Creators — Live Now',
      'Follow popular Wild Rift streamers and content creators with live stream status updates.',
    ],
  },
  '/streamers/valorant': {
    ar: [
      'ستريمرز فالورانت — البث المباشر وأبرز صناع المحتوى',
      'اكتشف أفضل ستريمرز فالورانت وتابع البث المباشر لهم على Twitch وKick وYouTube في مكان واحد.',
    ],
    en: [
      'VALORANT Streamers & Creators — Live Streams',
      'Discover top VALORANT streamers and creators and check who is live right now in one place.',
    ],
  },
  '/about': {
    ar: [
      'عن سوبك GG — منصتك العربية للرياضات الإلكترونية',
      'تعرف على منصة SOBEK GG: هدفنا تقديم أدق الأدلة والبيلدات، تغطية البطولات، وقصص رونتيرا الكاملة لمجتمع اللاعبين.',
    ],
    en: [
      'About SOBEK GG — Esports & Gaming Hub',
      'Learn more about SOBEK GG, our mission, data sources and community resources for LoL PC, Wild Rift and VALORANT.',
    ],
  },
  '/contact': {
    ar: [
      'تواصل معنا — فريق SOBEK GG',
      'هل لديك اقتراح، ملاحظة أو استفسار؟ تواصل مع فريق سوبك GG وسنرد عليك في أقرب وقت.',
    ],
    en: [
      'Contact Us — SOBEK GG Team',
      'Have feedback, a partnership inquiry or a bug report? Reach out to the SOBEK GG team.',
    ],
  },
  '/privacy': {
    ar: [
      'سياسة الخصوصية — SOBEK GG',
      'اقرأ سياسة الخصوصية الخاصة بموقع سوبك GG وكيف نتعامل مع بيانات المستخدمين وملفات تعريف الارتباط.',
    ],
    en: [
      'Privacy Policy — SOBEK GG',
      'Read the SOBEK GG privacy policy to understand how we handle cookies, accounts and user preferences.',
    ],
  },
  '/terms': {
    ar: [
      'شروط الاستخدام — SOBEK GG',
      'اطلع على شروط استخدام منصة سوبك GG وحقوق الملكية الفكرية والتخزين المحلي والإعلانات وإخلاء المسؤولية.',
    ],
    en: [
      'Terms of Service — SOBEK GG',
      'Read the SOBEK GG Terms of Service covering website usage, Riot Games intellectual property, accounts, advertising and disclaimers.',
    ],
  },
  '/download': {
    ar: [
      'تحميل تطبيق SOBEK GG الرسمي — APK أندرويد و EXE ويندوز وآيفون',
      'نزّل ملف SOBEK-GG.apk الموقّع للأندرويد (2 MB) أو مثبّت ويندوز الرسمي SOBEK-GG-Setup.exe (1.1 MB) مع إشعارات لايف ومباريات في الخلفية وتحديث تلقائي من الموقع.',
    ],
    en: [
      'Download Official SOBEK GG App — Android APK, Windows EXE & iPhone',
      'Download the signed SOBEK-GG.apk (2 MB) for Android or SOBEK-GG-Setup.exe (1.1 MB) for Windows with background live and match alerts.',
    ],
  },
};

function englishMeta(entry: SeoEntry): { title: string; description: string } {
  const hub = HUB_META[entry.p];
  if (hub) return { title: hub.en[0], description: hub.en[1] };
  const rawName = entityNameFromPath(entry.p);
  const name = rawName
    .replace(/\bLol\b/gi, 'LoL')
    .replace(/\bPc\b/gi, 'PC')
    .replace(/\bWr\b/gi, 'Wild Rift')
    .replace(/\bValorant\b/gi, 'VALORANT')
    .replace(/\s+/g, ' ')
    .trim();
  const sectionLabel = (() => {
    const parts = entry.p.split('/').filter(Boolean);
    if (parts.length >= 2) {
      return parts
        .map((s) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))
        .join(' — ')
        .replace(/\bLol\b/gi, 'LoL')
        .replace(/\bPc\b/gi, 'PC')
        .replace(/\bValorant\b/gi, 'VALORANT');
    }
    return name;
  })();
  switch (entry.k) {
    case 'home':
      return {
        title: 'SOBEK GG — Best Builds, Guides, Esports & Runeterra Lore',
        description:
          'Champion builds, runes and counters for LoL PC and Wild Rift, VALORANT agents and weapons, esports tournaments, creators and Runeterra stories.',
      };
    case 'lol-champion':
      return {
        title: `Best ${name} Build — Runes, Items & Counters (LoL PC)`,
        description: `Complete ${name} guide for LoL PC: highest-synergy build, best runes, skill order, hard counters, and pro tips to win lane.`,
      };
    case 'wr-champion':
      return {
        title: `Best ${name} Build & Runes Guide (Wild Rift)`,
        description: `Complete ${name} guide for Wild Rift: best items, runes, summoner spells, combo tips and matchups to climb ranked.`,
      };
    case 'lore-champion':
      return {
        title: `${name} Full Story & Lore — Read & Listen`,
        description: `Discover the full story of ${name} in Runeterra. Read and listen to the complete lore with synchronized audio.`,
      };
    case 'lore-region':
      return {
        title: `${name} Lore, History & Champions — Runeterra`,
        description: `Explore the full story of ${name} in Runeterra, its history, culture, and every champion who calls it home.`,
      };
    case 'valorant-agent':
      return {
        title: `${name} Guide — Abilities, Tips & Best Maps (VALORANT)`,
        description: `Master ${name} in VALORANT: full ability breakdown, keybinds, best maps, pro tips and ideal loadouts.`,
      };
    case 'valorant-weapon':
      return {
        title: `${name} Stats, Damage & Pro Tips (VALORANT)`,
        description: `Complete ${name} stats in VALORANT: damage by range, fire rate, credit cost, spray control and usage tips.`,
      };
    case 'lol-item': {
      const parenEn = /^\d+$/.test(name) ? entry.t.match(/\(([^()]+)\)/)?.[1]?.trim() : undefined;
      const itemLabel = parenEn || name;
      return {
        title: `${itemLabel} — Stats, Recipe & Best Champions (LoL PC)`,
        description: `Full breakdown of ${itemLabel} in LoL PC: gold cost, stats, build recipe and the best champions who build it.`,
      };
    }
    case 'wr-item': {
      const parenEn = entry.t.match(/\(([A-Za-z0-9' .&:-]+)\)/)?.[1]?.trim();
      const fixApostrophes = (s: string) =>
        s
          .replace(/\bBerserkers\b/gi, "Berserker's")
          .replace(/\bKnights\b/gi, "Knight's")
          .replace(/\bRabadons\b/gi, "Rabadon's")
          .replace(/\bZhonyas\b/gi, "Zhonya's")
          .replace(/\bLiandrys\b/gi, "Liandry's")
          .replace(/\bNashors\b/gi, "Nashor's")
          .replace(/\bRunaans\b/gi, "Runaan's")
          .replace(/\bRylais\b/gi, "Rylai's")
          .replace(/\bSeryldas\b/gi, "Serylda's")
          .replace(/\bSteraks\b/gi, "Sterak's")
          .replace(/\bGuinsoos\b/gi, "Guinsoo's")
          .replace(/\bMejais\b/gi, "Mejai's")
          .replace(/\bShurelyas\b/gi, "Shurelya's")
          .replace(/\bYoumuus\b/gi, "Youmuu's")
          .replace(/\bMikaels\b/gi, "Mikael's")
          .replace(/\bJaurims\b/gi, "Jaurim's")
          .replace(/\bDorans\b/gi, "Doran's")
          .replace(/\bLudens\b/gi, "Luden's")
          .replace(/\bBanshees\b/gi, "Banshee's")
          .replace(/\bArchangels\b/gi, "Archangel's")
          .replace(/\bSeraphs\b/gi, "Seraph's")
          .replace(/\bDeaths Dance\b/gi, "Death's Dance")
          .replace(/\bDead Mans\b/gi, "Dead Man's")
          .replace(/\bDominiks\b/gi, "Dominik's")
          .replace(/\bRanduins\b/gi, "Randuin's")
          .replace(/\bStormrazors\b/gi, "Stormrazor's")
          .replace(/\bKings\b/gi, "King's")
          .replace(/\bZekes\b/gi, "Zeke's")
          .replace(/\bSeekers\b/gi, "Seeker's");
      const itemLabel = fixApostrophes(parenEn || name);
      return {
        title: `${itemLabel} — Stats, Recipe & Best Champions (Wild Rift)`,
        description: `Full breakdown of ${itemLabel} in Wild Rift: price, stats, build path and the best champions who use it.`,
      };
    }
    case 'tournament': {
      const cleanTour = name.replace(/^LoL\s+/i, '').trim() || name;
      return {
        title: `${cleanTour} — Schedule, Results & Standings`,
        description: `Follow ${cleanTour}: live schedule, match results, participating teams and tournament standings.`,
      };
    }
    case 'team':
      return {
        title: `${name} — Roster, Results & Upcoming Matches`,
        description: `${name} esports profile: current roster, achievements, recent results and upcoming tournaments.`,
      };
    case 'creator':
      return {
        title: `${name} — Live Streams, Channels & Profile`,
        description: `Follow ${name}: live stream status, official channels and content across Wild Rift, LoL PC and VALORANT.`,
      };
    default:
      return {
        title: `${sectionLabel}`,
        description: `${sectionLabel}: guides, builds, esports and Runeterra stories for LoL PC, Wild Rift and VALORANT.`,
      };
  }
}

/** Hub links shown in the crawlable fallback, by entry kind. */
function fallbackLinks(entry: SeoEntry, isEn: boolean): Array<[string, string]> {
  const base: Array<[string, string, string]> = [
    // [href, Arabic label, English label]
    ['/', 'الرئيسية', 'Home'],
    ['/lol-pc/all', 'أبطال LoL PC', 'LoL PC champions'],
    ['/wild-rift/all', 'أبطال وايلد ريفت', 'Wild Rift champions'],
    ['/valorant', 'فالورانت', 'Valorant'],
    ['/lore', 'قصص رونتيرا', 'Runeterra stories'],
    ['/esports/tournaments/all', 'البطولات', 'Tournaments'],
    ['/esports/matches/all', 'المباريات', 'Matches'],
    ['/streamers/all', 'صناع المحتوى', 'Creators'],
    ['/sobek-ai', 'سوبك AI', 'Sobek AI'],
    ['/about', 'عن الموقع', 'About'],
    ['/contact', 'تواصل معنا', 'Contact'],
    ['/privacy', 'سياسة الخصوصية', 'Privacy Policy'],
    ['/terms', 'شروط الاستخدام', 'Terms of Service'],
    ['/download', 'تثبيت التطبيق', 'Download App'],
  ];
  const extra: Record<string, Array<[string, string, string]>> = {
    'lol-champion': [
      ['/items/lol-pc', 'أدوات LoL PC', 'LoL PC items'],
      ['/lol-pc/tricks', 'تريكات LoL PC', 'LoL PC tricks'],
    ],
    'wr-champion': [
      ['/items/wild-rift', 'أدوات وايلد ريفت', 'Wild Rift items'],
      ['/wild-rift/tricks', 'تريكات وايلد ريفت', 'Wild Rift tricks'],
    ],
    'lore-champion': [['/lore', 'كل قصص رونتيرا', 'All Runeterra stories']],
    'lore-region': [['/lore', 'كل قصص رونتيرا', 'All Runeterra stories']],
    'valorant-agent': [
      ['/valorant/agents', 'كل العملاء', 'All agents'],
      ['/valorant/weapons', 'الأسلحة', 'Weapons'],
      ['/valorant/crosshairs', 'إعدادات التصويب', 'Crosshair settings'],
    ],
    'valorant-weapon': [
      ['/valorant/weapons', 'كل الأسلحة', 'All weapons'],
      ['/valorant/agents', 'العملاء', 'Agents'],
    ],
    'lol-item': [['/items/lol-pc', 'كل أدوات LoL PC', 'All LoL PC items']],
    'wr-item': [['/items/wild-rift', 'كل أدوات وايلد ريفت', 'All Wild Rift items']],
    tournament: [
      ['/esports/teams/all', 'الفرق', 'Teams'],
      ['/esports/matches/all', 'المباريات', 'Matches'],
    ],
  };
  const localize = (href: string) => (isEn ? enPath(href) : href);
  const links: Array<[string, string]> = [...(extra[entry.k] || []), ...base].map(
    ([href, ar, en]) => [localize(href), isEn ? en : ar] as [string, string]
  );
  // Sibling catalog pages of the same kind (neighbors in catalog order,
  // wrapping around), capped so the fallback stays a nav, not a dump.
  const siblings = SEO_CATALOG.filter((e) => e.k === entry.k && e.p !== entry.p);
  if (siblings.length > 0) {
    const selfIdx = SEO_CATALOG.findIndex((e) => e.p === entry.p);
    const catalogIdx = new Map(SEO_CATALOG.map((e, i) => [e.p, i]));
    const ordered =
      selfIdx >= 0
        ? [
            ...siblings.filter((e) => (catalogIdx.get(e.p) ?? 0) > selfIdx),
            ...siblings.filter((e) => (catalogIdx.get(e.p) ?? 0) < selfIdx),
          ]
        : siblings;
    const seen = new Set(links.map(([href]) => href));
    for (const sib of ordered.slice(0, 24)) {
      const href = localize(sib.p);
      if (seen.has(href)) continue;
      seen.add(href);
      links.push([href, isEn ? entityNameFromPath(sib.p) : sib.t.split('|')[0].trim()]);
    }
  }
  return links;
}

function jsonLd(entry: SeoEntry, canonical: string, isEn: boolean, title: string, description: string, image: string): string {
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: isEn ? `${SITE_ORIGIN}/en` : `${SITE_ORIGIN}/`,
      name: SITE_NAME,
      alternateName: SITE_NAME_AR,
      inLanguage: isEn ? 'en' : 'ar',
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: SITE_NAME,
      alternateName: SITE_NAME_AR,
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/logo.png`,
    },
    {
      '@type': 'WebPage',
      '@id': canonical,
      url: canonical,
      name: title,
      description,
      inLanguage: isEn ? 'en' : 'ar',
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      primaryImageOfPage: image,
    },
  ];
  if (entry.k === 'lore-champion' || entry.k === 'lore-region') {
    graph.push({
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: title.split('|')[0].trim(),
      description,
      image,
      inLanguage: isEn ? 'en' : 'ar',
      mainEntityOfPage: { '@id': canonical },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      author: { '@id': `${SITE_ORIGIN}/#organization` },
    });
  }
  const segments = entry.p.split('/').filter(Boolean);
  if (segments.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: isEn ? SITE_NAME : SITE_NAME_AR,
          item: isEn ? `${SITE_ORIGIN}/en` : `${SITE_ORIGIN}/`,
        },
        { '@type': 'ListItem', position: 2, name: title.split('|')[0].trim(), item: canonical },
      ],
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

const RIOT_NOTICE_AR =
  'SOBEK GG موقع معجبين غير رسمي وغير تابع لـ Riot Games. League of Legends وWild Rift وVALORANT علامات تجارية مملوكة لـ Riot Games, Inc.';
const RIOT_NOTICE_EN =
  'SOBEK GG is an unofficial fan site not endorsed by Riot Games. League of Legends, Wild Rift, and VALORANT are trademarks of Riot Games, Inc.';

/**
 * Inject per-route meta + crawlable fallback into the SPA shell HTML.
 * Returns the original HTML untouched when the route is unknown.
 * `pathname` may be the effective (prefix-stripped) path with isEn set, or
 * the raw /en-prefixed path; both resolve to the same entry.
 */
export function injectSeoMeta(
  html: string,
  pathname: string,
  isEn = false,
  fullStoryParagraphs?: string[],
  resolvedItemName?: string
): string {
  const en = isEn || pathname === '/en' || pathname.startsWith('/en/');
  const effectivePath =
    pathname === '/en' ? '/' : pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
  let entry = seoEntryFor(effectivePath);
  if (!entry) {
    if (effectivePath === '/terms') {
      entry = {
        p: '/terms',
        k: 'page',
        t: 'شروط الاستخدام — SOBEK GG',
        d: 'اطلع على شروط استخدام منصة سوبك GG وحقوق الملكية الفكرية والتخزين المحلي والإعلانات وإخلاء المسؤولية.',
        i: '/hero/varus-hero.webp',
        b: 'باستخدامك لموقع SOBEK GG (sobekgg.com) فإنك توافق على شروط الاستخدام: استخدام شخصي وتعليمي مجاني، احترام حقوق الملكية الفكرية لشركة Riot Games، حماية بيانات حسابك، الإعلانات وروابط الطرف الثالث (Google AdSense)، وتقديم المحتوى كما هو مع التحديث المستمر.',
      };
    } else if (effectivePath === '/download') {
      entry = {
        p: '/download',
        k: 'page',
        t: 'تحميل تطبيق SOBEK GG الرسمي — APK أندرويد و EXE ويندوز وآيفون',
        d: 'نزّل ملف SOBEK-GG.apk الموقّع للأندرويد (2 MB) أو مثبّت ويندوز الرسمي SOBEK-GG-Setup.exe (1.1 MB) مع إشعارات لايف ومباريات في الخلفية وتحديث تلقائي من الموقع.',
        i: '/hero/wild-rift-card.webp',
        b: 'تحميل تطبيقات SOBEK GG الرسمية لكل الأجهزة: ملف APK موقّع للأندرويد (com.sobekgg.app، 2 MB) مع Notification Delegation وإشعارات خلفية، ومثبّت ويندوز الرسمي بـ WebView2 (SOBEK-GG-Setup.exe، 1.1 MB) مع إشعارات خلفية جنب الساعة، وتثبيت على آيفون وآيباد iOS 16.4+ مع Apple Push.',
      };
    } else if (/^\/lore\/champion\/norra\/?$/i.test(effectivePath)) {
      entry = {
        p: '/lore/champion/norra',
        k: 'lore-champion',
        t: 'قصة نورا (Norra) الكاملة — سيدة البوابات',
        d: 'اقرأ قصة نورا (Norra) سيدة البوابات في باندل سيتي ورونتيرا كاملة بالعربية والإنجليزية والألمانية على سوبك GG.',
        i: 'https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/6d51b84ff35733552d0d3e87039a2b2b10895c7c-1280x720.jpg',
        b: 'في كوخ صغير على أطراف باندل سيتي، جلست نورا أمام كتاب العتبات بجانب قطتها يومي.',
      };
    } else if (/^\/wild-rift\/all\/norra\/?$/i.test(effectivePath)) {
      entry = {
        p: '/wild-rift/all/Norra',
        k: 'wr-champion',
        t: 'نورا — بيلد ورونز ومهارات وايلد ريفت',
        d: 'دليل نورا (Norra) سيدة البوابات في وايلد ريفت: أفضل بيلد، رونز، مهارات مع فيديوهات، وتريكات اللعب.',
        i: 'https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/6d51b84ff35733552d0d3e87039a2b2b10895c7c-1280x720.jpg',
        b: 'نورا ساحرة بعيدة المدى حصرية في وايلد ريفت تعتمد على البوابات السحرية والتحف.',
      };
    } else if (/^\/(lol-pc|wild-rift)\/modes(?:\/(arena|aram)(?:\/(guide|cards|items)(?:\/([^/]+))?)?)?\/?$/i.test(effectivePath)) {
      const mm = /^\/(lol-pc|wild-rift)\/modes(?:\/(arena|aram)(?:\/(guide|cards|items)(?:\/([^/]+))?)?)?\/?$/i.exec(effectivePath);
      const gm = mm?.[1].toLowerCase() === 'wild-rift' ? 'wild-rift' : 'lol-pc';
      const gameLabelAr = gm === 'wild-rift' ? 'وايلد ريفت' : 'LoL PC';
      const gameLabelEn = gm === 'wild-rift' ? 'Wild Rift' : 'LoL PC';
      const modePart = (mm?.[2] || '').toLowerCase();
      const modeLabel = modePart === 'aram' ? (gm === 'wild-rift' ? 'ARAM (AAA)' : 'ARAM (Mayhem)') : modePart === 'arena' ? 'Arena' : (en ? 'Modes' : 'الأنماط');
      entry = {
        p: effectivePath,
        k: 'hub',
        t: en ? `${modeLabel} — ${gameLabelEn} | SOBEK GG` : `${modeLabel} — أنماط ${gameLabelAr} | SOBEK GG`,
        d: en
          ? `Explore ${modeLabel} augments, guides and exclusive items for ${gameLabelEn} on SOBEK GG.`
          : `تصفّح شرح وكروت تعزيزات وأدوات ${modeLabel} في ${gameLabelAr} على سوبك GG.`,
        i: gm === 'wild-rift' ? '/hero/wild-rift-card.webp' : '/hero/renekton-hero.webp',
        b: en
          ? `${modeLabel} guide, augment cards and mode items for ${gameLabelEn}.`
          : `شرح وكروت تعزيزات وأدوات ${modeLabel} المنفصلة في ${gameLabelAr}.`,
      };
    } else if (/^\/search(?:\/(.+))?$/i.test(effectivePath)) {
      const m = /^\/search(?:\/(.+))?$/i.exec(effectivePath);
      const q = m?.[1] ? decodeURIComponent(m[1]).trim() : '';
      entry = {
        p: q ? `/search/${encodeURIComponent(q)}` : '/search',
        k: 'tool',
        t: q ? `نتائج البحث: ${q}` : 'ابحث في SOBEK GG — أبطال، أدوات، قصص وبطولات',
        d: q ? `نتائج البحث عن ${q} في أبطال وأدوات وقصص وبطولات SOBEK GG.` : 'ابحث في أبطال وأدوات وقصص وبطولات Wild Rift و LoL PC و Valorant.',
        i: '/logo.png',
        b: '',
      };
    } else if (/^\/settings(?:\/.*)?$/i.test(effectivePath)) {
      entry = {
        p: '/settings',
        k: 'tool',
        t: en ? 'Settings — SOBEK GG' : 'الإعدادات — SOBEK GG',
        d: en ? 'Manage your SOBEK GG theme, language, notifications, and account preferences.' : 'إدارة المظهر واللغة والتنبيهات وتفضيلات الحساب على SOBEK GG.',
        i: '/hero/renekton-hero.webp',
        b: '',
      };
    } else {
      const weaponMatch = /^\/valorant\/weapons\/([^/]+)\/?$/i.exec(effectivePath);
      if (weaponMatch) {
        const weaponName = decodeURIComponent(weaponMatch[1]).replace(/[-_]+/g, ' ').trim();
        entry = {
          p: `/valorant/weapons/${encodeURIComponent(decodeURIComponent(weaponMatch[1]))}`,
          k: 'valorant-weapon',
          t: `${weaponName} — مواصفات السلاح في فالورانت`,
          d: `مواصفات وإحصائيات سلاح ${weaponName} في فالورانت: الضرر، سرعة الإطلاق، السعر، ونصائح الاستخدام.`,
          i: '/hero/valorant-card.webp',
          b: `دليل ومواصفات سلاح ${weaponName} في فالورانت على SOBEK GG: السعر الاقتصادي، الضرر على الرأس والجسم والأرجل حسب المسافة، سرعة الإطلاق، حجم المخزن، طريقة التحكم في الارتداد، وأفضل مواقف الاستخدام في جولات الهجوم والدفاع.`,
        };
      }
    }
  }
  if (!entry) return html;
  const canonicalPath = (() => {
    const itemId = /^\/items\/lol-pc\/(\d+)$/.exec(entry.p)?.[1];
    return itemId && LOL_ITEM_ID_TO_SLUG[itemId] ? `/items/lol-pc/${LOL_ITEM_ID_TO_SLUG[itemId]}` : entry.p;
  })();
  const arCanonical = SITE_ORIGIN + canonicalPath;
  const enCanonical = SITE_ORIGIN + enPath(canonicalPath);
  const canonical = en ? enCanonical : arCanonical;
  const isLogoPlaceholder = !entry.i || /^\/logo\.png$/i.test(entry.i.trim()) || /^data:/i.test(entry.i.trim());
  const hubFallbackImage = (() => {
    if (!isLogoPlaceholder) return entry.i;
    if (entry.p.startsWith('/valorant') || entry.p.includes('/valorant/')) return '/hero/valorant-card.webp';
    if (entry.p.startsWith('/wild-rift') || entry.p.startsWith('/items/wild-rift') || entry.p.includes('/wild-rift/')) return '/hero/wild-rift-card.webp';
    if (entry.p.startsWith('/lol-pc') || entry.p.startsWith('/items/lol-pc') || entry.p.includes('/lol-pc/') || entry.p.startsWith('/esports') || entry.p.startsWith('/streamers')) return '/hero/renekton-hero.webp';
    return '/hero/varus-hero.webp';
  })();
  const rawImage =
    entry.k === 'valorant-agent' && /zaahen/i.test(entry.i || '')
      ? '/hero/valorant-card.webp'
      : hubFallbackImage;
  const image = safeImageUrl(rawImage);
  const rawMeta = en ? englishMeta(entry) : { title: entry.t, description: entry.d };
  const isLolItem = entry.k === 'lol-item';
  const itemMeta =
    isLolItem && resolvedItemName
      ? en
        ? {
            title: `${resolvedItemName} — Stats, Recipe & Best Champions (LoL PC)`,
            description: `Full breakdown of ${resolvedItemName} in LoL PC: gold cost, stats, build recipe and the best champions who build it.`,
          }
        : {
            title: `${resolvedItemName} — الإحصائيات، المكونات وأفضل الأبطال (LoL PC)`,
            description: `دليل أداة ${resolvedItemName} في LoL PC: السعر، الإحصائيات، المكونات وأفضل الأبطال الذين يعتمدون عليها.`,
          }
      : rawMeta;
  const cleanTitle = (t: string) =>
    t
      .replace(/\s*\|\s*SOBEK\s*GG\s*$/i, '')
      .replace(/\(([^()]+)\)\s*\(\1\)/gi, '($1)')
      .replace(/\s*[-–—]\s*$/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  const truncateDesc = (d: string, max = 156): string => {
    const clean = d.replace(/\s+/g, ' ').trim();
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max);
    const lastSpace = cut.lastIndexOf(' ');
    return (lastSpace > max * 0.7 ? cut.slice(0, lastSpace) : cut).replace(/[،,.:\s-]+$/g, '').trim() + '.';
  };
  const upgradeArabicMeta = (e: SeoEntry, t: string, d: string): { title: string; description: string } => {
    const hub = HUB_META[e.p];
    if (hub) return { title: hub.ar[0], description: hub.ar[1] };
    const cleaned = cleanTitle(t);
    const arName = (() => {
      if (e.k === 'lol-champion' || e.k === 'wr-champion') {
        return cleaned.replace(/\s*(بيلد|دليل|ورونز|وكاونترز|ومهارات|LoL PC|Wild Rift|وايلد ريفت|—|-).*$/i, '').trim();
      }
      if (e.k === 'lore-champion') {
        return cleaned.replace(/^قصة\s+/i, '').replace(/\s*(الكاملة|بالعربي|—|-).*$/i, '').trim();
      }
      if (e.k === 'lore-region') {
        return cleaned.replace(/\s*(منطقة|عالم|رونتيرا|والأبطال|—|-|\|).*$/i, '').trim();
      }
      if (e.k === 'valorant-agent') {
        return cleaned.replace(/^دليل\s+/i, '').replace(/\s*(في فالورانت|قدرات|مهارات|فالورانت|VALORANT|—|-).*$/i, '').trim();
      }
      if (e.k === 'valorant-weapon') {
        return cleaned.replace(/\s*(—|-|مواصفات|سلاح|في فالورانت).*$/i, '').trim();
      }
      return '';
    })();
    switch (e.k) {
      case 'home':
        return {
          title: 'سوبك GG — بيلدات الأبطال، الرياضات الإلكترونية وقصص رونتيرا',
          description:
            'اكتشف أفضل بيلدات ورونز وكاونترز LoL PC ووايلد ريفت، أدلة عملاء وأسلحة فالورانت، البطولات والمباريات المباشرة، وقصص رونتيرا الكاملة بالصوت.',
        };
      case 'lol-champion':
        return {
          title: arName ? `أفضل بيلد ${arName} — رونز، أدوات وكاونترز (LoL PC)` : cleaned,
          description: arName
            ? `دليل ${arName} الكامل في LoL PC: أفضل بيلد وأدوات، الرونز المثالية، ترتيب المهارات، الكاونترز ونصائح الاحتراف للفوز بالخط بسهولة.`
            : truncateDesc(d),
        };
      case 'wr-champion':
        return {
          title: arName ? `أفضل بيلد ${arName} ورونز ومهارات (وايلد ريفت)` : cleaned,
          description: arName
            ? `دليل ${arName} الشامل في وايلد ريفت: أفضل بيلد وأدوات، الرونز والتعاويذ، شرح المهارات بالفيديو ونصائح اللعب ضد أبرز المنافسين.`
            : truncateDesc(d),
        };
      case 'lore-champion': {
        const slug = e.p.split('/').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || '';
        const femaleSlugs = new Set([
          'ahri','akali','annie','ashe','aurora','belveth','briar','caitlyn','camille','cassiopeia',
          'diana','elise','evelynn','fiora','gwen','illaoi','irelia','janna','jinx','kaisa','kalista',
          'karma','katarina','kayle','kindred','leblanc','leona','lillia','lissandra','lulu','lux',
          'mel','missfortune','morgana','naafiri','nami','neeko','nidalee','nilah','norra','orianna',
          'poppy','qiyana','quinn','reksai','rell','renata','riven','samira','senna','seraphine',
          'shyvana','sivir','sona','soraka','syndra','taliyah','tristana','vayne','vex','vi','xayah',
          'yunara','yuumi','zeri','zoe','zyra',
        ]);
        const originPhrase = femaleSlugs.has(slug) ? 'أصول البطلة وعلاقاتها' : 'أصول البطل وعلاقاته';
        return {
          title: arName ? `قصة ${arName} الكاملة — اقرأ واسمع القصة` : cleaned,
          description: arName
            ? `اقرأ واستمع لقصة ${arName} الكاملة في عالم رونتيرا مع تزامن النص والصوت، واكتشف ${originPhrase} بأبطال League of Legends.`
            : truncateDesc(d),
        };
      }
      case 'lore-region':
        return {
          title: arName ? `عالم ${arName}: القصة، التاريخ وكل الأبطال` : cleaned,
          description: arName
            ? `استكشف تاريخ وأسرار منطقة ${arName} في عالم رونتيرا: القصة الكاملة بالصوت، الثقافة والحروب، وقائمة كل الأبطال المنتمين لها.`
            : truncateDesc(d),
        };
      case 'valorant-agent':
        return {
          title: arName ? `دليل ${arName} — أفضل مهارات ونصائح اللعب (فالورانت)` : cleaned,
          description: arName
            ? `أتقن اللعب بـ ${arName} في فالورانت: شرح كل المهارات والأزرار، أفضل الخرائط، لود آوت الشراء ونصائح احترافية لرفع رانكك.`
            : truncateDesc(d),
        };
      case 'valorant-weapon':
        return {
          title: arName ? `سلاح ${arName}: الضرر، الإحصائيات وأفضل النصائح (فالورانت)` : cleaned,
          description: arName
            ? `مواصفات سلاح ${arName} الكاملة في فالورانت: الضرر حسب المسافة، سرعة الإطلاق، السعر، التحكم في الارتداد ونصائح الاستخدام.`
            : truncateDesc(d),
        };
      case 'lol-item': {
        const itemName = cleaned.replace(/\s*(—|-|\|).*$/g, '').trim();
        return {
          title: itemName ? `${itemName} — الإحصائيات، المكونات وأفضل الأبطال (LoL PC)` : cleaned,
          description: itemName
            ? `دليل أداة ${itemName} الكامل في LoL PC: السعر، الإحصائيات، المكونات ومسار البناء وأفضل الأبطال الذين يعتمدون عليها.`
            : truncateDesc(d),
        };
      }
      case 'wr-item': {
        const itemName = cleaned.replace(/\s*(—|-|\|).*$/g, '').trim();
        return {
          title: itemName ? `${itemName} — الإحصائيات، المكونات وأفضل الأبطال (وايلد ريفت)` : cleaned,
          description: itemName
            ? `دليل أداة ${itemName} الكامل في وايلد ريفت: السعر، الإحصائيات، المكونات ومسار البناء وأفضل الأبطال الذين يعتمدون عليها.`
            : truncateDesc(d),
        };
      }
      case 'tournament': {
        const tourName = cleaned.replace(/\s*(—|-|\|).*$/g, '').trim();
        return {
          title: tourName ? `${tourName} — جدول المباريات، النتائج والترتيب` : cleaned,
          description: tourName
            ? `تابع بطولة ${tourName}: جدول المباريات، الفرق المشاركة، أبرز النتائج والترتيب العام على سوبك GG.`
            : truncateDesc(d),
        };
      }
      case 'team': {
        const teamName = cleaned.replace(/\s*(—|-|\|).*$/g, '').trim();
        return {
          title: teamName ? `${teamName} — التشكيلة، البطولات والمباريات القادمة` : cleaned,
          description: teamName
            ? `ملف فريق ${teamName}: قائمة اللاعبين الحالية، أبرز الألقاب والبطولات، آخر النتائج والمباريات القادمة.`
            : truncateDesc(d),
        };
      }
      case 'creator': {
        const creatorName = cleaned.replace(/\s*(—|-|\|).*$/g, '').trim();
        return {
          title: creatorName ? `${creatorName} — البث المباشر والقنوات الرسمية` : cleaned,
          description: creatorName
            ? `تابع ${creatorName} على سوبك GG: حالة البث المباشر الآن، القنوات الرسمية على Twitch وKick وYouTube، ومحتواه.`
            : truncateDesc(d),
        };
      }
      default:
        return {
          title: cleaned,
          description: truncateDesc(d),
        };
    }
  };
  const meta = en
    ? { ...itemMeta, title: entry.k === 'home' ? itemMeta.title : cleanTitle(itemMeta.title), description: truncateDesc(itemMeta.description) }
    : upgradeArabicMeta(entry, itemMeta.title, itemMeta.description);
  const heading = meta.title.split('|')[0].trim();
  const bodyText = en ? meta.description : entry.b;
  const isStory = entry.k === 'lore-champion' || entry.k === 'lore-region';
  let out = html;
  // Document language/direction follows the URL language server-side, so
  // crawlers and first paint agree with the rendered app.
  out = out.replace(/<html([^>]*)>/i, (_m, attrs: string) => {
    const lang = en ? 'en' : 'ar';
    const dir = en ? 'ltr' : 'rtl';
    let next = attrs;
    next = /\blang="[^"]*"/i.test(next)
      ? next.replace(/\blang="[^"]*"/i, `lang="${lang}"`)
      : `${next} lang="${lang}"`;
    next = /\bdir="[^"]*"/i.test(next)
      ? next.replace(/\bdir="[^"]*"/i, `dir="${dir}"`)
      : `${next} dir="${dir}"`;
    return `<html${next}>`;
  });
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  const setMeta = (attr: string, key: string, value: string) => {
    const re = new RegExp(`<meta\\s+${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`);
    const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
    out = re.test(out) ? out.replace(re, tag) : out.replace('</head>', `    ${tag}\n  </head>`);
  };
  setMeta('name', 'description', meta.description);
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  setMeta('property', 'og:url', canonical);
  const isLogoImg = /\/logo\.png$/i.test(image);
  setMeta('property', 'og:image', image);
  if (isLogoImg) {
    setMeta('property', 'og:image:width', '512');
    setMeta('property', 'og:image:height', '512');
  } else {
    out = out.replace(/\s*<meta\s+property="og:image:(?:width|height)"[^>]*>/gi, '');
  }
  setMeta('property', 'og:image:alt', meta.title);
  setMeta('property', 'og:site_name', SITE_NAME);
  setMeta('property', 'og:type', isStory ? 'article' : 'website');
  setMeta('property', 'og:locale', en ? 'en_US' : 'ar_AR');
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);
  setMeta('name', 'twitter:image', image);
  const canonicalTag = `<link rel="canonical" href="${esc(canonical)}" />`;
  out = /<link\s+rel="canonical"[^>]*>/.test(out)
    ? out.replace(/<link\s+rel="canonical"[^>]*>/, canonicalTag)
    : out.replace('</head>', `    ${canonicalTag}\n  </head>`);
  // hreflang alternates, replacing any already present so re-injection
  // never duplicates them.
  out = out.replace(/\s*<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>/gi, '');
  const alternates =
    `    <link rel="alternate" hreflang="ar" href="${esc(arCanonical)}" />\n` +
    `    <link rel="alternate" hreflang="en" href="${esc(enCanonical)}" />\n` +
    `    <link rel="alternate" hreflang="x-default" href="${esc(arCanonical)}" />\n`;
  out = out.replace('</head>', `${alternates}  </head>`);
  out = out.replace(
    '</head>',
    `    <script type="application/ld+json">${jsonLd(entry, canonical, en, meta.title, meta.description, image)}</script>\n  </head>`
  );
  const links = fallbackLinks(entry, en)
    .map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`)
    .join(' · ');
  const dir = en ? 'ltr' : 'rtl';
  const lang = en ? 'en' : 'ar';
  // Build real, structured semantic HTML for both Arabic and English pages
  // (never hidden with clip:rect(0,0,0,0) and never duplicated in <noscript>).
  const buildStructuredBody = (): string => {
    if (fullStoryParagraphs && fullStoryParagraphs.length > 0) {
      return fullStoryParagraphs.map((p) => `<p>${esc(p)}</p>`).join('');
    }
    if (!en) {
      return `<p>${esc(bodyText)}</p>`;
    }
    const rawB = entry.b || '';
    const sections: string[] = [`<p>${esc(meta.description)}</p>`];
    const extract = (re: RegExp) => rawB.match(re)?.[1]?.trim().replace(/[،,]/g, ', ');
    if (entry.k === 'lol-champion' || entry.k === 'wr-champion') {
      const items = extract(/أدوات البيلد الأساسية:\s*([^.]+)\./);
      const boots = extract(/الحذاء:\s*([^.]+)\./);
      const rune = extract(/الرون الأساسي:\s*([^.]+)\./);
      const skills = extract(/ترتيب تطوير المهارات:\s*([^.]+)\./);
      const weak = extract(/أصعب المواجهات ضد(?:ه|ها):\s*([^.]+)\./);
      const strong = extract(/يتفوق على:\s*([^.]+)\./);
      const gameLabel = entry.k === 'wr-champion' ? 'Wild Rift' : 'LoL PC';
      if (items) sections.push(`<h2>Core Build (${gameLabel})</h2><p>Recommended items: ${esc(items)}.</p>`);
      if (boots) sections.push(`<h2>Boots</h2><p>${esc(boots)}.</p>`);
      if (rune) sections.push(`<h2>Primary Keystone Rune</h2><p>${esc(rune)}.</p>`);
      if (skills) sections.push(`<h2>Skill Priority</h2><p>${esc(skills)}.</p>`);
      if (strong) sections.push(`<h2>Strong Against</h2><p>${esc(strong)}.</p>`);
      if (weak) sections.push(`<h2>Countered By</h2><p>${esc(weak)}.</p>`);
    } else if (entry.k === 'lol-item' || entry.k === 'wr-item') {
      const gold = rawB.match(/سعرها\s*(\d+)\s*ذهب/)?.[1];
      const statsParts: string[] = [];
      for (const m of rawB.matchAll(/(\+\d+%?)\s*(ضرر هجوم|قوة المهارات|صحة|دروع|مقاومة السحر|نسبة الضربة الحرجة|ضرر الضربة الحرجة|سرعة الهجوم|سرعة الحركة|تسريع المهارات|اختراق السحر|استعادة المانا الأساسية|قوة العلاج والدروع)/g)) {
        const statEn: Record<string, string> = {
          'ضرر هجوم': 'Attack Damage',
          'قوة المهارات': 'Ability Power',
          'صحة': 'Health',
          'دروع': 'Armor',
          'مقاومة السحر': 'Magic Resist',
          'نسبة الضربة الحرجة': 'Critical Strike Chance',
          'ضرر الضربة الحرجة': 'Critical Strike Damage',
          'سرعة الهجوم': 'Attack Speed',
          'سرعة الحركة': 'Movement Speed',
          'تسريع المهارات': 'Ability Haste',
          'اختراق السحر': 'Magic Penetration',
          'استعادة المانا الأساسية': 'Base Mana Regen',
          'قوة العلاج والدروع': 'Heal & Shield Power',
        };
        if (statEn[m[2]]) statsParts.push(`${m[1]} ${statEn[m[2]]}`);
      }
      const gameLabel = entry.k === 'wr-item' ? 'Wild Rift — Patch 7.3i' : 'LoL PC — Patch 26.24';
      const itemSlug = entry.p.split('/').pop() || '';
      const enDesc = EN_ITEM_DESC[`${entry.k === 'wr-item' ? 'wr' : 'pc'}:${itemSlug}`];
      const enItemName = enDesc?.n || entityNameFromPath(entry.p).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      sections.push(`<h2>Item Overview (${esc(gameLabel)})</h2><p>${esc(enItemName)} is a ${esc(gameLabel)} item tracked on ${SITE_NAME} with verified patch stats, recipe path, and champion build synergy.</p>`);
      if (enDesc?.g || gold) sections.push(`<h2>Gold Cost</h2><p>${esc(String(enDesc?.g ?? gold))} gold.</p>`);
      if (enDesc?.s) {
        sections.push(`<h2>Stats</h2><p>${esc(enDesc.s)}</p>`);
      } else if (statsParts.length > 0) {
        sections.push(`<h2>Stats</h2><ul>${statsParts.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`);
      }
      if (enDesc?.p) sections.push(`<h2>Passive / Active Effect</h2><p>${esc(enDesc.p)}</p>`);
      if (enDesc?.w) sections.push(`<h2>When to Build</h2><p>${esc(enDesc.w)}</p>`);
    } else if (entry.k === 'valorant-agent') {
      const role = extract(/الدور:\s*([^.]+)\./);
      const maps = extract(/أفضل الخرائط:\s*([^.]+)\./);
      const loadout = extract(/الشراء الكامل:\s*([^.]+)\./);
      if (role) sections.push(`<h2>Role</h2><p>${esc(role)}.</p>`);
      if (maps) sections.push(`<h2>Best Maps</h2><p>${esc(maps)}.</p>`);
      if (loadout) sections.push(`<h2>Recommended Full Buy</h2><p>${esc(loadout)}.</p>`);
    } else if (entry.k === 'team' || entry.k === 'tournament' || entry.k === 'creator') {
      const enName = entityNameFromPath(entry.p);
      sections.push(`<h2>Overview</h2><p>Official profile for ${esc(enName)} on ${SITE_NAME}, covering schedule, roster updates, live streams, and competitive history.</p>`);
    }
    return sections.join('');
  };
  const bodyHtml = buildStructuredBody();
  // One single clean, semantic, non-duplicated HTML shell inside #root.
  // React's createRoot clears #root on mount while non-JS crawlers and scrapers
  // read the exact same visible semantic document with a single <h1>.
  // JS-enabled browsers add .js-boot before first paint so real visitors never
  // see a flash of raw fallback text when refreshing a page.
  out = out.replace(
    '</head>',
    `<style>html.js-boot #root>main[data-seo-fallback]{visibility:hidden;position:fixed;inset:0;pointer-events:none}html.js-boot.theme-light,html.theme-light #root>main[data-seo-fallback]{background:#f4f5f8!important;color:#121622!important}html.js-boot:not(.theme-light){background:#080c14}</style><script>document.documentElement.classList.add('js-boot');try{if(localStorage.getItem('rift_val_theme')==='light')document.documentElement.classList.add('theme-light');}catch(e){}</script></head>`
  );
  const ssrShell =
    `<main data-seo-fallback dir="${dir}" lang="${lang}" style="max-width:56rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif;line-height:1.9;color:#e2e8f0;background:#0a0e1a;min-height:100vh">` +
    `<h1>${esc(heading)}</h1>${bodyHtml}` +
    `<nav style="margin-top:1.5rem;opacity:.85">${links}</nav>` +
    `<p style="margin-top:1rem;font-size:.85rem;opacity:.65">${esc(en ? RIOT_NOTICE_EN : RIOT_NOTICE_AR)}</p></main>`;
  out = out.replace('<div id="root"></div>', `<div id="root">${ssrShell}</div>`);
  return out;
}

