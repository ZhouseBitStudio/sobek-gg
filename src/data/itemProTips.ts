// Concise, practical per-item gameplay tips ("تريكة:") for LoL PC & Wild Rift Items Encyclopedia.

export interface ItemProTip {
  ar: string;
  en: string;
}

export const ITEM_PRO_TIPS: Record<string, ItemProTip> = {
  // --- AD / Crit / Marksman ---
  'infinityedge': {
    ar: 'يزيد ضرر الضربة الحرجة بنسبة 30%، أي لا يضاعفه بل يزيده بالنسبة المذكورة.',
    en: 'Amplifies your Critical Strike damage — core spike for marksmen.',
  },
  'thecollector': {
    ar: 'إذا خفض ضررك صحة بطل عدو إلى ما دون 5% مات فورًا، وكل قتلة بطل تمنحك 25 ذهبًا إضافيًا.',
    en: 'Executes targets under 5% HP and grants bonus gold on kills.',
  },
  'lorddominiksregard': {
    ar: 'ضررك ضد الأبطال يزيد بحسب صحتهم الإضافية حتى 12% عند 1200 صحة إضافية.',
    en: '35% Armor Pen & 25% Crit + Giant Slayer up to +15% bonus damage vs bonus HP (max at 1500 bonus HP).',
  },
  'lorddominiksregards': {
    ar: 'يجعل ضررك الجسدي يتجاهل 35% من الدرع الجسدي للعدو.',
    en: '35% Armor Pen & 25% Crit + Giant Slayer up to +15% bonus damage vs bonus HP (max at 1500 bonus HP).',
  },
  'mortalreminder': {
    ar: 'يجعل ضررك الجسدي يتجاهل 30% من الدرع الجسدي للعدو.',
    en: 'Armor Pen + Grievous Wounds — must-buy against heavy healing.',
  },
  'bladeoftheruinedking': {
    ar: 'كل ضربة أساسية تضيف ضررًا جسديًا يساوي 9% من صحة الهدف الحالية للقريب و6% للبعيد، بحد أقصى 100 ضد الجنود والوحوش.',
    en: 'Deals % current-HP damage on hit with lifesteal and a slow.',
  },
  'zhonyashourglass': {
    ar: 'التفعيل يجعلك متجمدًا في مكانك 2.5 ثانية فلا يستطيع أحد إلحاق الضرر بك أو استهدافك، ولا تستطيع الحركة أو الهجوم أو استخدام قدرة، ومدة الانتظار 120 ثانية.',
    en: '2.5s Stasis invulnerability dodges lethal ults and buys time.',
  },
  'rabadonsdeathcap': {
    ar: 'يزيد مجموع قوة القدرة لديك بنسبة 30%، أي لا يضاعفها، وكلما كانت قوة قدرتك كبيرة أصلًا كبرت الزيادة.',
    en: 'Massive % AP multiplier that spikes late-game magic burst.',
  },
  'ludensecho': {
    ar: 'حين تصيب قدرتك عدوًا تنطلق 6 شرارات تلحق ضررًا سحريًا إضافيًا قدره 75 زائد 5% من قوة قدرتك بالهدف ومن حوله، ويعمل التأثير مرة كل 12 ثانية.',
    en: 'Burst splash proc on abilities for strong poke and waveclear.',
  },
  'krakenslayer': {
    ar: 'كل ضربة أساسية ثالثة تلحق ضررًا جسديًا إضافيًا أساسه من 150 إلى 200 بحسب مستواك إن كنت تقاتل من قرب، ومن 120 إلى 160 إن كنت تقاتل من بعيد.',
    en: 'Every 3rd attack bursts extra damage; ideal for fast auto-attackers.',
  },
  'bloodthirster': {
    ar: 'العلاج الزائد من سرقة الحياة يتحول إلى حاجز فوق صحتك له حد أعلى من 165 إلى 315 حسب المستوى ويتلاشى مع الوقت إن لم تجدده بالضرب.',
    en: 'High lifesteal and overheal/safety sustain to survive burst in teamfights.',
  },
  'immortalshieldbow': {
    ar: 'إذا خفض ضرر صحتك دون 30% ظهر حاجز حماية مدة 3 ثوانٍ، قيمته من 400 إلى 700 بحسب مستواك إن كنت تقاتل من قرب، ومن 320 إلى 560 إن كنت تقاتل من بعيد، ويعمل مرة كل 90 ثانية.',
    en: 'Lifeline shield saves you from assassin burst when dropping low.',
  },
  'runaanshurricane': {
    ar: 'ضربتك الأساسية يطلق سهمين إضافيين إلى عدوين قريبين من الهدف، ويلحق كل سهم ضررًا جسديًا يساوي 60% من قوة هجومك ويطبق تأثيرات الإصابة.',
    en: 'Fires bolts at 3 targets at once — insane waveclear and teamfight AoE on Jinx/Twitch.',
  },
  'rapidfirecannon': {
    ar: 'تشحن ضربتك أثناء الحركة والضرب، فإذا اكتمل الشحن زاد مدى ضربتك التالية بنسبة 35% وألحقت 40 ضررًا سحريًا إضافيًا.',
    en: 'Extends attack range on energized shots for safe poke and picks.',
  },
  'phantomdancer': {
    ar: 'يجعلك تعبر الجنود والأبطال دون أن تتعطل فيها، فيسهل عليك الضرب والتراجع أثناء الحركة.',
    en: 'Huge Attack Speed + Move Speed + Ghosting for effortless kiting.',
  },
  'statikkshiv': {
    ar: 'هجومك المشحون يطلق برقًا متسلسلًا يلحق 60 ضررًا سحريًا بعدد من الأهداف يتراوح بين 4 و8 بحسب المستوى، و90 ضررًا سحريًا بالجنود والوحوش.',
    en: 'Chain lightning bounces across waves for ultra-fast farming and push.',
  },
  'stormrazor': {
    ar: 'هجومك المشحون يلحق 100 ضرر سحري إضافي ويمنحك 45% سرعة حركة لمدة 1.5 ثانية، ولا يبطئ العدو.',
    en: 'Energized shot slows enemies and bursts Move Speed for easy kiting.',
  },
  'essencereaver': {
    ar: 'ضربتك الأساسية التالية خلال 10 ثوانٍ بعد قدرة تضيف ضررًا جسديًا يساوي 125% من قوة ضربتك الأساسية مضافًا إليه من صفر إلى 50 حسب فرصة ضربتك الحرجة، وتعيد طاقة سحرية تساوي 62.5% من قوة ضربتك الأساسية مضافًا إليها من صفر إلى 25 حسب الفرصة نفسها.',
    en: 'Solves Mana issues and amplifies Spellblade/Ability-weaving carries.',
  },
  'navoriquickblades': {
    ar: 'كل ضربة أساسية تخفض مدة الانتظار المتبقي لقدراتك الأساسية بنسبة 15%، ولا يشمل ذلك القدرة القصوى.',
    en: 'Critical strikes refund ability cooldowns for nonstop spell weaving.',
  },
  'guinsoosrageblade': {
    ar: 'كل ضربة أساسية تلحق 30 ضررًا سحريًا إضافيًا، وتمنحك 8% سرعة هجوم لمدة 4 ثوانٍ، حتى أربع مرات أي 32%.',
    en: 'Applies on-hit effects twice; core engine for Vayne, Varus, and Yi.',
  },
  'terminus': {
    ar: 'كل ضربة أساسية يلحق ضررًا سحريًا إضافيًا يساوي 30 زائد 10% من قوة هجومك الإضافية و10% من قوة قدرتك.',
    en: 'Dual Armor/Magic Pen plus stacking resistances during extended fights.',
  },
  'yuntalwildarrows': {
    ar: 'كل هجوم يزيد فرصة الضربة الحرجة بصورة دائمة بمقدار 0.4% إن كنت قريب القتال و0.2% إن كنت بعيد القتال، حتى 25%.',
    en: 'Ramps up Attack Speed and Crit chance rapidly in lane and skirmishes.',
  },
  'hexopticsc44': {
    ar: 'تزيد ضرباتك الأساسية ضررها كلما بعد الهدف، حتى 10% عند مسافة 500 أو أكثر.',
    en: 'Boosts attack range and damage at distance for long-range marksmen.',
  },
  'galeforce': {
    ar: 'عند التفعيل تندفع في اتجاه وتطلق ثلاث قذائف على العدو الأقل صحة قرب نهاية الاندفاع مع أولوية للأبطال، وتسبب القذائف معًا ضررًا جسديًا يتراوح بين 40 و125 بحسب المستوى و35% من قوة هجومك الإضافية.',
    en: 'Active dash lets immobile carries dodge lethal skillshots or finish kills.',
  },
  // --- AD Fighter / Assassin ---
  'trinityforce': {
    ar: 'بعد قدرة يلحق هجومك التالي ضررًا جسديًا إضافيًا يساوي 200% من قوة ضربتك الأساسية، ولا يتكرر التأثير قبل مرور 1.5 ثانية، وكل هجوم يمنحك 20 سرعة حركة لمدة ثانيتين.',
    en: 'All-in-one Spellblade core after every ability cast on Camille, Jax, and Vi.',
  },
  'blackcleaver': {
    ar: 'ضررك الجسدي يقلل درع البطل بنسبة 6% في كل طبقة حتى خمس طبقات، أي 30%، لمدة 6 ثوانٍ، ويمنحك 20 سرعة حركة إن كنت قريب القتال و10 إن كنت بعيد القتال، لمدة ثانيتين.',
    en: 'Shreds up to 24–30% enemy Armor for your whole team while giving HP & haste.',
  },
  'eclipse': {
    ar: 'إصابتان منفصلتان لبطل خلال ثانيتين تضيفان ضررًا جسديًا يساوي 8% للقريب و5% للبعيد من صحته القصوى، وتمنحانك درعًا لمدة ثانيتين قدره 150 للقريب و75 للبعيد مضافًا إليه 40% أو 20% من قوة هجومك الإضافية.',
    en: 'Two hits/spells in 2s deal 8% max HP melee / 5% ranged bonus physical damage + 2s shield (6s CD).',
  },
  'sunderedsky': {
    ar: 'أول ضربة أساسية على بطل يكون ضربة حرجة بقوة 160% ويعالجك بمقدار 90% من قوة ضربتك الأساسية في القتال القريب أو 45% في القتال البعيد، زائد 4% من صحتك الناقصة.',
    en: 'First hit on each champion guaranteed crits and heals — insane teamfight sustain.',
  },
  'deathsdance': {
    ar: 'يؤجل 30% للقريب و10% للبعيد من الضرر الجسدي والسحري بعد التخفيف لتتلقاه ضررًا حقيقيًا على 3 ثوانٍ.',
    en: 'Delays burst damage into a bleed and cleanses it on takedowns.',
  },
  'steraksgage': {
    ar: 'إذا كان ضرر سيخفض صحتك إلى ما دون 30% حصلت على حاجز متناقص يساوي 60% من صحتك الإضافية لمدة 4.5 ثانية، كل 90 ثانية.',
    en: 'Massive Lifeline shield pops when diving into 5 enemies.',
  },
  'titanichydra': {
    ar: 'هجماتك تلحق بالهدف ضررًا جسديًا إضافيًا يساوي 1% من صحتك القصوى في القتال القريب و0.5% في القتال البعيد، وتلحق بالأعداء خلفه ضررًا يساوي 3% أو 1.5%.',
    en: 'Converts bonus HP into AD and offers an AA-reset cleave for waveclear.',
  },
  'ravenoushydra': {
    ar: 'ضرباتك الأساسية تلحق ضررًا جسديًا بمن حول الهدف يساوي 40% من قوة هجومك إن كنت تقاتل من قرب و20% إن كنت تقاتل من بعيد، وتعالجك سرقة الحياة من هذا الضرر أيضًا.',
    en: 'Heavy AoE lifesteal cleave for pushing waves and sustaining in fights.',
  },
  'profanehydra': {
    ar: 'ضرباتك الأساسية تلحق ضررًا جسديًا بمن حول الهدف يساوي 40% من قوة هجومك إن كنت تقاتل من قرب و20% إن كنت تقاتل من بعيد.',
    en: '55 AD, 18 Lethality, 10 Haste: AoE Cleave + 80% AD active (10s CD) — no low-HP execute bonus anymore.',
  },
  'stridebreaker': {
    ar: 'هجماتك تلحق بالأعداء القريبين من الهدف ضررًا جسديًا يساوي 40% من قوة هجومك في القتال القريب و20% في القتال البعيد.',
    en: 'AoE slow + speed burst prevents enemies from kiting juggernauts.',
  },
  'goredrinker': {
    ar: 'عند التفعيل تسبب للأعداء القريبين ضررًا جسديًا يساوي 175% من قوة ضربتك الأساسية، وتعالج بمقدار 20% من قوة هجومك و10% من صحتك المفقودة عن كل بطل عدو تصيبه، ومدة الانتظار 12 ثانية.',
    en: 'Active slash heals massively based on nearby enemy champions hit.',
  },
  'spearofshojin': {
    ar: 'إلحاق الضرر بالقدرات يزيد ضرر قدراتك وتأثيراتك السلبية 3% لمدة 6 ثوانٍ، ويتراكم حتى أربع مرات أي 12%.',
    en: 'Amplifies basic ability damage and haste for spell-spamming bruisers.',
  },
  'guardianangel': {
    ar: 'إذا تلقيت ضررًا قاتلًا تجمدت 4 ثوانٍ لا يستطيع أحد إصابتك فيها، ثم عدت إلى الحياة بنسبة 50% من صحتك الأساسية، وهي صحة بطلك دون صحة الأدوات، وبطاقة سحرية كاملة.',
    en: 'Revives you on death — essential 4th/5th slot before game-deciding objectives.',
  },
  'mawofmalmortius': {
    ar: 'إذا كان ضرر سحري سيخفض صحتك دون 30% ظهر حاجز ضد الضرر السحري فقط مدة 3 ثوانٍ، قيمته 200 زائد 150% من قوة هجومك الإضافية إن كنت تقاتل من قرب.',
    en: 'Saves AD champs from AP burst with a magic shield + omnivamp.',
  },
  'youmuusghostblade': {
    ar: 'خارج القتال تزداد سرعتك 20 إن كنت قريب القتال و10 إن كنت بعيد القتال.',
    en: 'Unmatched roaming speed + Lethality for catching targets out of position.',
  },
  'duskbladeofdraktharr': {
    ar: 'أول ضربة أساسية ضد بطل تسبب 60 إلى 160 ضررًا جسديًا إضافيًا بحسب المستوى وتبطئه بنسبة 99% مدة 0.35 ثانية، ومدة الانتظار 10 ثوانٍ ويزول الانتظار عند قتل بطل أو المساعدة في قتله.',
    en: 'Bursts squishies out of stealth/untargetability on takedowns.',
  },
  'edgeofnight': {
    ar: 'يعود الحاجز بعد 40 ثانية دون ضرر من بطل، وأي ضرر من بطل يبدأ العد من جديد.',
    en: 'Spell shield blocks the first enemy CC spell when engaging.',
  },
  'serpentsfang': {
    ar: 'إلحاق الضرر ببطل يقلل لمدة 3 ثوانٍ الحواجز التي يحصل عليها بنسبة 50% للقتال القريب و35% للقتال البعيد، وعند أول إصابة يقلل الحواجز الحالية بالنسبة نفسها، ولا يؤثر في الحواجز السحرية وحدها.',
    en: 'Halves enemy shields — hard counter to enchanters and shield comps.',
  },
  'seryldasgrudge': {
    ar: 'يتجاهل ضررك الجسدي 35% من درع العدو.',
    en: 'Armor Pen + every ability slows enemies, making escape impossible.',
  },
  'chempunkchainsword': {
    ar: 'ضررك الجسدي يقلل علاج الأبطال بنسبة 40% لمدة 3 ثوانٍ ويتجدد مع كل ضربة.',
    en: 'Bruiser anti-heal option with HP and Ability Haste.',
  },
  'hullbreaker': {
    ar: 'كل ضربة أساسية على عدو تمنحك علامة تدوم 10 ثوانٍ حتى خمس علامات، وعند أربع علامات تلحق ضربتك التالية على بطل أو وحش كبير أو مبنى ضررًا جسديًا إضافيًا وتستهلك العلامات: إن كنت تقاتل من قرب فالضرر 120% من قوة ضربتك الأساسية زائد 5% من صحتك القصوى.',
    en: 'Turns split-pushers into unstoppable tower-melting threats.',
  },
  'overlordsbloodmail': {
    ar: 'تحصل على قوة هجوم إضافية تساوي 2.5% من صحتك الإضافية القادمة من الأدوات، فكلما كبر جسمك قوي ضربك.',
    en: 'Converts bonus HP into AD and ramps up damage at low health.',
  },
  // --- AP / Mages / Assassins ---
  'voidstaff': {
    ar: 'تتجاهل قدراتك 40% من مقاومة سحر العدو.',
    en: 'High % Magic Pen to keep bursting tanks and MR stackers.',
  },
  'cryptbloom': {
    ar: 'موت بطل أصبته خلال 3 ثوانٍ وأنت حي يطلق موجة من مكان موته تعالجك أنت والحلفاء الذين تصيبهم الموجة بمقدار 100 مضافًا إليه 20% من قوة قدرتك، وانتظارها 60 ثانية.',
    en: 'Magic Pen plus an AoE heal nova for your team on takedowns.',
  },
  'blackfiretorch': {
    ar: 'قدراتك المؤذية تحرق الهدف بضرر سحري إضافي مقداره 20 مضافًا إليه 2% من قوة قدرتك في الثانية لمدة 3 ثوانٍ، وكل بطل عدو أو وحش كبير مهم أو وحش كبير محترق يمنحك 4% قوة قدرة إضافية.',
    en: 'DoT burn that stacks bonus AP per burning enemy champion.',
  },
  'liandrystorment': {
    ar: 'قدراتك تحرق العدو بضرر سحري يساوي 2% من صحته القصوى كل ثانية مدة 3 ثوانٍ، فيؤذي أصحاب الصحة العالية أكثر.',
    en: '% max-HP burn melts frontline tanks over sustained fights.',
  },
  'riftmaker': {
    ar: 'في كل ثانية من قتال الأبطال يزداد ضررك 2% حتى 8%، وعند الحد الأقصى تحصل على علاج من الضرر بنسبة 10% للقتال القريب و6% للقتال البعيد، كما تتحول 2% من صحتك الإضافية إلى قوة قدرة.',
    en: 'Ramping damage + true damage + omnivamp for AP bruisers.',
  },
  'lichbane': {
    ar: 'بعد استخدام قدرة تصبح ضربتك الأساسية التالية خلال 10 ثوانٍ أسرع بنسبة 50% وتلحق ضررًا سحريًا إضافيًا قدره 75% من قوة ضربتك الأساسية زائد 45% من قوة قدرتك، ثم ينتظر التأثير 1.5 ثانية.',
    en: 'Empowers your next basic attack after any skill — core on Sylas, Fizz, and Ekko.',
  },
  'infinityorb': {
    ar: 'قدراتك وضرباتك المعززة تسبب ضررًا أكبر بنسبة 20% ضد الأعداء الذين تقل صحتهم عن 40% من صحتهم القصوى.',
    en: 'Abilities critically strike low-HP enemies for guaranteed finishes.',
  },
  'stormsurge': {
    ar: 'إذا ألحقت ببطل عدو ضررًا يساوي 25% من صحته القصوى خلال 2.5 ثانية وُضعت عليه علامة تنفجر بعد ثانيتين بضرر سحري يساوي 125 زائد 10% من قوة قدرتك، وإذا مات قبل الانفجار أصاب الضرر الأعداء القريبين.',
    en: 'Lightning burst triggers after heavy combo damage for instant assassin kills.',
  },
  'shadowflame': {
    ar: 'ضررك السحري والحقيقي ضد عدو تقل صحته عن 40% يزداد 20%.',
    en: 'Magic damage crits low-HP targets for devastating burst.',
  },
  'nashorstooth': {
    ar: 'كل ضربة أساسية تلحق ضررًا سحريًا إضافيًا قدره 15 زائد 15% من قوة قدرتك، وجنود أزير يطبقون هذا الضرر الإضافي بنسبة 67% من قيمته.',
    en: 'Attack Speed + AP on-hit synergy for Kayle, Azir, Diana, and Gwen.',
  },
  'morellonomicon': {
    ar: 'ضررك السحري على الأبطال يقلل العلاج الذي يتلقونه بنسبة 40% مدة 3 ثوانٍ، أي يضعف العلاج ولا يمنعه تمامًا.',
    en: 'Applies Grievous Wounds with magic damage vs healing comps.',
  },
  'bansheesveil': {
    ar: 'يعود الحاجز بعد 40 ثانية، ويبدأ العد من جديد عند تلقي ضرر من بطل.',
    en: 'Spell shield absorbs the first enemy ability/CC before engaging.',
  },
  'cosmicdrive': {
    ar: 'إصابة بطل بضرر سحري أو ضرر حقيقي تمنحك 20 سرعة حركة لمدة 4 ثوانٍ.',
    en: 'Heavy Ability Haste + Move Speed on ability hits for nonstop kiting.',
  },
  'rylaiscrystalscepter': {
    ar: 'قدراتك الملحقة للضرر تبطئ العدو 30% لمدة ثانية واحدة، ويتجدد الإبطاء مع كل ضرر متكرر أو مستمر.',
    en: 'Every ability slows enemies, locking them inside AoE zones.',
  },
  'rodofages': {
    ar: 'تمنح في البداية 45 قوة قدرة و350 صحة و500 طاقة سحرية، وكل 60 ثانية تزداد 3 قوة قدرة و10 صحة و30 طاقة سحرية، حتى عشر مرات، فتصل إلى 75 قوة قدرة و450 صحة و800 طاقة سحرية وتمنحك مستوى إضافيًا.',
    en: 'Scales over time with free HP, Mana, and AP for scaling mages.',
  },
  'seraphsembrace': {
    ar: 'تمنح 60 قوة قدرة و1200 طاقة سحرية و25 تسارع القدرات، وقوة قدرة إضافية تساوي 2% من طاقتك السحرية القصوى، وتستعيد 25% من الطاقة السحرية التي تنفقها.',
    en: 'Massive Mana pool + Lifeline shield for Kassadin, Ryze, and Cassiopeia.',
  },
  'malignance': {
    ar: 'حين تصيب قدرتك القصوى بطلًا عدوًا تحترق الأرض تحته مدة 3 ثوانٍ وتلحق بمن يقف فيها ضررًا سحريًا مجموعه 180 زائد 15% من قوة قدرتك، وتنخفض مقاومة السحر لديه بمقدار 10 ما دام واقفًا فيها.',
    en: 'Ultimate Haste + burning hatefog zone on Ultimate hits.',
  },
  'horizonfocus': {
    ar: 'إذا أصبت بطل عدو بقدرة من مسافة 600 أو أكثر ظهر مكانه لفريقك مدة 6 ثوانٍ، وظهر أبطال العدو ضمن 1400 وحدة منه مدة 3 ثوانٍ.',
    en: 'Reveals and amplifies damage against targets hit from long range or immobilized.',
  },
  'oceanidstrident': {
    ar: 'ضرر قدرتك ضد بطل يخفض الحواجز التي يحصل عليها مدة 3 ثوانٍ بنسبة أساسها 25% تزيد بمقدار يعادل 5% من قوة قدرتك الإضافية للقدرات الجماعية، بحد أقصى 45%.',
    en: 'AP shield-breaker — cuts enemy shields down with magic damage.',
  },
  'hextechrocketbelt': {
    ar: 'له زر يندفع بك 275 وحدة في الاتجاه الذي تختاره دون عبور الجدران، ويطلق صواريخ تلحق ضررًا سحريًا قدره 135 زائد 15% من قوة قدرتك، ويعمل مرة كل 50 ثانية.',
    en: 'Forward dash + missile burst for gap-closing engages.',
  },
  // --- Tanks & Supports ---
  'heartsteel': {
    ar: 'إذا بقيت قرب بطل عدو ضمن مسافة 700 وحدة مدة 3 ثوانٍ، ألحقت ضربتك التالية عليه ضررًا جسديًا إضافيًا قدره 70 زائد 6% من صحتك القصوى، وزادت صحتك القصوى دائمًا بنسبة 10% من ذلك الضرر الإضافي.',
    en: 'Proc charged hits on champions to stack permanent bonus HP all game.',
  },
  'sunfireaegis': {
    ar: 'بعد إلحاق الضرر أو تلقيه تحرق الأعداء القريبين 3 ثوانٍ بضرر سحري كل ثانية يساوي 20 زائد 1.5% من صحتك الإضافية، ويتجدد الحرق ما دمت تلحق الضرر أو تتلقاه.',
    en: 'Continuous AoE burn aura in close-range fights and waveclear.',
  },
  'hollowradiance': {
    ar: 'بعد أن تلحق ضررًا أو تتلقاه تحرق الأعداء القريبين مدة 3 ثوانٍ بضرر سحري كل ثانية قدره 15 زائد 1% من صحتك الإضافية، ويزيد إلى 125% من قيمته على الجنود والوحوش.',
    en: 'MR-focused Sunfire waveclear aura that explodes minions on death.',
  },
  'thornmail': {
    ar: 'عندما يضربك عدو بضربة أساسية يتلقى ضررًا سحريًا يساوي 20 زائد 10% من درعك الإضافي، ويقل علاجه 40% لمدة 3 ثوانٍ إذا كان بطلًا، ولا تشغّل القدرات وحدها هذا التأثير.',
    en: 'Reflects damage back at attackers and applies Grievous Wounds.',
  },
  'frozenheart': {
    ar: 'تمنحك 75 درعًا و400 طاقة سحرية و20 تسارع القدرات، والأبطال الأعداء ضمن مسافة 700 تنخفض سرعة هجومهم بنسبة 20% ما داموا قربك.',
    en: 'Passive aura slows nearby enemy Attack Speed — hard counter to ADCs.',
  },
  'randuinsomen': {
    ar: 'يقلل ضرر الضربات الحرجة الواقعة عليك بنسبة 30%.',
    en: 'Reduces incoming Critical Strike damage — best defense vs Crit carries.',
  },
  'forceofnature': {
    ar: 'الضرر السحري من الأبطال يمنحك طبقة حتى ثماني طبقات لمدة 7 ثوانٍ تتجدد مع استمرار الضرر، والتثبيت يمنح طبقتين إضافيتين، ولا تمنح القدرة نفسها أكثر من طبقة واحدة في الثانية.',
    en: 'Grants massive MR and Move Speed when soaking sustained magic damage.',
  },
  'spiritvisage': {
    ar: 'تزيد العلاج والحواجز التي تتلقاها بنسبة 25% سواء جاءت منك أو من حلفائك.',
    en: 'Amplifies all healing and shielding received by 25%.',
  },
  'warmogsarmor': {
    ar: 'تزيد صحتك الإضافية من الأدوات بنسبة 12%.',
    en: 'Rapidly regenerates health out of combat for infinite map pressure.',
  },
  'iceborngauntlet': {
    ar: 'بعد استخدام قدرة تلحق ضربتك الأساسية التالية خلال 10 ثوانٍ ضررًا جسديًا إضافيًا يساوي 150% من قوة ضربتك الأساسية، وتنشئ منطقة صقيع مدة ثانيتين تبطئ الأعداء فيها بنسبة 25% إن كنت تقاتل من قرب وبنسبة 12.5% إن كنت تقاتل من بعيد.',
    en: 'Creates an AoE slow field after abilities while boosting Armor.',
  },
  'amaranthstwinguard': {
    ar: 'تمنح 300 صحة و50 درعًا و50 مقاومة سحر، وكل ثانية قتال مع أبطال تمنحك طبقة حتى 5 طبقات.',
    en: 'Stacks massive bonus Armor, MR, and Tenacity during extended fights.',
  },
  'unendingdespair': {
    ar: 'كل 4 ثوانٍ أثناء قتال الأبطال تلحق بالأبطال الأعداء القريبين ضررًا سحريًا يساوي 3% من صحتك الإضافية، وتتعالج بمقدار 250% من الضرر الملحق.',
    en: 'Periodically drains HP from nearby champions to sustain frontliners.',
  },
  'zekesconvergence': {
    ar: 'استخدام القدرة القصوى يجهز عاصفة 5 ثوانٍ، فإذا اقتربت من بطل عدو ظهرت حولك 5 ثوانٍ تلحق 30 ضررًا سحريًا كل ثانية وتبطئ الأعداء داخلها 30%، ومدة الانتظار 45 ثانية.',
    en: 'Casting Ultimate triggers a slowing burn storm around you.',
  },
  'gargoylestoneplate': {
    ar: 'عند التفعيل تحصل على حاجز يمتص 100 و90% من صحتك الإضافية ويكبر حجمك، ويتناقص الحاجز مدة 2.5 ثانية، ومدة الانتظار 60 ثانية.',
    en: 'Grants a huge shield that scales with nearby enemy champions.',
  },
  'ardentcenser': {
    ar: 'علاج حليف أو منحه حاجزًا يمنحكما معًا 25% سرعة هجوم و20 ضررًا سحريًا إضافيًا مع كل ضربة لمدة 6 ثوانٍ.',
    en: 'Shielding/healing allies grants them Attack Speed and on-hit magic damage.',
  },
  'staffofflowingwaters': {
    ar: 'علاج حليف آخر أو منحه حاجزًا يقويك ويقويه مدة 6 ثوانٍ بمقدار 40 قوة قدرة و15 تسارع القدرات لكل منكما.',
    en: 'Buffs both you and healed/shielded allies with Ability Power and Haste.',
  },
  'redemption': {
    ar: 'عند التفعيل، وبعد 2.5 ثانية.',
    en: 'Long-range AoE heal beam turns teamfights and can be cast while dead.',
  },
  'locketoftheironsolari': {
    ar: 'له زر يمنحك والحلفاءَ القريبين منك حاجز حماية من 290 إلى 360 بحسب مستوى من يتلقاه، يتناقص بسرعة خلال 2.5 ثانية، ويعمل مرة كل 90 ثانية.',
    en: 'Instant AoE team shield to counter enemy burst combos.',
  },
  'mikaelsblessing': {
    ar: 'له زر تضغطه على نفسك أو على حليف فيحرر الهدف من التثبيت ويعالجه من 100 إلى 250 صحة بحسب مستوى الهدف، ويعمل مرة كل 120 ثانية.',
    en: 'Cleanses crowd control off your carry and heals them instantly.',
  },
  'imperialmandate': {
    ar: 'قدرات التثبيت التي توقف العدو في مكانه تحصل على 20 إضافية من تسارع القدرات فتعود أسرع، وإذا ثبّتَّ بطلًا عدوًا تلقى ضررًا أكبر بنسبة 7% من فريقك مدة 4 ثوانٍ.',
    en: 'Marks CC’d enemies so allies detonate them for bonus burst damage.',
  },
  'echoesofhelia': {
    ar: 'تجمع شحنات تساوي 30% من ضررك للأبطال قبل التخفيف، بحد أقصى من 80 إلى 250 حسب المستوى، وعلاج حليف أو منحه حاجزًا يستهلكها كلها ليمنحه علاجًا إضافيًا.',
    en: 'Converts poke stacks into extra healing and damage when shielding allies.',
  },
  'harmonicecho': {
    ar: 'علاج حليف أو منحه حاجزًا يمنح أقرب حليف آخر، وهو صاحب أقل نسبة صحة، مقدارًا يساوي 30% من العلاج أو 35% من الحاجز، وإذا لم يوجد حليف آخر قريب يحصل الحليف الأول على الزيادة.',
    en: 'Empowers your next heal or shield to bounce across nearby allies.',
  },
  // --- Boots & Tier 3 ---
  'platedsteelcaps': {
    ar: 'يقلل ضرر الضربات الأساسية الواقعة عليك بنسبة 10%، ولا يقلل ضرر القدرات بالطريقة نفسها.',
    en: 'Cuts incoming basic-attack damage — top early defense vs AD comps.',
  },
  'mercurystreads': {
    ar: 'يقلل مدة أغلب التثبيت والإبطاء الواقع عليك بنسبة 30%، لكنه لا يقلل الرفع في الهواء ولا التثبيت الكامل.',
    en: 'Tenacity + Magic Resist reduces crowd control duration dramatically.',
  },
  'berserkersgreaves': {
    ar: 'حذاء يمنحك 30% سرعة هجوم و45 سرعة حركة، وليس له تأثير خاص.',
    en: 'Best early Attack Speed spike for Marksmen and auto-attackers.',
  },
  'ionianbootsoflucidity': {
    ar: 'ليس فيه دفاع.',
    en: 'Cheap Ability Haste + Summoner Spell Haste for spellcasters & supports.',
  },
  'bootsofmana': {
    ar: 'ضرباتك وقدراتك النشطة تلحق 18 ضررًا حقيقيًا إضافيًا بالجنود، ومن لا طاقة سحرية له يحصل على 50% تجدد صحة أساسي بدل تجدد الطاقة السحرية.',
    en: 'Magic Pen + Mana Regen gives mages strong early lane pressure.',
  },
  'gluttonousgreaves': {
    ar: 'كل قتلة أو مساعدة على بطل تزيد العلاج بنسبة 0.6%، حتى يبلغ 7% بعد خمس قتلات أو مساعدات، و10% بعد عشر.',
    en: 'Omnivamp + AD keeps fighters and carries healthy through trades.',
  },
  'bootsofdynamism': {
    ar: 'يتجاهل ضررك الجسدي 10 من درع الهدف، ولا يمكنك شراء إلا حذاء واحد.',
    en: 'Flat Armor Pen + AD powers up early assassin roams.',
  },
  'spellslingersshoes': {
    ar: 'هي صورة الحذاء السحري بعد تطويره مجانًا عند إكمال مهمة المسار الأوسط، ولا تُباع وحدها.',
    en: 'Tier 3 upgrade from Boots of Mana with % Magic Penetration.',
  },
  'armoredadvance': {
    ar: 'ترقية حذاء مجانية بعد إتمام مهمة المسار الأوسط، تمنحك 35 درعًا و45 سرعة حركة وتقلل ضرر الهجمات عليك بنسبة 10%.',
    en: 'Tier 3 Plated Steelcaps upgrade granting a physical damage shield.',
  },
  'chainlacedcrushers': {
    ar: 'بعد ضرر سحري من بطل تحصل على درع سحري من 100 إلى 200 حسب المستوى مضافًا إليه 8% من صحتك الإضافية لمدة 5 ثوانٍ، وانتظاره 15 ثانية.',
    en: 'Tier 3 Mercury’s Treads upgrade with a reactive magic shield.',
  },
  'gunmetalgreaves': {
    ar: 'يمنح 45% سرعة هجوم و45 سرعة حركة و5% سرقة حياة، أي تستعيد صحة من ضرر ضرباتك الأساسية.',
    en: 'Tier 3 Berserker’s upgrade boosting Attack Speed and Lifesteal.',
  },
  'crimsonlucidity': {
    ar: 'مساعدة حليف أو إصابة بطل بقدرة أو استخدام تعويذة تمنحك سرعة حركة 10% للقريب و8% للبعيد لمدة 4 ثوانٍ، مرة واحدة لكل إلقاء.',
    en: 'Tier 3 Ionian upgrade maximizing Ability Haste and Mana Regen.',
  },
  'immortaltreads': {
    ar: 'ترقية حذاء تمنح 45 سرعة حركة وقوة تناسب بطلك: 12 قوة هجوم أو 20 قوة قدرة بحسب الأقوى عندك، و5% علاجًا من كل ضرر تلحقه، تزيد نسبته 0.5% عند كل قتل أو مساعدة حتى 5% إضافية.',
    en: 'Tier 3 Gluttonous Greaves upgrade for sustained bruiser fighting.',
  },
  'armorcrusherboots': {
    ar: 'ترقية حذاء تمنح 45 سرعة حركة و20 قوة هجوم و10 اختراق درع ثابتًا و6% اختراق درع، وخارج القتال تزيد سرعة حركتك بمقدار 20 زيادة على سرعة الحذاء.',
    en: 'Tier 3 Dynamism upgrade adding % Armor Pen for burst finishers.',
  },
  // --- Additional LoL PC 16.24 & Wild Rift 7.3h Items ---
  'sorcerersshoes': {
    ar: 'تتجاهل قدراتك 12 من مقاومة سحر العدو.',
    en: 'Core Magic Pen boots spiking mage and AP assassin burst early.',
  },
  'bootsofswiftness': {
    ar: 'ترقيته الكبيرة ترفع سرعة الحركة إلى 65 وتمنح قوة تناسب بطلك تساوي 5% من سرعة حركتك.',
    en: 'Highest base Move Speed + Slow Resist for Jhin, Bard, Senna, and Hecarim.',
  },
  'symbioticsoles': {
    ar: 'تمنحك عودة أسرع إلى القاعدة وتتطور بعد المشي لمسافة محددة إلى حركة أسرع خارج القتال.',
    en: 'Empowered fast Recall and evolves into Synchronized Souls for map roaming.',
  },
  'synchronizedsouls': {
    ar: 'تمنحك سرعة حركة عالية خارج القتال مع عودة سريعة إلى القاعدة للتنقل بين المسارات.',
    en: 'Massive out-of-combat Move Speed + fast Recall for roaming supports.',
  },
  'zephyr': {
    ar: 'كل ضربة أساسية تزيد سرعة حركتك بمقدار 5% مدة 6 ثوانٍ، وتتراكم الزيادة حتى 25%.',
    en: 'Late-game Berserker’s Greaves upgrade with Attack Speed, MS, and Slow Resist.',
  },
  'swiftmarch': {
    ar: 'يقلل فاعلية الإبطاء عليك 25%، ويحوّل 5% من سرعة حركتك إلى قوة تناسب بطلك بحسب بطلك.',
    en: 'Upgraded Swiftness boots converting Move Speed into adaptive offensive power.',
  },
  'abyssalmask': {
    ar: 'الأبطال الأعداء القريبون منك ضمن مسافة 700 يتلقون ضرر سحري أكبر بنسبة 12% من كل المصادر.',
    en: 'Not MR shred — nearby enemies take +12% magic damage from all sources while you stay close.',
  },
  'archangelsstaff': {
    ar: 'تتحول 1% من طاقتك السحرية الإضافية إلى قوة قدرة.',
    en: 'Grants AP equal to 1% bonus Mana; stacks on spell hits up to 360 Mana to transform into Seraph’s Embrace.',
  },
  'manamune': {
    ar: 'كل ضربة أساسية أو قدرة تصيب تزيد طاقتك السحرية القصوى بمقدار 3، وتتضاعف الزيادة إلى 6 عند إصابة بطل عدو، بحد أربع شحنات كل 8 ثوانٍ.',
    en: 'Stacks Mana and evolves into Muramana for huge spell & on-hit AD damage.',
  },
  'muramana': {
    ar: 'تحصل على قوة هجوم تساوي 2% من طاقتك السحرية القصوى وتسترد 15% من الطاقة السحرية المنفقة، وتسبب الضربات الأساسية ضررًا جسديًا إضافيًا يساوي 1.5% من طاقتك السحرية القصوى.',
    en: 'Adds heavy Shock bonus damage to attacks & abilities scaling off max Mana.',
  },
  'wintersapproach': {
    ar: 'إصابة الهجمات والقدرات تزيد الطاقة السحرية القصوى بمقدار 3، وتتضاعف إلى 6 ضد بطل.',
    en: 'Tank Tear item that evolves into Fimbulwinter for constant CC shields.',
  },
  'fimbulwinter': {
    ar: 'إبطاء بطل عدو أو تثبيته تمنحك حاجزًا مدة 3 ثوانٍ يمتص 120 و4.5% من طاقتك السحرية القصوى، ويزيد بنسبة 80% إذا كان أكثر من بطل عدو قريبًا.',
    en: 'Grants a shield whenever you slow or immobilize enemies — huge on tanky CC champs.',
  },
  'axiomarc': {
    ar: 'إسقاط بطل خلال 3 ثوانٍ من إصابته يعيد إليك 10% من مدة الانتظار الكاملة لقدرتك القصوى مضافًا إليها 0.25% عن كل اختراق الدرع الثابت، أي 14.5% بهذه الأداة وحدها.',
    en: 'Takedowns within 3s refund 10% + 0.25% per Lethality of your Ultimate total cooldown.',
  },
  'hubris': {
    ar: 'إذا مات بطل أصابته خلال 3 ثوانٍ، زادت قوة هجومك مدة 90 ثانية: بمقدار 15 زائد 3 عن كل بطل قتلته في المباراة إن كنت تقاتل من قرب، وبمقدار 10 زائد 2 عن كل بطل قتلته إن كنت تقاتل من بعيد.',
    en: 'Grants stacking bonus AD after champion takedowns for massive snowballing.',
  },
  'opportunity': {
    ar: 'تمنحك اختراقًا قاتلًا إضافيًا عند بدء القتال وسرعة حركة كبيرة بعد إسقاط بطل.',
    en: 'Bonus Lethality on engage plus burst Move Speed after scoring a takedown.',
  },
  'voltaiccyclosword': {
    ar: 'إلحاق الضرر ببطل بقدرة يشغّل الشحنة إن كانت جاهزة، وهجومك المشحون يلحق ضررًا جسديًا إضافيًا يساوي 8% من صحة الهدف الحالية في القتال القريب و6% في القتال البعيد.',
    en: 'Energized attack applies a massive 99% slow so combos never miss.',
  },
  'umbralglaive': {
    ar: 'بعد ثانية من عدم رؤية الأعداء لك يلحق هجومك التالي ببطل ضررًا حقيقيًا إضافيًا يساوي 50 زائد 150% من اختراقك الثابت.',
    en: 'Automatically reveals and one-shots enemy wards for total vision dominance.',
  },
  'experimentalhexplate': {
    ar: 'بعد استخدام قدرتك القصوى تحصل لمدة 8 ثوانٍ على سرعة هجوم 50% للقريب و25% للبعيد وسرعة حركة 20% للقريب و10% للبعيد، ومدة انتظار التأثير 30 ثانية.',
    en: 'Ultimate Haste + huge Attack & Move Speed burst right when you press R.',
  },
  'deadmansplate': {
    ar: 'الحركة تبني شحنًا يمنحك حتى 20 سرعة حركة، وضربتك الأساسية التالية تفرغه في صورة ضرر جسدي إضافي يصل عند الشحن الكامل إلى 40 مضافًا إليه 100% من قوة ضربتك الأساسية، ولا تبطئ الضربة العدو.',
    en: 'Builds Move Speed momentum for catches and opens with a slowing heavy hit.',
  },
  'kaenicrookern': {
    ar: 'بعد 15 ثانية دون تلقي ضرر سحري يظهر حاجز يساوي 15% من صحتك القصوى، يحميك من الضرر السحري فقط ويبقى حتى ينكسر.',
    en: 'Massive regenerating Magic Shield out of combat — hard counter to AP poke.',
  },
  'jakshotheprotean': {
    ar: 'بعد 5 ثوانٍ من قتال الأبطال يزيد الدرع الجسدي ومقاومة السحر الإضافيان القادمان من الأدوات والرونات بنسبة 30% حتى نهاية القتال، ولا يزيد الأساسيان الخاصان ببطلك.',
    en: 'Stacks Armor & MR every second in combat and amplifies bonus resists by 30%.',
  },
  'knightsvow': {
    ar: 'تختار حليفًا تحميه، واختيار حليف جديد يحتاج 60 ثانية.',
    en: 'Links to your carry, redirecting part of their incoming damage onto you.',
  },
  'shurelyasbattlesong': {
    ar: 'التفعيل يمنحك والحلفاء القريبين 30% سرعة حركة لمدة 4 ثوانٍ، ومدة الانتظار 75 ثانية.',
    en: 'Active team-wide Move Speed burst for fast engages or disengages.',
  },
  'moonstonerenewer': {
    ar: 'حين تعالج حليفًا أو تمنحه حاجزًا تنتقل نسخة أضعف إلى حليف آخر قريب، لا إليك أنت: العلاج الإضافي 30% من علاجك، والحاجز الإضافي 35% من حاجزك.',
    en: 'Chains every heal or shield onto a nearby ally for double teamfight sustain.',
  },
  'dawncore': {
    ar: 'كل 100% تجديد طاقة سحرية أساسي لديك، بما فيه تجديد هذه الأداة نفسها، يمنحك 2% قوة علاج وحواجز و15 قوة قدرة إضافية.',
    en: 'Capstone enchanter item converting Mana Regen into massive Heal/Shield Power and AP.',
  },
  'staffofflowingwater': {
    ar: 'علاج حليف أو منحه حاجزًا يمنحكما 40 قوة قدرة و15 تسارع القدرات لمدة 6 ثوانٍ.',
    en: 'Empowers healed/shielded allies with bonus Ability Power and Move Speed.',
  },
  'mejaisoulstealer': {
    ar: 'كل قتلة تمنحك 4 نقاط وكل مساعدة نقطتين، وكل نقطة تزيد قوة قدرتك بمقدار 5، حتى 25 نقطة.',
    en: 'High-risk, high-reward Glory stacks grant massive cheap AP when ahead.',
  },
  'mejaissoulstealer': {
    ar: 'كل قتلة تمنحك 4 نقاط وكل مساعدة نقطتين، وكل نقطة تزيد قوة قدرتك بمقدار 5، حتى 25 نقطة.',
    en: 'High-risk, high-reward Glory stacks grant massive cheap AP when ahead.',
  },
  'ludenscompanion': {
    ar: 'حين تصيب قدرتك عدوًا تنطلق 6 شرارات تلحق ضررًا سحريًا إضافيًا قدره 75 زائد 5% من قوة قدرتك بالهدف ومن حوله، ويعمل التأثير مرة كل 12 ثانية.',
    en: 'Loads up to 6 Shot charges that burst enemies on ability hits.',
  },
  'bloodletterscurse': {
    ar: 'الضرر السحري من قدراتك أو تأثيراتك يقلل مقاومة سحر البطل بنسبة 7.5% في كل طبقة حتى أربع طبقات، أي 30%، لمدة 6 ثوانٍ.',
    en: 'Shreds enemy Magic Resist per ability hit for sustained AP fighters.',
  },
  'mercurialscimitar': {
    ar: 'له زر يحررك من التثبيت والتحكم الذي يمنعك من الحركة، ويمنحك 50% سرعة حركة إضافية ويجعلك تعبر الجنود والأبطال دون تعطل مدة ثانيتين، ويعمل مرة كل 90 ثانية، لكنه لا يحررك من الرفع في الهواء.',
    en: 'Cleanses all crowd control instantly while giving AD, MR, and Lifesteal.',
  },
  'witsend': {
    ar: 'كل ضربة أساسية يلحق 45 ضررًا سحريًا إضافيًا، ولا تمنح قوة هجوم مباشرة.',
    en: 'Attack Speed + Magic Resist + Tenacity + on-hit magic damage vs AP threats.',
  },
  'navoriflickerblade': {
    ar: 'كل ضربة أساسية تقلل مدة انتظار قدراتك الأساسية بنسبة 15% من الوقت المتبقي، فتعود قدراتك أسرع وأنت تضرب، ولا يشمل ذلك قدرتك القصوى.',
    en: 'Basic attacks refund 15% remaining basic cooldowns for nonstop spell uptime.',
  },
  'hextechgunblade': {
    ar: 'له زر يطلق صاعقة على بطل عدو ضمن مدى 700، تلحق ضررًا سحريًا من 175 إلى 253 بحسب مستواك زائد 30% من قوة قدرتك، وتبطئه بنسبة 25% مدة 1.5 ثانية، وتعمل مرة كل 60 ثانية.',
    en: 'Hybrid AD/AP + Omnivamp with an instant slowing lightning active.',
  },
  'crownoftheshatteredqueen': {
    ar: 'أداة الحلبة: تمنحك حماية تقلل ضرر الأبطال القادم عند بدء الاشتباك لصد الهجمات المفاجئة.',
    en: 'Safeguard shield massively reduces incoming burst right as assassins engage.',
  },
  'duskanddawn': {
    ar: 'ضربتك الأساسية التالية خلال 10 ثوانٍ بعد قدرة تضيف ضرر سحري يساوي 75% من قوة ضربتك الأساسية و10% من قوة قدرتك، وتعالجك بنسبة 10% من قوة قدرتك و3% من صحتك الإضافية.',
    en: 'Empowered Spellblade triggers on-hit effects twice after casting abilities.',
  },
  'fiendhunterbolts': {
    ar: 'بعد قدرتك القصوى تحصل أول ثلاث ضربات أساسية خلال 8 ثوانٍ على 50% سرعة هجوم وتكون ضربات حرجة مضمونة بقوة 80% من الحرج العادي، وإن كانت ضربة حرجة طبيعية أضافت ضررًا حقيقيًا يساوي 15% من ضرر الضربة قبل التخفيف.',
    en: 'Unleashes rapid critical hits and Attack Speed right after casting Ultimate.',
  },
  'endlesshunger': {
    ar: 'تسارع قدرتك يساوي 5 مضافًا إليه 13% للقريب و10% للبعيد من قوة هجومك الإضافية.',
    en: 'Grants strong Omnivamp, Ability Haste, and scaling AD for prolonged brawls.',
  },
  'dreammaker': {
    ar: 'كل 8 ثوانٍ تحصل على فقاعتين تنتقلان إلى حليف تعالجه أو تمنحه حاجزًا لمدة 3 ثوانٍ: الزرقاء تقلل الضرر التالي من مصادر غير الجنود بمقدار 50 إلى 194 حسب مستواك، والبنفسجية تضيف 40 إلى 160 ضرر سحري إلى ضرره التالي وتنخفض إلى الثلث إذا كان الضرر ضرر منطقة ضد غير الأبطال.',
    en: 'Support upgrade blowing Dream Bubbles that boost ally damage and reduce damage taken.',
  },
  'bloodsong': {
    ar: 'ضربتك الأساسية بعد قدرة تضيف ضررًا جسديًا يساوي 100% من قوة ضربتك الأساسية، والبطل المصاب يتلقى ضررًا أكبر بنسبة 8% للقريب و5% للبعيد لمدة 4 ثوانٍ.',
    en: 'Support Spellblade upgrade amplifying all allied damage against the marked target.',
  },
  'celestialopposition': {
    ar: 'عند تلقي ضرر من بطل يقل ضرر الأبطال عليك بنسبة 35% للقريب و25% للبعيد لمدة ثانيتين، ثم يبطأ الأعداء القريبون بنسبة 50% لمدة 1.5 ثانية.',
    en: 'Defensive support upgrade absorbing initial burst and slowing nearby divers.',
  },
  'solsticesleigh': {
    ar: 'إبطاء بطل عدو أو تثبيته قرب حليف يعيد لك وللحليف الأكثر إصابة قربك 50 إلى 230 صحة بحسب مستواك ويمنحكما 20% سرعة حركة متناقصة لمدة 2.5 ثانية، كل 30 ثانية.',
    en: 'Immobilizing enemies grants bonus HP and Move Speed to you and an ally.',
  },
  'zazzaksrealmspike': {
    ar: 'إلحاق ضرر قدرة ببطل يحدث انفجارًا بعد 0.5 ثانية يلحق ضررًا سحريًا يساوي 10 زائد 15% من قوة قدرتك زائد 3% من الصحة القصوى لكل هدف، بحد أقصى 300 ضد الوحوش، كل 10 ثوانٍ.',
    en: 'Mage support upgrade adding %HP Void explosions on ability hits.',
  },
  'divinesunderer': {
    ar: 'ضربتك الأساسية التالية خلال 10 ثوانٍ بعد قدرة تلحق ضررًا جسديًا إضافيًا يساوي 10% من صحة الهدف القصوى إن كنت تقاتل من قرب و7% إن كنت تقاتل من بعيد، وتعالجك بنسبة 6% أو 2.5% من صحة الهدف القصوى على الترتيب إن كان الهدف بطلًا.',
    en: 'Spellblade deals % max-HP damage and heals you — destroys heavy tanks.',
  },
  'dawnshroud': {
    ar: 'وحين تثبت بطلًا أو تُثبت وأنت داخل 400 وحدة من بطل عدو، يُكشف الأبطال القريبون لفريقك لمدة 3 ثوانٍ.',
    en: 'Immobilizing enemies bursts magic damage around you and reveals nearby stealth.',
  },
  'diademofsongs': {
    ar: 'ما دمت أنت في قتال، أو كان حليف عالجته أو منحته حاجزًا في قتال خلال آخر 3 ثوانٍ، تعالج كل ثانية أقرب حليف، وهو صاحب أقل صحة ضمن 800 وحدة بمقدار 0.8% من طاقتك السحرية القصوى.',
    en: 'Charges harmony stacks to automatically heal the lowest-HP nearby ally.',
  },
  'radiantvirtue': {
    ar: 'استخدام القدرة القصوى يزيد صحتك القصوى 10% مدة 6 ثوانٍ، ويعالجك ويعالج الأبطال الحلفاء ضمن 1200 وحدة بمقدار 2% من صحتك القصوى كل ثانية.',
    en: 'Pressing Ultimate boosts your max HP and radiates healing pulses to allies.',
  },
  'mantleofthetwelfthhour': {
    ar: 'عند انخفاض صحتك إلى أقل من 30%، تحصل مدة 5 ثوانٍ على 200 إلى 300 صحة إضافية بحسب المستوى.',
    en: 'Emergency Lifeline heals you and grants Move Speed + Tenacity when low.',
  },
  'yordletrap': {
    ar: 'إبطاء بطل عدو أو تثبيته يقويك مدة 8 ثوانٍ لمن يقاتل من قرب و4 ثوانٍ لمن يقاتل من بعيد، فتزيد سرعة حركتك بمقدار 20.',
    en: 'Displacing enemies shreds their resistances and grants bonus takedown gold.',
  },
  'blackmistscythe': {
    ar: 'هي الصورة النهائية لأداة دعم الضرر، وتأتي تلقائيًا بعد إتمام مهمتها ولا تُشترى منفصلة، وسعر 500 هو سعر الأداة الأصلية.',
    en: 'Poke/AD support quest item generating gold and vision wards.',
  },
  'bulwarkofthemountain': {
    ar: 'هي الصورة النهائية لأداة دعم المدرع، وتأتي تلقائيًا بعد إتمام مهمتها ولا تُشترى منفصلة، وسعر 500 هو سعر الأداة الأصلية.',
    en: 'Tank support quest item sharing minion gold with your ADC and granting wards.',
  },
  'bastionbreaker': {
    ar: 'ضرر قدرتك التالي لبطل أو وحش كبير مهم يضيف ضررًا حقيقيًا 40 للقريب و20 للبعيد مضافًا إليه 1.5 أو 0.75 عن كل اختراق الدرع الثابت، وانتظاره 20 ثانية.',
    en: 'Amplifies siege pressure against structures and shielded frontliners.',
  },
  'actualizer': {
    ar: 'عند التفعيل لمدة 8 ثوانٍ تتضاعف تكلفة قدراتك، ويزيد ضررها وعلاجها وحواجزها بنسبة 15% وتزيد 0.5% عن كل 100 طاقة سحرية إضافية.',
    en: 'Boosts ability cycling and spell scaling in extended engagements.',
  },
  'bandlepipes': {
    ar: 'إبطاء بطل أو تثبيته يمنحك 20 سرعة حركة، ويمنحك والحلفاءَ القريبين سرعة هجوم 30% إن كنت قريب القتال و20% إن كنت بعيد القتال، لمدة 8 ثوانٍ للقريب و4 ثوانٍ للبعيد.',
    en: 'Enhances teamfight utility and aura buffs around engage supports.',
  },
  'whisperingcirclet': {
    ar: 'إصابة القدرات تزيد الطاقة السحرية القصوى 4، وتتضاعف إلى 8 ضد بطل.',
    en: 'Steady Mana and sustain component for lane stability.',
  },
  'guardiansblade': {
    ar: 'تمنح 30 من قوة الهجوم، و150 من الصحة، و15 من تسارع القدرات، فتعود قدراتك أسرع.',
    en: 'Cost-efficient ARAM bruiser starter with AD, HP, and Ability Haste.',
  },
  'guardianshammer': {
    ar: 'تمنح 25 من قوة الهجوم، و150 من الصحة، و5% من سرقة الحياة، أي إنك تستعيد صحة بنسبة من ضرر ضرباتك الأساسية.',
    en: 'ARAM marksman starter with Life Steal, Health, and Attack Damage.',
  },
  'guardianshorn': {
    ar: 'تمنح 150 من الصحة، وتعيد إليك 20 من الصحة كل 5 ثوانٍ، وتحجب 15 من ضرر ضربات الأبطال الأعداء وقدراتهم في كل مرة، وتكون فاعلية الحجب ربع قيمتها فقط ضد الضرر المستمر عبر الزمن.',
    en: 'Best ARAM tank starter — flat damage block against poke and basic attacks.',
  },
  'guardiansorb': {
    ar: 'تمنح 50 من قوة القدرة و150 من الصحة، وتعيد إليك 10 من الطاقة السحرية كل 5 ثوانٍ، فإن كان بطلك لا يستعمل الطاقة السحرية أعادت إليك 15 من الصحة بدلًا منها.',
    en: 'ARAM mage starter providing AP, Health, and constant Mana/HP regen.',
  },
  'trailblazer': {
    ar: 'تترك خلفك مسارًا يزيد سرعة حركة الحلفاء خلفك وتبطئ الخصم عند أول ضربة.',
    en: 'Leaves a Move Speed trail for allies and slows your first target on hit.',
  },
  'atmasreckoning': {
    ar: 'تزيد فرصة ضربتك الحرجة بمقدار يتراوح بين صفر و30% بحسب صحتك الإضافية، فكلما زادت صحتك من الأدوات زادت فرصة ضربتك الحرجة.',
    en: 'Arena/Mayhem item converting Bonus HP into massive Critical Strike chance.',
  },
  'cloakofstarrynight': {
    ar: 'أداة الحلبة: تزيد مقاومتك السحرية الكلية وتقلل الضرر الذي يصلك من غير الضربات الأساسية.',
    en: 'Arena/Mayhem defensive cloak reducing non-basic damage and magic burst.',
  },
  'cruelty': {
    ar: 'أداة الحلبة: شل حركة بطل أو تقييده يستدعي مذنبًا يلحق ضررًا سحريًا بالأعداء في المنطقة.',
    en: 'Calls down a comet strike whenever you immobilize an enemy champion.',
  },
  'demonkingscrown': {
    ar: 'أداة الحلبة: تزيد كل إحصاءاتك بنسبتها الأساسية مع كل جولة تفوز بها وتنقص مع الخسارة.',
    en: 'Amplifies all your stats per round win in Arena for snowball dominance.',
  },
  'flesheater': {
    ar: 'أداة الحلبة: تضعف دروع العدو ومقاومته السحرية مع كل ضرر وتشفيك أنت وحليفك عند القتل.',
    en: 'Shreds nearby resistances and bursts AoE healing on takedowns.',
  },
  'gamblersblade': {
    ar: 'أداة الحلبة: تخزن ذهبًا إضافيًا أثناء القتال وتحوله لك عند الفوز بالجولة.',
    en: 'Generates bonus gold on-hit against champions to accelerate your build.',
  },
  'immortalpath': {
    ar: 'يمنح 45 سرعة حركة ويعالجك بنسبة 4% من كل ضرر تلحقه، وتزيد النسبة مع القتلات والمساعدات حتى 10% بعد عشر.',
    en: 'Sustain and defensive scaling tool for extended skirmishes.',
  },
  'protoplasmharness': {
    ar: 'إذا كان ضرر سيخفض صحتك دون 30% حصلت على صحة قصوى إضافية مؤقتة من 100 إلى 300 بحسب مستواك مدة 5 ثوانٍ، وشفيت خلالها من 100 إلى 400 بحسب مستواك زائد 175% من درعك الجسدي الإضافي و175% من مقاومة السحر الإضافية لديك.',
    en: 'Massive HP and Lifeline defensive safety for frontline divers.',
  },
  'shieldofmoltenstone': {
    ar: 'أداة الحلبة: تزيد دروعك الكلية وتمنحك فرصة لصد الضربات الأساسية بحسب مجموع دروعك.',
    en: 'Grants Attack Block chance and Armor scaling in Arena.',
  },
  'swordofblossomingdawn': {
    ar: 'تزيد سرعة هجومك بمقدار 1.2% مقابل كل 1% من قوة العلاج والحواجز لديك.',
    en: 'Basic attacks heal the lowest-HP ally, scaling with Attack Speed and Heal Power.',
  },
  'swordofthedivine': {
    ar: 'كل ضربة حرجة تلحق ضررًا حرجًا إضافيًا عشوائيًا يصل في حده الأعلى إلى 50% من فرصة ضربتك الحرجة.',
    en: 'Guarantees massive Critical Strikes for instant burst windows.',
  },
  'veigarstalismanofascension': {
    ar: 'لا تمنح أي أرقام، ولا يمكن بيعها بعد شرائها.',
    en: 'Ramps Ability Power infinitely across rounds and levels.',
  },
  // --- Basic, Starter & Component Items ---
  'doransblade': {
    ar: 'أداة بداية تمنحك 10 قوة هجوم و80 صحة وعلاج يساوي 2.5% من كل ضرر تحدثه.',
    en: 'Best AD lane starter for early trades, HP, and sustain.',
  },
  'doransring': {
    ar: 'أداة بداية تمنحك 18 قوة قدرة و90 صحة وتعيد إليك طاقة سحرية واحدة في الثانية، واثنتين من الطاقة السحرية في الثانية لمدة 5 ثوانٍ بعد إصابة بطل.',
    en: 'Core mage starter providing AP, HP, and lane Mana regen.',
  },
  'doransshield': {
    ar: 'بعد ضرر من بطل تشفى على 8 ثوانٍ بمقدار يزيد كلما نقصت صحتك، وحدّه الأقصى 40 إن كنت قريب القتال و30 إن كنت بعيد القتال، وضرباتك الأساسية تسبب ضررًا جسديًا إضافيًا قدره 5 للجنود.',
    en: 'Anti-poke starter regenerating HP after taking champion damage.',
  },
  'darkseal': {
    ar: 'القتلة تمنحك نقطتين والمساعدة نقطة، وكل نقطة تمنحك 4 قوة قدرة حتى عشر نقاط، أي 40 كحد أقصى، وعند الموت تخسر خمس نقاط وتبقى النقاط عند التطوير إلى صورته الكاملة.',
    en: 'Snowball AP starter stacking Glory on takedowns into Mejai’s.',
  },
  'cull': {
    ar: 'كل ضربة أساسية تعيد إليك 3 صحة.',
    en: 'Scaling farm starter granting bonus gold per minion and +350g at 100 CS.',
  },
  'longsword': {
    ar: 'قطعة بسيطة تمنح 10 قوة هجوم، وليس لها تأثير آخر، وهي خطوة لبناء أداة أكبر.',
    en: 'Cheap early AD component building into almost every physical item.',
  },
  'pickaxe': {
    ar: 'قطعة متوسطة تمنح 25 قوة هجوم، وليس لها تأثير آخر، وتدخل في أدوات كثيرة للضرر الجسدي والضربة الحرجة.',
    en: 'Mid-tier AD component building into Infinity Edge and crit cores.',
  },
  'bfsword': {
    ar: 'قطعة كبيرة تمنحك 40 قوة هجوم فقط، وليس لها تأثير خاص.',
    en: 'Huge single-slot AD spike for dominating lane trades.',
  },
  'dagger': {
    ar: 'قطعة صغيرة تمنحك 10% سرعة هجوم فقط، وليس لها تأثير خاص.',
    en: 'Basic Attack Speed component building into Berserker’s and carry items.',
  },
  'recurvebow': {
    ar: 'كل ضربة أساسية يلحق 15 ضررًا جسديًا إضافيًا.',
    en: 'On-hit + Attack Speed component for BotRK, Kraken, and Terminus.',
  },
  'cloakofagility': {
    ar: 'قطعة تمنحك 15% فرصة ضربة حرجة، والضربة الحرجة العادية تسبب 200% من ضرر الضربة الأساسية.',
    en: 'Pure Crit Chance component for finishing core Crit items.',
  },
  'zeal': {
    ar: 'تمنح 15% سرعة هجوم و15% فرصة ضربة حرجة و4% سرعة حركة، وليس لها تأثير آخر.',
    en: 'Attack Speed + Crit + Move Speed bridge component for marksmen.',
  },
  'noonquiver': {
    ar: 'قطعة تمنح 15 قوة هجوم و20% فرصة ضربة حرجة، وليس لها تأثير آخر، فلا تساعد على قتل الجنود ولا تمنح سرعة حركة.',
    en: 'Smooth lane farming & carry component for marksman spikes.',
  },
  'vampiricscepter': {
    ar: 'تمنح 15 قوة هجوم و7% علاجًا من ضرر الهجمات الأساسية، فتستعيد صحة أثناء ضرب الجنود أو الأعداء، وليس لها تأثير آخر.',
    en: 'Early Lifesteal component for sustaining through lane poke.',
  },
  'serrateddirk': {
    ar: 'تمنح 20 قوة هجوم و10 اختراقًا ثابتًا، أي تتجاهل هجماتك وقدراتك الجسدية 10 من درع العدو.',
    en: 'Massive early Lethality spike for assassins on first back.',
  },
  'sheen': {
    ar: 'بعد استخدام قدرة يلحق ضربتك الأساسية التالي ضررًا جسديًا إضافيًا يساوي 100% من قوة ضربتك الأساسية إذا ضربت خلال 10 ثوانٍ، ثم ينتظر التأثير 1.5 ثانية.',
    en: 'Spellblade proc after casting abilities — first-back spike for Sheen users.',
  },
  'phage': {
    ar: 'كلما هاجمت حصلت على 20 سرعة حركة إضافية إن كنت قريب القتال و10 إن كنت بعيد القتال، مدة ثانيتين، تساعدك على مطاردة العدو أو التراجع وأنت تضرب، وليست سرعة دائمة خارج القتال.',
    en: 'Grants HP, AD, and Move Speed on-hit for bruiser sticking power.',
  },
  'tiamat': {
    ar: 'هجماتك تلحق بالأعداء القريبين من الهدف ضررًا جسديًا يساوي 40% من قوة هجومك في القتال القريب و20% في القتال البعيد، والتفعيل يلحق بالأعداء حولك ضررًا يساوي 75% من قوة هجومك كل 10 ثوانٍ.',
    en: 'AoE cleave active for fast waveclear and AA-reset trades.',
  },
  'executionerscalling': {
    ar: 'ضررك الجسدي يقلل علاج الأبطال بنسبة 40% لمدة 3 ثوانٍ ويتجدد مع استمرار الضرب.',
    en: 'Cheap early AD Grievous Wounds — buy early against heavy healers.',
  },
  'lastwhisper': {
    ar: 'تجعل ضررك الجسدي يتجاهل 18% من الدرع الجسدي للعدو.',
    en: 'Early Armor Pen component upgrading into LDR or Mortal Reminder.',
  },
  'hexdrinker': {
    ar: 'إذا كان ضرر سحري سيخفض صحتك دون 30% من صحتك القصوى، ظهر حاجز يحميك من الضرر السحري فقط مدة 2.5 ثانية.',
    en: 'Lifeline magic shield saving AD champions from early AP burst.',
  },
  'amplifyingtome': {
    ar: 'قطعة رخيصة تمنحك 20 قوة قدرة فقط، وليس لها تأثير خاص.',
    en: 'Cheap starter AP component building into core mage items.',
  },
  'blastingwand': {
    ar: 'قطعة متوسطة تمنحك 45 قوة قدرة فقط، وليس لها تأثير خاص.',
    en: 'Solid mid-tier AP boost for stronger mid-lane waveclear and trades.',
  },
  'needlesslylargerod': {
    ar: 'قطعة كبيرة تمنح 65 قوة قدرة دفعة واحدة، وليس لها تأثير آخر، وهي خطوة نحو أدوات سحرية كبيرة.',
    en: 'Highest raw AP component for Rabadon’s Deathcap and burst cores.',
  },
  'lostchapter': {
    ar: 'كلما ارتفع مستواك استعدت 20% من طاقتك السحرية القصوى خلال 3 ثوانٍ، ولا تمنح تجديد طاقة سحرية دائمًا.',
    en: 'Solves lane Mana issues and restores Mana on every level-up.',
  },
  'hextechalternator': {
    ar: 'أول ضرر تلحقه ببطل عدو يضيف 65 ضررًا سحريًا، ثم ينتظر التأثير 40 ثانية قبل أن يعمل من جديد.',
    en: 'Adds a burst magic proc on ability hits for short lane trades.',
  },
  'fiendishcodex': {
    ar: 'قطعة تمنحك 25 قوة قدرة و10 تسارع القدرات، وليس لها تأثير إضافي.',
    en: 'AP + Ability Haste component for faster skill cycling.',
  },
  'aetherwisp': {
    ar: 'قطعة بسيطة تمنحك 30 قوة قدرة و4% سرعة حركة، وليس لها تأثير خاص.',
    en: 'Move Speed + AP component for roaming mages and assassins.',
  },
  'oblivionorb': {
    ar: 'قطعة تمنح 25 قوة قدرة، وهي أرخص طريقة لتقليل علاج الأعداء بالسحر، إذ يقلل ضررك السحري على الأبطال علاجهم بنسبة 40% مدة 3 ثوانٍ.',
    en: 'Cheap AP Grievous Wounds component — sit on it early vs healing.',
  },
  'seekersarmguard': {
    ar: 'تمنح 40 قوة قدرة و25 درعًا، وفيها تفعيل واحد يجعلك متجمدًا 2.5 ثانية فلا تتلقى ضررًا ولا تستطيع الحركة أو الهجوم.',
    en: 'AP + Armor + one-time Stasis to survive early AD assassin burst.',
  },
  'verdantbarrier': {
    ar: 'حولك حاجز يصد قدرة عدو واحدة ويمنع تأثيرها، ثم يعود بعد 60 ثانية، وإذا أصابك بطل أثناء الانتظار بدأ الانتظار من جديد.',
    en: 'MR + one-time Spell Shield component upgrading into Banshee’s.',
  },
  'fatedashes': {
    ar: 'قدراتك المؤذية تضيف حرقًا بضرر سحري قدره 15 على 3 ثوانٍ وضررًا إضافيًا قدره 45 ضد الوحوش، فيكون المجموع ضد الوحوش 60.',
    en: 'DoT burn component massively speeding up AP jungle clears.',
  },
  'hauntingguise': {
    ar: 'أثناء قتال الأبطال الأعداء يزيد ضررك بنسبة 2% كل ثانية، حتى يبلغ 6% بعد 3 ثوانٍ.',
    en: 'Ramping combat damage component building into Liandry’s or Riftmaker.',
  },
  'tearofthegoddess': {
    ar: 'إصابة القدرات تزيد الطاقة السحرية القصوى بمقدار 3، وتتضاعف إلى 6 ضد بطل، حتى 360 طاقة سحرية إضافية، مع شحنة كل 8 ثوانٍ حتى 4 شحنات، وهجماتك تلحق بالجنود ضررًا إضافيًا قدره 5.',
    en: 'Stacks bonus Mana on spellcasts into Seraph’s, Muramana, or Fimbulwinter.',
  },
  'rubycrystal': {
    ar: 'تمنح 150 صحة، وليس لها تأثير آخر، وهي مكوّن أساسي لأدوات أكبر.',
    en: 'Basic Health component building into tank and bruiser items.',
  },
  'giantsbelt': {
    ar: 'قطعة كبيرة تمنحك 350 صحة فقط، وليس لها تأثير إضافي.',
    en: 'Large early Health boost for surviving burst and building tank cores.',
  },
  'clotharmor': {
    ar: 'أرخص قطعة درع، تمنحك 15 درعًا فقط وليس لها تأثير خاص.',
    en: 'Cheap early Armor component for lane defense and Steelcaps.',
  },
  'chainvest': {
    ar: 'قطعة تمنحك 40 درعًا فقط، وليس لها تأثير خاص.',
    en: 'Strong mid-tier Armor spike against AD carries and duelists.',
  },
  'bramblevest': {
    ar: 'تمنحك 30 درعًا، ومن يضربك بضربة أساسية يتلقى 10 ضررًا سحريًا، وإن كان بطلًا قلَّ علاجه بنسبة 40% لمدة 3 ثوانٍ.',
    en: 'Reflects damage and applies Grievous Wounds vs auto-attackers.',
  },
  'wardensmail': {
    ar: 'كل ضربة أساسية من بطل عدو يصيبك ينقص ضرره بمقدار 15، بحد أقصى 20% من ضرر الهجوم، فوق حماية الدرع العادية.',
    en: 'Flat damage reduction per attack — shuts down rapid auto-attackers.',
  },
  'nullmagicmantle': {
    ar: 'أرخص قطعة دفاع ضد الضرر السحري، تمنح 20 مقاومة سحر وليس لها تأثير آخر، فتخفف ضرر قدرات البطل السحري المقابل عليك.',
    en: 'Cheap early Magic Resist against mage poke in lane.',
  },
  'negatroncloak': {
    ar: 'قطعة دفاع كبيرة تمنح 45 مقاومة سحر، وليس لها تأثير آخر، فتخفف ضرر قدرات البطل السحري المقابل عليك.',
    en: 'High Magic Resist for its cost to shut down AP burst.',
  },
  'spectrescowl': {
    ar: 'تمنح 200 صحة و35 مقاومة سحر و100% من تجديد الصحة الأساسي، وليس لها تأثير آخر.',
    en: 'Grants MR, HP, and health regen after taking magic poke.',
  },
  'bamiscinder': {
    ar: 'بعد إلحاق الضرر أو تلقيه يحرق القريبين منك بضرر سحري قدره 15 في الثانية لمدة 3 ثوانٍ، ويصل الحرق إلى 150% ضد الجنود وإلى 200% ضد الوحوش.',
    en: 'Passive AoE burn Aura speeds up tank waveclear and jungle clears.',
  },
  'caulfieldswarhammer': {
    ar: 'قطعة تمنحك 20 قوة هجوم و10 تسارع القدرات، وليس لها تأثير خاص.',
    en: 'Early AD + Ability Haste component for fighter and assassin cores.',
  },
  'thebrutalizer': {
    ar: 'تمنح 25 قوة هجوم و10 تسارع القدرات و5 اختراقًا ثابتًا، وليس لها تأثير آخر.',
    en: 'Early AD, Lethality, and Ability Haste spike for burst assassins.',
  },
  'tunneler': {
    ar: 'تمنح 15 قوة هجوم و250 صحة، وليس لها تأثير آخر.',
    en: 'Combines Health and Attack Damage for bruiser core recipes.',
  },
  'rectrix': {
    ar: 'قطعة تمنح 15 قوة هجوم و4% سرعة حركة، وليس لها تأثير آخر، وتدخل في أدوات سرعة ومطاردة أكبر.',
    en: 'AD + Move Speed component for aggressive kiting and roaming.',
  },
  'hearthboundaxe': {
    ar: 'قطعة تمنح 20 قوة هجوم و20% سرعة هجوم، وليس لها تأثير آخر.',
    en: 'AD + Attack Speed component building into marksman and fighter items.',
  },
  'steelsigil': {
    ar: 'تمنح 15 قوة هجوم و30 درعًا، وليس لها تأثير آخر، وتدخل في أداتين كبيرتين تجمعان قوة الهجوم والدفاع.',
    en: 'Combines Attack Damage and Armor for early AD lane matchups.',
  },
  'wingedmoonplate': {
    ar: 'تمنح 200 صحة و4% سرعة حركة، وليس لها تأثير آخر.',
    en: 'Health + Move Speed component for faster engages and map roams.',
  },
  'blightingjewel': {
    ar: 'يتجاهل ضرر سحريك 13% من مقاومة سحر العدو.',
    en: 'AP + % Magic Penetration component against early Magic Resist.',
  },
  'shatteredarmguard': {
    ar: 'هي النسخة المكسورة بعد استخدام التجميد، وتمنح 40 قوة قدرة و25 درعًا بلا تجميد آخر، ويمكن تطويرها إلى ساعة زونيا الرملية، وبعد كسر واحدة لا يبيع المتجر إلا النسخة المكسورة.',
    en: 'AP + Armor component that builds directly into Zhonya’s Hourglass.',
  },
  'bandleglassmirror': {
    ar: 'قطعة للمساند تمنحك 20 قوة قدرة و100% تجديد طاقة سحرية أساسي و10 تسارع القدرات، وليس لها تأثير خاص.',
    en: 'Mana Regen, Ability Haste, and AP component for enchanter supports.',
  },
  'forbiddenidol': {
    ar: 'قطعة للمساند تمنحك 50% تجديد طاقة سحرية أساسي و8% قوة علاج وحواجز، وليس لها تأثير إضافي.',
    en: 'Boosts Heal & Shield Power and Mana Regen for enchanter items.',
  },
  'glacialbuckler': {
    ar: 'قطعة دفاعية تمنحك 25 درعًا و300 طاقة سحرية و10 تسارع القدرات، وليس لها تأثير إضافي.',
    en: 'Mana, Armor, and Ability Haste component against AD threats.',
  },
  'glowingmote': {
    ar: 'قطعة صغيرة تمنح 5 من تسارع القدرات، أي تعود قدراتك إلى الجاهزية أسرع قليلًا، وليس لها تأثير آخر.',
    en: 'Cheapest 250g component to grab early Ability Haste.',
  },
  'scoutsslingshot': {
    ar: 'إلحاق الضرر ببطل يضيف 40 ضررًا سحريًا مرة واحدة، ثم ينتظر التأثير 40 ثانية، وكل ضربة أساسية ينقص الانتظار ثانية واحدة.',
    en: 'Attack Speed component that fires bonus magic damage on champion hits.',
  },
  'sapphirecrystal': {
    ar: 'تمنح 300 طاقة سحرية، وليس لها تأثير آخر، وهي مكوّن أساسي لأدوات الطاقة السحرية الأكبر.',
    en: 'Early Mana boost for spell-heavy mages and Tear builds.',
  },
  'faeriecharm': {
    ar: 'قطعة صغيرة رخيصة تمنحك 50% تجديد طاقة سحرية أساسي فقط، وليس لها تأثير إضافي.',
    en: 'Cheap Mana Regen charm for early lane sustain.',
  },
  'rejuvenationbead': {
    ar: 'تمنح 100% من تجديد الصحة الأساسي، فتعود الصحة مع الوقت بسرعة أكبر، وليس لها تأثير آخر.',
    en: 'Boosts base Health Regen to sustain through lane poke.',
  },
  'crystallinebracer': {
    ar: 'قطعة تمنحك 200 صحة و100% تجديد صحة أساسي، وليس لها تأثير خاص.',
    en: 'Health + Health Regen component for tank and support sustain.',
  },
  'worldatlas': {
    ar: 'لديك شحنة كل 20 ثانية حتى 3 شحنات، وأنت قرب حليف تستطيع استهلاكها بإلحاق الضرر ببطل عدو أو مبنى أو بقتل جندي، فتكسب 18 ذهبًا وتتقدم في مهمة المساند.',
    en: 'Core Support starter item — generates gold and upgrades into ward & passive spikes.',
  },
  'gustwalkerhatchling': {
    ar: 'حيوان الغابة، ويشترط أن تكون معك تعويذة ضرب الوحوش الكبيرة.',
    en: 'Blue Jungle pet — grants burst Move Speed in brush and river for fast ganks.',
  },
  'mosstomperseedling': {
    ar: 'حيوان الغابة الأخضر، ويشترط أن تكون معك تعويذة ضرب الوحوش الكبيرة.',
    en: 'Green Jungle pet — provides a protective Shield and Tenacity in fights.',
  },
  'scorchclawpup': {
    ar: 'رفيق غابة ينمو مع صيد الوحوش، وعند 15 وجبة تقوى تعويذة الغابة، وعند 35 وجبة يكتمل نموه.',
    en: 'Red Jungle pet — adds bonus burn damage and a slow to your attacks.',
  },
  'doransbow': {
    ar: 'تمنح 7 من قوة الهجوم، و15% من سرعة الهجوم، و1.5% علاجًا من كل ضرر تلحقه، أي إن جزءًا صغيرًا منه يعود إليك صحة.',
    en: 'Starter item granting Health, AD, and Attack Speed for early lane pressure.',
  },
  'doranshelm': {
    ar: 'ضرباتك الأساسية تلحق 5 من الضرر الجسدي الإضافي بالجنود الصغار، فيسهل عليك قتلهم في اللحظة الأخيرة.',
    en: 'Defensive starter item with Health and Armor for tough AD lanes.',
  },
  'healthpotion': {
    ar: 'تشربها فتستعيد 120 صحة بالتدريج خلال 15 ثانية، لا دفعة واحدة.',
    en: 'Restores 120 Health over 15s for early lane sustain.',
  },
  'refillablepotion': {
    ar: 'فيها شحنتان، وتمنح كل شحنة علاجًا قدره 100 صحة خلال 12 ثانية، وتمتلئ الشحنتان عند العودة إلى القاعدة، وتنتظر الشحنة الثانية انتهاء الأولى إذا شُربتا متتاليتين.',
    en: 'Refills every Base visit for free — saves gold over multiple recalls.',
  },
  'elixirofiron': {
    ar: 'مشروب من المستوى التاسع يدوم 3 دقائق، يمنحك 300 صحة وزيادة في الحجم بنسبة 15% و25% تقليل مدة التثبيت والإبطاء، ويترك خلفك طريقًا يمنح الحلفاء السائرين خلفك 15% سرعة حركة.',
    en: 'Late-game elixir granting Health, Size, and Tenacity for 3 minutes.',
  },
  'elixirofsorcery': {
    ar: 'ضررك لبطل أو برج يضيف 25 ضررًا حقيقيًا، ضد البطل مرة كل 5 ثوانٍ وضد البرج مع كل ضربة.',
    en: 'Late-game elixir boosting AP, Mana Regen, and True Damage to champions/turrets.',
  },
  'elixirofwrath': {
    ar: 'مشروب من المستوى التاسع يدوم 3 دقائق، يمنحك 30 قوة هجوم وعلاج يساوي 12% من ضررك الجسدي ضد الأبطال فقط، وضرر المنطقة يعالج بنحو ثلث النسبة.',
    en: 'Late-game elixir granting Bonus AD and physical damage healing.',
  },
  'stealthward': {
    ar: 'أداة مجانية تضع علامة رؤية مخفية تكشف المنطقة حولها من 90 إلى 120 ثانية، وتحمل شحنتين، وتتجدد الشحنة كل مدة تتراوح بين 90 و210 ثوانٍ بحسب متوسط مستوى الأبطال في المباراة.',
    en: 'Free Vision Trinket — places stealth wards to spot ganks and track enemies.',
  },
  'oraclelens': {
    ar: 'أداة رؤية مجانية، تضغطها فيرافقك طائر صغير مدة 8 ثوانٍ ويكشف علامات الرؤية المخفية والفخاخ حولك لتدمرها، وعلامات الرؤية المخفية أدوات يضعها العدو ليرى مكانك.',
    en: 'Sweeper Trinket — reveals and disables enemy wards and traps around you.',
  },
  'farsightalteration': {
    ar: 'أداة رؤية مجانية من المستوى التاسع تضع من مسافة تصل إلى 4000 كاشفًا ظاهرًا يتحمل ضربة واحدة ويبقى حتى يدمر، وتكشف المنطقة حوله لمدة ثانيتين عند وضعه.',
    en: 'Long-range Trinket — safely scouts distant fog of war without face-checking.',
  },
  'controlward': {
    ar: 'علامة رؤية ظاهرة للعدو يمنح رؤية في مسافة 900، ويكشف علامات رؤية العدو المخفية ويعطلها ويكشف الفخاخ والأعداء المموهين دون الاختفاء الكامل.',
    en: 'Permanent Control Ward that reveals camouflaged units and denies enemy vision.',
  },
  'cappajuice': {
    ar: 'عصير يُستهلك عند استعماله ولا يمنح أي قوة ولا صحة ولا سرعة، وكل ما يفعله أنه يضع قبعة على رأس بطلك، ويمكن شراء قبعات أخرى فوقها كثيرة.',
    en: 'Fun cosmetic potion that puts a stylish hat on your champion.',
  },
  'kindlegem': {
    ar: 'قطعة تمنح 200 صحة و10 من تسارع القدرات، وليس لها تأثير آخر.',
    en: 'Cheap HP + Ability Haste component for tanks, bruisers, and supports.',
  },
  'catalystofaeons': {
    ar: 'تستعيد طاقة سحرية تساوي 10% من ضرر الأبطال عليك قبل التخفيف، وتشفى بنسبة 25% من الطاقة السحرية التي تصرفها بحد 20 صحة لكل استخدام، وللقدرات المستمرة حدٌّ قدره 20 في الثانية.',
    en: 'Converts damage taken to Mana and Mana spent into healing.',
  },
  'quicksilversash': {
    ar: 'لها زر يحررك من كل تثبيت وتحكم، حتى التثبيت الكامل، ويعمل مرة كل 90 ثانية، والشيء الوحيد الذي لا يحررك منه هو الرفع في الهواء.',
    en: 'Instant active cleanse removes all CC including Malzahar & Mordekaiser ults.',
  },
  'bootsofspeed': {
    ar: 'حذاء البداية، يمنح 25 سرعة حركة فقط، ثم تطوره إلى حذاء كامل بحسب بطلك.',
    en: 'Base Move Speed boots for dodging skillshots and roaming.',
  },
  'boots': {
    ar: 'الحذاء الأساسي يمنحك 25 سرعة حركة فقط، وليس له تأثير آخر.',
    en: 'Base Move Speed boots for dodging skillshots and roaming.',
  },
  'scarecroweffigy': {
    ar: 'عند استعمالها تضع تمثالًا يبدو للأعداء كأنه فيدلستيكس نفسه، ويمنح فريقك الرؤية حوله مدة تتراوح بين 130 و300 ثانية بحسب المستوى.',
    en: 'Fiddlesticks unique trinket — places decoy effigies that grant vision and sweep wards.',
  },
  'kalistasblackspear': {
    ar: 'لا تمنح أي أرقام.',
    en: 'Kalista soul-bind spear used to link with an ally for her W passive and Ultimate.',
  },
  'lifeline': {
    ar: 'تضع علامة على موقعك وتعود إليه بعد 4 ثوانٍ أو عند إعادة التفعيل.',
    en: 'Active anchor that lets you snap back to your marked position after up to 4 seconds.',
  },
  'spectralcutlass': {
    ar: 'أداة هجوم وفتك نشطة تضع علامة على موقعك وتعيدك إليه بعد 4 ثوانٍ أو عند إعادة التفعيل.',
    en: 'Lethality active item that marks a spot and teleports you back after 4 seconds or recast.',
  },
  'perplexity': {
    ar: 'تجمع بين اختراق الدروع واختراق السحر وتُلحق ضررًا إضافيًا حتى 15% بالأبطال ذوي الصحة القصوى الأعلى.',
    en: 'Hybrid penetration item dealing up to 15% bonus damage to higher max-HP champions.',
  },
  'wordlesspromise': {
    ar: 'تمنحك 10% من قوة مهارات حليفك المعاهَد وتمنحه 10% من تسارع مهاراتك في الحلبة.',
    en: 'Arena support item sharing Ability Haste with a linked ally while gaining their AP.',
  },
  'hellfirehatchet': {
    ar: 'تحرق قدراتُك صحة الهدف الحالية كضرر فيزيائي إضافي على مدى 4 ثوانٍ.',
    en: 'Arena lethality item whose abilities burn enemies over 4 seconds based on current health.',
  },
  'ghostcrawlers': {
    ar: 'حذاء يمنح 70 سرعة حركة وقدرة نشطة للعبور عبر الجدران لمدة 6 ثوانٍ.',
    en: 'Arena boots granting +70 Move Speed and an active that lets you walk through walls.',
  },
  'thegoldenspatula': {
    ar: 'أداة الحلبة الشاملة تمنح حزمة كبيرة من معظم الإحصاءات القتالية والدفاعية معًا.',
    en: 'Signature Arena stat-stick granting AD, AP, Attack Speed, Crit, Health, Resistances, and Haste.',
  },
};

const LOL_ITEM_ID_TO_TIP_KEY: Record<string, string> = {"1001": "boots", "1004": "faeriecharm", "1006": "rejuvenationbead", "1011": "giantsbelt", "1018": "cloakofagility", "1026": "blastingwand", "1027": "sapphirecrystal", "1028": "rubycrystal", "1029": "clotharmor", "1031": "chainvest", "1033": "nullmagicmantle", "1036": "longsword", "1037": "pickaxe", "1038": "bfsword", "1042": "dagger", "1043": "recurvebow", "1052": "amplifyingtome", "1053": "vampiricscepter", "1054": "doransshield", "1055": "doransblade", "1056": "doransring", "1057": "negatroncloak", "1058": "needlesslylargerod", "1082": "darkseal", "1083": "cull", "1086": "doransbow", "1101": "scorchclawpup", "1102": "gustwalkerhatchling", "1103": "mosstomperseedling", "1105": "mosstomperseedling", "1106": "gustwalkerhatchling", "1107": "scorchclawpup", "1120": "doranshelm", "2003": "healthpotion", "2019": "steelsigil", "2020": "thebrutalizer", "2021": "tunneler", "2022": "glowingmote", "2031": "refillablepotion", "2051": "guardianshorn", "2055": "controlward", "2065": "shurelyasbattlesong", "2138": "elixirofiron", "2139": "elixirofsorcery", "2140": "elixirofwrath", "2141": "cappajuice", "2420": "seekersarmguard", "2421": "shatteredarmguard", "2501": "overlordsbloodmail", "2502": "unendingdespair", "2503": "blackfiretorch", "2504": "kaenicrookern", "2508": "fatedashes", "2510": "duskanddawn", "2512": "fiendhunterbolts", "2517": "endlesshunger", "2520": "bastionbreaker", "2522": "actualizer", "2523": "hexopticsc44", "2524": "bandlepipes", "2525": "protoplasmharness", "2526": "whisperingcirclet", "3003": "archangelsstaff", "3004": "manamune", "3006": "berserkersgreaves", "3008": "gluttonousgreaves", "3009": "bootsofswiftness", "3020": "sorcerersshoes", "3024": "glacialbuckler", "3026": "guardianangel", "3031": "infinityedge", "3032": "yuntalwildarrows", "3033": "mortalreminder", "3035": "lastwhisper", "3036": "lorddominiksregards", "3041": "mejaissoulstealer", "3044": "phage", "3046": "phantomdancer", "3047": "platedsteelcaps", "3050": "zekesconvergence", "3051": "hearthboundaxe", "3053": "steraksgage", "3057": "sheen", "3065": "spiritvisage", "3066": "wingedmoonplate", "3067": "kindlegem", "3068": "sunfireaegis", "3070": "tearofthegoddess", "3071": "blackcleaver", "3072": "bloodthirster", "3073": "experimentalhexplate", "3074": "ravenoushydra", "3075": "thornmail", "3076": "bramblevest", "3077": "tiamat", "3078": "trinityforce", "3082": "wardensmail", "3083": "warmogsarmor", "3084": "heartsteel", "3085": "runaanshurricane", "3086": "zeal", "3087": "statikkshiv", "3089": "rabadonsdeathcap", "3091": "witsend", "3094": "rapidfirecannon", "3095": "stormrazor", "3100": "lichbane", "3102": "bansheesveil", "3107": "redemption", "3108": "fiendishcodex", "3109": "knightsvow", "3110": "frozenheart", "3111": "mercurystreads", "3112": "guardiansorb", "3113": "aetherwisp", "3114": "forbiddenidol", "3115": "nashorstooth", "3116": "rylaiscrystalscepter", "3118": "malignance", "3119": "wintersapproach", "3123": "executionerscalling", "3124": "guinsoosrageblade", "3133": "caulfieldswarhammer", "3134": "serrateddirk", "3135": "voidstaff", "3137": "cryptbloom", "3139": "mercurialscimitar", "3140": "quicksilversash", "3142": "youmuusghostblade", "3143": "randuinsomen", "3144": "scoutsslingshot", "3145": "hextechalternator", "3146": "hextechgunblade", "3147": "hauntingguise", "3152": "hextechrocketbelt", "3153": "bladeoftheruinedking", "3155": "hexdrinker", "3156": "mawofmalmortius", "3157": "zhonyashourglass", "3158": "ionianbootsoflucidity", "3161": "spearofshojin", "3165": "morellonomicon", "3168": "immortalpath", "3170": "swiftmarch", "3171": "crimsonlucidity", "3172": "gunmetalgreaves", "3173": "chainlacedcrushers", "3174": "armoredadvance", "3175": "spellslingersshoes", "3177": "guardiansblade", "3179": "umbralglaive", "3181": "hullbreaker", "3184": "guardianshammer", "3190": "locketoftheironsolari", "3211": "spectrescowl", "3222": "mikaelsblessing", "3302": "terminus", "3340": "stealthward", "3363": "farsightalteration", "3364": "oraclelens", "3504": "ardentcenser", "3508": "essencereaver", "3742": "deadmansplate", "3748": "titanichydra", "3801": "crystallinebracer", "3802": "lostchapter", "3803": "catalystofaeons", "3814": "edgeofnight", "3865": "worldatlas", "3869": "celestialopposition", "3870": "dreammaker", "3871": "zazzaksrealmspike", "3876": "solsticesleigh", "3877": "bloodsong", "3916": "oblivionorb", "4003": "lifeline", "4004": "spectralcutlass", "4005": "imperialmandate", "4015": "perplexity", "4016": "wordlesspromise", "4017": "hellfirehatchet", "4401": "forceofnature", "4628": "horizonfocus", "4629": "cosmicdrive", "4630": "blightingjewel", "4632": "verdantbarrier", "4633": "riftmaker", "4642": "bandleglassmirror", "4645": "shadowflame", "4646": "stormsurge", "6333": "deathsdance", "6609": "chempunkchainsword", "6610": "sunderedsky", "6616": "staffofflowingwater", "6617": "moonstonerenewer", "6620": "echoesofhelia", "6621": "dawncore", "6631": "stridebreaker", "6653": "liandrystorment", "6655": "ludensecho", "6657": "rodofages", "6660": "bamiscinder", "6662": "iceborngauntlet", "6664": "hollowradiance", "6665": "jakshotheprotean", "6670": "noonquiver", "6672": "krakenslayer", "6673": "immortalshieldbow", "6675": "navoriflickerblade", "6676": "thecollector", "6690": "rectrix", "6692": "eclipse", "6694": "seryldasgrudge", "6695": "serpentsfang", "6696": "axiomarc", "6697": "hubris", "6698": "profanehydra", "6699": "voltaiccyclosword", "8010": "bloodletterscurse", "8020": "abyssalmask", "322065": "shurelyasbattlesong", "322526": "whisperingcirclet", "323003": "archangelsstaff", "323004": "manamune", "323050": "zekesconvergence", "323070": "tearofthegoddess", "323075": "thornmail", "323107": "redemption", "323109": "knightsvow", "323110": "frozenheart", "323119": "wintersapproach", "323190": "locketoftheironsolari", "323222": "mikaelsblessing", "323504": "ardentcenser", "324005": "imperialmandate", "326616": "staffofflowingwater", "326617": "moonstonerenewer", "326620": "echoesofhelia", "326621": "dawncore", "326657": "rodofages", "328020": "abyssalmask", "663039": "atmasreckoning", "663056": "demonkingscrown", "663058": "shieldofmoltenstone", "663059": "cloakofstarrynight", "663060": "swordofthedivine", "663064": "veigarstalismanofascension", "663146": "hextechgunblade", "663172": "zephyr", "663193": "gargoylestoneplate", "664011": "swordofblossomingdawn", "664644": "crownoftheshatteredqueen", "667101": "gamblersblade", "667109": "cruelty", "667112": "flesheater", "667666": "thecollector", "3330": "scarecroweffigy", "3599": "kalistasblackspear", "3600": "kalistasblackspear", "2142": "juiceofpower", "2143": "juiceofvitality", "2144": "juiceofhaste", "3039": "atmasreckoning", "3430": "riteofruin", "123430": "riteofruin", "4011": "swordofblossomingdawn", "124011": "swordofblossomingdawn", "223005": "ghostcrawlers", "223039": "atmasreckoning", "223172": "zephyr", "223185": "guardiansdirk", "224403": "thegoldenspatula", "443060": "swordofthedivine"};

export function getItemProTip(
  name: string,
  lang: 'ar' | 'en' | 'eg',
  _fallbackBestFor?: string,
  fromCount = 0,
  intoCount = 0,
  itemId?: string,
): string {
  const idKey = itemId ? LOL_ITEM_ID_TO_TIP_KEY[itemId] : undefined;
  const key = idKey || name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const found = ITEM_PRO_TIPS[key];
  if (found) return found[lang === 'en' ? 'en' : 'ar'];
  if (intoCount > 0 && fromCount === 0) {
    return lang !== 'en'
      ? `قطعة بداية رخيصة تُبنى منها ${intoCount} أدوات أساسية.`
      : `Early component building into ${intoCount} core items.`;
  }
  if (intoCount > 0) {
    return lang !== 'en'
      ? `قطعة وسطية ترفع قوتك وتتطور إلى ${intoCount} أدوات أكبر.`
      : `Mid-tier component upgrading into ${intoCount} items.`;
  }
  return lang !== 'en'
    ? 'أداة قتالية متخصصة تُكمل بناء بطلك حسب مجريات المباراة.'
    : 'Specialized item complementing your champion’s core build.';
}

