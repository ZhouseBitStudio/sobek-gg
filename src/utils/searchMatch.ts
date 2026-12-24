/**
 * Forgiving search used for champion lookups.
 *
 * Why: the Arabic UI shows Arabic names ("ووكونغ") while visitors type their own
 * spelling ("وكونج") or the English name ("Wukong", "Monkey King"). Exact
 * substring matching missed all of those. This normalizes Arabic letter
 * variants, squeezes repeated letters and allows one or two typos for words
 * longer than two characters.
 *
 * `scoreSearchMatch` ranks how a result matched so callers can put exact
 * matches first and drop fuzzy-only noise when an exact match exists:
 *   100 exact, 90 prefix, 70 substring, 45-50 fuzzy (typos), 0 no match.
 * `matchesSearch` is the boolean wrapper existing callers already use.
 */

const normalize = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىئ]/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ة/g, 'ه')
    .replace(/ڤ/g, 'ف')
    .replace(/غ/g, 'ج')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/**
 * The query after the same cleaning matching applies. A query of pure
 * symbols/punctuation ("!!!", "---") cleans down to "" and must produce
 * zero results, not match everything.
 */
export const normalizeSearchQuery = (rawQuery: string): string => normalize(rawQuery || '');

// "ووكونغ" -> "وكونغ": doubled letters are a common spelling difference.
const squeeze = (value: string) => value.replace(/(.)\1+/gu, '$1');

/**
 * Damerau (optimal string alignment) distance: swapping two neighbouring
 * letters ("yauso" for "yasuo", "جيت" typed "جتي" in a longer word) is one
 * typo, not two substitutions.
 */
const editDistance = (a: string, b: string): number => {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prevPrev: number[] | null = null;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      let best = Math.min(
        prev[j] + 1,
        row[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      if (
        prevPrev &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        best = Math.min(best, prevPrev[j - 2] + 1);
      }
      row[j] = best;
    }
    prevPrev = prev;
    prev = row;
  }
  return prev[b.length];
};

export const scoreSearchMatch = (haystack: string, rawQuery: string): number => {
  const query = normalize(rawQuery || '');
  if (!query) return 0;
  const hay = normalize(haystack || '');
  if (!hay) return 0;
  if (hay === query) return 100;
  const squeezedHay = squeeze(hay);
  const squeezedQuery = squeeze(query);
  // Same name with doubled letters spelled differently ("ووكونغ"/"وكونغ").
  if (squeezedHay === squeezedQuery) return 100;
  if (hay.startsWith(query) || squeezedHay.startsWith(squeezedQuery)) return 90;
  const hayWords = hay.split(' ');
  if (!query.includes(' ') && hayWords.some((w) => w.startsWith(query))) return 85;
  if (hay.includes(query)) return 70;
  // Space-insensitive containment helps multi-word handles ("Mr Zar3a" vs
  // "MrZar3a"), but on 3-letter queries it glues separate words together
  // ("جي" + "تو" matching "جيت").
  if (query.replace(/ /g, '').length >= 4 &&
    squeezedHay.replace(/ /g, '').includes(squeezedQuery.replace(/ /g, ''))) return 65;

  // Very short queries must match exactly: "vi" should not return "Yi".
  const compact = query.replace(/ /g, '');
  if (compact.length <= 2) return 0;
  const tolerance = compact.length <= 6 ? 1 : 2;
  let worstDistance = 0;
  const everyWordMatches = query
    .split(' ')
    .every((queryWord) => {
      let bestForWord = Number.POSITIVE_INFINITY;
      for (const hayWord of hayWords) {
        const a = squeeze(hayWord);
        const b = squeeze(queryWord);
        // Ignore 1-2 letter fragments ("K" from "K'Sante") so they do not
        // match every query that contains that letter.
        if (a.length < 3 || b.length < 3) continue;
        // Only the haystack word may contain the query word; the reverse lets a
        // short word inside the haystack match a longer query ("نوب" in "انوبيس").
        if (a.includes(b)) {
          bestForWord = 0;
          break;
        }
        // Same first letter, or the first two letters swapped (one Damerau typo).
        const sameStart = a[0] === b[0] || (a[0] === b[1] && a[1] === b[0]);
        if (!sameStart) continue;
        // Three-letter names (آري -> اري) only match when the shorter word is a
        // subsequence, i.e. the user added a letter ("اهري"). A substitution is
        // not forgiven here: "جيت" must not pull in "جين".
        if (a.length === 3 || b.length === 3) {
          const short = a.length <= b.length ? a : b;
          const long = a.length <= b.length ? b : a;
          // One extra letter at most: "اهري" -> "اري" yes, "انوبيس" -> "اني" no.
          if (short.length === long.length || long.length - short.length > 1) continue;
          let i = 0;
          for (const ch of long) if (ch === short[i]) i++;
          if (i === short.length) bestForWord = Math.min(bestForWord, 1);
          continue;
        }
        // Longer words get one or two typos, still starting with the same letter.
        if (Math.abs(a.length - b.length) > tolerance) continue;
        const distance = editDistance(a, b);
        if (distance <= tolerance) bestForWord = Math.min(bestForWord, distance);
      }
      if (!Number.isFinite(bestForWord)) return false;
      worstDistance = Math.max(worstDistance, bestForWord);
      return true;
    });
  if (!everyWordMatches) return 0;
  // Containment inside a word already scored above as substring; reaching
  // here with distance 0 means squeezed containment, still not fuzzy.
  if (worstDistance === 0) return 65;
  return 55 - worstDistance * 5;
};

export const matchesSearch = (haystack: string, rawQuery: string): boolean => {
  // Backwards compatible: an empty query matches everything. Callers that
  // must return zero results for a symbol-only query guard with
  // normalizeSearchQuery first (GlobalSearchView, HomeOverview, glossary).
  if (!normalize(rawQuery || '')) return true;
  return scoreSearchMatch(haystack, rawQuery) > 0;
};

