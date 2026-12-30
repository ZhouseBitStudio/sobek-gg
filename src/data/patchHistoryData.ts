import { WILD_RIFT_IMAGES } from './wildRiftImages';
import { LOL_CHAMPION_DATA, type LiveChampionData } from './championLiveData';

// Exact official Wild Rift champion slugs pulled from wildrift.leagueoflegends.com/en-us/champions/
export const WILD_RIFT_OFFICIAL_SLUGS = new Set<string>([
  'aatrox', 'ahri', 'akali', 'akshan', 'alistar', 'ambessa', 'amumu', 'annie', 'ashe',
  'aurelion-sol', 'aurora', 'bard', 'blitzcrank', 'brand', 'braum', 'caitlyn', 'camille',
  'chogath', 'corki', 'darius', 'diana', 'draven', 'dr-mundo', 'ekko', 'evelynn', 'ezreal',
  'fiddlesticks', 'fiora', 'fizz', 'galio', 'garen', 'gnar', 'gragas', 'graves', 'gwen',
  'hecarim', 'heimerdinger', 'hwei', 'irelia', 'janna', 'jarvan-iv', 'jax', 'jayce', 'jhin',
  'jinx', 'kaisa', 'kalista', 'karma', 'kassadin', 'katarina', 'kayle', 'kayn', 'kennen',
  'khazix', 'kindred', 'kogmaw', 'ksante', 'lee-sin', 'leona', 'lillia', 'lissandra',
  'lucian', 'lulu', 'lux', 'malphite', 'maokai', 'master-yi', 'mel', 'milio',
  'miss-fortune', 'mordekaiser', 'morgana', 'nami', 'nasus', 'nautilus', 'nidalee', 'nilah',
  'nocturne', 'norra', 'nunu-and-willump', 'olaf', 'orianna', 'ornn', 'pantheon', 'poppy',
  'pyke', 'rakan', 'rammus', 'reksai', 'rell', 'renekton', 'rengar', 'riven', 'rumble',
  'ryze', 'samira', 'senna', 'seraphine', 'sett', 'shen', 'shyvana', 'singed', 'sion',
  'sivir', 'skarner', 'smolder', 'sona', 'soraka', 'swain', 'sylas', 'syndra', 'taliyah',
  'talon', 'teemo', 'thresh', 'tristana', 'tryndamere', 'twisted-fate', 'twitch', 'urgot',
  'varus', 'vayne', 'veigar', 'velkoz', 'vex', 'vi', 'viego', 'viktor', 'vladimir',
  'volibear', 'warwick', 'wukong', 'xayah', 'xin-zhao', 'yasuo', 'yone', 'yunara',
  'yuumi', 'zed', 'zeri', 'ziggs', 'zilean', 'zoe', 'zyra',
]);

const DDRAGON_TO_WR_SLUG: Record<string, string> = {
  AurelionSol: 'aurelion-sol',
  DrMundo: 'dr-mundo',
  JarvanIV: 'jarvan-iv',
  LeeSin: 'lee-sin',
  MasterYi: 'master-yi',
  MissFortune: 'miss-fortune',
  MonkeyKing: 'wukong',
  Nunu: 'nunu-and-willump',
  TwistedFate: 'twisted-fate',
  XinZhao: 'xin-zhao',
  Kaisa: 'kaisa',
  Khazix: 'khazix',
  KogMaw: 'kogmaw',
  KSante: 'ksante',
  RekSai: 'reksai',
  Velkoz: 'velkoz',
  Chogath: 'chogath',
};

export function isChampionInWildRift(champId: string): boolean {
  const slug = DDRAGON_TO_WR_SLUG[champId] || champId.toLowerCase();
  return WILD_RIFT_OFFICIAL_SLUGS.has(slug);
}

export function getWildRiftOfficialImage(champId: string): string | null {
  const slug = DDRAGON_TO_WR_SLUG[champId] || champId.toLowerCase();
  return WILD_RIFT_IMAGES[slug] || null;
}

export interface PatchChangeEntry {
  name: string;
  kind: 'buff' | 'nerf' | 'adjust';
  champId?: string;
  itemId?: string;
  itemSlug?: string;
  detailsAr: string[];
  detailsEn: string[];
}

export interface PatchHighlight {
  titleAr: string;
  titleEn: string;
  textAr: string;
  textEn: string;
  champIds?: string[];
}

export interface PatchEvent {
  id: string;
  game: 'lol-pc' | 'wild-rift' | 'valorant';
  patch: string;
  sourceUrl?: string;
  date: string;
  seasonAr: string;
  seasonEn: string;
  headlineAr: string;
  headlineEn: string;
  bannerNoteAr?: string;
  bannerNoteEn?: string;
  champions?: PatchChangeEntry[];
  items?: PatchChangeEntry[];
  highlights?: PatchHighlight[];
  addedAr: string[];
  addedEn: string[];
  removedOrChangedAr: string[];
  removedOrChangedEn: string[];
}

export interface ChampionReleaseMeta {
  lolReleaseDate: string;
  lolReleasePatch: string;
  wrReleaseDate?: string;
  wrReleasePatch?: string;
  inWildRift: boolean;
  recentPatchStatus?: 'BUFF' | 'NERF' | 'ADJUST' | 'NEW' | 'REWORK';
  recentPatchNoteAr?: string;
  recentPatchNoteEn?: string;
}

export interface ValorantReleaseMeta {
  releaseEpisode: string;
  releaseDate: string;
  sourceUrl?: string;
  recentPatchStatus?: 'BUFF' | 'NERF' | 'ADJUST' | 'NEW';
  recentPatchNoteAr?: string;
  recentPatchNoteEn?: string;
}

export const PATCH_TIMELINE: PatchEvent[] = [
  {
    id: 'wr-7-3i',
    game: 'wild-rift',
    patch: '7.3i',
    date: '23 ديسمبر 2026',
    seasonAr: 'وايلد ريفت 7.3',
    seasonEn: 'Wild Rift 7.3',
    headlineAr: 'تحديث التوازن 7.3i: تعديل 8 أبطال وإضعاف Stormsurge وRadiant Virtue وKnight\'s Vow',
    headlineEn: 'Patch 7.3i balance update: 8 champion changes and nerfs to Stormsurge, Radiant Virtue, and Knight\'s Vow',
    champions: [
      {
        name: 'Kayle',
        kind: 'buff',
        champId: 'Kayle',
        detailsAr: ['القدرة الكامنة: مدى الهجوم من مستوى 5: 525 ← 550', 'من مستوى 13: 575 ← 600'],
        detailsEn: ['Passive: Attack range at level 5: 525 → 550', 'At level 13: 575 → 600'],
      },
      {
        name: 'Milio',
        kind: 'buff',
        champId: 'Milio',
        detailsAr: ['المهارة 3: نسبة AP في الدرع 30% ← 40%'],
        detailsEn: ['Skill 3: Shield AP ratio 30% → 40%'],
      },
      {
        name: 'Ziggs',
        kind: 'buff',
        champId: 'Ziggs',
        detailsAr: ['نمو Armor لكل مستوى: 4 ← 5'],
        detailsEn: ['Armor growth per level: 4 → 5'],
      },
      {
        name: 'Seraphine',
        kind: 'buff',
        champId: 'Seraphine',
        detailsAr: [
          'المهارة 1: الضرر 60/75/90/105 (+45% AP) ← 60/85/110/135 (+45% AP)',
          'المهارة 1: مدة الانتظار 11/9/7/5 ← 9/8/7/6 ثوانٍ',
          'المهارة 3: مدة الإبطاء 1 ← 1.2 ثانية',
        ],
        detailsEn: [
          'Skill 1: Damage 60/75/90/105 (+45% AP) → 60/85/110/135 (+45% AP)',
          'Skill 1: Cooldown 11/9/7/5s → 9/8/7/6s',
          'Skill 3: Slow duration 1s → 1.2s',
        ],
      },
      {
        name: 'Alistar',
        kind: 'buff',
        champId: 'Alistar',
        detailsAr: [
          'سرعة الحركة: 3.4 ← 3.45',
          'القدرة الكامنة: علاجه لنفسه 27–160 ← 30–226',
          'القدرة الكامنة: علاج الحلفاء 54–320 ← 45–339 حسب المستوى',
        ],
        detailsEn: [
          'Move Speed: 3.4 → 3.45',
          'Passive: Self-heal 27–160 → 30–226',
          'Passive: Ally heal 54–320 → 45–339 by level',
        ],
      },
      {
        name: 'Diana',
        kind: 'buff',
        champId: 'Diana',
        detailsAr: ['المهارة 2: الدرع الأساسي 50/70/90/110 ← 50/80/110/140'],
        detailsEn: ['Skill 2: Base shield 50/70/90/110 → 50/80/110/140'],
      },
      {
        name: 'Ezreal',
        kind: 'adjust',
        champId: 'Ezreal',
        detailsAr: [
          'المهارة 1: النسبة +135% AD / +30% AP ← +125% AD / +40% AP',
          'المهارة 2: مدة الانتظار 10 ← 7 ثوانٍ',
          'المهارة 2: النسبة +60% Bonus AD / +75–90% AP ← +85% Bonus AD / +90% AP',
        ],
        detailsEn: [
          'Skill 1: Ratio +135% AD / +30% AP → +125% AD / +40% AP',
          'Skill 2: Cooldown 10s → 7s',
          'Skill 2: Ratio +60% bonus AD / +75–90% AP → +85% bonus AD / +90% AP',
        ],
      },
      {
        name: 'Fizz',
        kind: 'nerf',
        champId: 'Fizz',
        detailsAr: ['القدرة الكامنة: الضرر على الوحوش 100% ← 85% (إضعاف للغابة)'],
        detailsEn: ['Passive: Monster damage 100% → 85% (jungle nerf)'],
      },
    ],
    items: [
      {
        name: 'Stormsurge',
        kind: 'nerf',
        itemId: 'stormsurge',
        itemSlug: 'stormsurge',
        detailsAr: ['السعر: 2800 ← 2900 ذهب'],
        detailsEn: ['Cost: 2800 → 2900 gold'],
      },
      {
        name: 'Radiant Virtue',
        kind: 'nerf',
        itemId: 'radiant-virtue',
        itemSlug: 'radiant-virtue',
        detailsAr: ['العلاج كل ثانية: 2.5% ← 2% من أقصى صحة'],
        detailsEn: ['Heal per second: 2.5% → 2% max Health'],
      },
      {
        name: "Knight's Vow",
        kind: 'nerf',
        itemId: 'knights-vow',
        itemSlug: 'knights-vow',
        detailsAr: ['الضرر المتحول من الحليف: 12% ← 10%'],
        detailsEn: ['Damage redirected from ally: 12% → 10%'],
      },
    ],
    addedAr: [
      'Kayle (تعزيز): مدى هجوم القدرة الكامنة من مستوى 5: 525 ← 550، ومن مستوى 13: 575 ← 600.',
      'Milio (تعزيز): نسبة AP في درع المهارة 3: 30% ← 40%.',
      'Ziggs (تعزيز): نمو Armor لكل مستوى 4 ← 5.',
      'Seraphine (تعزيز مع ملاحظة): ضرر المهارة 1: 60/75/90/105 (+45% AP) ← 60/85/110/135 (+45% AP)، ومدة الانتظار 11/9/7/5 ← 9/8/7/6 ثوانٍ؛ مدة إبطاء المهارة 3: 1 ← 1.2 ثانية.',
      'Alistar (تعزيز مع ملاحظة): سرعة الحركة 3.4 ← 3.45؛ علاج القدرة الكامنة لنفسه 27–160 ← 30–226، وعلاج الحلفاء 54–320 ← 45–339 حسب المستوى.',
      'Diana (تعزيز): الدرع الأساسي للمهارة 2: 50/70/90/110 ← 50/80/110/140.',
      'Ezreal (تعديل): نسبة المهارة 1: +135% AD / +30% AP ← +125% AD / +40% AP؛ مدة انتظار المهارة 2: 10 ← 7 ثوانٍ والنسبة +60% Bonus AD / +75–90% AP ← +85% Bonus AD / +90% AP.',
    ],
    addedEn: [
      'Kayle (Buff): Passive attack range at level 5: 525 → 550; at level 13: 575 → 600.',
      'Milio (Buff): Skill 3 shield AP ratio 30% → 40%.',
      'Ziggs (Buff): Armor growth per level 4 → 5.',
      'Seraphine (Buff/Adjust): Skill 1 damage 60/75/90/105 (+45% AP) → 60/85/110/135 (+45% AP), cooldown 11/9/7/5s → 9/8/7/6s; Skill 3 slow duration 1s → 1.2s.',
      'Alistar (Buff/Adjust): Move Speed 3.4 → 3.45; Passive self-heal 27–160 → 30–226 and ally heal 54–320 → 45–339 by level.',
      'Diana (Buff): Skill 2 base shield 50/70/90/110 → 50/80/110/140.',
      'Ezreal (Adjust): Skill 1 ratio +135% AD / +30% AP → +125% AD / +40% AP; Skill 2 cooldown 10s → 7s and ratio +60% bonus AD / +75–90% AP → +85% bonus AD / +90% AP.',
    ],
    removedOrChangedAr: [
      'Fizz (إضعاف للغابة): ضرر القدرة الكامنة على الوحوش 100% ← 85%.',
      'Stormsurge (إضعاف): ارتفع السعر من 2800 ← 2900 ذهب.',
      'Radiant Virtue (إضعاف): العلاج كل ثانية 2.5% ← 2% من أقصى صحة.',
      'Knight\'s Vow (إضعاف): الضرر المحوّل من الحليف 12% ← 10%.',
    ],
    removedOrChangedEn: [
      'Fizz (Jungle Nerf): Passive monster damage 100% → 85%.',
      'Stormsurge (Nerf): Cost increased from 2800 → 2900 gold.',
      'Radiant Virtue (Nerf): Heal per second reduced from 2.5% → 2% max Health.',
      'Knight\'s Vow (Nerf): Damage redirected reduced from 12% → 10%.',
    ],
  },
  {
    id: 'wr-8-0',
    game: 'wild-rift',
    patch: '8.0',
    sourceUrl: 'https://wildrift.leagueoflegends.com/en-us/news/game-updates/wild-rift-patch-8-0-treasure-mall-launch/',
    date: 'ديسمبر 2026',
    seasonAr: 'موسم وايلد 8.0',
    seasonEn: 'Wild Rift 8.0',
    headlineAr: 'تحديث 8.0: إطلاق «سوق الكنوز» ونظام جوائز جديد مع مظهر نادر مجاني كل شهر',
    headlineEn: 'Patch 8.0: Treasure Mall launch, a new reward track, and a free Rare skin every month',
    addedAr: [
      'يجمع «سوق الكنوز» الأنشطة اليومية والمهام الأسبوعية والجوائز الشهرية في مكان واحد بدلًا من تفرقها عبر أنظمة مختلفة.',
      'مسار جوائز شهري جديد يمنح مظهرًا نادرًا (Rare) مجانيًا في نهايته، مع جوائز عند المحطات البارزة على طول المسار.',
      'عملة جديدة تُسمى «عملة الحظ» (Fortune Coin) تُكتسب من الأنشطة وصناديق البراميل وتُصرف في متجر الاسترداد.',
      'صناديق براميل تحتوي على العملة الجديدة، وقد تضم أيضًا عناصر تجميلية قديمة أو ألوانًا للمظهر الشهري.',
      'متجر استرداد محدّث بخيارات أكثر مرونة ومحتوى يتجدد مع الوقت.',
      'ستُتاح المظاهر الشهرية السابقة للاستبدال من المتجر في وقت لاحق لمن فاته أحد الأشهر.',
    ],
    addedEn: [
      'Treasure Mall brings daily activities, weekly missions and monthly rewards into one place instead of separate systems.',
      'A new monthly reward track with a free Rare skin at the end and milestone rewards along the way.',
      'Fortune Coin, a new currency earned from activities and barrel chests and spent in the redemption shop.',
      'Barrel chests contain the new currency and may also include past cosmetics or chromas for the monthly skin.',
      'A refreshed redemption shop with more flexible choices and rotating content.',
      'Previously featured monthly skins will be redeemable from the shop later on.',
    ],
    removedOrChangedAr: [
      'يحصل نظام «الأساطير المجموعة» على تصميم جديد ونظام جوائز أبسط وأوضح.',
      'تتحول الجوائز غير المستلمة من النظام القديم تلقائيًا وفق قواعده الأصلية، وتبقى الجواهر المبهرة متاحة مؤقتًا ثم تتحول تلقائيًا إلى عملات الحظ في يوليو 2027.',
      'للعملة الجديدة تاريخ صلاحية، ويصرف النظام الرصيد الأقرب للانتهاء أولًا، مع إرسال تنبيهات قبل مسح أي رصيد متبقٍ.',
      'ستُنشر التفاصيل النهائية للتحويل وعروض المتجر في ملاحظات التحديث.',
    ],
    removedOrChangedEn: [
      'Collected Legends gets a new look and a simpler rewards system.',
      'Unclaimed rewards from the old system are auto-claimed and converted under its original rules; Wondrous Gems stay usable for a limited time and convert to Fortune Coins in July 2027.',
      'The new currency expires, the system spends the closest-to-expiry balance first, and reminders are sent before any remaining balance is cleared.',
      'Final conversion details and shop offerings will be shared in the patch notes.',
    ],
  },
  {
    id: 'lol-26-24',
    game: 'lol-pc',
    patch: '26.24',
    date: '9 ديسمبر 2026',
    seasonAr: 'الموسم 16 (آخر تحديث في 2026)',
    seasonEn: 'Season 16 (Final 2026 Patch)',
    headlineAr: 'تحديث 26.24 كاملًا: 17 بطلًا (بينهم Ivern)، وIceborn Gauntlet، ونهاية الموسم 3 يوم 6 يناير',
    headlineEn: 'Full Patch 26.24: 17 champions (including Ivern), Iceborn Gauntlet, and Season 3 ending Jan 6',
    bannerNoteAr: 'تنبيه اللعب التنافسي: ينتهي الموسم الثالث (Season 3) لعام 2026 يوم 2027-01-06 الساعة 23:59 بتوقيت الخادم — ويصدر التحديث 27.01 يوم 2027-01-06 والتحديث 27.02 يوم 2027-01-26.',
    bannerNoteEn: 'Ranked notice: 2026 Season 3 ends 2027-01-06 at 23:59 local server time — Patch 27.01 lands 2027-01-06 and 27.02 on 2027-01-26.',
    champions: [
      {
        name: 'Akshan',
        kind: 'buff',
        champId: 'Akshan',
        detailsAr: ['E: الضرر 8–40 (+25% AD) ← 12–48', 'E: تأثيرات On-Hit من 25% ← 30% (وإصلاح Hurricane)', 'R: تطبّق الطلقات On-Hit بنسبة 30%'],
        detailsEn: ['E: Damage 8–40 (+25% AD) → 12–48', 'E: On-Hit 25% → 30% (Hurricane fix)', 'R: Shots now apply On-Hit at 30%'],
      },
      {
        name: 'Ivern',
        kind: 'adjust',
        champId: 'Ivern',
        detailsAr: ['Q: نسبة AP من 70% ← 80%', 'W: ضرر On-Hit من 20/27.5/35/42.5/50 (+20% AP) ← 20/30/40/50/60 (+30% AP)', 'E: الدرع 75–235 (+50% AP) ← 75–215 (+60% AP)'],
        detailsEn: ['Q: AP ratio 70% → 80%', 'W: On-Hit 20/27.5/35/42.5/50 (+20% AP) → 20/30/40/50/60 (+30% AP)', 'E: Shield 75–235 (+50% AP) → 75–215 (+60% AP)'],
      },
      {
        name: 'Kennen',
        kind: 'buff',
        champId: 'Kennen',
        detailsAr: ['E: مدة سرعة الهجوم 4 ← 5 ثوانٍ والزيادة 50–90% ← 50–110%', 'R: الضربة 40/80/120 ← 50/85/120 (أقصى ضرر 300/600/900 ← 375/637.5/900)'],
        detailsEn: ['E: AS duration 4s → 5s and bonus 50–90% → 50–110%', 'R: Bolt 40/80/120 → 50/85/120 (max 300/600/900 → 375/637.5/900)'],
      },
      {
        name: 'Neeko',
        kind: 'buff',
        champId: 'Neeko',
        detailsAr: ['سرعة الهجوم الأساسية: 0.67 ← 0.7', 'W: أصبح ضرر On-Hit يضيف +30% Bonus AD', 'E: أقل مدة تثبيت 0.7–1.5 ← 0.9–1.7 ثانية'],
        detailsEn: ['Base AS ratio: 0.67 → 0.7', 'W: On-Hit adds +30% bonus AD', 'E: Minimum root 0.7–1.5s → 0.9–1.7s'],
      },
      {
        name: 'Nocturne',
        kind: 'buff',
        champId: 'Nocturne',
        detailsAr: ['نمو AD: 2.6 ← 3', 'نمو Armor: 4.2 ← 4.6 | MR: 1.55 ← 2.05'],
        detailsEn: ['AD growth: 2.6 → 3', 'Armor growth: 4.2 → 4.6 | MR: 1.55 → 2.05'],
      },
      {
        name: 'Rumble',
        kind: 'buff',
        champId: 'Rumble',
        detailsAr: ['R: نسبة AP لكل 0.25 ثانية 10% ← 12%', 'أقصى ضرر: 200% ← 240% AP'],
        detailsEn: ['R: AP ratio per 0.25s 10% → 12%', 'Max ratio: 200% → 240% AP'],
      },
      {
        name: 'Ryze',
        kind: 'buff',
        champId: 'Ryze',
        detailsAr: ['Q: نسبة AP من 55% ← 60%', 'E: نسبة AP من 50% ← 60%'],
        detailsEn: ['Q: AP ratio 55% → 60%', 'E: AP ratio 50% → 60%'],
      },
      {
        name: 'Vayne',
        kind: 'buff',
        champId: 'Vayne',
        detailsAr: ['Q: الضرر الإضافي 75–115% AD ← 85–125% AD'],
        detailsEn: ['Q: Bonus damage 75–115% AD → 85–125% AD'],
      },
      {
        name: 'Ziggs',
        kind: 'adjust',
        champId: 'Ziggs',
        detailsAr: ['المانا الأساسية: 480 (+23.5/مستوى) ← 420 (+40/مستوى)', 'W: الضرر الأساسي 70–210 ← 70–250'],
        detailsEn: ['Base Mana: 480 (+23.5/lvl) → 420 (+40/lvl)', 'W: Base damage 70–210 → 70–250'],
      },
      {
        name: 'Briar',
        kind: 'nerf',
        champId: 'Briar',
        detailsAr: ['Q: نسبة Bonus AD من 80% ← 60%', 'E: الحائط 140–440 (+240%) ← 120–380 (+200%)، الأقصى 220–660 (+340%) ← 200–600 (+300%)'],
        detailsEn: ['Q: Bonus AD ratio 80% → 60%', 'E: Wall slam 140–440 (+240%) → 120–380 (+200%), max 220–660 (+340%) → 200–600 (+300%)'],
      },
      {
        name: 'Darius',
        kind: 'nerf',
        champId: 'Darius',
        detailsAr: ['القدرة الكامنة: Bonus AD لكل تكدس 30% ← 25%', 'الحد الأقصى: 150% ← 125% Bonus AD'],
        detailsEn: ['Passive: Bonus AD per stack 30% → 25%', 'Max: 150% → 125% bonus AD'],
      },
      {
        name: 'Ekko',
        kind: 'nerf',
        champId: 'Ekko',
        detailsAr: ['نمو المانا: 70 ← 60/مستوى', 'تجديد الصحة: 9 ← 8 كل 5 ثوانٍ'],
        detailsEn: ['Mana growth: 70 → 60/lvl', 'Base HP regen: 9 → 8 per 5s'],
      },
      {
        name: "Kai'Sa",
        kind: 'nerf',
        champId: 'Kaisa',
        detailsAr: ['Q: الصاروخ 40–100 (+20% AP) ← 35–95 (+15% AP)', 'أقصى هدف واحد: 90–225 ← 78.75–213.75 (وبعد التطوير 150–375 ← 131.25–356.25)'],
        detailsEn: ['Q: Missile 40–100 (+20% AP) → 35–95 (+15% AP)', 'Single-target max: 90–225 → 78.75–213.75 (evolved 150–375 → 131.25–356.25)'],
      },
      {
        name: 'Leona',
        kind: 'nerf',
        champId: 'Leona',
        detailsAr: ['Armor الأساسي: 43 ← 38'],
        detailsEn: ['Base Armor: 43 → 38'],
      },
      {
        name: 'Shaco',
        kind: 'adjust',
        champId: 'Shaco',
        detailsAr: ['القدرة الكامنة: 15–50 (+10% AP) ← 15–30 (+10% AP +10% Bonus AD)', 'W: نسبة AP 12% ← 10% متعدد و18% ← 15% هدف واحد'],
        detailsEn: ['Passive: 15–50 (+10% AP) → 15–30 (+10% AP +10% bonus AD)', 'W: AP ratio 12% → 10% AoE and 18% → 15% single-target'],
      },
      {
        name: 'Wukong',
        kind: 'nerf',
        champId: 'MonkeyKing',
        detailsAr: ['W: ضرر النسخة 40–60% ← 35–55%', 'R: مدة الانتظار 130/110/90 ← 130/120/110 ثانية'],
        detailsEn: ['W: Clone damage 40–60% → 35–55%', 'R: Cooldown 130/110/90s → 130/120/110s'],
      },
      {
        name: 'Xayah',
        kind: 'nerf',
        champId: 'Xayah',
        detailsAr: ['نمو AD: 3.5 ← 3/مستوى'],
        detailsEn: ['AD growth: 3.5 → 3/lvl'],
      },
    ],
    items: [
      {
        name: 'Iceborn Gauntlet',
        kind: 'buff',
        itemId: '6662',
        itemSlug: 'iceborngauntlet',
        detailsAr: ['Ability Haste: 15 ← 20 (بدون أي تغيير على الرونز)'],
        detailsEn: ['Ability Haste: 15 → 20 (zero rune changes)'],
      },
    ],
    highlights: [
      {
        titleAr: 'المظاهر الجديدة (9 ديسمبر 2026)',
        titleEn: 'New Skins (Dec 9, 2026)',
        textAr: 'Santa Yorick — Snow Day Volibear — Victorious Riven — Winter Wonder Nami',
        textEn: 'Santa Yorick — Snow Day Volibear — Victorious Riven — Winter Wonder Nami',
        champIds: ['Yorick', 'Volibear', 'Riven', 'Nami'],
      },
      {
        titleAr: 'ARAM: Mayhem',
        titleEn: 'ARAM: Mayhem',
        textAr: 'تحديث 9 تعزيزات (Hands Off The Talent وBrass Blast وUpgrade Sundered Sky وإضعاف Ultra Hydra وTake \'em Down وTitan\'s Resolve وBig Shot وإضافة One-Hit Wonder وإعادة تصميم Surge Field) إضافةً إلى 20 إصلاح أخطاء.',
        textEn: '9 augment updates (Hands Off The Talent, Brass Blast, Upgrade Sundered Sky, Ultra Hydra nerf, Take \'em Down, Titan\'s Resolve, Big Shot, new One-Hit Wonder, reworked Surge Field) + 20 bug fixes.',
      },
      {
        titleAr: 'League Classic (آخر تحديث)',
        titleEn: 'League Classic (Final Patch)',
        textAr: 'تحديث Urgot (سرعة الضربة 1300 ← 1600، ودرع W، ومدة انتظار R وتكلفتها) إضافةً إلى إصلاحات Aatrox وFizz وWukong.',
        textEn: 'Urgot update (missile speed 1300 → 1600, W shield, R cooldown & cost) plus Aatrox, Fizz, and Wukong fixes.',
        champIds: ['Urgot', 'Aatrox', 'Fizz', 'MonkeyKing'],
      },
      {
        titleAr: 'الأنظمة واللعب التنافسي',
        titleEn: 'Systems & Ranked',
        textAr: 'توقف نقل الخوادم مؤقتًا قبل نهاية الموسم، وتعرض إطارات التحميل الأعلى بين تصنيفك الحالي ونهاية موسم 2026، وتُضبط المحادثة الافتراضية للحسابات الجديدة على Everyone.',
        textEn: 'Server transfers pause before season end, loading borders show the higher of current vs 2026 end rank, and new-account chat defaults to Everyone.',
      },
    ],
    addedAr: [
      'تنبيه اللعب التنافسي: ينتهي الموسم الثالث (Season 3) لعام 2026 يوم 2027-01-06 الساعة 23:59 بتوقيت الخادم؛ ويصدر التحديث 27.01 يوم 2027-01-06 والتحديث 27.02 يوم 2027-01-26.',
      'Akshan (تعزيز): ضرر E: 8–40 (+25% AD) ← 12–48 مع On-Hit من 25% ← 30% (وإصلاح Hurricane)؛ تطبّق طلقات R تأثير On-Hit بنسبة 30%.',
      'Ivern (تعديل): نسبة AP في Q: 70% ← 80%؛ ضرر On-Hit في W: 20/27.5/35/42.5/50 (+20% AP) ← 20/30/40/50/60 (+30% AP)؛ درع E: 75–235 (+50% AP) ← 75–215 (+60% AP).',
      'Kennen (تعزيز): مدة سرعة الهجوم في E: 4 ← 5 ثوانٍ والزيادة 50–90% ← 50–110%؛ ضرر ضربة R: 40/80/120 ← 50/85/120 (أقصى ضرر 300/600/900 ← 375/637.5/900).',
      'Neeko (تعزيز): سرعة الهجوم الأساسية 0.67 ← 0.7؛ أصبح ضرر On-Hit في W يضيف +30% Bonus AD؛ أقل مدة تثبيت في E: 0.7–1.5 ← 0.9–1.7 ثانية.',
      'Nocturne (تعزيز): نمو AD: 2.6 ← 3 | Armor: 4.2 ← 4.6 | MR: 1.55 ← 2.05.',
      'Rumble (تعزيز): نسبة AP لكل 0.25 ثانية في R: 10% ← 12% (أقصى ضرر 200% ← 240% AP).',
      'Ryze (تعزيز): نسبة AP في Q: 55% ← 60%؛ نسبة AP في E: 50% ← 60%.',
      'Vayne (تعزيز): الضرر الإضافي في Q: 75–115% AD ← 85–125% AD.',
      'Ziggs (تعديل): المانا الأساسية 480 (+23.5/مستوى) ← 420 (+40/مستوى)؛ الضرر الأساسي في W: 70–210 ← 70–250.',
      'Iceborn Gauntlet (تعزيز): تقليل مدة انتظار القدرات (Ability Haste) من 15 ← 20 (دون أي تغيير على الرونز).',
      'المظاهر (9 ديسمبر 2026): Santa Yorick وSnow Day Volibear وVictorious Riven وWinter Wonder Nami.',
    ],
    addedEn: [
      'Ranked notice: 2026 Season 3 ends 2027-01-06 at 23:59 local server time; Patch 27.01 lands 2027-01-06 and 27.02 on 2027-01-26.',
      'Akshan (Buff): E damage 8–40 (+25% AD) → 12–48 and On-Hit 25% → 30% (Hurricane fix); R shots now apply On-Hit at 30%.',
      'Ivern (Adjust): Q AP ratio 70% → 80%; W On-Hit 20/27.5/35/42.5/50 (+20% AP) → 20/30/40/50/60 (+30% AP); E shield 75–235 (+50% AP) → 75–215 (+60% AP).',
      'Kennen (Buff): E AS duration 4s → 5s and bonus 50–90% → 50–110%; R bolt 40/80/120 → 50/85/120 (max 300/600/900 → 375/637.5/900).',
      'Neeko (Buff): Base AS ratio 0.67 → 0.7; W On-Hit adds +30% bonus AD; E minimum root 0.7–1.5s → 0.9–1.7s.',
      'Nocturne (Buff): AD growth 2.6 → 3 | Armor growth 4.2 → 4.6 | MR growth 1.55 → 2.05.',
      'Rumble (Buff): R AP ratio per 0.25s 10% → 12% (max 200% → 240% AP).',
      'Ryze (Buff): Q AP ratio 55% → 60%; E AP ratio 50% → 60%.',
      'Vayne (Buff): Q bonus damage 75–115% AD → 85–125% AD.',
      'Ziggs (Adjust): Base Mana 480 (+23.5/lvl) → 420 (+40/lvl); W base damage 70–210 → 70–250.',
      'Iceborn Gauntlet (Buff): Ability Haste 15 → 20 (zero rune changes).',
      'Skins (Dec 9, 2026): Santa Yorick, Snow Day Volibear, Victorious Riven, Winter Wonder Nami.',
    ],
    removedOrChangedAr: [
      'Briar (إضعاف): نسبة Bonus AD في Q: 80% ← 60%؛ ضرر الجدار في E: 140–440 (+240% Bonus AD) ← 120–380 (+200%) وأقصى ضرر 220–660 (+340%) ← 200–600 (+300%).',
      'Darius (إضعاف): Bonus AD للقدرة الكامنة لكل تكدس 30% ← 25% (الحد الأقصى 150% ← 125%).',
      'Ekko (إضعاف): نمو المانا 70 ← 60/مستوى؛ تجديد الصحة 9 ← 8 كل 5 ثوانٍ.',
      'Kai\'Sa (إضعاف): ضرر Q: 40–100 (+20% AP) ← 35–95 (+15% AP)؛ أقصى ضرر لهدف واحد قبل التطوير 90–225 ← 78.75–213.75 وبعده 150–375 ← 131.25–356.25.',
      'Leona (إضعاف): الدروع الأساسية 43 ← 38.',
      'Shaco (تعديل): القدرة الكامنة 15–50 (+10% AP) ← 15–30 (+10% AP +10% Bonus AD)؛ نسبة AP في W: 12% ← 10% متعدد و18% ← 15% لهدف واحد.',
      'Wukong (إضعاف): ضرر النسخة في W: 40–60% ← 35–55%؛ مدة انتظار R: 130/110/90 ← 130/120/110 ثانية.',
      'Xayah (إضعاف): نمو AD: 3.5 ← 3/مستوى.',
      'ARAM Mayhem: تحديث 9 تعزيزات (Hands Off The Talent وBrass Blast وSundered Sky وإضعاف Ultra Hydra وTake \'em Down وTitan\'s Resolve وBig Shot وإضافة One-Hit Wonder وإعادة تصميم Surge Field) إضافةً إلى 20 إصلاح أخطاء.',
      'League Classic (آخر تحديث): تحديث Urgot (سرعة الضربة 1300 ← 1600، ودرع W، ومدة انتظار R وتكلفتها) وإصلاحات Aatrox وFizz وWukong.',
      'الأنظمة واللعب التنافسي: توقف نقل الخوادم مؤقتًا قبل نهاية الموسم، وتعرض إطارات التحميل الأعلى بين تصنيفك الحالي ونهاية موسم 2026، وتُضبط المحادثة الافتراضية للحسابات الجديدة على Everyone.',
    ],
    removedOrChangedEn: [
      'Briar (Nerf): Q bonus AD ratio 80% → 60%; E wall slam 140–440 (+240% bonus AD) → 120–380 (+200%) and max 220–660 (+340%) → 200–600 (+300%).',
      'Darius (Nerf): Passive bonus AD per stack 30% → 25% (max 150% → 125%).',
      'Ekko (Nerf): Mana growth 70 → 60/lvl; base HP regen 9 → 8 per 5s.',
      'Kai\'Sa (Nerf): Q missile 40–100 (+20% AP) → 35–95 (+15% AP); single-target max pre-evolve 90–225 → 78.75–213.75, evolved 150–375 → 131.25–356.25.',
      'Leona (Nerf): Base Armor 43 → 38.',
      'Shaco (Adjust): Passive 15–50 (+10% AP) → 15–30 (+10% AP +10% bonus AD); W AP ratio 12% → 10% AoE and 18% → 15% single-target.',
      'Wukong (Nerf): W clone damage 40–60% → 35–55%; R cooldown 130/110/90s → 130/120/110s.',
      'Xayah (Nerf): AD growth 3.5 → 3/lvl.',
      'ARAM Mayhem: 9 augment updates (Hands Off The Talent, Brass Blast, Upgrade Sundered Sky, Ultra Hydra nerf, Take \'em Down, Titan\'s Resolve, Big Shot, new One-Hit Wonder, reworked Surge Field) + 20 bug fixes.',
      'League Classic (final patch): Urgot updates (missile speed 1300 → 1600, W shield, R cooldown & cost) plus Aatrox, Fizz, and Wukong fixes.',
      'Systems & Ranked: Server transfers pause before season end, loading borders show the higher of current vs 2026 end rank, and new-account chat defaults to Everyone.',
    ],
  },
  {
    id: 'wr-7-3h',
    game: 'wild-rift',
    patch: '7.3h',
    sourceUrl: 'https://wildrift.leagueoflegends.com/en-us/news/game-updates/wild-rift-patch-notes-7-3h/',
    date: 'ديسمبر 2026',
    seasonAr: 'وايلد ريفت 7.3',
    seasonEn: 'Wild Rift 7.3',
    headlineAr: 'توازن الأبطال والأدوات وتعديل تعويذة الانتقال الآني',
    headlineEn: 'Champion and item balance; Teleport adjustment',
    champions: [
      { name: 'Tryndamere', kind: 'buff', champId: 'Tryndamere', detailsAr: ['تعديلات تحسين في 7.3h'], detailsEn: ['Buffed in 7.3h'] },
      { name: 'Fizz', kind: 'buff', champId: 'Fizz', detailsAr: ['تحسينات على الدروع والمهارة 2 والقدرة القصوى'], detailsEn: ['Armor, Skill 2, and Ult buffs'] },
      { name: 'Viego', kind: 'buff', champId: 'Viego', detailsAr: ['تعديلات تحسين في 7.3h'], detailsEn: ['Buffed in 7.3h'] },
      { name: 'Lulu', kind: 'buff', champId: 'Lulu', detailsAr: ['تعديلات تحسين في 7.3h'], detailsEn: ['Buffed in 7.3h'] },
      { name: 'Yunara', kind: 'buff', champId: 'Yunara', detailsAr: ['تعديلات تحسين في 7.3h'], detailsEn: ['Buffed in 7.3h'] },
      { name: 'Nasus', kind: 'buff', champId: 'Nasus', detailsAr: ['تكدسات المهارة 1: 5 ← 6'], detailsEn: ['Skill 1 stacks: 5 → 6'] },
      { name: "Rek'Sai", kind: 'buff', champId: 'RekSai', detailsAr: ['تعديلات تحسين في 7.3h'], detailsEn: ['Buffed in 7.3h'] },
      { name: 'Hwei', kind: 'nerf', champId: 'Hwei', detailsAr: ['الصحة الأساسية: 630 ← 600'], detailsEn: ['Base Health: 630 → 600'] },
      { name: 'Vladimir', kind: 'nerf', champId: 'Vladimir', detailsAr: ['تعديلات إضعاف في 7.3h'], detailsEn: ['Nerfed in 7.3h'] },
      { name: 'Tristana', kind: 'adjust', champId: 'Tristana', detailsAr: ['المدى: 5.45 ← 5.75 ونمو AD أقل'], detailsEn: ['Range: 5.45 → 5.75, lower AD growth'] },
      { name: 'Nocturne', kind: 'nerf', champId: 'Nocturne', detailsAr: ['إضعاف صافٍ في 7.3h'], detailsEn: ['Net nerf in 7.3h'] },
    ],
    items: [
      { name: 'Blade of the Ruined King', kind: 'buff', itemId: 'blade-of-the-ruined-king', itemSlug: 'blade-of-the-ruined-king', detailsAr: ['ضرر القتال القريب: 8% ← 9%'], detailsEn: ['Melee damage: 8% → 9%'] },
      { name: 'Fated Ashes', kind: 'adjust', itemId: 'fated-ashes', itemSlug: 'fated-ashes', detailsAr: ['السعر: 900 ← 800 ذهب | AP: 40 ← 30'], detailsEn: ['Cost: 900 → 800 gold | AP: 40 → 30'] },
    ],
    highlights: [
      { titleAr: 'تعويذة Teleport والأنظمة', titleEn: 'Teleport & Systems', textAr: 'ارتفعت مدة انتظار Teleport من 150 إلى 180 ثانية، مع تعديل نظام المكافآت وتحديثات AAA ARAM.', textEn: 'Teleport cooldown 150s → 180s, bounty adjustments, and AAA ARAM updates.' },
    ],
    addedAr: [
      'تعديلات توازن على Tryndamere وFizz وViego وLulu وTristana وYunara وNasus وHwei وVladimir وNocturne وRek\'Sai.',
      'تحسين Blade of the Ruined King للأبطال القريبين وخفض سعر Fated Ashes وقوة المهارات فيه.',
    ],
    addedEn: [
      'Balance changes for Tryndamere, Fizz, Viego, Lulu, Tristana, Yunara, Nasus, Hwei, Vladimir, Nocturne, and Rek\'Sai.',
      'Blade of the Ruined King was improved for melee champions; Fated Ashes now costs less and grants less Ability Power.',
    ],
    removedOrChangedAr: ['زمن انتظار Teleport ارتفع من 150 إلى 180 ثانية.'],
    removedOrChangedEn: ['Teleport cooldown increased from 150 to 180 seconds.'],
  },
  {
    id: 'val-13-11',
    game: 'valorant',
    patch: '13.11',
    sourceUrl: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-13-11/',
    date: 'ديسمبر 2026',
    seasonAr: 'الحلقة 13 · الفصل 6',
    seasonEn: 'Episode 13 · Act 6',
    headlineAr: 'تعزيز Warden وتحديثات العملاء ومتطلبات أمان اللعب التنافسي',
    headlineEn: 'Warden buff, Agent fixes, and competitive security requirements',
    addedAr: [
      'زاد معدل إطلاق Warden من 6.5 إلى 7 طلقات في الثانية، وارتفع اختراق الجدران من متوسط إلى عالٍ.',
      'أُضيفت متطلبات TPM وSecure Boot للاعبي Ascendant وما فوق على Windows 10 ابتداءً من 11 ديسمبر.',
    ],
    addedEn: [
      'Warden fire rate increased from 6.5 to 7 rounds per second, and wall penetration increased from Medium to High.',
      'TPM and Secure Boot became required for Ascendant-and-above players on Windows 10 starting December 11.',
    ],
    removedOrChangedAr: ['إصلاحات للأخطاء في Hush وYoru وRaze وواجهة اللعب.'],
    removedOrChangedEn: ['Bug fixes for Hush, Yoru, Raze, and the HUD.'],
  },
  {
    id: 'wr-7-3g',
    game: 'wild-rift',
    patch: '7.3g',
    sourceUrl: 'https://wildrift.leagueoflegends.com/en-us/news/game-updates/wild-rift-patch-notes-7-3g/',
    date: 'نوفمبر 2026',
    seasonAr: 'وايلد ريفت 7.3',
    seasonEn: 'Wild Rift 7.3',
    headlineAr: 'تعديلات Vayne وIrelia وGaren وتخفيف قوة Smolder والرماة',
    headlineEn: 'Vayne, Irelia, and Garen buffs; Smolder and marksman adjustments',
    addedAr: [
      'تغييرات توازن على Vayne وIrelia وGaren وAurora وSmolder وSylas، مع تحديثات لأدوات الرماة والرونز.',
      'إضافات موسمية لأبطال Bard وIrelia في نمط ARAM.',
    ],
    addedEn: [
      'Balance changes for Vayne, Irelia, Garen, Aurora, Smolder, and Sylas, with marksman item and rune updates.',
      'Seasonal Bard and Irelia changes in AAA ARAM.',
    ],
    removedOrChangedAr: ['خفضت التعديلات سرعة هجوم Berserker\'s Greaves وGunmetal Greaves وArdent Censer وبعض الأدوات الأخرى.'],
    removedOrChangedEn: ['Attack speed was reduced on Berserker\'s Greaves, Gunmetal Greaves, Ardent Censer, and other marksman items.'],
  },
  {
    id: 'lol-26-23',
    game: 'lol-pc',
    patch: '26.23',
    sourceUrl: 'https://www.leagueoflegends.com/en-us/news/game-updates/league-of-legends-patch-26-23-notes/',
    date: 'نوفمبر 2026',
    seasonAr: 'الموسم 16',
    seasonEn: 'Season 16',
    headlineAr: 'عودة خريطة الشتاء وإضافات Mayhem وتحديثات توازن الأبطال',
    headlineEn: 'Winter Rift returns with Mayhem and champion updates',
    addedAr: [
      'تغييرات توازن على Annie وAzir وEzreal وGalio وGnar وغيرهم، وتحديثات إضافات Mayhem وArena.',
      'بدأ اختبار Team Voice في أمريكا الشمالية وأوقيانوسيا، وعادت خريطة الشتاء.',
    ],
    addedEn: [
      'Balance changes for Annie, Azir, Ezreal, Galio, Gnar, and others, plus Mayhem and Arena updates.',
      'Team Voice testing began in North America and Oceania, and the Winter Rift returned.',
    ],
    removedOrChangedAr: ['تغييرات متعددة على الأبطال والأدوات في Arena وARAM: Mayhem.'],
    removedOrChangedEn: ['Multiple champion and item changes in Arena and ARAM: Mayhem.'],
  },
  {
    id: 'lol-14-23',
    game: 'lol-pc',
    patch: 'Patch 14.23',
    date: 'نوفمبر 2024',
    seasonAr: 'الموسم 14 (المرحلة 3)',
    seasonEn: 'Season 14 (Split 3)',
    headlineAr: 'تعديلات شاملة على Ambessa وتوازن الأدوات القتالية',
    headlineEn: 'Ambessa balance follow-up & Yun Tal Wildarrows tuning',
    addedAr: ['تحسينات توازن لـ Ambessa (البطلة الأحدث)', 'تعديل أداة Yun Tal Wildarrows للرماة (Crit ADCs)'],
    addedEn: ['Ambessa post-launch tuning', 'Yun Tal Wildarrows Crit adjustments'],
    removedOrChangedAr: ['إضعاف بسيط لـ Smolder في المراحل المتأخرة', 'تقليل ذهب المكافآت المبكر'],
    removedOrChangedEn: ['Smolder late-game scaling nerf', 'Early bounty gold adjustment'],
  },
  {
    id: 'lol-14-22',
    game: 'lol-pc',
    patch: 'Patch 14.22',
    date: 'Nov 2024',
    seasonAr: 'الموسم 14 (Arcane S2)',
    seasonEn: 'Season 14 (Arcane S2)',
    headlineAr: 'إضافة البطلة الجديدة Ambessa Medarda + تغييرات ARAM',
    headlineEn: 'New Champion Ambessa Medarda & Bridge of Progress ARAM',
    addedAr: ['إضافة Ambessa (Fighter / Top) مستوحاة من Arcane', 'تحديث خريطة ARAM الجديدة (Bridge of Progress)'],
    addedEn: ['Added Ambessa (Top/Fighter)', 'Bridge of Progress ARAM map'],
    removedOrChangedAr: ['إصلاح بعض تعارضات الاندفاع (Dash) مع الجدران في الأنظمة القديمة', 'تعديل Warwick & Singed'],
    removedOrChangedEn: ['Warwick QoL adjustments', 'Barrier & Smite clarity updates'],
  },
  {
    id: 'lol-14-14',
    game: 'lol-pc',
    patch: 'Patch 14.14',
    date: 'Jul 2024',
    seasonAr: 'الموسم 14 (Anima Squad)',
    seasonEn: 'Season 14 (Summer Event)',
    headlineAr: 'إضافة البطلة الجديدة Aurora + نمط Swarm التعاوني',
    headlineEn: 'New Champion Aurora & Swarm PvE Mode',
    addedAr: ['إضافة Aurora (Mage / Top-Mid)', 'إطلاق نمط Swarm PvE المؤقت'],
    addedEn: ['Added Aurora (Vastaya Mage)', 'Launched Swarm PvE mode'],
    removedOrChangedAr: ['إزالة نمط Arena مؤقتًا بعد نهاية الحدث', 'إعادة ضبط قوة Warmog\'s Armor'],
    removedOrChangedEn: ['Arena seasonal rotation', 'Warmog\'s Armor HP threshold nerf'],
  },
  {
    id: 'lol-14-01',
    game: 'lol-pc',
    patch: 'Patch 14.1',
    date: 'Jan 2024',
    seasonAr: 'الموسم 14 (بداية الموسم)',
    seasonEn: 'Season 14 Launch',
    headlineAr: 'أكبر تغيير في الخريطة وإزالة الأدوات الأسطورية (Mythic) نهائيًا',
    headlineEn: 'Map Overhaul, Voidgrubs & Removal of Mythic Items',
    addedAr: ['إضافة وحوش Voidgrubs في حفرة البارون', 'تغيير شكل خريطة Summoner\'s Rift بالكامل', 'إضافة البطل Smolder (في 14.3)'],
    addedEn: ['Added Voidgrubs & Voidmites', 'Summoner\'s Rift terrain overhaul', 'Smolder released in 14.3'],
    removedOrChangedAr: ['إزالة نظام الأدوات الأسطورية (Mythic) بالكامل', 'إزالة أدوات مثل Galeforce وGoredrinker وDuskblade', 'إزالة Stopwatch'],
    removedOrChangedEn: ['Removed Mythic Item tier completely', 'Removed Galeforce, Goredrinker, Duskblade, Stopwatch'],
  },
  {
    id: 'wr-7-3',
    game: 'wild-rift',
    patch: 'Patch 7.3 (2026)',
    date: 'Sep–Dec 2026',
    seasonAr: 'موسم 2026 (وايلد ريفت)',
    seasonEn: 'Wild Rift 2026 Season',
    headlineAr: 'إضافة Hwei وSylas وRek\'Sai إلى وايلد ريفت',
    headlineEn: 'Hwei, Sylas & Rek\'Sai join Wild Rift',
    addedAr: ['إضافة Hwei (التحديث 7.3 — سبتمبر 2026)', 'إضافة Sylas (التحديث 7.3f — نوفمبر 2026)', 'إضافة Rek\'Sai (التحديث 7.3g — نوفمبر 2026)'],
    addedEn: ['Added Hwei (7.3)', 'Added Sylas (7.3f)', 'Added Rek\'Sai (7.3g)'],
    removedOrChangedAr: ['تعديلات توازن في الغابة (Jungle) والمسار الأوسط (Mid Lane)'],
    removedOrChangedEn: ['Jungle & Mid lane balance adjustments'],
  },
  {
    id: 'wr-7-0',
    game: 'wild-rift',
    patch: 'Patch 7.0 – 7.2 (2026)',
    date: 'Jan–Aug 2026',
    seasonAr: 'موسم 2026 (وايلد ريفت)',
    seasonEn: 'Wild Rift 2026 Season',
    headlineAr: 'إضافة Mel و K\'Sante و Smolder و Cho\'Gath و Norra الحصرية',
    headlineEn: 'Mel, K\'Sante, Smolder, Cho\'Gath & Exclusive Norra',
    addedAr: ['إضافة Norra (بطلة حصرية لوايلد ريفت)', 'إضافة Smolder و Mel (7.0D) و K\'Sante (7.1)', 'إضافة Taliyah و Skarner و Yunara و Cho\'Gath (7.2b)'],
    addedEn: ['Added Norra (WR Exclusive)', 'Added Smolder, Mel (7.0D) & K\'Sante (7.1)', 'Added Taliyah, Skarner, Yunara & Cho\'Gath'],
    removedOrChangedAr: ['تغييرات في نظام أدوات المدافعين (Tank Items) والضربات الحرجة (Crit)'],
    removedOrChangedEn: ['Tank & Crit itemization updates'],
  },
  {
    id: 'wr-6-2',
    game: 'wild-rift',
    patch: 'Patch 6.2 – 6.3 (2025)',
    date: 'Jul–Dec 2025',
    seasonAr: 'موسم 2025 (وايلد ريفت)',
    seasonEn: 'Wild Rift 2025 Season',
    headlineAr: 'وصول Aurora و Nidalee و Rell و Kog\'Maw و Vel\'Koz',
    headlineEn: 'Aurora, Nidalee, Rell, Kog\'Maw & Vel\'Koz arrive',
    addedAr: ['إضافة Aurora في التحديث 6.2 (17 يوليو 2025)', 'إضافة Bard و Vel\'Koz و Nidalee (6.3) و Rell و Kog\'Maw (6.3e)'],
    addedEn: ['Added Aurora (Patch 6.2, Jul 2025)', 'Added Bard, Vel\'Koz, Nidalee (6.3), Rell & Kog\'Maw'],
    removedOrChangedAr: ['تعديلات شاملة على أبطال السحرة (Mages) والداعمين المسحورين (Enchanters)'],
    removedOrChangedEn: ['Mage & Enchanter balance pass'],
  },
  {
    id: 'wr-5-3',
    game: 'wild-rift',
    patch: 'Patch 5.3 (Arcane)',
    date: 'Oct–Dec 2024',
    seasonAr: 'الموسم 15 (وايلد ريفت)',
    seasonEn: 'Wild Rift Patch 5.3',
    headlineAr: 'وصول Ambessa وHeimerdinger إلى وايلد ريفت مع إعادة تصميم Viktor',
    headlineEn: 'Ambessa & Heimerdinger arrive + Viktor Rework',
    addedAr: ['إضافة Heimerdinger (5.3a)', 'إضافة Ambessa في وايلد ريفت (5.3b)', 'إعادة تصميم كاملة لـ Viktor (5.3c)'],
    addedEn: ['Added Heimerdinger', 'Added Ambessa to Wild Rift', 'Viktor VGU Rework'],
    removedOrChangedAr: ['إزالة بعض التعديلات المؤقتة لـ Hexgates بعد حدث Arcane', 'تعديل أدوات الـ Lethality'],
    removedOrChangedEn: ['Arcane event temporary Hexgates adjusted', 'Lethality item balance pass'],
  },
  {
    id: 'wr-5-2',
    game: 'wild-rift',
    patch: 'Patch 5.2 (HexTech)',
    date: 'Jul 2024',
    seasonAr: 'الموسم 14 (وايلد ريفت)',
    seasonEn: 'Wild Rift Patch 5.2',
    headlineAr: 'إضافة Mordekaiser و Lissandra و Milio + نظام T-Hex',
    headlineEn: 'Mordekaiser, Lissandra & Milio + HexTech Rift',
    addedAr: ['إضافة Lissandra (ساحر ميد / Mid Mage)', 'إضافة Mordekaiser (مقاتل بارون / Baron Juggernaut)', 'إضافة Milio (داعم مسحور / Enchanter Support)'],
    addedEn: ['Added Lissandra, Mordekaiser & Milio', 'T-Hex & HexTech Rift mechanics'],
    removedOrChangedAr: ['تعديل مدة التنين الأكبر (Elder Dragon) والبارون (Baron Nashor)', 'إزالة بعض أدوات الدعم القديمة'],
    removedOrChangedEn: ['Baron & Elder pacing updates', 'Old support quest item adjustments'],
  },
  {
    id: 'val-13-09',
    game: 'valorant',
    patch: '13.09',
    sourceUrl: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-1309/',
    date: 'أكتوبر 2026',
    seasonAr: 'الحلقة 13 · الفصل 6',
    seasonEn: 'Episode 13 · Act 6',
    headlineAr: 'إطلاق Hush وتحديثات العملاء وتحسينات سلاح Warden',
    headlineEn: 'Hush release, Agent updates, and Warden handling improvements',
    addedAr: ['انضم Hush كـ Duelist جديد بقدرات تحريك الخصوم وتعليقهم مؤقتًا.'],
    addedEn: ['Hush joined as a new Duelist with abilities that displace and suspend enemies.'],
    removedOrChangedAr: ['انخفضت زيادة سرعة Clove من قدرة Pick-me-Up من 15% إلى 10%، وتعدلت مكافآت الإقصاء أثناء تفعيل القدرة القصوى.'],
    removedOrChangedEn: ['Clove Pick-me-Up bonus movement speed fell from 15% to 10%; kill rewards during her ultimate were updated.'],
  },
  {
    id: 'val-13-00',
    game: 'valorant',
    patch: '13.00',
    sourceUrl: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-13-00/',
    date: 'يونيو 2026',
    seasonAr: 'الحلقة 13 · الفصل 4',
    seasonEn: 'Episode 13 · Act 4',
    headlineAr: 'تعزيز Veto وتحديثات العملاء وتدوير خريطة Summit',
    headlineEn: 'Veto buffs, Agent updates, and Summit enters the competitive map pool',
    addedAr: ['دخلت خريطة Summit إلى التدوير التنافسي، وأضيف نمط Retake لفترة محدودة.'],
    addedEn: ['Summit entered the competitive map rotation, and the limited-time Retake mode launched.'],
    removedOrChangedAr: ['قلّ انتظار Interceptor لدى Veto من 30 إلى 20 ثانية، وزاد نطاق Crosscut من 24 إلى 30 مترًا مع تقليل زمن تفعيله.'],
    removedOrChangedEn: ['Veto Interceptor cooldown fell from 30 to 20 seconds; Crosscut range rose from 24m to 30m and its arming time was reduced.'],
  },
  {
    id: 'val-9-04',
    game: 'valorant',
    patch: 'Patch 9.04 – 9.10',
    date: 'Aug–Nov 2024',
    seasonAr: 'الحلقة 9 (Collision)',
    seasonEn: 'Episode 9 (Acts 1–3)',
    headlineAr: 'إضافة العميلة Vyse + خريطة Abyss + تعديلات الحارس (Sentinel)',
    headlineEn: 'New Sentinel Vyse, Abyss Map & Cypher/Sage Balance',
    addedAr: ['إضافة العميلة الجديدة Vyse (حارس / Sentinel)', 'إضافة خريطة Abyss (بلا حوائط خارجية ويمكنك السقوط من حافتها!)'],
    addedEn: ['Added Vyse (Sentinel)', 'Added Abyss map with death drops'],
    removedOrChangedAr: ['إخراج خريطتي Breeze وIcebox من مجموعة الخرائط التنافسية مؤقتًا', 'تعديل درع التجدد الجديد', 'إضعاف Cypher Tripwire'],
    removedOrChangedEn: ['Breeze & Icebox rotated out of Competitive pool', 'Added Regen Shield', 'Cypher tripwire nerf'],
  },
  {
    id: 'val-8-05',
    game: 'valorant',
    patch: 'Patch 8.05',
    date: 'Mar 2024',
    seasonAr: 'الحلقة 8 (Defiance)',
    seasonEn: 'Episode 8 Act 2',
    headlineAr: 'إضافة العميلة Clove (متحكم / Controller) بقدرة الإحياء بعد الموت',
    headlineEn: 'New Controller Clove with post-death smokes & self-revive',
    addedAr: ['إضافة Clove (متحكم هجومي / Controller)', 'إمكانية رمي الدخان (Smokes) حتى بعد الموت'],
    addedEn: ['Added Clove (Aggressive Controller)', 'Post-death smoke placement'],
    removedOrChangedAr: ['إعادة ضبط سعر الـ Outlaw و تعديلات Haven'],
    removedOrChangedEn: ['Haven map rotation & Outlaw pricing'],
  },
];

export const CHAMPION_HISTORY_META: Record<string, ChampionReleaseMeta> = {
  Norra: {
    lolReleaseDate: '',
    lolReleasePatch: '',
    wrReleaseDate: 'Feb 4, 2026',
    wrReleasePatch: '7.0b',
    inWildRift: true,
    recentPatchNoteAr: 'صدرت في وايلد ريفت في التحديث 7.0b، وليست متاحة في LoL PC.',
    recentPatchNoteEn: 'Released in Wild Rift Patch 7.0b; she is not in LoL PC.',
  },
  Locke: {
    lolReleaseDate: 'Jun 24, 2026',
    lolReleasePatch: '26.13',
    inWildRift: false,
    recentPatchStatus: 'NEW',
    recentPatchNoteAr: 'أحدث بطل في LoL PC (صدر في يونيو 2026 — التحديث 26.13).',
    recentPatchNoteEn: 'Newest LoL PC champion (released Jun 24, 2026 in Patch 26.13).',
  },
  Yunara: {
    lolReleaseDate: 'Jul 16, 2025',
    lolReleasePatch: '25.14',
    wrReleaseDate: 'Jul 9, 2026',
    wrReleasePatch: '7.2',
    inWildRift: true,
    recentPatchStatus: undefined,
    recentPatchNoteAr: 'صدرت في LoL PC في يوليو 2025 وفي وايلد ريفت في التحديث 7.2 (يوليو 2026).',
    recentPatchNoteEn: 'Released in LoL PC (Jul 2025) and Wild Rift Patch 7.2 (Jul 9, 2026).',
  },
  Milio: {
    lolReleaseDate: 'Mar 23, 2023',
    lolReleasePatch: '13.6',
    wrReleaseDate: 'Jul 2024',
    wrReleasePatch: '5.2',
    inWildRift: true,
  },
  Ambessa: {
    lolReleaseDate: 'Nov 6, 2024',
    lolReleasePatch: '14.22',
    wrReleaseDate: 'Nov 2024',
    wrReleasePatch: '5.3b',
    inWildRift: true,
    recentPatchStatus: undefined,
    recentPatchNoteAr: 'صدرت في League of Legends PC ووايلد ريفت في نوفمبر 2024.',
    recentPatchNoteEn: 'Released in LoL PC and Wild Rift in November 2024; this release entry is not a current balance rating.',
  },
  Zaahen: {
    lolReleaseDate: 'Nov 19, 2025',
    lolReleasePatch: '25.23',
    inWildRift: false,
    recentPatchStatus: undefined,
    recentPatchNoteAr: 'متاح في LoL PC فقط (صدر في نوفمبر 2025) — لم يصدر في وايلد ريفت حتى الآن.',
    recentPatchNoteEn: 'LoL PC only (released Nov 19, 2025) — not yet in Wild Rift.',
  },
  Aurora: {
    lolReleaseDate: 'Jul 17, 2024',
    lolReleasePatch: '14.14',
    wrReleaseDate: 'Jul 17, 2025',
    wrReleasePatch: '6.2',
    inWildRift: true,
    recentPatchStatus: 'BUFF',
    recentPatchNoteAr: 'متاحة في وايلد ريفت منذ التحديث 6.2 (يوليو 2025) وممتازة في المسارين الأوسط والعلوي.',
    recentPatchNoteEn: 'Available in Wild Rift since Patch 6.2 (Jul 2025); strong Mid/Top flex.',
  },
  Naafiri: {
    lolReleaseDate: 'Jul 19, 2023',
    lolReleasePatch: '13.14',
    inWildRift: false,
    recentPatchStatus: undefined,
    recentPatchNoteAr: 'متاحة في LoL PC فقط — لم تصدر في وايلد ريفت حتى الآن.',
    recentPatchNoteEn: 'LoL PC only — not yet released in Wild Rift.',
  },
  Smolder: {
    lolReleaseDate: 'Jan 31, 2024',
    lolReleasePatch: '14.3',
    wrReleaseDate: 'Jan 2026',
    wrReleasePatch: '7.0',
    inWildRift: true,
    recentPatchStatus: 'NERF',
    recentPatchNoteAr: 'صدر في وايلد ريفت عام 2026، مع إضعاف بسيط لتكدساته في المراحل المتأخرة.',
    recentPatchNoteEn: 'Joined Wild Rift in 2026; late-game Q execute scaling adjusted.',
  },
  Hwei: {
    lolReleaseDate: 'Dec 6, 2023',
    lolReleasePatch: '13.24',
    wrReleaseDate: 'Sep 2026',
    wrReleasePatch: '7.3',
    inWildRift: true,
    recentPatchStatus: undefined,
    recentPatchNoteAr: 'صدر في وايلد ريفت بالتحديث 7.3 (سبتمبر 2026) مع 10 مهارات مختلفة!',
    recentPatchNoteEn: 'Joined Wild Rift in Patch 7.3 (Sep 2026) with 10 abilities.',
  },
  Mel: {
    lolReleaseDate: 'Jan 2025',
    lolReleasePatch: '15.2',
    wrReleaseDate: 'Mar 2026',
    wrReleasePatch: '7.0D',
    inWildRift: true,
    recentPatchStatus: undefined,
    recentPatchNoteAr: 'صدرت في وايلد ريفت بالتحديث 7.0D (مارس 2026).',
    recentPatchNoteEn: 'Released in Wild Rift Patch 7.0D (Mar 2026).',
  },
  KSante: {
    lolReleaseDate: 'Nov 3, 2022',
    lolReleasePatch: '12.21',
    wrReleaseDate: 'Apr 2026',
    wrReleasePatch: '7.1',
    inWildRift: true,
    recentPatchStatus: undefined,
  },
  Sylas: {
    lolReleaseDate: 'Jan 25, 2019',
    lolReleasePatch: '9.2',
    wrReleaseDate: 'Nov 2026',
    wrReleasePatch: '7.3f',
    inWildRift: true,
    recentPatchStatus: undefined,
  },
  RekSai: {
    lolReleaseDate: 'Dec 11, 2014',
    lolReleasePatch: '4.21',
    wrReleaseDate: 'Dec 4, 2026',
    wrReleasePatch: '7.3g',
    inWildRift: true,
    recentPatchStatus: 'NEW',
  },
  Briar: {
    lolReleaseDate: 'Sep 13, 2023',
    lolReleasePatch: '13.18',
    inWildRift: false,
  },
  Belveth: {
    lolReleaseDate: 'Jun 9, 2022',
    lolReleasePatch: '12.11',
    inWildRift: false,
  },
  Nilah: {
    lolReleaseDate: 'Jul 13, 2022',
    lolReleasePatch: '12.13',
    inWildRift: false,
  },
  Renata: {
    lolReleaseDate: 'Feb 17, 2022',
    lolReleasePatch: '12.4',
    inWildRift: false,
  },
  LeeSin: {
    lolReleaseDate: 'Apr 1, 2011',
    lolReleasePatch: '1.0.0.114',
    wrReleaseDate: 'Oct 2020',
    wrReleasePatch: '1.0',
    inWildRift: true,
    recentPatchStatus: 'BUFF',
    recentPatchNoteAr: 'حصل على تحديث بصري وحركي كامل (ASU) في 2024 ويسيطر على الغابة.',
    recentPatchNoteEn: 'Received full ASU visual update; S+ tempo jungler.',
  },
  Yasuo: {
    lolReleaseDate: 'Dec 13, 2013',
    lolReleasePatch: '3.15',
    wrReleaseDate: 'Oct 2020',
    wrReleasePatch: '1.0',
    inWildRift: true,
    recentPatchStatus: 'ADJUST',
    recentPatchNoteAr: 'دائم الحضور في أسلوب اللعب السائد بفضل تعديلات أدوات الضربة الحرجة (Yun Tal وIE).',
    recentPatchNoteEn: 'Benefits heavily from Crit itemization updates.',
  },
  Jinx: {
    lolReleaseDate: 'Oct 10, 2013',
    lolReleasePatch: '3.12',
    wrReleaseDate: 'Oct 2020',
    wrReleasePatch: '1.0',
    inWildRift: true,
    recentPatchStatus: 'BUFF',
    recentPatchNoteAr: 'أعلى نسبة فوز في المسار السفلي بفضل مظاهر Arcane وبناء Yun Tal.',
    recentPatchNoteEn: 'Top-performing Crit ADC in Season 14 Split 3.',
  },
  Ahri: {
    lolReleaseDate: 'Dec 14, 2011',
    lolReleasePatch: '1.0.0.131',
    wrReleaseDate: 'Oct 2020',
    wrReleasePatch: '1.0',
    inWildRift: true,
    recentPatchStatus: 'BUFF',
    recentPatchNoteAr: 'ممتازة مع Malignance في المسار الأوسط وفعّالة جدًا في التجوال بين المسارات.',
    recentPatchNoteEn: 'Strong pick potential with Malignance rush.',
  },
  Kaisa: {
    lolReleaseDate: 'Mar 7, 2018',
    lolReleasePatch: '8.5',
    wrReleaseDate: 'Oct 2020',
    wrReleasePatch: '1.0',
    inWildRift: true,
    recentPatchStatus: 'BUFF',
    recentPatchNoteAr: 'من أقوى الرماة في وايلد ريفت وLeague of Legends بفضل ضررها الانفجاري الهجين.',
    recentPatchNoteEn: 'High-priority ADC with flexible AP/AD evolutions.',
  },
  Aatrox: {
    lolReleaseDate: 'Jun 13, 2013',
    lolReleasePatch: '3.8',
    wrReleaseDate: 'Nov 2022',
    wrReleasePatch: '3.5',
    inWildRift: true,
    recentPatchStatus: 'ADJUST',
    recentPatchNoteAr: 'أعاده بناء Eclipse وSundered Sky إلى السيطرة على المسار العلوي.',
    recentPatchNoteEn: 'Drain-tank bruiser thriving with Eclipse + Sundered Sky.',
  },
  Viego: {
    lolReleaseDate: 'Jan 21, 2021',
    lolReleasePatch: '11.2',
    wrReleaseDate: 'May 2024',
    wrReleasePatch: '5.1',
    inWildRift: true,
    recentPatchStatus: 'BUFF',
    recentPatchNoteAr: 'صدر في وايلد ريفت بالتحديث 5.1 وأصبح من أخطر أبطال الغابة.',
    recentPatchNoteEn: 'Joined Wild Rift in Patch 5.1; reset monster in both games.',
  },
  Heimerdinger: {
    lolReleaseDate: 'Oct 10, 2009',
    lolReleasePatch: 'Beta',
    wrReleaseDate: 'Oct 2024',
    wrReleasePatch: '5.3a',
    inWildRift: true,
    recentPatchStatus: 'NEW',
    recentPatchNoteAr: 'صدر أخيرًا في وايلد ريفت بالتحديث 5.3a بالتزامن مع الموسم الثاني من Arcane!',
    recentPatchNoteEn: 'Newly added to Wild Rift in Patch 5.3a.',
  },
  Mordekaiser: {
    lolReleaseDate: 'Feb 24, 2010',
    lolReleasePatch: '1.0.0.75',
    wrReleaseDate: 'Aug 2024',
    wrReleasePatch: '5.2',
    inWildRift: true,
    recentPatchStatus: 'BUFF',
    recentPatchNoteAr: 'انضم إلى وايلد ريفت في التحديث 5.2 وأصبح خصمًا عنيدًا جدًا في المواجهات الفردية (1v1).',
    recentPatchNoteEn: 'Added to Wild Rift in Patch 5.2.',
  },
  Viktor: {
    lolReleaseDate: 'Dec 29, 2011',
    lolReleasePatch: '1.0.0.132',
    wrReleaseDate: 'Dec 2024',
    wrReleasePatch: '5.3c',
    inWildRift: true,
    recentPatchStatus: 'REWORK',
    recentPatchNoteAr: 'حصل على إعادة تصميم كاملة للشكل والمهارات (Arcane Herald) في اللعبتين.',
    recentPatchNoteEn: 'Full VGU rework tied to Arcane Season 2.',
  },
  Lux: {
    lolReleaseDate: 'Oct 19, 2010',
    lolReleasePatch: '1.0.0.103',
    wrReleaseDate: 'Oct 2020',
    wrReleasePatch: '1.0',
    inWildRift: true,
    recentPatchStatus: 'BUFF',
  },
  Darius: {
    lolReleaseDate: 'May 23, 2012',
    lolReleasePatch: '1.0.0.140',
    wrReleaseDate: 'Oct 2020',
    wrReleasePatch: '1.0',
    inWildRift: true,
  },
  Thresh: {
    lolReleaseDate: 'Jan 23, 2013',
    lolReleasePatch: '3.01',
    wrReleaseDate: 'Jul 2021',
    wrReleasePatch: '2.4',
    inWildRift: true,
  },
  Garen: { lolReleaseDate: 'Apr 27, 2010', lolReleasePatch: '1.0.0.83', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Ashe: { lolReleaseDate: 'Feb 21, 2009', lolReleasePatch: 'Alpha', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Ezreal: { lolReleaseDate: 'Mar 16, 2010', lolReleasePatch: '1.0.0.79', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Zed: { lolReleaseDate: 'Nov 13, 2012', lolReleasePatch: '1.0.0.151', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Akali: { lolReleaseDate: 'May 11, 2010', lolReleasePatch: '1.0.0.85', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0a', inWildRift: true },
  Varus: { lolReleaseDate: 'May 8, 2012', lolReleasePatch: '1.0.0.139', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Malphite: { lolReleaseDate: 'Sep 2, 2009', lolReleasePatch: 'Beta', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Orianna: { lolReleaseDate: 'Jun 1, 2011', lolReleasePatch: '1.0.0.119', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Fiora: { lolReleaseDate: 'Feb 29, 2012', lolReleasePatch: '1.0.0.135', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Jax: { lolReleaseDate: 'Feb 21, 2009', lolReleasePatch: 'Alpha', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Vayne: { lolReleaseDate: 'May 10, 2011', lolReleasePatch: '1.0.0.118', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Ziggs: { lolReleaseDate: 'Feb 1, 2012', lolReleasePatch: '1.0.0.133', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Nasus: { lolReleaseDate: 'Oct 1, 2009', lolReleasePatch: 'Beta', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Blitzcrank: { lolReleaseDate: 'Sep 2, 2009', lolReleasePatch: 'Beta', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Fizz: { lolReleaseDate: 'Nov 15, 2011', lolReleasePatch: '1.0.0.129', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Soraka: { lolReleaseDate: 'Feb 21, 2009', lolReleasePatch: 'Alpha', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Draven: { lolReleaseDate: 'Jun 6, 2012', lolReleasePatch: '1.0.0.141', wrReleaseDate: 'Dec 2020', wrReleasePatch: '1.1', inWildRift: true },
  Teemo: { lolReleaseDate: 'Feb 21, 2009', lolReleasePatch: 'Alpha', wrReleaseDate: 'Jan 2021', wrReleasePatch: '2.0', inWildRift: true },
  Lulu: { lolReleaseDate: 'Mar 20, 2012', lolReleasePatch: '1.0.0.136', wrReleaseDate: 'Jan 2021', wrReleasePatch: '2.0', inWildRift: true },
  Katarina: { lolReleaseDate: 'Sep 19, 2009', lolReleasePatch: 'Beta', wrReleaseDate: 'Mar 2021', wrReleasePatch: '2.1a', inWildRift: true },
  Leona: { lolReleaseDate: 'Jul 13, 2011', lolReleasePatch: '1.0.0.121', wrReleaseDate: 'Mar 2021', wrReleasePatch: '2.1b', inWildRift: true },
  Diana: { lolReleaseDate: 'Aug 7, 2012', lolReleasePatch: '1.0.0.144', wrReleaseDate: 'Mar 2021', wrReleasePatch: '2.1b', inWildRift: true },
  Galio: { lolReleaseDate: 'Aug 10, 2010', lolReleasePatch: '1.0.0.98', wrReleaseDate: 'Apr 2021', wrReleasePatch: '2.2', inWildRift: true },
  Rammus: { lolReleaseDate: 'Jul 10, 2009', lolReleasePatch: 'Beta', wrReleaseDate: 'Apr 2021', wrReleasePatch: '2.2a', inWildRift: true },
  Renekton: { lolReleaseDate: 'Jan 18, 2011', lolReleasePatch: '1.0.0.109', wrReleaseDate: 'May 2021', wrReleasePatch: '2.2b', inWildRift: true },
  Irelia: { lolReleaseDate: 'Nov 16, 2010', lolReleasePatch: '1.0.0.105', wrReleaseDate: 'Jun 2021', wrReleasePatch: '2.3', inWildRift: true },
  Riven: { lolReleaseDate: 'Sep 14, 2011', lolReleasePatch: '1.0.0.125', wrReleaseDate: 'Jun 2021', wrReleasePatch: '2.3', inWildRift: true },
  Lucian: { lolReleaseDate: 'Aug 22, 2013', lolReleasePatch: '3.10a', wrReleaseDate: 'Jul 2021', wrReleasePatch: '2.3c', inWildRift: true },
  Braum: { lolReleaseDate: 'May 12, 2014', lolReleasePatch: '4.7', wrReleaseDate: 'Oct 2020', wrReleasePatch: '1.0', inWildRift: true },
  Veigar: { lolReleaseDate: 'Jul 24, 2009', lolReleasePatch: 'Beta', wrReleaseDate: 'Oct 2021', wrReleasePatch: '2.5', inWildRift: true },
  Caitlyn: { lolReleaseDate: 'Jan 4, 2011', lolReleasePatch: '1.0.0.108', wrReleaseDate: 'Oct 2021', wrReleasePatch: '2.5', inWildRift: true },
  Morgana: { lolReleaseDate: 'Feb 21, 2009', lolReleasePatch: 'Alpha', wrReleaseDate: 'Dec 2021', wrReleasePatch: '2.6', inWildRift: true },
  Kayle: { lolReleaseDate: 'Feb 21, 2009', lolReleasePatch: 'Alpha', wrReleaseDate: 'Dec 2021', wrReleasePatch: '2.6', inWildRift: true },
  Sett: { lolReleaseDate: 'Jan 14, 2020', lolReleasePatch: '10.1', wrReleaseDate: 'Jan 2022', wrReleasePatch: '3.0', inWildRift: true },
  Karma: { lolReleaseDate: 'Feb 1, 2011', lolReleasePatch: '1.0.0.110', wrReleaseDate: 'Mar 2022', wrReleasePatch: '3.1', inWildRift: true },
  Nautilus: { lolReleaseDate: 'Feb 14, 2012', lolReleasePatch: '1.0.0.134', wrReleaseDate: 'Jun 2022', wrReleasePatch: '3.2b', inWildRift: true },
  Samira: { lolReleaseDate: 'Sep 21, 2020', lolReleasePatch: '10.19', wrReleaseDate: 'Aug 2022', wrReleasePatch: '3.3b', inWildRift: true },
  Yone: { lolReleaseDate: 'Aug 6, 2020', lolReleasePatch: '10.16', wrReleaseDate: 'Sep 2022', wrReleasePatch: '3.4', inWildRift: true },
  Gwen: { lolReleaseDate: 'Apr 15, 2021', lolReleasePatch: '11.8', wrReleaseDate: 'Sep 2022', wrReleasePatch: '3.4', inWildRift: true },
  Swain: { lolReleaseDate: 'Oct 5, 2010', lolReleasePatch: '1.0.0.102', wrReleaseDate: 'May 2023', wrReleasePatch: '4.2', inWildRift: true },
  Sivir: { lolReleaseDate: 'Feb 21, 2009', lolReleasePatch: 'Alpha', wrReleaseDate: 'Nov 2023', wrReleasePatch: '4.4b', inWildRift: true },
  Syndra: { lolReleaseDate: 'Sep 13, 2012', lolReleasePatch: '1.0.0.146', wrReleaseDate: 'Jan 2024', wrReleasePatch: '5.0', inWildRift: true },
};

export const VALORANT_HISTORY_META: Record<string, ValorantReleaseMeta> = {
  Hush: {
    releaseEpisode: 'Episode 13 Act 6 (Patch 13.09)',
    releaseDate: 'Oct 27, 2026',
    sourceUrl: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-1309/',
    recentPatchStatus: 'NEW',
    recentPatchNoteAr: 'أحدث عملاء VALORANT؛ مبارز (Duelist) بقدرات سحب الخصوم والتحكم في مواقعهم.',
    recentPatchNoteEn: 'Newest VALORANT Agent; a Duelist who displaces and suspends enemies.',
  },
  Vyse: {
    releaseEpisode: 'Episode 9 Act 2 (Patch 9.04)',
    releaseDate: 'Aug 2024',
    recentPatchNoteAr: 'حارسة (Sentinel) تتحكم في المساحات بأدوات معدنية وفلاش وقدرة تمنع الخصوم من استخدام أسلحتهم.',
    recentPatchNoteEn: 'Sentinel who controls space with metal utility and can disarm enemies with her ultimate.',
  },
  Veto: {
    releaseEpisode: 'Season 2025 Act 5 (Patch 11.07b)',
    releaseDate: 'Oct 7, 2025',
    sourceUrl: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-13-00/',
    recentPatchStatus: 'BUFF',
    recentPatchNoteAr: 'تلقى تعزيزًا في التحديث 13.00: قلّ انتظار Interceptor من 30 إلى 20 ثانية واتسع نطاق Crosscut.',
    recentPatchNoteEn: 'Buffed in Patch 13.00: Interceptor cooldown reduced from 30s to 20s and Crosscut range increased.',
  },
  Clove: {
    releaseEpisode: 'Episode 8 Act 2 (Patch 8.05)',
    releaseDate: 'Mar 2024',
    sourceUrl: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-1309/',
    recentPatchStatus: 'NERF',
    recentPatchNoteAr: 'في التحديث 13.09، انخفضت سرعة Pick-me-Up الإضافية من 15% إلى 10%.',
    recentPatchNoteEn: 'Patch 13.09 reduced Pick-me-Up bonus movement speed from 15% to 10%.',
  },
  Iso: {
    releaseEpisode: 'Episode 7 Act 3 (Patch 7.09)',
    releaseDate: 'Oct 2023',
    recentPatchStatus: 'ADJUST',
    recentPatchNoteAr: 'أصبح درع Double Tap يُفعّل فورًا ويصد طلقة Operator كاملة.',
    recentPatchNoteEn: 'Double Tap shield blocks single high-damage shots like Operator.',
  },
  Jett: {
    releaseEpisode: 'Beta / Launch (Patch 1.0)',
    releaseDate: 'Jun 2020',
    recentPatchStatus: 'ADJUST',
    recentPatchNoteAr: 'أصبح الـ Dash بمؤقت تفعيل، لكنها لا تزال أفضل عميلة للدخول واستخدام Operator.',
    recentPatchNoteEn: 'Remains the premier Entry & Operator duelist.',
  },
  Sova: {
    releaseEpisode: 'Beta / Launch (Patch 1.0)',
    releaseDate: 'Jun 2020',
    recentPatchStatus: 'BUFF',
  },
  Viper: {
    releaseEpisode: 'Beta / Launch (Patch 1.0)',
    releaseDate: 'Jun 2020',
    recentPatchStatus: 'NERF',
    recentPatchNoteAr: 'تخفيض عدد شحنات Snake Bite (أصبحت شحنة واحدة بدلًا من اثنتين) وتقليل مدة الدخان.',
    recentPatchNoteEn: 'Snake Bite charges reduced to 1; still core on Icebox & Breeze.',
  },
  Omen: {
    releaseEpisode: 'Beta / Launch (Patch 1.0)',
    releaseDate: 'Jun 2020',
    recentPatchStatus: 'BUFF',
  },
  Killjoy: {
    releaseEpisode: 'Episode 1 Act 2 (Patch 1.05)',
    releaseDate: 'Aug 2020',
  },
};

export interface MultiBuildPreset {
  id: string;
  labelAr: string;
  labelEn: string;
  summaryAr: string;
  summaryEn: string;
  keystone: string;
  runes?: string[];
  startingItems?: { id: string; name: string; nameAr: string }[];
  skillPriority?: string;
  items: { id: string; name: string; nameAr: string; noteAr: string; noteEn: string }[];
  spells: string[];
  boots?: { id: string; name: string; nameAr: string };
  bootEnchant?: { id: string; name: string; nameAr: string };
}

function buildLolArchetypePreset(
  mode: 'offensive' | 'defensive',
  id: string,
  live: LiveChampionData,
  tags: string[]
): MultiBuildPreset {
  const baseSeen = new Set<string>();
  const baseCore = (live.items || [])
    .filter((it) => {
      if (!it?.id || baseSeen.has(it.id)) return false;
      baseSeen.add(it.id);
      return true;
    })
    .slice(0, 5)
    .map((it) => ({ ...it }));
  const baseIds = new Set(baseCore.map((it) => it.id));

  const isMage = tags.includes('Mage') || baseIds.has('3089') || baseIds.has('6655') || baseIds.has('3118') || baseIds.has('4645');
  const isEnchanter = tags.includes('Support') && !tags.includes('Tank') && !isMage;
  const isTank = tags.includes('Tank') && !tags.includes('Fighter') && !tags.includes('Assassin');
  const isMarksman = tags.includes('Marksman') || baseIds.has('3031') || baseIds.has('6672');
  const isAssassin = tags.includes('Assassin') && !isMage;

  const offensivePool: { id: string; name: string }[] = isEnchanter
    ? [
        { id: '4005', name: 'Imperial Mandate' },
        { id: '3504', name: 'Ardent Censer' },
        { id: '6616', name: 'Staff of Flowing Water' },
        { id: '3089', name: "Rabadon's Deathcap" },
      ]
    : isMage
    ? [
        { id: '3089', name: "Rabadon's Deathcap" },
        { id: '4645', name: 'Shadowflame' },
        { id: '4646', name: 'Stormsurge' },
        { id: '3135', name: 'Void Staff' },
        { id: '3100', name: 'Lich Bane' },
      ]
    : isMarksman
    ? [
        { id: '3031', name: 'Infinity Edge' },
        { id: '6676', name: 'The Collector' },
        { id: '3036', name: "Lord Dominik's Regards" },
        { id: '6672', name: 'Kraken Slayer' },
        { id: '3094', name: 'Rapid Firecannon' },
      ]
    : isAssassin
    ? [
        { id: '6697', name: 'Hubris' },
        { id: '6701', name: 'Opportunity' },
        { id: '3142', name: "Youmuu's Ghostblade" },
        { id: '6694', name: "Serylda's Grudge" },
        { id: '6692', name: 'Eclipse' },
      ]
    : isTank
    ? [
        { id: '3084', name: 'Heartsteel' },
        { id: '3068', name: 'Sunfire Aegis' },
        { id: '3748', name: 'Titanic Hydra' },
        { id: '6653', name: "Liandry's Torment" },
      ]
    : [
        { id: '6692', name: 'Eclipse' },
        { id: '6610', name: 'Sundered Sky' },
        { id: '3078', name: 'Trinity Force' },
        { id: '3161', name: 'Spear of Shojin' },
        { id: '3153', name: 'Blade of the Ruined King' },
      ];

  const defensivePool: { id: string; name: string }[] = isEnchanter
    ? [
        { id: '3190', name: 'Locket of the Iron Solari' },
        { id: '3222', name: "Mikael's Blessing" },
        { id: '3107', name: 'Redemption' },
        { id: '3157', name: "Zhonya's Hourglass" },
      ]
    : isMage
    ? [
        { id: '3157', name: "Zhonya's Hourglass" },
        { id: '3102', name: "Banshee's Veil" },
        { id: '6657', name: 'Rod of Ages' },
        { id: '3165', name: 'Morellonomicon' },
      ]
    : isTank
    ? [
        { id: '6665', name: "Jak'Sho, The Protean" },
        { id: '3143', name: "Randuin's Omen" },
        { id: '3110', name: 'Frozen Heart' },
        { id: '3075', name: 'Thornmail' },
        { id: '2504', name: 'Kaenic Rookern' },
      ]
    : isMarksman
    ? [
        { id: '6673', name: 'Immortal Shieldbow' },
        { id: '3026', name: 'Guardian Angel' },
        { id: '3072', name: 'Bloodthirster' },
        { id: '3033', name: 'Mortal Reminder' },
      ]
    : [
        { id: '3053', name: "Sterak's Gage" },
        { id: '6333', name: "Death's Dance" },
        { id: '3156', name: 'Maw of Malmortius' },
        { id: '3065', name: 'Spirit Visage' },
        { id: '3026', name: 'Guardian Angel' },
      ];

  const pool = mode === 'offensive' ? offensivePool : defensivePool;
  const picks = pool.filter((cand) => !baseIds.has(cand.id));
  const items = baseCore.map((it) => ({ ...it }));
  let pickIdx = 0;
  for (const slotIdx of [4, 3, 2]) {
    if (pickIdx >= 2 || pickIdx >= picks.length) break;
    if (slotIdx < items.length) {
      items[slotIdx] = picks[pickIdx++];
    }
  }

  const boot =
    mode === 'offensive'
      ? isMage
        ? { id: '3020', name: "Sorcerer's Shoes", nameAr: "Sorcerer's Shoes" }
        : isMarksman
        ? { id: '3006', name: "Berserker's Greaves", nameAr: "Berserker's Greaves" }
        : { id: '3158', name: 'Ionian Boots of Lucidity', nameAr: 'Ionian Boots of Lucidity' }
      : live.boots?.id === '3047'
      ? { id: '3111', name: "Mercury's Treads", nameAr: "Mercury's Treads" }
      : { id: '3047', name: 'Plated Steelcaps', nameAr: 'Plated Steelcaps' };

  const baseRunes = [...(live.runes || [])];
  if (mode === 'defensive' && baseRunes.length >= 5) {
    baseRunes[baseRunes.length - 1] = 'Bone Plating';
  } else if (mode === 'offensive' && baseRunes.length >= 5) {
    baseRunes[baseRunes.length - 1] = isMage ? 'Scorch' : 'Sudden Impact';
  }

  return {
    id: `${id.toLowerCase()}-lol-${mode}`,
    labelAr: mode === 'offensive' ? 'بناء هجومي' : 'بناء دفاعي',
    labelEn: mode === 'offensive' ? 'Offensive' : 'Defensive',
    summaryAr: '',
    summaryEn: '',
    keystone: live.keystone || '—',
    runes: baseRunes,
    startingItems: [],
    skillPriority: live.skillPriority,
    items: items.map((it, idx) => ({
      id: it.id,
      name: it.name,
      nameAr: it.name,
      noteAr: `ترتيب الأداة ${idx + 1}`,
      noteEn: `Item slot ${idx + 1}`,
    })),
    spells: live.spells,
    boots: live.boots === null ? undefined : boot,
  };
}

function liveToPreset(
  live: LiveChampionData,
  id: string,
  game: 'lol-pc' | 'wild-rift',
): MultiBuildPreset {
  const baseSeen = new Set<string>();
  const sourceItems = live.items
    .filter((it) => {
      if (!it?.id || baseSeen.has(it.id)) return false;
      baseSeen.add(it.id);
      return true;
    })
    .slice(0, 5)
    .map((it) => ({ ...it }));
  const items = sourceItems.map((it, idx) => ({
    id: it.id,
    name: it.name,
    nameAr: it.name,
    noteAr: `ترتيب الأداة ${idx + 1}`,
    noteEn: `Item slot ${idx + 1}`,
  }));
  return {
    id: `${id.toLowerCase()}-${game === 'wild-rift' ? 'wr' : 'lol'}-standard`,
    labelAr: 'الأساسي',
    labelEn: 'Core',
    summaryAr: '',
    summaryEn: '',
    keystone: live.keystone || '—',
    runes: live.runes,
    startingItems: [],
    skillPriority: live.skillPriority,
    items,
    spells: live.spells,
    boots: live.boots ? { id: live.boots.id, name: live.boots.name, nameAr: live.boots.name } : undefined,
    bootEnchant: live.bootEnchant
      ? { id: live.bootEnchant.id, name: live.bootEnchant.name, nameAr: live.bootEnchant.nameAr || live.bootEnchant.name }
      : undefined,
  };
}

export function getLolCombos(champId: string): string[][] {
  return LOL_CHAMPION_DATA[champId.trim()]?.combos || [];
}

export function getChampionBuildsList(tags: string[], champId = ''): MultiBuildPreset[] {
  const id = champId.trim();
  const live = LOL_CHAMPION_DATA[id];
  if (live && live.items.length) {
    return [
      liveToPreset(live, id, 'lol-pc'),
      buildLolArchetypePreset('offensive', id, live, tags),
      buildLolArchetypePreset('defensive', id, live, tags),
    ];
  }
  const primary = tags[0] || 'Fighter';

  // 0. AP On-Hit Marksmen / Hybrids (Teemo, Kayle, Azir)
  if (['Teemo', 'Kayle', 'Azir'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-ap-onhit`,
        labelAr: `بناء ${id} (AP وسرعة هجوم)`,
        labelEn: `${id} AP Attack Speed`,
        summaryAr: `يعتمد بناء ${id} الصحيح على سرعة الهجوم مع ضرر سحري عبر Nashor's Tooth وLiandry's أو Rabadon's.`,
        summaryEn: `${id} scales with AP attack speed via Nashor's Tooth and Rabadon's.`,
        keystone: id === 'Teemo' ? 'Press the Attack / Aery' : 'Lethal Tempo',
        items: [
          { id: '3115', name: "Nashor's Tooth", nameAr: 'ناب ناشور', noteAr: 'سرعة هجوم وقوة قدرة عند الإصابة.', noteEn: 'Attack speed + AP on-hit.' },
          { id: '6653', name: "Liandry's Torment", nameAr: 'عذاب لياندري', noteAr: 'حرق مستمر وصحة.', noteEn: '%HP burn.' },
          { id: '4633', name: 'Riftmaker', nameAr: 'صانع الصدوع', noteAr: 'سرقة حياة شاملة واستمرارية.', noteEn: 'Omnivamp + sustain.' },
          { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'مضاعفة قوة القدرة.', noteEn: 'Massive AP spike.' },
          { id: '3157', name: "Zhonya's Hourglass", nameAr: 'ساعة زونيا الرملية', noteAr: 'حماية في القتال الجماعي.', noteEn: 'Stasis safety.' },
        ],
        spells: ['SummonerFlash', 'SummonerTeleport'],
      },
    ];
  }

  // 0b. Juggernauts (Darius, Garen, Sett, Nasus, Urgot, Volibear, Illaoi, Trundle, Yorick)
  if (['Darius', 'Garen', 'Sett', 'Nasus', 'Urgot', 'Volibear', 'Illaoi', 'Trundle', 'Yorick'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-juggernaut`,
        labelAr: `بناء ${id} (مقاتل ثقيل وصحة)`,
        labelEn: `${id} Juggernaut Bruiser`,
        summaryAr: `بناء المقاتل الثقيل القياسي لـ ${id}: ضرر قريب عالٍ مع سرعة لحاق ودروع للقتال الجماعي.`,
        summaryEn: `${id} core juggernaut build mixing Trinity/Cleaver with heavy HP & resistances.`,
        keystone: id === 'Garen' || id === 'Darius' ? 'Conqueror' : 'Grasp / Conqueror',
        items: [
          { id: '3078', name: 'Trinity Force', nameAr: 'قوة الثالوث', noteAr: 'ضرر وسرعة حركة.', noteEn: 'Spellblade + move speed.' },
          { id: '3071', name: 'Black Cleaver', nameAr: 'الساطور الأسود', noteAr: 'تكسير دروع وصحة.', noteEn: 'Armor shred + HP.' },
          { id: '3053', name: "Sterak's Gage", nameAr: 'معيار ستيراك', noteAr: 'حاجز مؤقت كبير في القتال.', noteEn: 'Lifeline shield.' },
          { id: '3742', name: "Dead Man's Plate", nameAr: 'لوح الرجل الميت', noteAr: 'سرعة للحاق بالخصوم.', noteEn: 'Move speed + armor.' },
          { id: '3065', name: 'Spirit Visage', nameAr: 'وجه الروح', noteAr: 'مقاومة سحر وتقوية العلاج.', noteEn: 'MR + heal amp.' },
        ],
        spells: ['SummonerFlash', 'SummonerHaste'],
      },
    ];
  }

  // 0c. True Frontline Tanks & AP Tanks (Ornn, Sion, Malphite, Shen, Poppy, Amumu, Zac, Maokai, Sejuani, Nunu, Singed, DrMundo, Chogath)
  if (['Ornn', 'Sion', 'Malphite', 'Shen', 'Poppy', 'Amumu', 'Zac', 'Maokai', 'Sejuani', 'Singed', 'DrMundo', 'Chogath', 'Skarner', 'TahmKench'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-tank`,
        labelAr: `بناء ${id} (مدافع صلب)`,
        labelEn: `${id} Frontline Tank`,
        summaryAr: `بناء المدافع الكامل لـ ${id} لتحمل ضرر الخصوم الخمسة وبدء القتالات بثبات.`,
        summaryEn: `Pure tank durability for ${id} with Sunfire, Heartsteel, and anti-heal.`,
        keystone: 'Grasp / Aftershock',
        items: [
          { id: '3068', name: 'Sunfire Aegis', nameAr: 'درع نار الشمس', noteAr: 'ضرر حرق مستمر ودروع.', noteEn: 'AoE burn + Armor.' },
          { id: '3084', name: 'Heartsteel', nameAr: 'قلب الفولاذ', noteAr: 'زيادة دائمة في الصحة القصوى.', noteEn: 'Infinite HP stacking.' },
          { id: '3075', name: 'Thornmail', nameAr: 'درع الأشواك', noteAr: 'دروع وتقليل العلاج.', noteEn: 'Armor + Grievous Wounds.' },
          { id: '3065', name: 'Spirit Visage', nameAr: 'وجه الروح', noteAr: 'مقاومة سحر.', noteEn: 'MR + heal amp.' },
          { id: '3742', name: "Dead Man's Plate", nameAr: 'لوح الرجل الميت', noteAr: 'سرعة لبدء القتال.', noteEn: 'Move speed + armor.' },
        ],
        spells: ['SummonerFlash', 'SummonerTeleport'],
      },
    ];
  }

  // 0d. Mana-Scaling Battlemages (Ryze, Kassadin, Cassiopeia, AurelionSol, Anivia)
  if (['Ryze', 'Kassadin', 'Cassiopeia', 'AurelionSol', 'Anivia'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-mana-mage`,
        labelAr: `بناء ${id} (مانا وأواخر المباراة)`,
        labelEn: `${id} Mana Scaling AP`,
        summaryAr: `بناء المانا وقوة القدرة المتصاعد لـ ${id} للسيطرة على أواخر المباراة بالصمود والضرر المستمر.`,
        summaryEn: `${id} Rod of Ages + Seraph's scaling for unstoppable late-game DPS.`,
        keystone: 'Conqueror / Phase Rush',
        items: [
          { id: '6657', name: 'Rod of Ages', nameAr: 'عصا العصور', noteAr: 'صحة ومانا وقوة قدرة متصاعدة.', noteEn: 'Scaling HP, Mana & AP.' },
          { id: '3003', name: "Archangel's Staff", nameAr: 'عصا رئيس الملائكة', noteAr: 'حاجز مؤقت ضخم من المانا.', noteEn: 'Mana scaling + Lifeline shield.' },
          { id: '3157', name: "Zhonya's Hourglass", nameAr: 'ساعة زونيا الرملية', noteAr: 'حماية ذهبية.', noteEn: 'Stasis safety.' },
          { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'أقصى قوة قدرة.', noteEn: 'Peak AP.' },
          { id: '3135', name: 'Void Staff', nameAr: 'عصا الفراغ', noteAr: 'اختراق مقاومة السحر.', noteEn: '% Magic Pen.' },
        ],
        spells: ['SummonerFlash', 'SummonerTeleport'],
      },
    ];
  }

  // 0e. AP Poke & Battle Mages (Galio, Gragas, Swain, Brand, Zyra, Morgana, Lux, Xerath, Velkoz)
  if (['Galio', 'Gragas', 'Swain', 'Brand', 'Zyra'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-ap-burn`,
        labelAr: `بناء ${id} (Liandry's وصمود)`,
        labelEn: `${id} AP Burn & Control`,
        summaryAr: `يركز بناء ${id} على حرق الصحة المستمر مع أدوات تمنح صحة وحماية في وسط القتال.`,
        summaryEn: `${id} sustained %HP burn and survivability in teamfights.`,
        keystone: id === 'Galio' ? 'Aftershock' : 'Arcane Comet / Conqueror',
        items: [
          { id: '6653', name: "Liandry's Torment", nameAr: 'عذاب لياندري', noteAr: 'حرق مستمر بنسبة من الصحة.', noteEn: '%HP burn over time.' },
          { id: '3116', name: "Rylai's Crystal Scepter", nameAr: 'صولجان ريلاي البلوري', noteAr: 'إبطاء مع كل ضربة سحر.', noteEn: 'Slows on spell hit.' },
          { id: '3157', name: "Zhonya's Hourglass", nameAr: 'ساعة زونيا الرملية', noteAr: 'حماية في وسط القتال.', noteEn: 'Stasis survival.' },
          { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'مضاعفة قوة القدرة.', noteEn: 'AP amplifier.' },
          { id: '3135', name: 'Void Staff', nameAr: 'عصا الفراغ', noteAr: 'اختراق مقاومة السحر.', noteEn: '% Magic Pen.' },
        ],
        spells: ['SummonerFlash', 'SummonerDot'],
      },
    ];
  }

  // 1. Wind Brothers & Crit Skirmishers (Yasuo, Yone, Tryndamere)
  if (['Yasuo', 'Yone', 'Tryndamere'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-crit`,
        labelAr: `بناء ${id} (ضربة حرجة وسرعة هجوم)`,
        labelEn: `${id} Signature Crit`,
        summaryAr: 'بناء الضربات الحرجة الكامل للوصول إلى 100% بسرعة مع سرقة حياة وصمود في القتال الجماعي.',
        summaryEn: '100% Crit scaling with attack speed and sustain for skirmishes.',
        keystone: 'Lethal Tempo / Conqueror',
        items: [
          { id: '3153', name: 'Blade of the Ruined King', nameAr: 'نصل الملك المحطم', noteAr: 'أول أداة ممتازة للاشتباكات وسرقة الحياة.', noteEn: 'Early sustain + %HP on-hit.' },
          { id: '3046', name: 'Phantom Dancer', nameAr: 'راقص الشبح', noteAr: 'سرعة هجوم وضربة حرجة وحركة.', noteEn: 'Attack speed + Crit + ghosting.' },
          { id: '3031', name: 'Infinity Edge', nameAr: 'نصل اللانهاية', noteAr: 'مضاعفة ضرر الضربة الحرجة.', noteEn: 'Massive Crit damage spike.' },
          { id: '6673', name: 'Immortal Shieldbow', nameAr: 'قوس الدرع الخالد', noteAr: 'حاجز مؤقت يحميك من الضرر الانفجاري.', noteEn: 'Lifeline shield vs burst.' },
          { id: '6333', name: "Death's Dance", nameAr: 'رقصة الموت', noteAr: 'صمود وعلاج مع الإقصاءات.', noteEn: 'Anti-burst sustain.' },
        ],
        spells: ['SummonerFlash', 'SummonerDot'],
      },
    ];
  }

  // 2. Spellblade / Tear ADCs (Ezreal, Corki, Smolder)
  if (['Ezreal', 'Corki', 'Smolder'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-sheen`,
        labelAr: `بناء ${id} (Trinity وMuramana)`,
        labelEn: `${id} Spellblade Poke`,
        summaryAr: 'تراكم المانا وتفعيل ضربة Sheen مع كل مهارة لإلحاق ضرر مستمر بعيد المدى.',
        summaryEn: 'Tear scaling with Sheen procs for heavy spell-weaving DPS.',
        keystone: 'Press the Attack / Conqueror',
        items: [
          { id: '3078', name: 'Trinity Force', nameAr: 'قوة الثالوث', noteAr: 'ضربة Sheen مضاعفة بعد كل Q.', noteEn: 'Core Spellblade proc.' },
          { id: '3004', name: 'Manamune', nameAr: 'ماناميون', noteAr: 'ضرر إضافي ضخم من المانا.', noteEn: 'Massive AD & on-hit from Mana.' },
          { id: '6694', name: "Serylda's Grudge", nameAr: 'ضغينة سيريلدا', noteAr: 'اختراق دروع وإبطاء بالمهارات.', noteEn: 'Armor Pen + ability slow.' },
          { id: '3110', name: 'Frozen Heart', nameAr: 'القلب المتجمد', noteAr: 'دروع ومانا ضد القتلة.', noteEn: 'Armor + Mana + AS slow.' },
          { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'أمان في أواخر المباراة.', noteEn: 'Revive safety.' },
        ],
        spells: ['SummonerFlash', 'SummonerHeal'],
      },
    ];
  }

  // 3. Burst / Lethality-Crit ADCs (Jhin, MissFortune, Samira, Draven)
  if (['Jhin', 'MissFortune', 'Samira', 'Draven'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-burst`,
        labelAr: `بناء ${id} (Collector وIE)`,
        labelEn: `${id} Burst Crit`,
        summaryAr: 'ضرر انفجاري عالٍ في الضربات الأولى مع Collector وInfinity Edge لإعدام الأهداف الهشة.',
        summaryEn: 'High-AD burst Crit build focused on Collector + Infinity Edge.',
        keystone: id === 'Jhin' ? 'Fleet Footwork' : 'Conqueror / Press the Attack',
        items: [
          { id: '6676', name: 'The Collector', nameAr: 'الجامع', noteAr: 'إعدام الخصم تحت 5% من الصحة.', noteEn: 'Lethality + Crit + 5% execute.' },
          { id: '3031', name: 'Infinity Edge', nameAr: 'نصل اللانهاية', noteAr: 'أقوى ضربة حاسمة.', noteEn: 'Massive Crit amplifier.' },
          { id: '3094', name: 'Rapid Firecannon', nameAr: 'مدفع النيران السريعة', noteAr: 'مدى إضافي للضربة.', noteEn: 'Extended range poke.' },
          { id: '3036', name: "Lord Dominik's Regards", nameAr: 'تقدير اللورد دومينيك', noteAr: 'اختراق دروع المدافعين.', noteEn: '% Armor Penetration.' },
          { id: '3072', name: 'Bloodthirster', nameAr: 'متعطش الدماء', noteAr: 'سرقة حياة عالية.', noteEn: 'Lifesteal + shield.' },
        ],
        spells: ['SummonerFlash', 'SummonerBarrier'],
      },
    ];
  }

  // 4. On-Hit Hypercarries (Vayne, Kaisa, KogMaw, Kalista, Varus)
  if (['Vayne', 'Kaisa', 'KogMaw', 'Kalista', 'Varus'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-onhit`,
        labelAr: `بناء ${id} (On-Hit وRageblade)`,
        labelEn: `${id} On-Hit Shred`,
        summaryAr: 'بناء سرعة الهجوم والتأثيرات عند الإصابة لإذابة المدافعين وتفعيل القدرة الكامنة بسرعة مضاعفة.',
        summaryEn: 'Rapid attack speed and Guinsoo on-hit triggers to melt tanks.',
        keystone: 'Lethal Tempo / Hail of Blades',
        items: [
          { id: '3153', name: 'Blade of the Ruined King', nameAr: 'نصل الملك المحطم', noteAr: 'ضرر نسبة من الصحة وإبطاء.', noteEn: '% Current HP on-hit.' },
          { id: '3124', name: "Guinsoo's Rageblade", nameAr: 'نصل الغضب غوينسو', noteAr: 'تفعيل التأثيرات عند الإصابة مرتين.', noteEn: 'Doubles on-hit procs.' },
          { id: '6672', name: 'Kraken Slayer', nameAr: 'قاتل الكراكن', noteAr: 'ضرر كل 3 ضربات.', noteEn: '3rd-hit burst.' },
          { id: '3091', name: "Wit's End", nameAr: 'نهاية الحيلة', noteAr: 'مقاومة سحر وسرعة.', noteEn: 'MR + Tenacity.' },
          { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'فرصة حياة ثانية.', noteEn: 'Revive passive.' },
        ],
        spells: ['SummonerFlash', 'SummonerHeal'],
      },
    ];
  }

  // 5. Enchanter Supports (Lulu, Nami, Janna, Soraka, Sona, Yuumi, Milio, Karma, Seraphine, Renata, Zilean, Bard, Ivern)
  if (['Lulu', 'Nami', 'Janna', 'Soraka', 'Sona', 'Yuumi', 'Milio', 'Karma', 'Seraphine', 'Renata', 'Zilean', 'Bard', 'Ivern'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-enchanter`,
        labelAr: `بناء ${id} (علاج ودروع للفريق)`,
        labelEn: `${id} Enchanter Support`,
        summaryAr: 'تقوية العلاج والحواجز المؤقتة وزيادة سرعة هجوم الرامي في القتال الجماعي.',
        summaryEn: 'Maximizes heal/shield power and attack-speed buffs for your carry.',
        keystone: 'Summon Aery / Guardian',
        items: [
          { id: '6617', name: 'Moonstone Renewer', nameAr: 'حجر القمر المنعش', noteAr: 'ينقل العلاج والحاجز المؤقت لحليف آخر.', noteEn: 'Chain healing & shielding.' },
          { id: '3504', name: 'Ardent Censer', nameAr: 'المبخرة المتقدة', noteAr: 'يزيد سرعة هجوم الرامي.', noteEn: 'Attack speed buff on shield/heal.' },
          { id: '6616', name: 'Staff of Flowing Water', nameAr: 'عصا المياه الجارية', noteAr: 'يزيد تقليل مدة الانتظار وقوة القدرة.', noteEn: 'Ability haste + AP buff.' },
          { id: '3107', name: 'Redemption', nameAr: 'الفداء', noteAr: 'علاج جماعي في القتال.', noteEn: 'AoE team heal.' },
          { id: '3222', name: "Mikael's Blessing", nameAr: 'بركة ميكايل', noteAr: 'يزيل التقييد عن حامل الضرر.', noteEn: 'Cleanse ally CC.' },
        ],
        spells: ['SummonerFlash', 'SummonerExhaust'],
      },
    ];
  }

  // 6. Engage / Hook Supports (Thresh, Blitzcrank, Nautilus, Leona, Alistar, Rakan, Braum)
  if (['Thresh', 'Blitzcrank', 'Nautilus', 'Leona', 'Alistar', 'Rakan', 'Braum'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-engage`,
        labelAr: `بناء ${id} (دروع وبدء قتال)`,
        labelEn: `${id} Engage Tank`,
        summaryAr: 'دروع ومقاومة سحر مناسبة التكلفة لحماية الفريق وبدء القتال بثبات.',
        summaryEn: 'Cost-effective armor, MR, and aura protection for teamfight engages.',
        keystone: 'Aftershock / Glacial Augment',
        items: [
          { id: '3190', name: 'Locket of the Iron Solari', nameAr: 'قلادة سولاري الحديدية', noteAr: 'درع جماعي ضد الضرر الانفجاري.', noteEn: 'AoE team shield active.' },
          { id: '3050', name: "Zeke's Convergence", nameAr: 'تقارب زيك', noteAr: 'إبطاء وضرر مع استخدام قدرة R.', noteEn: 'Slow aura on Ult cast.' },
          { id: '3109', name: "Knight's Vow", nameAr: 'عهد الفارس', noteAr: 'يتحمل جزءًا من ضرر الرامي.', noteEn: 'Redirects carry damage.' },
          { id: '3075', name: 'Thornmail', nameAr: 'درع الأشواك', noteAr: 'دروع وتقليل العلاج.', noteEn: 'Armor + Grievous Wounds.' },
          { id: '3110', name: 'Frozen Heart', nameAr: 'القلب المتجمد', noteAr: 'يقلل سرعة هجوم الأعداء.', noteEn: 'AS slow aura.' },
        ],
        spells: ['SummonerFlash', 'SummonerDot'],
      },
    ];
  }

  // 6b. Senna & Pyke
  if (id === 'Senna') {
    return [
      {
        id: 'senna-support',
        labelAr: 'بناء Senna (مدى وضربة حرجة)',
        labelEn: 'Senna Marksman Support',
        summaryAr: 'بناء Senna: مدى هجوم أطول باستخدام Rapid Firecannon مع Infinity Edge واختراق الدروع.',
        summaryEn: 'Senna range & Crit scaling build.',
        keystone: 'Fleet Footwork / Grasp',
        items: [
          { id: '3094', name: 'Rapid Firecannon', nameAr: 'مدفع النيران السريعة', noteAr: 'مدى أطول للضربات.', noteEn: 'Extended range.' },
          { id: '3031', name: 'Infinity Edge', nameAr: 'نصل اللانهاية', noteAr: 'مضاعفة الضربة الحرجة.', noteEn: 'Crit spike.' },
          { id: '3036', name: "Lord Dominik's Regards", nameAr: 'تقدير اللورد دومينيك', noteAr: 'اختراق دروع.', noteEn: '% Armor Pen.' },
          { id: '3814', name: 'Edge of Night', nameAr: 'حافة الليل', noteAr: 'درع ضد التقييد.', noteEn: 'Spellshield.' },
          { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'حياة ثانية.', noteEn: 'Revive safety.' },
        ],
        spells: ['SummonerFlash', 'SummonerHeal'],
      },
    ];
  }

  if (id === 'Pyke') {
    return [
      {
        id: 'pyke-lethality',
        labelAr: 'بناء Pyke (Lethality)',
        labelEn: 'Pyke Lethality Support',
        summaryAr: 'بناء Pyke: أعلى اختراق دروع (Lethality) وسرعة تجوال لتنفيذ الإعدام بقدرة R.',
        summaryEn: 'Pyke Lethality & roaming build for R executes.',
        keystone: 'Hail of Blades',
        items: [
          { id: '3142', name: "Youmuu's Ghostblade", nameAr: 'نصل شبح يومو', noteAr: 'سرعة تجوال وLethality.', noteEn: 'Roam speed + Lethality.' },
          { id: '6692', name: 'Eclipse', nameAr: 'الكسوف', noteAr: 'حاجز مؤقت وضرر.', noteEn: 'Shield + burst.' },
          { id: '3814', name: 'Edge of Night', nameAr: 'حافة الليل', noteAr: 'درع ضد التقييد.', noteEn: 'Spellshield.' },
          { id: '6694', name: "Serylda's Grudge", nameAr: 'ضغينة سيريلدا', noteAr: 'اختراق دروع وإبطاء.', noteEn: 'Armor Pen + slow.' },
          { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'أمان في القتال.', noteEn: 'Revive safety.' },
        ],
        spells: ['SummonerFlash', 'SummonerDot'],
      },
    ];
  }

  // 7. Manaless AP Assassins & Bruisers (Akali, Katarina, Vladimir, Mordekaiser, Kennen, Rumble)
  if (['Akali', 'Katarina', 'Vladimir', 'Mordekaiser', 'Kennen', 'Rumble'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-ap`,
        labelAr: `بناء ${id} (AP دون مانا)`,
        labelEn: `${id} Manaless AP`,
        summaryAr: 'بناء سحري مخصص دون أي أداة مانا مهدرة — يركز على الاختراق السحري وسرقة الحياة الشاملة وZhonya.',
        summaryEn: 'Pure AP burst and sustain with zero wasted mana stats.',
        keystone: id === 'Katarina' || id === 'Akali' ? 'Electrocute / Conqueror' : 'Conqueror / Phase Rush',
        items: [
          { id: '3152', name: 'Hextech Rocketbelt', nameAr: 'حزام الصاروخ', noteAr: 'اندفاع إضافي وصحة.', noteEn: 'Dash gap-closer + Magic Pen.' },
          { id: '4633', name: 'Riftmaker', nameAr: 'صانع الصدوع', noteAr: 'سرقة حياة شاملة وضرر حقيقي في القتال.', noteEn: 'Omnivamp + ramping damage.' },
          { id: '4645', name: 'Shadowflame', nameAr: 'لهيب الأشباح', noteAr: 'اختراق سحري عالٍ.', noteEn: 'Magic Pen burst.' },
          { id: '3157', name: "Zhonya's Hourglass", nameAr: 'ساعة زونيا الرملية', noteAr: 'حماية أثناء القتال الجماعي.', noteEn: 'Stasis survival.' },
          { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'أقصى قوة قدرة.', noteEn: 'Peak AP scaling.' },
        ],
        spells: ['SummonerFlash', 'SummonerDot'],
      },
    ];
  }

  // 8. On-Hit / Spellblade AP Fighters (Diana, Gwen, Ekko, Sylas)
  if (['Diana', 'Gwen', 'Ekko', 'Sylas'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-ap-fighter`,
        labelAr: `بناء ${id} (Lich Bane / Nashor's)`,
        labelEn: `${id} AP Skirmisher`,
        summaryAr: 'ضرر سحري قوي مع الضربات الأساسية واستمرارية في الاشتباكات.',
        summaryEn: 'Blends spellweaving and auto-attack AP scaling for skirmishes.',
        keystone: id === 'Ekko' ? 'Electrocute' : 'Conqueror',
        items: [
          { id: '3100', name: 'Lich Bane', nameAr: 'آفة الموتى', noteAr: 'ضرر سحري مع الضربة بعد القدرة.', noteEn: 'AP Spellblade burst.' },
          { id: '3115', name: "Nashor's Tooth", nameAr: 'ناب ناشور', noteAr: 'سرعة هجوم وقوة قدرة عند الإصابة.', noteEn: 'Attack speed + AP on-hit.' },
          { id: '3157', name: "Zhonya's Hourglass", nameAr: 'ساعة زونيا الرملية', noteAr: 'حماية عند الدخول في وسط الخصوم.', noteEn: 'Dive stasis.' },
          { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'مضاعفة قوة القدرة.', noteEn: 'Massive AP spike.' },
          { id: '3135', name: 'Void Staff', nameAr: 'عصا الفراغ', noteAr: 'اختراق مقاومة السحر.', noteEn: '% Magic Pen.' },
        ],
        spells: ['SummonerFlash', 'SummonerTeleport'],
      },
    ];
  }

  // 9. Duelist / Trinity Fighters (Irelia, Jax, Fiora, Camille)
  if (['Irelia', 'Jax', 'Fiora', 'Camille'].includes(id)) {
    return [
      {
        id: `${id.toLowerCase()}-duelist`,
        labelAr: `بناء ${id} (Trinity ومبارزة)`,
        labelEn: `${id} Split-Push Duelist`,
        summaryAr: 'أعلى قوة في المواجهات الفردية (1v1) وتدمير الأبراج مع Trinity وSundered Sky.',
        summaryEn: 'Elite 1v1 dueling and turret pressure with Spellblade + sustain.',
        keystone: id === 'Jax' || id === 'Camille' ? 'Grasp / Conqueror' : 'Conqueror / Lethal Tempo',
        items: [
          { id: '3078', name: 'Trinity Force', nameAr: 'قوة الثالوث', noteAr: 'ضربة Sheen وسرعة حركة.', noteEn: 'Core Spellblade + AS.' },
          { id: '3153', name: 'Blade of the Ruined King', nameAr: 'نصل الملك المحطم', noteAr: 'إذابة المدافعين وسرقة حياة.', noteEn: '%HP on-hit + sustain.' },
          { id: '6610', name: 'Sundered Sky', nameAr: 'السماء المشقوقة', noteAr: 'ضربة حرجة وعلاج في بداية كل اشتباك.', noteEn: 'Guaranteed crit + heal.' },
          { id: '6333', name: "Death's Dance", nameAr: 'رقصة الموت', noteAr: 'صمود ضد الضرر الجسدي.', noteEn: 'Anti-burst sustain.' },
          { id: '3053', name: "Sterak's Gage", nameAr: 'معيار ستيراك', noteAr: 'حاجز مؤقت في قتال الفريق.', noteEn: 'Lifeline shield.' },
        ],
        spells: ['SummonerFlash', 'SummonerTeleport'],
      },
    ];
  }

  if (primary === 'Mage') {
    return [
      {
        id: 'mage-burst',
        labelAr: 'بناء الضرر الانفجاري الفوري',
        labelEn: 'Burst One-Shot',
        summaryAr: 'بناء تدمير فوري للأهداف الهشة مع اختراق سحري عالٍ ومدة انتظار قصيرة.',
        summaryEn: 'High AP burst and Magic Penetration to delete squishy targets instantly.',
        keystone: 'Electrocute / First Strike',
        items: [
          { id: '6655', name: 'Luden\'s Echo', nameAr: 'صدى لودين', noteAr: 'مانا وضرر انفجاري إضافي في المسار.', noteEn: 'Mana + burst poke proc.' },
          { id: '4645', name: 'Shadowflame', nameAr: 'لهيب الأشباح', noteAr: 'يزيد الضرر عند انخفاض صحة الخصم.', noteEn: 'Crit magic damage on low HP enemies.' },
          { id: '3089', name: 'Rabadon\'s Deathcap', nameAr: 'قبعة رابادون للموت', noteAr: 'يضاعف قوة القدرة بنسبة كبيرة.', noteEn: 'Massive AP multiplier.' },
          { id: '3157', name: 'Zhonya\'s Hourglass', nameAr: 'ساعة زونيا الرملية', noteAr: 'حماية ذهبية ضد القتلة.', noteEn: 'Stasis survival vs dive.' },
          { id: '3135', name: 'Void Staff', nameAr: 'عصا الفراغ', noteAr: 'اختراق مقاومة السحر ضد المدافعين.', noteEn: '% Magic Penetration vs tanks.' },
        ],
        spells: ['SummonerFlash', 'SummonerDot'],
      },
      {
        id: 'mage-scaling',
        labelAr: 'بناء التحكم وأواخر المباراة',
        labelEn: 'Control & Burn DPS',
        summaryAr: 'ممتاز ضد الفرق الصلبة والقتالات الطويلة؛ يمنح صحة إضافية وحرقًا مستمرًا.',
        summaryEn: 'Sustained burn damage and survivability for extended teamfights.',
        keystone: 'Arcane Comet / Conqueror',
        items: [
          { id: '6653', name: 'Liandry\'s Torment', nameAr: 'عذاب لياندري', noteAr: 'حرق مستمر حسب صحة الخصم.', noteEn: '% Max HP burn over time.' },
          { id: '4628', name: 'Horizon Focus', nameAr: 'تركيز الأفق', noteAr: 'يكشف الخصم ويزيد الضرر بنسبة 10%.', noteEn: '10% damage amp at range.' },
          { id: '3116', name: 'Rylai\'s Crystal Scepter', nameAr: 'صولجان ريلاي البلوري', noteAr: 'إبطاء الخصوم مع كل ضربة سحر.', noteEn: 'Slows enemies on spell hits.' },
          { id: '3137', name: 'Cryptbloom', nameAr: 'زهرة القبو', noteAr: 'اختراق سحري وعلاج للفريق.', noteEn: 'Magic Pen + AoE heal on takedown.' },
          { id: '3089', name: 'Rabadon\'s Deathcap', nameAr: 'قبعة رابادون للموت', noteAr: 'أقصى قوة قدرة في أواخر المباراة.', noteEn: 'Peak late-game AP.' },
        ],
        spells: ['SummonerFlash', 'SummonerTeleport'],
      },
    ];
  }

  if (primary === 'Marksman') {
    return [
      {
        id: 'adc-crit',
        labelAr: 'بناء الضربات الحرجة الكلاسيكي',
        labelEn: 'Crit Hypercarry',
        summaryAr: 'أعلى ضرر في القتال الجماعي خلال منتصف وأواخر المباراة بضربات حرجة مضاعفة.',
        summaryEn: 'Maximum late-game teamfight DPS with 100% Critical Strike scaling.',
        keystone: 'Lethal Tempo',
        items: [
          { id: '3032', name: 'Yun Tal Wildarrows', nameAr: 'سهام يون تال البرية', noteAr: 'بداية مثالية لرماة الضربات الحرجة.', noteEn: 'Attack speed + stacking Crit chance.' },
          { id: '3031', name: 'Infinity Edge', nameAr: 'نصل اللانهاية', noteAr: 'يزيد ضرر الضربة الحرجة بشكل هائل.', noteEn: 'Massive Crit damage amplifier.' },
          { id: '3085', name: 'Runaan\'s Hurricane', nameAr: 'إعصار رونان', noteAr: 'إصابة 3 أهداف في الوقت نفسه.', noteEn: 'Multi-target bolts in teamfights.' },
          { id: '3036', name: 'Lord Dominik\'s Regards', nameAr: 'تقدير اللورد دومينيك', noteAr: 'اختراق الدروع ضد المدافعين.', noteEn: 'Armor penetration vs tanks.' },
          { id: '3072', name: 'Bloodthirster', nameAr: 'متعطش الدماء', noteAr: 'سرقة حياة وحاجز مؤقت للحماية.', noteEn: 'Lifesteal + overheal shield.' },
        ],
        spells: ['SummonerFlash', 'SummonerBarrier'],
      },
      {
        id: 'adc-onhit',
        labelAr: 'بناء التأثيرات عند الإصابة وسرعة الهجوم',
        labelEn: 'On-Hit Shredder',
        summaryAr: 'ممتاز ضد المدافعين أصحاب الصحة العالية، مع سرعة هجوم فائقة وضرر مختلط.',
        summaryEn: 'Melts tank frontlines with rapid attack speed and %HP on-hit damage.',
        keystone: 'Press the Attack / Lethal Tempo',
        items: [
          { id: '3153', name: 'Blade of the Ruined King', nameAr: 'نصل الملك المحطم', noteAr: 'ضرر بنسبة من صحة الخصم وإبطاء.', noteEn: '% Current HP on-hit + slow.' },
          { id: '3124', name: 'Guinsoo\'s Rageblade', nameAr: 'نصل الغضب غوينسو', noteAr: 'يفعّل التأثيرات عند الإصابة مرتين كل 3 ضربات.', noteEn: 'Doubles on-hit triggers.' },
          { id: '6672', name: 'Kraken Slayer', nameAr: 'قاتل الكراكن', noteAr: 'ضرر إضافي كل 3 ضربات.', noteEn: 'Bonus 3rd-hit burst.' },
          { id: '3091', name: 'Wit\'s End', nameAr: 'نهاية الحيلة', noteAr: 'مقاومة سحر وسرعة هجوم.', noteEn: 'Magic Resist + Tenacity + On-hit.' },
          { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'فرصة حياة ثانية في القتال.', noteEn: 'Revive safety in late game.' },
        ],
        spells: ['SummonerFlash', 'SummonerHeal'],
      },
    ];
  }

  if (primary === 'Assassin') {
    return [
      {
        id: 'assassin-lethality',
        labelAr: 'بناء Lethality والإقصاء الفوري',
        labelEn: 'Full Lethality One-Shot',
        summaryAr: 'ضرر هائل في بداية ومنتصف المباراة لاصطياد الرامي والساحر في ثانية.',
        summaryEn: 'Explosive early/mid-game burst to assassinate backline carries.',
        keystone: 'Electrocute / First Strike',
        items: [
          { id: '3142', name: 'Youmuu\'s Ghostblade', nameAr: 'نصل شبح يومو', noteAr: 'سرعة حركة للتجوال والهجمات المفاجئة.', noteEn: 'Out-of-combat speed + active sprint.' },
          { id: '6692', name: 'Eclipse', nameAr: 'الكسوف', noteAr: 'حاجز مؤقت وضرر بنسبة من الصحة في الاشتباكات.', noteEn: 'Burst proc + dueling shield.' },
          { id: '6694', name: 'Serylda\'s Grudge', nameAr: 'ضغينة سيريلدا', noteAr: 'اختراق دروع وإبطاء بالمهارات.', noteEn: 'Armor Pen + ability slow.' },
          { id: '3814', name: 'Edge of Night', nameAr: 'حافة الليل', noteAr: 'درع يصد أول مهارة تقييد.', noteEn: 'Spellshield against crowd control.' },
          { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'أمان عند الدخول في القتال الجماعي.', noteEn: 'Revive passive.' },
        ],
        spells: ['SummonerFlash', 'SummonerDot'],
      },
      {
        id: 'assassin-bruiser',
        labelAr: 'بناء المقاتل للاستمرارية',
        labelEn: 'Bruiser / Extended Fight',
        summaryAr: 'إذا كان فريق الخصم يضم مدافعين أو تقييدًا ثقيلًا، يمنحك هذا البناء صحة أعلى وقدرة أطول على القتال.',
        summaryEn: 'More HP and ability haste when facing tanky or heavy-CC teams.',
        keystone: 'Conqueror',
        items: [
          { id: '6692', name: 'Eclipse', nameAr: 'الكسوف', noteAr: 'حاجز مؤقت متكرر في القتال.', noteEn: 'Short-CD shield & burst.' },
          { id: '3071', name: 'Black Cleaver', nameAr: 'الساطور الأسود', noteAr: 'تكسير دروع وصحة وسرعة.', noteEn: 'Armor shred + health.' },
          { id: '6333', name: 'Death\'s Dance', nameAr: 'رقصة الموت', noteAr: 'يؤجل الضرر ويعالجك عند الإقصاءات.', noteEn: 'Damage stagger + takedown heal.' },
          { id: '3156', name: 'Maw of Malmortius', nameAr: 'فم مالمورتيوس', noteAr: 'درع ضد السحر.', noteEn: 'Lifeline shield vs AP.' },
          { id: '3053', name: 'Sterak\'s Gage', nameAr: 'معيار ستيراك', noteAr: 'حاجز مؤقت ضخم عند انخفاض صحتك.', noteEn: 'Massive lifeline shield.' },
        ],
        spells: ['SummonerFlash', 'SummonerTeleport'],
      },
    ];
  }

  // Fighter / Tank / Support default multi-builds
  return [
    {
      id: 'core-meta',
      labelAr: 'البناء الأساسي',
      labelEn: 'Standard Meta',
      summaryAr: 'أفضل توازن بين الضرر والبقاء في القتال الجماعي، ومناسب لمعظم المباريات.',
      summaryEn: 'Balanced damage and durability for most ranked matchups.',
      keystone: primary === 'Support' ? 'Aftershock / Aery' : primary === 'Tank' ? 'Grasp of the Undying' : 'Conqueror',
      items: [
        { id: '6692', name: 'Eclipse', nameAr: 'الكسوف', noteAr: 'حاجز مؤقت وضرر سريع في الاشتباكات.', noteEn: 'Quick trade shield + burst.' },
        { id: '6610', name: 'Sundered Sky', nameAr: 'السماء المشقوقة', noteAr: 'أول ضربة حرجة وعلاج مضمون.', noteEn: 'Guaranteed crit + heal on first hit.' },
        { id: '3071', name: 'Black Cleaver', nameAr: 'الساطور الأسود', noteAr: 'تكسير دروع المدافعين.', noteEn: 'Stacks armor shred.' },
        { id: '3053', name: 'Sterak\'s Gage', nameAr: 'معيار ستيراك', noteAr: 'حماية من الضرر الانفجاري.', noteEn: 'Anti-burst lifeline shield.' },
        { id: '6333', name: 'Death\'s Dance', nameAr: 'رقصة الموت', noteAr: 'صمود وعلاج مع الإقصاءات.', noteEn: 'Survive dive + heal on kills.' },
      ],
      spells: ['SummonerFlash', 'SummonerTeleport'],
    },
    {
      id: 'tank-frontline',
      labelAr: 'بناء المدافع والصف الأمامي',
      labelEn: 'Full Frontline Tank',
      summaryAr: 'عندما يحتاج فريقك إلى مدافع يتحمل ضرر الأعداء الخمسة ويبدأ القتال.',
      summaryEn: 'Maximum armor, MR, and health to anchor teamfights.',
      keystone: 'Grasp / Aftershock',
      items: [
        { id: '3068', name: 'Sunfire Aegis', nameAr: 'درع نار الشمس', noteAr: 'ضرر حرق مستمر حولك.', noteEn: 'AoE burn aura + Armor.' },
        { id: '3084', name: 'Heartsteel', nameAr: 'قلب الفولاذ', noteAr: 'زيادة دائمة في الصحة القصوى طوال المباراة.', noteEn: 'Infinite max HP stacking.' },
        { id: '3075', name: 'Thornmail', nameAr: 'درع الأشواك', noteAr: 'عكس الضرر وتقليل العلاج.', noteEn: 'Reflects damage + Grievous Wounds.' },
        { id: '3065', name: 'Spirit Visage', nameAr: 'وجه الروح', noteAr: 'يزيد قوة كل العلاج والحواجز المؤقتة.', noteEn: 'Amplifies all healing & shields.' },
        { id: '3742', name: 'Dead Man\'s Plate', nameAr: 'لوح الرجل الميت', noteAr: 'سرعة حركة لبدء القتال.', noteEn: 'Momentum speed + armor.' },
      ],
      spells: ['SummonerFlash', 'SummonerTeleport'],
    },
  ];
}

// Smart build template for any of the 169+ champions from Data Dragon
export function getRecommendedBuildByTags(tags: string[]): {
  roleAr: string;
  roleEn: string;
  keystone: string;
  items: { id: string; name: string }[];
  spells: string[];
} {
  const primary = tags[0] || 'Fighter';
  if (primary === 'Mage') {
    return {
      roleAr: 'Mid / Mage',
      roleEn: 'Mid / Mage',
      keystone: 'Arcane Comet / Electrocute',
      items: [
        { id: '6655', name: 'Luden\'s Companion' },
        { id: '4645', name: 'Shadowflame' },
        { id: '3089', name: 'Rabadon\'s Deathcap' },
        { id: '3157', name: 'Zhonya\'s Hourglass' },
        { id: '3135', name: 'Void Staff' },
      ],
      spells: ['SummonerFlash', 'SummonerTeleport'],
    };
  }
  if (primary === 'Marksman') {
    return {
      roleAr: 'Bot / ADC',
      roleEn: 'Bot / ADC',
      keystone: 'Lethal Tempo / Press the Attack',
      items: [
        { id: '3032', name: 'Yun Tal Wildarrows' },
        { id: '3031', name: 'Infinity Edge' },
        { id: '3094', name: 'Rapid Firecannon' },
        { id: '3036', name: 'Lord Dominik\'s Regards' },
        { id: '3072', name: 'Bloodthirster' },
      ],
      spells: ['SummonerFlash', 'SummonerBarrier'],
    };
  }
  if (primary === 'Assassin') {
    return {
      roleAr: 'Mid / Jungle Assassin',
      roleEn: 'Assassin',
      keystone: 'Electrocute / Conqueror',
      items: [
        { id: '3142', name: 'Youmuu\'s Ghostblade' },
        { id: '6692', name: 'Eclipse' },
        { id: '6694', name: 'Serylda\'s Grudge' },
        { id: '3814', name: 'Edge of Night' },
        { id: '3026', name: 'Guardian Angel' },
      ],
      spells: ['SummonerFlash', 'SummonerDot'],
    };
  }
  if (primary === 'Support') {
    return {
      roleAr: 'Support',
      roleEn: 'Support',
      keystone: 'Summon Aery / Guardian',
      items: [
        { id: '3865', name: 'World Atlas' },
        { id: '3190', name: 'Locket / Shurelya' },
        { id: '3504', name: 'Ardent Censer' },
        { id: '3107', name: 'Redemption' },
        { id: '3222', name: 'Mikael\'s Blessing' },
      ],
      spells: ['SummonerFlash', 'SummonerExhaust'],
    };
  }
  if (primary === 'Tank') {
    return {
      roleAr: 'Top / Support Tank',
      roleEn: 'Tank',
      keystone: 'Grasp of the Undying / Aftershock',
      items: [
        { id: '3068', name: 'Sunfire Aegis' },
        { id: '3084', name: 'Heartsteel' },
        { id: '3075', name: 'Thornmail' },
        { id: '3065', name: 'Spirit Visage' },
        { id: '3742', name: 'Dead Man\'s Plate' },
      ],
      spells: ['SummonerFlash', 'SummonerTeleport'],
    };
  }
  // Fighter default
  return {
    roleAr: 'Top / Jungle Fighter',
    roleEn: 'Fighter',
    keystone: 'Conqueror',
    items: [
      { id: '6692', name: 'Eclipse' },
      { id: '6610', name: 'Sundered Sky' },
      { id: '3071', name: 'Black Cleaver' },
      { id: '3053', name: 'Sterak\'s Gage' },
      { id: '6333', name: 'Death\'s Dance' },
    ],
    spells: ['SummonerFlash', 'SummonerTeleport'],
  };
}
