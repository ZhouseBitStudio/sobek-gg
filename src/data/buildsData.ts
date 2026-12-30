import type { MobaBuild, TrickEntry } from '../types';
import { LOL_PC_CONTROL_TRICKS } from './lolPcControlTricks';
import runeDisplayAndBuildOverrides from './runeDisplayAndBuildOverrides.json';

const MOBA_BUILDS_SOURCE: MobaBuild[] = [
  // ================= WILD RIFT =================
  {
    id: 'wr-lee-sin',
    game: 'wild-rift',
    champion: 'Lee Sin',
    championKey: 'LeeSin',
    titleAr: 'لي سين - ملك الغابة والهجمات المفاجئة السريعة',
    titleEn: 'Lee Sin - Early Jungle Tempo & Insec',
    lane: 'jungle',
    tier: 'S+',
    winRate: '53.4%',
    pickRate: '14.2%',
    difficulty: 'صعب',
    difficultyEn: 'Hard',
    startingItems: [
      { name: 'Long Sword', nameAr: 'السيف الضخم', itemId: '1036' },
    ],
    coreItems: [
      { name: 'Youmuu\'s Ghostblade', nameAr: 'نصل يومو الشبحي', itemId: '3142', tag: '1st' },
      { name: 'Eclipse', nameAr: 'الكسوف', itemId: '6692', tag: '2nd' },
      { name: 'Black Cleaver', nameAr: 'الساطور الأسود', itemId: '3071', tag: '3rd' },
      { name: 'Death\'s Dance', nameAr: 'رقصة الموت', itemId: '6333', tag: '4th' },
      { name: 'Guardian Angel', nameAr: 'الملاك الحارس', itemId: '3026', tag: '5th' },
    ],
    boots: { name: 'Gluttonous Greaves (Protobelt)', nameAr: 'أحذية الشره + حزام البروتو', itemId: '3006' },
    situationalItems: [
      { name: 'Maw of Malmortius', nameAr: 'فم مالمورتيوس', itemId: '3156' },
      { name: 'Chempunk Chainsword', nameAr: 'السيف المنشاري الكيميائي', itemId: '6609' },
    ],
    runes: {
      keystone: 'Conqueror',
      keystoneAr: 'كونكرر',
      primaryTree: 'Domination',
      primaryRunes: ['Sudden Impact', 'Mark of the Weak', 'Eyeball Collector'],
      secondaryTree: 'Resolve',
      secondaryRunes: ['Bone Plating'],
    },
    spells: [
      { name: 'Smite', spellKey: 'SummonerSmite' },
      { name: 'Flash', spellKey: 'SummonerFlash' },
    ],
    skillPriority: ['1', '2', '3'],
    skillOrder15Or18: ['Q', 'W', 'E', 'Q', 'R', 'Q', 'Q', 'W', 'R', 'W', 'W', 'E', 'R', 'E', 'E'],
    counters: ['Rammus', 'Poppy', 'Lulu'],
    strongAgainst: ['Evelynn', 'Amumu', 'Master Yi'],
    tipsAr: [
      'في Wild Rift، تمنحك مهارة W اندفاعًا حرًا دون الحاجة إلى علامة رؤية — استغلها للهروب أو للاقتراب بسرعة قبل إصابة Q.',
      'لا تتعجّل في استخدام Q2؛ أصب الهدف بـ Q1 واقترب بـ W أو Flash ثم نفّذ Q2 لأن الضرر يزداد كلما انخفضت صحة الخصم.',
      'اختم المباراة مبكرًا؛ ففي المراحل المتأخرة يتحول دور لي سين إلى حماية الرامي وركل الأعداء نحو فريقك.'
    ],
    tipsEn: [
      'In Wild Rift, W dashes freely without needing a ward—use it to reposition before landing Q.',
      'Hold Q2 for execute damage after weaving auto attacks and E.',
      'Snowball early objectives; late game your job is kicking the enemy carry into your team.'
    ],
    creatorCredit: 'OUDO / Arabian Rift'
  },
  {
    id: 'wr-yasuo',
    game: 'wild-rift',
    champion: 'Yasuo',
    championKey: 'Yasuo',
    titleAr: 'ياسو - ضربات حرجة وسرعة هجوم للمسار الأوسط',
    titleEn: 'Yasuo - Lethal Tempo Crit Carry',
    lane: 'mid',
    tier: 'S',
    winRate: '51.8%',
    pickRate: '16.5%',
    difficulty: 'صعب',
    difficultyEn: 'Hard',
    startingItems: [
      { name: 'Dagger', nameAr: 'الخنجر', itemId: '1042' },
    ],
    coreItems: [
      { name: 'Blade of the Ruined King', nameAr: 'نصل الملك المحطَم', itemId: '3153', tag: '1st' },
      { name: 'Immortal Shieldbow', nameAr: 'القوس المدرع الخالد', itemId: '6673', tag: '2nd' },
      { name: 'Infinity Edge', nameAr: 'نصل اللانهاية', itemId: '3031', tag: '3rd' },
      { name: 'Bloodthirster', nameAr: 'المتعطش للدماء', itemId: '3072', tag: '4th' },
      { name: 'Guardian Angel', nameAr: 'الملاك الحارس', itemId: '3026', tag: '5th' },
    ],
    boots: { name: 'Berserker\'s Greaves (Quicksilver)', nameAr: 'أحذية الغضب + وشاح الزئبق', itemId: '3006' },
    situationalItems: [
      { name: 'Wit\'s End', nameAr: 'الموقف الحرج', itemId: '3091' },
      { name: 'Mortal Reminder', nameAr: 'الذكرى المميتة', itemId: '3033' },
    ],
    runes: {
      keystone: 'Lethal Tempo',
      keystoneAr: 'ليثال تيمبو',
      primaryTree: 'Precision',
      primaryRunes: ['Brutal', 'Giant Slayer', 'Legend: Alacrity'],
      secondaryTree: 'Resolve',
      secondaryRunes: ['Bone Plating'],
    },
    spells: [
      { name: 'Ignite', spellKey: 'SummonerDot' },
      { name: 'Flash', spellKey: 'SummonerFlash' },
    ],
    skillPriority: ['1', '3', '2'],
    skillOrder15Or18: ['Q', 'E', 'W', 'Q', 'R', 'Q', 'Q', 'E', 'R', 'E', 'E', 'W', 'R', 'W', 'W'],
    counters: ['Renekton', 'Annie', 'Pantheon'],
    strongAgainst: ['Lux', 'Veigar', 'Twisted Fate'],
    tipsAr: [
      'عندما تصل إلى المستوى 2 قبل الخصم، استخدم E على أحد الجنود ثم اضرب Q وعد إلى جندي في الخلف.',
      'يوقف حائط الرياح (W) القدرات النهائية لكل من Lux وEzreal وDraven — احتفظ به للحظة المناسبة في القتال.',
      'إذا كان معك Malphite أو Diana في الفريق، فانتظر رفعهما للخصوم في الهواء ثم اضغط R فورًا.'
    ],
    tipsEn: [
      'Dash through minions with E to trade, and keep a backline minion for your escape route.',
      'Save Wind Wall (W) for key ultimates or CC skillshots.',
      'Pair with AoE knockup allies for instant R follow-ups.'
    ],
    creatorCredit: 'Zoser (جوسر)'
  },
  {
    id: 'wr-kaisa',
    game: 'wild-rift',
    champion: 'Kai\'Sa',
    championKey: 'Kaisa',
    titleAr: 'كاي سا - رامية المسار السفلي ذات الضرر المتصاعد',
    titleEn: 'Kai\'Sa - Evolution Hypercarry ADC',
    lane: 'adc',
    tier: 'S+',
    winRate: '52.9%',
    pickRate: '18.1%',
    difficulty: 'متوسط',
    difficultyEn: 'Medium',
    startingItems: [
      { name: 'Long Sword', nameAr: 'السيف الضخم', itemId: '1036' },
    ],
    coreItems: [
      { name: 'Stormrazor', nameAr: 'السيف العاصف', itemId: '3095', tag: '1st' },
      { name: 'Runaan\'s Hurricane', nameAr: 'إعصار رونان', itemId: '3085', tag: '2nd' },
      { name: 'Infinity Edge', nameAr: 'نصل اللانهاية', itemId: '3031', tag: '3rd' },
      { name: 'Nashor\'s Tooth', nameAr: 'سن ناشور', itemId: '3115', tag: '4th' },
      { name: 'Guardian Angel', nameAr: 'الملاك الحارس', itemId: '3026', tag: '5th' },
    ],
    boots: { name: 'Gluttonous Greaves (Stasis)', nameAr: 'أحذية الشره + ساعة زونيا', itemId: '3006' },
    situationalItems: [
      { name: 'Mortal Reminder', nameAr: 'الذكرى المميتة', itemId: '3033' },
      { name: 'Rabadon\'s Deathcap', nameAr: 'قبعة موت رابادون', itemId: '3089' },
    ],
    runes: {
      keystone: 'Lethal Tempo',
      keystoneAr: 'ليثال تيمبو',
      primaryTree: 'Precision',
      primaryRunes: ['Brutal', 'Coup de Grace', 'Legend: Alacrity'],
      secondaryTree: 'Resolve',
      secondaryRunes: ['Overgrowth'],
    },
    spells: [
      { name: 'Heal', spellKey: 'SummonerHeal' },
      { name: 'Flash', spellKey: 'SummonerFlash' },
    ],
    skillPriority: ['1', '3', '2'],
    skillOrder15Or18: ['Q', 'E', 'W', 'Q', 'R', 'Q', 'Q', 'E', 'R', 'E', 'E', 'W', 'R', 'W', 'W'],
    counters: ['Caitlyn', 'Draven', 'Lucian'],
    strongAgainst: ['Jinx', 'Ashe', 'Vayne'],
    tipsAr: [
      'هدفك الأول هو تطوير Q بسرعة بأدوات عالية من AD في البداية لتضاعف صواريخك الضرر.',
      'عند خوض مواجهة فردية، اعزل الخصم بعيدًا عن موجة الجنود لتصيب جميع صواريخ Q الهدف نفسه وحده.',
      'لا تندفع بقدرتك النهائية وسط 5 أعداء؛ استخدم R لتعديل موقعك خلف المدافع أو لملاحقة هدف منفرد.'
    ],
    tipsEn: [
      'Rush AD components to hit Q evolution early for massive burst.',
      'Isolate targets away from minion waves so all Q missiles hit one champion.',
      'Use R defensively to reposition around dives, not blindly into the enemy frontline.'
    ],
    creatorCredit: 'OUDO'
  },
  {
    id: 'wr-lux',
    game: 'wild-rift',
    champion: 'Lux',
    championKey: 'Lux',
    titleAr: 'لوكس - ساحرة ضرر انفجاري للمسار الأوسط والدعم',
    titleEn: 'Lux - One-Shot Burst Mage',
    lane: 'mid',
    tier: 'S',
    winRate: '52.1%',
    pickRate: '15.0%',
    difficulty: 'سهل',
    difficultyEn: 'Easy',
    startingItems: [
      { name: 'Amplifying Tome', nameAr: 'مجلد التضخيم', itemId: '1052' },
    ],
    coreItems: [
      { name: 'Luden\'s Echo', nameAr: 'صدى لودن', itemId: '6655', tag: '1st' },
      { name: 'Infinity Orb', nameAr: 'كرة اللانهاية', itemId: 'infinity-orb', tag: '2nd' },
      { name: 'Rabadon\'s Deathcap', nameAr: 'قبعة موت رابادون', itemId: '3089', tag: '3rd' },
      { name: "Banshee's Veil", nameAr: 'حجاب بانشي', itemId: 'banshees-veil', tag: '4th' },
      { name: 'Void Staff', nameAr: 'صولجان الفويد', itemId: '3135', tag: '5th' },
    ],
    boots: { name: 'Boots of Mana (Stasis)', nameAr: 'أحذية المانا + ساعة زونيا', itemId: '3020' },
    situationalItems: [
      { name: 'Morellonomicon', nameAr: 'موريلونوميكون', itemId: '3165' },
      { name: 'Horizon Focus', nameAr: 'تركيز الأفق', itemId: '4628' },
    ],
    runes: {
      keystone: 'First Strike',
      keystoneAr: 'فيرست سترايك',
      primaryTree: 'Domination',
      primaryRunes: ['Scorch', 'Cheap Shot', 'Eyeball Collector'],
      secondaryTree: 'Inspiration',
      secondaryRunes: ['Transcendence'],
    },
    spells: [
      { name: 'Ignite', spellKey: 'SummonerDot' },
      { name: 'Flash', spellKey: 'SummonerFlash' },
    ],
    skillPriority: ['3', '1', '2'],
    skillOrder15Or18: ['E', 'Q', 'W', 'E', 'R', 'E', 'E', 'Q', 'R', 'Q', 'Q', 'W', 'R', 'W', 'W'],
    counters: ['Zed', 'Fizz', 'Yasuo'],
    strongAgainst: ['Orianna', 'Seraphine', 'Ahri'],
    tipsAr: [
      'تخترق مهارة Q في Wild Rift الجنود! لا تختبئ خلفهم عند مواجهتها، واستغل ذلك لمباغتة الخصم.',
      'السلسلة السريعة: Q + E + R + تفجير E، وهي كافية للقضاء على أي هدف هش من الخريطة.',
      'إذا كنت تواجه Zed أو Fizz، فاشترِ ترقية Stasis مبكرًا ولا تهدر مهارة Q عشوائيًا.'
    ],
    tipsEn: [
      'Wild Rift Lux Q passes through minions—catch enemies off guard behind waves.',
      'Full burst combo: Q -> E -> R -> detonate E.',
      'Build Stasis early against dive assassins.'
    ],
    creatorCredit: 'Arab LoL'
  },
  {
    id: 'wr-darius',
    game: 'wild-rift',
    champion: 'Darius',
    championKey: 'Darius',
    titleAr: 'داريوس - ملك المسار العلوي والمواجهات الفردية ضد الجميع',
    titleEn: 'Darius - Baron Lane Juggernaut',
    lane: 'top',
    tier: 'S',
    winRate: '51.5%',
    pickRate: '11.8%',
    difficulty: 'متوسط',
    difficultyEn: 'Medium',
    startingItems: [
      { name: 'Long Sword', nameAr: 'السيف الضخم', itemId: '1036' },
    ],
    coreItems: [
      { name: 'Trinity Force', nameAr: 'قوة الثالوث', itemId: '3078', tag: '1st' },
      { name: 'Sterak\'s Gage', nameAr: 'قفاز ستيراك', itemId: '3053', tag: '2nd' },
      { name: 'Dead Man\'s Plate', nameAr: 'درع صدر الرجل الميت', itemId: '3742', tag: '3rd' },
      { name: 'Force of Nature', nameAr: 'قوة الطبيعة', itemId: '4401', tag: '4th' },
      { name: 'Amaranth\'s Twinguard', nameAr: 'درع أمارانث المزدوج', itemId: 'amaranths-twinguard', tag: '5th' },
    ],
    boots: { name: 'Plated Steelcaps (Glorious)', nameAr: 'أحذية فولاذية مصفحة + المجد', itemId: '3047' },
    situationalItems: [
      { name: 'Thornmail', nameAr: 'الدرع الشوكي', itemId: '3075' },
      { name: 'Spirit Visage', nameAr: 'وجه الروح', itemId: '3065' },
    ],
    runes: {
      keystone: 'Conqueror',
      keystoneAr: 'كونكرر',
      primaryTree: 'Precision',
      primaryRunes: ['Triumph', 'Last Stand', 'Legend: Tenacity'],
      secondaryTree: 'Resolve',
      secondaryRunes: ['Second Wind'],
    },
    spells: [
      { name: 'Ghost', spellKey: 'SummonerHaste' },
      { name: 'Flash', spellKey: 'SummonerFlash' },
    ],
    skillPriority: ['1', '3', '2'],
    skillOrder15Or18: ['Q', 'W', 'E', 'Q', 'R', 'Q', 'Q', 'E', 'R', 'E', 'E', 'W', 'R', 'W', 'W'],
    counters: ['Vayne', 'Kennen', 'Jayce'],
    strongAgainst: ['Garen', 'Nasus', 'Sett'],
    tipsAr: [
      'لا تحاول استخدام R قبل إكمال 5 تراكمات نزيف (القوة النوكسية) لتفعيل الضرر الحقيقي وإعادة تعيين مدة الانتظار.',
      'إذا ضربت E ثم Q فورًا، فلن يجد الخصم وقتًا للابتعاد عن حافة الفأس، فتحصل على الشفاء وتضيف تراكمًا.',
      'يُعد Ghost مع Flash سلاحك الأساسي لمنع أي خصم من الهروب منك في القتال الجماعي.'
    ],
    tipsEn: [
      'Stack 5 bleed marks before ulting to maximize True Damage and trigger resets.',
      'Guarantee outer Q hit right after pulling with E.',
      'Use Ghost to run down immobile carries in teamfights.'
    ]
  },
  {
    id: 'wr-thresh',
    game: 'wild-rift',
    champion: 'Thresh',
    championKey: 'Thresh',
    titleAr: 'ثريش - صانع اللعب في دور الدعم',
    titleEn: 'Thresh - Playmaker Support',
    lane: 'support',
    tier: 'S+',
    winRate: '53.1%',
    pickRate: '12.4%',
    difficulty: 'صعب',
    difficultyEn: 'Hard',
    startingItems: [
      { name: 'Relic Shield', nameAr: 'الدرع الأثري', itemId: 'relic-shield' },
    ],
    coreItems: [
      { name: 'Bulwark of the Mountain', nameAr: 'درع الجبل', itemId: 'bulwark-of-the-mountain', tag: '1st' },
      { name: 'Radiant Virtue', nameAr: 'الفضيلة المشعة', itemId: 'radiant-virtue', tag: '2nd' },
      { name: 'Mantle of the Twelfth Hour', nameAr: 'عباءة منتصف الليل', itemId: 'mantle-of-the-twelfth-hour', tag: '3rd' },
      { name: 'Frozen Heart', nameAr: 'القلب المتجمد', itemId: 'frozen-heart', tag: '4th' },
      { name: "Amaranth's Twinguard", nameAr: 'حارس أمارانث المزدوج', itemId: 'amaranths-twinguard', tag: '5th' },
    ],
    boots: { name: "Mercury's Treads (Chainlaced Crushers)", nameAr: 'أحذية ميركوري + محطمات السلاسل', itemId: 'mercurys-treads' },
    situationalItems: [
      { name: 'Thornmail', nameAr: 'درع الأشواك', itemId: 'thornmail' },
      { name: 'Force of Nature', nameAr: 'قوة الطبيعة', itemId: 'force-of-nature' },
    ],
    runes: {
      keystone: 'Ice Overlord',
      keystoneAr: 'آيس أوفرلورد',
      primaryTree: 'Resolve',
      primaryRunes: ['Font of Life', 'Bone Plating', 'Overgrowth'],
      secondaryTree: 'Inspiration',
      secondaryRunes: ['Hextech Flashtraption'],
    },
    spells: [
      { name: 'Flash', spellKey: 'SummonerFlash' },
      { name: 'Ignite', spellKey: 'SummonerDot' },
    ],
    skillPriority: ['3', '1', '2'],
    skillOrder15Or18: ['E', 'Q', 'W', 'E', 'R', 'E', 'E', 'Q', 'R', 'Q', 'Q', 'W', 'R', 'W', 'W'],
    counters: ['Morgana', 'Braum', 'Galio'],
    strongAgainst: ['Jinx', 'Leona', 'Nautilus'],
    tipsAr: [
      'اقترب واضرب المهارة 3 نحو الخلف أولًا لإبطاء الخصم وسحبه، فعندها تصبح إصابة المهارة 1 أسهل بكثير.',
      'تقطع المهارة 3 بالاتجاه المعاكس اندفاعات الدخول إذا وُقّتت لحظة الاندفاع.',
      'ألقِ الفانوس (المهارة 2) خلف الرامي أو في أدغال آمنة قبل القتال، أو لحليف يندفع معك بعد إصابة الخطاف.',
    ],
    tipsEn: [
      'Walk up and use Skill 3 backward first to slow and pull the enemy closer; Skill 1 is far easier after it.',
      'Skill 3 in the opposite direction interrupts engage dashes when timed mid-dash.',
      'Drop the Skill 2 lantern behind your carry or in safe brush before the fight, or out to a teammate after a hook.',
    ],
  },

  // ================= LEAGUE OF LEGENDS PC =================
  {
    id: 'lol-jinx',
    game: 'lol-pc',
    champion: 'Jinx',
    championKey: 'Jinx',
    titleAr: 'جينكس - ملكة القتال الجماعي في المسار السفلي',
    titleEn: 'Jinx - Hypercarry Crit Reset',
    lane: 'adc',
    tier: 'S+',
    winRate: '52.6%',
    pickRate: '17.4%',
    difficulty: 'متوسط',
    difficultyEn: 'Medium',
    startingItems: [
      { name: 'Doran\'s Blade', nameAr: 'خنجر دوران', itemId: '1055' },
      { name: 'Health Potion', nameAr: 'ترياق صحة', itemId: '2003' },
    ],
    coreItems: [
      { name: 'Yun Tal Wildarrows', nameAr: 'سهام اليون تال البرية', itemId: '3032', tag: '1st' },
      { name: 'Infinity Edge', nameAr: 'نصل اللانهاية', itemId: '3031', tag: '2nd' },
      { name: 'Runaan\'s Hurricane', nameAr: 'إعصار رونان', itemId: '3085', tag: '3rd' },
      { name: 'Lord Dominik\'s Regards', nameAr: 'تقدير اللورد دومينيك', itemId: '3036', tag: '4th' },
      { name: 'Bloodthirster', nameAr: 'المتعطش للدماء', itemId: '3072', tag: '5th' },
    ],
    boots: { name: 'Berserker\'s Greaves', nameAr: 'درع ساق الجامح', itemId: '3006' },
    situationalItems: [
      { name: 'Guardian Angel', nameAr: 'الملاك الحارس', itemId: '3026' },
      { name: 'Rapid Firecannon', nameAr: 'مدفع النار السريع', itemId: '3094' },
    ],
    runes: {
      keystone: 'Lethal Tempo',
      keystoneAr: 'ليثال تيمبو',
      primaryTree: 'Precision',
      primaryRunes: ['Presence of Mind', 'Legend: Bloodline', 'Cut Down'],
      secondaryTree: 'Inspiration',
      secondaryRunes: ['Magical Footwear', 'Biscuit Delivery'],
    },
    spells: [
      { name: 'Flash', spellKey: 'SummonerFlash' },
      { name: 'Barrier', spellKey: 'SummonerBarrier' },
    ],
    skillPriority: ['Q', 'W', 'E'],
    skillOrder15Or18: ['Q', 'W', 'E', 'Q', 'Q', 'R', 'Q', 'W', 'Q', 'W', 'R', 'W', 'W', 'E', 'E', 'R', 'E', 'E'],
    counters: ['Draven', 'Tristana', 'Twitch'],
    strongAgainst: ['Smolder', 'Aphelios', 'Sivir'],
    tipsAr: [
      'استخدم الرشاش (Q1) لزيادة سرعة الهجوم في المواجهات الفردية، وبدّل إلى الصواريخ (Q2) عند بدء القتال الجماعي أو القتال من مسافة بعيدة.',
      'ألقِ الفخاخ (E) تحت قدمي أي خصم يتعرض للتثبيت من الداعم لحبسه لمدة 3 ثوانٍ كاملة.',
      'أول قتلة أو مساعدة في القتال تفعّل قدرتك الكامنة (Get Excited!) — استغلها حينها للتحرك بسرعة والقضاء على الباقين!'
    ],
    tipsEn: [
      'Swap between Minigun for single-target DPS and Rockets for AoE range.',
      'Chain Flame Chompers (E) onto allied CC for guaranteed lockdowns.',
      'Abuse Get Excited! passive resets to clean up teamfights.'
    ],
    creatorCredit: 'Zoser (جوسر)'
  },
  {
    id: 'lol-ahri',
    game: 'lol-pc',
    champion: 'Ahri',
    championKey: 'Ahri',
    titleAr: 'آري - سيطرة على المسار الأوسط وتحركات سريعة',
    titleEn: 'Ahri - Tempo Pick & Roam Mage',
    lane: 'mid',
    tier: 'S',
    winRate: '51.9%',
    pickRate: '11.2%',
    difficulty: 'متوسط',
    difficultyEn: 'Medium',
    startingItems: [
      { name: 'Doran\'s Ring', nameAr: 'خاتم دوران', itemId: '1056' },
      { name: 'Health Potion', nameAr: 'ترياق صحة', itemId: '2003' },
    ],
    coreItems: [
      { name: 'Malignance', nameAr: 'الخبث', itemId: '3118', tag: '1st' },
      { name: 'Horizon Focus', nameAr: 'تركيز الأفق', itemId: '4628', tag: '2nd' },
      { name: 'Rabadon\'s Deathcap', nameAr: 'قبعة موت رابادون', itemId: '3089', tag: '3rd' },
      { name: 'Zhonya\'s Hourglass', nameAr: 'ساعة زونيا الرملية', itemId: '3157', tag: '4th' },
      { name: 'Cryptbloom', nameAr: 'ازدهار السرداب', itemId: '3137', tag: '5th' },
    ],
    boots: { name: 'Ionian Boots of Lucidity', nameAr: 'حذاء الوعي الأيوني', itemId: '3158' },
    situationalItems: [
      { name: 'Banshee\'s Veil', nameAr: 'حجاب بانشي', itemId: '3102' },
      { name: 'Shadowflame', nameAr: 'لهيب الأشباح', itemId: '4645' },
    ],
    runes: {
      keystone: 'Electrocute',
      keystoneAr: 'إليكتروكيوت',
      primaryTree: 'Domination',
      primaryRunes: ['Taste of Blood', 'Eyeball Collector', 'Ultimate Hunter'],
      secondaryTree: 'Sorcery',
      secondaryRunes: ['Manaflow Band', 'Transcendence'],
    },
    spells: [
      { name: 'Flash', spellKey: 'SummonerFlash' },
      { name: 'Teleport', spellKey: 'SummonerTeleport' },
    ],
    skillPriority: ['Q', 'W', 'E'],
    skillOrder15Or18: ['Q', 'W', 'E', 'Q', 'Q', 'R', 'Q', 'W', 'Q', 'W', 'R', 'W', 'W', 'E', 'E', 'R', 'E', 'E'],
    counters: ['Yasuo', 'Viktor', 'Syndra'],
    strongAgainst: ['Zed', 'Akali', 'Lux'],
    tipsAr: [
      'لا تبدأ السلسلة بـ E إذا كان الخصم متيقظًا؛ ادخل بـ R1 واضرب W لمعرفة اتجاه هروبه ثم ألقِ Charm (E).',
      'تلغي حركة E + Flash الرسوم الحركية للمهارة وتباغت الخصم دون منحه فرصة للتفادي.',
      'بعد شراء Malignance، تُصفّي مهارة Q الواحدة الموجة كاملةً؛ فادفع الموجة وتحرك نحو المسار السفلي.'
    ],
    tipsEn: [
      'Use R1 + W to force movement before committing Charm (E).',
      'Buffer E -> Flash to hide the cast animation.',
      'Shove waves with Q and roam bot whenever R is up.'
    ],
    creatorCredit: 'Stiorg'
  },
  {
    id: 'lol-aatrox',
    game: 'lol-pc',
    champion: 'Aatrox',
    championKey: 'Aatrox',
    titleAr: 'أتروكس - وحش المسار العلوي والشفاء المستمر',
    titleEn: 'Aatrox - Bruiser Drain-Tank Top',
    lane: 'top',
    tier: 'S+',
    winRate: '52.3%',
    pickRate: '13.8%',
    difficulty: 'متوسط',
    difficultyEn: 'Medium',
    startingItems: [
      { name: 'Doran\'s Blade', nameAr: 'خنجر دوران', itemId: '1055' },
    ],
    coreItems: [
      { name: 'Eclipse', nameAr: 'الكسوف', itemId: '6692', tag: '1st' },
      { name: 'Sundered Sky', nameAr: 'السماء المتكسرة', itemId: '6610', tag: '2nd' },
      { name: 'Sterak\'s Gage', nameAr: 'قفاز ستيراك', itemId: '3053', tag: '3rd' },
      { name: 'Death\'s Dance', nameAr: 'رقصة الموت', itemId: '6333', tag: '4th' },
      { name: 'Spirit Visage', nameAr: 'وجه الروح', itemId: '3065', tag: '5th' },
    ],
    boots: { name: 'Plated Steelcaps', nameAr: 'الحذاء الفولاذي المصفّح', itemId: '3047' },
    situationalItems: [
      { name: 'Maw of Malmortius', nameAr: 'فم مالمورتيوس', itemId: '3156' },
      { name: 'Serylda\'s Grudge', nameAr: 'ضغينة سيريلدا', itemId: '6694' },
    ],
    runes: {
      keystone: 'Conqueror',
      keystoneAr: 'كونكرر',
      primaryTree: 'Precision',
      primaryRunes: ['Triumph', 'Legend: Alacrity', 'Last Stand'],
      secondaryTree: 'Resolve',
      secondaryRunes: ['Bone Plating', 'Revitalize'],
    },
    spells: [
      { name: 'Flash', spellKey: 'SummonerFlash' },
      { name: 'Teleport', spellKey: 'SummonerTeleport' },
    ],
    skillPriority: ['Q', 'E', 'W'],
    skillOrder15Or18: ['Q', 'E', 'W', 'Q', 'Q', 'R', 'Q', 'E', 'Q', 'E', 'R', 'E', 'E', 'W', 'W', 'R', 'W', 'W'],
    counters: ['Irelia', 'Fiora', 'Kled'],
    strongAgainst: ['Sion', 'Mordekaiser', 'Ornn'],
    tipsAr: [
      'لا تلعب بعدوانية قبل المستوى 4؛ يصبح Aatrox قويًا للغاية ابتداءً من المستوى 4 عندما تنخفض مدة انتظار Q.',
      'استخدم E دائمًا أثناء تنفيذ Q1 أو Q2 لضبط حافة السيف (منطقة الضرر الأعلى) على الخصم.',
      'عندما تكون R مفعّلةً، يشفيك أول ضرب باستخدام Sundered Sky بنحو نصف صحتك.'
    ],
    tipsEn: [
      'Play safe until Level 4 when Q cooldown drops significantly.',
      'Always use E mid-Q cast to land Sweetspots reliably.',
      'Combine R healing amp with Sundered Sky procs in teamfights.'
    ],
    creatorCredit: '1000E (ألفي)'
  },
  {
    id: 'lol-viego',
    game: 'lol-pc',
    champion: 'Viego',
    championKey: 'Viego',
    titleAr: 'فيجو - لاعب الغابة ومغيّر مجرى القتال الجماعي',
    titleEn: 'Viego - Reset Carry Jungler',
    lane: 'jungle',
    tier: 'S',
    winRate: '51.4%',
    pickRate: '14.9%',
    difficulty: 'متوسط',
    difficultyEn: 'Medium',
    startingItems: [
      { name: 'Gustwalker Hatchling', nameAr: 'فرخ محارب الرياح', itemId: '1102' },
    ],
    coreItems: [
      { name: 'Kraken Slayer', nameAr: 'قاتل الكراكن', itemId: '6672', tag: '1st' },
      { name: 'Sundered Sky', nameAr: 'السماء المتكسرة', itemId: '6610', tag: '2nd' },
      { name: 'Sterak\'s Gage', nameAr: 'قفاز ستيراك', itemId: '3053', tag: '3rd' },
      { name: 'Death\'s Dance', nameAr: 'رقصة الموت', itemId: '6333', tag: '4th' },
      { name: 'Guardian Angel', nameAr: 'الملاك الحارس', itemId: '3026', tag: '5th' },
    ],
    boots: { name: 'Plated Steelcaps', nameAr: 'الحذاء الفولاذي المصفّح', itemId: '3047' },
    situationalItems: [
      { name: 'Wit\'s End', nameAr: 'الموقف الحرج', itemId: '3091' },
      { name: 'Blade of the Ruined King', nameAr: 'نصل الملك المحطَم', itemId: '3153' },
    ],
    runes: {
      keystone: 'Conqueror',
      keystoneAr: 'كونكرر',
      primaryTree: 'Precision',
      primaryRunes: ['Triumph', 'Legend: Alacrity', 'Coup de Grace'],
      secondaryTree: 'Inspiration',
      secondaryRunes: ['Magical Footwear', 'Cosmic Insight'],
    },
    spells: [
      { name: 'Smite', spellKey: 'SummonerSmite' },
      { name: 'Flash', spellKey: 'SummonerFlash' },
    ],
    skillPriority: ['Q', 'E', 'W'],
    skillOrder15Or18: ['Q', 'W', 'E', 'Q', 'Q', 'R', 'Q', 'E', 'Q', 'E', 'R', 'E', 'E', 'W', 'W', 'R', 'W', 'W'],
    counters: ['Rammus', 'Kindred', 'Rek\'Sai'],
    strongAgainst: ['Karthus', 'Master Yi', 'Kayn'],
    tipsAr: [
      'لا تدخل القتال أولًا؛ انتظر بدء المدافع، ثم احصل على أول إعادة تعيين عبر الاستحواذ على روح الخصم لتصبح غير قابل للاستهداف وتستعيد الصحة.',
      'أثناء شحن W يمكنك إلقاء E على الجدار للاختفاء ومباغتة الخصم بالتثبيت.',
      'إذا استحوذت على روح بطل هش، فاستخدم مهاراته بسرعة ثم اضغط R فورًا للهروب أو الإنهاء.'
    ],
    tipsEn: [
      'Play like an assassin for your first reset; don\'t frontline first.',
      'Cast E onto terrain while charging W to ambush from camouflage.',
      'Dump basic abilities of possessed champions quickly before R-ing out.'
    ],
    creatorCredit: 'Zoser (جوسر)'
  },
  {
    id: 'lol-thresh',
    game: 'lol-pc',
    champion: 'Thresh',
    championKey: 'Thresh',
    titleAr: 'ثريش - تحكم في دور الدعم وصانع لعب',
    titleEn: 'Thresh - Lantern & Hook Control',
    lane: 'support',
    tier: 'S',
    winRate: '51.7%',
    pickRate: '10.6%',
    difficulty: 'صعب',
    difficultyEn: 'Hard',
    startingItems: [
      { name: 'World Atlas', nameAr: 'أطلس العالم', itemId: '3865' },
    ],
    coreItems: [
      { name: 'Solstice Sleigh', nameAr: 'زلاجة انقلاب الفصول', itemId: '3876', tag: '1st' },
      { name: 'Locket of the Iron Solari', nameAr: 'قلادة سولاري الحديدي', itemId: '3190', tag: '2nd' },
      { name: "Knight's Vow", nameAr: 'عهد الفارس', itemId: '3109', tag: '3rd' },
      { name: "Zeke's Convergence", nameAr: 'تحالف زيكي', itemId: '3050', tag: '4th' },
      { name: 'Thornmail', nameAr: 'الدرع الشوكي', itemId: '3075', tag: '5th' },
    ],
    boots: { name: 'Boots of Swiftness', nameAr: 'حذاء العجلة', itemId: '3009' },
    situationalItems: [
      { name: "Mikael's Blessing", nameAr: 'بركة مايكل', itemId: '3222' },
      { name: 'Frozen Heart', nameAr: 'القلب المتجمد', itemId: '3110' },
    ],
    runes: {
      keystone: 'Aftershock',
      keystoneAr: 'أفترشوك',
      primaryTree: 'Resolve',
      primaryRunes: ['Font of Life', 'Bone Plating', 'Unflinching'],
      secondaryTree: 'Inspiration',
      secondaryRunes: ['Biscuit Delivery', 'Cosmic Insight'],
    },
    spells: [
      { name: 'Flash', spellKey: 'SummonerFlash' },
      { name: 'Ignite', spellKey: 'SummonerDot' },
    ],
    skillPriority: ['Q', 'E', 'W'],
    skillOrder15Or18: ['Q', 'E', 'W', 'Q', 'Q', 'R', 'Q', 'E', 'Q', 'E', 'R', 'E', 'E', 'W', 'W', 'R', 'W', 'W'],
    counters: ['Morgana', 'Zyra', 'Heimerdinger'],
    strongAgainst: ['Leona', 'Nautilus', 'Samira'],
    tipsAr: [
      'اقترب واضرب E نحو الخلف أولًا لإبطاء الخصم وسحبه؛ فإصابة Q تصبح أسهل بكثير من خطاف بعيد.',
      'ألقِ الفانوس (W) نحو حليفك، ثم تحرّك أو استخدم Flash إلى موقع آمن قبل أن يضغط عليه ليصل إلى مكانك الجديد.',
      'يجمع الفانوس الأرواح البعيدة ويكشف الأدغال؛ استخدمه بأمان ولا تتقدم مخاطرةً من أجل روح واحدة.',
    ],
    tipsEn: [
      'Walk up and Flay (E) backward first to slow and pull the enemy closer; Q is far easier than a long hook.',
      'Throw W to an ally, then move or Flash to safety before they click so they fly to your new position.',
      'The lantern collects distant Souls and checks brush; use it safely instead of walking up for one Soul.',
    ],
  }
];

export const MOBA_BUILDS: MobaBuild[] = MOBA_BUILDS_SOURCE.map((build) => {
  const runeReplacements = runeDisplayAndBuildOverrides.buildRuneReplacements[build.id as keyof typeof runeDisplayAndBuildOverrides.buildRuneReplacements];
  const shards = runeDisplayAndBuildOverrides.buildShards[build.id as keyof typeof runeDisplayAndBuildOverrides.buildShards];
  if (!runeReplacements && !shards) return build;
  return {
    ...build,
    runes: {
      ...build.runes,
      primaryRunes: build.runes.primaryRunes.map((name) => runeReplacements?.[name as keyof typeof runeReplacements] || name),
      secondaryRunes: build.runes.secondaryRunes.map((name) => runeReplacements?.[name as keyof typeof runeReplacements] || name),
      ...(shards ? { shards: [...shards] } : {}),
    },
  };
});

export function getChampionStatShards(tags: string[]): string[] {
  const role = ['Marksman', 'Assassin', 'Mage', 'Tank', 'Support', 'Fighter'].find((candidate) => tags.includes(candidate)) || 'Fighter';
  return [...runeDisplayAndBuildOverrides.defaultShardsByRole[role as keyof typeof runeDisplayAndBuildOverrides.defaultShardsByRole]];
}

export function getStatShardLabel(index: number, lang: 'ar' | 'en'): string {
  const label = runeDisplayAndBuildOverrides.shardLabels[index];
  return label?.[lang] || '';
}

export function getStatShardName(name: string, lang: 'ar' | 'en'): string {
  const aliasKey = name.toLowerCase() as keyof typeof runeDisplayAndBuildOverrides.shardAliases;
  const choiceKey = runeDisplayAndBuildOverrides.shardAliases[aliasKey];
  if (!choiceKey) return name;
  return runeDisplayAndBuildOverrides.shardChoices[choiceKey as keyof typeof runeDisplayAndBuildOverrides.shardChoices][lang];
}

export const PRO_TRICKS: TrickEntry[] = [
  {
    id: 'trick-true-damage-guide',
    game: 'lol-pc',
    titleAr: 'ما هو الضرر الحقيقي (True Damage) وأين تجده؟',
    titleEn: 'What is True Damage & Where to Find It?',
    categoryAr: 'ميكانيكس اللعبة',
    categoryEn: 'Game Mechanics',
    subject: 'General / Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'يظهر باللون الأبيض، ويمر مباشرةً متجاوزًا الدروع (Armor) ومقاومة السحر (MR) دون أي نقصان — والشيء الوحيد الذي يصدّه هو زيادة الصحة (HP) أو الدروع المؤقتة البيضاء.',
      'أبرز الأبطال الذين يمتلكونه: Vayne (كل 3 ضربات)، Camille (الضربة الثانية Q2)، Fiora، Darius، Garen، Sett، Vel\'Koz، Ahri، وMaster Yi.',
      'في الخريطة والتعويذات: Ignite وSmite ووحش Red Buff تمنحك ضررًا حقيقيًا إضافيًا.'
    ],
    stepsEn: [
      'Appears in white numbers and completely ignores Armor and Magic Resist — only Health and Shields can absorb it.',
      'Key True Damage champions: Vayne, Camille, Fiora, Darius, Garen, Sett, Vel\'Koz, Ahri, and Master Yi.',
      'Map & spell sources: Ignite, Smite, and Red Buff burn.'
    ],
    proNoteAr: 'ضد Vayne وCamille وFiora لا تكدس Armor فقط — اشترِ صحة (HP) مع Frozen Heart لتبطئ سرعة ضرباتهم.',
    proNoteEn: 'Against Vayne, Camille, or Fiora, build Health + Attack Speed slows (Frozen Heart) instead of stacking pure Armor.',
    creatorCredit: 'SOBEK GG Academy',
    champNotes: {
      Vayne: { ar: 'تُلحق True Damage بنسبة من صحة الخصم القصوى كل 3 ضربات (W — Silver Bolts).', en: 'Deals % max HP True Damage every 3rd attack via W (Silver Bolts).' },
      Camille: { ar: 'الضربة الثانية من Q (Precision Protocol) تتحول بالكامل إلى True Damage.', en: 'Second Q cast (Precision Protocol) converts damage into pure True Damage.' },
      Fiora: { ar: 'نقاط الضعف (Passive) والقدرة النهائية (R) تُلحق True Damage بنسبة من صحة الخصم القصوى.', en: 'Passive Vitals and R deal % max HP True Damage.' },
      Darius: { ar: 'تُلحق القدرة النهائية (R — Noxian Guillotine) True Damage يتضاعف مع تراكم النزيف.', en: 'R (Noxian Guillotine) deals massive True Damage scaling with passive stacks.' },
      Garen: { ar: 'تُلحق القدرة النهائية (R — Demacian Justice) True Damage بنسبة من صحة الخصم المفقودة.', en: 'R (Demacian Justice) executes with missing-HP True Damage.' },
      Sett: { ar: 'يُلحق منتصف ضربة W (Haymaker) True Damage ضخمًا يتجاهل الدروع.', en: 'Center line of W (Haymaker) deals heavy True Damage.' },
      Velkoz: { ar: 'تراكم 3 علامات من القدرة الكامنة يفجّر True Damage إضافيًا، وتتحول قدرته النهائية إلى True Damage.', en: '3-stack Passive procs True Damage and makes R deal True Damage.' },
      Ahri: { ar: 'كرة Q في طريق العودة تُلحق True Damage خالصًا.', en: 'Returning orb of Q deals pure True Damage.' },
      MasterYi: { ar: 'تفعيل E (Wuju Style) يضيف True Damage ثابتًا على كل ضربة عادية.', en: 'Active E (Wuju Style) adds bonus True Damage to every basic attack.' },
    }
  },
  {
    id: 'trick-tank-shredders-guide',
    game: 'lol-pc',
    titleAr: 'أقوى الأدوات والأبطال لكسر المدافعين (Tank Shredders)',
    titleEn: 'Best Items & Champions to Melt Tanks',
    categoryAr: 'مضادات المدافعين',
    categoryEn: 'Counter Building',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'للرماة (ADC) ضد Ornn وMalphite وDr. Mundo: اجمع بين Lord Dominik\'s Regards (اختراق دروع) وBlade of the Ruined King (ضرر بنسبة من الصحة).',
      'للمقاتلين (Fighters): تحطّم أداة Black Cleaver نسبة 30% من دروع المدافع ليضربه فريقك كله بقوة أعلى.',
      'للسحرة (Mages): Liandry\'s Torment + Void Staff — وأقوى الأبطال لكسر المدافعين هم Vayne وFiora وGwen وBrand وKog\'Maw وTrundle وVarus.'
    ],
    stepsEn: [
      'ADCs vs Ornn, Malphite, Dr. Mundo: pair Lord Dominik\'s Regards (% Armor Pen) with Blade of the Ruined King (% HP damage).',
      'Fighters: Black Cleaver shreds 30% Armor for your entire team.',
      'Mages: Liandry\'s Torment + Void Staff. Top tank-shredding champions: Vayne, Fiora, Gwen, Brand, Kog\'Maw, Trundle, and Varus.'
    ],
    proNoteAr: 'إذا كان ضرر فريقك كله جسديًا (AD) ضد Malphite، فإن وجود Black Cleaver مع بطل ضرر سحري أو حقيقي مثل Brand أو Gwen يحسم المواجهة.',
    proNoteEn: 'If your team is heavy AD into Malphite, combine Black Cleaver with magic/true damage carries like Brand or Gwen.',
    creatorCredit: 'SOBEK GG Academy',
    champNotes: {
      Vayne: { ar: 'تكسر أي مدافع بفضل % Max HP True Damage على W.', en: 'Melts any tank via % max HP True Damage on W.' },
      Fiora: { ar: 'تكسر المدافعين في المواجهات الفردية (1v1) بنقاط الضعف والـ True Damage.', en: 'Shreds tanks in 1v1s with % max HP Vital True Damage.' },
      Gwen: { ar: 'تجمع بين الضرر السحري والـ True Damage (وسط Q) وضرر بنسبة من الصحة.', en: 'Blends % HP magic damage with True Damage in Q center.' },
      Brand: { ar: 'تحرق القدرة الكامنة بنسبة من صحة المدافعين القصوى وتتضاعف مع Liandry\'s.', en: 'Passive % max HP burn melts tanks alongside Liandry\'s.' },
      KogMaw: { ar: 'تضيف مهارة W ضررًا سحريًا بنسبة من صحة الخصم من مدى بعيد.', en: 'W adds % max HP magic damage at long range.' },
      Trundle: { ar: 'تسرق قدرته النهائية (R) نسبة 40% من دروع المدافع ومقاومته فورًا!', en: 'R steals 40% of the enemy tank\'s Armor and Magic Resist.' },
      Varus: { ar: 'يفجّر علامات W (Blight) بضرر سحري بنسبة من صحة الخصم القصوى.', en: 'Detonates W Blight stacks for % max HP magic burst.' },
    }
  },
  {
    id: 'trick-anti-heal-timing',
    game: 'lol-pc',
    titleAr: 'متى وكيف توقف الشفاء العالي (Anti-Heal)',
    titleEn: 'When to Buy Anti-Heal (Grievous Wounds)',
    categoryAr: 'مضادات الشفاء',
    categoryEn: 'Counter Building',
    subject: 'General / Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'لا تنتظر نهاية المباراة! اشترِ قطعة الـ 800 ذهب المبكرة فقط: Executioner\'s Calling (لقوة الهجوم) أو Oblivion Orb (لقوة القدرة) أو Bramble Vest (للمدافعين).',
      'أولوية فورية ضد أبطال الشفاء: Aatrox وSoraka وVladimir وWarwick وDr. Mundo وSylas وBriar.',
      'تمنحك Ignite تقليل شفاء بنسبة 40% مجانًا في اشتباكات المسار المبكرة.'
    ],
    stepsEn: [
      'Grab the 800g early component (Executioner\'s Calling, Oblivion Orb, or Bramble Vest) and finish the full item later.',
      'Essential vs heavy healing: Aatrox, Soraka, Vladimir, Warwick, Dr. Mundo, Sylas, and Briar.',
      'Ignite gives free 40% healing reduction in early skirmishes.'
    ],
    proNoteAr: 'تعطيك القطعة الرخيصة (800g) نسبة تقليل الشفاء نفسها (40%) فورًا دون أن تؤخر بقية أدواتك الأساسية.',
    proNoteEn: 'The 800g component already gives the full 40% healing cut without delaying your core spikes.',
    creatorCredit: 'SOBEK GG Academy',
    champNotes: {
      Aatrox: { ar: 'يشفي نفسه من كل ضرر مهاراته خاصةً مع R — يحتاج إلى Anti-Heal مبكرًا.', en: 'Heals massively off ability damage during R — buy Anti-Heal early.' },
      Soraka: { ar: 'تشفي فريقها باستمرار بـ W وR — وتقليل الشفاء يضعف تأثيرها فورًا.', en: 'Sustains her whole team with W and R — Grievous Wounds cuts her output.' },
      Vladimir: { ar: 'يستعيد صحةً ضخمة من Q وR في منتصف القتال الجماعي.', en: 'Drains huge HP from Q and R in teamfights.' },
      Warwick: { ar: 'يشفي نفسه أضعافًا عندما تنخفض صحته تحت 50% بفضل قدرته الكامنة وQ وR.', en: 'Heals furiously below 50% HP via Passive, Q, and R.' },
      DrMundo: { ar: 'تعيد قدرته النهائية (R) ملء صحته بسرعة هائلة دون Anti-Heal.', en: 'R regenerates massive % HP unless reduced by Grievous Wounds.' },
      Sylas: { ar: 'تمنحه ضربة W (Kingslayer) شفاءً مفاجئًا كبيرًا عندما تكون صحته منخفضةً.', en: 'W (Kingslayer) gives a huge low-HP heal burst.' },
    }
  },
  {
    id: 'trick-anti-shield-stasis',
    game: 'lol-pc',
    titleAr: 'كيف تكسر الدروع البيضاء (Anti-Shield / Serpent\'s Fang)؟',
    titleEn: 'How to Counter Heavy Shields (Anti-Shielding)',
    categoryAr: 'مضادات الدروع',
    categoryEn: 'Counter Building',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'الدروع البيضاء (Shields) لا تتأثر بـ Anti-Heal — الحل الوحيد لكسرها هو أداة Serpent\'s Fang التي تقتطع حتى 50% من أي درع يأخذه الخصم فور ضربه.',
      'اشترِها فورًا إذا كان فريق الخصم يعتمد على دروع متكررة مثل Lulu وJanna وKarma وSett وShen وTahm Kench.',
      'ممتازة أيضًا ضد أبطال الأدوات الدفاعية الذين يعتمدون على درع Sterak\'s Gage أو Immortal Shieldbow في منتصف القتال.'
    ],
    stepsEn: [
      'White Shields are unaffected by Anti-Heal — Serpent\'s Fang slashes up to 50% of enemy shields on hit.',
      'Must-buy against shield-heavy champions: Lulu, Janna, Karma, Sett, Shen, and Tahm Kench.',
      'Also counters carries relying on Sterak\'s Gage or Immortal Shieldbow lifelines.'
    ],
    proNoteAr: 'ضد Lulu أو Karma مع رامٍ متصاعد، تضيف أداة Serpent\'s Fang قيمة ضرر تفوق أي أداة Lethality أخرى.',
    proNoteEn: 'Against Lulu or Karma comps, Serpent\'s Fang outperforms any other Lethality item in teamfights.',
    creatorCredit: 'SOBEK GG Academy',
    champNotes: {
      Lulu: { ar: 'تمنح دروعًا بيضاء متكررة بـ E وأمانًا للرامي — وتكسر Serpent\'s Fang حمايتها.', en: 'Spams E shields on her carry — Serpent\'s Fang cuts them in half.' },
      Janna: { ar: 'يرفع درع E ضرر الرامي ويحميه — وتكسيره يحرمها من ميزتها الأساسية.', en: 'E shield grants AD and protection — Serpent\'s Fang shuts it down.' },
      Karma: { ar: 'تعطي المهارة المعززة (R+E) درعًا جماعيًا للفريق بأكمله — وتدمّرها Serpent\'s Fang.', en: 'Mantra E shields the entire team at once — Serpent\'s Fang shreds it.' },
      Sett: { ar: 'ينهار درع W الأبيض الضخم فورًا أمام Serpent\'s Fang.', en: 'Serpent\'s Fang slashes his massive W shield.' },
      Shen: { ar: 'درع قدرته النهائية (R) الذي ينقذ حلفاءه يضعف إلى النصف مع Serpent\'s Fang.', en: 'Cuts the massive R rescue shield on his teammates.' },
    }
  },
  {
    id: 'trick-zhonya-stasis-only',
    game: 'lol-pc',
    titleAr: 'التوقيت الذهبي لـ Zhonya\'s Hourglass (Stasis)',
    titleEn: 'Perfect Zhonya\'s Hourglass (Stasis) Timing',
    categoryAr: 'ميكانيكا الأدوات',
    categoryEn: 'Itemization',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'تمنحك مناعةً كاملة لمدة 2.5 ثانية ضد أي ضرر أو تحكم بالحشود — وهي الأداة رقم 1 للنجاة من الضرر الانفجاري القاتل أمام Zed وKarthus وSyndra وFizz وLissandra.',
      'لا تنتظر أن تنخفض صحتك إلى 10% ثم تضغطها، بل فعّلها قبل لحظة الضرر القاتل (مثل صوت انفجار R الخاص بـ Zed أو سقوط R الخاص بـ Karthus).',
      'مع Lissandra: ادخل القتال الجماعي بـ E+W+Q ثم فعّل R على نفسك وبعدها Zhonya\'s لتجميد نفسك 5 ثوانٍ كاملة وإرباك الخصم.'
    ],
    stepsEn: [
      'Grants 2.5s of full invulnerability to dodge lethal burst from Zed, Karthus, Syndra, Fizz, and Lissandra.',
      'Do not press it at 10% HP after taking damage — activate it right before the lethal ability lands (Zed R pop, Karthus R drop).',
      'On Lissandra: engage with E+W+Q, cast self-R, then chain Zhonya\'s for 5 seconds of teamfight invulnerability.'
    ],
    proNoteAr: 'تفيد Zhonya\'s فريقك في تفادي المهارات الحاسمة وكسب الوقت لوصول حلفائك، وليس للهروب بعد فوات الأوان.',
    proNoteEn: 'Use Stasis to dodge key ultimates and buy time for cooldowns or teammates.',
    creatorCredit: 'SOBEK GG Academy',
    champNotes: {
      Lissandra: { ar: 'تدخل بـ E+W+R لتثبيتك وتفجيرك — وتجمع R على نفسها مع Zhonya\'s لمدة 5 ثوانٍ من المناعة.', en: 'Engages with E+W+R burst and chains self-R into Zhonya\'s for 5s stasis.' },
      Zed: { ar: 'تفعيل Zhonya\'s قبل انفجار علامة R يلغي ضرر Death Mark بالكامل.', en: 'Stasis right before Death Mark pops completely negates the execute.' },
      Karthus: { ar: 'تفعيل Zhonya\'s في الثانية الثالثة من خط R يمنع ضرر القدرة النهائية تمامًا.', en: 'Activate Stasis right as Karthus R channel finishes to take zero damage.' },
      Syndra: { ar: 'فعّلها لحظة بدء طيران كرات R نحوك لتفادي القتل الفوري.', en: 'Stasis as her R spheres fly toward you to negate the burst.' },
    }
  },
  {
    id: 'trick-pen-vs-lethality',
    game: 'lol-pc',
    titleAr: 'الفرق بين Lethality و% Armor Pen ومتى تختار كل واحدة؟',
    titleEn: 'Flat Lethality vs % Armor Penetration',
    categoryAr: 'ميكانيكا الأدوات',
    categoryEn: 'Itemization',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'تخصم Lethality (مثل Youmuu\'s Ghostblade وHubris وOpportunity) رقمًا ثابتًا من الدروع — وهي ممتازة ضد الأبطال ضعيفي الدروع (ADC وMage).',
      'تكسر النسبة المئوية % Pen (مثل Lord Dominik\'s Regards وSerylda\'s Grudge وVoid Staff) نسبةً من إجمالي الدروع — وهي أقوى بكثير ضد المدافعين مثل Malphite وRammus.',
      'بمجرد أن يشتري خصومك أحذية دروع (Plated Steelcaps) أو Zhonya\'s، تصبح أداة % Pen هي الاختيار الأفضل.'
    ],
    stepsEn: [
      'Flat Lethality (Youmuu\'s, Hubris, Opportunity) deletes low-Armor squishies like ADCs and Mages.',
      '% Pen (Lord Dominik\'s, Serylda\'s, Void Staff) scales massively against Armor/MR stackers like Malphite and Rammus.',
      'Once enemies buy Plated Steelcaps or Zhonya\'s, % Pen outperforms flat Lethality.'
    ],
    proNoteAr: 'القاعدة البسيطة: درع الخصم أقل من 100 = Lethality، فوق 120 = % Armor Pen.',
    proNoteEn: 'Simple rule: under 100 Armor = Lethality; over 120 Armor = % Armor Pen.',
    creatorCredit: 'SOBEK GG Academy'
  },
  {
    id: 'trick-coach-level2-spike',
    game: 'lol-pc',
    titleAr: 'قاعدة التدريب #1: الوصول إلى المستوى 2 قبل الخصم (Level 2 Spike)',
    titleEn: 'Pro Coaching #1: Hit Level 2 First & Punish',
    categoryAr: 'إدارة المسار',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'في الوسط والأعلى: تصل إلى المستوى 2 بعد قتل أول موجة كاملة + جندي مشتبك واحد (Melee) من الموجة الثانية. وفي الأسفل: أول موجة كاملة + 3 جنود مشتبكين (Melee) من الموجة الثانية.',
      'تقدّم إلى الأمام قبل موت الجندي الحاسم مباشرةً واضرب الخصم فور بلوغك المستوى 2 وأنت تملك مهارتين مقابل مهارة واحدة.',
      'أبطال يفرضون هيمنتهم في المستوى 2: Lucian وNautilus وLeona وDarius وRenekton وDraven.'
    ],
    stepsEn: [
      'Solo lanes hit Level 2 after 1 full wave + 1 melee minion from wave 2. Bot lane hits Level 2 after 1 full wave + 3 melees from wave 2.',
      'Walk up right before that minion dies and immediately trade with 2 abilities vs 1.',
      'Deadliest Level 2 spike champions: Lucian, Nautilus, Leona, Darius, Renekton, and Draven.'
    ],
    proNoteAr: 'إذا وصل الخصم إلى المستوى الثاني قبلك بثانيتين، تراجع إلى الخلف فورًا ولا تلمس الجنود حتى تتساوى المستويات.',
    proNoteEn: 'If the enemy hits Level 2 first, immediately back off until the wave resets.',
    creatorCredit: 'SOBEK GG Coaching'
  },
  {
    id: 'trick-coach-slow-push-dive',
    game: 'lol-pc',
    titleAr: 'قاعدة التدريب #2: الدفع البطيء وتجميع الموجات قبل الهجوم تحت البرج',
    titleEn: 'Pro Coaching #2: Slow Push Stacking & Tower Dives',
    categoryAr: 'إدارة المسار',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'لبناء موجة ضخمة (2 إلى 3 موجات معًا): خذ الضربة الأخيرة فقط مع ضربة خفيفة للجنود حتى تتجمع قواتك ببطء، ثم ادفعها بسرعة إلى البرج.',
      'إذا قتلت الخصم أو نفّذت هجومًا والموجة الكبيرة تحت برجه، فسيخسر 15 إلى 20 جنديًا دفعةً واحدة (ما يعادل قتل بطل ونصف!).',
      'تمنحك الموجة الكبيرة نفسها وقتًا مثاليًا للعودة إلى القاعدة (Recall) أو المساعدة عند التنين دون خسارة أي ذهب.'
    ],
    stepsEn: [
      'Slow push by last-hitting only so 2-3 waves stack together, then hard-shove the cannon wave into the enemy turret.',
      'Killing or diving the enemy under a huge stacked wave denies 15+ minions in gold and XP.',
      'A stacked crash also gives you a free Recall or Dragon rotation timer.'
    ],
    proNoteAr: 'أفضل وقت للدفع البطيء هو بعد تصفية الموجة أمام برجك — لا تدفع بسرعة في البداية حتى تتراكم الموجتان معًا.',
    proNoteEn: 'Never fast-shove from your own side when you want a big dive or free roam timer — let two waves stack first.',
    creatorCredit: 'SOBEK GG Coaching'
  },
  {
    id: 'trick-coach-jungle-tracking',
    game: 'lol-pc',
    titleAr: 'قاعدة التدريب #3: كيف تعرف مكان لاعب الغابة في أول 3 دقائق؟',
    titleEn: 'Pro Coaching #3: Early Jungle Tracking (3:15 Rule)',
    categoryAr: 'مراقبة الغابة',
    categoryEn: 'Jungle',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'راقب الخريطة عند 1:35: المسار الذي يصل متأخرًا هو الذي ساعد لاعب الغابة (Leash)، وبالتالي بدأ لاعب الغابة من تلك الجهة.',
      'معظم لاعبي الغابة السريعين (مثل Lee Sin وViego وJarvan IV وElise وKha\'Zix) ينهون مسارهم عند 3:15 إلى 3:30 في الجهة المقابلة تمامًا.',
      'ضع علامة رؤية في النهر عند 2:45 إلى 3:00 في الجهة المتوقعة لحماية نفسك وفريقك من أول هجوم مفاجئ.'
    ],
    stepsEn: [
      'Watch which lane arrives late at 1:35 — that tells you which buff the enemy jungler started on.',
      'Fast clear junglers (Lee Sin, Viego, Jarvan IV, Elise, Kha\'Zix) finish their clear on the opposite side around 3:15–3:30.',
      'Drop a defensive river ward around 2:50 on the opposite side to shut down the first gank.'
    ],
    proNoteAr: 'في 80% من المباريات، يظهر لاعب الغابة في الجهة المعاكسة لبدايته بين الدقيقة 3:15 و3:30 — احترم هذا التوقيت دائمًا.',
    proNoteEn: 'Respect the 3:15–3:30 gank window on the opposite side of where the enemy jungler started.',
    creatorCredit: 'SOBEK GG Coaching'
  },
  {
    id: 'trick-coach-trading-stance',
    game: 'lol-pc',
    titleAr: 'قاعدة التدريب #4: الضرب المجاني (Trading Stance)',
    titleEn: 'Pro Coaching #4: Free Trades with Trading Stance',
    categoryAr: 'إدارة المسار',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'عندما يقترب خصمك لأخذ الضربة الأخيرة على جندي من فريقك، يكون مجبرًا على الوقوف والتركيز في الضربة لمدة ثانية واحدة.',
      'قف بجانب الجندي القريب من الموت واضربه بمهارة أو ضربة عادية في لحظة ضربه للجندي نفسها — فلن يستطيع الرد عليك!',
      'تُعد هذه التقنية سر تفوق محترفي Caitlyn وOrianna وSyndra وViktor وEzreal في المسار.'
    ],
    stepsEn: [
      'Stand near your own low-HP minion so you are in range when the enemy steps up to last-hit it.',
      'Hit them with an auto or ability the exact moment they lock into their last-hit animation.',
      'Core laning secret of Caitlyn, Orianna, Syndra, Viktor, and Ezreal players.'
    ],
    proNoteAr: 'اجعل الخصم يدفع ثمن كل جندي مدفع يأخذه — ضربة مجانية واحدة في كل موجة تصنع فارق 400 صحة خلال دقيقتين.',
    proNoteEn: 'Punish every cannon last-hit; one free trade per wave creates a massive HP lead within two minutes.',
    creatorCredit: 'SOBEK GG Coaching'
  },
  {
    id: 'trick-coach-cannon-recall',
    game: 'lol-pc',
    titleAr: 'قاعدة التدريب #5: متى تعود للقاعدة دون خسارة ذهب؟ (Recall Timing)',
    titleEn: 'Pro Coaching #5: Perfect Recall Timing & Tempo',
    categoryAr: 'إدارة المسار',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'لا تعد إلى القاعدة والموجة متوقفة في المنتصف! ادفع الموجة كاملةً لتلمس برج الخصم أولًا ثم عد فورًا.',
      'أفضل موجة تعود بعد دفعها هي موجة المدفع (التي تصل كل 3 موجات) لأن برج الخصم يستغرق وقتًا أطول لقتلها.',
      'عندما تعود ومعك 1100–1300 ذهب وتشتري أداتك وتعود للمسار، ستصل قبل أن تضيع منك موجة واحدة وتكون أقوى من خصمك.'
    ],
    stepsEn: [
      'Never recall while the wave is stuck mid-lane — crash it into the enemy tower first.',
      'Best recall wave is right after pushing a Cannon wave, since the tower takes longer to clear the cannon minion.',
      'You return with fresh items and full HP before losing a single minion.'
    ],
    proNoteAr: 'شراء قطعة جديدة والعودة إلى المسار في الوقت المناسب أهم من البقاء فيه بـ 1400 ذهب في جيبك بلا قوة قتالية!',
    proNoteEn: 'Spending 1300g on a clean reset beats staying in lane with unspent gold and low HP.',
    creatorCredit: 'SOBEK GG Coaching'
  },
  {
    id: 'trick-coach-prio-objectives',
    game: 'lol-pc',
    titleAr: 'قاعدة التدريب #6: سر الأولوية قبل التنين والبارون',
    titleEn: 'Pro Coaching #6: Lane Priority Before Dragon & Baron',
    categoryAr: 'ماكرو الفريق',
    categoryEn: 'Macro',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'قبل ظهور التنين أو البارون بـ 40 ثانية، ادفع موجة المسار الأوسط والمسار الجانبي أولًا (هذا ما يسميه المحترفون Lane Prio).',
      'يجبر دفع الموجة الخصم على الاختيار: إما تنظيف الجنود وخسارة التنين، أو ترك الذهب والمجيء متأخرًا لقتالكم في النهر المظلم.',
      'بمجرد دفع الموجة، تحرّك مع الداعم ولاعب الغابة لوضع علامة رؤية تحكم (Control Ward) وتأمين الرؤية قبل الخصم.'
    ],
    stepsEn: [
      'Push mid and adjacent side waves 40 seconds before Dragon or Baron spawns to secure Lane Priority.',
      'Forcing the enemy to answer waves gives your team first move into the river.',
      'Use that priority window with your Support and Jungler to place Control Ward vision first.'
    ],
    proNoteAr: 'سبب معظم الأخطاء في المباريات المصنفة هو بدء التنين قبل دفع المسار الأوسط — ادفع الموجة أولًا ثم اذهب للهدف!',
    proNoteEn: 'Always push mid wave before starting Dragon or Baron so the enemy cannot contest for free.',
    creatorCredit: 'SOBEK GG Coaching'
  },
  {
    id: 'trick-coach-cheater-recall',
    game: 'lol-pc',
    titleAr: 'سر المحترفين #1: حيلة العودة المبكرة في أول 3 دقائق (Cheater Recall)',
    titleEn: 'Challenger Secret #1: The 3-Wave Cheater Recall',
    categoryAr: 'إدارة المسار',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'في الموجة الأولى والثانية: تحكّم في المسار واقتل الجنود أسرع قليلًا من خصمك لتتجمع الموجتان معًا.',
      'عند وصول الموجة الثالثة (Cannon Wave): ادفعها بأقصى سرعة لتصطدم ببرج الخصم، ثم اضغط Recall فورًا.',
      'اشترِ أداة رخيصة قوية (Long Sword أو Dark Seal أو Cull أو Amplifying Tome) وعد إلى المسار بينما ترتد الموجة نحوك بأمان!'
    ],
    stepsEn: [
      'Waves 1 & 2: build a slight push advantage without crashing too early.',
      'Wave 3 (Cannon): hard-shove the stacked wave into the enemy turret and immediately Recall.',
      'Buy an early component (Long Sword, Dark Seal, Cull, or Amplifying Tome) and walk back as the wave bounces toward you.'
    ],
    proNoteAr: 'تُسمّى Cheater Recall لأنك تحصل على أفضلية أداة وصحة كاملة دون أن تضطر إلى قتل خصمك أو استخدام Teleport!',
    proNoteEn: 'You gain a permanent item and HP advantage without needing a kill or spending Teleport.',
    creatorCredit: 'SOBEK GG Challenger Lab'
  },
  {
    id: 'trick-coach-tethering',
    game: 'lol-pc',
    titleAr: 'سر المحترفين #2: فن اللعب على حافة مدى الخصم (Tethering)',
    titleEn: 'Challenger Secret #2: Tethering & Micro-Spacing',
    categoryAr: 'ميكانيكس المسار',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'بدلًا من الوقوف بعيدًا أو الهجوم العشوائي، تحرّك ذهابًا وإيابًا عند الحد الأقصى تمامًا لمدى مهارة الخصم الخطيرة.',
      'تقدّم خطوةً إلى الداخل لإغرائه بإطلاق مهارته (مثل Q الخاصة بـ Blitzcrank أو Thresh أو Lux أو E الخاصة بـ Darius) ثم تراجع فورًا في جزء من الثانية.',
      'بمجرد أن يضيع الخصم مهارته الأساسية في الهواء، تصبح السيطرة لك بالكامل لمدة 10–18 ثانية!'
    ],
    stepsEn: [
      'Oscillate right at the maximum range edge of the enemy\'s key threat ability.',
      'Step in briefly to bait out Blitzcrank Q, Thresh Q, Lux Q, or Darius E, then snap back immediately.',
      'Once their key spell whiffs, you own the lane for the entire cooldown window.'
    ],
    proNoteAr: 'حافظ على النقرات القصيرة القريبة من بطلك بالماوس ليكون رد فعلك أسرع دائمًا.',
    proNoteEn: 'Keep clicks close to your champion so your directional reversal is instantaneous.',
    creatorCredit: 'SOBEK GG Challenger Lab'
  },
  {
    id: 'trick-coach-parallel-bot',
    game: 'lol-pc',
    titleAr: 'سر المحترفين #3: التموضع المتوازي ونظرية المثلث في المسار السفلي',
    titleEn: 'Challenger Secret #3: Parallel Positioning & Triangle Rule',
    categoryAr: 'دور الدعم والمسار السفلي',
    categoryEn: 'Support',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'في المسار السفلي، يجب أن يتحرك الرامي والداعم على خط واحد متوازٍ (إذا تقدم الداعم للضغط، يتقدم الرامي معه في المستوى نفسه).',
      'إذا وقف الداعم في الأمام وبقي الرامي في الخلف، يصبح الداعم هدفًا سهلًا لقتال 2 ضد 1 دون أي رد منك.',
      'كوّنا معًا شكل مثلث مع أحد الخصمين بحيث يضربه كلاكما معًا (2v1) بينما يكون شريكه بعيدًا عن المدى.'
    ],
    stepsEn: [
      'ADC and Support must move in parallel: when your Support steps up to pressure, step up with them.',
      'If one partner lags behind, the enemy turns every trade into a free 2v1.',
      'Form a triangle around the closest enemy so both of you hit one target while the other enemy is out of range.'
    ],
    proNoteAr: 'مثالية مع ثنائيات الضغط مثل Caitlyn + Lux أو Jinx + Nautilus أو Lucian + Nami.',
    proNoteEn: 'Deadly with duo lanes like Caitlyn + Lux, Jinx + Nautilus, or Lucian + Nami.',
    creatorCredit: 'SOBEK GG Challenger Lab'
  },
  {
    id: 'trick-coach-cross-mapping',
    game: 'lol-pc',
    titleAr: 'سر المحترفين #4: الرد العكسي في الخريطة (Cross-Mapping)',
    titleEn: 'Challenger Secret #4: Cross-Mapping Instead of Late Rotations',
    categoryAr: 'ماكرو الفريق',
    categoryEn: 'Macro',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'إذا ظهر لاعب الغابة الخصم في المسار السفلي لتنفيذ هجوم تحت البرج أو أخذ التنين وأنت في المسار العلوي أو الغابة العلوية — لا تركض متأخرًا لقتال خاسر!',
      'رد فورًا في الجهة المعاكسة (Cross-Map): اسرق وحوش غابته العلوية، أو خذ صفائح برج المسار العلوي، أو ابدأ Voidgrubs / Rift Herald.',
      'بهذه الطريقة، كل مكسب يحققه الخصم في جهة يقابله مكسب مضمون في الجهة الأخرى ولا تتأخر أبدًا في الذهب.'
    ],
    stepsEn: [
      'When the enemy jungler commits Bot for a dive or Dragon and you are Top-side, never walk late into a lost fight.',
      'Immediately Cross-Map on the opposite side: steal their Top jungle camps, take Top turret plates, or secure Voidgrubs/Herald.',
      'Guarantee an equal or larger trade whenever the enemy shows across the map.'
    ],
    proNoteAr: 'أسوأ قرار في اللعب الفردي المصنف هو الوصول متأخرًا 5 ثوانٍ لمعركة انتهت بالفعل فتخسر التنين وتموت وتخسر المسار العلوي!',
    proNoteEn: 'Arriving 5 seconds late to a finished fight costs you both the objective and your side-lane lead.',
    creatorCredit: 'SOBEK GG Challenger Lab'
  },
  {
    id: 'trick-coach-cooldown-punish',
    game: 'lol-pc',
    titleAr: 'سر المحترفين #5: استغلال نوافذ مدد الانتظار الطويلة',
    titleEn: 'Challenger Secret #5: Tracking Key Lane Cooldowns',
    categoryAr: 'ميكانيكس المسار',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'يعتمد أغلب أبطال المسار على مهارة دفاع أو هروب واحدة مدة انتظارها طويلة جدًا (14 إلى 24 ثانية في بداية المباراة).',
      'أمثلة حاسمة: E الخاصة بـ Jax، وE الخاصة بـ Fizz، وW الخاصة بـ Zed، وW الخاصة بـ Yasuo، وE الخاصة بـ Morgana، وW الخاصة بـ Fiora.',
      'بمجرد أن يستخدم الخصم هذه المهارة على الجنود أو يخطئ بها، هاجمه فورًا بكل قوتك قبل أن تعود!'
    ],
    stepsEn: [
      'Most lane champions rely on one long-cooldown defensive or escape spell (14–24s early).',
      'Watch for Jax E, Fizz E, Zed W, Yasuo W, Morgana E, and Fiora W.',
      'The second they waste it on minions or miss it, take an aggressive trade immediately.'
    ],
    proNoteAr: 'يخسر Zed بلا W أو Fizz بلا E أي قتال في المسار لمدة 16 ثانية كاملة — استغل كل ثانية منها.',
    proNoteEn: 'Zed without W or Fizz without E is completely vulnerable for ~16 seconds — punish immediately.',
    creatorCredit: 'SOBEK GG Challenger Lab'
  },
  {
    id: 'trick-coach-fog-hovering',
    game: 'lol-pc',
    titleAr: 'سر المحترفين #6: الضغط النفسي بالاختفاء في الضباب (Fog Hovering)',
    titleEn: 'Challenger Secret #6: Fog of War Pressure After Shoving',
    categoryAr: 'ماكرو الفريق',
    categoryEn: 'Macro',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'بعد أن تدفع موجة المسار الأوسط إلى البرج، لا تقف مكشوفًا أمام برج الخصم تنتظر الموجة التالية — لأنك بذلك تكشف مكانك للخريطة كلها.',
      'اختفِ فورًا داخل الأدغال أو النهر (Fog of War) لمدة 4–5 ثوانٍ باتجاه المسار السفلي أو العلوي، حتى لو لم تذهب للهجوم فعليًا!',
      'مجرد اختفائك يجبر لاعبي المسارين السفلي والعلوي لدى الخصم على التراجع وخسارة الذهب خوفًا من أبطال مثل Twisted Fate وTalon وAhri وGalio.'
    ],
    stepsEn: [
      'After crashing a mid wave, step out of enemy vision into river/brush instead of standing in front of their tower.',
      'Even if you do not fully roam, disappearing for 4–5 seconds creates immense map pressure.',
      'Especially lethal on roaming threats like Twisted Fate, Talon, Ahri, and Galio.'
    ],
    proNoteAr: 'أثناء وجودك في الضباب يمكنك أيضًا وضع علامة رؤية عميقة أو إزالة علامات الخصم أو حماية لاعب الغابة مجانًا.',
    proNoteEn: 'Use those invisible seconds to drop deep vision, sweep wards, or shadow your jungler.',
    creatorCredit: 'SOBEK GG Challenger Lab'
  },
  {
    id: 'trick-coach-break-freeze',
    game: 'lol-pc',
    titleAr: 'سر المحترفين #7: كيف تفك تجميد الموجة إذا حاصرك الخصم في المسار؟',
    titleEn: 'Challenger Secret #7: How to Break an Enemy Freeze',
    categoryAr: 'إدارة المسار',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'إذا جمّد خصمك الموجة (Freeze) أمام برجه وأصبح التقدم للضربة الأخيرة خطيرًا بسبب لاعب الغابة، فلا تقف تشاهد وتخسر الخبرة!',
      'اطلب من لاعب الغابة (أو الداعم) أن يأتي معك لمدة 5 ثوانٍ فقط لضرب الجنود معًا ودفعها لتلمس برج الخصم — ليس للقتل بل لفك التجميد.',
      'بمجرد أن تضرب الموجة برج الخصم، سترتد نحوك تلقائيًا وتعود بأمان إلى برجك.'
    ],
    stepsEn: [
      'When an enemy freezes near their turret and stepping up means dying to a gank, do not sit idle.',
      'Ping your jungler to simply walk up for 5 seconds and help crash the wave into the enemy tower — no kill needed.',
      'Once the wave crashes into tower, it resets and bounces back safely to your side.'
    ],
    proNoteAr: 'يأتي لاعبو الغابة المحترفون لفك التجميد بقدر ما يأتون للهجوم المفاجئ — فهي مساعدة تنقذ المسار بأكمله.',
    proNoteEn: 'Helping a laner crash a frozen wave is often higher value than forcing a risky gank.',
    creatorCredit: 'SOBEK GG Challenger Lab'
  },
  {
    id: 'trick-wr-true-damage',
    game: 'wild-rift',
    titleAr: 'ما هو الضرر الحقيقي (True Damage) وأين تجده؟',
    titleEn: 'What is True Damage & Where to Find It?',
    categoryAr: 'ميكانيكس اللعبة',
    categoryEn: 'Game Mechanics',
    subject: 'General / Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'يظهر باللون الأبيض، ويمر مباشرةً متجاوزًا الدروع (Armor) ومقاومة السحر (MR) دون أي نقصان — والشيء الوحيد الذي يصدّه هو زيادة الصحة (HP) أو الدروع المؤقتة البيضاء.',
      'أبرز الأبطال الذين يُلحقون True Damage: Vayne (كل 3 ضربات من المهارة 2)، Camille (الضربة الثانية من المهارة 1)، Fiora، Darius، Garen، Sett، Ahri، وMaster Yi.',
      'أبرز المصادر الإضافية: Ignite وSmite ووحش Red Buff.'
    ],
    stepsEn: [
      'Appears in white numbers and completely ignores Armor and Magic Resist — only Health and Shields can absorb it.',
      'Key True Damage champions: Vayne (Skill 2), Camille (Skill 1), Fiora, Darius, Garen, Sett, Ahri, and Master Yi.',
      'Additional sources: Ignite, Smite, and Red Buff burn.'
    ],
    proNoteAr: 'ضد Vayne وCamille وFiora لا تكدس Armor فقط — اشترِ صحة (HP) مع Frozen Heart لتبطئ سرعة ضرباتهم.',
    proNoteEn: 'Against Vayne, Camille, or Fiora, build Health + Attack Speed slows (Frozen Heart) instead of stacking pure Armor.',
    creatorCredit: 'SOBEK GG Wild Rift',
    champNotes: {
      Vayne: { ar: 'تُلحق True Damage بنسبة من صحة الخصم القصوى كل 3 ضربات (المهارة 2 — Silver Bolts).', en: 'Deals % max HP True Damage every 3rd attack (Skill 2).' },
      Camille: { ar: 'الضربة الثانية من المهارة 1 تتحول بالكامل إلى True Damage.', en: 'Second Skill 1 cast converts damage into pure True Damage.' },
      Fiora: { ar: 'نقاط الضعف (Passive) والقدرة النهائية (Ult) تُلحق True Damage.', en: 'Passive Vitals and Ult deal % max HP True Damage.' },
      Darius: { ar: 'القدرة النهائية (Ult) تُلحق True Damage ويتضاعف مع النزيف.', en: 'Ult deals True Damage scaling with bleed stacks.' },
      Garen: { ar: 'القدرة النهائية (Ult) تُلحق True Damage بنسبة من الصحة المفقودة.', en: 'Ult executes with missing-HP True Damage.' },
      Sett: { ar: 'منتصف ضربة المهارة 2 يُلحق True Damage ضخمًا يتجاهل الدروع.', en: 'Center line of Skill 2 deals heavy True Damage.' },
      Ahri: { ar: 'كرة المهارة 1 في طريق العودة تُلحق True Damage.', en: 'Returning orb of Skill 1 deals pure True Damage.' },
      MasterYi: { ar: 'تفعيل المهارة 3 يضيف True Damage ثابتًا على كل ضربة.', en: 'Active Skill 3 adds bonus True Damage on every attack.' },
    }
  },
  {
    id: 'trick-wr-tank-shredders',
    game: 'wild-rift',
    titleAr: 'أقوى الأدوات والأبطال لكسر المدافعين (Tank Shredders)',
    titleEn: 'Best Items & Champions to Melt Tanks',
    categoryAr: 'مضادات المدافعين',
    categoryEn: 'Counter Building',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'للرماة (ADC) ضد Ornn وMalphite وDr. Mundo: اجمع بين Mortal Reminder (اختراق دروع + Anti-Heal) وBlade of the Ruined King.',
      'للمقاتلين (Fighters): تحطّم Black Cleaver دروع المدافع ليضربه فريقك كله بقوة أعلى.',
      'للسحرة (Mages): Liandry\'s Torment + Void Staff — وأقوى الأبطال لكسر المدافعين هم Vayne وFiora وGwen وBrand وVarus.'
    ],
    stepsEn: [
      'ADCs vs Ornn, Malphite, Dr. Mundo: pair Mortal Reminder (% Armor Pen) with Blade of the Ruined King.',
      'Fighters: Black Cleaver shreds Armor for your entire team.',
      'Mages: Liandry\'s Torment + Void Staff. Top tank shredders: Vayne, Fiora, Gwen, Brand, and Varus.'
    ],
    proNoteAr: 'في الخريطة السريعة، يمنع شراء Serylda\'s Grudge أو Mortal Reminder ثالثَ أداةٍ المدافعينَ من حسم القتال الجماعي.',
    proNoteEn: 'Buying Mortal Reminder or Serylda\'s Grudge 3rd stops tanks from taking over mid-game teamfights.',
    creatorCredit: 'SOBEK GG Wild Rift',
    champNotes: {
      Vayne: { ar: 'تكسر أي مدافع بفضل % Max HP True Damage على المهارة 2.', en: 'Melts any tank via % max HP True Damage on Skill 2.' },
      Fiora: { ar: 'تكسر المدافعين في المواجهات الفردية (1v1) بنقاط الضعف والـ True Damage.', en: 'Shreds tanks in 1v1s with Vital True Damage.' },
      Gwen: { ar: 'تجمع بين الضرر السحري والـ True Damage (وسط المهارة 1).', en: 'Blends % HP magic damage with True Damage in Skill 1 center.' },
      Brand: { ar: 'تحرق القدرة الكامنة بنسبة من صحة المدافعين القصوى مع Liandry\'s.', en: 'Passive % max HP burn melts tanks alongside Liandry\'s.' },
      Varus: { ar: 'يفجّر علامات المهارة 2 بضرر سحري بنسبة من صحة الخصم القصوى.', en: 'Detonates Skill 2 Blight stacks for % max HP magic burst.' },
    }
  },
  {
    id: 'trick-wr-anti-shield',
    game: 'wild-rift',
    titleAr: 'كسر الدروع البيضاء (Serpent\'s Fang & Oceanid\'s Trident)',
    titleEn: 'Countering Heavy Shields (Anti-Shield)',
    categoryAr: 'مضادات الدروع',
    categoryEn: 'Counter Building',
    subject: 'General / Macro',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'ضد فرق الدروع البيضاء مثل Lulu وJanna وKarma وSett وShen: استخدم Serpent\'s Fang لأبطال الـ AD.',
      'وللسحرة (AP): استخدم أداة Oceanid\'s Trident التي تكسر الدروع البيضاء بالمهارات السحرية!',
      'تقتطع هذه الأدوات نسبةً كبيرةً من الدرع الأبيض فور ضرب الخصم وتمنع حماية الرامي في القتال الجماعي.'
    ],
    stepsEn: [
      'Against shield comps (Lulu, Janna, Karma, Sett, Shen): build Serpent\'s Fang on AD champions.',
      'On AP mages and assassins: Oceanid\'s Trident cuts enemy shields with magic damage.',
      'Both items strip massive shield value on hit so carries cannot hide behind enchanters.'
    ],
    proNoteAr: 'تذكّر أن Anti-Heal لا يقلل الدروع البيضاء — فقط Serpent\'s Fang وOceanid\'s Trident تفعلان ذلك.',
    proNoteEn: 'Anti-Heal does not affect Shields — only Serpent\'s Fang and Oceanid\'s Trident cut them.',
    creatorCredit: 'SOBEK GG Wild Rift',
    champNotes: {
      Lulu: { ar: 'تمنح دروعًا بيضاء متكررة بالمهارة 3 — وتتأثر مباشرةً بأدوات Anti-Shield.', en: 'Spams Skill 3 shields — countered directly by Anti-Shield items.' },
      Janna: { ar: 'يحمي درع المهارة 3 الرامي ويزيد هجومه.', en: 'Skill 3 shield protects her ADC and boosts AD.' },
      Karma: { ar: 'تعطي دروعًا جماعيةً متكررةً في القتال الجماعي.', en: 'Grants frequent AoE shields in teamfights.' },
      Sett: { ar: 'ينكسر درع المهارة 2 الأبيض الضخم بسرعة أمام Anti-Shield.', en: 'His massive Skill 2 shield melts against Anti-Shield.' },
      Shen: { ar: 'درع القدرة النهائية (Ult) الذي ينقذ حلفاءه يضعف فورًا.', en: 'Ult rescue shield is heavily reduced.' },
    }
  },
  {
    id: 'trick-wr-boot-enchants',
    game: 'wild-rift',
    titleAr: 'متى تختار Stasis Enchant مقابل Quicksilver Enchant؟',
    titleEn: 'Stasis Enchant vs Quicksilver Enchant',
    categoryAr: 'ترقية الأحذية',
    categoryEn: 'Itemization',
    subject: 'General / Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'اختر ترقية Stasis لتفادي الضرر الانفجاري والقدرات النهائية القاتلة أمام Zed وFizz وSyndra وLissandra.',
      'اختر ترقية Quicksilver (QSS) لفك التثبيت أو الإعاقة الفورية أمام Morgana وLux وLeona.',
      'لا تنتظر انخفاض صحتك إلى منطقة الخطر — فعّل Stasis قبل انفجار علامة Zed أو لحظة دخول Lissandra.'
    ],
    stepsEn: [
      'Pick Stasis Enchant to dodge lethal burst ultimates from Zed, Fizz, Syndra, and Lissandra.',
      'Pick Quicksilver Enchant (QSS) to cleanse hard CC from Morgana, Lux, and Leona.',
      'Time Stasis right before Zed Ult pops or Lissandra engages.'
    ],
    proNoteAr: 'الفرق الذهبي: تحميك Stasis من الضرر وتجمّدك، بينما تحرّرك Quicksilver من التحكم بالحشود لتواصل القتال والهروب.',
    proNoteEn: 'Stasis blocks burst damage; Quicksilver breaks CC so you can keep moving and kiting.',
    creatorCredit: 'SOBEK GG Wild Rift',
    champNotes: {
      Zed: { ar: 'تفعيل Stasis قبل انفجار علامة القدرة النهائية (Ult) يلغي الضرر بالكامل.', en: 'Stasis before Death Mark pops negates the burst.' },
      Lissandra: { ar: 'تدخل بالمهارة 3 + 2 + Ult — وتنقذك Stasis أو تطيل صمودك عند اللعب بها.', en: 'Engages with Skill 3+2+Ult; Stasis denies the burst.' },
      Morgana: { ar: 'تفك Quicksilver تقييد المهارة 1 الطويل فورًا.', en: 'Quicksilver cleanses her long Skill 1 root instantly.' },
    }
  },
  {
    id: 'trick-wr-macro-scuttle',
    game: 'wild-rift',
    titleAr: 'إدارة الموجة السريعة (4 جنود) وتوقيت Scuttle 1:25',
    titleEn: '4-Minion Wave Control & 1:25 Scuttle Timing',
    categoryAr: 'ماكرو المسار',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'تتكون الموجة من 4 جنود فقط، لذا تصل إلى المستوى 2 بعد أول موجة كاملة مباشرةً في كل المسارات!',
      'ادفع الموجة الثانية بسرعة قبل الدقيقة 1:25 لتتمكن من مساعدة لاعب الغابة في قتال أول Scuttle في النهر.',
      'عند 5:00 يظهر التنين وHerald معًا — ادفع المسار الأوسط أولًا قبل التحرك لأي هدف.'
    ],
    stepsEn: [
      'Waves have 4 minions, meaning you hit Level 2 right after clearing the very first wave.',
      'Shove wave 2 before 1:25 to rotate first and help your jungler secure the River Scuttle.',
      'At 5:00 when Dragon and Herald spawn, push mid wave first before rotating.'
    ],
    proNoteAr: 'خسارة موجة واحدة تساوي تأخرًا أكبر في الخبرة والذهب — ادفع الموجة إلى البرج دائمًا قبل العودة إلى القاعدة (Recall).',
    proNoteEn: 'Always crash your wave into the enemy turret before recalling so you never lose XP.',
    creatorCredit: 'SOBEK GG Wild Rift'
  },
  {
    id: 'trick-champ-yasuo-walldash',
    game: 'wild-rift',
    titleAr: 'حيلة Yasuo: الاختراق عبر الجدران بالمهارة 3 وسر Windwall',
    titleEn: 'Yasuo: Jungle Wall-Dashes & Hidden Windwall Angle',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Yasuo',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'اقترب تمامًا من وحوش الغابة (Gromp أو Raptors أو Krugs) واضغط المهارة 3 على الوحش لتعبر الجدار بالكامل للهروب أو المباغتة.',
      'يخرج حائط الرياح (المهارة 2 — Windwall) من مركز جسمك نحو الخارج — لذا حتى لو جاءت مهارة من خلفك أو بجانبك، فإن توجيه المهارة 2 بالاتجاه الصحيح يصدها في اللحظة نفسها.',
      'استغل شحن المهارة 1 على الجنود ولا تستخدم الإعصار عشوائيًا — احتفظ به لتهديد الخصم وإبعاده عن الذهب.'
    ],
    stepsEn: [
      'Hug jungle camps (Raptors, Gromp, Krugs) and press Skill 3 at max closeness to dash straight through walls.',
      'Windwall (Skill 2) spawns directly from Yasuo\'s center, blocking projectiles even mid-flight right on top of you.',
      'Hold your tornado stack to zone enemies off CS instead of throwing it predictably every time.'
    ],
    proNoteAr: 'تذكّر أن الاندفاع (المهارة 3) له مدة انتظار منفصلة لكل جندي أو وحش — خطط لمسار هروبك عبر الجنود قبل الدخول.',
    proNoteEn: 'Plan your exit minion before dashing in since Skill 3 has a per-target cooldown.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-fiora-vital-reset',
    game: 'wild-rift',
    titleAr: 'حيلة Fiora: إعادة ضبط نقطة الضعف (Vital) وعكس التحكم بالحشود',
    titleEn: 'Fiora: Vital Resetting & Riposte CC Reflection',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Fiora',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'إذا ظهرت نقطة الضعف (Vital) في الجهة الخلفية للخصم وصعب الوصول إليها، فابتعد عنه مسافةً قصيرة خارج المدى ثم عد — ستظهر نقطة جديدة في الجهة الأمامية!',
      'لا تمنع المهارة 2 (Riposte) الضرر فقط: إذا صدّيت بها أي تثبيت أو تقييد (مثل المهارة 1 لـ Morgana أو Ult لـ Lissandra)، فإنها تتحول إلى تثبيت على الخصم لمدة ثانيتين.',
      'عند تفعيل القدرة النهائية (Ult) على الخصم، اضرب أول Vital ثم تحرّك فورًا حوله باستمرار لتفجير الجهات الأربع في ثانيتين.'
    ],
    stepsEn: [
      'If an awkward back-facing Vital spawns, walk briefly out of range and back in to reset it to the front.',
      'Riposte (Skill 2) converts any blocked immobilizing CC (Morgana Skill 1, Lissandra Ult) into a 2s stun.',
      'During Ult, always step toward the side of the next Vital as your attack lands.'
    ],
    proNoteAr: 'حتى لو لم يمتلك الخصم تحكمًا بالحشود، فإن إصابته بالمهارة 2 تبطئ سرعة ضرباته (Attack Speed) بنسبة 50% فتفوز بأي قتال فردي.',
    proNoteEn: 'Even without blocking CC, landing Skill 2 cripples the enemy\'s Attack Speed by 50% in duels.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-thresh-hook-hide',
    game: 'wild-rift',
    titleAr: 'حيلة Thresh: إخفاء اتجاه الخطاف وإيقاف الاندفاع بالمهارة 3',
    titleEn: 'Thresh: Fake-Direction Hook & Flay Interrupts',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Thresh',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'ينظر Thresh أثناء تدوير الخطاف (المهارة 1) إلى آخر اتجاه تحرك إليه — سر باتجاه الداعم ثم اضرب المهارة 1 على الرامي فجأةً دون الالتفات إليه!',
      'تقطع المهارة 3 (Flay) للخلف أو للأمام أي حركة اندفاع (Dash) في الهواء مثل Lee Sin وLeona وTristana وJarvan IV.',
      'ألقِ المصباح (المهارة 2 — Lantern) دائمًا أمام مسار هروب زميلك لا فوقه مباشرةً حتى يضغط عليه أثناء ركضه.'
    ],
    stepsEn: [
      'Thresh faces his movement direction while winding up Skill 1 — walk toward one enemy and hook the other without turning.',
      'Flay (Skill 3) interrupts airborne dashes mid-flight (Lee Sin, Leona, Tristana, Jarvan IV).',
      'Lead teammates with Lantern (Skill 2) ahead of their path rather than directly on top of them.'
    ],
    proNoteAr: 'الإطلاق على الخصم وهو يضرب جندي المدفع يرفع نسبة إصابة الخطاف إلى أعلى درجة.',
    proNoteEn: 'Hook right as the enemy locks into their cannon minion last-hit animation.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-vayne-stealth',
    game: 'wild-rift',
    titleAr: 'حيلة Vayne: استغلال ثانية الاختفاء الكاملة في القدرة النهائية',
    titleEn: 'Vayne: Full-Second Ult + Skill 1 Stealth Repositioning',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Vayne',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'عند تفعيل القدرة النهائية (Ult) ثم استخدام المهارة 1 (Tumble)، تصبح Vayne مخفيةً لمدة ثانية كاملة — وخطأ المبتدئين هو الهجوم فورًا فينكشفون في مكانهم!',
      'استغل الـ 0.8 ثانية في الاختفاء للتحرك عكس اتجاه نظر القاتل (مثل Zed أو Master Yi) ثم اضرب من زاوية آمنة.',
      'استخدم المهارة 3 (Condemn) لتثبيت الخصم على أي جدار أو برج مدمّر (أبراج الخريطة تُحسب كجدران!).'
    ],
    stepsEn: [
      'During Ult, Skill 1 grants 1 full second of invisibility — do not auto-attack immediately and reveal yourself in place.',
      'Use the full stealth window to sidestep behind assassins (Zed, Master Yi) before firing.',
      'Turrets and destroyed turret rubble count as walls for Condemn (Skill 3) stuns.'
    ],
    proNoteAr: 'يمكنك استخدام المهارة 1 ثم المهارة 3 في زاوية مفاجئة لتثبيت الخصم على الجدار قبل أن يتوقع المسار.',
    proNoteEn: 'Tumble sideways before Condemn (Skill 3) to suddenly line up a wall stun angle.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-orianna-ball',
    game: 'wild-rift',
    titleAr: 'حيلة Orianna: إبقاء الكرة للأمام وتقليص مسافة السفر',
    titleEn: 'Orianna: Forward Ball Placement & Short Travel Time',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Orianna',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'لا تسحب الكرة (المهارة 1) إلى نفسك أبدًا بعد التبادل — اتركها عند موجة الجنود أو في طريق هروب الخصم.',
      'كلما كانت الكرة أقرب إلى الخصم، قلّ زمن سفرها عند الضغط على المهارة 1 + Ult فأصبحت شبه مستحيلة التفادي.',
      'في القتال الجماعي، ضع الكرة بالمهارة 3 على بطل هجومي يدخل وسط الخصوم (مثل Jarvan IV أو Malphite أو Lee Sin) واضغط Ult لحظة دخوله!'
    ],
    stepsEn: [
      'Leave the Ball positioned forward near the wave rather than pulling it back to yourself.',
      'Shorter Skill 1 travel distance means enemies have almost zero reaction time to dodge Ult.',
      'Attach the Ball (Skill 3) onto an engaging diver (Jarvan IV, Malphite, Lee Sin) for a guaranteed Shockwave (Ult).'
    ],
    proNoteAr: 'الكرة المخبأة داخل الأدغال أو على جدار رفيع لا يراها الخصم بوضوح، مما يصنع مفاجأة Ult سهلة.',
    proNoteEn: 'Hiding the Ball inside wall geometry or unwarded brush conceals your Shockwave threat.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-zed-shadow',
    game: 'lol-pc',
    titleAr: 'حيلة Zed: مكان ظهور R وكيف تتفادى التحكم بالحشود',
    titleEn: 'Zed: Guaranteed R Spawn Angle & Pre-Placed W Escape',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Zed',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'عندما يضغط Zed قدرته النهائية (R)، يظهر دائمًا مباشرةً *خلف* الهدف بالنسبة إلى الاتجاه الذي بدأ منه — ويجهّز اللاعبون الأذكياء مهارات التحكم بالحشود خلفهم (مثل Ahri E أو Lux Q أو Lissandra R).',
      'ضع ظل W في مكان آمن أولًا قبل أن تضغط R، حتى تعود إلى الظل فورًا بمجرد ظهورك وتتجنب التحكم بالحشود.',
      'تذكّر أن إصابة Q مزدوجة منك ومن الظل تكفي لرفع ضرر انفجار Death Mark بسهولة.'
    ],
    stepsEn: [
      'Zed always spawns directly behind his target relative to his cast position — smart mages aim CC there.',
      'Drop W in a safe spot before pressing R so you can snap back instantly to dodge Ahri E or Lissandra R.',
      'Even 1–2 autos plus a double Q guarantees enough damage for the R pop.'
    ],
    proNoteAr: 'إذا لعبت ضد Zed، وجّه مهارة التثبيت خلف ظهرك مباشرةً لحظة اختفائه في R!',
    proNoteEn: 'Playing against Zed? Aim your stun directly behind your champion the instant he vanishes.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-jinx-chompers',
    game: 'wild-rift',
    titleAr: 'حيلة Jinx: استخدام المهارة 3 للدفاع وسلاسل التثبيت',
    titleEn: 'Jinx: Defensive Flame Chompers (Skill 3) & CC Chaining',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Jinx',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'تستغرق قنابل المهارة 3 (Flame Chompers) نحو 0.7 ثانية لتتفعل — لذا لا ترمِها عشوائيًا على خصم يتحرك، بل تحت قدمي أي خصم مثبّت من الداعم!',
      'ضد القتلة (Zed وMaster Yi وKha\'Zix): ألقِ المهارة 3 تحت قدميك أثناء الهروب أو فوق علامة Ult لـ Zed.',
      'في المسار، استخدم وضع الصواريخ (المهارة 1) بمدى بعيد لضرب الخصم عندما يقترب من الجنود دون أن تطالك ضرباته.'
    ],
    stepsEn: [
      'Flame Chompers (Skill 3) have an arming delay — drop them directly under CC\'d targets to chain-root.',
      'Against Zed or Master Yi, drop Skill 3 directly at your own feet to peel yourself.',
      'Toggle Rocket Skill 1 to poke enemies out of their auto-attack range when they step up to farm.'
    ],
    proNoteAr: 'قتلة واحدة أو هدم برج يفعّل القدرة الكامنة (Get Excited!) ويمنحك سرعة حركة وهجوم هائلة — استغلها لقلب القتال الجماعي.',
    proNoteEn: 'One takedown or turret triggers Get Excited! — use the burst speed to kite and clean up the fight.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-morgana-shield',
    game: 'wild-rift',
    titleAr: 'حيلة Morgana: التوقيت الاستباقي لمهارة Black Shield (المهارة 3)',
    titleEn: 'Morgana: Pre-Casting Black Shield (Skill 3) & Skill 1 Hitbox',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Morgana',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'يمنع الدرع البنفسجي (المهارة 3 — Black Shield) كل أنواع التحكم بالحشود (مثل Blitzcrank وThresh وLeona وLissandra) ما دام الدرع لم ينكسر بالضرر السحري.',
      'ضعه على بطلك الهجومي أو الرامي *قبل* وصول المهارة بلحظة، وليس بعدها.',
      'تكشف القدرة النهائية (Ult) الأبطال المخفيين (مثل Akali وVayne وKha\'Zix) وتربطهم بالخيوط حتى داخل الدخان!'
    ],
    stepsEn: [
      'Black Shield (Skill 3) blocks all crowd control (Blitzcrank, Thresh, Leona, Lissandra) while the shield holds.',
      'Cast Skill 3 reactively as projectiles fly toward your carry, not after CC lands.',
      'Morgana Ult tethers invisible champions like Akali inside shroud or Vayne during Ult.'
    ],
    proNoteAr: 'احتفظ بالمهارة 1 عندما يقترب القتلة من راميك — التهديد بوجودها يمنعهم من الدخول أصلاً.',
    proNoteEn: 'Hold Skill 1 defensively against divers; the threat of a 3-second root zones them off your carry.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-wr-darius',
    game: 'wild-rift',
    titleAr: 'حيلة Darius: حافة المهارة 1 وتنفيذ 5 علامات نزيف',
    titleEn: 'Darius: Outer-Edge Skill 1 & 5-Stack Noxian Might',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Darius',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'اضرب المهارة 1 (Decimate) وتحرّك إلى الأمام أو بالزاوية لتصيب الخصم بالشفرة الخارجية فتكسب شفاءً وضررًا مضاعفًا وعلامة نزيف.',
      'استخدم المهارة 2 مباشرةً بعد ضربة عادية لإلغاء الحركة (Auto-Reset) والوصول سريعًا إلى 5 علامات نزيف.',
      'لا تضغط القدرة النهائية (Ult) قبل تراكم العلامات الخمس على الخصم إلا إذا كنت متأكدًا أنه سيموت فورًا لتُعاد مدة الانتظار!'
    ],
    stepsEn: [
      'Move while casting Skill 1 so the outer blade hits for bonus damage, healing, and a bleed stack.',
      'Use Skill 2 immediately after a basic attack to reset your swing timer and reach 5 stacks fast.',
      'Hold Ult until 5 passive stacks (or a guaranteed reset kill).'
    ],
    proNoteAr: 'عند تفعيل 5 علامات على خصم واحد، تطبّق كل ضربة عادية أو مهارة على أي خصم آخر 5 علامات فورًا!',
    proNoteEn: 'Once Noxian Might activates at 5 stacks, every attack applies full 5 stacks to all nearby enemies.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-wr-ahri',
    game: 'wild-rift',
    titleAr: 'حيلة Ahri: زاوية المهارة 1 ومهارة Charm المفاجئة',
    titleEn: 'Ahri: True Damage Skill 1 Angle & Charm Catch',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Ahri',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'استخدم شحنات القدرة النهائية (Ult) الثلاث للتحرك جانبًا أثناء عودة كرة المهارة 1 فتصيب الخصم بضرر العودة الحقيقي (True Damage) حتمًا.',
      'تستطيع إلقاء المهارة 3 (Charm) ثم استخدام Flash فورًا للأمام لتخرج الكرة من موقعك الجديد دون فرصة للتفادي.',
      'احتفظ بالشحنة الثالثة من Ult للهروب أو مطاردة أهداف أخرى بعد إعادة التعيين.'
    ],
    stepsEn: [
      'Reposition sideways with Ult dashes so the returning Skill 1 orb hits enemies with True Damage.',
      'Buffer Skill 3 (Charm) into Flash to surprise enemies from an unexpected angle.',
      'Save your final Ult charge to escape or chase after scoring a takedown reset.'
    ],
    proNoteAr: 'إصابة أقصى مدى للمهارة 1 تُلحق الضرر السحري والحقيقي في اللحظة نفسها تقريبًا دون أن يتمكن الخصم من الهروب.',
    proNoteEn: 'Hitting Skill 1 at max range triggers both the magic and true damage ticks almost simultaneously.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-champ-wr-leesin',
    game: 'wild-rift',
    titleAr: 'حيلة Lee Sin: الاندفاع الحر بالمهارة 2 وركلة القدرة النهائية الجماعية',
    titleEn: 'Lee Sin: Free Skill 2 Dash & Multi-Target Ult Kick',
    categoryAr: 'حيل الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Lee Sin',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'لا تحتاج المهارة 2 (Safeguard) إلى علامة رؤية أو حليف — يمكنك استخدامها للعبور فوق أي جدار بحرية أو الاقتراب قبل ضرب المهارة 1.',
      'اضرب المهارة 1 ثم ادخل بالمهارة 2 خلف الخصم أو استخدم Flash أثناء حركة القدرة النهائية (Ult) لتركل الهدف نحو فريقك.',
      'في القتال الجماعي، اركل المدافع الأمامي ليصطدم بباقي فريقه فيرفع 3 أو 4 لاعبين في الهواء معًا!'
    ],
    stepsEn: [
      'Skill 2 dashes freely over walls without needing a ward or ally.',
      'Use Ult then immediately Flash behind the target to redirect the kick toward your team.',
      'Kick the enemy frontline tank straight through their backline for a massive multi-person knockup.'
    ],
    proNoteAr: 'بين كل مهارة وأخرى نفّذ ضربةً عاديةً واحدة أو اثنتين للاستفادة من القدرة الكامنة واستعادة الطاقة بسرعة.',
    proNoteEn: 'Weave 1–2 basic attacks between skills to refund Energy and keep Attack Speed maxed.',
    creatorCredit: 'SOBEK GG Pro Lab'
  },
  {
    id: 'trick-insec',
    game: 'lol-pc',
    titleAr: 'حيلة Insec Kick السريعة (Lee Sin)',
    titleEn: 'Fast Insec Kick (Ward Hop + R-Flash)',
    categoryAr: 'ميكانيكس الأبطال',
    categoryEn: 'Champion Mechanics',
    subject: 'Lee Sin',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'اضرب Q1 على الهدف الذي تريد إعادته إلى فريقك.',
      'نفّذ Q2 ولحظة وصولك إلى الخصم، ضع علامة رؤية خلفه واضغط W عليها فورًا.',
      'أو الأسرع: اضغط R على الخصم أولًا ثم استخدم Flash خلفه في منتصف تنفيذ المهارة (R-Flash) حتى لا يتمكن من الهروب بـ Flash!'
    ],
    stepsEn: [
      'Land Q1 on the priority target.',
      'Take Q2 and Ward-Hop behind them, OR cast R first and immediately Flash behind them mid-animation (R-Flash).',
      'R-Flash gives zero reaction window because the kick angle updates to your post-Flash position.'
    ],
    proNoteAr: 'إذا استخدمت R أولًا ثم Flash، فلن يستطيع الخصم تفاديها بـ Flash لأنه يكون مثبّتًا في بداية الحركة!',
    proNoteEn: 'Inputting R before Flash eliminates enemy reaction time.',
    creatorCredit: 'Arab LoL / EXE'
  },
  {
    id: 'trick-ahri-eflash',
    game: 'lol-pc',
    titleAr: 'إلغاء حركة مهارة Charm (E + Flash Buffer)',
    titleEn: 'Ahri E + Flash Animation Cancel',
    categoryAr: 'سلاسل Flash',
    categoryEn: 'Flash Buffers',
    subject: 'Ahri',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'وجّه المؤشر نحو موقع الخصم واضغط E.',
      'في اللحظة نفسها (بعد 0.05 ثانية) اضغط Flash للأمام أو بالزاوية.',
      'ستنطلق Charm من موقعك الجديد بعد Flash فورًا وبشكل مباغت للغاية.'
    ],
    stepsEn: [
      'Aim cursor at the target and press E.',
      'Immediately press Flash toward your target.',
      'The Charm projectile fires from your new Flash location with almost zero wind-up.'
    ],
    proNoteAr: 'تعمل الفكرة نفسها مع Lux Q+Flash وAmumu R+Flash وShen E+Flash.',
    proNoteEn: 'Same buffer principle applies to Lux Q+Flash and Shen E+Flash.',
    creatorCredit: 'Stiorg'
  },
  {
    id: 'trick-wave-freeze',
    game: 'lol-pc',
    titleAr: 'كيف تنفّذ تجميد الموجة (Wave Freeze) وتحاصر خصمك في المسار',
    titleEn: 'Wave Freezing (4-Caster Rule)',
    categoryAr: 'إدارة الجنود',
    categoryEn: 'Wave Management',
    subject: 'General / Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'لتثبيت الموجة أمام برجك، اترك 3 إلى 4 جنود بعيدي المدى (Caster Minions) للخصم أحياءً خارج مدى البرج.',
      'خذ الضربة الأخيرة فقط (لا تضرب الجنود وهي ممتلئة الصحة) حتى لا تتحرك الموجة.',
      'هكذا سيضطر خصمك إلى التقدم لأخذ الذهب ويصبح فريسةً سهلةً للاعب الغابة لديك!'
    ],
    stepsEn: [
      'Keep 3 to 4 enemy caster minions alive just outside your tower range.',
      'Only take last-hits to prevent pushing the wave back.',
      'Force the enemy laner to overextend for farm and XP.'
    ],
    proNoteAr: 'تجنّب تجميد الموجة إذا غادر خصمك المسار لدعم المسار الأوسط أو التنين؛ عندها ادفع الموجة بسرعة وخذ صفائح البرج.',
    proNoteEn: 'Break the freeze and hard-shove if your opponent leaves lane to roam.',
    creatorCredit: 'مدرسة الزنيق / Arab LoL'
  },
  {
    id: 'trick-yasuo-keyblade',
    game: 'lol-pc',
    titleAr: 'سلسلة Keyblade لياسو (Airblade + Beyblade)',
    titleEn: 'Yasuo Keyblade Combo',
    categoryAr: 'ميكانيكس متقدمة',
    categoryEn: 'Advanced Tech',
    subject: 'Yasuo',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'جهّز Tornado (Q3) ونفّذ E+Q3 على الخصم أو على جندي ثم اضغط Flash فورًا فوق الخصم (Beyblade).',
      'بمجرد ارتفاع الخصم في الهواء، نفّذ هجمةً أساسيةً سريعةً.',
      'نفّذ E+Q على جندي آخر أو على الخصم نفسه واضغط R في اللحظة نفسها (Airblade) لتُحسب ضربة Q مع القدرة النهائية!'
    ],
    stepsEn: [
      'Charge Q3, cast E+Q3 and Flash onto the target (Beyblade).',
      'Sneak in 1 auto attack while they are airborne.',
      'Cast E+Q immediately into R (Airblade) to stack an extra Q on landing.'
    ],
    proNoteAr: 'تحتاج إلى مدة انتظار لا تزيد على 1.33 ثانية على Q لتتمكن من ضرب Airblade قبل هبوط الخصم إلى الأرض.',
    proNoteEn: 'Requires ~1.33s Q cooldown (Attack Speed boots + 1 AS item).',
    creatorCredit: 'Zoser (جوسر)'
  },
  {
    id: 'trick-vision-wards',
    game: 'lol-pc',
    titleAr: 'أساسيات الرؤية وعلامات رؤية التحكم (كيف لا تموت من لاعب الغابة)',
    titleEn: 'Jungle Tracking & Control Ward Placement',
    categoryAr: 'شرح اللعبة (Macro)',
    categoryEn: 'Game Fundamentals',
    subject: 'LoL Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'الدقيقة 3:15 هي وقت وصول أغلب لاعبي الغابة إلى Scuttle Crab؛ ضع علامة رؤية في النهر عند الدقيقة 2:55 لكشف تحركه.',
      'إذا كان معك 75 ذهبًا إضافيًا في القاعدة، اشترِ Control Ward وضعها في Pixel Brush أو Tri-Brush.',
      'انظر إلى الخريطة المصغّرة كل 3 إلى 4 ثوانٍ (بعد كل ضربة أخيرة) حتى لا تُباغت.'
    ],
    stepsEn: [
      'Ward the river around 2:55 to spot junglers contesting the 3:30 Scuttle Crab.',
      'Always buy a 75g Control Ward on recalls when you have spare gold.',
      'Check the minimap every 3–4 seconds between last-hits.'
    ],
    proNoteAr: 'الفرق بين مستوى Gold ومستوى Diamond ليس في المهارات الفردية فقط — بل في تتبّع مكان لاعب الغابة وتفادي الهجمات المجانية.',
    proNoteEn: 'Tracking the enemy jungler saves more games than mechanical outplays.',
  },
  {
    id: 'trick-wr-objectives',
    game: 'wild-rift',
    titleAr: 'أولوية الأهداف في Wild Rift (Dragon مقابل Herald)',
    titleEn: 'Wild Rift Objective Priority (Dragon vs Herald)',
    categoryAr: 'شرح Wild Rift',
    categoryEn: 'Wild Rift Macro',
    subject: 'Wild Rift Macro',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'يساعدك أول Herald على تدمير أول برج والحصول على صفائح البرج بذهب وفير مبكرًا.',
      'ادفع مسارك دائمًا قبل ظهور Dragon بـ 20 ثانية لتتحرك مع فريقك أولًا.',
      'لا تخض قتالًا 4 ضد 5 إذا لم تكن Smite الخاصة بلاعب الغابة جاهزةً.'
    ],
    stepsEn: [
      'Prioritize first Herald to crack outer mid/side plates and accelerate gold.',
      'Shove waves 20 seconds before Dragon/Baron spawns to secure river vision first.',
      'Never force a 50/50 objective flip without your jungler\'s Smite.'
    ],
    proNoteAr: 'خريطة Wild Rift أصغر وأسرع، لذا فإن خسارة برج المسار الأوسط تكشف غابتك بالكامل أمام الخصم.',
    proNoteEn: 'Mid outer tower is the most important early structure in Wild Rift.',
  },
  {
    id: 'trick-samira-eq',
    game: 'lol-pc',
    titleAr: 'سلسلة ساميرا السريعة',
    titleEn: 'Samira Quick EQ',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Samira',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: ['استخدم E على خصم قريب، ثم Q فور الوصول لإلحاق ضرر سريع.'],
    stepsEn: ['Cast E onto a nearby target, then Q immediately on arrival for a quick damage burst.'],
    proNoteAr: 'استخدمها لتسريع رفع رتبة أسلوب ساميرا قبل تفعيل R.',
    proNoteEn: 'Use it to build Samira’s style rank before activating R.',
  },
  {
    id: 'trick-samira-rank-s',
    game: 'lol-pc',
    titleAr: 'رفع رتبة أسلوب ساميرا بسرعة',
    titleEn: 'Samira Fast Style Stack',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Samira',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: ['ابدأ بهجمة أساسية، وفعّل W لتفادي المقذوفات، واستخدم E للعبور خلال الخصم، ثم Q وهجمة أساسية قبل R.'],
    stepsEn: ['Start with an auto, use W to block projectiles, dash through with E, then Q and an auto before R.'],
    proNoteAr: 'بدّل بين الهجمات والمهارات لرفع رتب الأسلوب؛ وتفتح رتبة S القدرة النهائية.',
    proNoteEn: 'Alternate attacks and abilities to reach S style and unlock the ultimate.',
  },
  {
    id: 'trick-aatrox-ew',
    game: 'lol-pc',
    titleAr: 'تثبيت الخصم بسلسلة Aatrox E وW',
    titleEn: 'Aatrox EW Catch',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Aatrox',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: ['استخدم E لإعادة ضبط موقعك ثم أطلق W باتجاه الخصم لتسهيل إصابة Q ومتابعة السلسلة.'],
    stepsEn: ['Use E to reposition, then cast W toward the target to set up your Q follow-up.'],
    proNoteAr: 'استخدم E لضبط زاوية W أو حافة Q؛ إذ يعتمد توقيت السحب على موقع الخصم.',
    proNoteEn: 'Use E to adjust W or Q sweet-spot angles; the pull timing depends on target position.',
  },
  {
    id: 'trick-wards-deep-jungle',
    game: 'lol-pc',
    titleAr: 'الكاشف العميق في غابة الخصم (Deep Warding)',
    titleEn: 'Deep Jungle Warding',
    categoryAr: 'علامات الرؤية',
    categoryEn: 'Wards & Vision',
    subject: 'Wards',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'بعد دفع موجة الجنود تحت برج الخصم، تحرّك إلى غابة الخصم وضع علامة رؤية عند معسكر Raptors أو Blue/Gromp.',
      'تكشف هذه العلامة مسار لاعب الغابة قبل وصوله إلى أي مسار بـ 15–20 ثانية كاملة.',
      'لا تدخل غابة الخصم دون معرفة مكان لاعب الوسط ولاعب الغابة على الخريطة.'
    ],
    stepsEn: [
      'After crashing a wave under the enemy turret, step in to ward Raptors or Blue/Gromp.',
      'Tracking camps gives your whole team 15-20 seconds of early warning.',
      'Never invade for deep vision without lane priority.'
    ],
    proNoteAr: 'علامة رؤية واحدة عند Raptors تغنيك عن علامتين في النهر لأنها تكشف الجانب الآخر من الخريطة.',
    proNoteEn: 'A single Raptor ward reveals far more jungle pathing than a river bush ward.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-wards-control-sweeper',
    game: 'lol-pc',
    titleAr: 'توقيت علامة رؤية التحكم وعدسة العرّاف قبل التنين والبارون',
    titleEn: 'Control Ward & Sweeper Timing',
    categoryAr: 'علامات الرؤية',
    categoryEn: 'Wards & Vision',
    subject: 'Wards',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'قبل ظهور التنين أو البارون بـ 45 ثانية، عد إلى القاعدة واشترِ علامة رؤية تحكم (Control Ward).',
      'امسح الرؤية داخل حفرة التنين أو البارون باستخدام عدسة أوراكل (Oracle Lens) أولًا.',
      'ضع علامة رؤية التحكم خلف جدار الحفرة أو في العشب المقابل لإجبار الخصم على الدخول دون رؤية.'
    ],
    stepsEn: [
      'Recall 45 seconds before Dragon or Baron spawns to pick up a Control Ward.',
      'Sweep the pit and river approaches with Oracle Lens first.',
      'Force enemies to face-check into darkness when contesting.'
    ],
    proNoteAr: 'لا تهدر وقتك في تدمير علامة رؤية الخصم المكشوفة بعلامة رؤية التحكم أثناء القتال إذا كان ذلك سيعطيكم موقعًا سيئًا — فرؤيتها معطّلة بالفعل.',
    proNoteEn: 'A disabled ward covered by your Control Ward grants no vision; only clear it when safe.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-wr-wards-scryers',
    game: 'wild-rift',
    titleAr: 'استخدام علامات الرؤية وزهرة الكشف في Wild Rift',
    titleEn: 'Wild Rift Wards & Scryer’s Bloom',
    categoryAr: 'علامات الرؤية',
    categoryEn: 'Wards & Vision',
    subject: 'Wards',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'في الدقيقة 0:50 ضع علامة الرؤية الأولى على عشب النهر أو عند مدخل غابة الخصم لكشف أول هجوم مفاجئ.',
      'استخدم زهرة الكشف باتجاه التنين أو البارون قبل البدء لمسح علامات رؤية الخصم مجانًا.',
      'بدّل إلى عدسة الكسح (Sweeper Lens) في منتصف المباراة عندما يلعب فريقك في الهجوم أو عند وجود أبطال اختفاء مثل Evelynn وTeemo.'
    ],
    stepsEn: [
      'Drop your first ward around 0:50 on river or enemy jungle entrance to spot early ganks.',
      'Hit Scryer’s Bloom toward Dragon/Baron pit to reveal enemy wards safely.',
      'Swap to Sweeper Lens mid-game when ahead or against stealth champions.'
    ],
    proNoteAr: 'خريطة Wild Rift صغيرة؛ وضع علامة الرؤية على حافة العشب يمنحك زاوية رؤية أوسع.',
    proNoteEn: 'Place wards on the outer edge of bushes for maximum sightline coverage.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-zed-weq-combo',
    game: 'lol-pc',
    titleAr: 'سلسلة Zed الأساسية والضرر الانفجاري السريع (W-E-Q & R)',
    titleEn: 'Zed W-E-Q & R Burst Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Zed',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'في المسار: أرسل الظل W ثم E فورًا للتبطيء، واضرب Q المزدوجة لتفعيل Electrocute.',
      'للقتل السريع: R على الهدف ← W للخلف أو للجانب ← E + Q + هجمة أساسية (Passive) ثم R للعودة بأمان.'
    ],
    stepsEn: [
      'In lane: W forward, instant E to slow, then double Q to proc Electrocute.',
      'All-in: R target -> W to angle -> E + Q + Passive auto -> R2 back to safety.'
    ],
    proNoteAr: 'وضع ظل W قبل رمي Q بعد القدرة النهائية يضاعف ضرر الشوريكن الثلاثي.',
    proNoteEn: 'Placing W before throwing Q during R gives you a triple shuriken angle.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-ahri-eflash-combo',
    game: 'lol-pc',
    titleAr: 'سلسلة Ahri المفاجئة (E + Flash)',
    titleEn: 'Ahri E-Flash Charm',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Ahri',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'اضغط E (Charm) ثم Flash فورًا نحو الخصم لإخفاء حركة الإلقاء.',
      'اتبعها فورًا بـ Q + W + R لتأكيد القتل.'
    ],
    stepsEn: [
      'Cast E (Charm) and immediately Flash toward the enemy to hide the animation.',
      'Follow with Q + W + R to secure the pick.'
    ],
    proNoteAr: 'E ثم Flash أسرع من Flash ثم E ولا يعطي الخصم وقتًا للتفاعل.',
    proNoteEn: 'E before Flash buffers the cast and removes reaction time.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-leesin-insec',
    game: 'lol-pc',
    titleAr: 'ركلة Lee Sin العكسية (Insec: Q-Q-Ward-W-R)',
    titleEn: 'Lee Sin Insec Kick',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Lee Sin',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'أصب الخصم بـ Q1 ثم فعّل Q2 للاندفاع نحوه.',
      'ضع علامة رؤية خلف الخصم واضغط W للانتقال خلفه، ثم R لدفعه نحو فريقك.'
    ],
    stepsEn: [
      'Land Q1 and take Q2 to gap-close.',
      'Place a ward behind the target, W to it, then R to kick them into your team.'
    ],
    proNoteAr: 'يمكنك أيضًا تنفيذ R ثم Flash فورًا لتوجيه زاوية الركلة بشكل أسرع.',
    proNoteEn: 'R-Flash redirects the kick angle instantly with no ward needed.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-lux-qer',
    game: 'wild-rift',
    titleAr: 'سلسلة Lux السريعة (1-3-Ult-3)',
    titleEn: 'Lux Full Burst Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Lux',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'أصب الخصم بالمهارة 1 للتثبيت ← ألقِ المهارة 3 تحته مباشرةً.',
      'فعّل Ult أثناء التثبيت ثم فجّر المهارة 3 واضرب هجمةً أساسيةً لتفعيل القدرة الكامنة.'
    ],
    stepsEn: [
      'Land Skill 1 root -> place Skill 3 underneath -> cast Ult immediately -> detonate Skill 3 + auto.'
    ],
    proNoteAr: 'انتظر تأكيد إصابة المهارة 1 قبل استخدام Ult حتى لا تضيع.',
    proNoteEn: 'Confirm Skill 1 lands before committing Ult.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-thresh-qflash',
    game: 'lol-pc',
    titleAr: 'سلسلة Thresh الكاملة (Q-Q-E-R + Lantern)',
    titleEn: 'Thresh Engage & Lantern',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Thresh',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'ألقِ W (Lantern) للخلف نحو لاعب الغابة أو الرامي قبل الدخول.',
      'أصب Q ثم اندفع بـ Q2، واسحب الخصم للخلف بـ E (Flay) وافتح R.'
    ],
    stepsEn: [
      'Throw W behind to your jungler/ADC, land Q -> Q2 -> E Flay backward -> R.'
    ],
    proNoteAr: 'استخدام E للخلف يقطع Dash معظم الأبطال مثل Tristana وLeona.',
    proNoteEn: 'Backward Flay interrupts most enemy dashes.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-sylas-combo',
    game: 'wild-rift',
    titleAr: 'سلسلة Sylas الكاملة (3-3-1-2 + القدرة الكامنة)',
    titleEn: 'Sylas All-In Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Sylas',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'اضغط المهارة 3 الأولى للاقتراب ثم الثانية للإمساك بالخصم ← ألقِ المهارة 1 فورًا أثناء السحب.',
      'اضرب هجمةً أساسيةً بين كل مهارة لتفعيل القدرة الكامنة، واستخدم المهارة 2 للشفاء عند انخفاض صحتك.'
    ],
    stepsEn: ['Skill 3 (1st) -> Skill 3 (2nd) -> Skill 1 mid-pull -> weave passive autos -> Skill 2 heal when low.'],
    proNoteAr: 'لا تستخدم المهارة 2 في بداية القتال وأنت بكامل صحتك؛ انتظر حتى تنخفض صحتك لزيادة الشفاء.',
    proNoteEn: 'Hold Skill 2 until below 40% HP to maximize missing-health healing.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-akali-r1e1',
    game: 'lol-pc',
    titleAr: 'سلسلة Akali السريعة (R1-E1-E2-Q-R2)',
    titleEn: 'Akali R1-E1 Guarantee Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Akali',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'ادخل بـ R1 على الهدف ثم اضغط E1 فورًا في اللحظة نفسها لضمان الإصابة.',
      'عد بـ E2 ← Q + هجمة Passive ← اختم بـ R2 للقتل.'
    ],
    stepsEn: ['R1 into instant E1 -> E2 -> Q + passive auto -> R2 execute.'],
    proNoteAr: 'تفعيل W بعد E2 يمنحك طاقةً إضافيةً ووقتًا لتنفيذ الضربة الحاسمة بأمان.',
    proNoteEn: 'Drop W shroud after E2 to restore energy and reset targeting.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-katarina-ewqr',
    game: 'lol-pc',
    titleAr: 'سلسلة Katarina السريعة (E-W-Q-R)',
    titleEn: 'Katarina All-In Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Katarina',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'اقفز على الخصم بـ E ← ألقِ W فورًا تحتك ثم Q على الهدف.',
      'فعّل R أثناء التقاط خنجر W، ثم استخدم E على خنجر Q للمتابعة.'
    ],
    stepsEn: ['E onto target -> instant W -> Q -> R -> E onto Q dagger to chase.'],
    proNoteAr: 'كل قتل أو مساعدة يعيد شحن مهاراتك بـ 15 ثانية؛ تحرّك فورًا نحو الهدف التالي.',
    proNoteEn: 'Voracity resets cooldowns by 15s on takedowns—chain E resets immediately.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-syndra-qe',
    game: 'lol-pc',
    titleAr: 'سلسلة Syndra للدفع والتثبيت (Q-E-W-Q-R)',
    titleEn: 'Syndra Q-E Stun Burst',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Syndra',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'ضع كرة Q ثم ادفعها فورًا بـ E لتثبيت الخصم من مسافة بعيدة.',
      'أمسك الكرة أو جنديًا بـ W ← Q ثانية ← R لإنهاء الهدف.'
    ],
    stepsEn: ['Q -> instant E stun -> W -> Q -> R execute.'],
    proNoteAr: 'كلما زاد عدد الكرات على الأرض قبل R، تضاعف ضرر القدرة النهائية.',
    proNoteEn: 'Spawn extra spheres before pressing R to maximize Unleashed Power orbs.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-orianna-qr',
    game: 'lol-pc',
    titleAr: 'سلسلة Orianna للقتال الجماعي (Q-R-W-E)',
    titleEn: 'Orianna Shockwave Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Orianna',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'حرّك الكرة بـ Q وسط الأعداء (أو ضعها بـ E على حليف يدخل القتال).',
      'فعّل R لسحب الجميع ← W للتبطيء والضرر ← Q للمتابعة.'
    ],
    stepsEn: ['Q (or E on engage ally) -> R Shockwave -> W -> Q.'],
    proNoteAr: 'إخفاء الكرة داخل جدار أو على بطل مثل Malphite/Jarvan يصعّب تفادي R.',
    proNoteEn: 'Ball-delivery on an engage teammate makes Shockwave nearly undodgeable.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-viktor-ewqr',
    game: 'lol-pc',
    titleAr: 'سلسلة Viktor للسيطرة والضرر (W-E-Q-R)',
    titleEn: 'Viktor Zone & Burst',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Viktor',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'ضع W تحت الخصم لإجباره على الخروج أو التثبيت.',
      'أطلق E + Q + هجمة Q المعززة + R لقطع القنوات والقتل.'
    ],
    stepsEn: ['W trap -> E laser -> Q + empowered auto -> R Chaos Storm.'],
    proNoteAr: 'تقطع R مهارات القنوات مثل القدرات النهائية لكل من Katarina وMalzahar وMiss Fortune.',
    proNoteEn: 'Chaos Storm initial cast interrupts channeled abilities.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-yone-eq3r',
    game: 'lol-pc',
    titleAr: 'سلسلة Yone الكاملة (E-Q3-R-W-Q)',
    titleEn: 'Yone E-Q3-R Engage',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Yone',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'جهّز Q3 ← فعّل E ← اندفع بـ Q3 لرفع الخصم.',
      'اضغط R فورًا أثناء طيرانه ← W + Q + هجمات ثم E2 للعودة.'
    ],
    stepsEn: ['Stack Q3 -> E -> Q3 knockup -> instant R -> W + Q + autos -> E2 snapback.'],
    proNoteAr: 'E2 لا تعيدك فقط بل تنفّذ ضرراً حقيقياً بنسبة من كل الضرر الذي سببته أثناء E.',
    proNoteEn: 'E2 deals bonus true damage based on all damage dealt during Soul Unbound.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-talon-wqr',
    game: 'lol-pc',
    titleAr: 'سلسلة Talon السريعة (W-Q-R + القدرة الكامنة)',
    titleEn: 'Talon Flower Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Talon',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'ألقِ W ← اقفز بـ Q ← فعّل R أثناء الطيران ثم اضرب هجمةً أساسيةً لتفعيل النزيف (Passive).'
    ],
    stepsEn: ['W -> Q mid-air -> R -> auto attack to proc Passive bleed.'],
    proNoteAr: 'استخدم E للقفز فوق الجدران والهروب فور القتل.',
    proNoteEn: 'Plan an un-used wall nearby for an instant E escape.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-fizz-rqwe',
    game: 'lol-pc',
    titleAr: 'سلسلة Fizz القاتلة (R-Q-W-E)',
    titleEn: 'Fizz Shark All-In',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Fizz',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'أطلق R من مسافة متوسطة/بعيدة ← ادخل بـ Q + هجمة W فور عضة القرش.',
      'استخدم E للضرر الإضافي أو لتفادي مهارة الخصم الحاسمة.'
    ],
    stepsEn: ['R -> Q + W auto as shark erupts -> E for burst or dodge.'],
    proNoteAr: 'يمكنك إخفاء حركة R بالضغط على Q ثم R مباشرة.',
    proNoteEn: 'Cast Q then R immediately to hide the shark cast animation.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-diana-qewr',
    game: 'wild-rift',
    titleAr: 'سلسلة Diana للقتال الجماعي (1-3-2-Ult)',
    titleEn: 'Diana Moonlight Engage',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Diana',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'أصب الأعداء بالمهارة 1 لوضع علامة Moonlight ← ادخل بالمهارة 3 (يُعاد شحنها فورًا).',
      'فعّل المهارة 2 للدرع ثم Ult لسحب الجميع وتفجير الضرر.'
    ],
    stepsEn: ['Skill 1 -> Skill 3 reset -> Skill 2 shield -> Ult Moonfall pull.'],
    proNoteAr: 'لا تدخل بالمهارة 3 دون إصابة المهارة 1 أولًا إلا إذا كان معك Flash.',
    proNoteEn: 'Always land Skill 1 before Skill 3 so Lunar Rush stays off cooldown.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-viego-wqa',
    game: 'lol-pc',
    titleAr: 'سلسلة Viego السريعة (W-Auto-Q-Auto-R)',
    titleEn: 'Viego W-Q-R Reset Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Viego',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'اشحن W ثم اضرب هجمة مزدوجة ← Q + هجمة مزدوجة لتفجير الضرر.',
      'اختم بـ R للقتل واستحوذ على روح الخصم لإعادة ضبط مهاراتك.'
    ],
    stepsEn: ['Charge W -> double auto -> Q -> double auto -> R execute into Possession.'],
    proNoteAr: 'ألقِ E على الجدار قبل الدخول لزيادة سرعة الهجوم والحركة.',
    proNoteEn: 'Cast E on a nearby wall before engaging for stealth and attack speed.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-kayn-qw',
    game: 'lol-pc',
    titleAr: 'سلسلة Kayn السريعة (W-Q-R)',
    titleEn: 'Kayn Shadow/Rhaast Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Kayn',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'ادخل عبر الجدار بـ E ← أصب W (في وضع Shadow Assassin تتحرك أثناء W).',
      'اضرب Q + Smite ثم R للنجاة أو انتظار عودة مهاراتك.'
    ],
    stepsEn: ['E through wall -> W -> Q + Smite -> R to dodge key abilities and reset cooldowns.'],
    proNoteAr: 'استخدم R لتفادي القدرات النهائية الحاسمة للخصم ثم اخرج بـ Q.',
    proNoteEn: 'Use Umbral Trespass to dodge lethal bursts and exit with Q.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-graves-eqr',
    game: 'lol-pc',
    titleAr: 'سلسلة Graves السريعة (Auto-E-Auto-Q-R)',
    titleEn: 'Graves Animation Cancel',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Graves',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'اضرب هجمةً أساسيةً ثم E فورًا لإعادة شحن طلقة وإلغاء حركة الهجوم.',
      'اضرب Q على جدار لتفجيرها فورًا ثم R للقتل.'
    ],
    stepsEn: ['Auto -> instant E reload cancel -> Auto -> Q against wall -> R.'],
    proNoteAr: 'ضرب Q على الجدار يرتد ويفجرها في أقل من نصف ثانية.',
    proNoteEn: 'Q detonates instantly when it hits terrain.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-darius-ewq',
    game: 'lol-pc',
    titleAr: 'سلسلة Darius الكاملة (E-Auto-W-Q-R)',
    titleEn: 'Darius Bleed Stack Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Darius',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'اسحب الخصم بـ E ← اضرب هجمةً + W فورًا لإلغاء الحركة.',
      'تحرك للخلف مع Q لضرب الخصم بحافة الفأس، ثم R عند اكتمال 5 Stacks.'
    ],
    stepsEn: ['E pull -> Auto -> W auto-reset -> Q outer edge -> R at 5 Hemorrhage stacks.'],
    proNoteAr: 'إلغاء حركة W بـ Q يجعل الخصم غير قادر على تفادي حافة الفأس.',
    proNoteEn: 'Buffer Q right after W slow so the outer blade hits cleanly.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-sett-ewr',
    game: 'wild-rift',
    titleAr: 'سلسلة Sett القتالية (3-Auto-1-2-Ult)',
    titleEn: 'Sett Haymaker Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Sett',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'اسحب الخصم (مع جندي أو بطل خلفك لتثبيته) بالمهارة 3 ← اضرب هجمتين + المهارة 1.',
      'عند امتلاء شريط Grit اضغط المهارة 2 في المنتصف للضرر الحقيقي، أو Ult لحمل المدافع وسط فريق الخصم.'
    ],
    stepsEn: ['Skill 3 stun -> double auto -> Skill 1 reset -> Skill 2 true damage center -> Ult slam.'],
    proNoteAr: 'يمكنك استخدام Flash أثناء شحن المهارة 2 لتغيير مكان الضربة فجأةً.',
    proNoteEn: 'Use Skill 2 + Flash to reposition Haymaker’s true-damage center line.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-riven-fastq',
    game: 'lol-pc',
    titleAr: 'سلسلة Riven السريعة (Fast Q + E-R)',
    titleEn: 'Riven Fast Q & E-R Cancel',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Riven',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'اضغط E ثم R1 فورًا لإخفاء حركة القدرة النهائية ← W + هجمة.',
      'نفّذ Q ← انقر حركةً على الأرض لإلغاء الحركة ← هجمة، وكررها 3 مرات ثم R2.'
    ],
    stepsEn: ['E-R1 cancel -> W + Auto -> Q-Move-Auto x3 -> R2 Wind Slash.'],
    proNoteAr: 'إلغاء حركة Q بالنقر على الأرض يرفع ضررك بنسبة كبيرة في المسار.',
    proNoteEn: 'Issuing a move command during Q cuts the animation cleanly.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-fiora-qew',
    game: 'lol-pc',
    titleAr: 'سلسلة Fiora لكسر العلامات (Q-Auto-E-W)',
    titleEn: 'Fiora Vital & Riposte Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Fiora',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'اضرب العلامة بـ Q ← هجمة + E1 لإبطاء الخصم ثم E2 للضربة الحرجة.',
      'استخدم W لصد التحكم بالحشود أو الضرر الكبير وتحويله إلى تثبيت.'
    ],
    stepsEn: ['Q vital -> Auto -> E1 slow -> E2 crit -> W Riposte key CC.'],
    proNoteAr: 'عند تفعيل R، اضرب العلامة الأقرب للجدار أولاً قبل أن يلتصق الخصم بالجدار.',
    proNoteEn: 'Hit the wall-side vital first during Grand Challenge.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-camille-eqr',
    game: 'lol-pc',
    titleAr: 'سلسلة Camille الكاملة (E1-E2-Auto-Q1-W-Q2)',
    titleEn: 'Camille Hookshot True Damage',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Camille',
    difficulty: 'متوسط',
    difficultyEn: 'Intermediate',
    stepsAr: [
      'تعلّق بالجدار بـ E1 ثم اندفع بـ E2 لتثبيت الخصم.',
      'اضرب هجمة + Q1 ← استخدم W أثناء انتظار شحن Q2 ← اضرب Q2 للضرر الحقيقي، أو R لعزل الهدف.'
    ],
    stepsEn: ['E1-E2 stun -> Auto-Q1 -> W kite -> Q2 true damage (R to isolate).'],
    proNoteAr: 'يمكنك إلقاء W أثناء الطيران بـ E2 لتبطيء الخصم وضمان الإصابة.',
    proNoteEn: 'Cast W mid-E2 flight to guarantee the outer sweep.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-gwen-eqr',
    game: 'wild-rift',
    titleAr: 'سلسلة Gwen السريعة (3-Auto-1-Ult)',
    titleEn: 'Gwen Snip & Needle Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Gwen',
    difficulty: 'أساسي',
    difficultyEn: 'Basic',
    stepsAr: [
      'اجمع 4 هجمات (القدرة الكامنة) ← ادخل بالمهارة 3 + المهارة 1 في المنتصف للضرر الحقيقي.',
      'فعّل المهارة 2 لحماية نفسك من الهجمات البعيدة، وأطلق ضربات Ult الثلاث بين الهجمات.'
    ],
    stepsEn: ['Stack 4 autos -> Skill 3 + Skill 1 center true damage -> Skill 2 Mist -> weave Ult casts 1-2-3.'],
    proNoteAr: 'لا تضغط المهارة 1 بدون 4 شحنات؛ الفرق في الضرر الحقيقي ضخم.',
    proNoteEn: 'Always stack 4 autos before casting Skill 1 for maximum Snip Snip damage.',
    creatorCredit: 'SOBEK GG'
  },
  {
    id: 'trick-irelia-eqr',
    game: 'lol-pc',
    titleAr: 'سلسلة Irelia السريعة (E1-Q-E2-R-Q)',
    titleEn: 'Irelia Mark Reset Combo',
    categoryAr: 'سلاسل مهارات الأبطال',
    categoryEn: 'Champion Combos',
    subject: 'Irelia',
    difficulty: 'احترافي',
    difficultyEn: 'Pro',
    stepsAr: [
      'ضع E1 خلف الخصم ← اندفع على جندي ضعيف بـ Q ← ضع E2 لتثبيت الخصم.',
      'Q على الخصم ← R لوضع علامة جديدة ← هجمات + Q ثانية.'
    ],
    stepsEn: ['Hide E1 -> Q low minion -> E2 stun -> Q target -> R -> autos -> Q.'],
    proNoteAr: 'اجمع 4 تراكمات من القدرة الكامنة قبل بدء القتال لتفوز في أي مواجهة.',
    proNoteEn: 'Keep 4 Ionian Fervor stacks before committing an all-in.',
    creatorCredit: 'SOBEK GG'
  },
  ...LOL_PC_CONTROL_TRICKS
];

