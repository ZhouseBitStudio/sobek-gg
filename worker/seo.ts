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
  '/creators': '/streamers/all',
  '/streamers': '/streamers/all',
  '/tools': '/items/wild-rift',
  '/terms': '/glossary',
  '/runes': '/lol-pc/runes',
  '/patches': '/lol-pc/patches',
  '/esports': '/esports/tournaments/all',
  '/esports/tournaments': '/esports/tournaments/all',
  '/esports/teams': '/esports/teams/all',
  '/esports/matches': '/esports/matches/all',
  '/esports/leaks': '/leaks',
  '/items': '/items/wild-rift',
  '/lore/champions': '/lore',
  '/valorant/agent': '/valorant/agents',
  '/valorant/weapon': '/valorant/weapons',
  '/valorant/map': '/valorant/maps',
};

export function redirectTarget(pathname: string): string | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (REDIRECTS[clean]) return REDIRECTS[clean];
  // Legacy HORUS-prefixed paths keep working under the new brand.
  if (clean.startsWith('/horus-ai/')) return `/sobek-ai${clean.slice('/horus-ai'.length)}`;
  if (clean.startsWith('/wildrift/')) return `/wild-rift/${clean.slice('/wildrift/'.length)}`;
  if (clean.startsWith('/lol/champions/')) return `/lol-pc/all/${clean.slice('/lol/champions/'.length)}`;
  if (clean.startsWith('/tournaments/')) return `/esports/tournaments/${clean.slice('/tournaments/'.length)}`;
  if (clean.startsWith('/lore/region/')) return `/lore/${clean.slice('/lore/region/'.length)}`;
  // Trailing slash on a real page -> canonical without slash.
  if (clean !== pathname && byPath.has(clean)) return clean;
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
  for (const e of SEO_CATALOG) urls.set(e.p, e.k);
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
  // full ar/en/x-default alternate set. No lastmod: we do not track a
  // truthful per-page modification date, and a fabricated one hurts trust.
  const urlXml = (loc: string, arPath: string, k: string) => {
    const ar = esc(SITE_ORIGIN + arPath);
    const en = esc(SITE_ORIGIN + enPath(arPath));
    return (
      `  <url><loc>${esc(loc)}</loc>` +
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

/** Entity display name taken from the path itself (never invented data). */
function entityNameFromPath(pathname: string): string {
  const seg = pathname.split('/').filter(Boolean).pop() || '';
  let decoded = seg;
  try {
    decoded = decodeURIComponent(seg);
  } catch {
    // keep the raw segment
  }
  const spaced = decoded.replace(/[-_]+/g, ' ').trim();
  return spaced ? spaced.charAt(0).toUpperCase() + spaced.slice(1) : SITE_NAME;
}

/**
 * English title/description by entry kind, with the entity name read from
 * the path. Templates only restate what the Arabic catalog entry already
 * covers for that kind; no entity facts are invented.
 */
function englishMeta(entry: SeoEntry): { title: string; description: string } {
  const name = entityNameFromPath(entry.p);
  switch (entry.k) {
    case 'home':
      return {
        title: 'SOBEK GG — League of Legends, Wild Rift and Valorant guides and stories',
        description:
          'SOBEK GG: champion guides, builds, runes and counters for LoL PC and Wild Rift, Valorant agents and weapons, esports tournaments, creators and Runeterra stories.',
      };
    case 'lol-champion':
      return {
        title: `${name} build, runes and counters — LoL PC | SOBEK GG`,
        description: `${name} guide for LoL PC on SOBEK GG: best build, runes, skill order, counters, and tips for playing as and against ${name}.`,
      };
    case 'wr-champion':
      return {
        title: `${name} build and runes — Wild Rift | SOBEK GG`,
        description: `${name} guide for Wild Rift on SOBEK GG: best build, runes, summoner spells, ability breakdown, and tips for playing as and against ${name}.`,
      };
    case 'lore-champion':
      return {
        title: `${name} full story | SOBEK GG`,
        description: `Read and listen to the full story of ${name} in Runeterra on SOBEK GG.`,
      };
    case 'lore-region':
      return {
        title: `${name} — Runeterra region, story and champions | SOBEK GG`,
        description: `The story of ${name} in Runeterra, its champions and their full stories on SOBEK GG.`,
      };
    case 'valorant-agent':
      return {
        title: `${name} — Valorant abilities and loadout | SOBEK GG`,
        description: `${name} guide for Valorant on SOBEK GG: role and abilities, buy loadouts, best maps and playing tips.`,
      };
    case 'valorant-weapon':
      return {
        title: `${name} — Valorant weapon stats | SOBEK GG`,
        description: `${name} stats in Valorant: damage, fire rate, price and usage tips on SOBEK GG.`,
      };
    case 'lol-item':
      return {
        title: `${name} — LoL PC item stats | SOBEK GG`,
        description: `Stats, components and best champions for item ${name} in LoL PC on SOBEK GG.`,
      };
    case 'wr-item':
      return {
        title: `${name} — Wild Rift item | SOBEK GG`,
        description: `Stats, price, components and best champions for ${name} in Wild Rift on SOBEK GG.`,
      };
    case 'tournament':
      return {
        title: `${name} tournament | SOBEK GG`,
        description: `${name} esports tournament results, teams and champions on SOBEK GG.`,
      };
    case 'team':
      return {
        title: `${name} — team and organization | SOBEK GG`,
        description: `${name} team page on SOBEK GG: roster, titles and tournaments.`,
      };
    case 'creator':
      return {
        title: `${name} — content creator | SOBEK GG`,
        description: `${name} creator page on SOBEK GG: channels and live streams.`,
      };
    default:
      return {
        title: `${name} | SOBEK GG`,
        description: `${name} on SOBEK GG: guides, builds, esports and Runeterra stories for LoL PC, Wild Rift and Valorant.`,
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

const RIOT_NOTICE =
  'SOBEK GG موقع معجبين غير رسمي وغير تابع لـ Riot Games. League of Legends وWild Rift وVALORANT علامات تجارية مملوكة لـ Riot Games, Inc. ' +
  'SOBEK GG is not endorsed by Riot Games and does not reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties.';

/**
 * Inject per-route meta + crawlable fallback into the SPA shell HTML.
 * Returns the original HTML untouched when the route is unknown.
 * `pathname` may be the effective (prefix-stripped) path with isEn set, or
 * the raw /en-prefixed path; both resolve to the same entry.
 */
export function injectSeoMeta(html: string, pathname: string, isEn = false): string {
  const en = isEn || pathname === '/en' || pathname.startsWith('/en/');
  const effectivePath =
    pathname === '/en' ? '/' : pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
  let entry = seoEntryFor(effectivePath);
  if (!entry) {
    const weaponMatch = /^\/valorant\/weapons\/([^/]+)\/?$/i.exec(effectivePath);
    if (weaponMatch) {
      const weaponName = decodeURIComponent(weaponMatch[1]).replace(/[-_]+/g, ' ').trim();
      entry = {
        p: `/valorant/weapons/${encodeURIComponent(decodeURIComponent(weaponMatch[1]))}`,
        k: 'valorant-weapon',
        t: `${weaponName} — مواصفات السلاح في فالورانت`,
        d: `مواصفات وإحصائيات سلاح ${weaponName} في فالورانت: الضرر، سرعة الإطلاق، السعر، ونصائح الاستخدام.`,
        i: '/hero/valorant-card.webp',
        b: '',
      };
    }
  }
  if (!entry) return html;
  const arCanonical = SITE_ORIGIN + entry.p;
  const enCanonical = SITE_ORIGIN + enPath(entry.p);
  const canonical = en ? enCanonical : arCanonical;
  const image = safeImageUrl(entry.i);
  const meta = en ? englishMeta(entry) : { title: entry.t, description: entry.d };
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
  setMeta('property', 'og:image', image);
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
  // Exactly one <h1> in the served HTML: it lives in <noscript>. The hidden
  // fallback (cleared by React on mount) carries the heading as plain text
  // so JS and no-JS documents never present two h1s.
  const fallback =
    `<div data-seo-fallback dir="${dir}" lang="${lang}" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0">` +
    `<p><strong>${esc(heading)}</strong></p><p>${esc(bodyText)}</p>` +
    `<nav>${links}</nav><p>${esc(RIOT_NOTICE)}</p></div>`;
  const noscriptFallback =
    `<div dir="${dir}" lang="${lang}" style="max-width:56rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif;line-height:1.9">` +
    `<h1>${esc(heading)}</h1><p>${esc(bodyText)}</p>` +
    `<nav>${links}</nav><p>${esc(RIOT_NOTICE)}</p></div>`;
  // React's createRoot clears #root on mount, and sr-only prevents any unstyled
  // flash on refresh while keeping crawler/no-JS content intact.
  out = out.replace(
    '<div id="root"></div>',
    `<div id="root">${fallback}</div><noscript>${noscriptFallback}</noscript>`
  );
  return out;
}

