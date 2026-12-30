export interface VerifiedItemRef {
  id: string;
  name: string;
  nameAr: string;
}

export interface VerifiedBuildOverride {
  items?: VerifiedItemRef[];
  boots?: VerifiedItemRef;
}

export interface ChampionGuideEntry {
  skills: { k: string; d: string; gt?: string; ex?: string }[];
  tricks: string[];
  tips: string[];
  with?: string[];
  against?: string[];
}

export interface AltBuildEntry {
  why?: string;
  core?: string;
  boots?: string;
  runes?: string;
  spells?: string;
  situational?: string;
  alt?: string;
  whenPrimary?: string;
  whenAlt?: string;
  runeDiff?: string;
}

export interface EnItemDesc {
  n: string;
  g?: number;
  s?: string;
  p?: string;
  w?: string;
}

export interface DetailedComboEntry {
  /** title */
  t: string;
  /** short sequence string */
  q?: string;
  /** exact 1-to-1 icon tokens matching s[] */
  k: string[];
  /** numbered steps */
  s: string[];
  /** why this order */
  w?: string;
  /** level / mana / cooldowns */
  m?: string;
  /** what to do if a step misses */
  f?: string;
}

const SLUG_ALIASES: Record<string, string> = {
  monkeyking: 'wukong',
  nunuwillump: 'nunu',
  renataglasc: 'renata',
};

const cache: Partial<Record<'lol-pc' | 'wild-rift', Record<string, VerifiedBuildOverride>>> = {};
const inflight: Partial<Record<'lol-pc' | 'wild-rift', Promise<Record<string, VerifiedBuildOverride>>>> = {};

const comboCache: Partial<Record<string, Record<string, DetailedComboEntry[]>>> = {};
const comboInflight: Partial<Record<string, Promise<Record<string, DetailedComboEntry[]>>>> = {};

const guideCache: Partial<Record<string, Record<string, ChampionGuideEntry>>> = {};
const guideInflight: Partial<Record<string, Promise<Record<string, ChampionGuideEntry>>>> = {};

const altBuildCache: Partial<Record<string, Record<string, AltBuildEntry>>> = {};
const altBuildInflight: Partial<Record<string, Promise<Record<string, AltBuildEntry>>>> = {};

const enItemCache: Partial<Record<'lol-pc' | 'wild-rift', Record<string, EnItemDesc>>> = {};
const enItemInflight: Partial<Record<'lol-pc' | 'wild-rift', Promise<Record<string, EnItemDesc>>>> = {};

const DATA_VER = '20261230zq';

export async function loadVerifiedBuild(
  game: 'lol-pc' | 'wild-rift',
  championId: string
): Promise<VerifiedBuildOverride | null> {
  if (!championId) return null;
  let data = cache[game];
  if (!data) {
    if (!inflight[game]) {
      const url = `${game === 'wild-rift' ? '/data/verified-builds-wr.json' : '/data/verified-builds-pc.json'}?v=${DATA_VER}`;
      inflight[game] = fetch(url)
        .then((res) => (res.ok ? res.json() : {}))
        .then((json) => {
          cache[game] = json as Record<string, VerifiedBuildOverride>;
          return cache[game]!;
        })
        .catch(() => {
          delete inflight[game];
          return {};
        });
    }
    data = await inflight[game];
  }
  if (!data) return null;
  const raw = String(championId || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  return data[raw] || data[SLUG_ALIASES[raw] || raw] || null;
}

export async function loadDetailedCombos(
  game: 'lol-pc' | 'wild-rift',
  championId: string,
  lang: 'ar' | 'en' | 'eg' = 'ar'
): Promise<DetailedComboEntry[] | null> {
  if (!championId) return null;
  const raw = String(championId || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const slug = SLUG_ALIASES[raw] || raw;
  const folder = `${game === 'wild-rift' ? 'wr' : 'pc'}-${lang === 'en' ? 'en' : 'ar'}`;
  const cacheKey = `${folder}/${slug}`;

  const cachedEntry = comboCache[folder]?.[slug];
  if (cachedEntry) return cachedEntry;

  if (!comboInflight[cacheKey]) {
    const url = `/data/combos/${folder}/${slug}.json?v=${DATA_VER}`;
    comboInflight[cacheKey] = fetch(url)
      .then((res) => (res.ok ? res.json() : []))
      .then((json) => {
        const list = Array.isArray(json) ? (json as DetailedComboEntry[]) : [];
        if (!comboCache[folder]) comboCache[folder] = {};
        comboCache[folder]![slug] = list;
        return { [slug]: list };
      })
      .catch(() => {
        delete comboInflight[cacheKey];
        return {};
      });
  }
  const map = await comboInflight[cacheKey];
  const hit = map?.[slug];
  return Array.isArray(hit) && hit.length > 0 ? hit : null;
}

export async function loadChampionGuide(
  game: 'lol-pc' | 'wild-rift',
  championId: string,
  lang: 'ar' | 'en' | 'eg' = 'ar'
): Promise<ChampionGuideEntry | null> {
  if (!championId) return null;
  const raw = String(championId || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const slug = SLUG_ALIASES[raw] || raw;
  const baseFolder = game === 'wild-rift' ? 'wr' : 'pc';
  const rootDir = lang === 'en' ? 'guides-en' : 'guides';
  const folder = `${rootDir}/${baseFolder}`;
  const cacheKey = `${folder}/${slug}`;

  const cachedEntry = guideCache[folder]?.[slug];
  if (cachedEntry) return cachedEntry;

  if (!guideInflight[cacheKey]) {
    const url = `/data/${folder}/${slug}.json?v=${DATA_VER}`;
    guideInflight[cacheKey] = fetch(url)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const entry = json && typeof json === 'object' ? (json as ChampionGuideEntry) : null;
        if (entry) {
          if (!guideCache[folder]) guideCache[folder] = {};
          guideCache[folder]![slug] = entry;
          return { [slug]: entry };
        }
        return {};
      })
      .catch(() => {
        delete guideInflight[cacheKey];
        return {};
      });
  }
  const map = await guideInflight[cacheKey];
  return map?.[slug] || null;
}

export async function loadAltBuild(
  game: 'lol-pc' | 'wild-rift',
  championId: string,
  lang: 'ar' | 'en' | 'eg' = 'ar'
): Promise<AltBuildEntry | null> {
  if (!championId) return null;
  const cacheKey = `${game}-${lang === 'en' ? 'en' : 'ar'}`;
  let data = altBuildCache[cacheKey];
  if (!data) {
    if (!altBuildInflight[cacheKey]) {
      const url = `/data/alt-builds/${game === 'wild-rift' ? 'wr' : 'pc'}${lang === 'en' ? '-en' : ''}.json?v=${DATA_VER}`;
      altBuildInflight[cacheKey] = fetch(url)
        .then((res) => (res.ok ? res.json() : {}))
        .then((json) => {
          altBuildCache[cacheKey] = json as Record<string, AltBuildEntry>;
          return altBuildCache[cacheKey]!;
        })
        .catch(() => {
          delete altBuildInflight[cacheKey];
          return {};
        });
    }
    data = await altBuildInflight[cacheKey];
  }
  if (!data) return null;
  const raw = String(championId || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  return data[raw] || data[SLUG_ALIASES[raw] || raw] || null;
}

export async function loadEnItemDesc(
  game: 'lol-pc' | 'wild-rift',
  slugOrId: string,
  nameEn?: string
): Promise<EnItemDesc | null> {
  if (!slugOrId && !nameEn) return null;
  let data = enItemCache[game];
  if (!data) {
    if (!enItemInflight[game]) {
      const url = `/data/items-en/${game === 'wild-rift' ? 'wr' : 'pc'}.json?v=${DATA_VER}`;
      enItemInflight[game] = fetch(url)
        .then((res) => (res.ok ? res.json() : {}))
        .then((json) => {
          enItemCache[game] = json as Record<string, EnItemDesc>;
          return enItemCache[game]!;
        })
        .catch(() => {
          delete enItemInflight[game];
          return {};
        });
    }
    data = await enItemInflight[game];
  }
  if (!data) return null;
  const slugKey = String(slugOrId || '').toLowerCase();
  if (data[slugKey]) return data[slugKey];
  if (nameEn) {
    const byName = nameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (data[byName]) return data[byName];
  }
  return null;
}
