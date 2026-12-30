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

const WR_RUNE_EXTRA: Record<string, { nameAr: string; descAr: string; descEn?: string; icon?: string }> = {
  conqueror: {
    nameAr: 'الغازي',
    descAr: 'كل ضربة أساسية أو قدرة منفصلة تصيب بطلًا تمنحك طبقة لمدة 6 ثوانٍ، حتى 6 طبقات. تمنح كل طبقة من 3 إلى 5 من قوة الهجوم الإضافية أو من 5 إلى 8.33 من قوة القدرة، بحسب مستواك ونوع قوتك الأعلى. وعند اكتمال الطبقات تعالج نفسك بنسبة 9% من ضررك على الأبطال إن كنت قريب القتال، أو 5% إن كنت بعيد القتال.',
    descEn: 'Wild Rift: Stacks up to 6 (not 12) for 6s granting 3–5 bonus AD or 5–8.33 AP per stack; max stacks grant 9% melee / 5% ranged Omnivamp.',
  },
  electrocute: {
    nameAr: 'الصعق الكهربائي',
    descAr: 'إذا أصبت البطل نفسه بثلاث ضربات أو قدرات منفصلة خلال 3 ثوانٍ، يتلقى ضررًا إضافيًا يناسب نوع قوتك مقداره من 60 إلى 210 بحسب مستواك، مضافًا إليه 10% من قوة هجومك الإضافية و5% من قوة قدرتك. مدة الانتظار من 20 إلى 13 ثانية بحسب مستواك.',
    descEn: '3 separate hits/abilities within 3s deal 60–210 + 10% bonus AD + 5% AP adaptive damage (20–13s CD).',
  },
  lethaltempo: {
    nameAr: 'الإيقاع القاتل',
    descAr: 'ضرباتك الأساسية على الأبطال تمنحك طبقات سرعة هجوم حتى 6 طبقات، وتدوم كل طبقة 6 ثوانٍ، وعند اكتمالها تطلق ضرباتك طلقة إضافية تصيب غير الأبراج. تمنح كل طبقة 6% سرعة هجوم لمن يقاتل من قرب و4.8% لمن يقاتل من بعيد. والطلقة الإضافية تلحق ضررًا من 9 إلى 30 بحسب مستواك إن كنت قريب القتال، أو من 6 إلى 20 إن كنت بعيد القتال، وتقوى بنسبة 0.5% لمن يقاتل من قرب أو 0.33% لمن يقاتل من بعيد مقابل كل 1% من سرعة هجومك الإضافية.',
    descEn: 'Wild Rift 7.3: Attacks stack up to 6 (8% melee / 6.4% ranged AS per stack for 6s). At max stacks, attacks fire an adaptive bolt (9–30 melee / 6–24 ranged).',
  },
  fleetfootwork: {
    nameAr: 'خفة القدمين',
    descAr: 'الحركة والضرب واستعمال القدرات تجمع عندك طاقة. وعند بلوغها 100 تكون ضربتك التالية أسرع بنسبة 40%، وتعالجك بمقدار من 15 إلى 110 بحسب مستواك، مضافًا إليه 15% من قوة هجومك الإضافية و10% من قوة قدرتك، وتمنحك 20% سرعة حركة لمدة ثانية واحدة. وإذا أصبت بطلًا استعدت 8% من طاقتك السحرية أو طاقتك الناقصة. ويكون العلاج عند ضرب الجنود والوحوش بنسبة 35% من قيمته لمن يقاتل من قرب و15% لمن يقاتل من بعيد.',
    descEn: 'At 100 stacks, heals 15–110 + 15% bAD + 10% AP, grants 20% MS for 1s and 40% AS, and restores 8% missing mana/energy vs champions.',
  },
  graspofundying: {
    nameAr: 'قبضة الخلود',
    descAr: 'عند دخولك القتال تجمع طبقة كل ثانية خلال الثواني الثلاث التالية، ويمكنك جمع طبقات أخرى بإعادة دخول القتال بعد ثانيتين. وعند بلوغ 4 طبقات تستهلك ضربتك الأساسية التالية على بطل خلال 6 ثوانٍ الطبقات كلها، فتلحق ضررًا سحريًا إضافيًا مقداره 3% من صحتك القصوى، وتعالجك بنسبة 1.3% من صحتك القصوى، وتزيد صحتك القصوى بمقدار 8 بصورة دائمة. وتتجدد مدة الضربة المعززة عند دخولك القتال. وتعمل التأثيرات كلها بنسبة 40% فقط لدى بعيد القتال.',
  },
  guardian: {
    nameAr: 'الحارس',
    descAr: 'الحلفاء القريبون منك في نطاق 350 وحدة، والحلفاء الذين تستهدفهم بقدراتك، يكونون تحت حراستك لمدة 2.5 ثانية. فإذا تلقيت أنت أو الحليف المحروس خلال مدة الحراسة ضررًا يتجاوز مقدارًا من 70 إلى 240 بحسب مستواك (وشرط الضرر القاتل غير مؤكد في نصوص العميل الحالية المنقولة)، حصل كل منكما على حاجز مؤقت لمدة 1.5 ثانية مقداره من 40 إلى 165 بحسب مستواك، مضافًا إليه 6% من صحتك الإضافية و15% من قوة قدرتك. مدة الانتظار من 55 إلى 25 ثانية بحسب مستواك.',
    descEn: 'Guards allies within 350 range for 2.5s; taking 70–240 damage grants both a 40–165 + 6% bonus HP + 15% AP shield for 1.5s (55–25s CD).',
  },
  aery: {
    nameAr: 'الرفيق الهوائي',
    descAr: 'يرافقك رفيق صغير ينطلق مع ضرباتك وقدراتك. فإذا انطلق إلى عدو ألحق به ضررًا إضافيًا يناسب نوع قوتك مقداره من 15 إلى 70 بحسب مستواك، مضافًا إليه 10% من قوة هجومك الإضافية و5% من قوة قدرتك. وإذا انطلق إلى حليف تعالجه أو تمنحه حاجزًا أو تقويه، منحه حاجزًا مؤقتًا لمدة ثانيتين مقداره من 20 إلى 100 بحسب مستواك، مضافًا إليه 10% من قوة هجومك الإضافية و5% من قوة قدرتك. ويبقى على الهدف ثانيتين ثم يعود إليك، ولا ينطلق من جديد قبل عودته.',
  },
  arcanecomet: {
    nameAr: 'المذنب السحري',
    descAr: 'عندما تلحق ضررًا ببطل بقدرة، يسقط مذنب على موضعه ويلحق ضررًا إضافيًا مقداره من 15 إلى 100 بحسب مستواك، مضافًا إليه مقدار 2 عن كل إصابة سابقة للأبطال، و10% من قوة هجومك الإضافية و5% من قوة قدرتك. مدة الانتظار من 16 إلى 8 ثوانٍ بحسب مستواك.',
  },
  phaserush: {
    nameAr: 'اندفاع الطور',
    descAr: 'إذا أصبت بطلًا بثلاث ضربات أو قدرات منفصلة خلال 4 ثوانٍ، حصلت لمدة 3 ثوانٍ على سرعة حركة من 40% إلى 60% إن كنت قريب القتال، أو من 20% إلى 35% إن كنت بعيد القتال، بحسب مستواك. وتحصل أيضًا على مقاومة إبطاء بنسبة 60% وعلى 10 من تسارع القدرات، وينقص مدة الانتظار المتبقي لقدراتك الأساسية بنسبة 20%. مدة انتظار الرون من 21 إلى 7 ثوانٍ بحسب مستواك.',
  },
  firststrike: {
    nameAr: 'الضربة الأولى',
    descAr: 'إذا ألحقت ضررًا ببطل خلال 0.25 ثانية من بدء القتال معه، حصلت على 10 من الذهب فورًا، وألحقت خلال الثواني الثلاث التالية ضررًا حقيقيًا إضافيًا مقداره 7% من ضررك. وبعد انتهاء المدة تحصل على ذهب إضافي يعادل 60% من الضرر الإضافي الذي ألحقته إن كنت قريب القتال، أو 45% إن كنت بعيد القتال. مدة الانتظار من 20 إلى 13 ثانية بحسب مستواك.',
  },
  darkharvest: {
    nameAr: 'الحصاد المظلم',
    descAr: 'عندما تلحق ضررًا ببطل صحته أقل من 50%، يتلقى ضررًا إضافيًا يناسب نوع قوتك وتحصد روحًا تزيد ضرر هذا الرون بصورة دائمة. الضرر الأساسي 35، ويزيد بمقدار 11 عن كل روح حصدتها، مضافًا إليه 10% من قوة هجومك الإضافية و5% من قوة قدرتك الإضافية. مدة الانتظار 20 ثانية، ويصبح ثانية واحدة بعد قتلة أو مساعدة في قتلة.',
  },
  empowerment: {
    nameAr: 'التمكين',
    descAr: 'ثلاث ضربات أساسية متتالية على البطل نفسه تلحق في الثالثة ضررًا إضافيًا يناسب نوع قوتك مقداره من 40 إلى 165 بحسب مستواك، وتزيد ضررك ضد الأبطال بنسبة 8% حتى خروجك من قتال الأبطال. مدة الانتظار 4 ثوانٍ.',
  },
  iceoverlord: {
    nameAr: 'سيد الجليد',
    descAr: 'عندما تثبت حركة بطل عدو، يتكون جليد تحته لمدة 3 ثوانٍ يبطئ الأعداء داخله بنسبة 15% مضافًا إليها مقدار يعادل 1% من صحتك الإضافية، ويستمر الإبطاء 1.5 ثانية بعد خروجهم منه. وتحصل لمدة 2.5 ثانية على درع جسدي ومقاومة سحر إضافيين مقدارهما 35 مضافًا إليهما 75% من درعك الجسدي ومقاومتك السحرية الإضافيين. وبعد 2.5 ثانية ينفجر الجليد حولك ملحقًا ضررًا سحريًا من 15 إلى 100 بحسب مستواك، مضافًا إليه 5% من صحتك الإضافية. مدة الانتظار 20 ثانية.',
  },
  demolish: {
    nameAr: 'الهدم',
    descAr: 'ضربتك الأساسية الثالثة على برج تلحق به ضررًا جسديًا إضافيًا مقداره 85 مضافًا إليه 28% من صحتك القصوى إن كنت قريب القتال، أو 50 مضافًا إليه 20% من صحتك القصوى إن كنت بعيد القتال. مدة الانتظار 30 ثانية.',
  },
  fontoflife: {
    nameAr: 'ينبوع الحياة',
    descAr: 'عندما تصيب بطلًا عدوًا بضربة أو قدرة، تعالج نفسك وأقرب حليف إليك، وهو الأقل صحةً. يعالج الحليف بنسبة 1.5% من صحتك القصوى مضافًا إليها 5% من قوة قدرتك، وتعالج أنت بنسبة 1% من صحتك القصوى مضافًا إليها 5% من قوة قدرتك. ويكون التأثير بنسبة 130% لدى قريب القتال. مدة الانتظار غير مؤكد: 20 ثانية في نصوص عميل منقولة حالية، و15 ثانية في ملاحظات تحديث رسمية سابقة ومواقع حالية أخرى، ولا يعمل التأثير إذا لم يوجد حليف قريب يحتاج إلى العلاج.',
  },
  courageofthecolossus: {
    nameAr: 'شجاعة العملاق',
    descAr: 'عندما تثبت حركة عدو، تحصل على حاجز مؤقت لمدة 3 ثوانٍ مقداره من 25 إلى 45 بحسب مستواك، مضافًا إليه 1% من صحتك القصوى. مدة الانتظار 18 ثانية.',
  },
  unshakeable: {
    nameAr: 'الثبات',
    descAr: 'تحصل على زيادة في درعك الجسدي ومقاومتك السحرية الإضافيين مقدارها 3%، وتزيد بنسبة 2% عن كل بطل عدو قريب منك حتى 3 أعداء، فتصل الزيادة إلى 9%. وعند وجود 3 أعداء قربك تحصل أيضًا على مقاومة إبطاء بنسبة 20%.',
  },
  secondwind: {
    nameAr: 'النفس الثاني',
    descAr: 'تستعيد 5 من الصحة كل 5 ثوانٍ بصورة دائمة. وبعد أن يلحق بك بطل ضررًا، تستعيد خلال الثواني الخمس التالية مقدار 3 مضافًا إليه 1.5% من صحتك الناقصة، ويتضاعف هذا العلاج إن كنت قريب القتال.',
  },
  boneplating: {
    nameAr: 'تصفيح العظام',
    descAr: 'عندما يلحق بك بطل ضررًا، ينقص ضرر تلك الضربة والضربات أو القدرات التالية خلال 1.5 ثانية بمقدار من 30 إلى 60 لكل منها بحسب مستواك، حتى 3 ضربات في المجموع. مدة الانتظار 40 ثانية.',
    descEn: 'Wild Rift: After taking champion damage, that hit and subsequent hits within 1.5s deal 30–60 less damage (up to 3 total hits, 40s CD).',
  },
  overgrowth: {
    nameAr: 'النمو المفرط',
    descAr: 'كلما مات قربك 3 من الجنود أو 3 من الوحوش، حصلت على طبقة وزادت صحتك القصوى بمقدار 3 بصورة دائمة، بلا حد أقصى. وعند بلوغ 30 طبقة تحصل أيضًا على زيادة مقدارها 3% في صحتك القصوى.',
  },
  revitalize: {
    nameAr: 'الإنعاش',
    descAr: 'العلاج والحواجز المؤقتة التي تمنحها تكون أقوى بنسبة 5%. فإذا كانت صحة الهدف أقل من 40%، زادت التقوية بنسبة 10% أخرى، فتصل إلى 15% في المجموع.',
  },
  perseverance: {
    nameAr: 'المثابرة',
    descAr: 'تحصل على مقاومة تثبيت بنسبة 10% تقصر مدة كثير من تأثيرات التثبيت الواقعة عليك. وأثناء تثبيت حركتك تحصل لمدة 1.5 ثانية على درع جسدي ومقاومة سحر إضافيين مقدارهما من 10 إلى 15 بحسب مستواك، وتتجدد المدة إذا تكرر تثبيتك.',
  },
  cheapshot: {
    nameAr: 'الضربة الرخيصة',
    descAr: 'عندما تلحق ضررًا بعدو معًاقة حركته بالإبطاء أو التثبيت أو غيرهما، يتلقى ضررًا حقيقيًا إضافيًا من 10 إلى 45 بحسب مستواك. مدة الانتظار 5 ثوانٍ.',
  },
  suddenimpact: {
    nameAr: 'التأثير المفاجئ',
    descAr: 'خلال 4 ثوانٍ بعد اندفاع أو قفز أو انتقال قصير أو انتقال بعيد أو خروج من التخفي، يلحق أول ضرر منك ببطل عدو ضررًا حقيقيًا إضافيًا من 15 إلى 65 بحسب مستواك. وعند المستوى 5 يزيد الضرر بمقدار 5، وعند المستوى 9 يزيد بمقدار 5 آخر وتحصل بعد إلحاق الضرر على سرعة حركة بنسبة 10% لمدة 1.5 ثانية. مدة الانتظار 15 ثانية.',
    descEn: 'Within 4s after dashing/blinking/exiting stealth, deals 15–65 bonus true damage (15s CD). +5 at Lv5; +5 and 10% MS for 1.5s at Lv9.',
  },
  empoweredattack: {
    nameAr: 'الهجوم المعزز',
    descAr: 'كل 8 ثوانٍ تكون ضربتك التالية على بطل معززة بضرر إضافي يناسب نوع قوتك مقداره من 20 إلى 60 بحسب مستواك. ويعمل الضرر بنسبة 80% لدى بعيد القتال.',
  },
  chainassault: {
    nameAr: 'الهجوم المتسلسل',
    descAr: 'عندما تصيب بطلًا عدوًا بقدرة نشطة، يصبح مُعلَّمًا. وتلحق الضربتان أو القدرتان النشطتان التاليتان عليه ضررًا إضافيًا يناسب نوع قوتك مقداره من 12 إلى 38 بحسب مستواك، مضافًا إليه 3% من قوة هجومك الإضافية و1.5% من قوة قدرتك الإضافية في كل منهما. مدة الانتظار 15 ثانية.',
    descEn: 'Active ability marks a champion; next 2 attacks/abilities each deal 12–38 + 3% bAD + 1.5% AP adaptive damage (15s CD).',
  },
  tyrant: {
    nameAr: 'الطاغية',
    descAr: 'عندما تلحق ضررًا ببطل صحته أقل من 50%، يتلقى ضررًا إضافيًا يناسب نوع قوتك مقداره من 20 إلى 70 بحسب مستواك، مضافًا إليه 6% من قوة هجومك الإضافية و3% من قوة قدرتك. مدة الانتظار 10 ثوانٍ.',
    descEn: 'Damaging a champion below 50% HP deals 20–70 + 6% bAD + 3% AP bonus adaptive damage (10s CD).',
  },
  hubris: {
    nameAr: 'الغرور',
    descAr: 'إذا حققت قتلة أو مساعدة في قتلة بطل كنت قد ألحقت به ضررًا خلال الثواني الثلاث السابقة، حصلت لمدة 30 ثانية على قوة تناسب بطلك مقدارها 5 مضافًا إليها 1 عن كل قتلة بطل حققتها في المباراة. وتكون القوة قوة هجوم أو قوة قدرة بحسب نوع قوتك الأعلى.',
    descEn: 'Takedown within 3s grants 5 + 1 per match champion kill adaptive force for 30s.',
  },
  eyeballcollection: {
    nameAr: 'جمع العيون',
    descAr: 'كل قتلة أو مساعدة في قتلة بطل أو وحش كبير مهم تمنحك طبقة دائمة حتى 8 طبقات. وتمنح كل طبقة 1.5 من قوة الهجوم أو 3 من قوة القدرة بحسب نوع قوتك الأعلى، فتصل عند اكتمالها إلى 12 من قوة الهجوم أو 24 من قوة القدرة.',
  },
  relentlesshunter: {
    nameAr: 'الصياد الذي لا يرحم',
    descAr: 'تحصل على 10 من سرعة الحركة خارج القتال. وكل قتلة أو مساعدة في قتلة بطل أو وحش كبير مهم تزيدها بمقدار 2 حتى 5 طبقات، فتصل الزيادة إلى 20 في المجموع.',
  },
  zombieward: {
    nameAr: 'كاشف الموتى',
    descAr: 'عندما تدمر أداة كشف للعدو أو تساعد في تدميرها، تظهر مكانها أداة كشف لك تمنحك رؤية للمنطقة المحيطة لمدة 120 ثانية، وتحصل على طبقة دائمة حتى 5 طبقات. وتمنح كل طبقة 3 من قوة الهجوم أو 6 من قوة القدرة بحسب نوع قوتك الأعلى، فتصل عند اكتمالها إلى 15 من قوة الهجوم أو 30 من قوة القدرة.',
    descEn: 'Destroying or assisting on an enemy ward spawns a 120s Zombie Ward and grants 3 AD or 6 AP permanently per stack (max 5).',
  },
  brutal: {
    nameAr: 'الوحشية',
    descAr: 'كل ضربة أساسية على بطل تلحق ضررًا إضافيًا يناسب نوع قوتك مقداره 5، مضافًا إليه 6% من قوة هجومك الإضافية و3% من قوة قدرتك. ويعمل الضرر الإضافي على الأبطال فقط.',
    descEn: 'Basic attacks vs champions deal 5 + 6% bonus AD + 3% AP bonus adaptive damage.',
  },
  triumph: {
    nameAr: 'الانتصار',
    descAr: 'عندما تحقق قتلة أو مساعدة في قتلة بطل، تستعيد 10% من صحتك الناقصة و10% من طاقتك السحرية أو طاقتك القصوى، وتحصل على 35 من سرعة الحركة لمدة ثانيتين.',
  },
  battlezeal: {
    nameAr: 'حماسة المعركة',
    descAr: 'أثناء قتالك بطلًا عدوًا، يزيد ضرر قدراتك الأساسية عليه بنسبة 1.4% كل ثانية، حتى 3 طبقات، فتصل الزيادة إلى 4.2% في المجموع.',
  },
  laststand: {
    nameAr: 'الوقفة الأخيرة',
    descAr: 'عندما تنخفض صحتك إلى أقل من 60%، تلحق ضرباتك الأساسية بالأبطال ضررًا إضافيًا يناسب نوع قوتك مقداره من 5% إلى 11%. وتزيد النسبة كلما انخفضت صحتك، وتصل إلى 11% عندما تكون صحتك أقل من 30%.',
  },
  cutdown: {
    nameAr: 'الإسقاط',
    descAr: 'ضرباتك ضد الأبطال الذين صحتهم أكثر من 60% تلحق ضررًا إضافيًا يناسب نوع قوتك مقداره 6.57%، ويُقرَّب الرقم إلى 6.5% في بعض نصوص اللعبة. وتقتصر الزيادة على الضربات فقط، ولا تشمل الضرر الحقيقي.',
  },
  coupdegrace: {
    nameAr: 'ضربة الرحمة',
    descAr: 'ضرباتك ضد الأبطال الذين صحتهم أقل من 40% تلحق ضررًا إضافيًا يناسب نوع قوتك مقداره 8%. وتقتصر الزيادة على الضربات فقط، ولا تشمل الضرر الحقيقي.',
  },
  legendalacrity: {
    nameAr: 'أسطورة الرشاقة',
    descAr: 'تحصل على سرعة هجوم بنسبة 3% منذ بداية المباراة. وتزيد سرعة الهجوم مع مشاركتك في قتل الوحوش والأبطال والجنود حتى تصل إلى 18% في المجموع.',
  },
  legendhaste: {
    nameAr: 'أسطورة التسريع',
    descAr: 'مشاركتك في قتل الأبطال والوحوش والجنود تجمع لك تسارع القدرات بصورة دائمة. وتمنح كل طبقة 1.5 من تسارع القدرات حتى 15 في المجموع، أي تحتاج إلى 10 طبقات لبلوغ الحد الأقصى.',
  },
  legendbloodline: {
    nameAr: 'أسطورة سلالة الدم',
    descAr: 'تحصل منذ بداية المباراة على علاج يعادل 1% من كل ضرر تلحقه. وتزيد النسبة مع مشاركتك في قتل الوحوش والأبطال والجنود حتى تصل إلى 7% في المجموع.',
  },
  axiomarcanist: {
    nameAr: 'ساحر البديهية',
    descAr: 'ضرر قدرتك القصوى وعلاجها ودرعها المؤقت تكون أقوى بنسبة 10%، أما إذا كان ضررها على منطقة فيكون أقوى بنسبة 5% فقط. وعندما تحقق قتلة أو مساعدة في قتلة بطل، ينقص مدة الانتظار المتبقي لقدرتك القصوى بنسبة 7% فتعود إليك بسرعة أكبر.',
  },
  manaflowband: {
    nameAr: 'حزام تدفق الطاقة السحرية',
    descAr: 'عندما تصيب بطلًا بقدرة أو ضربة معززة، تزيد طاقتك السحرية القصوى بمقدار 30 بصورة دائمة، حتى 300 في المجموع، أي تحتاج إلى 10 إصابات على الأبطال لبلوغ الحد الأقصى. ولا تحصل على استعادة إضافية للطاقة السحرية بعد اكتمال الحد.',
    descEn: 'Wild Rift: Hitting a champion with an ability or empowered attack permanently grants +30 max Mana up to 300 (no mana regen).',
  },
  botanist: {
    nameAr: 'عالم النبات',
    descAr: 'عندما تدمر نبتة من نباتات الخريطة تحصل على 10 من الذهب ويكون تأثير النبتة أقوى. فيزيد علاج نبتة العسل بنسبة 20%، وتدوم رؤية زهرة الرؤية مدة أطول بنسبة 20%، ويمنحك مخروط الانفجار بعد دفعك سرعة حركة بنسبة 40% لمدة 2.5 ثانية.',
  },
  hextechflashtraption: {
    nameAr: 'مصيدة الانتقال السحري',
    descAr: 'أثناء وجود تعويذة الانتقال القصير في مدة الانتظار، تحل محلها وسيلة انتقال مشحون. تشحن الوسيلة حتى ثانيتين ثم تنتقل أنت مسافة تتناسب مع مدة الشحن، ويحسب الشحن الأقل من ثانية كأنه ثانية واحدة. مدة انتظار الانتقال المشحون 18 ثانية، فإذا دخلت قتالًا مع بطل أصبح مدة انتظاره 6 ثوانٍ.',
  },
  transcendence: {
    nameAr: 'السمو',
    descAr: 'تحصل على 5 من تسارع القدرات عند المستوى 1، وعلى 5 أخرى عند المستوى 5، فيصبح المجموع 10. وعند المستوى 9، إذا أصابت قدرة أساسية هدفًا نقص مدة انتظار تلك القدرة بنسبة 8%، ويعمل هذا التأثير مرة كل 8 ثوانٍ.',
    descEn: 'Wild Rift: Lv1 +5 Haste, Lv5 +5 Haste, Lv9 hitting a target with a basic ability reduces its CD by 8% (8s CD).',
  },
  celerity: {
    nameAr: 'السرعة',
    descAr: 'تحصل على سرعة حركة بنسبة 2% بصورة دائمة. وتكون أي زيادة أخرى في سرعة حركتك من الأدوات أو القدرات أقوى بنسبة 7%.',
  },
  absolutefocus: {
    nameAr: 'التركيز المطلق',
    descAr: 'ما دامت صحتك أكثر من 70%، تحصل على قوة إضافية مقدارها من 2 إلى 18 من قوة الهجوم أو من 3.3 إلى 30 من قوة القدرة، بحسب مستواك ونوع قوتك الأعلى. فإذا انخفضت صحتك إلى 70% أو أقل زالت الزيادة حتى تعود صحتك إلى أكثر من 70%.',
  },
  scorch: {
    nameAr: 'الحرق',
    descAr: 'عندما تلحق ضررًا ببطل بقدرة، يتلقى بعد ثانية واحدة ضررًا سحريًا إضافيًا من 21 إلى 49 بحسب مستواك. مدة الانتظار 8 ثوانٍ.',
    descEn: 'Wild Rift: Damaging a champion with an ability deals 21–49 bonus magic damage (by level) after 1s (8s CD).',
  },
  nimbuscloak: {
    nameAr: 'عباءة الهالة',
    descAr: 'عندما تستعمل تعويذة استدعاء، تحصل على سرعة حركة من 10% إلى 40% لمدة 3 ثوانٍ. وكلما كان مدة انتظار التعويذة المستعملة أطول، كانت سرعة الحركة التي تحصل عليها أكبر.',
  },
  nullifyingorb: {
    nameAr: 'الكرة المبطلة',
    descAr: 'عندما تنخفض صحتك إلى أقل من 35% بضرر سحري، تحصل على درع يمتص الضرر السحري مقداره من 60 إلى 180 بحسب مستواك، لمدة 4 ثوانٍ. مدة الانتظار 60 ثانية.',
    descEn: 'When heavy magic damage would drop you low, you gain a temporary shield that absorbs magic damage.',
  },
  gatheringstorm: {
    nameAr: 'العاصفة المتجمعة',
    descAr: 'من الدقيقة 6، وكل 3 دقائق بعدها، تزداد قوتك بصورة دائمة: قوة هجوم مقدارها 2 ثم 5 ثم 9 ثم 14 وتواصل الزيادة، أو قوة قدرة مقدارها 4 ثم 10 ثم 18 ثم 28 وتواصل الزيادة، بحسب نوع قوتك الأعلى.',
  },
  ixtaliseedjar: {
    nameAr: 'جرة بذور إكستال',
    descAr: 'تمنحك بذرة كل 60 ثانية، وتصبح متاحة من الدقيقة 2، وتزرع بها نبتة من نباتات الغابة، ومدة الانتظار 30 ثانية لكل نبتة.',
    descEn: 'When you or an ally hit a nearby plant, it drops a seed you collect and that temporarily replaces your trinket. Deploying it grows the plant again.',
  },
  graspoftheundying: {
    nameAr: 'قبضة الخلود',
    descAr: 'عند دخولك القتال تجمع طبقة كل ثانية خلال الثواني الثلاث التالية، ويمكنك جمع طبقات أخرى بإعادة دخول القتال بعد ثانيتين. وعند بلوغ 4 طبقات تستهلك ضربتك الأساسية التالية على بطل خلال 6 ثوانٍ الطبقات كلها، فتلحق ضررًا سحريًا إضافيًا مقداره 3% من صحتك القصوى، وتعالجك بنسبة 1.3% من صحتك القصوى، وتزيد صحتك القصوى بمقدار 8 بصورة دائمة. وتتجدد مدة الضربة المعززة عند دخولك القتال. وتعمل التأثيرات كلها بنسبة 40% فقط لدى بعيد القتال.',
  },
  summonaery: {
    nameAr: 'الرفيق الهوائي',
    descAr: 'يرافقك رفيق صغير ينطلق مع ضرباتك وقدراتك. فإذا انطلق إلى عدو ألحق به ضررًا إضافيًا يناسب نوع قوتك مقداره من 15 إلى 70 بحسب مستواك، مضافًا إليه 10% من قوة هجومك الإضافية و5% من قوة قدرتك. وإذا انطلق إلى حليف تعالجه أو تمنحه حاجزًا أو تقويه، منحه حاجزًا مؤقتًا لمدة ثانيتين مقداره من 20 إلى 100 بحسب مستواك، مضافًا إليه 10% من قوة هجومك الإضافية و5% من قوة قدرتك. ويبقى على الهدف ثانيتين ثم يعود إليك، ولا ينطلق من جديد قبل عودته.',
  },
  hexflash: {
    nameAr: 'مصيدة الانتقال السحري',
    descAr: 'أثناء وجود تعويذة الانتقال القصير في مدة الانتظار، تحل محلها وسيلة انتقال مشحون. تشحن الوسيلة حتى ثانيتين ثم تنتقل أنت مسافة تتناسب مع مدة الشحن، ويحسب الشحن الأقل من ثانية كأنه ثانية واحدة. مدة انتظار الانتقال المشحون 18 ثانية، فإذا دخلت قتالًا مع بطل أصبح مدة انتظاره 6 ثوانٍ.',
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
  if (WR_RUNE_EXTRA[n]) {
    if (lang !== 'en') return WR_RUNE_EXTRA[n].descAr;
    if (WR_RUNE_EXTRA[n].descEn) return WR_RUNE_EXTRA[n].descEn!;
  }
  return getRuneDesc(RUNE_ALIASES[n] || name, lang);
}

/** Canonical key used to link official rune entries to live champion usage. */
export function wrRuneMatchKey(name: string): string {
  return norm(RUNE_ALIASES[norm(name)] || name);
}

export const WILD_RIFT_RUNE_PATHS: WrRunePath[] = [
  {
    id: 'keystone',
    nameAr: 'المفاتيح الأساسية',
    nameEn: 'Keystones',
    descAr: 'أقوى رون في البناء ويحدد أسلوب اللعب. تختار مفتاحًا واحدًا فقط قبل اختيار المسار الرئيسي والمسار الثانوي.',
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
    descAr: 'الصيد والقضاء على الهدف: ضرر مفاجئ وسريع على هدف واحد، ويناسب القتلة والسحرة.',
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
    descAr: 'القوة المستمرة: ضرر متواصل وسرعة هجوم، ويناسب المقاتلين والرماة.',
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
    descAr: 'الصمود والبقاء: دفاع وعلاج ومقاومة تعطيل، ويناسب الأبطال الصلبين والمساعدين.',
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
    descAr: 'تعزيز القدرات: تقوية القدرات وإدارة الطاقة السحرية والحركة، ويناسب السحرة.',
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
