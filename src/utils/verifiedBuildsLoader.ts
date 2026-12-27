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
  skills: { k: string; d: string }[];
  tricks: string[];
  tips: string[];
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

const DATA_VER = '20261227k';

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
  championId: string
): Promise<ChampionGuideEntry | null> {
  if (!championId) return null;
  const raw = String(championId || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const slug = SLUG_ALIASES[raw] || raw;
  const folder = game === 'wild-rift' ? 'wr' : 'pc';
  const cacheKey = `${folder}/${slug}`;

  const cachedEntry = guideCache[folder]?.[slug];
  if (cachedEntry) return cachedEntry;

  if (!guideInflight[cacheKey]) {
    const url = `/data/guides/${folder}/${slug}.json?v=${DATA_VER}`;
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
