const normKey = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]/g, '');

export interface AbilityRefGroup {
  label: string;
  tone?: 'good' | 'bad' | 'neutral';
  refs: string[];
}

export interface UniversalItemNote {
  text: string;
  isBoot?: boolean;
  abilityGroups?: AbilityRefGroup[];
}

const BOOT_PREFIX =
  'يستطيع جميع أبطال اللعبة شراء هذا الحذاء (ليس مقتصرًا على الأبطال المذكورين أدناه)، ولا يمكن حمل أكثر من حذاء واحد، فاختره بدلًا من الحذاء الآخر بحسب تشكيلة الفريق المقابل: ';

const SITUATIONAL_PREFIX =
  'أداة موقف تناسب أكثر من بطل بحسب تشكيلة الفريق المقابل (الأبطال أدناه أمثلة شائعة فحسب): ';

export const UNIVERSAL_ITEM_NOTES: Record<string, UniversalItemNote> = {
  // === Boots (LoL PC & Wild Rift) ===
  mercurystreads: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره إذا كان الفريق المقابل يعتمد على الضرر السحري أو تأثيرات التثبيت والإبطاء بكثرة. لا يقلّل هذا الحذاء مدة الرفع في الهواء ولا الشلل الكامل الذي يمنعك من الحركة والضرب واستخدام القدرات.',
    abilityGroups: [
      { label: 'يقلّل مدتها 30%:', tone: 'good', refs: ['Morgana Q', 'Lux Q', 'Leona Q', 'Ashe R'] },
      { label: 'لا يقلّل الرفع في الهواء:', tone: 'bad', refs: ['Malphite R', 'Yasuo R'] },
      { label: 'لا يقلّل الشلل الكامل:', tone: 'bad', refs: ['Malzahar R', 'Warwick R', 'Skarner R'] },
    ],
  },
  chainlacedcrushers: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'النسخة المطوّرة من حذاء الزئبق؛ اشتره إذا كان لدى الفريق المقابل ضرر سحري وتأثيرات تثبيت كثيرة عند توفر الترقية.',
    abilityGroups: [
      { label: 'يقلّل مدتها:', tone: 'good', refs: ['Morgana Q', 'Lux Q', 'Leona Q', 'Ashe R'] },
      { label: 'لا يقلّلها:', tone: 'bad', refs: ['Malphite R', 'Malzahar R', 'Warwick R'] },
    ],
  },
  platedsteelcaps: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره إذا كان معظم ضرر الفريق المقابل جسديًا أو يعتمد على الضربات الأساسية السريعة.',
    abilityGroups: [
      { label: 'مفيد ضد:', tone: 'good', refs: ['Jinx Q', 'Tryndamere R', 'Yone R', 'Caitlyn Q'] },
    ],
  },
  armoredadvance: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'النسخة المطوّرة من الحذاء الفولاذي المصفّح؛ اشتره إذا كان معظم ضرر الفريق المقابل جسديًا ويعتمد على الضربات الأساسية.',
    abilityGroups: [
      { label: 'مفيد ضد:', tone: 'good', refs: ['Jinx Q', 'Tryndamere R', 'Yone R', 'Caitlyn Q'] },
    ],
  },
  bootsofswiftness: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره إذا كثرت أمامك تأثيرات الإبطاء واحتجت إلى سرعة حركة عالية للمطاردة أو الهروب.',
    abilityGroups: [
      { label: 'مفيد ضد الإبطاء:', tone: 'good', refs: ['Ashe W', 'Nasus W'] },
    ],
  },
  ionianbootsoflucidity: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره إذا اعتمد بطلك على تكرار قدراته وتعاويذ الاستدعاء ولم يحتج إلى دفاع عاجل ضد الضرر السحري أو الضربات الأساسية.',
  },
  crimsonlucidity: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'النسخة المطوّرة من حذاء أيونيا؛ تناسب أي بطل يعتمد على سرعة جاهزية قدراته وتعاويذ الاستدعاء.',
  },
  sorcerersshoes: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره إذا كنت تعتمد على الضرر السحري ولم يكن لدى الفريق المقابل تثبيت خطير يضطرك إلى شراء حذاء الزئبق.',
  },
  spellslingersshoes: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'النسخة المطوّرة من حذاء المشعوذ؛ تناسب أي بطل سحري يبحث عن ضرر أعلى عند عدم الحاجة إلى حذاء دفاعي.',
  },
  berserkersgreaves: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره إذا كنت تعتمد على الضربات الأساسية وسرعة الهجوم ولم تكن بحاجة إلى حذاء دفاعي للنجاة.',
  },
  gunmetalgreaves: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'النسخة المطوّرة من حذاء سرعة الهجوم؛ تناسب أي بطل يعتمد على الضربات الأساسية المتكررة عند عدم الحاجة إلى دفاع.',
  },
  boots: {
    isBoot: true,
    text: 'يشتريه جميع أبطال اللعبة خطوةً أولى لزيادة سرعة الحركة، ثم يُرقَّى إلى الحذاء الأنسب ضد الفريق المقابل.',
  },
  bootsofspeed: {
    isBoot: true,
    text: 'يشتريه جميع أبطال اللعبة بدايةً لزيادة سرعة الحركة قبل ترقيته إلى الحذاء الأنسب ضد الفريق المقابل.',
  },
  bootsofmana: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره في وايلد ريفت إذا كان بطلك سحريًا ويستهلك مانا كثيرة ويريد ضررًا واستعادةً للمانا بدلًا من حذاء دفاعي.',
  },
  bootsofdynamism: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره في وايلد ريفت إذا كان بطلك يعتمد على الضرر الجسدي واختراق الدروع أمام أهداف قليلة الدروع.',
  },
  gluttonousgreaves: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره إذا كان بطلك يخوض قتالات طويلة ويريد سرقة حياة وعلاجًا من ضرباته.',
  },
  armorcrusherboots: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره إذا ارتفعت دروع الفريق المقابل وكان بطلك يعتمد على الضرر الجسدي.',
  },
  immortaltreads: {
    isBoot: true,
    text:
      BOOT_PREFIX +
      'اشتره في وايلد ريفت إذا احتاج بطلك إلى مقاومة تثبيت إضافية أمام تحكم الفريق المقابل.',
    abilityGroups: [
      { label: 'يقلّل مدتها:', tone: 'good', refs: ['Morgana Q', 'Lux Q', 'Leona Q', 'Ashe R'] },
      { label: 'لا يقلّلها:', tone: 'bad', refs: ['Malphite R', 'Malzahar R', 'Warwick R'] },
    ],
  },
  immortalpath: {
    isBoot: true,
    text: 'حذاء دفاعي يناسب أي بطل بحسب احتياجه في مجريات المباراة.',
  },

  // === Anti-Heal (Grievous Wounds) ===
  executionerscalling: {
    text:
      SITUATIONAL_PREFIX +
      'يستطيع أي بطل يعتمد على الضرر الجسدي شراءها بسعر منخفض ضد العلاج الكثيف.',
    abilityGroups: [
      { label: 'قدرات علاج كثيفة:', tone: 'good', refs: ['Soraka W', 'DrMundo R', 'Aatrox R', 'Sylas W', 'Vladimir Q'] },
    ],
  },
  mortalreminder: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل يعتمد على الضرر الجسدي أو الضربات الحرجة ضد فريق كثير العلاج وذي دروع متوسطة أو مرتفعة.',
    abilityGroups: [
      { label: 'مفيدة ضد علاج:', tone: 'good', refs: ['Soraka W', 'DrMundo R', 'Aatrox R', 'Sylas W'] },
    ],
  },
  chempunkchainsword: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي مقاتل يعتمد على الضرر الجسدي إذا كان لدى الفريق المقابل علاج كثير واحتاج إلى صحة إضافية مع تقليل العلاج.',
    abilityGroups: [
      { label: 'مفيدة ضد علاج:', tone: 'good', refs: ['Soraka W', 'DrMundo R', 'Aatrox R', 'Sylas W'] },
    ],
  },
  oblivionorb: {
    text:
      SITUATIONAL_PREFIX +
      'يستطيع أي ساحر أو مساند سحري شراءها بسعر منخفض ضد العلاج الكثيف.',
    abilityGroups: [
      { label: 'قدرات علاج كثيفة:', tone: 'good', refs: ['Soraka W', 'DrMundo R', 'Aatrox R', 'Sylas W', 'Vladimir Q'] },
    ],
  },
  morellonomicon: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل سحري أو مساند سحري عندما يعتمد الفريق المقابل على العلاج ويكون تقليله ضروريًا.',
    abilityGroups: [
      { label: 'مفيدة ضد علاج:', tone: 'good', refs: ['Soraka W', 'DrMundo R', 'Aatrox R', 'Vladimir Q'] },
    ],
  },
  bramblevest: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل صلب أو مقاتل أمام خصم يضرب ضربات أساسية ويعالج نفسه.',
    abilityGroups: [
      { label: 'مفيدة ضد:', tone: 'good', refs: ['Fiora R', 'Irelia R', 'Aatrox R'] },
    ],
  },
  thornmail: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل صلب أمام فريق يعتمد على سرعة الضربات الأساسية أو العلاج الناتج عنها.',
    abilityGroups: [
      { label: 'مفيدة ضد:', tone: 'good', refs: ['Fiora R', 'Irelia R', 'Jinx Q', 'Tryndamere R'] },
    ],
  },

  // === Anti-Shield ===
  serpentsfang: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل يعتمد على الضرر الجسدي ضد فريق يمنح حواجز مؤقتة كبيرة ومتكررة.',
    abilityGroups: [
      { label: 'حواجز تكسرها:', tone: 'good', refs: ['Lulu E', 'Karma E', 'Sett W'] },
    ],
  },

  // === Anti-CC / Cleanse ===
  quicksilversash: {
    text:
      SITUATIONAL_PREFIX +
      'يستطيع جميع أبطال اللعبة شراءها عند مواجهة شلل كامل يمنعك من الحركة والضرب واستخدام القدرات، أو تثبيت خطير قد يودي بحياتهم.',
    abilityGroups: [
      { label: 'تفكّ الشلل الكامل:', tone: 'good', refs: ['Malzahar R', 'Warwick R', 'Skarner R'] },
      { label: 'تفكّ التثبيت الطويل:', tone: 'good', refs: ['Morgana Q', 'Ashe R'] },
    ],
  },
  mercurialscimitar: {
    text:
      SITUATIONAL_PREFIX +
      'تكملة الحزام الزئبقي لأصحاب الضرر الجسدي إذا كان التثبيت أو الشلل الكامل هو السبب الرئيسي في موتهم.',
    abilityGroups: [
      { label: 'تفكّ الشلل الكامل:', tone: 'good', refs: ['Malzahar R', 'Warwick R', 'Skarner R'] },
      { label: 'تفكّ التثبيت:', tone: 'good', refs: ['Morgana Q', 'Ashe R'] },
    ],
  },
  mikaelsblessing: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب المساندين إذا كان حامل الضرر في فريقهم يتعرض للتثبيت كثيرًا.',
    abilityGroups: [
      { label: 'تفكّها لحليفك:', tone: 'good', refs: ['Morgana Q', 'Lux Q', 'Leona Q', 'Ashe R'] },
    ],
  },

  // === Anti-Burst / Survival / Spell Shield ===
  zhonyashourglass: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل سحري (وغيره أحيانًا في مواقف خاصة) ضد الضرر المفاجئ الكبير أو أبطال الاغتيال.',
    abilityGroups: [
      { label: 'تتجنب بها:', tone: 'good', refs: ['Zed R', 'Fizz R', 'Karthus R', 'Syndra R'] },
    ],
  },
  guardianangel: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل ضرر جسدي أو مقاتل عندما يكون سقوطه في قتال متأخر سببًا مباشرًا في خسارة الفريق للمباراة.',
  },
  bansheesveil: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل سحري أمام قدرة بداية خطيرة أو ضرر سحري مفاجئ.',
    abilityGroups: [
      { label: 'تصدّ أول قدرة:', tone: 'good', refs: ['Blitzcrank Q', 'Malphite R', 'Syndra R'] },
    ],
  },
  edgeofnight: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل ضرر جسدي أو اغتيال يريد صد أول قدرة تثبيت أو بداية خطيرة من الفريق المقابل.',
    abilityGroups: [
      { label: 'تصدّ أول قدرة:', tone: 'good', refs: ['Blitzcrank Q', 'Malphite R', 'Ashe R'] },
    ],
  },

  // === Damage-Type Counter Defense ===
  randuinsomen: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل صلب أمام خصمين أو أكثر يعتمدون على الضربات الحرجة.',
    abilityGroups: [
      { label: 'مفيدة ضد الضرر الحرج:', tone: 'good', refs: ['Jinx Q', 'Yone R', 'Tryndamere R', 'Caitlyn Q'] },
    ],
  },
  frozenheart: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل صلب أمام فريق يعتمد بشدة على سرعة الهجوم والضربات الأساسية.',
    abilityGroups: [
      { label: 'مفيدة ضد:', tone: 'good', refs: ['Jinx Q', 'Irelia R', 'Tryndamere R'] },
    ],
  },
  wardensmail: {
    text:
      SITUATIONAL_PREFIX +
      'قطعة دفاعية منخفضة السعر تناسب أي بطل أمام ضرر جسدي وضربات أساسية سريعة في بداية المباراة.',
  },
  kaenicrookern: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل صلب أمام ضرر سحري مستمر أو مفاجئ مرتفع من أكثر من خصم.',
    abilityGroups: [
      { label: 'مفيدة ضد:', tone: 'good', refs: ['Syndra R', 'Karthus R', 'Fizz R'] },
    ],
  },
  forceofnature: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب أي بطل صلب أمام ضرر سحري متكرر من قدرات متعددة.',
    abilityGroups: [
      { label: 'مفيدة ضد ضرر متكرر:', tone: 'good', refs: ['Brand E', 'Cassiopeia E', 'Ryze E'] },
    ],
  },
  locketoftheironsolari: {
    text:
      SITUATIONAL_PREFIX +
      'تناسب المساندين والأبطال الصلبين أمام ضرر جماعي مفاجئ يستهدف الفريق كله معًا.',
    abilityGroups: [
      { label: 'تحمي فريقك من:', tone: 'good', refs: ['Karthus R', 'Malphite R', 'Brand E'] },
    ],
  },

  // === Vision & Consumables (all champions) ===
  controlward: {
    text: 'يستطيع جميع أبطال اللعبة شراءها لكشف رؤية الفريق المقابل وتأمين الأهداف الكبيرة والمداخل المهمة.',
  },
  oraclelens: {
    text: 'يستطيع جميع أبطال اللعبة التبديل إليها مجانًا لكشف علامات رؤية الفريق المقابل وتعطيلها قبل الأهداف أو الكمائن.',
  },
  farsightalteration: {
    text: 'يستطيع جميع أبطال اللعبة التبديل إليها بدءًا من المستوى 9 لرؤية الأهداف والأدغال من مسافة بعيدة وآمنة.',
  },
  stealthward: {
    text: 'يبدأ بها جميع أبطال اللعبة مجانًا لكشف الخريطة وتجنّب المباغتات في المسار.',
  },
  elixirofiron: {
    text: 'يستطيع جميع أبطال اللعبة شراءه في أواخر المباراة (بدءًا من المستوى 9) قبل قتال حاسم عند توفر ذهب زائد أو اكتمال الأدوات.',
  },
  elixirofsorcery: {
    text: 'يستطيع أي بطل ضرر سحري شراءه في أواخر المباراة قبل قتال حاسم لزيادة قوة القدرة واستعادة المانا والضرر على الأبراج.',
  },
  elixirofwrath: {
    text: 'يستطيع أي بطل ضرر جسدي شراءه في أواخر المباراة قبل قتال حاسم لزيادة قوة الهجوم والعلاج من ضرباته.',
  },
};

export function getUniversalItemNote(
  nameEn?: string,
  itemId?: string
): UniversalItemNote | null {
  if (nameEn) {
    const hit = UNIVERSAL_ITEM_NOTES[normKey(nameEn)];
    if (hit) return hit;
  }
  if (itemId) {
    const hit = UNIVERSAL_ITEM_NOTES[normKey(itemId)];
    if (hit) return hit;
  }
  return null;
}
