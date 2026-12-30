import type { MultiBuildPreset } from './patchHistoryData';
import { WR_CHAMPION_DATA } from './championLiveData';
import { WILD_RIFT_ALL_ITEMS } from './wildRiftAllItems';

export interface WildRiftItemMeta {
 id: string; // DDragon icon ID where shared, or fallback icon
 name: string;
 nameAr: string;
 gold: number;
 statsAr: string[];
 statsEn: string[];
 passiveAr: string;
 passiveEn: string;
}

export const WILD_RIFT_ITEMS_DB: Record<string, WildRiftItemMeta> = {
 '3142': {
 id: '3142',
 name: "Youmuu's Ghostblade",
 nameAr: 'نصل شبح يومو',
 gold: 2900,
 statsAr: ['+55 قوة هجوم', '+15 اختراق دروع', '+15 تقليل مدة الانتظار'],
 statsEn: ['+55 Attack Damage', '+15 Armor Penetration', '+15 Ability Haste'],
 passiveAr: 'الزخم: يجمع سرعة حركة أثناء المشي، وعند أقصى تكدس يمنحك +25% سرعة هجوم لأول ضربة.',
 passiveEn: 'Momentum: Builds Move Speed while moving; max stacks grant +25% Attack Speed on hit.',
 },
 '6692': {
 id: '6692',
 name: 'Eclipse',
 nameAr: 'الكسوف',
 gold: 2900,
 statsAr: ['+55 قوة هجوم', '+20 تقليل مدة الانتظار'],
 statsEn: ['+55 Attack Damage', '+20 Ability Haste'],
 passiveAr: 'القمر الصاعد أبدًا: ضربتان متتاليتان خلال 1.8 ثانية تمنحانك حاجزًا مؤقتًا وتلحقان ضررًا بنسبة من صحة الخصم.',
 passiveEn: 'Ever Rising Moon: 2 hits within 1.8s grant a Shield and deal % max HP bonus damage.',
 },
 '3071': {
 id: '3071',
 name: 'Black Cleaver',
 nameAr: 'الساطور الأسود',
 gold: 3000,
 statsAr: ['+400 صحة', '+40 قوة هجوم', '+20 تقليل مدة الانتظار'],
 statsEn: ['+400 Max Health', '+40 Attack Damage', '+20 Ability Haste'],
 passiveAr: 'التمزيق: كل ضربة جسدية تقلل دروع الخصم حتى 24% وتمنحك سرعة حركة.',
 passiveEn: 'Sunder: Physical damage shreds up to 24% Armor and grants Move Speed.',
 },
 '6333': {
 id: '6333',
 name: "Death's Dance",
 nameAr: 'رقصة الموت',
 gold: 3000,
 statsAr: ['+35 قوة هجوم', '+40 دروع', '+15 تقليل مدة الانتظار'],
 statsEn: ['+35 Attack Damage', '+40 Armor', '+15 Ability Haste'],
 passiveAr: 'الكي: يحوّل 30% من الضرر الجسدي إلى ضرر تدريجي، وعند الإقصاء يُلغى هذا الضرر وتُعالج بنسبة 10% من صحتك القصوى.',
 passiveEn: 'Cauterize: Stores 30% physical damage as bleed; takedowns cleanse it and heal 10% max HP.',
 },
 '3026': {
 id: '3026',
 name: 'Guardian Angel',
 nameAr: 'الملاك الحارس',
 gold: 3400,
 statsAr: ['+40 قوة هجوم', '+40 دروع'],
 statsEn: ['+40 Attack Damage', '+40 Armor'],
 passiveAr: 'البعث: عند الموت، تعود إلى الحياة بنسبة 50% من الصحة الأساسية و30% من المانا بعد 4 ثوانٍ.',
 passiveEn: 'Resurrect: Revives with 50% base HP and 30% Mana on lethal damage.',
 },
 '3078': {
 id: '3078',
 name: 'Trinity Force',
 nameAr: 'قوة الثالوث',
 gold: 3333,
 statsAr: ['+250 صحة', '+30 قوة هجوم', '+30% سرعة هجوم', '+25 تقليل مدة الانتظار'],
 statsEn: ['+250 Health', '+30 AD', '+30% Attack Speed', '+25 Ability Haste'],
 passiveAr: 'نصل السحر: بعد أي مهارة، تلحق ضربتك الأساسية التالية 200% ضررًا إضافيًا.',
 passiveEn: 'Spellblade: Next attack after an ability deals 200% base AD bonus physical damage.',
 },
 '3053': {
 id: '3053',
 name: "Sterak's Gage",
 nameAr: 'معيار ستيراك',
 gold: 3200,
 statsAr: ['+400 صحة', '+20% مقاومة التثبيت'],
 statsEn: ['+400 Health', '+20% Tenacity'],
 passiveAr: 'يد ثقيلة: تحصل على قوة هجوم إضافية تساوي 50% من قوتك الأساسية. خط النجاة: إذا انخفضت صحتك تحت 35% تحصل على حاجز مؤقت يساوي 75% من صحتك الإضافية يتلاشى خلال 5 ثوانٍ، ومدة الانتظار 70 ثانية.',
 passiveEn: 'Heavy Handed & Lifeline: Grants 50% base AD as bonus AD; below 35% HP grants a decaying shield equal to 75% bonus HP for 5s (70s cooldown).',
 },
 '3153': {
 id: '3153',
 name: 'Blade of the Ruined King',
 nameAr: 'نصل الملك المهزوم',
 gold: 3200,
 statsAr: ['+20 قوة هجوم', '+35% سرعة هجوم', '+10% سرقة حياة جسدية'],
 statsEn: ['+20 AD', '+35% Attack Speed', '+10% Physical Vamp'],
 passiveAr: 'ضربات الخراب: تلحق ضرباتك ضررًا بنسبة من صحة الخصم الحالية وتسرق سرعة حركته.',
 passiveEn: 'Ruined Strikes: Attacks deal % current HP bonus damage and steal Move Speed.',
 },
 '3031': {
 id: '3031',
 name: 'Infinity Edge',
 nameAr: 'نصل اللانهاية',
 gold: 3400,
 statsAr: ['+75 قوة هجوم', '+25% فرصة الضربة الحرجة'],
 statsEn: ['+75 Attack Damage', '+25% Critical Strike Chance'],
 passiveAr: 'اللانهاية: تضرب الضربات الحرجة بنسبة 230% من ضررك بدلًا من النسبة الأساسية 200%.',
 passiveEn: 'Infinity: Critical strikes deal 230% damage instead of the 200% base critical damage.',
 },
 '3095': {
 id: '3095',
 name: 'Stormrazor',
 nameAr: 'موسى العاصفة',
 gold: 2900,
 statsAr: ['+40 قوة هجوم', '+20% سرعة هجوم', '+25% ضربة حرجة'],
 statsEn: ['+40 AD', '+20% Attack Speed', '+25% Crit Rate'],
 passiveAr: 'الشلل: الضربة المشحونة تلحق ضررًا سحريًا وتبطئ الخصم وتزيد سرعتك.',
 passiveEn: 'Paralyze: Energized attacks deal bonus magic damage and slow enemies.',
 },
 '3085': {
 id: '3085',
 name: "Runaan's Hurricane",
 nameAr: 'إعصار رونان',
 gold: 2900,
 statsAr: ['+45% سرعة هجوم', '+25% ضربة حرجة'],
 statsEn: ['+45% Attack Speed', '+25% Crit Rate'],
 passiveAr: 'غضب الريح: تصيب هدفين إضافيين حول هدفك في الوقت نفسه.',
 passiveEn: 'Wind\'s Fury: Fires extra bolts at 2 nearby enemies.',
 },
 '3072': {
 id: '3072',
 name: 'Bloodthirster',
 nameAr: 'متعطش الدماء',
 gold: 3000,
 statsAr: ['+50 قوة هجوم', '+25% ضربة حرجة', '+10% سرقة حياة جسدية'],
 statsEn: ['+50 AD', '+25% Crit Rate', '+10% Physical Vamp'],
 passiveAr: 'قسم الدم: يمنحك سرعة هجوم وقوة هجوم إضافيتين طالما كانت صحتك أعلى من 50%.',
 passiveEn: 'Bloodsworn: Grants bonus AD and Attack Speed while above 50% HP.',
 },
 '6655': {
 id: '6655',
 name: "Luden's Echo",
 nameAr: 'صدى لودين',
 gold: 3000,
 statsAr: ['+85 قوة قدرة', '+300 مانا', '+20 تقليل مدة الانتظار'],
 statsEn: ['+85 Ability Power', '+300 Mana', '+20 Ability Haste'],
 passiveAr: 'صدى الفوضى: عند الوصول إلى 100 شحنة، تفجّر أول مهارة ضررًا سحريًا جماعيًا.',
 passiveEn: 'Discordic Echo: At 100 charges, next ability explodes for AoE magic damage.',
 },
 '4645': {
 id: '4645',
 name: 'Infinity Orb',
 nameAr: 'كرة اللانهاية',
 gold: 2900,
 statsAr: ['+85 قوة قدرة', '+15 اختراق سحر', '+5% سرعة حركة'],
 statsEn: ['+85 AP', '+15 Magic Pen', '+5% Move Speed'],
 passiveAr: 'النهاية المحتومة: تلحق قدراتك ضربةً حاسمةً ضد الأعداء الذين تقل صحتهم عن 35%!',
 passiveEn: 'Inevitable Demise: Abilities critically strike enemies below 35% HP.',
 },
 '3089': {
 id: '3089',
 name: "Rabadon's Deathcap",
 nameAr: 'قبعة رابادون للموت',
 gold: 3400,
 statsAr: ['+100 قوة قدرة', '+7% اختراق سحر'],
 statsEn: ['+100 Ability Power', '+7% Magic Pen'],
 passiveAr: 'القتل المفرط: تزيد إجمالي قوة القدرة لديك بنسبة 20% إلى 45% حسب المستوى.',
 passiveEn: 'Overkill: Increases total Ability Power by 20%–45%.',
 },
 '4644': {
 id: '4644',
 name: 'Crown of the Shattered Queen',
 nameAr: 'تاج الملكة المحطّمة',
 gold: 3000,
 statsAr: ['+60 قوة قدرة', '+200 مانا', '+20 تقليل مدة الانتظار'],
 statsEn: ['+60 AP', '+200 Mana', '+20 Ability Haste'],
 passiveAr: 'الحماية: تمنحك درع مهارات يصد أول قدرة من الخصم.',
 passiveEn: 'Safeguard: Grants a Spell Shield blocking the next enemy ability.',
 },
 '3165': {
 id: '3165',
 name: 'Morellonomicon',
 nameAr: 'موريلونوميكون',
 gold: 2600,
 statsAr: ['+70 قوة قدرة', '+200 صحة', '+20 تقليل مدة الانتظار'],
 statsEn: ['+70 AP', '+200 Health', '+20 Ability Haste'],
 passiveAr: 'البلاء: تقلل علاج الخصم بنسبة 40% إلى 60% (جروح بالغة).',
 passiveEn: 'Affliction: Applies Grievous Wounds reducing enemy healing.',
 },
 '3068': {
 id: '3068',
 name: 'Sunfire Aegis',
 nameAr: 'درع نار الشمس',
 gold: 2900,
 statsAr: ['+500 صحة', '+15 تقليل مدة الانتظار'],
 statsEn: ['+500 Health', '+15 Ability Haste'],
 passiveAr: 'الإحراق: يحرق الأعداء المحيطين بك باستمرار بضرر سحري.',
 passiveEn: 'Immolate: Constantly burns nearby enemies for magic damage.',
 },
 '3084': {
 id: '3084',
 name: 'Heartsteel',
 nameAr: 'قلب الفولاذ',
 gold: 2800,
 statsAr: ['+700 صحة', '+20 تقليل مدة الانتظار'],
 statsEn: ['+700 Health', '+20 Ability Haste'],
 passiveAr: 'الالتهام الجبار: ضربة مشحونة تزيد صحتك القصوى بشكل دائم طوال المباراة.',
 passiveEn: 'Colossal Consumption: Charged attacks permanently grant bonus Max Health.',
 },
 '3075': {
 id: '3075',
 name: 'Thornmail',
 nameAr: 'درع الأشواك',
 gold: 2700,
 statsAr: ['+200 صحة', '+75 دروع'],
 statsEn: ['+200 Health', '+75 Armor'],
 passiveAr: 'الأشواك: يعكس ضررًا على من يضربك ويطبّق تقليل العلاج.',
 passiveEn: 'Thorns: Reflects damage and applies Grievous Wounds.',
 },
 '3065': {
 id: '3065',
 name: 'Spirit Visage',
 nameAr: 'وجه الروح',
 gold: 2800,
 statsAr: ['+350 صحة', '+50 مقاومة سحر', '+20 تقليل مدة الانتظار'],
 statsEn: ['+350 Health', '+50 Magic Resist', '+20 Ability Haste'],
 passiveAr: 'البركة: يزيد كل العلاج والحواجز التي تتلقاها بنسبة 30%.',
 passiveEn: 'Blessed: Increases all healing and shielding received by 30%.',
 },
 '3742': {
 id: '3742',
 name: "Dead Man's Plate",
 nameAr: 'لوح الرجل الميت',
 gold: 2800,
 statsAr: ['+250 صحة', '+50 دروع', '+5% سرعة حركة'],
 statsEn: ['+250 Health', '+50 Armor', '+5% Move Speed'],
 passiveAr: 'الزخم: يجمع سرعة حركة وتبطئ أول ضربة الخصم.',
 passiveEn: 'Momentum: Builds Move Speed and slows on your next attack.',
 },
 '1036': {
 id: '1036',
 name: 'Long Sword',
 nameAr: 'السيف الطويل',
 gold: 500,
 statsAr: ['+12 قوة هجوم'],
 statsEn: ['+12 Attack Damage'],
 passiveAr: 'أداة بداية أساسية تُبنى منها معظم أدوات قوة الهجوم.',
 passiveEn: 'Basic AD starter component.',
 },
 '1052': {
 id: '1052',
 name: 'Amplifying Tome',
 nameAr: 'مجلد التضخيم',
 gold: 500,
 statsAr: ['+25 قوة قدرة'],
 statsEn: ['+25 Ability Power'],
 passiveAr: 'أداة بداية أساسية تُبنى منها معظم أدوات قوة القدرة.',
 passiveEn: 'Basic AP starter component.',
 },
 '1028': {
 id: '1028',
 name: 'Ruby Crystal',
 nameAr: 'بلّورة الياقوت',
 gold: 500,
 statsAr: ['+150 صحة'],
 statsEn: ['+150 Health'],
 passiveAr: 'أداة بداية أساسية تُبنى منها أدوات المدافعين والمقاتلين.',
 passiveEn: 'Basic Health starter component.',
 },
 '1042': {
 id: '1042',
 name: 'Dagger',
 nameAr: 'الخنجر',
 gold: 500,
 statsAr: ['+15% سرعة هجوم'],
 statsEn: ['+15% Attack Speed'],
 passiveAr: 'أداة بداية أساسية لأبطال الضربات المتلاحقة وحاملي الضرر الأساسي.',
 passiveEn: 'Basic Attack Speed starter component.',
 },
 '3006': {
 id: '3006',
 name: 'Gluttonous Greaves',
 nameAr: 'أحذية الشره',
 gold: 1400,
 statsAr: ['+45 سرعة حركة', '+30 قوة هجوم', '+7% سرقة حياة شاملة'],
 statsEn: ['+45 Move Speed', '+30 AD', '+7% Omnivamp'],
 passiveAr: 'الحذاء الأساسي لحاملي الضرر في وايلد ريفت (يتطور إلى Stasis أو Protobelt أو QSS).',
 passiveEn: 'Core Wild Rift carry boots; upgrades into Stasis, Protobelt, or Quicksilver.',
 },
 '3047': {
 id: '3047',
 name: 'Plated Steelcaps',
 nameAr: 'أحذية فولاذية مصفحة',
 gold: 1400,
 statsAr: ['+45 سرعة حركة', '+35 دروع'],
 statsEn: ['+45 Move Speed', '+35 Armor'],
 passiveAr: 'يقلل ضرر الهجمات الجسدية بنسبة 12% — ممتاز ضد حاملي الضرر الأساسي.',
 passiveEn: 'Reduces incoming physical damage from attacks by 12%.',
 },
 '3115': {
 id: '3115',
 name: "Nashor's Tooth",
 nameAr: 'ناب ناشور',
 gold: 3000,
 statsAr: ['+45% سرعة هجوم', '+20 تقليل مدة الانتظار', 'قوة هجوم أو قدرة متكيفة'],
 statsEn: ['+45% Attack Speed', '+20 Ability Haste', 'Adaptive AD/AP'],
 passiveAr: 'تضيف ضرباتك العادية ضررًا سحريًا إضافيًا مع كل ضربة.',
 passiveEn: 'Basic attacks deal bonus on-hit magic damage.',
 },
 '3033': {
 id: '3033',
 name: 'Mortal Reminder',
 nameAr: 'التذكير القاتل',
 gold: 3300,
 statsAr: ['+30 قوة هجوم', '+25% ضربة حرجة', '+33% اختراق دروع'],
 statsEn: ['+30 AD', '+25% Crit', '+33% Armor Pen'],
 passiveAr: 'يطبق تقليل العلاج (جروح بالغة) ويخترق دروع المدافعين.',
 passiveEn: 'Applies Grievous Wounds and shreds Armor.',
 },
};

export const WR_ITEM_AR_NAMES: Record<string, string> = {
 'abyssal-mask': 'قناع الهوة',
 'amaranths-twinguard': 'حارس أمارانث المزدوج',
 'archangels-staff': 'عصا رئيس الملائكة',
 'ardent-censer': 'المبخرة المتقدة',
 'armored-advance': 'التقدم المدرع',
 'armorcrusher-boots': 'أحذية محطم الدروع',
 'bandleglass-mirror': 'مرآة باندلجلاس',
 'banshees-veil': 'حجاب بانشي',
 'berserkers-greaves': 'أحذية الهائج',
 'black-cleaver': 'الساطور الأسود',
 'black-mist-scythe': 'منجل الضباب الأسود',
 'blackfire-torch': 'شعلة النار السوداء',
 'blade-of-the-ruined-king': 'نصل الملك المحطم',
 'bloodletters-curse': 'لعنة قارئ الدماء',
 'bloodthirster': 'متعطش الدماء',
 'boots-of-dynamism': 'أحذية الديناميكية',
 'boots-of-mana': 'أحذية المانا',
 'bulwark-of-the-mountain': 'درع الجبل',
 'chainlaced-crushers': 'محطّمات السلاسل',
 'chempunk-chainsword': 'منشار كيمبانك',
 'cosmic-drive': 'المحرّك الكوني',
 'crimson-lucidity': 'صفاء قرمزي',
 'cryptbloom': 'زهرة القبو',
 'dawnshroud': 'كفن الفجر',
 'dead-mans-plate': 'لوح الرجل الميت',
 'deaths-dance': 'رقصة الموت',
 'diadem-of-songs': 'أغنية الموقد',
 'divine-sunderer': 'المقسم السماوي',
 'dusk-and-dawn': 'الغسق والفجر',
 'duskblade-of-draktharr': 'نصل الغسق',
 'echoes-of-helia': 'أصداء هيليا',
 'eclipse': 'الكسوف',
 'edge-of-night': 'حافة الليل',
 'essence-reaver': 'حاصد الجوهر',
 'experimental-hexplate': 'صفيحة الهيكس التجريبية',
 'fiendhunter-bolts': 'أسهم صياد الشياطين',
 'fimbulwinter': 'شتاء فيمبول',
 'force-of-nature': 'قوة الطبيعة',
 'frozen-heart': 'القلب المتجمد',
 'galeforce': 'قوة العاصفة',
 'gargoyle-stoneplate': 'لوح الغرغول الحجري',
 'gluttonous-greaves': 'أحذية الشره',
 'goredrinker': 'شارب الدماء',
 'guardian-angel': 'الملاك الحارس',
 'guinsoos-rageblade': 'نصل الغضب غوينسو',
 'gunmetal-greaves': 'أحذية فولاذ المدفع',
 'harmonic-echo': 'الصدى المتناغم',
 'heartsteel': 'قلب الفولاذ',
 'hexoptics-c44': 'عدسة هيكستيك',
 'hextech-rocketbelt': 'حزام الصاروخ',
 'hollow-radiance': 'الإشعاع الأجوف',
 'horizon-focus': 'تركيز الأفق',
 'hullbreaker': 'محطم الهياكل',
 'iceborn-gauntlet': 'قفاز مولود الجليد',
 'immortal-shieldbow': 'قوس الدرع الخالد',
 'immortal-treads': 'خطى الخلود',
 'imperial-mandate': 'التفويض الإمبراطوري',
 'infinity-edge': 'نصل اللانهاية',
 'infinity-orb': 'كرة اللانهاية',
 'ionian-boots-of-lucidity': 'أحذية أيونيا للصفاء',
 'kaenic-rookern': 'روكيرن كاينيك',
 'knights-vow': 'عهد الفارس',
 'kraken-slayer': 'قاتل الكراكن',
 'liandrys-torment': 'عذاب لياندري',
 'lich-bane': 'آفة الموتى',
 'locket-of-the-iron-solari': 'قلادة سولاري الحديدية',
 'lord-dominiks-regard': 'تقدير اللورد دومينيك',
 'ludens-echo': 'صدى لودين',
 'malignance': 'الحقد',
 'mantle-of-the-twelfth-hour': 'عباءة منتصف الليل',
 'manamune': 'ماناميون',
 'maw-of-malmortius': 'فم مالمورتيوس',
 'mejais-soulstealer': 'سارق أرواح ميجاي',
 'mercurys-treads': 'أحذية ميركوري',
 'mercurial-scimitar': 'النصل الزئبقي',
 'mikaels-blessing': 'بركة ميكايل',
 'morellonomicon': 'موريلونوميكون',
 'mortal-reminder': 'التذكير القاتل',
 'muramana': 'مورامانا',
 'nashors-tooth': 'ناب ناشور',
 'navori-quickblades': 'شفرات نافوري السريعة',
 'oceanids-trident': 'رمح المحيط',
 'overlords-bloodmail': 'درع دم الزعيم',
 'phantom-dancer': 'راقص الشبح',
 'pickaxe': 'المعول',
 'plated-steelcaps': 'أحذية فولاذية مصفحة',
 'quicksilver-sash': 'وشاح الزئبق',
 'rabadons-deathcap': 'قبعة رابادون للموت',
 'radiant-virtue': 'الفضيلة المشعة',
 'randuins-omen': 'نذير راندوين (مضاد للضربات الحرجة)',
 'rapid-firecannon': 'مدفع النيران السريعة',
 'redemption': 'الفداء',
 'riftmaker': 'صانع الصدوع',
 'rod-of-ages': 'عصا العصور',
 'runaans-hurricane': 'إعصار رونان',
 'rylais-crystal-scepter': 'صولجان ريلاي البلوري',
 'seraphs-embrace': 'عناق سيرافين',
 'serpents-fang': 'ناب الثعبان',
 'seryldas-grudge': 'ضغينة سيريلدا',
 'shurelyas-battlesong': 'نشيد معركة شوريليا',
 'spear-of-shojin': 'رمح شوجين',
 'spellslingers-shoes': 'أحذية قاذف التعويذات',
 'staff-of-flowing-waters': 'عصا المياه الجارية',
 'statikk-shiv': 'خنجر ستاتيك',
 'steraks-gage': 'معيار ستيراك',
 'stormrazor': 'موسى العاصفة',
 'stormsurge': 'اندفاع العاصفة',
 'stridebreaker': 'كاسر الخطى',
 'sundered-sky': 'السماء المشقوقة',
 'sunfire-aegis': 'درع نار الشمس (حرق للمدرّعين)',
 'terminus': 'تيرمينوس',
 'the-collector': 'الجامع',
 'thornmail': 'درع الأشواك',
 'titanic-hydra': 'الهيدرا العملاقة',
 'trinity-force': 'قوة الثالوث',
 'unending-despair': 'اليأس الأبدي',
 'void-staff': 'عصا الفراغ',
 'warmogs-armor': 'درع وارموغ',
 'whispering-circlet': 'طوق الهمس',
 'winters-approach': 'اقتراب الشتاء',
 'wits-end': 'نهاية الحيلة',
 'yordle-trap': 'فخ اليوردل',
 'youmuus-ghostblade': 'نصل شبح يومو',
 'yun-tal-wildarrows': 'سهام يون تال البرية',
 'zekes-convergence': 'تقارب زيك',
 'zhonyas-hourglass': 'ساعة زونيا الرملية',
 'brawlers-gloves': 'قفازات المشاكس',
 'amplifying-tome': 'مجلد التضخيم',
 'long-sword': 'السيف الطويل',
 'cloth-armor': 'درع القماش',
 'ruby-crystal': 'بلّورة الياقوت',
 'dagger': 'الخنجر',
 'last-whisper': 'الهمسة الأخيرة',
 'null-magic-mantle': 'عباءة إبطال السحر',
 'relic-shield': 'درع الآثار',
 'ring-of-revelation': 'خاتم الوحي',
 'spectral-sickle': 'المنجل الطيفي',
 'aether-wisp': 'وهج الأثير',
 'bf-sword': 'السيف الهائل',
 'bamis-cinder': 'رماد بامي',
 'blasting-wand': 'الصولجان المتفجر',
 'bramble-vest': 'السترة المدببة',
 'catalyst-of-aeons': 'محفّز الدهور',
 'caulfields-warhammer': 'مطرقة كولفيلد',
 'chain-vest': 'السترة الحلقية',
 'cloak-of-agility': 'عباءة الرشاقة',
 'crystalline-bracer': 'واقي ذراع الكريستال',
 'executioners-calling': 'نداء الجلاد',
 'fiendish-codex': 'مخطوطة الشيطان',
 'forbidden-idol': 'الصنم المحرم',
 'giants-belt': 'حزام العملاق',
 'glacial-shroud': 'الكفن الجليدي',
 'hextech-alternator': 'مولد الهيكستيك',
 'kindlegem': 'جوهرة الإشعال',
 'kircheis-shard': 'شظية كيركهايس',
 'lost-chapter': 'الفصل المفقود',
 'needlessly-large-rod': 'عصا كبيرة بلا داعٍ',
 'negatron-cloak': 'عباءة نيجاترون',
 'noonquiver': 'جعبة الظهيرة',
 'oblivion-orb': 'كرة الخراب',
 'phage': 'العاضد',
 'recurve-bow': 'القوس المنحني',
 'seekers-armguard': 'واقي ذراع الباحث',
 'serrated-dirk': 'الخنجر المسنن',
 'sheen': 'البريق',
 'spectres-cowl': 'قلنسوة الطيف',
 'tear-of-the-goddess': 'دمعة الإلهة',
 'vampiric-scepter': 'صولجان مصاص الدماء',
 'wardens-mail': 'درع الحارس',
 'winged-moonplate': 'درع القمر المجنّح',
 'zeal': 'الحماسة',
 'hearthbound-axe': 'فأس الموقد',
 'void-amethyst': 'جمشت الفراغ',
 'fated-ashes': 'رماد القدر',
 'verdant-barrier': 'الحاجز الأخضر',
 'boots-of-speed': 'أحذية السرعة',
 'sapphire-crystal': 'بلّورة الياقوت الأزرق',
 'coin': 'العملة القديمة',
 'haunting-guise': 'القناع المسكون',
 'hexdrinker': 'شارب السحر',
 'jaurims-fist': 'قبضة جوريم',
};

for (const wrItem of WILD_RIFT_ALL_ITEMS) {
 if (!WILD_RIFT_ITEMS_DB[wrItem.id]) {
 WILD_RIFT_ITEMS_DB[wrItem.id] = {
 id: wrItem.id,
 name: wrItem.name,
 nameAr: WR_ITEM_AR_NAMES[wrItem.id] || wrItem.name,
 gold: wrItem.gold || 0,
 statsAr: wrItem.stats || [],
 statsEn: wrItem.stats || [],
 passiveAr: wrItem.passive || wrItem.shortDescription || '',
 passiveEn: wrItem.passive || wrItem.shortDescription || '',
 };
 }
}

const WR_BOOT_UPGRADE_MAP: Record<string, { id: string; name: string; nameAr: string }> = {
 'boots-of-mana': { id: 'spellslingers-shoes', name: "Spellslinger's Shoes", nameAr: WR_ITEM_AR_NAMES['spellslingers-shoes'] },
 'ionian-boots-of-lucidity': { id: 'crimson-lucidity', name: 'Crimson Lucidity', nameAr: WR_ITEM_AR_NAMES['crimson-lucidity'] },
 'berserkers-greaves': { id: 'gunmetal-greaves', name: 'Gunmetal Greaves', nameAr: WR_ITEM_AR_NAMES['gunmetal-greaves'] },
 'plated-steelcaps': { id: 'armored-advance', name: 'Armored Advance', nameAr: WR_ITEM_AR_NAMES['armored-advance'] },
 'mercurys-treads': { id: 'chainlaced-crushers', name: 'Chainlaced Crushers', nameAr: WR_ITEM_AR_NAMES['chainlaced-crushers'] },
 'gluttonous-greaves': { id: 'immortal-treads', name: 'Immortal Treads', nameAr: WR_ITEM_AR_NAMES['immortal-treads'] },
 'boots-of-dynamism': { id: 'armorcrusher-boots', name: 'Armorcrusher Boots', nameAr: WR_ITEM_AR_NAMES['armorcrusher-boots'] },
};

function buildWrArchetypePreset(
 mode: 'offensive' | 'defensive',
 id: string,
 live: (typeof WR_CHAMPION_DATA)[string],
 tags: string[]
): MultiBuildPreset {
 const baseCore = (live.items || []).slice(0, 5);
 const baseIds = new Set(baseCore.map((it) => it.id));
 const isMage = tags.includes('Mage') || baseIds.has('rabadons-deathcap') || baseIds.has('ludens-echo') || baseIds.has('malignance') || baseIds.has('lich-bane');
 const isEnchanter = tags.includes('Support') && !tags.includes('Tank') && !isMage;
 const isTank = tags.includes('Tank') && !tags.includes('Fighter') && !tags.includes('Assassin');
 const isMarksman = tags.includes('Marksman') || baseIds.has('infinity-edge') || baseIds.has('guinsoos-rageblade');
 const isAssassin = tags.includes('Assassin') && !isMage;

 const offensivePool: { id: string; name: string }[] = isEnchanter
 ? [
 { id: 'imperial-mandate', name: 'Imperial Mandate' },
 { id: 'ardent-censer', name: 'Ardent Censer' },
 { id: 'staff-of-flowing-waters', name: 'Staff of Flowing Water' },
 { id: 'rabadons-deathcap', name: "Rabadon's Deathcap" },
 ]
 : isMage
 ? [
 { id: 'rabadons-deathcap', name: "Rabadon's Deathcap" },
 { id: 'infinity-orb', name: 'Infinity Orb' },
 { id: 'stormsurge', name: 'Stormsurge' },
 { id: 'void-staff', name: 'Void Staff' },
 { id: 'lich-bane', name: 'Lich Bane' },
 ]
 : isMarksman
 ? [
 { id: 'infinity-edge', name: 'Infinity Edge' },
 { id: 'the-collector', name: 'The Collector' },
 { id: 'yun-tal-wildarrows', name: 'Yun Tal Wildarrows' },
 { id: 'lord-dominiks-regard', name: "Lord Dominik's Regard" },
 { id: 'rapid-firecannon', name: 'Rapid Firecannon' },
 ]
 : isAssassin
 ? [
 { id: 'youmuus-ghostblade', name: "Youmuu's Ghostblade" },
 { id: 'the-collector', name: 'The Collector' },
 { id: 'seryldas-grudge', name: "Serylda's Grudge" },
 { id: 'duskblade-of-draktharr', name: 'Duskblade of Draktharr' },
 { id: 'eclipse', name: 'Eclipse' },
 ]
 : isTank
 ? [
 { id: 'heartsteel', name: 'Heartsteel' },
 { id: 'sunfire-aegis', name: 'Sunfire Aegis' },
 { id: 'titanic-hydra', name: 'Titanic Hydra' },
 { id: 'liandrys-torment', name: "Liandry's Torment" },
 ]
 : [
 { id: 'eclipse', name: 'Eclipse' },
 { id: 'trinity-force', name: 'Trinity Force' },
 { id: 'sundered-sky', name: 'Sundered Sky' },
 { id: 'spear-of-shojin', name: 'Spear of Shojin' },
 { id: 'blade-of-the-ruined-king', name: 'Blade of the Ruined King' },
 ];

 const defensivePool: { id: string; name: string }[] = isEnchanter
 ? [
 { id: 'mikaels-blessing', name: "Mikael's Blessing" },
 { id: 'locket-of-the-iron-solari', name: 'Locket of the Iron Solari' },
 { id: 'warmogs-armor', name: "Warmog's Armor" },
 { id: 'zhonyas-hourglass', name: "Zhonya's Hourglass" },
 ]
 : isMage
 ? [
 { id: 'zhonyas-hourglass', name: "Zhonya's Hourglass" },
 { id: 'banshees-veil', name: "Banshee's Veil" },
 { id: 'rod-of-ages', name: 'Rod of Ages' },
 { id: 'morellonomicon', name: 'Morellonomicon' },
 ]
 : isTank
 ? [
 { id: 'amaranths-twinguard', name: "Amaranth's Twinguard" },
 { id: 'kaenic-rookern', name: 'Kaenic Rookern' },
 { id: 'randuins-omen', name: "Randuin's Omen" },
 { id: 'frozen-heart', name: 'Frozen Heart' },
 { id: 'thornmail', name: 'Thornmail' },
 ]
 : isMarksman
 ? [
 { id: 'immortal-shieldbow', name: 'Immortal Shieldbow' },
 { id: 'guardian-angel', name: 'Guardian Angel' },
 { id: 'bloodthirster', name: 'Bloodthirster' },
 { id: 'mortal-reminder', name: 'Mortal Reminder' },
 ]
 : [
 { id: 'steraks-gage', name: "Sterak's Gage" },
 { id: 'deaths-dance', name: "Death's Dance" },
 { id: 'maw-of-malmortius', name: 'Maw of Malmortius' },
 { id: 'amaranths-twinguard', name: "Amaranth's Twinguard" },
 { id: 'guardian-angel', name: 'Guardian Angel' },
 ];

 const pool = mode === 'offensive' ? offensivePool : defensivePool;
 const picks = pool.filter((cand) => !baseIds.has(cand.id));
 const items = baseCore.map((it) => ({...it }));
 let pickIdx = 0;
 for (const slotIdx of [4, 3, 2]) {
 if (pickIdx >= 2 || pickIdx >= picks.length) break;
 if (slotIdx < items.length) {
 items[slotIdx] = picks[pickIdx++];
 }
 }

 const boot =
 mode === 'offensive'
 ? isMage || isEnchanter
 ? { id: 'boots-of-mana', name: 'Boots of Mana', nameAr: WR_ITEM_AR_NAMES['boots-of-mana'] }
 : isMarksman
 ? { id: 'berserkers-greaves', name: "Berserker's Greaves", nameAr: WR_ITEM_AR_NAMES['berserkers-greaves'] }
 : { id: 'ionian-boots-of-lucidity', name: 'Ionian Boots of Lucidity', nameAr: WR_ITEM_AR_NAMES['ionian-boots-of-lucidity'] }
 : live.boots?.id === 'plated-steelcaps'
 ? { id: 'mercurys-treads', name: "Mercury's Treads", nameAr: WR_ITEM_AR_NAMES['mercurys-treads'] }
 : { id: 'plated-steelcaps', name: 'Plated Steelcaps', nameAr: WR_ITEM_AR_NAMES['plated-steelcaps'] };

 const bootEnchant = WR_BOOT_UPGRADE_MAP[boot.id] || {
 id: 'spellslingers-shoes',
 name: "Spellslinger's Shoes",
 nameAr: WR_ITEM_AR_NAMES['spellslingers-shoes'],
 };

 const baseRunes = [...(live.runes || [])];
 if (mode === 'defensive' && baseRunes.length >= 4) {
 baseRunes[baseRunes.length - 1] = 'Bone Plating';
 } else if (mode === 'offensive' && baseRunes.length >= 4) {
 baseRunes[baseRunes.length - 1] = isMage ? 'Scorch' : 'Sudden Impact';
 }

 return {
 id: `wr-${id.toLowerCase()}-${mode}`,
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
 nameAr: WR_ITEM_AR_NAMES[it.id] || WILD_RIFT_ITEMS_DB[it.id]?.nameAr || it.name,
 noteAr: `ترتيب الأداة ${idx + 1}`,
 noteEn: `Item slot ${idx + 1}`,
 })),
 spells: live.spells,
 boots: boot,
 bootEnchant,
 };
}

export function getWildRiftBuildsList(tags: string[], champId = ''): MultiBuildPreset[] {
 const id = champId.trim();
 const live = WR_CHAMPION_DATA[id];
 if (live && live.items.length) {
 const seenIds = new Set<string>();
 const cleanCore = live.items
.filter((it) => {
 if (!it?.id || seenIds.has(it.id)) return false;
 seenIds.add(it.id);
 return true;
 })
.slice(0, 5);

 const mappedUpgrade = (live.boots?.id && WR_BOOT_UPGRADE_MAP[live.boots.id]) || undefined;
 const primaryEnchant = live.bootEnchant
 ? {
 id: live.bootEnchant.id,
 name: live.bootEnchant.name,
 nameAr: live.bootEnchant.nameAr || WR_ITEM_AR_NAMES[live.bootEnchant.id] || live.bootEnchant.name,
 }
 : mappedUpgrade || { id: 'spellslingers-shoes', name: "Spellslinger's Shoes", nameAr: WR_ITEM_AR_NAMES['spellslingers-shoes'] };

 const primaryPreset: MultiBuildPreset = {
 id: `wr-${id.toLowerCase()}-live`,
 labelAr: 'الأساسي',
 labelEn: 'Core',
 summaryAr: '',
 summaryEn: '',
 keystone: live.keystone || '—',
 runes: live.runes,
 startingItems: [],
 skillPriority: live.skillPriority,
 items: cleanCore.map((it, idx) => ({
 id: it.id,
 name: it.name,
 nameAr: WR_ITEM_AR_NAMES[it.id] || WILD_RIFT_ITEMS_DB[it.id]?.nameAr || it.name,
 noteAr: `ترتيب الأداة ${idx + 1}`,
 noteEn: `Item slot ${idx + 1}`,
 })),
 spells: live.spells,
 boots: live.boots
 ? { id: live.boots.id, name: live.boots.name, nameAr: WR_ITEM_AR_NAMES[live.boots.id] || live.boots.name }
 : undefined,
 bootEnchant: primaryEnchant,
 };

 return [
 primaryPreset,
 buildWrArchetypePreset('offensive', id, {...live, items: cleanCore }, tags),
 buildWrArchetypePreset('defensive', id, {...live, items: cleanCore }, tags),
 ];
 }
 const primary = tags[0] || 'Fighter';

 // Wild Rift: AP On-Hit Hybrids (Teemo, Kayle) — MUST NOT get AD Crit!
 if (['Teemo', 'Kayle'].includes(id)) {
 return [
 {
 id: `wr-${id.toLowerCase()}-ap`,
 labelAr: `وايلد ريفت — بناء ${id} (AP وسرعة هجوم)`,
 labelEn: `Wild Rift — ${id} AP Attack Speed`,
 summaryAr: `يعتمد بناء ${id} في وايلد ريفت على Nashor's Tooth وRiftmaker وInfinity Orb لإلحاق ضرر سحري سريع ومستمر.`,
 summaryEn: `${id} Wild Rift AP attack-speed core with Nashor's Tooth and Riftmaker.`,
 keystone: id === 'Teemo' ? 'Electrocute / Aery' : 'Lethal Tempo',
 items: [
 { id: '3115', name: "Nashor's Tooth", nameAr: 'ناب ناشور', noteAr: 'سرعة هجوم وقوة قدرة عند الإصابة.', noteEn: 'Attack speed + AP on-hit.' },
 { id: '4633', name: 'Riftmaker', nameAr: 'صانع الصدوع', noteAr: 'سرقة حياة شاملة وضرر حقيقي.', noteEn: 'Omnivamp + true damage.' },
 { id: '4645', name: 'Infinity Orb', nameAr: 'كرة اللانهاية', noteAr: 'ضربة حرجة سحرية.', noteEn: 'AP spell crit.' },
 { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'مضاعفة قوة القدرة.', noteEn: 'Massive AP spike.' },
 { id: '4644', name: 'Crown of the Shattered Queen', nameAr: 'تاج الملكة المحطّمة', noteAr: 'درع حماية.', noteEn: 'Spell shield.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
 }

 // Wild Rift: Juggernauts (Darius, Garen, Sett, Nasus, Urgot, Volibear)
 if (['Darius', 'Garen', 'Sett', 'Nasus', 'Urgot', 'Volibear'].includes(id)) {
 return [
 {
 id: `wr-${id.toLowerCase()}-juggernaut`,
 labelAr: `وايلد ريفت — بناء ${id} (مقاتل ثقيل)`,
 labelEn: `Wild Rift — ${id} Juggernaut`,
 summaryAr: `بناء ${id} في وايلد ريفت: Trinity Force وBlack Cleaver مع Sterak's وDead Man's Plate للصمود واللحاق بالخصوم.`,
 summaryEn: `${id} Wild Rift juggernaut build with Trinity/Cleaver and frontline durability.`,
 keystone: 'Conqueror / Grasp',
 items: [
 { id: '3078', name: 'Trinity Force', nameAr: 'قوة الثالوث', noteAr: 'ضرر وسرعة حركة.', noteEn: 'Spellblade + speed.' },
 { id: '3071', name: 'Black Cleaver', nameAr: 'الساطور الأسود', noteAr: 'تكسير دروع وصحة.', noteEn: 'Armor shred + HP.' },
 { id: '3053', name: "Sterak's Gage", nameAr: 'معيار ستيراك', noteAr: 'حاجز مؤقت ضخم في القتال.', noteEn: 'Lifeline shield.' },
 { id: '3742', name: "Dead Man's Plate", nameAr: 'لوح الرجل الميت', noteAr: 'سرعة ودروع.', noteEn: 'Move speed + armor.' },
 { id: '3065', name: 'Spirit Visage', nameAr: 'وجه الروح', noteAr: 'مقاومة سحر وتقوية العلاج.', noteEn: 'MR + heal amp.' },
 ],
 spells: ['SummonerFlash', 'SummonerHaste'],
 },
 ];
 }

 // Wild Rift: Senna (Marksman Support) & Pyke (Lethality Support)
 if (id === 'Senna') {
 return [
 {
 id: 'wr-senna-support',
 labelAr: 'وايلد ريفت — بناء Senna (مدى وضرر)',
 labelEn: 'Wild Rift — Senna Support',
 summaryAr: 'بناء Senna في وايلد ريفت: مدى إضافي باستخدام Rapid Firecannon مع Infinity Edge واختراق الدروع.',
 summaryEn: 'Senna Wild Rift range + Crit damage support build.',
 keystone: 'Fleet Footwork / Grasp',
 items: [
 { id: '3094', name: 'Rapid Firecannon', nameAr: 'مدفع النار السريع', noteAr: 'مدى أطول للضربات.', noteEn: 'Extended range.' },
 { id: '3031', name: 'Infinity Edge', nameAr: 'نصل اللانهاية', noteAr: 'مضاعفة ضرر الضربة الحرجة.', noteEn: 'Crit damage spike.' },
 { id: '3033', name: 'Mortal Reminder', nameAr: 'التذكير القاتل', noteAr: 'اختراق دروع وتقليل العلاج.', noteEn: 'Armor Pen + anti-heal.' },
 { id: '3814', name: 'Edge of Night', nameAr: 'حافة الليل', noteAr: 'درع حماية ضد التقييد.', noteEn: 'Spellshield.' },
 { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'حياة ثانية.', noteEn: 'Revive safety.' },
 ],
 spells: ['SummonerFlash', 'SummonerHeal'],
 },
 ];
 }

 if (id === 'Pyke') {
 return [
 {
 id: 'wr-pyke-lethality',
 labelAr: 'وايلد ريفت — بناء Pyke (Lethality)',
 labelEn: 'Wild Rift — Pyke Lethality',
 summaryAr: 'بناء Pyke في وايلد ريفت: Lethality وسرعة حركة لإعدام الخصوم بقدرة R.',
 summaryEn: 'Pyke Wild Rift Lethality & roam build for R execute threshold.',
 keystone: 'Electrocute / Aftershock',
 items: [
 { id: '3142', name: "Youmuu's Ghostblade", nameAr: 'نصل شبح يومو', noteAr: 'سرعة حركة وLethality.', noteEn: 'Roam speed + Lethality.' },
 { id: '6692', name: 'Eclipse', nameAr: 'الكسوف', noteAr: 'حاجز مؤقت وضرر سريع.', noteEn: 'Shield + burst.' },
 { id: '3814', name: 'Edge of Night', nameAr: 'حافة الليل', noteAr: 'درع يصد التقييد.', noteEn: 'Spellshield.' },
 { id: '6694', name: "Serylda's Grudge", nameAr: 'ضغينة سيريلدا', noteAr: 'اختراق دروع وإبطاء.', noteEn: 'Armor Pen + slow.' },
 { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'حياة ثانية.', noteEn: 'Revive safety.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
 }

 // Wild Rift: Mage Supports & AP Casters (Lux, Morgana, Zyra, Brand, Xerath, Velkoz, Swain, Neeko, Hwei)
 if (['Lux', 'Morgana', 'Zyra', 'Brand', 'Xerath', 'Velkoz', 'Swain', 'Neeko', 'Hwei', 'Heimerdinger'].includes(id)) {
 return [
 {
 id: 'wr-ap-support',
 labelAr: `وايلد ريفت — بناء ${id} (ساحر)`,
 labelEn: `Wild Rift — ${id} AP Caster`,
 summaryAr: `بناء ${id} السحري في وايلد ريفت: Luden's وInfinity Orb لضرر سحري عالٍ وحماية باستخدام Crown.`,
 summaryEn: `${id} Wild Rift AP burst & poke build with Luden's + Infinity Orb.`,
 keystone: 'Arcane Comet / First Strike',
 items: [
 { id: '6655', name: "Luden's Echo", nameAr: 'صدى لودين', noteAr: 'مانا وضرر انفجاري.', noteEn: 'Mana + AoE burst.' },
 { id: '4645', name: 'Infinity Orb', nameAr: 'كرة اللانهاية', noteAr: 'ضربة حرجة سحرية.', noteEn: 'AP spell crit.' },
 { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'مضاعفة قوة القدرة.', noteEn: 'Massive AP spike.' },
 { id: '4644', name: 'Crown of the Shattered Queen', nameAr: 'تاج الملكة المحطّمة', noteAr: 'درع حماية.', noteEn: 'Spell shield.' },
 { id: '3165', name: 'Morellonomicon', nameAr: 'موريلونوميكون', noteAr: 'تقليل العلاج وصحة.', noteEn: 'Anti-heal + AP.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
 }

 // Wild Rift: Hook & Engage Supports (Thresh, Blitzcrank, Nautilus, Leona, Alistar, Rakan, Braum)
 if (['Thresh', 'Blitzcrank', 'Nautilus', 'Leona', 'Alistar', 'Rakan', 'Braum'].includes(id)) {
 return [
 {
 id: `wr-${id.toLowerCase()}-support`,
 labelAr: `وايلد ريفت — بناء ${id} (دروع وبدء قتال)`,
 labelEn: `Wild Rift — ${id} Engage Tank`,
 summaryAr: 'بناء الداعم المدافع في وايلد ريفت لحماية حامل الضرر في مسار التنين وبدء القتالات.',
 summaryEn: `${id} Wild Rift frontline engage support build.`,
 keystone: 'Aftershock / Glacial',
 items: [
 { id: '3050', name: "Zeke's Convergence", nameAr: 'تقارب زيك', noteAr: 'إبطاء وضرر مع قدرة R.', noteEn: 'Slow aura on Ult.' },
 { id: '3075', name: 'Thornmail', nameAr: 'درع الأشواك', noteAr: 'دروع وتقليل العلاج.', noteEn: 'Armor + anti-heal.' },
 { id: '3110', name: 'Frozen Heart', nameAr: 'القلب المتجمد', noteAr: 'تقليل سرعة هجوم الخصم.', noteEn: 'AS slow aura.' },
 { id: '3065', name: 'Spirit Visage', nameAr: 'وجه الروح', noteAr: 'مقاومة سحر.', noteEn: 'MR + sustain.' },
 { id: '3742', name: "Dead Man's Plate", nameAr: 'لوح الرجل الميت', noteAr: 'سرعة حركة للانقضاض.', noteEn: 'Engage speed.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
 }

 // Wild Rift: Wind Brothers & Crit Fighters
 if (['Yasuo', 'Yone', 'Tryndamere'].includes(id)) {
 return [
 {
 id: `wr-${id.toLowerCase()}-crit`,
 labelAr: `وايلد ريفت — بناء ${id} (ضربة حرجة وحماية)`,
 labelEn: `Wild Rift — ${id} Crit Skirmisher`,
 summaryAr: `بناء وايلد ريفت الخاص بـ ${id}: سرعة هجوم و100% ضربة حرجة مع درع Shieldbow وصمود في القتال الجماعي.`,
 summaryEn: `${id} Wild Rift 100% Crit core with attack speed and Shieldbow sustain.`,
 keystone: 'Lethal Tempo / Conqueror',
 items: [
 { id: '3153', name: 'Blade of the Ruined King', nameAr: 'نصل الملك المحطم', noteAr: 'ضرر نسبة صحة وسرقة حياة.', noteEn: '%HP on-hit + sustain.' },
 { id: '3031', name: 'Infinity Edge', nameAr: 'نصل اللانهاية', noteAr: 'مضاعفة ضرر الضربة الحرجة.', noteEn: 'Crit damage spike.' },
 { id: '6673', name: 'Immortal Shieldbow', nameAr: 'قوس الدرع الخالد', noteAr: 'حاجز مؤقت يحميك عند انخفاض صحتك.', noteEn: 'Lifeline shield.' },
 { id: '6333', name: "Death's Dance", nameAr: 'رقصة الموت', noteAr: 'تأخير الضرر وعلاج.', noteEn: 'Anti-burst sustain.' },
 { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'فرصة حياة ثانية.', noteEn: 'Revive passive.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
 }

 // Wild Rift: Spellblade ADCs (Ezreal, Corki)
 if (['Ezreal', 'Corki'].includes(id)) {
 return [
 {
 id: `wr-${id.toLowerCase()}-sheen`,
 labelAr: `وايلد ريفت — بناء ${id} (Trinity وManamune)`,
 labelEn: `Wild Rift — ${id} Spellblade`,
 summaryAr: `بناء ${id} في وايلد ريفت: شحن المانا مع Manamune وضربات Sheen المستمرة باستخدام Trinity Force.`,
 summaryEn: `${id} Wild Rift Tear + Spellblade poke build.`,
 keystone: 'Conqueror / Kraken Slayer',
 items: [
 { id: '3004', name: 'Manamune', nameAr: 'ماناميون', noteAr: 'مانا وقوة هجوم عالية.', noteEn: 'Mana scaling AD.' },
 { id: '3078', name: 'Trinity Force', nameAr: 'قوة الثالوث', noteAr: 'ضربة Sheen بعد كل مهارة.', noteEn: 'Spellblade proc.' },
 { id: '6694', name: "Serylda's Grudge", nameAr: 'ضغينة سيريلدا', noteAr: 'اختراق دروع وإبطاء.', noteEn: 'Armor Pen + slow.' },
 { id: '3110', name: 'Frozen Heart', nameAr: 'القلب المتجمد', noteAr: 'دروع ضد القتلة.', noteEn: 'Armor + Mana.' },
 { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'حماية في أواخر المباراة.', noteEn: 'Revive safety.' },
 ],
 spells: ['SummonerFlash', 'SummonerHeal'],
 },
 ];
 }

 // Wild Rift: Burst / Collector ADCs (Jhin, MissFortune, Samira, Draven)
 if (['Jhin', 'MissFortune', 'Samira', 'Draven'].includes(id)) {
 return [
 {
 id: `wr-${id.toLowerCase()}-collector`,
 labelAr: `وايلد ريفت — بناء ${id} (Collector وIE)`,
 labelEn: `Wild Rift — ${id} Burst Crit`,
 summaryAr: `بناء ${id} في وايلد ريفت: إعدام الخصوم بـ Collector وضربات حرجة مدمرة.`,
 summaryEn: `${id} Wild Rift high-AD Crit & Collector execute build.`,
 keystone: id === 'Jhin' ? 'Fleet Footwork' : 'Conqueror',
 items: [
 { id: '6676', name: 'The Collector', nameAr: 'الجامع', noteAr: 'إعدام تحت 5% من الصحة.', noteEn: 'Lethality + execute.' },
 { id: '3031', name: 'Infinity Edge', nameAr: 'نصل اللانهاية', noteAr: 'مضاعفة الضربة الحرجة.', noteEn: 'Crit damage spike.' },
 { id: '3094', name: 'Rapid Firecannon', nameAr: 'مدفع النار السريع', noteAr: 'مدى إضافي.', noteEn: 'Extended range.' },
 { id: '3072', name: 'Bloodthirster', nameAr: 'متعطش الدماء', noteAr: 'سرقة حياة وقوة هجوم.', noteEn: 'Lifesteal + AD.' },
 { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'حياة ثانية.', noteEn: 'Revive safety.' },
 ],
 spells: ['SummonerFlash', 'SummonerBarrier'],
 },
 ];
 }

 // Wild Rift: Enchanter Supports (Lulu, Nami, Janna, Soraka, Sona, Yuumi, Milio, Karma, Seraphine, Renata, Zilean, Bard)
 if (['Lulu', 'Nami', 'Janna', 'Soraka', 'Sona', 'Yuumi', 'Milio', 'Karma', 'Seraphine', 'Renata', 'Zilean', 'Bard', 'Ivern'].includes(id)) {
 return [
 {
 id: `wr-${id.toLowerCase()}-enchanter`,
 labelAr: `وايلد ريفت — بناء ${id} (دعم علاج وحواجز)`,
 labelEn: `Wild Rift — ${id} Enchanter`,
 summaryAr: 'بناء الداعم المساند في وايلد ريفت: تقوية العلاج والحواجز المؤقتة وزيادة سرعة حامل الضرر في مسار التنين.',
 summaryEn: `${id} Wild Rift healing, shielding, and carry-buffing support build.`,
 keystone: 'Summon Aery',
 items: [
 { id: '3504', name: 'Ardent Censer', nameAr: 'المبخرة المتقدة', noteAr: 'سرعة هجوم لحامل الضرر الأساسي.', noteEn: 'Attack speed buff.' },
 { id: '6616', name: 'Staff of Flowing Waters', nameAr: 'عصا المياه الجارية', noteAr: 'تقليل مدة انتظار القدرات وقوة قدرة.', noteEn: 'Ability haste + AP.' },
 { id: '3107', name: 'Redemption', nameAr: 'الفداء', noteAr: 'علاج جماعي.', noteEn: 'Team AoE heal.' },
 { id: '4644', name: 'Crown of the Shattered Queen', nameAr: 'تاج الملكة المحطّمة', noteAr: 'درع حماية ضد الضرر الانفجاري.', noteEn: 'Spell shield.' },
 { id: '3165', name: 'Morellonomicon', nameAr: 'موريلونوميكون', noteAr: 'تقليل العلاج وصحة.', noteEn: 'Anti-heal.' },
 ],
 spells: ['SummonerFlash', 'SummonerExhaust'],
 },
 ];
 }

 // Wild Rift: Manaless AP Assassins & Bruisers (Akali, Katarina, Vladimir, Mordekaiser, Kennen)
 if (['Akali', 'Katarina', 'Vladimir', 'Mordekaiser', 'Kennen'].includes(id)) {
 return [
 {
 id: `wr-${id.toLowerCase()}-ap`,
 labelAr: `وايلد ريفت — بناء ${id} (AP دون مانا)`,
 labelEn: `Wild Rift — ${id} Manaless AP`,
 summaryAr: `بناء وايلد ريفت مخصص لـ ${id}: يعتمد على Riftmaker وInfinity Orb دون أي أدوات مانا.`,
 summaryEn: `${id} Wild Rift AP build using Riftmaker + Infinity Orb with zero mana waste.`,
 keystone: 'Conqueror / Electrocute',
 items: [
 { id: '4633', name: 'Riftmaker', nameAr: 'صانع الصدوع', noteAr: 'سرقة حياة شاملة وضرر حقيقي.', noteEn: 'Omnivamp + true damage.' },
 { id: '4645', name: 'Infinity Orb', nameAr: 'كرة اللانهاية', noteAr: 'ضربة حرجة سحرية على الأعداء.', noteEn: 'AP spell crit.' },
 { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'مضاعفة قوة القدرة.', noteEn: 'Massive AP spike.' },
 { id: '4644', name: 'Crown of the Shattered Queen', nameAr: 'تاج الملكة المحطّمة', noteAr: 'درع حماية.', noteEn: 'Spell shield.' },
 { id: '3165', name: 'Morellonomicon', nameAr: 'موريلونوميكون', noteAr: 'تقليل العلاج.', noteEn: 'Anti-heal.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
 }

 // Wild Rift: AP Duelists & Junglers (Diana, Gwen, Ekko)
 if (['Diana', 'Gwen', 'Ekko'].includes(id)) {
 return [
 {
 id: `wr-${id.toLowerCase()}-skirmish`,
 labelAr: `وايلد ريفت — بناء ${id} (Lich Bane / Nashor's)`,
 labelEn: `Wild Rift — ${id} AP Skirmisher`,
 summaryAr: `بناء ${id} في وايلد ريفت يجمع بين سرعة الضربات والانفجار السحري.`,
 summaryEn: `${id} Wild Rift AP skirmish build with Lich Bane / Nashor's.`,
 keystone: id === 'Ekko' ? 'Electrocute' : 'Conqueror',
 items: [
 { id: '3100', name: 'Lich Bane', nameAr: 'آفة الموتى', noteAr: 'ضرر سحري مع الضربة.', noteEn: 'AP Spellblade.' },
 { id: '3115', name: "Nashor's Tooth", nameAr: 'ناب ناشور', noteAr: 'سرعة هجوم وقوة قدرة.', noteEn: 'Attack speed + AP.' },
 { id: '4645', name: 'Infinity Orb', nameAr: 'كرة اللانهاية', noteAr: 'ضربة حرجة سحرية.', noteEn: 'AP crit.' },
 { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'مضاعفة قوة القدرة.', noteEn: 'AP spike.' },
 { id: '4644', name: 'Crown of the Shattered Queen', nameAr: 'تاج الملكة المحطّمة', noteAr: 'درع حماية.', noteEn: 'Spell shield.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
 }

 if (primary === 'Mage') {
 return [
 {
 id: 'wr-mage-burst',
 labelAr: 'وايلد ريفت — بناء الضرر الانفجاري (Infinity Orb)',
 labelEn: 'Wild Rift — Infinity Orb Burst',
 summaryAr: 'بناء وايلد ريفت للانفجار السحري؛ تجعل كرة اللانهاية مهاراتك تصيب بضربة حرجة ضد الأعداء دون 35% من صحتهم.',
 summaryEn: 'Signature Wild Rift AP burst featuring Infinity Orb + Crown protection.',
 keystone: 'First Strike / Electrocute',
 items: [
 { id: '6655', name: "Luden's Echo", nameAr: 'صدى لودين', noteAr: 'مانا وضرر انفجاري في المسار.', noteEn: 'Mana + AoE burst.' },
 { id: '4645', name: 'Infinity Orb', nameAr: 'كرة اللانهاية', noteAr: 'ضربة حرجة سحرية على الأعداء.', noteEn: 'WR Exclusive: AP spell crits below 35% HP.' },
 { id: '3089', name: "Rabadon's Deathcap", nameAr: 'قبعة رابادون للموت', noteAr: 'مضاعفة قوة القدرة.', noteEn: 'Massive AP amp.' },
 { id: '4644', name: 'Crown of the Shattered Queen', nameAr: 'تاج الملكة المحطّمة', noteAr: 'درع يحميك من أول قدرة.', noteEn: 'Spell shield survival.' },
 { id: '3165', name: 'Morellonomicon', nameAr: 'موريلونوميكون', noteAr: 'تقليل العلاج وصحة.', noteEn: 'Anti-heal + AP.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
 }

 if (primary === 'Marksman') {
 return [
 {
 id: 'wr-adc-crit',
 labelAr: 'وايلد ريفت — بناء الضربات الحرجة السريعة',
 labelEn: 'Wild Rift — Crit Carry',
 summaryAr: 'بناء مسار التنين القياسي في وايلد ريفت: سرعة هجوم، وإبطاء باستخدام Stormrazor، وضرر ضربات حرجة عالٍ.',
 summaryEn: 'Standard Wild Rift Dragon Lane Crit carry build.',
 keystone: 'Lethal Tempo',
 items: [
 { id: '3095', name: 'Stormrazor', nameAr: 'موسى العاصفة', noteAr: 'أول أداة في وايلد ريفت للاشتباكات المبكرة.', noteEn: 'Strong early lane poke.' },
 { id: '3085', name: "Runaan's Hurricane", nameAr: 'إعصار رونان', noteAr: 'إصابة أهداف متعددة.', noteEn: 'Multi-target teamfight bolts.' },
 { id: '3031', name: 'Infinity Edge', nameAr: 'نصل اللانهاية', noteAr: 'مضاعفة ضرر الضربة الحرجة.', noteEn: 'Crit damage spike.' },
 { id: '3072', name: 'Bloodthirster', nameAr: 'متعطش الدماء', noteAr: 'سرقة حياة وقوة هجوم.', noteEn: 'Lifesteal + AD.' },
 { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'حياة ثانية في القتال الجماعي.', noteEn: 'Revive passive.' },
 ],
 spells: ['SummonerFlash', 'SummonerHeal'],
 },
 ];
 }

 if (primary === 'Support') {
 return [
 {
 id: 'wr-support-enchanter-fallback',
 labelAr: 'وايلد ريفت — بناء الداعم المساند',
 labelEn: 'Wild Rift — Enchanter Support',
 summaryAr: 'بناء الداعم المساند في وايلد ريفت: تقوية العلاج والحواجز المؤقتة وحماية الفريق.',
 summaryEn: 'Wild Rift support build focused on team shields, healing, and utility.',
 keystone: 'Summon Aery',
 items: [
 { id: '3504', name: 'Ardent Censer', nameAr: 'المبخرة المتقدة', noteAr: 'سرعة هجوم لحامل الضرر الأساسي.', noteEn: 'Attack speed buff.' },
 { id: '6616', name: 'Staff of Flowing Waters', nameAr: 'عصا المياه الجارية', noteAr: 'تقليل مدة انتظار القدرات وقوة قدرة.', noteEn: 'Ability haste + AP.' },
 { id: '3107', name: 'Redemption', nameAr: 'الفداء', noteAr: 'علاج جماعي.', noteEn: 'Team AoE heal.' },
 { id: '4644', name: 'Crown of the Shattered Queen', nameAr: 'تاج الملكة المحطّمة', noteAr: 'درع حماية.', noteEn: 'Spell shield.' },
 { id: '3165', name: 'Morellonomicon', nameAr: 'موريلونوميكون', noteAr: 'تقليل العلاج وصحة.', noteEn: 'Anti-heal.' },
 ],
 spells: ['SummonerFlash', 'SummonerExhaust'],
 },
 ];
 }

 if (primary === 'Tank') {
 return [
 {
 id: 'wr-tank-core',
 labelAr: 'وايلد ريفت — بناء المدافع والدعم',
 labelEn: 'Wild Rift — Tank & Frontline',
 summaryAr: 'بناء وايلد ريفت لصمود الأبطال في الصف الأمامي مع Heartsteel وThornmail وSpirit Visage.',
 summaryEn: 'Wild Rift frontline durability with Heartsteel scaling.',
 keystone: 'Grasp / Aftershock',
 items: [
 { id: '3084', name: 'Heartsteel', nameAr: 'قلب الفولاذ', noteAr: 'زيادة دائمة في الصحة القصوى في وايلد ريفت.', noteEn: 'Infinite HP stacking.' },
 { id: '3068', name: 'Sunfire Aegis', nameAr: 'درع نار الشمس', noteAr: 'ضرر حرق مستمر.', noteEn: 'AoE burn aura.' },
 { id: '3075', name: 'Thornmail', nameAr: 'درع الأشواك', noteAr: 'دروع وتقليل العلاج.', noteEn: 'Armor + Anti-heal.' },
 { id: '3065', name: 'Spirit Visage', nameAr: 'وجه الروح', noteAr: 'تقوية العلاج ومقاومة السحر.', noteEn: 'MR + healing amp.' },
 { id: '3742', name: "Dead Man's Plate", nameAr: 'لوح الرجل الميت', noteAr: 'سرعة حركة ودروع.', noteEn: 'Move speed + armor.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
 }

 // Fighter / Assassin default in Wild Rift
 return [
 {
 id: 'wr-fighter-core',
 labelAr: 'وايلد ريفت — بناء المقاتل الأساسي',
 labelEn: 'Wild Rift — Core Bruiser',
 summaryAr: 'بناء وايلد ريفت القتالي المتوازن: Trinity أو Eclipse مع Black Cleaver وDeath\'s Dance.',
 summaryEn: 'Balanced Wild Rift fighter build with Spellblade/Cleaver & survivability.',
 keystone: 'Conqueror',
 items: [
 { id: '3078', name: 'Trinity Force', nameAr: 'قوة الثالوث', noteAr: 'أقوى أداة للمقاتلين في وايلد ريفت.', noteEn: 'All-in-one Fighter core.' },
 { id: '3071', name: 'Black Cleaver', nameAr: 'الساطور الأسود', noteAr: 'تكسير دروع وصحة.', noteEn: 'Armor shred + health.' },
 { id: '3053', name: "Sterak's Gage", nameAr: 'معيار ستيراك', noteAr: 'حاجز مؤقت ضخم في القتال الجماعي.', noteEn: 'Lifeline shield.' },
 { id: '6333', name: "Death's Dance", nameAr: 'رقصة الموت', noteAr: 'صمود وعلاج مع الإقصاءات.', noteEn: 'Damage stagger + heal.' },
 { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'حياة ثانية.', noteEn: 'Revive passive.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 {
 id: 'wr-assassin-lethality',
 labelAr: 'وايلد ريفت — بناء السرعة والضرر الانفجاري',
 labelEn: 'Wild Rift — Burst & Roam',
 summaryAr: 'إذا أردت أسلوب لعب هجوميًا سريعًا والقضاء على حامل الضرر في ثانية باستخدام Youmuu\'s وEclipse.',
 summaryEn: 'Fast roaming burst build with Youmuu\'s + Eclipse.',
 keystone: 'Electrocute / Conqueror',
 items: [
 { id: '3142', name: "Youmuu's Ghostblade", nameAr: 'نصل شبح يومو', noteAr: 'سرعة حركة واختراق دروع.', noteEn: 'Roam speed + Armor Pen.' },
 { id: '6692', name: 'Eclipse', nameAr: 'الكسوف', noteAr: 'حاجز مؤقت واشتباكات قوية.', noteEn: 'Shield + %HP burst.' },
 { id: '3153', name: 'Blade of the Ruined King', nameAr: 'نصل الملك المحطم', noteAr: 'سرقة حياة وسرعة.', noteEn: 'On-hit %HP + slow.' },
 { id: '6333', name: "Death's Dance", nameAr: 'رقصة الموت', noteAr: 'أمان في القتال.', noteEn: 'Anti-burst sustain.' },
 { id: '3026', name: 'Guardian Angel', nameAr: 'الملاك الحارس', noteAr: 'فرصة ثانية.', noteEn: 'Revive safety.' },
 ],
 spells: ['SummonerFlash', 'SummonerDot'],
 },
 ];
}

export function getWildRiftCombos(champId: string): string[][] {
 return WR_CHAMPION_DATA[champId.trim()]?.combos || [];
}
