export interface VerifiedItemRef {
  id: string;
  name: string;
  nameAr: string;
}

export interface VerifiedBuildOverride {
  items?: VerifiedItemRef[];
  boots?: VerifiedItemRef;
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

const DATA_VER = '20261227f';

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
  const isEn = lang === 'en';
  const cacheKey = `${game}-${isEn ? 'en' : 'ar'}`;
  let data = comboCache[cacheKey];
  if (!data) {
    if (!comboInflight[cacheKey]) {
      const file =
        game === 'wild-rift'
          ? isEn
            ? '/data/detailed-combos-wr-en.json'
            : '/data/detailed-combos-wr.json'
          : isEn
          ? '/data/detailed-combos-pc-en.json'
          : '/data/detailed-combos-pc.json';
      comboInflight[cacheKey] = fetch(`${file}?v=${DATA_VER}`)
        .then((res) => (res.ok ? res.json() : {}))
        .then((json) => {
          comboCache[cacheKey] = json as Record<string, DetailedComboEntry[]>;
          return comboCache[cacheKey]!;
        })
        .catch(() => {
          delete comboInflight[cacheKey];
          return {};
        });
    }
    data = await comboInflight[cacheKey];
  }
  if (!data) return null;
  const raw = String(championId || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const hit = data[raw] || data[SLUG_ALIASES[raw] || raw];
  return Array.isArray(hit) && hit.length > 0 ? hit : null;
}
