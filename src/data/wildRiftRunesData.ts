/**
 * Wild Rift's own rune system, kept separate from LoL PC.
 *
 * Source: League of Legends Wiki (Wild Rift Runes page) - Wild Rift splits its
 * runes into a Keystone path (pick one) plus four minor paths (Domination,
 * Precision, Resolve, Sorcery), each with three rows of runes. The Keystone
 * path is chosen on its own, then one primary path (3 runes) and one secondary
 * path (1 rune) are added to the build.
 *
 * Names and explanations reuse the shared rune dictionaries in runeIcons.ts,
 * with local entries for the two Wild Rift runes that only exist there.
 */
import { getRuneDesc, getRuneIcon, getRuneNameAr } from './runeIcons';
import { getWildRiftRunesCatalog } from './championStatsData';

export interface WrRuneSlot {
  labelAr: string;
  labelEn: string;
  runes: string[];
}

export interface WrRunePath {
  id: 'keystone' | 'domination' | 'precision' | 'resolve' | 'sorcery';
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  color: string;
  icon?: string;
  isKeystonePath?: boolean;
  slots: WrRuneSlot[];
}

const norm = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const WR_RUNE_EXTRA: Record<string, { nameAr: string; descAr: string; descEn: string; icon?: string }> = {
  nullifyingorb: {
    nameAr: 'كرة الإبطال (Nullifying Orb)',
    descAr: 'لما ضرر سحري خطير يوصلك لآخر صحة، بتظهرلك درع مؤقت يمتص الضرر السحري.',
    descEn: 'When heavy magic damage would drop you low, you gain a temporary shield that absorbs magic damage.',
  },
  ixtaliseedjar: {
    nameAr: 'بذور إيكستال (Ixtali Seedjar)',
    descAr: 'لما أنت أو حليفك تضربوا نبات قريب، بينزل بذرة بتجمعها تلقائيًا وتحل مكان الكشاف بتاعك مؤقتًا. لو زرعتها بترجع تنبت النبات تاني.',
    descEn: 'When you or an ally hit a nearby plant, it drops a seed you collect and that temporarily replaces your trinket. Deploying it grows the plant again.',
  },
  conqueror: {
    nameAr: 'الفاتح (Conqueror)',
    descAr: 'في Wild Rift: ضرباتك وقدراتك المنفصلة على الأبطال بتجمع ستاك لحد 6 (مش 12 زي PC)، كل ستاك 6 ثواني بيديك 3–5 AD إضافي أو 5–8.33 AP، وعند الكمال 9% ميلي / 5% رينجد Omnivamp.',
    descEn: 'Wild Rift: Stacks up to 6 (not 12) for 6s granting 3–5 bonus AD or 5–8.33 AP per stack; max stacks grant 9% melee / 5% ranged Omnivamp.',
  },
  electrocute: {
    nameAr: 'الصعق الكهربائي (Electrocute)',
    descAr: '3 ضربات أو قدرات منفصلة على بطل خلال 3 ثواني بتنزّل 60–210 ضرر متكيف + 10% AD إضافي + 5% AP (كولداون 20–13 ثانية).',
    descEn: '3 separate hits/abilities within 3s deal 60–210 + 10% bonus AD + 5% AP adaptive damage (20–13s CD).',
  },
  lethaltempo: {
    nameAr: 'الإيقاع القاتل (Lethal Tempo)',
    descAr: 'Wild Rift 7.3: كل ضربة عادية على بطل بتجمع سرعة هجوم لحد 6 ستاكات (8% ميلي / 6.4% رينجد لكل ستاك لمدة 6 ثواني). عند الكمال بتطلق بولت ضرر متكيف 9–30 ميلي / 6–24 رينجد.',
    descEn: 'Wild Rift 7.3: Attacks stack up to 6 (8% melee / 6.4% ranged AS per stack for 6s). At max stacks, attacks fire an adaptive bolt (9–30 melee / 6–24 ranged).',
  },
  fleetfootwork: {
    nameAr: 'خفة القدم (Fleet Footwork)',
    descAr: 'عند 100 طاقة، ضربتك الجاية بتعالجك 15–110 + 15% AD إضافي + 10% AP وتديك 20% سرعة حركة ثانية و40% سرعة هجوم، وضد بطل بترجع 8% من المانا/الطاقة الناقصة.',
    descEn: 'At 100 stacks, heals 15–110 + 15% bAD + 10% AP, grants 20% MS for 1s and 40% AS, and restores 8% missing mana/energy vs champions.',
  },
  guardian: {
    nameAr: 'الحارس (Guardian)',
    descAr: 'بتحرس حليفاً في مدى 350 وحدة أو بتستهدفه بقدراتك لـ 2.5 ثانية؛ لو خدتم ضرر فوق 70–240 بتاخدوا درع 40–165 + 6% صحة إضافية + 15% AP لـ 1.5 ثانية (كولداون 55–25 ثانية).',
    descEn: 'Guards allies within 350 range for 2.5s; taking 70–240 damage grants both a 40–165 + 6% bonus HP + 15% AP shield for 1.5s (55–25s CD).',
  },
  suddenimpact: {
    nameAr: 'التأثير المفاجئ (Sudden Impact)',
    descAr: 'خلال 4 ثواني بعد داش/ومضة/تخفي، أول ضرر على بطل بيعمل 15–65 ضرر حقيقي (كولداون 15 ثانية). ليفل 5: +5، وليفل 9: +5 إضافية و10% سرعة حركة لـ 1.5 ثانية.',
    descEn: 'Within 4s after dashing/blinking/exiting stealth, deals 15–65 bonus true damage (15s CD). +5 at Lv5; +5 and 10% MS for 1.5s at Lv9.',
  },
  chainassault: {
    nameAr: 'الهجوم المتسلسل (Chain Assault)',
    descAr: 'قدرة نشطة تصيب بطل بتعلّمه، وضربتين أو قدرتين بعدها بيعملوا كل واحدة 12–38 + 3% AD إضافي + 1.5% AP ضرر متكيف (كولداون 15 ثانية).',
    descEn: 'Active ability marks a champion; next 2 attacks/abilities each deal 12–38 + 3% bAD + 1.5% AP adaptive damage (15s CD).',
  },
  tyrant: {
    nameAr: 'الطاغية (Tyrant)',
    descAr: 'ضرر على بطل تحت 50% صحة بيعمل 20–70 + 6% AD إضافي + 3% AP ضرر متكيف إضافي (كولداون 10 ثواني).',
    descEn: 'Damaging a champion below 50% HP deals 20–70 + 6% bAD + 3% AP bonus adaptive damage (10s CD).',
  },
  hubris: {
    nameAr: 'الكبرياء (Hubris)',
    descAr: 'تاكداون على بطل كنت ضاربه آخر 3 ثواني بيديك قوة متكيفة مؤقتة 30 ثانية مقدارها 5 + 1 عن كل قتلة بطل عملتها في الماتش.',
    descEn: 'Takedown within 3s grants 5 + 1 per match champion kill adaptive force for 30s.',
  },
  zombieward: {
    nameAr: 'وارد الزومبي (Zombie Ward)',
    descAr: 'تدمير وارد عدو أو المساعدة فيه بيطلع Zombie Ward لـ 120 ثانية، وبتاخد 3 AD أو 6 AP دائم لكل ستاك لحد 5 ستاكات.',
    descEn: 'Destroying or assisting on an enemy ward spawns a 120s Zombie Ward and grants 3 AD or 6 AP permanently per stack (max 5).',
  },
  brutal: {
    nameAr: 'الوحشية (Brutal)',
    descAr: 'ضرباتك على الأبطال فقط بتعمل 5 + 6% من AD الإضافي + 3% AP ضرر متكيف إضافي.',
    descEn: 'Basic attacks vs champions deal 5 + 6% bonus AD + 3% AP bonus adaptive damage.',
  },
  manaflowband: {
    nameAr: 'رباط تدفق المانا (Manaflow Band)',
    descAr: 'إصابة بطل بمهارة أو ضربة معززة بتزوّد المانا القصوى +30 بشكل دائم لحد 300. مفيش استرجاع مانا بعد الكمال في Wild Rift.',
    descEn: 'Wild Rift: Hitting a champion with an ability or empowered attack permanently grants +30 max Mana up to 300 (no mana regen).',
  },
  transcendence: {
    nameAr: 'السمو (Transcendence)',
    descAr: 'ليفل 1: +5 تسارع قدرة. ليفل 5: +5 تسارع قدرة إضافية. ليفل 9: إصابة هدف بمهارة أساسية بتقلل تبريدها 8% (تبريد 8 ثواني).',
    descEn: 'Wild Rift: Lv1 +5 Haste, Lv5 +5 Haste, Lv9 hitting a target with a basic ability reduces its CD by 8% (8s CD).',
  },
  scorch: {
    nameAr: 'الحرق (Scorch)',
    descAr: 'ضرر بقدرة على بطل بيعمل 21–49 ضرر سحري إضافي حسب الليفل بعد ثانية (تبريد 8 ثواني).',
    descEn: 'Wild Rift: Damaging a champion with an ability deals 21–49 bonus magic damage (by level) after 1s (8s CD).',
  },
  boneplating: {
    nameAr: 'الصفائح العظمية (Bone Plating)',
    descAr: 'بعد ضرر من بطل، الضربة دي واللي بعدها خلال 1.5 ثانية ضررها بيقل 30–60 لكل واحدة حسب الليفل، لحد 3 ضربات إجمالًا (تبريد 40 ثانية).',
    descEn: 'Wild Rift: After taking champion damage, that hit and subsequent hits within 1.5s deal 30–60 less damage (up to 3 total hits, 40s CD).',
  },
};

// Spellings that appear in live champion data vs. the official rune names.
const RUNE_ALIASES: Record<string, string> = {
  aery: 'Summon Aery',
  summonaery: 'Summon Aery',
  grasp: 'Grasp of the Undying',
  graspofundying: 'Grasp of the Undying',
  graspoftheundying: 'Grasp of the Undying',
  hexflash: 'Hextech Flashtraption',
  hextechflashtraption: 'Hextech Flashtraption',
  firststrike: 'First Strike',
  iceoverlord: 'Ice Overlord',
  empowerment: 'Empowerment',
};

export function getWrRuneIcon(name: string): string | undefined {
  const n = norm(name);
  if (WR_RUNE_EXTRA[n]?.icon) return WR_RUNE_EXTRA[n].icon;
  const aliased = RUNE_ALIASES[n] || name;
  return getRuneIcon(aliased);
}

export function getWrRuneNameAr(name: string): string {
  const n = norm(name);
  if (WR_RUNE_EXTRA[n]) return WR_RUNE_EXTRA[n].nameAr;
  return getRuneNameAr(RUNE_ALIASES[n] || name);
}

export function getWrRuneDesc(name: string, lang: 'ar' | 'en' | 'eg'): string {
  const n = norm(name);
  if (WR_RUNE_EXTRA[n]) return lang === 'en' ? WR_RUNE_EXTRA[n].descEn : WR_RUNE_EXTRA[n].descAr;
  return getRuneDesc(RUNE_ALIASES[n] || name, lang);
}

/** Canonical key used to link official rune entries to live champion usage. */
export function wrRuneMatchKey(name: string): string {
  return norm(RUNE_ALIASES[norm(name)] || name);
}

export const WILD_RIFT_RUNE_PATHS: WrRunePath[] = [
  {
    id: 'keystone',
    nameAr: 'المفاتيح (Keystones)',
    nameEn: 'Keystones',
    descAr: 'أقوى رونة في البيلد وبتحدد شكل اللعب. بتختار مفتاح واحد بس من دول قبل ما تختار المسار الرئيسي والثانوي.',
    descEn: 'The strongest rune in a build. You pick exactly one keystone, then add a primary and a secondary path.',
    color: '#f5c451',
    isKeystonePath: true,
    slots: [
      {
        labelAr: 'اختر مفتاحًا واحدًا',
        labelEn: 'Pick one keystone',
        runes: [
          'Electrocute',
          'Dark Harvest',
          'Empowerment',
          'Lethal Tempo',
          'Fleet Footwork',
          'Conqueror',
          'Grasp of the Undying',
          'Guardian',
          'Aery',
          'Arcane Comet',
          'Phase Rush',
          'First Strike',
          'Ice Overlord',
        ],
      },
    ],
  },
  {
    id: 'domination',
    nameAr: 'الهيمنة',
    nameEn: 'Domination',
    descAr: 'صيد وقتل: ضرر انفجاري سريع على هدف واحد — مناسبة للقتلة والسحرة.',
    descEn: 'Hunt and eliminate prey: burst damage and target access - for assassins and mages.',
    color: '#ef4444',
    icon: '/runes/trees/domination.png',
    slots: [
      {
        labelAr: 'الصف الأول',
        labelEn: 'Row 1',
        runes: ['Cheap Shot', 'Sudden Impact', 'Empowered Attack'],
      },
      {
        labelAr: 'الصف الثاني',
        labelEn: 'Row 2',
        runes: ['Chain Assault', 'Tyrant', 'Hubris'],
      },
      {
        labelAr: 'الصف الثالث',
        labelEn: 'Row 3',
        runes: ['Eyeball Collection', 'Relentless Hunter', 'Zombie Ward'],
      },
    ],
  },
  {
    id: 'precision',
    nameAr: 'الدقة',
    nameEn: 'Precision',
    descAr: 'تبقى أسطورة: ضرر هجوم مستمر وقوة ضربات — مناسبة للمحاربين والرماة.',
    descEn: 'Become a legend: improved attacks and sustained damage - for fighters and marksmen.',
    color: '#c79a4b',
    icon: '/runes/trees/precision.png',
    slots: [
      {
        labelAr: 'الصف الأول',
        labelEn: 'Row 1',
        runes: ['Brutal', 'Triumph', 'Battle Zeal'],
      },
      {
        labelAr: 'الصف الثاني',
        labelEn: 'Row 2',
        runes: ['Last Stand', 'Cut Down', 'Coup de Grace'],
      },
      {
        labelAr: 'الصف الثالث',
        labelEn: 'Row 3',
        runes: ['Legend: Alacrity', 'Legend: Haste', 'Legend: Bloodline'],
      },
    ],
  },
  {
    id: 'resolve',
    nameAr: 'العزيمة',
    nameEn: 'Resolve',
    descAr: 'تعيش للأبد: صمود ودفاع وشفاء — مناسبة للدبابات والدعم.',
    descEn: 'Live forever: durability, crowd control and healing - for tanks and supports.',
    color: '#34d399',
    icon: '/runes/trees/resolve.png',
    slots: [
      {
        labelAr: 'الصف الأول',
        labelEn: 'Row 1',
        runes: ['Demolish', 'Font of Life', 'Courage of the Colossus', 'Unshakeable'],
      },
      {
        labelAr: 'الصف الثاني',
        labelEn: 'Row 2',
        runes: ['Second Wind', 'Nullifying Orb', 'Bone Plating'],
      },
      {
        labelAr: 'الصف الثالث',
        labelEn: 'Row 3',
        runes: ['Overgrowth', 'Revitalize', 'Perseverance'],
      },
    ],
  },
  {
    id: 'sorcery',
    nameAr: 'السحر',
    nameEn: 'Sorcery',
    descAr: 'أطلق الدمار: تقوية المهارات والتحكم في الموارد — مناسبة للسحرة.',
    descEn: 'Unleash destruction: empowered abilities and resource manipulation - for mages.',
    color: '#60a5fa',
    icon: '/runes/trees/sorcery.png',
    slots: [
      {
        labelAr: 'الصف الأول',
        labelEn: 'Row 1',
        runes: ['Axiom Arcanist', 'Manaflow Band', 'Botanist', 'Hexflash'],
      },
      {
        labelAr: 'الصف الثاني',
        labelEn: 'Row 2',
        runes: ['Transcendence', 'Celerity', 'Absolute Focus'],
      },
      {
        labelAr: 'الصف الثالث',
        labelEn: 'Row 3',
        runes: ['Scorch', 'Nimbus Cloak', 'Gathering Storm', 'Ixtali Seedjar'],
      },
    ],
  },
];

/**
 * Which Wild Rift champions use each rune, keyed by wrRuneMatchKey(name).
 * Derived from the live champion builds already shipped with the site.
 */
export function getWrRuneChampionMap(): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const entry of getWildRiftRunesCatalog()) {
    const key = wrRuneMatchKey(entry.name);
    const list = map[key] || (map[key] = []);
    for (const champId of entry.champions) {
      if (!list.includes(champId)) list.push(champId);
    }
  }
  return map;
}
