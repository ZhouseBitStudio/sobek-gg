import React, { useMemo, useState } from 'react';
import { navigateRoute } from '../utils/navigation';
import { ArrowLeft, ArrowRight, ChevronDown, Coins, GitBranch, LayoutGrid, List, Search, Users, X } from 'lucide-react';
import { getItemIcon } from '../data/cdn';
import { WILD_RIFT_ITEMS_DB, WR_ITEM_AR_NAMES, type WildRiftItemMeta } from '../data/wildRiftItems';
import { WILD_RIFT_ALL_ITEMS } from '../data/wildRiftAllItems';
import { LOL_ITEMS_AR, WR_ITEMS_AR } from '../data/itemDescriptionsAr';
import { getItemProTip } from '../data/itemProTips';
import { getSimpleItemGuide } from '../data/simpleItemsGuide';
import { getRealBuyersForItem } from '../data/itemRealBuyers';
import { loadEnItemDesc, type EnItemDesc } from '../utils/verifiedBuildsLoader';
import { ColoredGuideText, SimpleGuideCard } from './ColoredGuideText';
import { colorizeSkillText } from '../utils/abilityExplainer';
import type { DDragonItemInfo } from '../services/riotApi';
import type { Lang } from '../types';
import { SortDropdown } from './SortDropdown';
import { DragScrollRow } from './DragScrollRow';
import { ItemTooltip } from './ItemTooltip';
import { matchesSearch } from '../utils/searchMatch';
import { lolItemUrlSegment, resolveLolItemId } from '../data/lolItemSlugs';

// --- Item description rendering -------------------------------------------
// Values are coloured the way the game's own tooltips colour them: one colour
// per stat or damage type, so a stat block reads at a glance.
// Canonical LoL PC game-mode item classification (excludes duplicates: 77xxxx Brawl,
// 32xxxx Ornn masterworks, legacy Arena 66xxxx copies, and Arena 22xxxx/44xxxx clones)
type LolModeKind = 'aram' | 'arena' | 'aram-arena' | 'rift-aram' | 'special';

const ARAM_ONLY_LOL_IDS = new Set(['2051', '3112', '3177', '3184', '4003', '4004']);
const ARAM_AND_ARENA_LOL_IDS = new Set(['2141', '3039', '123430', '124011']);
const ARENA_ONLY_LOL_IDS = new Set([
  '2142', '2143', '2144', '4015', '4016', '4017',
  '223005', '223172', '223185', '224403', '443060',
]);
const RIFT_AND_ARAM_LOL_IDS = new Set(['1086', '1120']);
const SPECIAL_MODE_LOL_IDS = new Set(['3330', '3599', '663064']);

const SKIPPED_LOL_DUPLICATE_IDS = new Set([
  '2049', '2050', '2161', '2162', '2163', '3131', '3430', '3600',
  '4011', '6032', '126697', '223039', '443083', '447111',
  '663039', '663060', '663172', '664011',
]);

const getLolModeMeta = (id: string): { kind: LolModeKind; ar: string; en: string; color: string } | null => {
  if (ARAM_ONLY_LOL_IDS.has(id)) {
    return { kind: 'aram', ar: 'ARAM فقط', en: 'ARAM Only', color: '#38bdf8' };
  }
  if (ARAM_AND_ARENA_LOL_IDS.has(id)) {
    return { kind: 'aram-arena', ar: 'ARAM و Arena', en: 'ARAM & Arena', color: '#a855f7' };
  }
  if (ARENA_ONLY_LOL_IDS.has(id)) {
    return { kind: 'arena', ar: 'Arena فقط', en: 'Arena Only', color: '#f59e0b' };
  }
  if (RIFT_AND_ARAM_LOL_IDS.has(id)) {
    return { kind: 'rift-aram', ar: 'وادي الاستدعاء وARAM', en: "Summoner's Rift & ARAM", color: '#22c55e' };
  }
  if (SPECIAL_MODE_LOL_IDS.has(id)) {
    return { kind: 'special', ar: 'نمط خاص / بطل محدد', en: 'Special / Champion', color: '#ec4899' };
  }
  return null;
};

const isModeOnlyLolItem = (id: string) => {
  const m = getLolModeMeta(id);
  return Boolean(m && m.kind !== 'rift-aram');
};

const isSkippedLolItem = (id: string, name: string, allItemsMap: Record<string, DDragonItemInfo>): boolean => {
  if (SKIPPED_LOL_DUPLICATE_IDS.has(id)) return true;
  if (/^77\d{4}$/.test(id)) return true;
  if (/^22\d{4}$/.test(id) && !ARENA_ONLY_LOL_IDS.has(id)) return true;
  if (/^66\d{4}$/.test(id) && !SPECIAL_MODE_LOL_IDS.has(id)) return true;
  if (/^44\d{4}$/.test(id) && !ARENA_ONLY_LOL_IDS.has(id)) return true;
  if (/^32\d{4}$/.test(id)) {
    const base = allItemsMap[id.slice(2)];
    if (base && base.name === name) return true;
    return id === '323070';
  }
  return false;
};

const STAT_COLORS: Array<[RegExp, string]> = [
  [/قوة قدرة|القوى السحرية|قوة المهارات|ability power|\bap\b/i, 'var(--stat-ap)'],
  [/اختراق السحر|magic pen/i, 'var(--stat-mpen)'],
  [/مقاومة السحر|مقاومة سحر|magic resist/i, 'var(--stat-mr)'],
  [/قوة الهجوم|ضرر الهجوم|ضرر هجوم|attack damage|\bad\b/i, 'var(--stat-ad)'],
  [/اختراق الدرع الثابت|اختراق الدروع|اختراق دروع|فتك|armor pen|lethality/i, 'var(--stat-arpen)'],
  [/سرعة الهجوم|attack speed/i, 'var(--stat-as)'],
  [/فرصة الضربة الحرجة|الضربة الحرجة|ضربة حرجة|crit/i, 'var(--stat-crit)'],
  [/الصحة|صحة|health|\bhp\b/i, 'var(--stat-hp)'],
  [/استعادة المانا|استعادة مانا|استعادة الطاقة السحرية|mana regen/i, 'var(--stat-manaregen)'],
  [/المانا|مانا|طاقة سحرية|mana/i, 'var(--stat-mana)'],
  [/الدروع|دروع|armor/i, 'var(--stat-armor)'],
  [/تسريع المهارات|تسارع|ability haste/i, 'var(--stat-haste)'],
  [/سرعة الحركة|move(?:ment)? speed/i, 'var(--stat-ms)'],
  [/سرقة حياة شاملة|سرقة الحياة|الامتصاص الشامل|life ?steal|omnivamp/i, 'var(--stat-lifesteal)'],
  [/مقاومة التثبيت|الصمود|الصلابة|مقاومة الإبطاء|tenacity|slow resist/i, 'var(--guide-tenacity, #c4b5fd)'],
  [/حاجز مؤقت|درع حماية|شيلد|حاجز|shield/i, 'var(--stat-shield)'],
  [/علاج|تجديد|يعالج|شفاء|قوة العلاج والحواجز|heal|regen/i, 'var(--stat-heal)'],
  [/ذهب|gold/i, 'var(--stat-gold)'],
];

function statColor(label: string): string {
  for (const [re, color] of STAT_COLORS) {
    if (re.test(label)) return color;
  }
  return 'var(--text-primary)';
}

function normalizeStatLabel(raw: string, lang: Lang): string {
  const s = raw.trim();
  if (lang === 'en') return s;
  const low = s.toLowerCase();
  if (/ability power|قوة المهارات|قوى سحرية|قوة قدرة|قوة قدرات|\bap\b/.test(low)) return 'قوة قدرة';
  if (/magic pen|اختراق السحر|اختراق سحر/.test(low)) return 'اختراق السحر';
  if (/magic resist|مقاومة السحر|مقاومة سحر/.test(low)) return 'مقاومة السحر';
  if (/lethality|flat\s*armor\s*pen|فتك|اختراق الدرع الثابت/.test(low)) return 'اختراق الدرع الثابت';
  if (/armor pen|اختراق الدروع|اختراق دروع/.test(low)) return 'اختراق الدروع';
  if (/base\s*ad|هجوم\s*أساسي/.test(low)) return 'قوة الهجوم الأساسية';
  if (/attack damage|ضرر الهجوم|ضرر هجوم|قوة الهجوم|\bad\b/.test(low)) return 'قوة الهجوم';
  if (/attack speed|سرعة الهجوم/.test(low)) return 'سرعة الهجوم';
  if (/crit(?:ical)?\s*(?:strike\s*)?damage|ضرر الضربة الحرجة|ضرر ضربة حرجة/.test(low)) return 'ضرر الضربة الحرجة';
  if (/crit|نسبة الضربة الحرجة|فرصة الضربة الحرجة|الضربة الحرجة|ضربة حرجة/.test(low)) return 'فرصة الضربة الحرجة';
  if (/health regen|استعادة الصحة/.test(low)) return 'استعادة الصحة';
  if (/max\s*health|أقصى\s*صحة/.test(low)) return 'الصحة القصوى';
  if (/health|\bhp\b|الصحة|صحة/.test(low)) return 'الصحة';
  if (/base\s*mana\s*regen/.test(low)) return 'استعادة المانا الأساسية';
  if (/mana regen|استعادة المانا|استعادة مانا|استعادة الطاقة السحرية/.test(low)) return 'استعادة المانا';
  if (/mana|المانا|مانا|طاقة سحرية/.test(low)) return 'المانا';
  if (/armor|الدروع|دروع|الدرع الجسدي/.test(low)) return 'الدروع';
  if (/ability haste|تسريع المهارات|تسارع/.test(low)) return 'تسريع القدرات';
  if (/move|سرعة الحركة/.test(low)) return 'سرعة الحركة';
  if (/physical\s*vamp|سرقة\s*حياة\s*جسدية|مصاص\s*دم\s*جسدي/.test(low)) return 'سرقة الحياة الجسدية';
  if (/omnivamp|الامتصاص الشامل|سرقة\s*حياة\s*شاملة|مصاص\s*دم\s*شامل|مصاصية/.test(low)) return 'سرقة حياة شاملة';
  if (/life ?steal|سرقة الحياة|سرقة\s*حياة/.test(low)) return 'سرقة الحياة';
  if (/heal and shield|قوة العلاج والدرع|قوة العلاج والحواجز/.test(low)) return 'قوة العلاج والحواجز';
  if (/tenacity|الصلابة|صلابة|مقاومة التثبيت/.test(low)) return 'مقاومة التثبيت';
  if (/adaptive/.test(low)) return 'قوة متكيفة';
  if (/base\s*health\s*regen/.test(low)) return 'استعادة الصحة الأساسية';
  if (/slow\s*resist/.test(low)) return 'مقاومة الإبطاء';
  return s;
}

function splitStatChip(chip: string, lang: Lang = 'ar'): { value: string; label: string } {
  const m = chip.match(/^([+\-]?[\d.,]+%?)\s+(.*)$/);
  if (!m) return { value: '', label: normalizeStatLabel(chip, lang) };
  return { value: m[1], label: normalizeStatLabel(m[2], lang) };
}

// A description is one entry per passive ("النحت: ... الحماس: ..."), so split it
// into a named block per passive instead of one wall of text.
export function splitPassiveSections(text: string): Array<{ name: string; text: string }> {
  const t = (text || '').trim();
  if (!t) return [];
  const re = /(?:^|[.؟!]\s+)([^.،:؛\n]{2,45}):\s+/g;
  const marks: Array<{ start: number; bodyStart: number; name: string }> = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(t)) !== null) {
    marks.push({ start: m.index, bodyStart: m.index + m[0].length, name: m[1].trim() });
    if (re.lastIndex === m.index) re.lastIndex += 1;
  }
  if (marks.length === 0) return [{ name: '', text: t }];
  const out: Array<{ name: string; text: string }> = [];
  if (marks[0].start > 0) {
    const lead = t.slice(0, marks[0].start).trim().replace(/[.،]$/, '');
    if (lead) out.push({ name: '', text: lead });
  }
  marks.forEach((mark, i) => {
    const end = i + 1 < marks.length ? marks[i + 1].start : t.length;
    out.push({ name: mark.name, text: t.slice(mark.bodyStart, end).trim().replace(/[.،]$/, '') });
  });
  return out;
}

// Colour the numbers in a passive by what they describe, like the game does.
function RichText({ text }: { text: string }) {
  // Same colouring engine as champion skills: one colour per stat type,
  // nearest keyword in the number's own clause (health/regen green, true
  // white, crit pale yellow underlined, shield amber, MR pink…).
  return (
    <>
      {colorizeSkillText(text).map((seg, i) =>
        seg.cls ? (
          <bdi key={i} dir="auto" className={seg.cls} style={{ unicodeBidi: 'isolate' }}>
            {seg.text}
          </bdi>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </>
  );
}

interface ItemsEncyclopediaTabProps {
  game: 'wild-rift' | 'lol-pc';
  lang: Lang;
  liveVersion: string;
  allItems: Record<string, DDragonItemInfo>;
  searchQuery: string;
  accent: string;
  resetNonce?: number;
  initialItemKey?: string;
  onNavigateItem?: (itemIdOrName: string | null) => void;
}

interface UnifiedItem {
  id: string;
  name: string;
  nameAr?: string;
  gold: number;
  tags: string[];
  stats: string[];
  passive: string;
  iconUrl?: string;
  bestFor?: string;
  from: string[];
  into: string[];
}

function parseDDragonStats(html: string): { stats: string[]; body: string } {
  const statsMatch = html.match(/<stats>([\s\S]*?)<\/stats>/i);
  const statsRaw = statsMatch ? statsMatch[1] : '';
  const stats = statsRaw
    .split(/<br\s*\/?>/i)
    .map((s) => s.replace(/<[^>]+>/g, '').trim())
    .filter(Boolean);

  const withoutStats = html.replace(/<stats>[\s\S]*?<\/stats>/gi, '');
  const body = withoutStats
    .replace(/<br\s*\/?>/gi, ' • ')
    .replace(/<[^>]+>/g, '')
    .replace(/(\s*•\s*)+/g, ' • ')
    .replace(/^\s*•\s*|\s*•\s*$/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return { stats, body };
}

function getBestForMeta(tags: string[], name: string, stats: string[] = []): {
  rolesAr: string;
  rolesEn: string;
  champs: string[];
} {
  const n = name.toLowerCase();
  const joined = `${tags.join(' ')} ${stats.join(' ')} ${n}`.toLowerCase();

  if (
    tags.includes('Boots') ||
    n.includes('greaves') ||
    n.includes('boots') ||
    n.includes('steelcaps') ||
    n.includes('treads') ||
    n.includes('stasis') ||
    n.includes('quicksilver') ||
    n.includes('protobelt') ||
    n.includes('gargoyle') ||
    n.includes('magnetron') ||
    n.includes('repulsor') ||
    n.includes('teleport')
  ) {
    return {
      rolesAr: 'كل الأدوار حسب الخصم والمباراة',
      rolesEn: 'All roles depending on enemy matchup',
      champs: ['All Champions'],
    };
  }
  if (
    joined.includes('heal and shield') ||
    joined.includes('mana regeneration') ||
    n.includes('ardent') ||
    n.includes('flowing water') ||
    n.includes('harmonic echo') ||
    n.includes('imperial mandate') ||
    n.includes('moonstone') ||
    n.includes('shurelya') ||
    n.includes('mikael') ||
    n.includes('redemption') ||
    n.includes('relic shield') ||
    n.includes('spectral sickle') ||
    n.includes('locket')
  ) {
    return {
      rolesAr: 'المساندون الذين يعززون الفريق بالعلاج والحواجز',
      rolesEn: 'Enchanter & Utility Supports',
      champs: [],
    };
  }
  if (
    tags.includes('SpellDamage') ||
    joined.includes('ability power') ||
    joined.includes('magic penetration') ||
    n.includes('rabadon') ||
    n.includes('luden') ||
    n.includes('zhonya') ||
    n.includes('infinity orb') ||
    n.includes('liandry') ||
    n.includes('riftmaker') ||
    n.includes('shadowflame') ||
    n.includes('void staff') ||
    n.includes('archangel') ||
    n.includes('seraph') ||
    n.includes('rod of ages') ||
    n.includes('amplifying tome') ||
    n.includes('blasting wand') ||
    n.includes('needlessly large') ||
    n.includes('horizon focus') ||
    n.includes('cosmic drive') ||
    n.includes('morellonomicon') ||
    n.includes('crystal scepter') ||
    n.includes('banshee') ||
    n.includes('lich bane')
  ) {
    return {
      rolesAr: 'السحرة وأبطال الاغتيال السحري',
      rolesEn: 'Mages & AP Assassins',
      champs: [],
    };
  }
  if (
    tags.includes('CriticalStrike') ||
    joined.includes('critical strike') ||
    n.includes('infinity edge') ||
    n.includes('runaan') ||
    n.includes('stormrazor') ||
    n.includes('yun tal') ||
    n.includes('collector') ||
    n.includes('navori') ||
    n.includes('phantom dancer') ||
    n.includes('rapid firecannon') ||
    n.includes('magnetic blaster') ||
    n.includes('shieldbow') ||
    n.includes("brawler's gloves")
  ) {
    return {
      rolesAr: 'حاملو الضرر الأساسي وأبطال الضربات الحرجة',
      rolesEn: 'Marksmen (ADC) & Crit Melee Carries',
      champs: [],
    };
  }
  if (
    tags.includes('AttackSpeed') ||
    joined.includes('attack speed') ||
    n.includes('ruined king') ||
    n.includes('kraken') ||
    n.includes('guinsoo') ||
    n.includes("wit's end") ||
    n.includes('recurve bow') ||
    n.includes('dagger')
  ) {
    return {
      rolesAr: 'أبطال سرعة الهجوم والضربات المتلاحقة',
      rolesEn: 'Attack Speed & On-Hit Carries / Fighters',
      champs: [],
    };
  }
  if (
    n.includes('sterak') ||
    n.includes('phage') ||
    n.includes('black cleaver') ||
    n.includes('trinity') ||
    n.includes("death's dance") ||
    n.includes('sunderer') ||
    n.includes('shojin') ||
    n.includes('sundered sky') ||
    n.includes('hullbreaker') ||
    n.includes('stridebreaker') ||
    n.includes('goredrinker') ||
    n.includes('titanic hydra') ||
    n.includes('bloodmail')
  ) {
    return {
      rolesAr: 'المقاتلون ذوو الضرر الجسدي الذين يدخلون وسط القتال',
      rolesEn: 'AD Fighters, Bruisers & Frontline Duelists',
      champs: [],
    };
  }
  if (
    tags.includes('Armor') ||
    tags.includes('SpellBlock') ||
    tags.includes('Health') ||
    joined.includes('armor') && !joined.includes('armor penetration') ||
    joined.includes('magic resistance') ||
    joined.includes('health') && !joined.includes('attack damage') ||
    n.includes('heartsteel') ||
    n.includes('sunfire') ||
    n.includes('thornmail') ||
    n.includes('warmog') ||
    n.includes('randuin') ||
    n.includes('frozen heart') ||
    n.includes('spirit visage') ||
    n.includes('force of nature') ||
    n.includes('amaranth') ||
    n.includes('ruby crystal') ||
    n.includes('cloth armor') ||
    n.includes('null-magic')
  ) {
    return {
      rolesAr: 'الأبطال المدرّعون والصف الأمامي والمساندون المدافعون',
      rolesEn: 'Tanks, Frontline Fighters & Tank Supports',
      champs: [],
    };
  }
  if (
    joined.includes('armor penetration') ||
    joined.includes('lethality') ||
    n.includes('youmuu') ||
    n.includes('duskblade') ||
    n.includes('eclipse') ||
    n.includes('edge of night') ||
    n.includes('serpent') ||
    n.includes('serylda') ||
    n.includes('serrated dirk') ||
    n.includes('last whisper')
  ) {
    return {
      rolesAr: 'أبطال الاغتيال بالضرر الجسدي واختراق الدروع',
      rolesEn: 'AD Assassins & Lethality Carries',
      champs: [],
    };
  }
  if (
    joined.includes('attack damage') ||
    tags.includes('Damage') ||
    n.includes('long sword') ||
    n.includes('pickaxe') ||
    n.includes('b.f. sword')
  ) {
    return {
      rolesAr: 'المقاتلون وأبطال الغابة ذوو الضرر الجسدي',
      rolesEn: 'AD Fighters, Bruisers & Junglers',
      champs: [],
    };
  }
  return {
    rolesAr: 'متعددة الاستخدام حسب الموقف وتجهيز البطل',
    rolesEn: 'Situational / Utility across multiple roles',
    champs: [],
  };
}

function getItemCardStyle(it: UnifiedItem, lang: Lang) {
  const joined = `${it.tags.join(' ')} ${it.stats.join(' ')} ${it.name}`.toLowerCase();
  const isBoot =
    it.tags.includes('Boots') ||
    /\b(boots|greaves|steelcaps|treads|lucidity|shoes|crushers|advance|swiftmarch|zephyr|synchronized soles|symbiotic soles)\b/i.test(it.name);
  const isSupport =
    !isBoot &&
    (it.tags.includes('GoldPer') ||
      /قوة العلاج والدرع|heal and shield power|ardent|flowing water|mikael|redemption|imperial mandate|moonstone|shurelya|dawncore|echoes of helia|harmonic echo|dream maker|bloodsong|celestial opposition|solstice sleigh|zaz'zak|black mist scythe|bulwark of the mountain|relic shield|spectral sickle|ancient coin|knight's vow|locket of the iron|diadem of songs|yordle trap|world atlas|runic compass|bounty of worlds/i.test(joined));
  const isMagic =
    !isBoot &&
    !isSupport &&
    (it.tags.includes('SpellDamage') || /القوى السحرية|قوة المهارات|ability power|\bap\b|magic pen|اختراق السحر/.test(joined));
  const isPhysical =
    !isBoot &&
    !isSupport &&
    !isMagic &&
    (it.tags.some((t) => ['Damage', 'CriticalStrike', 'AttackSpeed', 'ArmorPenetration', 'LifeSteal'].includes(t)) ||
      /ضرر الهجوم|ضرر هجوم|attack damage|سرعة الهجوم|attack speed|ضربة حرجة|crit|اختراق الدروع|armor pen|lethality|سرقة الحياة|life steal/.test(joined));

  const cat: 'ad' | 'ap' | 'tank' | 'support' | 'boots' = isBoot
    ? 'boots'
    : isSupport
    ? 'support'
    : isMagic
    ? 'ap'
    : isPhysical
    ? 'ad'
    : 'tank';

  const tagMap = {
    ad: { labelAr: 'هجوم جسدي', labelEn: 'Physical • AD', color: 'var(--stat-ad)' },
    ap: { labelAr: 'قوة السحر', labelEn: 'Magic • AP', color: 'var(--stat-ap)' },
    tank: { labelAr: 'دفاع', labelEn: 'Defense • Tank', color: 'var(--stat-hp)' },
    support: { labelAr: 'دعم', labelEn: 'Support • Utility', color: 'var(--stat-mr)' },
    boots: { labelAr: 'أحذية', labelEn: 'Boots • Speed', color: 'var(--stat-tenacity)' },
  };
  const badge = tagMap[cat];
  const coloredStats = it.stats.slice(0, 3).map((st) => {
    const { value, label } = splitStatChip(st, lang);
    const color = statColor(label);
    return {
      text: value ? `${value} ${label}` : label,
      color,
    };
  });
  const statSummary = it.stats
    .slice(0, 3)
    .map((st) => splitStatChip(st, lang).label)
    .filter((v, i, a) => Boolean(v) && a.indexOf(v) === i)
    .join(' + ');
  // First sentence of the passive, never split inside a decimal ("2.5") and never
  // cut on an Arabic comma ("،") which only separates clauses mid-sentence. Long
  // sentences are capped at a word boundary with an ellipsis so the card stays tidy.
  const rawPassive = (it.passive || '')
    .replace(/\s+/g, ' ')
    .replace(/(\d)\.(\d)/g, '$1\u0001$2')
    .split(/[.•\n]/)[0]
    .replace(/\u0001/g, '.')
    .trim();
  let passiveFirst = rawPassive;
  if (passiveFirst.length > 78) {
    const cut = passiveFirst.slice(0, 78);
    const lastSpace = cut.lastIndexOf(' ');
    passiveFirst = `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim()}…`;
  }
  const shortSummary =
    statSummary && passiveFirst
      ? `${statSummary} — ${passiveFirst}`
      : statSummary || passiveFirst;

  const tip = getItemProTip(it.name, lang, it.bestFor, it.from.length, it.into.length, it.id);

  return { badge, coloredStats, shortSummary, tip };
}

export const ItemsEncyclopediaTab: React.FC<ItemsEncyclopediaTabProps> = ({
  game,
  lang,
  liveVersion,
  allItems,
  searchQuery,
  accent,
  resetNonce = 0,
  initialItemKey,
  onNavigateItem,
}) => {
  // `accent` is tuned for filled buttons/borders; text needs the lighter
  // theme-aware game token so it stays readable on dark and light surfaces.
  const accentText = game === 'lol-pc' ? 'var(--game-lol)' : 'var(--game-wr)';
  const [itemCatFilter, setItemCatFilter] = useState<string>('all');
  const [localItemSearch, setLocalItemSearch] = useState<string>('');
  const [itemSort, setItemSort] = useState<'gold-desc' | 'gold-asc' | 'az' | 'za'>('gold-desc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedItem, setSelectedItem] = useState<UnifiedItem | null>(null);
  const [enItemDesc, setEnItemDesc] = useState<EnItemDesc | null>(null);
  const [inspectedComponent, setInspectedComponent] = useState<UnifiedItem | null>(null);
  const [fullTree, setFullTree] = useState<boolean>(false);
  const scrollBeforeItemRef = React.useRef<number>(0);
  const prevInitialItemKeyRef = React.useRef<string | undefined>(initialItemKey);

  React.useEffect(() => {
    if (resetNonce > 0 && !initialItemKey) {
      setSelectedItem(null);
    }
  }, [resetNonce, initialItemKey]);

  React.useEffect(() => {
    if (lang !== 'en' || !selectedItem) {
      setEnItemDesc(null);
      return;
    }
    let alive = true;
    const keyOrSlug = game === 'lol-pc' ? lolItemUrlSegment(selectedItem.id) : selectedItem.id;
    loadEnItemDesc(game, keyOrSlug, selectedItem.name).then((res) => {
      if (alive) setEnItemDesc(res);
    });
    return () => {
      alive = false;
    };
  }, [lang, game, selectedItem?.id, selectedItem?.name]);

  React.useLayoutEffect(() => {
    const prev = prevInitialItemKeyRef.current;
    prevInitialItemKeyRef.current = initialItemKey;
    if (prev && !initialItemKey && scrollBeforeItemRef.current > 0) {
      const targetY = scrollBeforeItemRef.current;
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      });
    }
  }, [initialItemKey]);

  const navigateToItem = (item: UnifiedItem) => {
    if (!initialItemKey) {
      scrollBeforeItemRef.current = window.scrollY;
    }
    const urlSeg = game === 'lol-pc' ? lolItemUrlSegment(item.id) : item.id;
    if (onNavigateItem) {
      onNavigateItem(urlSeg);
    } else {
      navigateRoute(`/items/${game}/${encodeURIComponent(urlSeg)}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openItem = (item: UnifiedItem, _pushHistory = false) => {
    navigateToItem(item);
  };

  const goBackPage = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else if (onNavigateItem) {
      onNavigateItem(null);
    } else {
      navigateRoute(`/items/${game}`);
    }
  };

  const goAllItems = () => {
    if (onNavigateItem) {
      onNavigateItem(null);
    } else {
      navigateRoute(`/items/${game}`);
    }
  };

  const q = (localItemSearch || searchQuery).trim().toLowerCase();

  // Full lookup map of ALL items (unfiltered) so crafting tree nodes always resolve
  const allItemsLookup = useMemo(() => {
    const map = new Map<string, UnifiedItem>();
    if (game === 'wild-rift') {
      const dbByName = new Map<string, WildRiftItemMeta>();
      Object.values(WILD_RIFT_ITEMS_DB).forEach((m) => {
        dbByName.set(m.name.trim().toLowerCase(), m);
      });
      WILD_RIFT_ALL_ITEMS.forEach((it) => {
        const matched = dbByName.get(it.name.trim().toLowerCase());
        const ar = WR_ITEMS_AR[it.id];
        map.set(it.id, {
          id: it.id,
          name: it.name,
          nameAr: WR_ITEM_AR_NAMES[it.id] || matched?.nameAr,
          gold: it.gold,
          tags: it.stats,
          stats: lang !== 'en' && ar ? ar.statsAr : it.stats,
          passive: lang !== 'en' && ar ? ar.descAr : it.passive,
          iconUrl: it.iconUrl,
          bestFor: it.bestFor,
          from: it.from || [],
          into: it.into || [],
        });
      });
      // Ensure every item in WILD_RIFT_ITEMS_DB (e.g. Crown of the Shattered Queen, Spirit Visage) is also resolvable
      const existingNames = new Set(Array.from(map.values()).map((v) => v.name.trim().toLowerCase()));
      Object.values(WILD_RIFT_ITEMS_DB).forEach((m) => {
        if (!existingNames.has(m.name.trim().toLowerCase()) && !map.has(m.id)) {
          const arDb = WR_ITEMS_AR[m.id];
          map.set(m.id, {
            id: m.id,
            name: m.name,
            nameAr: m.nameAr,
            gold: m.gold,
            tags: m.statsEn,
            stats: lang !== 'en' ? (arDb ? arDb.statsAr : m.statsAr) : m.statsEn,
            passive: lang !== 'en' ? (arDb ? arDb.descAr : m.passiveAr) : m.passiveEn,
            iconUrl: getItemIcon(m.id, liveVersion) || undefined,
            from: [],
            into: [],
          });
        }
      });
    } else {
      // Riot's data ships extra duplicates that share a name with the real item
      // (Ornn masterworks such as 323504 next to 3504). Only the base id is a
      // normal purchase, so it is the only one that belongs in the tree.
      const isVariantDuplicate = (id: string, name: string) => {
        if (!/^(32|66)/.test(id) || id.length < 5) return false;
        const base = allItems[id.slice(2)];
        return Boolean(base) && base.name === name;
      };
      const displayIds = new Set<string>();
      const seenName = new Set<string>();
      Object.entries(allItems).forEach(([id, it]) => {
        const modeMeta = getLolModeMeta(id);
        if (!it.gold?.purchasable && !it.tags?.includes('Trinket') && !modeMeta) return;
        if (it.maps && it.maps['11'] === false && !modeMeta) return;
        if (isSkippedLolItem(id, it.name, allItems) || isVariantDuplicate(id, it.name)) return;
        const key = (it.nameEn || it.name).trim().toLowerCase();
        if (seenName.has(key)) return;
        seenName.add(key);
        displayIds.add(id);
      });
      Object.entries(allItems).forEach(([id, it]) => {
        const parsed = parseDDragonStats(it.description || '');
        const ar = lang !== 'en' ? LOL_ITEMS_AR[id] : undefined;
        const canonicalName = it.nameEn || it.name;
        const guideFallback = lang !== 'en' ? getSimpleItemGuide('lol-pc', canonicalName, id)?.nameAr : undefined;
        const localizedName =
          lang !== 'en'
            ? (guideFallback || (it.name && it.name !== canonicalName ? it.name : it.name))
            : undefined;
        map.set(id, {
          id,
          // Keep the English name as the canonical key (for pro tips, icons and
          // search) and the Riot Arabic name as the localized subtitle.
          name: lang !== 'en' ? canonicalName : it.name,
          nameAr: localizedName,
          gold: it.gold?.total || 0,
          tags: it.tags || [],
          stats: ar ? ar.statsAr : parsed.stats,
          passive: ar ? ar.descAr : parsed.body || it.plaintext || '',
          iconUrl: getItemIcon(id, liveVersion) || undefined,
          from: it.from || [],
          into: [],
        });
      });
      // The support quest chain is missing from Riot's component arrays, so the
      // starter line rendered as if those items had no components at all.
      const recipeFix: Record<string, string[]> = {
        '3866': ['3865'], // Runic Compass <- World Atlas
        '3867': ['3866'], // Bounty of Worlds <- Runic Compass
      };
      const upgrades = new Map<string, string[]>();
      map.forEach((item) => {
        const canonical = (fid: string) => {
          const target = map.get(fid);
          return target && isVariantDuplicate(fid, target.name) ? fid.slice(2) : fid;
        };
        const raw = recipeFix[item.id] ?? item.from;
        const seen = new Set<string>();
        item.from = (raw || [])
          .map(canonical)
          .filter((fid) => {
            if (!map.has(fid) || fid === item.id || seen.has(fid)) return false;
            seen.add(fid);
            return true;
          });
        if (!displayIds.has(item.id)) return;
        item.from.forEach((fid) => {
          const list = upgrades.get(fid) || [];
          list.push(item.id);
          upgrades.set(fid, list);
        });
      });
      // Derive "builds into" from real components so retired and off-mode items
      // never show up as upgrades.
      map.forEach((item) => {
        item.into = upgrades.get(item.id) || [];
      });
    }
    return map;
  }, [game, allItems, lang, liveVersion]);

  React.useEffect(() => {
    if (!initialItemKey) {
      setSelectedItem(null);
      return;
    }
    const rawKey = initialItemKey.trim();
    const resolvedId = game === 'lol-pc' ? resolveLolItemId(rawKey) : rawKey;
    const key = rawKey.toLowerCase();
    const baseKey = key.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
    const normalizedKey = baseKey.replace(/-/g, ' ');
    const candidates = [key, baseKey, normalizedKey, `${normalizedKey}s`, normalizedKey.replace(/s$/, '')];
    const byId = allItemsLookup.get(resolvedId) || allItemsLookup.get(rawKey) || allItemsLookup.get(key);
    if (byId) {
      setSelectedItem(byId);
      setInspectedComponent(null);
      return;
    }
    for (const item of allItemsLookup.values()) {
      const itemName = item.name.trim().toLowerCase();
      const itemNameAr = item.nameAr?.trim().toLowerCase();
      if (
        candidates.includes(itemName) ||
        (itemNameAr && candidates.includes(itemNameAr))
      ) {
        setSelectedItem(item);
        setInspectedComponent(null);
        return;
      }
    }
    setSelectedItem(null);
    setInspectedComponent(null);
  }, [initialItemKey, allItemsLookup]);

  const itemsList: UnifiedItem[] = useMemo(() => {
    if (game === 'wild-rift') {
      const dbByName = new Map<string, WildRiftItemMeta>();
      Object.values(WILD_RIFT_ITEMS_DB).forEach((m) => {
        dbByName.set(m.name.trim().toLowerCase(), m);
      });

      return WILD_RIFT_ALL_ITEMS
        .filter((it) => {
          const matched = dbByName.get(it.name.trim().toLowerCase());
          if (
            q &&
            !matchesSearch(it.name, q) &&
            !matchesSearch(matched?.nameAr || allItemsLookup.get(it.id)?.nameAr || '', q) &&
            !matchesSearch(it.shortDescription, q)
          ) {
            return false;
          }
          const statsJoined = it.stats.join(' ').toLowerCase();
          if (itemCatFilter === 'Completed') return it.category === 'completed';
          if (itemCatFilter === 'Boots') return it.category === 'boots';
          if (itemCatFilter === 'Basic') return it.category === 'basic';
          if (itemCatFilter === 'Damage') return statsJoined.includes('attack damage') || statsJoined.includes('armor penetration');
          if (itemCatFilter === 'SpellDamage') return statsJoined.includes('ability power') || statsJoined.includes('magic penetration');
          if (itemCatFilter === 'Armor') return statsJoined.includes('armor') || statsJoined.includes('magic resistance') || statsJoined.includes('health');
          if (itemCatFilter === 'AttackSpeed') return statsJoined.includes('attack speed') || statsJoined.includes('critical');
          return true;
        })
        .sort((a, b) => {
          if (itemSort === 'az') return a.name.localeCompare(b.name);
          if (itemSort === 'za') return b.name.localeCompare(a.name);
          if (itemSort === 'gold-asc') return a.gold - b.gold;
          const rank = (c: string) => (c === 'completed' ? 0 : c === 'boots' ? 1 : 2);
          if (rank(a.category) !== rank(b.category)) return rank(a.category) - rank(b.category);
          return b.gold - a.gold;
        })
        .map((it) => allItemsLookup.get(it.id)!);
    }

    const seenNames = new Set<string>();
    return Object.entries(allItems)
      .filter(([id, it]) => {
        const modeMeta = getLolModeMeta(id);
        if (!it.gold?.purchasable && !it.tags?.includes('Trinket') && !modeMeta) return false;
        if (it.maps && it.maps['11'] === false && !modeMeta) return false;
        if (isSkippedLolItem(id, it.name, allItems)) return false;
        if (itemCatFilter === 'Modes') {
          if (!modeMeta) return false;
        } else {
          if (itemCatFilter !== 'all' && isModeOnlyLolItem(id)) return false;
          if (itemCatFilter === 'Basic') {
            if (it.gold.total > 1300 || it.tags?.includes('Consumable') || it.tags?.includes('Trinket')) return false;
          } else if (itemCatFilter === 'Consumable') {
            if (!it.tags?.includes('Consumable') && !it.tags?.includes('Trinket') && !it.tags?.includes('Vision')) return false;
          } else if (itemCatFilter !== 'all' && !it.tags?.includes(itemCatFilter)) {
            return false;
          }
        }
        if (
          q &&
          !matchesSearch(it.name, q) &&
          !matchesSearch(it.nameEn || '', q) &&
          !matchesSearch(allItemsLookup.get(id)?.nameAr || '', q) &&
          !matchesSearch(it.plaintext || '', q)
        ) {
          return false;
        }
        const key = (it.nameEn || it.name).trim().toLowerCase();
        if (seenNames.has(key)) return false;
        seenNames.add(key);
        return true;
      })
      .sort((a, b) => {
        if (itemSort === 'az') return a[1].name.localeCompare(b[1].name);
        if (itemSort === 'za') return b[1].name.localeCompare(a[1].name);
        if (itemSort === 'gold-asc') return a[1].gold.total - b[1].gold.total;
        return b[1].gold.total - a[1].gold.total;
      })
      .map(([id]) => allItemsLookup.get(id)!);
  }, [game, allItems, itemCatFilter, q, itemSort, allItemsLookup]);

  const BackIcon = lang !== 'en' ? ArrowRight : ArrowLeft;

  if (initialItemKey) {
    if (!selectedItem) {
      return (
        <div className="riot-card p-8 sm:p-12 text-center space-y-4">
          <div className="text-lg font-black">
            {lang !== 'en' ? 'لم يتم العثور على هذه الأداة' : 'Item not found'}
          </div>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            {lang !== 'en'
              ? 'قد تكون الأداة تابعة للعبة أخرى أو تم تعديل اسمها في التحديث الجديد.'
              : 'This item may belong to the other game or was updated in the latest patch.'}
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={goBackPage}
              className="px-4 py-2 rounded-md text-xs font-extrabold cursor-pointer inline-flex items-center gap-1.5"
              style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-primary)' }}
            >
              <BackIcon className="w-4 h-4" />
              <span>{lang !== 'en' ? 'رجوع' : 'Back'}</span>
            </button>
            <button
              onClick={goAllItems}
              className="px-5 py-2 rounded-md text-xs font-extrabold cursor-pointer"
              style={{ backgroundColor: accent, color: game === 'lol-pc' ? '#ffffff' : '#030406' }}
            >
              {lang !== 'en' ? 'عرض كل الأدوات' : 'View All Items'}
            </button>
          </div>
        </div>
      );
    }

    const rec = getBestForMeta(selectedItem.tags, selectedItem.name, selectedItem.stats);
    const realBuyers = getRealBuyersForItem(game, selectedItem.id, selectedItem.into, 16);
    const slotCategoryLabel = (() => {
      if (game === 'lol-pc' && isModeOnlyLolItem(selectedItem.id)) return lang !== 'en' ? 'أدوات الأنماط الخاصة' : 'Special Modes';
      const rawTags = game === 'lol-pc' ? allItems[selectedItem.id]?.tags || [] : [];
      const joined = `${selectedItem.tags.join(' ')} ${selectedItem.stats.join(' ')}`.toLowerCase();
      if (game === 'lol-pc') {
        if (['1101', '1102', '1103'].includes(selectedItem.id) || (rawTags.includes('Jungle') && !rawTags.includes('Consumable') && !rawTags.includes('Trinket'))) return lang !== 'en' ? 'أدوات الغابة' : 'Jungle';
        if (['2055', '3340'].includes(selectedItem.id)) return lang !== 'en' ? 'علامات الرؤية' : 'Wards';
        if (['3363', '3364'].includes(selectedItem.id) || rawTags.includes('Trinket')) return lang !== 'en' ? 'عدسات الكشف' : 'Trinkets';
        if (rawTags.includes('Consumable')) return lang !== 'en' ? 'المستهلكات والجرعات' : 'Consumables';
      }
      if (rawTags.includes('Boots') || /\b(boots|greaves|steelcaps|treads|lucidity|shoes|crushers|advance)\b/i.test(selectedItem.name)) return lang !== 'en' ? 'الأحذية' : 'Boots';
      if (rawTags.includes('GoldPer') || /قوة العلاج|heal and shield|ardent|flowing water|mikael|redemption|moonstone|shurelya|locket|mandate|dawncore/i.test(joined)) return lang !== 'en' ? 'أدوات الدعم' : 'Support';
      if (rawTags.includes('SpellDamage') || /قوة قدرة|القوى السحرية|ability power|magic pen/i.test(joined)) return lang !== 'en' ? 'السحر والقدرات' : 'Magic (AP)';
      if (rawTags.some((t) => ['Damage', 'CriticalStrike', 'AttackSpeed', 'ArmorPenetration', 'LifeSteal'].includes(t)) || /قوة الهجوم|ضرر الهجوم|attack damage|attack speed|critical|ضربة حرجة|lethality|اختراق الدرع/i.test(joined)) return lang !== 'en' ? 'الهجوم الجسدي' : 'Physical (AD)';
      if (rawTags.some((t) => ['Armor', 'SpellBlock', 'Health', 'HealthRegen', 'Tenacity'].includes(t)) || /دروع|armor|مقاومة السحر|magic resist|صحة|health/i.test(joined)) return lang !== 'en' ? 'الدفاع والصحة' : 'Defense';
      return lang !== 'en' ? 'أداة متنوعة' : 'Utility';
    })();
    const slotModeLabel = (() => {
      if (game === 'wild-rift') return lang !== 'en' ? 'Wild Rift' : 'Wild Rift';
      const mm = getLolModeMeta(selectedItem.id);
      if (mm) return lang !== 'en' ? mm.ar : mm.en;
      return lang !== 'en' ? 'وادي الاستدعاء' : "Summoner's Rift";
    })();
    const slotFromNames = selectedItem.from
      .filter((id) => id !== selectedItem.id)
      .map((id) => allItemsLookup.get(id))
      .filter((x): x is UnifiedItem => Boolean(x))
      .map((x) => (lang !== 'en' ? x.nameAr || x.name : x.name));
    const slotIntoNames = selectedItem.into
      .map((id) => allItemsLookup.get(id))
      .filter((x): x is UnifiedItem => Boolean(x))
      .map((x) => (lang !== 'en' ? x.nameAr || x.name : x.name));

    return (
      <div className="w-full space-y-6">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={goBackPage}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-bold cursor-pointer transition-colors hover:opacity-90"
            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
          >
            <BackIcon className="w-4 h-4" />
            <span>{lang !== 'en' ? 'رجوع' : 'Back'}</span>
          </button>

          <button
            onClick={goAllItems}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors hover:opacity-90"
            style={{ backgroundColor: 'var(--bg-muted)', color: accentText }}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>
              {lang !== 'en'
                ? game === 'wild-rift' ? 'كل أدوات Wild Rift' : 'كل أدوات LoL PC'
                : game === 'wild-rift' ? 'All Wild Rift Items' : 'All LoL PC Items'}
            </span>
          </button>
        </div>

        {/* Dedicated Item Hero Card */}
        <div
          className="riot-card p-5 sm:p-7 space-y-8"
          style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
        >
          {(() => {
            const simpleGuide = lang !== 'en' ? getSimpleItemGuide(game, selectedItem.name, selectedItem.id) : null;
            const modeMeta = game === 'lol-pc' ? getLolModeMeta(selectedItem.id) : null;
            const officialSections = selectedItem.passive
              ? splitPassiveSections(selectedItem.passive)
              : [
                  {
                    name: '',
                    text: selectedItem.stats.length > 0
                      ? lang !== 'en'
                        ? `أداة أساسية تمنح: ${selectedItem.stats.join(' • ')}`
                        : `Component item granting: ${selectedItem.stats.join(' • ')}`
                      : lang !== 'en'
                      ? 'أداة أساسية لرفع القوة القتالية.'
                      : 'Core combat item.',
                  },
                ];

            return (
              <div className="space-y-6">
                {/* 1. Official LoL In-Game Tooltip Frame */}
                <div
                  className="rounded-2xl border overflow-hidden"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'color-mix(in srgb, var(--brand-gold) 36%, var(--border-subtle))',
                    boxShadow: 'inset 0 1px 0 rgba(205, 174, 110, 0.14)',
                  }}
                >
                  <div
                    className="p-4 sm:p-5 flex items-start gap-4 border-b"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'color-mix(in srgb, var(--brand-gold) 5%, transparent)',
                    }}
                  >
                    {(selectedItem.iconUrl || getItemIcon(selectedItem.id, liveVersion)) && (
                      <div
                        className="shrink-0 rounded-2xl p-1 border"
                        style={{
                          borderColor: 'var(--brand-gold)',
                          backgroundColor: 'color-mix(in srgb, var(--brand-gold) 12%, transparent)',
                        }}
                      >
                        <img
                          loading="lazy"
                          decoding="async"
                          src={selectedItem.iconUrl || getItemIcon(selectedItem.id, liveVersion)!}
                          alt={selectedItem.name}
                          className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider"
                          style={{ backgroundColor: `${accent}1f`, color: accentText }}
                        >
                          {lang !== 'en'
                            ? game === 'wild-rift' ? 'أداة Wild Rift' : 'أداة LoL PC'
                            : game === 'wild-rift' ? 'Wild Rift Item' : 'LoL PC Item'}
                        </span>
                        {modeMeta && (
                          <span
                            className="inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold border"
                            style={{
                              backgroundColor: `${modeMeta.color}1a`,
                              borderColor: `${modeMeta.color}55`,
                              color: modeMeta.color,
                            }}
                          >
                            {lang !== 'en' ? modeMeta.ar : modeMeta.en}
                          </span>
                        )}
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold"
                          style={{
                            backgroundColor: 'color-mix(in srgb, var(--brand-gold) 14%, transparent)',
                            color: 'var(--brand-gold)',
                          }}
                        >
                          <Coins className="w-3 h-3" />
                          <span>{lang !== 'en' ? `${selectedItem.gold} قطعة ذهب` : `${selectedItem.gold}g`}</span>
                        </span>
                      </div>
                      <h1 className="text-xl sm:text-2xl font-black leading-snug">
                        {lang !== 'en' && (selectedItem.nameAr || simpleGuide?.nameAr)
                          ? selectedItem.nameAr || simpleGuide?.nameAr
                          : selectedItem.name}
                      </h1>
                      {lang !== 'en' && (selectedItem.nameAr || simpleGuide?.nameAr) && (
                        <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                          {selectedItem.name}
                        </div>
                      )}
                      <div
                        className="pt-1.5 text-[11.5px] sm:text-xs leading-relaxed flex flex-wrap gap-x-2 gap-y-1"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span className="font-extrabold" style={{ color: 'var(--brand-gold)' }}>
                          {lang !== 'en' ? 'الخانة:' : 'Slot:'}
                        </span>
                        <span>{slotModeLabel}</span>
                        <span aria-hidden style={{ color: 'var(--border-subtle)' }}>•</span>
                        <span>{slotCategoryLabel}</span>
                        <span aria-hidden style={{ color: 'var(--border-subtle)' }}>•</span>
                        <span>
                          {lang !== 'en' ? 'تتكوّن من: ' : 'From: '}
                          <span style={{ color: 'var(--text-primary)' }}>
                            {slotFromNames.length > 0
                              ? slotFromNames.join('، ')
                              : lang !== 'en' ? 'مكوّن أساسي / مستقلة' : 'Base item'}
                          </span>
                        </span>
                        <span aria-hidden style={{ color: 'var(--border-subtle)' }}>•</span>
                        <span>
                          {lang !== 'en' ? 'تتطور إلى: ' : 'Into: '}
                          <span style={{ color: 'var(--text-primary)' }}>
                            {slotIntoNames.length > 0
                              ? slotIntoNames.slice(0, 4).join('، ') + (slotIntoNames.length > 4 ? ` (+${slotIntoNames.length - 4})` : '')
                              : lang !== 'en' ? 'أداة نهائية' : 'Final tier'}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 space-y-5">
                    {selectedItem.stats.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                          {lang !== 'en' ? 'الإحصاءات الرسمية' : 'Stats'}
                        </div>
                        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1.5">
                          {selectedItem.stats.map((st, idx) => {
                            const { value, label } = splitStatChip(st, lang);
                            const c = statColor(label);
                            return (
                              <li key={idx} className="flex items-baseline gap-2 text-sm leading-snug">
                                {value && (
                                  <span dir="ltr" className="font-black tabular-nums shrink-0" style={{ color: c }}>
                                    {value}
                                  </span>
                                )}
                                <span className="font-semibold" style={{ color: c }}>
                                  {label}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    <div
                      className={selectedItem.stats.length > 0 ? 'pt-4 border-t space-y-3' : 'space-y-3'}
                      style={selectedItem.stats.length > 0 ? { borderColor: 'var(--border-subtle)' } : undefined}
                    >
                      <div className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                        {lang !== 'en' ? 'التأثير الرسمي للّعبة' : 'Official Item Effect'}
                      </div>
                      <div className="space-y-3.5 w-full">
                        {officialSections.map((section, idx) => (
                          <div
                            key={idx}
                            className={idx > 0 ? 'pt-3 border-t' : ''}
                            style={idx > 0 ? { borderColor: 'var(--border-subtle)' } : undefined}
                          >
                            {section.name && (
                              <div className="text-[13px] font-black mb-1" style={{ color: accentText }}>
                                {section.name}
                              </div>
                            )}
                            <p className="text-[13px] sm:text-sm leading-7" style={{ color: 'var(--text-primary)' }}>
                              <RichText text={section.text} />
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Simple Explanation — clean open text with thin accent rule */}
                <div
                  className="border-s-2 ps-4 space-y-1.5 w-full"
                  style={{ borderColor: accentText }}
                >
                  <div className="text-xs font-extrabold" style={{ color: accentText }}>
                    {lang !== 'en' ? 'الشرح المبسط' : 'Simple Explanation'}
                  </div>
                  {lang !== 'en' && simpleGuide?.oneLine ? (
                    <p className="text-[13.5px] sm:text-sm leading-8 font-medium" style={{ color: 'var(--text-primary)' }}>
                      <ColoredGuideText text={simpleGuide.oneLine} />
                    </p>
                  ) : (
                    <p className="text-[13.5px] sm:text-sm leading-8 font-medium" style={{ color: 'var(--text-primary)' }}>
                      {getItemProTip(selectedItem.name, lang, selectedItem.bestFor, selectedItem.from.length, selectedItem.into.length, selectedItem.id)}
                    </p>
                  )}
                  {lang !== 'en' && simpleGuide?.uncertain && (
                    <p
                      className="pt-1 text-xs font-semibold leading-relaxed"
                      style={{ color: 'var(--amber-text)' }}
                    >
                      {simpleGuide.uncertainNote || 'غير مؤكد: يوجد تفصيل غير محسوم لتعارض المصادر الحالية (معلّم دون تخمين).'}
                    </p>
                  )}
                </div>

                {/* 3. Always-open Detailed Guide — open editorial flow, no nested boxes */}
                {(simpleGuide || (lang === 'en' && enItemDesc && (enItemDesc.p || enItemDesc.w))) && (
                  <div className="pt-5 border-t space-y-4 w-full" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="text-xs sm:text-[13px] font-black" style={{ color: 'var(--brand-gold)' }}>
                      {lang !== 'en' ? 'الشرح المفصل ومتى تشتريها' : 'Detailed Guide'}
                    </h3>
                    <div className="space-y-5">
                      {simpleGuide && (
                        <SimpleGuideCard
                          entry={simpleGuide}
                          game={game}
                          accentColor={accentText}
                          hideOneLine
                          hideStats
                          hideUncertain
                        />
                      )}
                      {lang === 'en' && enItemDesc && (enItemDesc.p || enItemDesc.w) && (
                        <div className="space-y-3 text-[13.5px] leading-7">
                          {enItemDesc.s && (
                            <p style={{ color: 'var(--text-secondary)' }}>
                              <strong style={{ color: 'var(--text-primary)' }}>Stats: </strong>
                              {enItemDesc.s}
                            </p>
                          )}
                          {enItemDesc.p && (
                            <p style={{ color: 'var(--text-primary)' }}>
                              <strong style={{ color: accentText }}>Effect: </strong>
                              {enItemDesc.p}
                            </p>
                          )}
                          {enItemDesc.w && (
                            <p style={{ color: 'var(--text-secondary)' }}>
                              <strong style={{ color: 'var(--gold-text)' }}>When to build: </strong>
                              {enItemDesc.w}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Interactive In-Game Crafting Tree (Builds Into & Builds From) */}
          {(selectedItem.into.length > 0 || selectedItem.from.length > 0) && (() => {
            const directComponents = selectedItem.from
              .filter((id) => id !== selectedItem.id)
              .map((id) => allItemsLookup.get(id))
              .filter((x): x is UnifiedItem => Boolean(x));
            const sumComponentsGold = directComponents.reduce((acc, c) => acc + (c.gold || 0), 0);
            const combineCost =
              directComponents.length > 0 && selectedItem.gold > sumComponentsGold
                ? selectedItem.gold - sumComponentsGold
                : 0;
            const treeAccent = game === 'lol-pc' ? 'var(--brand-gold)' : 'var(--game-wr)';
            const lineColor = `color-mix(in srgb, ${treeAccent} 48%, var(--border-subtle))`;

            const renderTreeNode = (
              node: UnifiedItem,
              depth: number,
              keySuffix: string,
              posInSiblings: { idx: number; total: number }
            ): React.ReactNode => {
              const subChildren =
                depth < (fullTree ? 5 : 1)
                  ? node.from
                      .filter((id) => id !== node.id)
                      .map((id) => allItemsLookup.get(id))
                      .filter((x): x is UnifiedItem => Boolean(x))
                  : [];
              const isRoot = depth === 0;
              const isSelected = isRoot || inspectedComponent?.id === node.id;
              const { idx, total } = posInSiblings;
              const hasLeftLine = depth > 0 && idx > 0;
              const hasRightLine = depth > 0 && idx < total - 1;
              const iconCls = isRoot
                ? 'w-14 h-14 rounded-lg'
                : depth === 1
                  ? 'w-11 h-11 rounded-lg'
                  : 'w-9 h-9 rounded-md';

              return (
                <div
                  key={`${node.id}-${keySuffix}`}
                  className="relative flex flex-col items-center shrink-0"
                >
                  {/* Exact horizontal sibling rail (stops cleanly at child centers!) */}
                  {depth > 0 && (
                    <div className="relative w-full h-4 flex items-end justify-center">
                      {hasLeftLine && (
                        <span
                          aria-hidden
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: '50%',
                            height: '1.5px',
                            backgroundColor: lineColor,
                          }}
                        />
                      )}
                      {hasRightLine && (
                        <span
                          aria-hidden
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: '50%',
                            right: 0,
                            height: '1.5px',
                            backgroundColor: lineColor,
                          }}
                        />
                      )}
                      <span
                        aria-hidden
                        style={{
                          width: '1.5px',
                          height: '16px',
                          backgroundColor: lineColor,
                        }}
                      />
                    </div>
                  )}

                  {/* Node tile */}
                  <button
                    type="button"
                    onClick={() => (!isRoot ? setInspectedComponent((prev) => (prev?.id === node.id ? null : node)) : undefined)}
                    className={`group flex flex-col items-center gap-1.5 w-[108px] sm:w-[120px] py-1.5 px-2 rounded-xl transition-all ${
                      !isRoot ? 'cursor-pointer hover:bg-white/[0.04]' : 'cursor-default'
                    }`}
                  >
                    <div
                      className="relative p-[2px] rounded-md transition-transform group-hover:-translate-y-0.5"
                      style={{
                        border: `2px solid ${isSelected ? treeAccent : 'var(--border-subtle)'}`,
                        backgroundColor: 'var(--bg-muted)',
                        boxShadow: isRoot ? `0 0 0 4px color-mix(in srgb, ${treeAccent} 14%, transparent)` : undefined,
                      }}
                    >
                      {node.iconUrl ? (
                        <img
                          loading="lazy"
                          decoding="async"
                          src={node.iconUrl}
                          alt={node.name}
                          className={`${iconCls} object-cover block`}
                        />
                      ) : (
                        <div className={`${iconCls} flex items-center justify-center text-xs font-black`} style={{ color: 'var(--text-secondary)' }}>
                          ?
                        </div>
                      )}
                    </div>
                    <bdi
                      dir="auto"
                      className={`text-center leading-tight line-clamp-2 ${
                        isRoot ? 'text-[11.5px] font-black' : 'text-[10.5px] font-bold'
                      }`}
                      style={{ color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                    >
                      {lang !== 'en' ? node.nameAr || node.name : node.name}
                    </bdi>
                    <span
                      dir="auto"
                      className="inline-flex items-center gap-0.5 text-[10px] font-extrabold tabular-nums px-1.5 py-0.5 rounded"
                      style={{
                        color: 'var(--amber-text)',
                        backgroundColor: 'color-mix(in srgb, var(--brand-gold) 10%, transparent)',
                      }}
                    >
                      {lang !== 'en' ? `${node.gold} قطعة ذهب` : `${node.gold}g`}
                    </span>
                    {isRoot && (
                      <span
                        className="text-[9.5px] font-extrabold px-1.5 py-0.5 rounded"
                        style={{
                          color: treeAccent,
                          backgroundColor: `color-mix(in srgb, ${treeAccent} 14%, transparent)`,
                        }}
                      >
                        {lang !== 'en' ? 'الأداة الحالية' : 'Current item'}
                      </span>
                    )}
                  </button>

                  {/* Downward stem into children */}
                  {subChildren.length > 0 && (
                    <>
                      <span
                        aria-hidden
                        style={{
                          width: '1.5px',
                          height: '14px',
                          backgroundColor: lineColor,
                        }}
                      />
                      <div className="flex flex-nowrap items-start justify-center">
                        {subChildren.map((child, ci) =>
                          renderTreeNode(child, depth + 1, `${depth}-${ci}`, {
                            idx: ci,
                            total: subChildren.length,
                          })
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            };

            const renderRow = (node: UnifiedItem, depth: number, keySuffix: string): React.ReactNode => {
              const subChildren =
                depth < (fullTree ? 5 : 1)
                  ? node.from
                      .filter((id) => id !== node.id)
                      .map((id) => allItemsLookup.get(id))
                      .filter((x): x is UnifiedItem => Boolean(x))
                  : [];
              const isRoot = depth === 0;
              const isActive = isRoot || inspectedComponent?.id === node.id;
              return (
                <div
                  key={`${node.id}-${keySuffix}`}
                  style={{
                    marginInlineStart: depth === 0 ? 0 : 18,
                    borderInlineStart: depth === 0 ? undefined : `1.5px solid ${lineColor}`,
                    paddingInlineStart: depth === 0 ? 0 : 10,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => (!isRoot ? setInspectedComponent((prev) => (prev?.id === node.id ? null : node)) : undefined)}
                    className={`relative w-full flex items-center gap-2.5 rounded-lg px-2.5 border ${
                      depth === 0 ? 'py-2.5' : 'py-2'
                    } text-start transition-colors ${!isRoot ? 'cursor-pointer' : 'cursor-default'}`}
                    style={{
                      borderColor: isActive ? treeAccent : 'var(--border-subtle)',
                      backgroundColor: isActive
                        ? `color-mix(in srgb, ${treeAccent} 10%, var(--bg-surface))`
                        : 'var(--bg-muted)',
                    }}
                  >
                    {depth > 0 && (
                      <span
                        aria-hidden
                        style={{
                          position: 'absolute',
                          insetInlineStart: -11,
                          top: '50%',
                          width: 11,
                          borderTop: `1.5px solid ${lineColor}`,
                        }}
                      />
                    )}
                    {node.iconUrl && (
                      <img
                        loading="lazy"
                        decoding="async"
                        width={36}
                        height={36}
                        src={node.iconUrl}
                        alt={node.name}
                        className="w-9 h-9 rounded-md shrink-0 object-cover border"
                        style={{ borderColor: isActive ? treeAccent : 'var(--border-subtle)' }}
                      />
                    )}
                    <span className="min-w-0 flex-1 flex items-center justify-between gap-2">
                      <bdi
                        dir="auto"
                        className={`font-bold leading-snug break-words ${
                          depth === 0 ? 'text-xs' : 'text-[11px]'
                        }`}
                      >
                        {lang !== 'en' ? node.nameAr || node.name : node.name}
                        {isRoot ? (lang !== 'en' ? ' (الأداة الحالية)' : ' (Current)') : ''}
                      </bdi>
                      <span dir="auto" className="text-[10.5px] font-extrabold tabular-nums shrink-0" style={{ color: 'var(--amber-text)' }}>
                        {lang !== 'en' ? `${node.gold} قطعة ذهب` : `${node.gold}g`}
                      </span>
                    </span>
                  </button>
                  {subChildren.length > 0 && (
                    <div className="mt-1.5 space-y-1.5">
                      {subChildren.map((child, idx) => renderRow(child, depth + 1, `${depth}-${idx}`))}
                    </div>
                  )}
                </div>
              );
            };

            return (
              <div
                className="rounded-xl border p-4 sm:p-5 space-y-5"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold" style={{ color: treeAccent }}>
                    <GitBranch className="w-4 h-4 shrink-0" />
                    <span>{lang !== 'en' ? 'شجرة الأدوات وترقياتها' : 'Crafting Tree & Upgrades'}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {combineCost > 0 && (
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold border tabular-nums"
                        style={{
                          borderColor: 'rgba(217,168,78,0.32)',
                          backgroundColor: 'rgba(217,168,78,0.08)',
                          color: 'var(--amber-text)',
                        }}
                      >
                        <Coins className="w-3 h-3" />
                        <span>
                          {lang !== 'en' ? `تكلفة الدمج: +${combineCost} قطعة ذهب` : `Combine: +${combineCost}g`}
                        </span>
                      </span>
                    )}
                    {selectedItem.from.some((id) => (allItemsLookup.get(id)?.from.length ?? 0) > 0) && (
                      <button
                        type="button"
                        onClick={() => setFullTree((v) => !v)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer border transition-colors hover:bg-white/[0.04]"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-muted)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${fullTree ? 'rotate-180' : ''}`} />
                        <span>
                          {fullTree
                            ? lang !== 'en' ? 'عرض أقل' : 'Show less'
                            : lang !== 'en' ? 'عرض كل المستويات' : 'Show all levels'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Builds Into */}
                {selectedItem.into.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-[11px] font-extrabold uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                      {lang !== 'en' ? 'تتطور إلى' : 'Builds Into'}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                      {selectedItem.into
                        .map((id) => allItemsLookup.get(id))
                        .filter((x): x is UnifiedItem => Boolean(x))
                        .map((up, idx) => (
                          <button
                            key={`${up.id}-${idx}`}
                            type="button"
                            onClick={() => openItem(up)}
                            className="flex items-center gap-2.5 p-2 rounded-lg border text-start cursor-pointer transition-all hover:-translate-y-0.5 hover:bg-white/[0.04]"
                            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}
                          >
                            {up.iconUrl && (
                              <img
                                loading="lazy"
                                decoding="async"
                                src={up.iconUrl}
                                alt={up.name}
                                className="w-9 h-9 rounded-md shrink-0 object-cover border"
                                style={{ borderColor: 'var(--border-subtle)' }}
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="text-[11.5px] font-bold leading-tight truncate">
                                {lang !== 'en' ? up.nameAr || up.name : up.name}
                              </div>
                              <div dir="auto" className="text-[10px] font-extrabold tabular-nums mt-0.5" style={{ color: 'var(--amber-text)' }}>
                                {lang !== 'en' ? `${up.gold} قطعة ذهب` : `${up.gold}g`}
                              </div>
                            </div>
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {/* Builds From Tree */}
                {selectedItem.from.length > 0 && (
                  <div className={`space-y-3 ${selectedItem.into.length > 0 ? 'pt-4 border-t' : ''}`} style={selectedItem.into.length > 0 ? { borderColor: 'var(--border-subtle)' } : undefined}>
                    <div className="text-[11px] font-extrabold uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                      {lang !== 'en' ? 'مسار الصنع والمكوّنات (اضغط على أي قطعة فرعية للتفاصيل)' : 'Recipe (click any component)'}
                    </div>

                    {/* Desktop centered tree */}
                    <div
                      dir="ltr"
                      className="hidden sm:flex justify-center overflow-x-auto py-4 px-2 rounded-xl border"
                      style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}
                    >
                      {renderTreeNode(selectedItem, 0, 'root', { idx: 0, total: 1 })}
                    </div>

                    {/* Mobile indented vertical tree */}
                    <div className="w-full sm:hidden space-y-1.5">
                      {renderRow(selectedItem, 0, 'root')}
                    </div>

                    {/* Inspected Component Card */}
                    {inspectedComponent && (
                      <div
                        className="p-4 rounded-xl border space-y-2.5"
                        style={{
                          borderColor: treeAccent,
                          backgroundColor: `color-mix(in srgb, ${treeAccent} 6%, var(--bg-muted))`,
                        }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            {inspectedComponent.iconUrl && (
                              <img
                                loading="lazy"
                                decoding="async"
                                src={inspectedComponent.iconUrl}
                                alt={inspectedComponent.name}
                                className="w-11 h-11 rounded-lg border shrink-0 object-cover"
                                style={{ borderColor: treeAccent }}
                              />
                            )}
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-black truncate">
                                {lang !== 'en' && inspectedComponent.nameAr
                                  ? inspectedComponent.nameAr
                                  : inspectedComponent.name}
                              </div>
                              {lang !== 'en' && inspectedComponent.nameAr && (
                                <div className="text-[10.5px] font-semibold uppercase tracking-wide truncate" style={{ color: 'var(--text-secondary)' }}>
                                  {inspectedComponent.name}
                                </div>
                              )}
                              <div className="flex items-center gap-2 mt-0.5">
                                <span dir="auto" className="text-[11px] font-extrabold tabular-nums" style={{ color: 'var(--amber-text)' }}>
                                  {inspectedComponent.gold} {lang !== 'en' ? 'قطعة ذهب' : 'Gold'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => openItem(inspectedComponent)}
                                  className="text-[10.5px] font-bold underline cursor-pointer hover:opacity-80"
                                  style={{ color: treeAccent }}
                                >
                                  {lang !== 'en' ? 'افتح صفحة الأداة' : 'Open item page'}
                                </button>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setInspectedComponent(null)}
                            className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer shrink-0"
                            title={lang !== 'en' ? 'إغلاق' : 'Close'}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        {inspectedComponent.stats.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {inspectedComponent.stats.map((st, i) => {
                              const { value, label } = splitStatChip(st, lang);
                              return (
                                <span
                                  key={i}
                                  className="px-2.5 py-0.5 rounded-md text-[11px] font-bold border"
                                  style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                    color: statColor(label),
                                  }}
                                >
                                  {value ? `${value} ${label}` : label}
                                </span>
                              );
                            })}
                          </div>
                        )}
                        {inspectedComponent.passive && (
                          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {inspectedComponent.passive}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Best With (Verified real buyers from current patch data) */}
          <div className="pt-5 border-t space-y-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="text-xs font-extrabold flex items-center gap-1.5" style={{ color: 'var(--brand-gold)' }}>
              <Users className="w-4 h-4" />
              <span>{lang !== 'en' ? 'تنفع مع مين؟ (مشترون فعليون)' : 'Best Used By (Verified Buyers)'}</span>
            </div>
            <div className="text-xs sm:text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {lang !== 'en' ? rec.rolesAr : selectedItem.bestFor || rec.rolesEn}
            </div>
            {realBuyers.champs.length > 0 ? (
              <div className="space-y-1.5">
                {realBuyers.fromUpgrades && (
                  <div className="text-[11px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    {lang !== 'en'
                      ? 'أبطال يشترون الأدوات التي تُرقَّى إليها هذه القطعة فعلًا:'
                      : 'Champions who build upgrades made from this component:'}
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {realBuyers.champs.map((ch) => (
                    <span
                      key={ch}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold"
                      style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {lang !== 'en'
                  ? 'لا توجد بيانات شراء ثابتة لها ضمن التجهيزات الأساسية للأبطال (تُشترى حسب الموقف أو النمط).'
                  : 'No core-build champion buyers recorded (situational or mode-specific item).'}
              </p>
            )}
          </div>

        </div>
      </div>
    );
  }

  const visibleItems = itemsList;
  const sortLabels: Record<string, { ar: string; en: string }> = {
    'gold-desc': { ar: 'الأغلى سعراً', en: 'Highest gold' },
    'gold-asc': { ar: 'الأرخص سعراً', en: 'Lowest gold' },
    az: { ar: 'الاسم (A - Z)', en: 'Name (A - Z)' },
    za: { ar: 'الاسم (Z - A)', en: 'Name (Z - A)' },
  };

  return (
    <div className="page-stack">
      {/* Toolbar: search, sort and view mode read as one instrument bar */}
      <div className="ui-panel flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:flex-1 sm:max-w-md">
          <Search
            className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
            style={{ color: 'var(--text-secondary)' }}
          />
          <input
            type="text"
            value={localItemSearch}
            onChange={(e) => setLocalItemSearch(e.target.value)}
            aria-label={lang !== 'en' ? 'ابحث عن أداة بالاسم' : 'Search items by name'}
            placeholder={lang !== 'en' ? 'ابحث عن أداة بالاسم...' : 'Search item by name...'}
            className="w-full h-9 ps-10 pe-3 rounded-lg border text-[13px] outline-none transition-colors"
            style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto shrink-0">
          <SortDropdown
            value={itemSort}
            onChange={setItemSort}
            label={lang !== 'en' ? 'ترتيب حسب:' : 'Sort by:'}
            accent={accent}
            options={[
              { value: 'gold-desc', label: lang !== 'en' ? 'الأغلى سعراً' : 'Highest Gold' },
              { value: 'gold-asc', label: lang !== 'en' ? 'الأرخص سعراً' : 'Lowest Gold' },
              { value: 'az', label: lang !== 'en' ? 'الاسم (A - Z)' : 'Name (A - Z)' },
              { value: 'za', label: lang !== 'en' ? 'الاسم (Z - A)' : 'Name (Z - A)' },
            ]}
          />

          <div
            className="flex items-center gap-0.5 p-0.5 rounded-md border h-8 shrink-0"
            style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              title={lang !== 'en' ? 'عرض شبكة' : 'Grid View'}
              aria-pressed={viewMode === 'grid'}
              className="h-7 px-2.5 rounded-md flex items-center justify-center cursor-pointer transition-colors"
              style={{
                backgroundColor: viewMode === 'grid' ? 'var(--bg-elevated)' : 'transparent',
                color: viewMode === 'grid' ? accentText : 'var(--text-secondary)',
              }}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              title={lang !== 'en' ? 'عرض قائمة' : 'List View'}
              aria-pressed={viewMode === 'list'}
              className="h-7 px-2.5 rounded-md flex items-center justify-center cursor-pointer transition-colors"
              style={{
                backgroundColor: viewMode === 'list' ? 'var(--bg-elevated)' : 'transparent',
                color: viewMode === 'list' ? accentText : 'var(--text-secondary)',
              }}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Esports Underline Category Tabs + meta line */}
      <div className="space-y-3">
        <DragScrollRow className="w-full">
          <div
            className="flex items-center gap-4 sm:gap-5 w-max min-w-full border-b"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {[
              { id: 'all', ar: 'الكل', en: 'All' },
              ...(game === 'wild-rift' ? [{ id: 'Completed', ar: 'أدوات كاملة', en: 'Completed' }] : []),
              { id: 'Damage', ar: 'هجوم جسدي', en: 'AD' },
              { id: 'SpellDamage', ar: 'قوة السحر', en: 'AP' },
              { id: 'Armor', ar: 'دروع وصحة', en: 'Tank' },
              { id: 'AttackSpeed', ar: 'سرعة هجوم وحرجة', en: 'AS / Crit' },
              ...(game === 'wild-rift'
                ? [
                    { id: 'Boots', ar: 'أحذية وتطويرات', en: 'Boots & Enchants' },
                    { id: 'Basic', ar: 'أدوات صغيرة وأساسية', en: 'Basic & Starter' },
                  ]
                : [
                    { id: 'Boots', ar: 'أحذية', en: 'Boots' },
                    { id: 'Basic', ar: 'أدوات صغيرة وأساسية', en: 'Basic & Starter' },
                    { id: 'Consumable', ar: 'الجرعات وعلامات الرؤية', en: 'Potions & Wards' },
                    { id: 'Modes', ar: 'ARAM و Arena', en: 'ARAM & Arena' },
                  ]),
            ].map((cat) => {
              const active = itemCatFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setItemCatFilter(cat.id)}
                  aria-pressed={active}
                  className="py-2 sm:pt-0 sm:pb-2 text-xs font-extrabold cursor-pointer whitespace-nowrap border-b-2 transition-colors hover:text-[var(--text-primary)]"
                  style={{
                    borderColor: active ? accent : 'transparent',
                    color: active ? accentText : 'var(--text-secondary)',
                  }}
                >
                  {lang !== 'en' ? cat.ar : cat.en}
                </button>
              );
            })}
          </div>
        </DragScrollRow>

        <div
          className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-semibold"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span>
            <span style={{ color: 'var(--text-primary)' }}>{itemsList.length}</span>{' '}
            {lang !== 'en' ? 'أداة' : 'items'}
          </span>
          <span style={{ color: 'var(--border-subtle)' }}>|</span>
          <span>
            {lang !== 'en' ? 'مرتبة حسب: ' : 'Sorted by: '}
            {sortLabels[itemSort] ? (lang !== 'en' ? sortLabels[itemSort].ar : sortLabels[itemSort].en) : ''}
          </span>
        </div>
      </div>

      {/* Items Display: Grouped by Category with Gold Borders for Completed Items */}
      {(() => {
        const wrCatById = new Map<string, string>(WILD_RIFT_ALL_ITEMS.map((w) => [w.id, w.category]));
        const wrTierById = new Map<string, string>(WILD_RIFT_ALL_ITEMS.map((w) => [w.id, w.tier]));

        const LOL_SUPPORT_IDS = new Set([
          '1004', '2065', '2524', '2526', '3050', '3107', '3109', '3190', '3222',
          '3504', '3865', '3866', '3867', '3869', '3870', '3871', '3876', '3877',
          '4005', '4642', '6616', '6617', '6620', '6621',
        ]);
        const WR_SUPPORT_IDS = new Set([
          'ancient-coin', 'spectral-sickle', 'relic-shield', 'talisman-of-ascension',
          'black-mist-scythe', 'bulwark-of-the-mountain', 'ardent-censer', 'harmonic-echo',
          'staff-of-flowing-waters', 'staff-of-flowing-water', 'imperial-mandate',
          'knights-vow', 'protectors-vow', 'zekes-convergence', 'redemption',
          'locket-of-the-iron-solari', 'locket-enchant', 'redeeming-enchant',
        ]);
        const LOL_BOOT_IDS = new Set(['1001', '3006', '3008', '3009', '3020', '3047', '3111', '3158', '3168', '3170', '3171', '3172', '3173', '3174', '3175', '3176', '3010', '3013']);
        const LOL_BOOT_UPGRADE_IDS = new Set(['3013', '3168', '3170', '3171', '3172', '3173', '3174', '3175', '3176']);
        const LOL_WARD_IDS = new Set(['2055', '3340']);
        const LOL_SCANNER_IDS = new Set(['3363', '3364']);
        const LOL_JUNGLE_IDS = new Set(['1101', '1102', '1103']);

        const isBootUpgradeItem = (it: UnifiedItem): boolean => {
          if (game === 'lol-pc') return LOL_BOOT_UPGRADE_IDS.has(it.id);
          return false;
        };

        const isCompletedItem = (it: UnifiedItem): boolean => {
          if (game === 'wild-rift') {
            const cat = wrCatById.get(it.id);
            const tier = wrTierById.get(it.id);
            if (cat === 'completed') return true;
            if (cat === 'boots') return tier === 'upgraded' || it.gold >= 900;
            return false;
          }
          const tags = allItems[it.id]?.tags || [];
          if (LOL_WARD_IDS.has(it.id) || LOL_SCANNER_IDS.has(it.id) || LOL_JUNGLE_IDS.has(it.id)) return false;
          if (tags.includes('Consumable') || tags.includes('Trinket')) return false;
          if (LOL_BOOT_IDS.has(it.id) || tags.includes('Boots')) return it.gold >= 900;
          if (['3869', '3870', '3871', '3876', '3877'].includes(it.id)) return true; // Final Support Quest Upgrades
          if (tags.includes('Jungle') || tags.includes('Lane') || it.gold <= 500) return false;
          return it.into.length === 0 && it.gold >= 1400;
        };

        type ItemSectionKey = 'physical' | 'magic' | 'defense' | 'support' | 'boots' | 'jungle' | 'wards' | 'scanners' | 'consumables' | 'modes';
        const classifyItemSection = (it: UnifiedItem): ItemSectionKey => {
          const tags = game === 'lol-pc' ? allItems[it.id]?.tags || [] : [];
          const stats = it.tags.join(' ').toLowerCase();
          const wrCat = game === 'wild-rift' ? wrCatById.get(it.id) : undefined;

          if (game === 'lol-pc') {
            if (isModeOnlyLolItem(it.id)) return 'modes';
            if (LOL_JUNGLE_IDS.has(it.id) || tags.includes('Jungle')) {
              if (!tags.includes('Consumable') && !tags.includes('Trinket')) return 'jungle';
            }
            if (LOL_WARD_IDS.has(it.id)) return 'wards';
            if (LOL_SCANNER_IDS.has(it.id) || tags.includes('Trinket')) return 'scanners';
            if (tags.includes('Consumable')) return 'consumables';
            if (LOL_BOOT_IDS.has(it.id) || tags.includes('Boots')) return 'boots';
            if (LOL_SUPPORT_IDS.has(it.id)) return 'support';
          } else {
            if (wrCat === 'boots' || tags.includes('Boots')) return 'boots';
            if (WR_SUPPORT_IDS.has(it.id)) return 'support';
          }

          const hasPureAd =
            stats.includes('attack damage') ||
            stats.includes('armor penetration') ||
            stats.includes('critical') ||
            tags.includes('Damage') ||
            tags.includes('CriticalStrike') ||
            tags.includes('LifeSteal') ||
            tags.includes('ArmorPenetration');

          const hasAp =
            stats.includes('ability power') ||
            stats.includes('magic penetration') ||
            tags.includes('SpellDamage') ||
            tags.includes('MagicPenetration') ||
            tags.includes('SpellVamp');

          const hasAttackSpeed = stats.includes('attack speed') || tags.includes('AttackSpeed');

          const hasDefense =
            stats.includes('armor') ||
            stats.includes('magic resistance') ||
            stats.includes('health') ||
            tags.includes('Armor') ||
            tags.includes('SpellBlock') ||
            tags.includes('MagicResist') ||
            tags.includes('Health') ||
            tags.includes('HealthRegen') ||
            tags.includes('Tenacity');

          // Specific component / starter edge cases on LoL PC
          if (game === 'lol-pc') {
            if (['1054', '3801'].includes(it.id)) return 'defense'; // Doran's Shield, Crystalline Bracer
            if (['1055', '1083'].includes(it.id)) return 'physical'; // Doran's Blade, Cull
            if (['1056', '1082', '1027', '3070', '2022', '3057'].includes(it.id)) return 'magic'; // Doran's Ring, Dark Seal, Sapphire, Tear, Glowing Mote, Sheen
          }

          if (hasAp && !hasPureAd) return 'magic';
          if (hasPureAd || (hasAttackSpeed && !hasDefense)) return 'physical';
          if (hasAttackSpeed && tags.includes('SpellBlock') && !tags.includes('Health') && !tags.includes('Armor')) return 'physical';
          if (hasDefense) return 'defense';
          return 'magic';
        };

        const renderGridCard = (it: UnifiedItem) => {
          const { badge, tip } = getItemCardStyle(it, lang);
          const iconSrc = it.iconUrl || getItemIcon(it.id, liveVersion);
          const arName = it.nameAr?.replace(/\s*\([^)]*[A-Za-z][^)]*\)\s*$/, '').trim() || it.nameAr;
          const completed = isCompletedItem(it);
          const bootUpgrade = isBootUpgradeItem(it);
          const modeMeta = game === 'lol-pc' ? getLolModeMeta(it.id) : null;
          const guideOneLine = lang !== 'en' ? getSimpleItemGuide(game, it.name, it.id)?.oneLine : undefined;
          const plainGuideTip = guideOneLine ? guideOneLine.replace(/<[^>]+>/g, '').trim() : tip;
          const catLabel =
            modeMeta
              ? `${lang !== 'en' ? modeMeta.ar : modeMeta.en} • ${lang !== 'en' ? badge.labelAr : badge.labelEn}`
              : lang !== 'en'
              ? badge.labelAr
              : badge.labelEn;
          return (
            <ItemTooltip
              key={it.id}
              game={game}
              itemId={it.id}
              name={it.name}
              nameAr={arName}
              itemData={game === 'lol-pc' ? allItems[it.id] : undefined}
              wrItemData={game === 'wild-rift' ? WILD_RIFT_ITEMS_DB[it.id] : undefined}
              customNoteAr={plainGuideTip}
              customNoteEn={tip}
              categoryLabel={catLabel}
              lang={lang}
              className="w-full"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openItem(it, false);
                }}
                aria-label={lang !== 'en' && it.nameAr ? `${it.nameAr} (${it.name})` : it.name}
                className="cv-auto group relative w-full aspect-square rounded-lg overflow-hidden border cursor-pointer transition-transform duration-150 hover:scale-105 hover:z-10 focus-visible:outline-2 focus-visible:outline-[var(--brand-gold)]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderWidth: bootUpgrade ? '2.5px' : undefined,
                  borderColor: bootUpgrade
                    ? 'rgba(218, 185, 110, 0.95)'
                    : completed
                    ? 'rgba(205, 174, 110, 0.65)'
                    : 'var(--border-subtle)',
                  boxShadow: bootUpgrade
                    ? '0 0 0 1px rgba(218, 185, 110, 0.28), inset 0 0 0 1px rgba(218, 185, 110, 0.28)'
                    : completed
                    ? 'inset 0 0 0 1px rgba(205, 174, 110, 0.16)'
                    : undefined,
                }}
              >
                {iconSrc ? (
                  <img
                    src={iconSrc}
                    alt={it.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span
                    className="w-full h-full flex items-center justify-center text-xs font-extrabold"
                    style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-secondary)' }}
                  >
                    {it.name.slice(0, 2)}
                  </span>
                )}
              </button>
            </ItemTooltip>
          );
        };

        const renderListRow = (it: UnifiedItem) => {
          const completed = isCompletedItem(it);
          const bootUpgrade = isBootUpgradeItem(it);
          const modeMeta = game === 'lol-pc' ? getLolModeMeta(it.id) : null;
          return (
            <button
              key={it.id}
              onClick={() => openItem(it, false)}
              className="cv-auto ui-card w-full h-full p-2.5 sm:p-3 flex items-center justify-between gap-3 text-start cursor-pointer transition-colors"
              style={{
                borderWidth: bootUpgrade ? '2px' : undefined,
                borderColor: bootUpgrade
                  ? 'rgba(218, 185, 110, 0.85)'
                  : completed
                  ? 'rgba(205, 174, 110, 0.5)'
                  : undefined,
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                {(it.iconUrl || getItemIcon(it.id, liveVersion)) && (
                  <img
                    src={it.iconUrl || getItemIcon(it.id, liveVersion)!}
                    alt={it.name}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 rounded-lg shrink-0 border"
                    style={{
                      borderWidth: bootUpgrade ? '2.5px' : undefined,
                      borderColor: bootUpgrade
                        ? 'rgba(218, 185, 110, 0.95)'
                        : completed
                        ? 'rgba(205, 174, 110, 0.6)'
                        : 'transparent',
                    }}
                  />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="font-bold text-[13px] leading-tight truncate flex items-center gap-1.5">
                    <span className="truncate">{lang !== 'en' && it.nameAr ? it.nameAr : it.name}</span>
                    {modeMeta && (
                      <span
                        className="px-1.5 py-0.5 rounded text-[9px] font-extrabold shrink-0 border"
                        style={{
                          backgroundColor: `${modeMeta.color}1a`,
                          borderColor: `${modeMeta.color}55`,
                          color: modeMeta.color,
                        }}
                      >
                        {lang !== 'en' ? modeMeta.ar : modeMeta.en}
                      </span>
                    )}
                    {completed && (
                      <span
                        className="px-1.5 py-0.5 rounded text-[9px] font-extrabold shrink-0"
                        style={{
                          backgroundColor: 'rgba(205, 174, 110, 0.14)',
                          color: 'var(--brand-gold)',
                          border: '1px solid rgba(205, 174, 110, 0.35)',
                        }}
                      >
                        {lang !== 'en' ? 'كاملة' : 'Full'}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {it.stats.slice(0, 3).map((st, idx) => (
                      <span
                        key={idx}
                        className="px-1.5 py-0.5 rounded text-[10px] font-semibold"
                        style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-secondary)' }}
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div
                dir="auto"
                className="inline-flex items-center gap-1 text-xs font-bold tabular-nums shrink-0"
                style={{ color: 'var(--brand-gold)' }}
              >
                <Coins className="w-3.5 h-3.5" />
                <span>{lang !== 'en' ? `${it.gold} قطعة ذهب` : `${it.gold}g`}</span>
              </div>
            </button>
          );
        };

        const renderCollection = (items: UnifiedItem[]) =>
          viewMode === 'grid' ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(46px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(54px,1fr))] gap-2">
              {items.map(renderGridCard)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">{items.map(renderListRow)}</div>
          );

        const orderCompletedThenBasic = (items: UnifiedItem[]) => {
          const full: UnifiedItem[] = [];
          const basic: UnifiedItem[] = [];
          for (const it of items) {
            if (isCompletedItem(it)) full.push(it);
            else basic.push(it);
          }
          return { full, basic };
        };

        if (itemCatFilter === 'Modes' && game === 'lol-pc') {
          const modeGroups: Array<{ kind: LolModeKind; ar: string; en: string; color: string }> = [
            { kind: 'aram-arena', ar: 'أدوات ARAM و Arena المشتركة', en: 'ARAM & Arena Shared Items', color: '#a855f7' },
            { kind: 'arena', ar: 'أدوات Arena فقط', en: 'Arena Exclusive Items', color: '#f59e0b' },
            { kind: 'aram', ar: 'أدوات ARAM فقط', en: 'ARAM Exclusive Items', color: '#38bdf8' },
            { kind: 'rift-aram', ar: 'مشتركة: وادي الاستدعاء وARAM', en: "Shared: Summoner's Rift & ARAM", color: '#22c55e' },
            { kind: 'special', ar: 'أدوات خاصة بالأبطال والأنماط', en: 'Champion & Special Mode Items', color: '#ec4899' },
          ];
          return (
            <div className="space-y-6">
              <div
                className="rounded-xl border px-4 py-3 text-xs font-semibold leading-relaxed"
                style={{
                  backgroundColor: 'rgba(168, 85, 247, 0.08)',
                  borderColor: 'rgba(168, 85, 247, 0.3)',
                  color: 'var(--text-secondary)',
                }}
              >
                {lang !== 'en'
                  ? 'أدوات مخصصة لأنماط ARAM و Arena والأنماط الخاصة، مفصولة عن أدوات وادي الاستدعاء المعتادة لعدم الخلط بينها أثناء البناء.'
                  : 'Items dedicated to ARAM, Arena, and special game modes — kept separate from standard Summoner’s Rift items.'}
              </div>
              {modeGroups.map((grp) => {
                const items = visibleItems.filter((it) => getLolModeMeta(it.id)?.kind === grp.kind);
                if (items.length === 0) return null;
                return (
                  <section key={grp.kind} className="space-y-3">
                    <div
                      className="flex items-center justify-between gap-2 pb-1.5 border-b"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: grp.color }} />
                        <h3 className="text-xs sm:text-sm font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                          {lang !== 'en' ? grp.ar : grp.en}
                        </h3>
                      </div>
                      <span
                        dir="ltr"
                        className="text-[11px] font-bold px-2 py-0.5 rounded-md tabular-nums"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                      >
                        {items.length}
                      </span>
                    </div>
                    {renderCollection(items)}
                  </section>
                );
              })}
            </div>
          );
        }

        const shouldGroup = itemCatFilter === 'all' || itemCatFilter === 'Completed';
        if (!shouldGroup) {
          const { full, basic } = orderCompletedThenBasic(visibleItems);
          return renderCollection([...full, ...basic]);
        }

        const sections: Array<{
          key: ItemSectionKey;
          ar: string;
          en: string;
          color: string;
        }> = [
          { key: 'physical', ar: 'الهجوم الجسدي', en: 'Physical Damage (AD / Crit / AS)', color: 'var(--stat-ad)' },
          { key: 'magic', ar: 'السحر والقدرات', en: 'Magic Damage (AP / Mana / Haste)', color: 'var(--stat-ap)' },
          { key: 'defense', ar: 'الدفاع والصحة', en: 'Defense & Health', color: 'var(--stat-hp)' },
          { key: 'support', ar: 'أدوات الدعم', en: 'Support Items', color: 'var(--emerald-text)' },
          { key: 'boots', ar: game === 'wild-rift' ? 'الأحذية والتطويرات' : 'الأحذية', en: game === 'wild-rift' ? 'Boots & Enchantments' : 'Boots', color: 'var(--brand-gold)' },
          { key: 'jungle', ar: 'أدوات الغابة', en: 'Jungle Companions', color: '#22c55e' },
          { key: 'wards', ar: 'علامات الرؤية', en: 'Wards', color: '#eab308' },
          { key: 'scanners', ar: 'عدسات الكشف', en: 'Scanners & Trinkets', color: '#38bdf8' },
          { key: 'consumables', ar: 'المستهلكات والجرعات', en: 'Consumables & Potions', color: '#f472b6' },
          { key: 'modes', ar: 'أدوات ARAM و Arena والأنماط الخاصة', en: 'ARAM, Arena & Special Mode Items', color: '#a855f7' },
        ];

        const buckets: Record<ItemSectionKey, UnifiedItem[]> = {
          physical: [],
          magic: [],
          defense: [],
          support: [],
          boots: [],
          jungle: [],
          wards: [],
          scanners: [],
          consumables: [],
          modes: [],
        };
        for (const it of visibleItems) {
          buckets[classifyItemSection(it)].push(it);
        }

        return (
          <div className="space-y-6">
            {sections.map((sec) => {
              const items = buckets[sec.key];
              if (items.length === 0) return null;
              const { full, basic } = orderCompletedThenBasic(items);
              const showSplit = full.length > 0 && basic.length > 0;
              return (
                <section key={sec.key} className="space-y-3">
                  <div
                    className="flex items-center justify-between gap-2 pb-1.5 border-b"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: sec.color }}
                      />
                      <h3 className="text-xs sm:text-sm font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                        {lang !== 'en' ? sec.ar : sec.en}
                      </h3>
                    </div>
                    <span
                      dir="ltr"
                      className="text-[11px] font-bold px-2 py-0.5 rounded-md tabular-nums"
                      style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                    >
                      {items.length}
                    </span>
                  </div>
                  {showSplit ? (
                    <div className="space-y-3">
                      {renderCollection(full)}
                      <div className="pt-1 space-y-2">
                        <div
                          className="text-[11px] font-bold flex items-center gap-2"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <span>{lang !== 'en' ? 'الأساسيات والمكونات' : 'Basic & Components'}</span>
                          <span className="h-px flex-1" style={{ backgroundColor: 'var(--border-subtle)' }} />
                        </div>
                        {renderCollection(basic)}
                      </div>
                    </div>
                  ) : (
                    renderCollection([...full, ...basic])
                  )}
                </section>
              );
            })}
          </div>
        );
      })()}

    </div>
  );
};
