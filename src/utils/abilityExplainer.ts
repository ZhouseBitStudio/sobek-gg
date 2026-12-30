import type { Lang } from '../types';

/**
 * Turns an ability description into a beginner-friendly explainer.
 *
 * The text itself comes from Riot (Arabic or English), so nothing is invented:
 * we detect the jargon that actually appears in the description and attach a
 * short explanation, plus usage hints derived from what the ability does.
 */

export interface AbilityTerm {
  id: string;
  ar: string;
  en: string;
  explainAr: string;
  explainEn: string;
}

interface TermMatcher extends AbilityTerm {
  re: RegExp;
}

const TERMS: TermMatcher[] = [
  {
    id: 'cc',
    re: /تحكم|ذهول|تثبيت|إسكات|إعاقة حركة|خضوع|إخافة|فتنة|تسحر|يفتن|استفزاز|يصعق|يذهل|يخوف|يستفز|يجذر|يثبت|يطيح|يرمي بهم في الهواء|يرفع.*الهواء|crowd control|\bcc\b|stun|root|silence|knock|charm|taunt|fear|suspend|displace|airborne|toss(?:es|ing)?[^.]{0,30}air|decelerating|disabling|شل الحركة|ينقص سرعتي/i,
    ar: 'تأثيرات التحكم (CC)',
    en: 'Crowd Control (CC)',
    explainAr: 'أي تأثير يمنع الهدف من الحركة أو من استخدام مهاراته، مثل الذهول أو التثبيت أو الإسكات أو الرفع في الهواء، بحسب نوع التحكم المكتوب في المهارة نفسها.',
    explainEn: 'Anything that stops a target moving or casting: stun, root, silence, knock-up… exactly as written in the ability itself.',
  },
  {
    id: 'shield',
    // "دروع" is armor, "درع" is a shield.
    re: /درع(?!و)|shield/i,
    ar: 'الدرع (Shield)',
    en: 'Shield',
    explainAr: 'حماية مؤقتة تمتص الضرر قبل أن يصل إلى الصحة، ثم تختفي بعد مدة أو عندما تُكسر.',
    explainEn: 'Temporary protection that soaks damage before your health, then expires or breaks.',
  },
  {
    id: 'heal',
    re: /يعالج|تعالج|علاج|شفاء|بيهيل|يهيل|هيل|يستعيد الصحة|يستعيد صحته|heal(?!th)/i,
    ar: 'العلاج (Heal)',
    en: 'Healing',
    explainAr: 'يعيد جزءًا من صحتك أو من صحة حليفك.',
    explainEn: 'Restores health to you or an ally.',
  },
  {
    id: 'lifesteal',
    re: /سرقة الحياة|سرقة حياة|lifesteal|omnivamp|امتصاص/i,
    ar: 'سرقة الحياة (Lifesteal)',
    en: 'Lifesteal',
    explainAr: 'تستعيد صحتك بنسبة من الضرر الذي تلحقه.',
    explainEn: 'Heals you for a share of the damage you deal.',
  },
  {
    id: 'dash',
    re: /اندفاع|وثبة|يندفع|ينقض|يقفز|ينتقل|يشد نفسه|يسحب نفسه|يثب|يتشقلب|يتدحرج|يطير نحو|يطير لمسافة|يحلق|تتقدم|blink|dash|leap|lunges?|charges? (?:at|toward|to|forward)|pulls? (?:himself|herself|itself)|tumbles?|rolls? evasively|steps? forward|flies (?:to|a short)|takes flight|propels? (?:himself|herself|itself|her|him) to|launch(?:es)? (?:himself|herself|itself)|teleport(?:s|ing)? to/i,
    ar: 'الاندفاع (Dash)',
    en: 'Dash',
    explainAr: 'حركة سريعة لمسافة قصيرة، ويتحدد اتجاهها وهدفها بحسب المهارة نفسها؛ فقد تكون نحو عدو، أو إلى مكان، أو إلى حليف.',
    explainEn: 'Quick movement over a short distance; its direction and target depend on the ability itself — some dash onto an enemy, others to a location or ally.',
  },
  {
    id: 'stealth',
    re: /اختفاء|متخف|غير مرئي|stealth|invisib/i,
    ar: 'الاختفاء (Stealth)',
    en: 'Stealth',
    explainAr: 'تختفي عن نظر الخصم، وقد يكشفك القرب الشديد أو أدوات الكشف بحسب نوع التخفي المكتوب في المهارة.',
    explainEn: 'Hides you from enemies; close proximity or reveal tools can expose you, depending on the stealth type written in the ability.',
  },
  {
    id: 'true',
    re: /ضرر حقيقي|true damage/i,
    ar: 'الضرر الحقيقي (True Damage)',
    en: 'True Damage',
    explainAr: 'يتجاوز الدروع ومقاومة السحر، فلا يقلله الدفاع العادي.',
    explainEn: 'Ignores armor and magic resist, so ordinary defenses do not reduce it.',
  },
  {
    id: 'ad',
    re: /ضرر الهجوم|هجوم جسدي|\bad\b|attack damage/i,
    ar: 'ضرر الهجوم (AD)',
    en: 'Attack Damage (AD)',
    explainAr: 'يزداد بالأدوات والرونات التي تمنح ضرر الهجوم، ويقوّي ضرباتك العادية.',
    explainEn: 'Scales with AD items and runes; boosts basic attacks.',
  },
  {
    id: 'ap',
    re: /قوة المهارات|قوة سحرية|\bap\b|ability power/i,
    ar: 'قوة المهارات (AP)',
    en: 'Ability Power (AP)',
    explainAr: 'تقوّي ضرر المهارات السحرية.',
    explainEn: 'Increases magic ability damage.',
  },
  {
    id: 'armor',
    re: /دروع|armor/i,
    ar: 'الدروع (Armor)',
    en: 'Armor',
    explainAr: 'تقلل الضرر المادي، وهو ضرر الضربات العادية والمهارات المعتمدة على ضرر الهجوم.',
    explainEn: 'Reduces physical damage (auto attacks and AD abilities).',
  },
  {
    id: 'mr',
    re: /مقاومة سحر|magic resist/i,
    ar: 'مقاومة السحر (MR)',
    en: 'Magic Resist',
    explainAr: 'تقلل الضرر السحري، وهو ضرر المهارات المعتمدة على قوة المهارات.',
    explainEn: 'Reduces magic damage (AP abilities).',
  },
  {
    id: 'haste',
    re: /تسريع المهارات|تسارع قدرة|ability haste/i,
    ar: 'تسريع المهارات (Ability Haste)',
    en: 'Ability Haste',
    explainAr: 'يقلل زمن انتظار مهاراتك قبل أن تصبح جاهزة من جديد.',
    explainEn: 'Reduces your cooldowns.',
  },
  {
    id: 'cd',
    re: /فترة التبريد|كولداون|cooldown/i,
    ar: 'زمن الانتظار (Cooldown)',
    en: 'Cooldown',
    explainAr: 'الوقت الذي تنتظره قبل أن تستطيع استخدام المهارة من جديد.',
    explainEn: 'Time before you can cast again.',
  },
  {
    id: 'onhit',
    re: /عند الضرب|on-hit/i,
    ar: 'تأثير عند الضرب (On-Hit)',
    en: 'On-Hit',
    explainAr: 'يعمل مع كل ضربة عادية، أو مع مهارة تُعامل معاملة الضربة.',
    explainEn: 'Applies on every basic attack or ability treated as one.',
  },
  {
    id: 'aoe',
    re: /مساحة|في نطاق|حولك|منطقة|\baoe\b|area/i,
    ar: 'الضرر في مساحة (AoE)',
    en: 'Area of Effect (AoE)',
    explainAr: 'يصيب أكثر من هدف في مرة واحدة.',
    explainEn: 'Hits multiple targets at once.',
  },
  {
    id: 'execute',
    re: /إعدام|حسم|execute/i,
    ar: 'الإعدام (Execute)',
    en: 'Execute',
    explainAr: 'ضرر أو قتل يصبح أقوى عندما تنخفض صحة الهدف دون حد معين، بحسب المكتوب في المهارة.',
    explainEn: 'Damage or a kill that becomes stronger below a health threshold, as written in the ability.',
  },
  {
    id: 'antiheal',
    re: /مضاد الشفاء|جروح بالغة|grievous/i,
    ar: 'مضاد الشفاء (Grievous Wounds)',
    en: 'Grievous Wounds',
    explainAr: 'يقلل العلاج الذي يصل إلى الخصم.',
    explainEn: "Reduces the healing the target receives.",
  },
  {
    id: 'vision',
    re: /رؤية|كاشف|كواشف|وارد|\bward\b|vision/i,
    ar: 'الكواشف والرؤية (Vision)',
    en: 'Wards & Vision',
    explainAr: 'تكشف منطقة أو أعداء أو كواشف مخفية، بحسب المكتوب في المهارة نفسها.',
    explainEn: 'Reveals an area, enemies, or hidden wards, exactly as written in the ability itself.',
  },
  {
    id: 'untargetable',
    re: /غير قابل للاستهداف|untargetable/i,
    ar: 'غير قابل للاستهداف (Untargetable)',
    en: 'Untargetable',
    explainAr: 'لا يستطيع أحد استهدافك خلالها، إلا بعض الضرر المستمر في حالات معينة.',
    explainEn: 'Cannot be targeted; only some ongoing effects still apply.',
  },
  {
    id: 'adaptive',
    re: /قوة متكيفة|adaptive/i,
    ar: 'القوة المتكيفة (Adaptive Force)',
    en: 'Adaptive Force',
    explainAr: 'تتحول تلقائيًا إلى ضرر هجوم أو قوة مهارات، أيهما أقوى لديك.',
    explainEn: 'Turns into AD or AP, whichever is stronger for you.',
  },
];

export type AbilityTagId = 'damage' | 'cc' | 'mobility' | 'defense' | 'heal' | 'vision';

export interface AbilityTag {
  id: AbilityTagId;
  ar: string;
  en: string;
}

const TAG_META: Record<AbilityTagId, AbilityTag> = {
  damage: { id: 'damage', ar: 'ضرر', en: 'Damage' },
  cc: { id: 'cc', ar: 'تحكم', en: 'Crowd control' },
  mobility: { id: 'mobility', ar: 'حركة', en: 'Mobility' },
  defense: { id: 'defense', ar: 'دفاع', en: 'Defense' },
  heal: { id: 'heal', ar: 'علاج', en: 'Healing' },
  vision: { id: 'vision', ar: 'رؤية', en: 'Vision' },
};

const TAG_MATCHERS: Array<[AbilityTagId, RegExp]> = [
  // "يتلقى الضرر" (taking damage) is not damage this ability deals.
  ['damage', /يُ?لحق[^.]*ضرر|تُ?لحق[^.]*ضرر|إلحاق[^.]*ضرر|ضرر إضافي|ضرر سحري|ضرر فيزيائي|ضرر مادي|ضرر حقيقي|deal(?:s|ing)?[^.]*damage|bonus damage|increased damage|damaging|physical damage|magic damage|تهاجم|يهاجم/i],
  ['cc', TERMS.find((t) => t.id === 'cc')!.re],
  ['mobility', TERMS.find((t) => t.id === 'dash')!.re],
  // Shield is not armor (دروع), and magic resist alone is not an active defense.
  ['defense', /درع(?!و)|shield|حصانة|محصن|immune|invulnerab|untargetable|غير قابل للاستهداف|dodge|تفادي|spell shield|تقليل الضرر|يقلل الضرر|damage reduction|reduces?[^.]{0,30}damage taken|barrier|protecting them|protects? (?:her|him|itself)|absorbs?[^.]{0,30}damage|parries|حاجز حماية|يحميه من ضرر|تتفادى|يقلص الضرر/i],
  ['heal', /يعالج|تعالج|علاج|شفاء|بيهيل|يهيل|هيل|يستعيد[^.]*صحة|heal(?!th)|restoring health|سرقة الحياة|lifesteal|omnivamp/i],
  ['vision', /رؤية|يكشف|تكشف|كاشف|كواشف|استكشاف|reveals?|scouting|\bward\b|vision/i],
];

export function abilityTags(desc: string): AbilityTag[] {
  if (!desc) return [];
  const antiHealOnly =
    /healing reduction|reduces?[^.]{0,40}healing|تقليص العلاج|تقلص علاج|يقلل[^.]{0,30}علاج|تقليل العلاج/i.test(desc) &&
    !/يعالج|تعالج|heals? (?:himself|herself|itself|an ally|allies)|healing (?:himself|herself|allies)/i.test(desc);
  return TAG_MATCHERS.filter(([id, re]) => re.test(desc) && !(id === 'heal' && antiHealOnly)).map(
    ([id]) => TAG_META[id]
  );
}

export function detectAbilityTerms(desc: string): AbilityTerm[] {
  if (!desc) return [];
  const found: AbilityTerm[] = [];
  const seen = new Set<string>();
  for (const term of TERMS) {
    if (seen.has(term.id)) continue;
    if (term.re.test(desc)) {
      seen.add(term.id);
      found.push({ id: term.id, ar: term.ar, en: term.en, explainAr: term.explainAr, explainEn: term.explainEn });
    }
  }
  return found;
}

/** Split a Riot description into short readable sentences. */
export function splitAbilitySentences(desc: string): string[] {
  if (!desc) return [];
  return desc
    .replace(/\s+/g, ' ')
    .replace(/([.!?])(?=[\u0600-\u06FFA-Za-z])/g, '$1 ')
    .replace(/%(\d+(?:\.\d+)?)/g, '$1%')
    .split(/(?<=[.!?])\s+|\s*•\s*/u)
    .map((s) => s.trim())
    .filter((s) => s.length > 1);
}

export interface AbilityHint {
  ar: string;
  en: string;
}

export interface AbilityHintContext {
  champId?: string;
  game?: 'wild-rift' | 'lol-pc';
  name?: string;
}

const has = (re: RegExp, text: string) => re.test(text);

/**
 * Usage hints derived from what the ability actually does — direction and
 * target first. A dash that only goes onto an enemy (Sylas Kingslayer) is an
 * engage-and-stick tool, never an escape; a heal that comes from hitting an
 * enemy is used inside the fight, not after it. Generic advice that does not
 * match the written mechanic is omitted instead of guessed.
 */
export function abilityHints(desc: string, slotKey: string, context: AbilityHintContext = {}): AbilityHint[] {
  const hints: AbilityHint[] = [];
  if (!desc) return hints;
  const tags = new Set(abilityTags(desc).map((t) => t.id));
  const champ = (context.champId || '').toLowerCase();
  const isUlt = slotKey === 'R' || slotKey === '4';

  if (slotKey === 'P') {
    hints.push({
      ar: 'هذه هي المهارة الكامنة: تعمل دائمًا دون أن تضغط زرًا، فالعب معتمدًا عليها ولا تنسها.',
      en: 'Passive: always on, no button — play around it.',
    });
  }

  // --- Mobility: read the direction/target written in the description. ---
  const enemyDash =
    has(/(?:يندفع|ينقض|يقفز|ينتقل|يتشد|يشد نفسه|يسحب نفسه|يثب(?!ت))[^.]{0,35}?(?:نحو|على|إلى|عبر|قرب|صوب|باتجاه|ناحية)\s*(?:أحد الأعداء|عدو|أعداء|بطل معاد|بطل عدو|البطل المستهدف|الهدف(?! موقع)|هدفه|هدفها)/, desc) ||
    has(/(?:lung(?:e|es|ing)|dash(?:es|ing)?|leap(?:s|ing)?|jump(?:s|ing)?|blink(?:s|ing)?|pull(?:s|ing)? (?:himself|herself|itself)|launch(?:es|ing)? (?:himself|herself|itself))[^.]{0,60}(?:at|to|toward|onto|into|through|near)\s+(?:an?\s+|the\s+|his\s+|her\s+)?(?:enemy|target(?!ed| location| area)|marked target|first enemy)/i, desc) ||
    has(/teleport(?:s|ing)? (?:him|her|itself) to (?:his|her|the) target|lunges forward and bites|يندفع للأمام ويعض/i, desc) ||
    has(/(?:يندفع|ينقض)[^.]{0,25}(?:أمام|للأمام|إلى الأمام)[^.]{0,25}(?:لضرب هدف|ويعض هدف|عدو)/, desc) ||
    has(/dashes forward to strike|targeted dash[^.]{0,60}(?:damage|stun)|اندفاع موجه لهدف[^.]{0,60}(?:يضرر|يصعق|ضرر)/i, desc) ||
    has(/(?:pulls?|يسحب)[^.]{0,30}(?:to the enemy|نحو العدو|إليه)/i, desc) && has(/enemy|عدو/i, desc);
  const allyDash =
    has(/(?:يندفع|يقفز|ينتقل|يشد نفسه|يسحب نفسه|يطير)[^.]{0,60}(?:حليف|حلفاء)/, desc) ||
    has(/(?:dash|leap|blink|jump|flies)[^.]{0,60}(?:ally|allied)/i, desc);
  const locationDash =
    has(/(?:يندفع|يقفز|ينتقل|وثبة|اندفاع|يثب|يتشقلب|يتدحرج|يطير|يحلق|تتقدم|تسحب نفسها|يسحب نفسه)[^.]{0,60}(?:موقع|اتجاه|مكان|مسافة|للأمام|للامام|إلى الأمام|خلف|وراء|جدار|حيطة)/, desc) ||
    has(/(?:dash|leap|blink|jump|tumble|roll|step|flies|flight|propel)[^.]{0,60}(?:location|direction|forward|backward|area|cursor|distance|terrain|wall)/i, desc) ||
    has(/dashes a short distance|dashes forward|steps forward|tumbles|rolls evasively|takes flight|flips backward|يتشقلب[^.]{0,30}الخلف|يتدحرج|تتقدم[^.]{0,30}الأمام/i, desc);
  const bothTargetDash =
    (allyDash && enemyDash && has(/enemy|عدو/i, desc) && has(/ally|allied|حليف/i, desc)) ||
    has(/leaps toward a unit|يقفز باتجاه وحدة|cast on an ally[^.]*cast on an enemy|على حليف[^.]*على عدو/i, desc);
  const pullThenDash =
    has(/(?:pulls them toward him|يسحبه نحوه)[\s\S]*?(?:second time|مرة ثانية)[\s\S]*?(?:pulls|سحب)/i, desc);
  const explicitLocationFirst =
    has(/dashes to a location|يندفع[^.]{0,30}إلى موقع|flips backward|يتشقلب[^.]{0,30}الخلف|rolls evasively|يتدحرج/i, desc);
  const freeDashWithAllyBonus = allyDash && (locationDash || has(/if (?:he|she) dashes to an ally|إذا اندفع نحو حليف/i, desc)) && !enemyDash;
  const petPounce = has(/توجيه وولف لينقض|directs Wolf to pounce/i, desc);
  const recastEnemyDash =
    enemyDash && has(/recast|re-cast|إعادة إلقاء|إعادة الإلقاء|second time|مرة ثانية/i, desc);
  const pullEnemy =
    (has(/(?:يسحب|تسحب|يشد|يجذب)[^.]{0,50}(?:عدو|أعداء|الهدف|خصم)/, desc) && !enemyDash) ||
    has(/(?:pulls?|drags?|hooks?|grab)[^.]{0,60}(?:enemy|target|opponent|them)[^.]{0,50}(?:to|toward|into|back to)/i, desc) ||
    has(/يسحبهم إليه|تسحبهم إليها|يسحب[^.]{0,40}إليه/, desc);
  const selfKnockback = has(/recoil knocks|الارتداد يطيح|يطيح الارتداد/i, desc);
  const ramKnockback = has(/rams a target|يصدم[^.]{0,30}هدف|dashes to the target and pushes|تندفع[^.]{0,40}الهدف وتدفعه|flings the target|يرميه ورا/i, desc);
  const moveSpeedOnly =
    !tags.has('mobility') && has(/سرعة حركة|سرعة الحركة|move(?:ment)? speed/i, desc);

  if (bothTargetDash) {
    hints.push({
      ar: 'حركتها نحو هدف تختاره: إلى الحليف للحماية أو الرجوع إليه، وإلى العدو للدخول والضرب، وليست اندفاعًا حرًا في أي اتجاه.',
      en: 'It moves to a chosen target: onto an ally to protect or return, onto an enemy to engage and hit — not a free dash in any direction.',
    });
  } else if (pullThenDash) {
    hints.push({
      ar: 'الاستخدام الأول سحب يجلب العدو إليك، وإعادة التفعيل اختيارك للدخول إليه بنفسك، فلا تدخل إلا إذا كان فريقك جاهزًا للقضاء عليه.',
      en: 'First a pull: it brings the enemy to you, and reactivating is your choice to go to them — only go in if your team can finish them.',
    });
  } else if (recastEnemyDash && explicitLocationFirst) {
    hints.push({
      ar: 'على مرحلتين: الأولى اندفاع إلى مكان أو رجوع، وإعادة الإلقاء دخول إلى العدو والتصاق به، فلا تستعمل الإعادة إن لم تكن تريد الدخول.',
      en: 'Two phases: the first dash repositions or backs off, the recast goes onto the enemy and sticks — do not spend the recast unless you want in.',
    });
  } else if (ramKnockback) {
    hints.push({
      ar: 'دخول مع دفع: ادخل بها وادفع الهدف بعيدًا عن فريقه أو نحو فريقك، وليست اندفاعًا للهروب.',
      en: 'An engage with a knockback: go in and shove the target away from their team or toward yours — not an escape dash.',
    });
  } else if (allyDash && !has(/(?:dash|leap|lunge|يندفع|يقفز)[^.]{0,50}(?:enemy|عدو)/i, desc)) {
    hints.push({
      ar: 'حركتها مرتبطة بحليف: استخدمها للوصول إلى حليفك أو الرجوع إليه، لا للهروب وحدك في أي اتجاه.',
      en: 'Its movement is tied to an ally: use it to reach or return to your ally, not as a free escape in any direction.',
    });
  } else if (enemyDash && !petPounce && (!locationDash || !explicitLocationFirst)) {
    hints.push({
      ar: 'اندفاع نحو العدو: ادخل بها والتصق به واضربه، وليست أداة هروب، فلا تدخل بها دون مخرج أو فريق خلفك.',
      en: 'This dashes onto the enemy: go in, stick to them and hit — it is not an escape, so do not commit without a way out or your team behind you.',
    });
  } else if (freeDashWithAllyBonus) {
    hints.push({
      ar: 'اندفاع حر في اتجاه، وإذا وجّهته إلى حليف صار أطول أو حماكما معًا؛ فهو للدخول أو الهروب أو الرجوع إلى حليفك بحسب الموقف.',
      en: 'A free directional dash that goes farther or protects when aimed at an ally: engage, escape, or return to your ally as the moment needs.',
    });
  } else if (allyDash && !enemyDash) {
    hints.push({
      ar: 'حركتها مرتبطة بحليف: استخدمها للوصول إلى حليفك أو الرجوع إليه، لا للهروب وحدك في أي اتجاه.',
      en: 'Its movement is tied to an ally: use it to reach or return to your ally, not as a free escape in any direction.',
    });
  } else if (tags.has('mobility')) {
    hints.push({
      ar: 'تنقلك بسرعة إلى مكان أو في اتجاه: للدخول أو الهروب أو تفادي مهارة، لكن انتبه إلى زمن انتظارها قبل أن تدخل.',
      en: 'Fast repositioning to a place or direction: engage, escape, or dodge — mind the cooldown before committing.',
    });
  } else if (selfKnockback) {
    hints.push({
      ar: 'ارتدادها يبعدك أنت: استخدمها لفتح مسافة أثناء رجوعك، وصوّب الشبكة أو المهارة على من يطاردك.',
      en: 'Its recoil knocks you back: use it to open distance while retreating, aimed at whoever is chasing you.',
    });
  } else if (pullEnemy) {
    hints.push({
      ar: 'تجلب العدو إليك ولا تنقلك أنت: صوّبها على من تريد سحبه إلى فريقك، ولا تضيّعها على هدف لا تستطيع القضاء عليه.',
      en: 'This brings the enemy to you instead of moving you: aim it at the target you want pulled into your team.',
    });
  } else if (moveSpeedOnly) {
    hints.push({
      ar: 'سرعة حركة فقط وليست اندفاعًا: تنفع للمطاردة أو تغيير المكان أو الهروب جريًا، ولن تعبر بك جدارًا أو تأثير تحكم.',
      en: 'Move speed only, not a dash: chase, reposition, or run out — it will not cross walls or break crowd control.',
    });
  }

  // --- Healing: where does the health actually come from? ---
  const healOnEnemy =
    has(/(?:يعالج|تعالج|علاج|شفاء)[^.]{0,70}(?:أمام أبطال العدو|ضد أبطال العدو|من ضرب العدو|بضرب العدو|أبطال العدو|كل بطل عدو|بناءً على[^.]{0,30}عدو)/, desc) ||
    has(/(?:heal(?:s|ing)?)[^.]{0,70}(?:against enemy champions|when damaging enemy|on damaging enemy|by damaging|based on enemy champions|each enemy champion|damage dealt to champions)/i, desc) ||
    has(/(?:لدى إلحاق الضرر|عند إلحاق الضرر|when damaging|on damaging)[^.]{0,60}(?:يعالج|heal(?!th))/i, desc) ||
    has(/(?:يعالج|heal(?!th)s?)[^.]{0,30}(?:نفسه|himself|herself|itself)[^.]{0,40}(?:أمام أبطال العدو|against enemy)/i, desc) ||
    has(/(?:يعالجه بناءً على|heals him, based on|heals her, based on)/i, desc) ||
    has(/hits an enemy[^.]{0,50}heal(?!th)s?|enemy champion is hit[^.]{0,70}(?:heal|recovers health)|burst hit an enemy[^.]{0,50}heal(?!th)s?/i, desc) ||
    has(/drains?[^.]{0,70}enemies[^.]{0,70}heal|steals life from[^.]{0,40}enemy|healing as (?:she|he) deals damage to champions/i, desc) ||
    has(/(?:basic attack|next attack|third attack)[^.]{0,70}heal(?!th)s?|heal(?!th)s? for (?:a portion|some) of (?:the )?damage|healing for damage dealt/i, desc) ||
    has(/يستنزف[^.]{0,70}(?:أعداء|عدو)|يسرق الحياة من[^.]{0,40}عدو|هجومه الأساسي[^.]{0,70}يعالج|الضربة التالية[^.]{0,70}(?:يعالج|تستعيد الصحة)|إذا أصاب[^.]{0,50}عدو[^.]{0,70}يعالج|أصاب بطل عدو[^.]{0,70}(?:يعالج|يستعيد الصحة)|يعالجه بناءً على|يعالج لدى إلحاق الضرر|علاج[^.]{0,50}من الضرر الملحق بالأبطال|يعالج نفسه إذا كان الهدف بطل|heals himself if the target is a champion/i, desc);
  const healAlly =
    has(/(?:يعالج|تعالج|علاج|شفاء)[^.]{0,50}(?:حليف|حلفاء|بطلًا حليفًا|الأبطال الحلفاء|الأبطال الأصدقاء)/, desc) ||
    has(/(?:heals?|healing|restoring health)[^.]{0,50}\\b(?:ally|allies|friendly champion|allied champion)\\b/i, desc) ||
    has(/\\b(?:ally|allies)\\b[^.]{0,40}(?:are healed|is healed|healing value)/i, desc) ||
    has(/(?:حليف|حلفاء)[^.]{0,50}(?:يعالج|علاج|شفاء|بيهيل|يهيل|هيل|يستعيد الصحة)/, desc);
  const lifesteal = has(/سرقة الحياة|سرقة حياة|lifesteal|omnivamp|شفاء مطلق/i, desc);
  if (healOnEnemy) {
    hints.push({
      ar: 'علاجها يأتي من ضرب العدو نفسه: استخدمها داخل القتال على العدو، ولا سيما عندما تنخفض صحتك، لا بعد خروجك من القتال.',
      en: 'Its healing comes from hitting the enemy: use it inside the fight on the enemy, especially at low health — not after leaving the fight.',
    });
  } else if (healAlly) {
    hints.push({
      ar: 'علاج للحلفاء: احتفظ بها للحظة التي يوشك فيها حليفك على السقوط، أو قبل أن يصله الضرر الكبير.',
      en: 'Ally healing: hold it for the moment your ally is about to fall or before the big damage lands.',
    });
  } else if (lifesteal) {
    hints.push({
      ar: 'سرقة حياة: تستعيد صحتك ما دمت تضرب، فالوقوف والضرب يعالجانك والهروب يوقف العلاج.',
      en: 'Lifesteal: your health returns while you keep hitting, so standing and attacking heals you and running stops it.',
    });
  } else if (tags.has('heal')) {
    hints.push({
      ar: 'تستعيد صحتك: استخدمها في الوقت الذي يصنع فيه العلاج فرقًا حقيقيًا، لا عندما تكون صحتك ممتلئة.',
      en: 'Restores health: use it when the healing actually matters, not at full health.',
    });
  }

  // --- Crowd control: peel, setup, or neither. ---
  if (tags.has('cc')) {
    const peel =
      has(/(?:يدفع|يرمي|يبعد|يقذف)[^.]{0,50}(?:عدو|أعداء|الهدف)|knock(?:s|ing)?\s*(?:back|away)|push(?:es)?[^.]{0,40}(?:enemy|away)/i, desc);
    const hardSetup =
      has(/ذهول|تثبيت|إسكات|خضوع|استفزاز|فتنة|إخافة|stun|root|silence|taunt|charm|fear|suspend/i, desc);
    if (peel && !hardSetup) {
      hints.push({
        ar: 'تحكمها إبعاد: استخدمها لإبعاد من يدخل على فريقك أو لقطع دخوله، لا لبدء قتال من بعيد.',
        en: 'Its control is a knock-away: peel whoever dives your team or cut their engage, rather than opening a fight from range.',
      });
    } else if (hardSetup) {
      hints.push({
        ar: 'ثبّت الخصم بها قبل مهاراتك الأخرى لتضمن إصابتها، أو أمسك بها من يدخل عليك أثناء رجوعك.',
        en: 'Lock the target with it before your other skills so they land, or catch whoever dives you while you retreat.',
      });
    }
  }

  // --- Defense: shield target / immunity / dodge are different tools. ---
  if (tags.has('defense')) {
    const shieldAlly =
      has(/درع(?!و)[^.]{0,60}(?:حليف|حلفاء)|shield[^.]{0,60}(?:ally|allies)/i, desc);
    const immunity = has(/حصانة|محصن|immune|invulnerab|untargetable|غير قابل للاستهداف/i, desc);
    const dodge = has(/تفادي|dodge/i, desc);
    if (shieldAlly) {
      hints.push({
        ar: 'درع للحليف: ضعه على من سيصله الضرر قبل أن يصله، لا بعد أن يسقط.',
        en: 'Ally shield: put it on whoever the damage is heading to before it lands.',
      });
    } else if (immunity) {
      hints.push({
        ar: 'حصانة أو منع استهداف: فعّلها أمام المهارة الكبيرة القادمة إليك، ولا تضيّعها على ضرر صغير.',
        en: 'Immunity or untargetability: spend it on the big ability coming at you, not on small damage.',
      });
    } else if (dodge) {
      hints.push({
        ar: 'تفادي ضربات: فعّلها وأنت في مواجهة الضربات العادية، وتذكّر أن مهارات التصويب قد تصيبك رغم ذلك.',
        en: 'Attack dodge: use it facing basic attacks, and remember aimed abilities can still hit you.',
      });
    } else {
      hints.push({
        ar: 'تخفف الضرر: استخدمها قبل أن يستعمل الخصم مهاراته الكبيرة، لا بعد أن تصيبك.',
        en: 'Mitigates damage: use it before the enemy burst lands, not after.',
      });
    }
  }

  // --- Damage: only specific, written shapes get advice. ---
  if (tags.has('damage') && !enemyDash) {
    if (has(/إعدام|حسم|execute|missing health|صحة مفقودة|صحته الناقصة/i, desc)) {
      hints.push({
        ar: 'ضررها يزداد على الصحة المنخفضة: احتفظ بها للإنهاء، ولا تبدأ بها على هدف صحته ممتلئة.',
        en: 'Its damage grows on low health: hold it to finish, do not open with it on a full-health target.',
      });
    } else if (has(/نسبة من صح|%[^.]{0,30}(?:صحة|health)|max(?:imum)? health|صحة قصوى/i, desc)) {
      hints.push({
        ar: 'ضررها نسبة من الصحة: قيمتها أعلى على أصحاب الصحة الكبيرة والدفاع العالي، لا على الأهداف الهشة.',
        en: 'Percent-health damage: it is worth most on tanks and high-health targets, not fragile ones.',
      });
    } else if (has(/مساحة|في نطاق|حولك|منطقة|area|around/i, desc)) {
      hints.push({
        ar: 'ضرر في مساحة: تزداد قيمتها عندما يتجمع الأعداء، وتقل على هدف واحد يقف وحده.',
        en: 'Area damage: its value grows when enemies group up and drops on a single isolated target.',
      });
    } else if (has(/مقذوف|projectile|skillshot|خط مستقيم|in a line/i, desc)) {
      hints.push({
        ar: 'مهارة تصويب: صوّب على المكان الذي سيصل إليه الخصم لا مكانه الحالي، وقد تحجبها الوحدات الصغيرة إن كان مكتوبًا أنها تقف عند أول هدف.',
        en: 'Aimed ability: aim where the enemy will be, not where they are; minions can block it if it stops on the first target.',
      });
    }
  }

  // --- Vision: placing a ward is not revealing an area. ---
  if (tags.has('vision')) {
    const ward = has(/وارد|كواشف|ward/i, desc) && has(/يضع|حط|place|put/i, desc);
    if (ward) {
      hints.push({
        ar: 'توضع كاشفًا: ضعها قبل الأهداف الكبيرة وفي مداخل غابة الخصم.',
        en: 'Placed as a ward: put it before big objectives and at enemy jungle entrances.',
      });
    } else {
      hints.push({
        ar: 'تكشف منطقة أو أعداء: استخدمها لفحص مكان أو هدف قبل أن تدخل، وليست أداة رؤية دائمة.',
        en: 'Reveals an area or enemies: check a bush or objective before entering; it is not permanent placed vision.',
      });
    }
  }

  // --- Stealth / portal / flight / attack-speed windows. ---
  if (has(/غير مرئي|تمويه|اختفاء|invisible|invisibility|camouflage|stealth/i, desc)) {
    hints.push({
      ar: 'تخفٍّ: ادخل من زاوية غير مكشوفة واجعل ضربتك الأولى من التخفي، وتذكّر أن الضرب أو القرب الشديد قد يكشفك بحسب نوعه.',
      en: 'Stealth: approach from an unseen angle and make your first hit count; attacking or close proximity can reveal you depending on its type.',
    });
  } else if (has(/بوابة|portal|tunnel/i, desc)) {
    hints.push({
      ar: 'بوابة عبر التضاريس: تنفع للتنقل أو الهروب أو الدخول المفاجئ، وتذكّر أن العدو قد يعبر منها خلفك إن كان ذلك مكتوبًا.',
      en: 'A terrain portal: roam, escape, or arrive by surprise — and remember enemies may follow through it if the text says so.',
    });
  } else if (has(/يطير فوق التضاريس|flies over terrain|flight ignoring terrain|يحلق متجاهلًا التضاريس/i, desc)) {
    hints.push({
      ar: 'طيران فوق التضاريس: اعبر به جدارًا أو نهرًا للدخول أو الخروج، ولا تقف في مكان مكشوف أثناء الطيران.',
      en: 'Flight over terrain: cross a wall or river to enter or leave, and do not hover exposed.',
    });
  }
  if (has(/سرعة هجوم|سرعة الهجوم|attack speed/i, desc) && !has(/سرعة هجوم.*(?:حليف)|\bally\b.*attack speed/i, desc)) {
    hints.push({
      ar: 'نافذة سرعة هجوم: فعّلها وأنت قادر على الضرب طوال مدتها، ولا تضيّعها وأنت بعيد عن أي هدف.',
      en: 'Attack-speed window: turn it on while you can keep hitting for its whole duration, not while far from any target.',
    });
  }
  if (has(/هجومه التالي|هجومها التالي|هجوماه التاليان|الضربة التالية|next (?:basic )?attack/i, desc)) {
    hints.push({
      ar: 'تقوّي ضربتك التالية: اضرب بعدها مباشرة على الهدف المقصود، ولا تضيّعها على وحدة صغيرة قبل القتال.',
      en: 'It empowers your next attack: hit the intended target right after and do not waste it on a minion before a fight.',
    });
  }
  if (has(/slows?|slowing|يبطئ|تباطؤ|بطء/i, desc) && !hints.some((h) => h.en.includes('slow') || h.ar.includes('بطء'))) {
    hints.push({
      ar: 'فيها إبطاء: استخدمها للإمساك بالهدف في المطاردة أو لفتح مسافة أثناء رجوعك، بحسب اتجاه القتال.',
      en: 'It slows: use it to hold a target for a chase or to open distance while retreating, depending on the fight.',
    });
  }
  if (has(/walk through terrain|يمر عبر التضاريس|swing in a circle|يتأرجح/i, desc)) {
    hints.push({
      ar: 'حركة عبر التضاريس أو تأرجح: اعبر بها جدارًا أو غيّر زاويتك، وانتبه إلى مكان نزولك.',
      en: 'Terrain movement or a swing: cross a wall or change your angle, and mind where you land.',
    });
  }
  if (
    hints.length === 0 &&
    slotKey !== 'P' &&
    (tags.has('damage') ||
      has(/damage|ضرر|fires?|shoots?|throws?|launches?|hurls?|flings?|slashes?|blast|rockets?|missiles?|spear|dagger|يطلق|يرمي|يقذف/i, desc))
  ) {
    hints.push({
      ar: 'مهارة ضرر: استخدمها على الهدف أو على الموجة بحسب الموقف، وانتبه إلى زمن انتظارها قبل قتال قريب.',
      en: 'Damage ability: use it on the target or the wave as the moment needs, and mind its cooldown before a nearby fight.',
    });
  }

  if (hints.length === 0 && slotKey !== 'P' && !isUlt) {
    hints.push({
      ar: 'استخدمها عندما يصنع تأثيرها المكتوب أعلاه فرقًا في التبادل أو الدخول أو الرجوع، ولا تضيّعها قبل قتال قريب وزمن انتظارها طويل.',
      en: 'Use it when the effect written above will matter in the trade, engage, or retreat, and do not burn it right before a nearby fight.',
    });
  }

  // --- Ultimate: transforms/stances/empowers are not "save it" buttons. ---
  if (isUlt) {
    const transform =
      has(/يتحول إلى (?:هيئة|شكل|تنين|مطرقة|مدفع)|هيئة شيطانية|هيئة تنين|شكل التنين|transforms? into (?:a )?(?:demon|dragon|form|stance|cougar|hammer|cannon)|\bstance\b/i, desc) ||
      ['udyr', 'jayce', 'elise', 'nidalee', 'shyvana', 'swain', 'nasus', 'renekton', 'aatrox', 'ksante'].includes(champ);
    const empower = ['karma', 'heimerdinger'].includes(champ);
    if (empower) {
      hints.push({
        ar: 'تقوّي مهارتك التالية: اختر المهارة التي يحتاجها الموقف قبل أن تضغطها، لا أي مهارة عشوائيًا.',
        en: 'This empowers your next ability: choose the ability the moment needs before pressing it.',
      });
    } else if (transform) {
      hints.push({
        ar: 'تحوّل أو وضع قتال: قيمتها في مدة الشكل والقتال داخله، لا في ضربة واحدة تنتظر بها اللحظة الأخيرة.',
        en: 'This is a transformation or stance: its value is fighting inside the form, not one saved burst moment.',
      });
    } else {
      hints.push({
        ar: 'هذه هي المهارة الخارقة، أقوى مهاراتك: احتفظ بها للحظة التي تقلب القتال، ولا تضيّعها على هدف سيموت دونها.',
        en: 'Ultimate: your strongest skill — save it for the moment that turns the fight, not on a target dying anyway.',
      });
    }
  }
  return hints.slice(0, 4);
}

/** Split a verified guide text into above-the-fold details vs explanation. */
export interface SkillGuideParts {
  details: string[];
  explanation: string[];
  /** Secondary numbers/mechanics moved off the top, for the fold. */
  secondary: string[];
}

const HOW_AR =
  /^(?:طوّرها|طوّر|اختم|احتفظ|وجّه|أطلق|استعمل|لا تستخدم|لا تدخل|لا تضيّع|الخطأ|كبّرها|كبرها|فعّلها|فعلها|حطه|حطها|استخدمها|استخدمه|راقب|غلطة|استنى|ارمِ|ارمي|ادخل|افتح|اظهر|اصطف|فجّر|فجر|صوّب|صوب|اختر|استخدم|خلي|خلّي|حافظ|راقب|ابعد|اقرب|اضرب|اسرق|افتكر|خد بالك|مكانك|دي زر|الغلطة|الأفضل|أحسن وقت|استغل|عاقب|امسك|جرّب|جرب|سيب|حطها|حطه|العب|قاتل|مت|ما ت|ودّي|ثبّت الخصم|احفظها|متخانقش|متدخلش)/;
const HOW_EN =
  /^(?:Max (?:first|second|third|last)|Attack between|Aim|Never|Wait|Throw|Enter|Use|Save|Steal what|Position|Don't|Do not|Cast|Open|Hold|Keep|Focus|Avoid|Bait|Punish|Play|Fight|Take|Leave|Place|Put|Land it|Fire it|Dash in|Go in|Trade|Poke|Kite|Stay|Move|Walk|Stand|Hit|Pop|Detonate|Choose|Pick|Time it|Your .* (?:tool|button))/i;


const CORE_STAT =
  /ضرر|علاج|يتعالج|شفاء|درع|انتظار|تكلفة|بطء|صعق|تثبيت|إسكات|سرعة|صحة|مانا|مدى|ثواني|ثانية|ستاك|نسبة|دروع|مقاومة|اختراق|حرج|كريت|اختفاء|damage|heal|shield|cooldown|cost|slow|stun|root|silence|speed|health|mana|range|seconds|stack|armor|resist|penetration|lethality|crit|stealth|invisib|empower/i;
const HEADER_STAT = /انتظار|تكلفة|cooldown|cost|مفيش زر|no cost|passive/i;
// Derived totals, charge-scaling, monster caps and cooldown refunds are
// secondary detail: they belong in the fold, not above it.
const SECONDARY =
  /^(?:يعني|أي إن|i\.e\.|that is|which is|total(?:ling)?\b|بيزيد|يزيد|بتزيد|rising|increas(?:es|ing) with|بحد أقصى ضد الوحوش|capped? (?:at|against)|ضرر حقيقي ضد الوحوش|true damage (?:against|to) monsters|مع شحن|تفجير ستاك.*بيقلل انتظار|.*refunds? .*cooldown|تقدر تفعّلها أثناء|and it can be cast during)/i;

function skillClauses(sentence: string): string[] {
  const out: string[] = [];
  for (const part of sentence.replace(/\.$/, '').split(/\s*[،,؛;|]\s*/)) {
    // Split a long Arabic clause at "و + verb" so each bullet is one fact.
    for (const sub of part.split(/\s+(?=و(?:بي|بت|ي|ت)[\u0600-\u06FF]{2,})/u)) {
      let x = sub.trim();
      if (/^وب|^وي|^وت/.test(x)) x = x.slice(1).trim();
      x = x.replace(/^و(?=ال|ضرر|مع\s|مهاراتك)/, '');
      if (x) out.push(x);
    }
  }
  const merged: string[] = [];
  let pending = '';
  for (const x0 of out) {
    let x = x0;
    if (/^and [A-Z]$/.test(x)) { pending = `${x}, `; continue; }
    if (pending) { x = pending + x; pending = ''; }
    if (
      merged.length &&
      ((merged[merged.length - 1].length < 14 && !/\d/.test(merged[merged.length - 1])) ||
        /\b[A-Z]$/.test(merged[merged.length - 1]))
    ) {
      merged[merged.length - 1] += `, ${x}`;
    } else merged.push(x);
  }
  return merged;
}

/**
 * Above the fold is the basics only: cooldown/cost plus the core coloured
 * numbers, as short bullets (max 6, ~460 chars). Everything else — derived
 * totals, secondary scaling, mechanics, how-to, the mistake — goes into the
 * "شرح مفصل" fold. Nothing is deleted; it is only moved.
 */
export function splitSkillGuide(detail: string): SkillGuideParts {
  const rawDetails: string[] = [];
  const explanation: string[] = [];
  if (!detail) return { details: [], explanation, secondary: [] };
  const clean = detail.replace(/^[A-Za-z][A-Za-z0-9 /'’-]{1,40}[:：]\s*/, '');
  let explaining = false;
  for (const sentence of splitAbilitySentences(clean)) {
    const isHow = HOW_AR.test(sentence) || HOW_EN.test(sentence);
    const hasNumber = /\d|%/.test(sentence);
    if (!explaining && isHow && hasNumber) {
      for (const clause of skillClauses(sentence)) {
        if (HOW_AR.test(clause) || HOW_EN.test(clause) || /^(?:و)?(?:مت|ما ت)/.test(clause)) {
          explanation.push(clause);
          explaining = true;
        } else if (explaining && !/\d|%/.test(clause)) {
          explanation.push(clause);
        } else {
          rawDetails.push(clause);
        }
      }
      continue;
    }
    if (!explaining && isHow && !hasNumber) explaining = true;
    if (explaining) explanation.push(sentence.replace(/\.$/, ''));
    else rawDetails.push(sentence.replace(/\.$/, ''));
  }
  const details: string[] = [];
  const foldExtra: string[] = [];
  const seen = new Set<string>();
  let topChars = 0;
  for (const raw of rawDetails) {
    for (const clause of skillClauses(raw)) {
      const key = clause.replace(/\s+/g, '');
      if (seen.has(key)) continue;
      seen.add(key);
      const isHeader = HEADER_STAT.test(clause) && details.length < 2;
      const isCore = /\d|%/.test(clause) && CORE_STAT.test(clause);
      const isShortMech =
        !/\d/.test(clause) && clause.length <= 55 && /مفيش|بدون|no |none|passive|كامن/i.test(clause);
      if (SECONDARY.test(clause) || !(isHeader || isCore || isShortMech)) {
        foldExtra.push(clause);
      } else if (details.length >= 6 || topChars + clause.length > 460) {
        foldExtra.push(clause);
      } else {
        details.push(clause);
        topChars += clause.length;
      }
    }
  }
  return { details, explanation, secondary: foldExtra };
}


/** One fixed colour per stat type, everywhere: AD orange, AP purple, heal green… */
export interface SkillTextSegment {
  text: string;
  cls?: string;
}

export const SKILL_STAT_CLASSES = {
  physical: 'skill-phys font-bold',
  ad: 'skill-ad font-bold',
  magic: 'skill-magic font-bold',
  ap: 'skill-ap font-bold',
  trueDamage: 'skill-true font-bold',
  damage: 'skill-damage font-bold',
  heal: 'skill-heal font-bold',
  lifesteal: 'skill-vamp font-bold',
  shield: 'skill-shield font-bold',
  armor: 'skill-armor font-bold',
  magicResist: 'skill-mr font-bold',
  attackSpeed: 'skill-as font-bold',
  moveSpeed: 'skill-ms font-bold',
  speed: 'skill-ms font-bold',
  mana: 'skill-mana font-bold',
  tenacity: 'skill-tenacity font-bold',
  cooldown: 'skill-cooldown font-bold',
  crit: 'skill-crit font-bold',
  haste: 'skill-haste font-bold',
  lethality: 'skill-arpen font-bold',
  gold: 'skill-gold font-bold',
  cc: 'skill-arpen font-bold',
  neutral: 'skill-neutral font-bold',
} as const;

// Official League of Legends stat/damage color rules. More specific multi-word
// phrases appear before generic words so ties keep the exact stat colour.
const COLOR_KEYWORDS: Array<[RegExp, string]> = [
  [/ضرر حقيقي|ضررًا حقيقيًا|true damage/gi, SKILL_STAT_CLASSES.trueDamage],
  [/مقاومة السحر|مقاومة سحر|magic resist|\bMR\b/gi, SKILL_STAT_CLASSES.magicResist],
  [/نسبة الضربة الحرجة|الضربة الحرجة|ضرر الضربة الحرجة|ضرر حرج|ضربة حرجة|فرصة ضربة حرجة|فرصة حرجة|حرجة|حرج|كريت|كريتيكال|critical strike chance|critical strike|critical damage|crit chance|critical|crit/gi, SKILL_STAT_CLASSES.crit],
  [/سرعة الهجوم|سرعة هجوم|attack speed/gi, SKILL_STAT_CLASSES.attackSpeed],
  [/سرعة الحركة|سرعة حركة|move(?:ment)? speed/gi, SKILL_STAT_CLASSES.moveSpeed],
  [/اختراق الدروع|اختراق دروع|اختراق درع ثابت|اختراقًا ثابتًا|الفتك|فتك|armor pen|lethality/gi, SKILL_STAT_CLASSES.lethality],
  [/سرقة الحياة الشاملة|سرقة الحياة|سرقة حياة|الامتصاص الشامل|امتصاص|lifesteal|life steal|omnivamp/gi, SKILL_STAT_CLASSES.lifesteal],
  [/درع حماية|درعًا مؤقتًا|درع مؤقت|شيلد|حاجز مؤقت|حاجزًا مؤقتًا|حاجز|تدريع|shield/gi, SKILL_STAT_CLASSES.shield],
  [/مقاومة التثبيت|مقاومة تثبيت|الصمود|صمود|tenacity/gi, SKILL_STAT_CLASSES.tenacity],
  [/استعادة المانا|استعادة مانا|تجديد المانا|mana regen/gi, SKILL_STAT_CLASSES.mana],
  [/المانا القصوى|ماناك القصوى|مانا قصوى|المانا|ماناك|مانا|mana/gi, SKILL_STAT_CLASSES.mana],
  [/تجديد الصحة|تجديد|يتجدد|تتجدد|بيتجدد|علاج|يتعالج|تعالج|يعالج|بيعالج|شفاء|بيهيل|يهيل|هيل|يستعيد|استعادة|صحة الهدف القصوى|صحة|صحت|دمه|دمك|دمها|heal(?:ing|s|ed)?|health|regen(?:eration|erates|erating)?|restore[sd]?|restoring|\bHP\b/gi, SKILL_STAT_CLASSES.heal],
  [/قوة القدرات|قوة القدرة|قوة قدرتك|قوة قدرة|قوة قدرات|قوة المهارات|قوة سحرية|القوى السحرية|ability power|\bAP\b/gi, SKILL_STAT_CLASSES.ap],
  [/ضرر سحري|ضررًا سحريًا|ضرر السحر|سحري|سحر|magic damage|magic/gi, SKILL_STAT_CLASSES.magic],
  [/قوة الهجوم|قوة هجومك الأساسية|قوة هجومك الإضافية|قوة هجومك|قوة هجوم|ضرر الهجوم|ضرر هجوم|attack damage|\bAD\b/gi, SKILL_STAT_CLASSES.ad],
  [/ضرر جسدي|ضررًا جسديًا|ضرر فيزيائي|ضررًا فيزيائيًا|ضرر فيزيكال|ضرر مادي|فيزيائي|فيزيكال|جسدي|جسدية|مادي|physical damage|physical/gi, SKILL_STAT_CLASSES.physical],
  [/درع جسدي|درعًا جسديًا|دروع|الدرع الجسدي|armor/gi, SKILL_STAT_CLASSES.armor],
  [/درع(?!و)|shield/gi, SKILL_STAT_CLASSES.shield],
  [/بطء|تباطؤ|يبطئ|أبطأ|أسرع|سلو|slow|سرعة/gi, SKILL_STAT_CLASSES.speed],
  [/تقليل مدة انتظار تعاويذ الاستدعاء|تقليل مدة انتظار القدرات|تقليل مدة انتظار قدراتك|تسارع القدرات|تسارع القدرة|تسريع المهارات|تسارع قدرة|تسارع|ability haste/gi, SKILL_STAT_CLASSES.haste],
  [/دهب|ذهب|gold/gi, SKILL_STAT_CLASSES.gold],
  [/انتظار|تبريد|كولداون|cooldown|مدى|range|مدة|ثواني|ثوانٍ|ثانية|seconds?/gi, SKILL_STAT_CLASSES.cooldown],
  [/ضرر|damage/gi, SKILL_STAT_CLASSES.damage],
];

// A number takes the colour of the nearest stat keyword in its own clause
// only: a keyword in the previous sentence/clause must not paint it (that
// cross-clause reach was a second source of wrong colours).
function numberClass(text: string, start: number, end: number): string {
  let lo = 0;
  for (const ch of ['•', '|', '.', '،', ';', '؛', '\n']) {
    const i = text.lastIndexOf(ch, start - 1);
    if (i >= lo) lo = i + 1;
  }
  let hi = text.length;
  for (const ch of ['•', '|', '.', '،', ';', '؛', '\n']) {
    const i = text.indexOf(ch, end);
    if (i >= 0 && i < hi) hi = i;
  }
  const tokenStr = text.slice(start, end);
  const clause = text.slice(lo, hi);
  // A percentage describing Tenacity reduction (e.g. "تقلل مدة التثبيت والإبطاء بنسبة 30%")
  // belongs to Tenacity (#c4b5fd), NOT cooldown slate gray because of "مدة".
  if (/%/.test(tokenStr) && /(?:تقليلًا لمدة|تقليل مدة|تقلل مدة أغلب|مقاومتي?)\s+(?:ال)?تثبيت|مقاومة\s+التثبيت|صمود|tenacity/i.test(clause)) {
    return SKILL_STAT_CLASSES.tenacity;
  }
  let best: string = SKILL_STAT_CLASSES.neutral;
  let bestDistance = Infinity;
  for (const [re, cls] of COLOR_KEYWORDS) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      const mStart = m.index;
      const mEnd = m.index + m[0].length;
      if (mStart >= lo && mEnd <= hi) {
        const distance = mEnd <= start ? start - mEnd : mStart >= end ? mStart - end : 0;
        // A keyword right after the number ("60% AP") beats one far before it,
        // and a unit right after it ("5 ثواني", "350 صحة") is decisive: that
        // number is a duration/health amount whatever came before it.
        const unitAfter =
          mStart >= end &&
          distance <= 3 &&
          /ثواني|ثوانٍ|ثانية|seconds?|صحة|صحت|مانا|mana|مقاومة\s+ال?تثبيت|صمود|tenacity|health|سرعة\s+ال?هجوم|سرعة\s+ال?حركة|نسبة\s+الضربة\s+الحرجة|ال?ضربة\s+ال?حرجة|attack\s+speed|move(?:ment)?\s+speed|crit/i.test(m[0]);
        // Generic "ضرر/damage" is a fallback: a specific type in the same
        // clause (AD/AP scaling, فيزيائي, سحري…) paints the number even when
        // the generic word sits closer to it.
        const generic = cls === SKILL_STAT_CLASSES.damage ? 18 : 0;
        const weighted = unitAfter ? -10 : (mStart >= end ? distance + 2 : distance) + generic;
        if (weighted < bestDistance) {
          bestDistance = weighted;
          best = cls;
        }
      }
      if (m[0].length === 0) re.lastIndex += 1;
    }
  }
  return bestDistance <= 64 ? best : SKILL_STAT_CLASSES.neutral;
}

const SKILL_TOKEN_RE =
  /(نسبة الضربة الحرجة|الضربة الحرجة|ضرر الضربة الحرجة|فرصة الضربة الحرجة|فرصة ضربة حرجة|ضرر حرج|ضربة حرجة|فرصة حرجة|ضرر سحري|ضررًا سحريًا|ضرر فيزيائي|ضررًا فيزيائيًا|ضرر فيزيكال|ضرر جسدي|ضررًا جسديًا|ضرر مادي|ضرر حقيقي|ضررًا حقيقيًا|مقاومة السحر|مقاومة سحر|مقاومة التثبيت|مقاومة تثبيت|الصمود|صمود|قوة القدرات|قوة القدرة|قوة قدرتك|قوة قدرة|قوة المهارات|القوى السحرية|قوة الهجوم|قوة هجومك الأساسي|قوة هجومك الإضافي|قوة هجومك|قوة هجوم|ضرر الهجوم|سرعة الهجوم|سرعة هجوم|سرعة الحركة|سرعة حركة|سرقة الحياة الشاملة|سرقة حياة شاملة|سرقة الحياة|سرقة حياة|الامتصاص الشامل|تقليل مدة انتظار تعاويذ الاستدعاء|تقليل مدة انتظار القدرات|تسارع القدرات|تسريع المهارات|اختراق الدروع|اختراق السحر|استعادة المانا|المانا القصوى|ماناك|المانا|مانا|درع حماية|حاجز مؤقت|درع مؤقت|تجديد الصحة|تجديد صحة|صحة الهدف القصوى|صحتك القصوى|صحته القصوى|صحتهم|صحتك|صحة|علاج|critical strike chance|critical strike|critical damage|crit chance|attack speed|move(?:ment)? speed|ability power|attack damage|ability haste|magic resist|magic damage|physical damage|true damage|life ?steal|omnivamp|lethality|tenacity|\bAD\b|\bAP\b|\bHP\b|\bMR\b|\bArmor\b|\bMana\b)|([+\-]?\d+(?:\.\d+)?(?:\s*[/–—-]\s*[+\-]?\d+(?:\.\d+)?)*(?:\s*%)?)/gi;

export function colorizeSkillText(text: string): SkillTextSegment[] {
  if (!text) return [];
  const segments: SkillTextSegment[] = [];
  let last = 0;
  SKILL_TOKEN_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = SKILL_TOKEN_RE.exec(text)) !== null) {
    if (m.index > last) segments.push({ text: text.slice(last, m.index) });
    if (m[1]) {
      const cls = numberClass(m[1], 0, m[1].length);
      segments.push({ text: m[1], cls });
    } else {
      segments.push({ text: m[2], cls: numberClass(text, m.index, m.index + m[2].length) });
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}

export const abilityTermLabel = (term: AbilityTerm, lang: Lang): string => (lang === 'en' ? term.en : term.ar);

export const abilityTermExplain = (term: AbilityTerm, lang: Lang): string =>
  lang === 'en' ? term.explainEn : term.explainAr;
