import { matchesSearch, normalizeSearchQuery, scoreSearchMatch } from '../utils/searchMatch';

// Glossary of the terms an esports fan actually hits on this site.
// The English term is the one people search for; the Arabic is the
// explanation for Arabic readers, written to be read once and understood,
// not to sound official. English mode reads the shortEn / detailEn fields.

export type GlossaryCategory = 'basics' | 'structure' | 'matches' | 'teams' | 'ingame' | 'valorant';

export type GlossaryTerm = {
  /** Stable slug, also the anchor on the page. */
  id: string;
  /** The term as it is written in English, which is how it is used in chat and on stream. */
  term: string;
  /** The Arabic name, only where Arabic speakers actually use one. */
  ar?: string;
  category: GlossaryCategory;
  /** One or two sentences: what it means, in plain Arabic. */
  short: string;
  /** Optional extra line for the terms that need an example to land (Arabic). */
  detail?: string;
  /** One or two sentences: what it means, in plain English. */
  shortEn: string;
  /** Optional extra line for the terms that need an example to land (English). */
  detailEn?: string;
};

export const GLOSSARY_CATEGORIES: { id: GlossaryCategory; ar: string; en: string }[] = [
  { id: 'basics', ar: 'أساسيات', en: 'Basics' },
  { id: 'structure', ar: 'شكل البطولة', en: 'Tournament structure' },
  { id: 'matches', ar: 'نظام المباريات', en: 'Match format' },
  { id: 'teams', ar: 'الفرق واللاعبين', en: 'Teams and players' },
  { id: 'ingame', ar: 'داخل اللعبة', en: 'In game' },
  { id: 'valorant', ar: 'فالورانت', en: 'VALORANT' },
];

export const GLOSSARY: GlossaryTerm[] = [
  // Basics
  {
    id: 'gg',
    term: 'GG',
    category: 'basics',
    short: 'اختصار لعبارة good game، وتُقال في نهاية المباراة. إذا قالها الخصم أولًا فهذا يعني أنه يعترف بأنك فزت بجدارة.',
    shortEn: 'Short for "good game" — said at the end of a match. If your opponent says it first, they are admitting you deserved the win.',
    detail: 'في الرياضات الإلكترونية أصبحت تحيةً معتادة: بمجرد انتهاء المباراة يكتبها الفريقان في الدردشة. أما قولها أثناء استمرار اللعب فلا يُعدّ GG بل سخرية.',
    detailEn: 'In esports it has become a normal handshake: when the match ends, both teams type it in chat. If someone says it while the game is still going, that is not a GG — that is taunting.',
  },
  {
    id: 'ez',
    term: 'EZ',
    category: 'basics',
    short: 'اختصار لكلمة easy، وتُقال بعد الفوز بمعنى «كانت سهلة». تُقال غالبًا بغرض السخرية، وأفضل رد عليها هو مواصلة اللعب بهدوء.',
    shortEn: 'Short for "easy" — said after a win to mean "that was easy". It is usually meant as a taunt; the best reply is to just keep playing.',
  },
  {
    id: 'meta',
    term: 'Meta',
    ar: 'الميتا',
    category: 'basics',
    short: 'الأسلوب الذي يعتمد عليه أفضل اللاعبين حاليًا: الأبطال والأسلحة والاستراتيجيات التي تحقق أعلى نسبة فوز في التحديث الحالي.',
    shortEn: 'The way the best players play right now: the champions, weapons and strategies that win more than anything else in the current patch.',
    detail: 'الميتا ليست ثابتة؛ فهي تتغير مع كل تحديث، وحين يكتشف فريق أسلوبًا جديدًا يحقق الفوز يقلّده الباقون حتى يصبح هو الميتا السائدة.',
    detailEn: 'The meta is not fixed. It shifts with every patch, and when a team finds something new that wins, everyone copies it and it becomes the meta.',
  },
  {
    id: 'patch',
    term: 'Patch',
    ar: 'تحديث',
    category: 'basics',
    short: 'التحديث الذي تصدره الشركة المطوّرة ويغيّر أرقام اللعبة، مثل قوة الأبطال وأسعار الأدوات وإصلاح الأخطاء.',
    shortEn: "An update from the developer that changes the game's numbers: champion power, item prices or bug fixes.",
  },
  {
    id: 'buff-nerf',
    term: 'Buff / Nerf',
    ar: 'تقوية / إضعاف',
    category: 'basics',
    short: 'Buff تعني أن اللعبة قوّت العنصر، وNerf تعني أنها أضعفته. وغالبًا ما يرد الاثنان في التحديث نفسه.',
    shortEn: 'Buff means the game made something stronger. Nerf means it made it weaker. Both usually happen in the same patch.',
  },

  // Tournament structure
  {
    id: 'playoffs',
    term: 'Playoffs',
    ar: 'الأدوار الإقصائية',
    category: 'structure',
    short: 'المرحلة الأخيرة في البطولة، حيث تعني الخسارة الخروج مباشرةً؛ الفائز يكمل مشواره والخاسر يغادر البطولة.',
    shortEn: "The final stage of a tournament, where losing means you are out. Win and you move on; lose and you go home.",
    detail: 'تسبقها عادةً مرحلة مجموعات أو دوري عادي يحدد الفرق المتأهلة إلى الأدوار الإقصائية.',
    detailEn: 'Before it there is usually a group stage or regular season that decides who qualifies for the playoffs.',
  },
  {
    id: 'play-ins',
    term: 'Play-ins',
    ar: 'الدور التمهيدي',
    category: 'structure',
    short: 'بوابة الدخول إلى البطولة الكبرى؛ تلعب فيها الفرق التي لم تتأهل مباشرةً للمنافسة على المقاعد المتبقية في الأدوار الإقصائية.',
    shortEn: "The entry gate to a big tournament. Teams that did not qualify directly play here for the last spots in the main event.",
  },
  {
    id: 'group-stage',
    term: 'Group stage',
    ar: 'دور المجموعات',
    category: 'structure',
    short: 'تُقسَّم فيها الفرق إلى مجموعات، ويلعب كل فريق ضد فرق مجموعته، ويتأهل الأول والثاني أو الثلاثة الأوائل.',
    shortEn: 'Teams are split into groups and play each other inside their group; the top two or three advance.',
    detail: 'ميزتها أن كل فريق يخوض عدة مباريات، فلا تؤدي مباراة سيئة واحدة إلى خروجه فورًا.',
    detailEn: 'The upside is that every team plays several matches, so one bad game does not knock you out immediately.',
  },
  {
    id: 'upper-lower-bracket',
    term: 'Upper / Lower bracket',
    ar: 'الشجرة العلوية والسفلية',
    category: 'structure',
    short: 'في هذا النظام تنقلك الخسارة في الشجرة العلوية إلى الشجرة السفلية دون إقصاء، بينما تعني الخسارة في الشجرة السفلية الخروج من البطولة.',
    shortEn: 'In this format, losing in the upper bracket drops you to the lower bracket instead of eliminating you. Lose in the lower bracket and you are out.',
    detail: 'يصل الفائز من الشجرة العلوية إلى النهائي وهو أكثر راحة، بينما يصل الفائز من السفلية بعد خوض مباريات أكثر، وهو ما يصنع الإثارة.',
    detailEn: 'The upper bracket winner reaches the final rested. The lower bracket winner gets there after more matches, which is what makes the run so dramatic.',
  },
  {
    id: 'seeding',
    term: 'Seeding',
    ar: 'التصنيف',
    category: 'structure',
    short: 'ترتيب الفرق قبل القرعة حتى لا تتواجه الفرق الأقوى مبكرًا؛ وعادةً يواجه المصنّف الأول آخر المصنّفين.',
    shortEn: 'How teams are ordered before the draw so the strongest do not meet early. Usually the top seed plays the lowest seed.',
  },
  {
    id: 'qualifier',
    term: 'Qualifier',
    ar: 'التصفيات',
    category: 'structure',
    short: 'بطولة صغيرة أو سلسلة بطولات تحدد الفرق التي تحجز مقاعدها في البطولة الكبرى.',
    shortEn: 'A smaller tournament, or a series of them, that decides who earns a place at the big event.',
  },
  {
    id: 'wildcard',
    term: 'Wildcard',
    ar: 'وايلد كارد (بطاقة دعوة)',
    category: 'structure',
    short: 'مقعد في البطولة لا يأتي عبر التصفيات أو الترتيب العام، بل يُمنح بمعيار آخر أو بدعوة مباشرة.',
    shortEn: 'A tournament spot that does not come from qualifiers or standings — it is given by another criterion or an invitation.',
  },
  {
    id: 'split',
    term: 'Split',
    ar: 'مرحلة (سبليت)',
    category: 'structure',
    short: 'يُقسَّم الموسم إلى مراحل (سبليتات)، ولكل مرحلة دوري وتصفيات وأدوار إقصائية، ثم تُجمع النقاط على مدار الموسم.',
    shortEn: 'The season is divided into splits. Each split has its own regular season, qualifiers and playoffs, and points add up across the year.',
  },
  {
    id: 'kickoff',
    term: 'Kickoff',
    ar: 'الافتتاحية',
    category: 'structure',
    short: 'أول بطولة في الموسم؛ تنطلق بعد فترة التوقف وتشهد الظهور الأول لتشكيلات الفرق الجديدة.',
    shortEn: "The first tournament of the season. It starts after the break and is the first time we see the teams' new rosters.",
  },
  {
    id: 'regular-season',
    term: 'Regular season',
    ar: 'الدوري',
    category: 'structure',
    short: 'الجزء الأطول من الموسم، حيث يواجه كل فريق بقية الفرق ويتحدد الترتيب بناءً على النقاط.',
    shortEn: 'The long part of the season: every team plays everyone, and the standings are decided by points.',
  },
  {
    id: 'tier',
    term: 'Tier',
    ar: 'المستوى',
    category: 'structure',
    short: 'تصنيف غير رسمي لقوة البطولة: Tier 1 هو أعلى مستوى في العالم، يليه Tier 2 وهكذا؛ كلما انخفض الرقم ارتفع المستوى.',
    shortEn: 'An unofficial ranking of tournament strength. Tier 1 is the top level in the world, then Tier 2 and so on. Lower number = higher level.',
  },
  {
    id: 'vct',
    term: 'VCT',
    category: 'structure',
    short: 'Valorant Champions Tour، وهي السلسلة الرسمية التي تنظمها Riot للعبة فالورانت حول العالم.',
    shortEn: 'Valorant Champions Tour — the official Riot-run series for VALORANT around the world.',
  },
  {
    id: 'vcl',
    term: 'VCL',
    category: 'structure',
    short: 'Valorant Challengers، وهو المستوى الذي يلي VCT مباشرةً، ومنه تصعد الفرق إلى VCT.',
    shortEn: 'Valorant Challengers — the level directly below the VCT. Teams climb from here into the VCT.',
  },
  {
    id: 'erl',
    term: 'ERL',
    category: 'structure',
    short: 'ERL (EMEA Regional League): دوري إقليمي تابع لمنطقة EMEA (أوروبا والشرق الأوسط وأفريقيا) في ليج أوف ليجيندز، مثل الدوري العربي.',
    shortEn: 'ERL (EMEA Regional League): a regional league in League of Legends covering Europe, the Middle East and Africa — the Arabian League is one of them.',
  },
  {
    id: 'masters-champions',
    term: 'Masters / Champions',
    category: 'structure',
    short: 'أكبر بطولتين في فالورانت: تُقام Masters في منتصف الموسم، وتُقام Champions في ختامه وهي البطولة الأهم.',
    shortEn: 'The two biggest VALORANT tournaments. Masters is mid-season, and Champions is at the end of the year and the most important of the two.',
  },

  // Match format
  {
    id: 'bo3-bo5',
    term: 'Best of 3 / Best of 5',
    ar: 'الفوز بـ 2 من 3 خرائط / 3 من 5 خرائط',
    category: 'matches',
    short: 'يفوز بالسلسلة الفريق الذي يحقق أغلبية الانتصارات؛ ففي Bo3 يحتاج إلى فوزين، وفي Bo5 يحتاج إلى ثلاثة انتصارات.',
    shortEn: 'The team that wins the majority of the maps wins the series. In a Bo3 you need two map wins; in a Bo5 you need three.',
  },
  {
    id: 'match-point',
    term: 'Match point',
    ar: 'نقطة الحسم',
    category: 'matches',
    short: 'يكون الفريق على بُعد خريطة واحدة من حسم السلسلة، وقد تنهي أي جولة تالية المواجهة.',
    shortEn: 'A team is one map away from winning the series. Every round after that could decide it.',
  },
  {
    id: 'overtime',
    term: 'Overtime',
    ar: 'وقت إضافي',
    category: 'matches',
    short: 'يؤدي التعادل في نهاية الخريطة إلى وقت إضافي، تلعب فيه الفرق جولات إضافية حتى يتقدم أحد الفريقين بفارق نقطتين.',
    shortEn: 'A tie at the end of the map sends the game to overtime. Teams play extra rounds until someone leads by two.',
  },
  {
    id: 'map-pool',
    term: 'Map pool',
    ar: 'الخرائط المتاحة',
    category: 'matches',
    short: 'مجموعة الخرائط المعتمدة في البطولة؛ يتقن كل فريق جزءًا منها فقط، ولذلك يكتسب التحضير أهمية كبيرة.',
    shortEn: 'The maps a tournament is played on. Each team only plays a part of them, which is what makes preparation matter.',
  },
  {
    id: 'veto',
    term: 'Veto',
    ar: 'الاستبعاد',
    category: 'matches',
    short: 'يتناوب الفريقان على استبعاد الخرائط قبل المباراة حتى تتبقى الخرائط التي ستُلعب؛ ويزيل كل فريق الخريطة التي لا يفضلها.',
    shortEn: 'The two teams take turns removing maps before the match until only the maps to be played remain. Each team bans the map it does not want to play.',
  },
  {
    id: 'lan-online',
    term: 'LAN / Online',
    ar: 'حضوري (LAN) / أونلاين',
    category: 'matches',
    short: 'LAN تعني تواجد الفرق في مكان واحد على أجهزة البطولة، أما Online فيعني اللعب عن بُعد؛ وتُعدّ بطولات LAN المقياس الحقيقي للمستوى.',
    shortEn: "LAN means the teams are in one place on the tournament's own PCs. Online means everyone plays from wherever they are. LAN is the true test.",
    detail: 'تؤثر مشاكل الاتصال وارتفاع زمن الاستجابة (البينج) على المباريات عبر الإنترنت، فلا تعكس النتيجة المستوى الحقيقي دائمًا؛ لذا تحظى بطولات LAN بقيمة أكبر.',
    detailEn: 'Online brings ping and connection drops, so a result does not always reflect the real level. That is why LAN titles carry more weight.',
  },

  // Teams and players
  {
    id: 'roster',
    term: 'Roster',
    ar: 'التشكيلة',
    category: 'teams',
    short: 'قائمة اللاعبين المسجّلين حاليًا ضمن صفوف الفريق.',
    shortEn: 'The list of players currently signed to a team.',
  },
  {
    id: 'sub',
    term: 'Sub',
    ar: 'بديل',
    category: 'teams',
    short: 'لاعب يجلس على مقاعد البدلاء ويدخل مكان أحد الأساسيين عند حدوث ظرف طارئ أو تغيير في الخطة.',
    shortEn: 'A bench player who steps in for a starter when something comes up or the plan changes.',
  },
  {
    id: 'benched',
    term: 'Benched',
    ar: 'على مقاعد البدلاء',
    category: 'teams',
    short: 'لاعب لا يزال مرتبطًا بالفريق لكنه لا يشارك في التشكيلة الأساسية؛ وليس ذلك إنهاءً لعقده.',
    shortEn: 'A player still on the team but not playing. Not a release — just not in the starting lineup.',
  },
  {
    id: 'free-agent',
    term: 'Free agent',
    ar: 'لاعب حر',
    category: 'teams',
    short: 'لاعب غير مرتبط بأي فريق، ويمكن لأي منظمة التعاقد معه دون دفع مقابل لفريق آخر.',
    shortEn: 'A player without a team who can be signed by anyone without paying another team.',
  },
  {
    id: 'transfer-window',
    term: 'Transfer window',
    ar: 'فترة الانتقالات',
    category: 'teams',
    short: 'الفترة المسموح فيها للفرق بتعديل تشكيلاتها؛ وخارجها يُمنع التغيير أو يتطلب موافقة رسمية.',
    shortEn: 'The period when teams are allowed to change their roster. Outside it, changes are banned or need approval.',
  },
  {
    id: 'scrim',
    term: 'Scrim',
    ar: 'تمرين',
    category: 'teams',
    short: 'مباراة تدريبية بين فريقين لا تُبث ولا تُحتسب في السجل الرسمي، تستخدمها الفرق لتجربة الخطط قبل البطولة.',
    shortEn: 'A practice match between two teams, not streamed and not counted. Teams use it to test strategies before a tournament.',
  },
  {
    id: 'mvp',
    term: 'MVP',
    category: 'teams',
    short: 'أفضل لاعب في المباراة أو البطولة وفق التصويت أو الإحصائيات.',
    shortEn: 'The best player of a match or tournament, decided by votes or stats.',
  },
  {
    id: 'igl',
    term: 'IGL',
    ar: 'قائد الفريق',
    category: 'teams',
    short: 'In-game leader، وهو اللاعب المسؤول عن اتخاذ القرارات أثناء المباراة: متى يهاجم الفريق، ومتى ينتظر، وإلى أين يتجه.',
    shortEn: 'In-game leader — the player who makes the calls during a match: when to attack, when to wait, and where to go.',
  },
  {
    id: 'entry-fragger',
    term: 'Entry fragger',
    ar: 'فاتح الهجوم',
    category: 'teams',
    short: 'أول لاعب يقتحم الموقع عند الهجوم؛ مهمته فتح الطريق أمام الفريق وغالبًا ما يكون أول من يُقتل.',
    shortEn: 'The first player into a site on attack. Their job is to open the way, and they usually die first.',
  },
  {
    id: 'lurker',
    term: 'Lurker',
    ar: 'المتسلل',
    category: 'teams',
    short: 'لاعب يتحرك منفردًا بعيدًا عن بقية فريقه، يترقّب الفرصة المناسبة للهجوم من الخلف أو من جهة أخرى.',
    shortEn: 'A player who plays away from the team, waits for the moment and hits from behind or from another side.',
  },

  // In game
  {
    id: 'ace',
    term: 'Ace',
    ar: 'إيس',
    category: 'ingame',
    short: 'أن يقضي لاعب واحد بمفرده على جميع لاعبي الفريق الخصم الخمسة في جولة واحدة؛ وهي أندر لقطة في المباراة.',
    shortEn: 'One player killing all five enemies in a single round. The rarest thing in a match.',
  },
  {
    id: 'clutch',
    term: 'Clutch',
    ar: 'كلاتش',
    category: 'ingame',
    short: 'موقف بالغ الصعوبة يخسر فيه الفريق جميع أعضائه، فينجح لاعب واحد بمفرده في قلب النتيجة والفوز بالجولة.',
    shortEn: 'A very tough spot where the rest of the team is dead and one player turns it around to win the round.',
  },
  {
    id: 'eco-round',
    term: 'Eco round',
    ar: 'جولة اقتصادية',
    category: 'ingame',
    short: 'جولة يخوضها الفريق بأقل إنفاق ممكن لتوفير الذهب للجولة التالية؛ وتكون خسارتها مقبولة ما دام الاقتصاد قد حُفظ.',
    shortEn: 'A round a team plays with very little money to save up for the next one. Losing it is fine as long as the cash is kept.',
  },

  {
    id: 'gank',
    term: 'Gank',
    ar: 'جانك',
    category: 'ingame',
    short: 'هجوم مفاجئ على أحد المسارات، حيث يتدخل لاعب من خارج المسار (غالبًا لاعب الغابة) لمساعدة زميله على قتل الخصم أو إجباره على التراجع.',
    shortEn: 'A surprise attack on a lane: a player from outside the lane (usually the jungler) comes to help kill the opponent or force them out.',
    detail: 'لا يُشترط لنجاح الهجوم المفاجئ تحقيق قتلة؛ فإن إجبار الخصم على التراجع وخسارة الجنود أو استهلاك Flash يُعد مكسبًا، ولذلك تحمي علامات الرؤية ومراقبة لاعب الغابة من هذه الهجمات.',
    detailEn: 'A good gank does not need a kill; forcing the enemy back to miss minions or burn Flash is already a win. That is why wards and tracking the jungler protect you from ganks.',
  },

  // VALORANT
  {
    id: 'duelist',
    term: 'Duelist',
    ar: 'المبارز',
    category: 'valorant',
    short: 'دور في فالورانت مهمته تحقيق القتلة الأولى؛ يمتلك قدرات تساعده على الدخول وخوض المواجهات الفردية.',
    shortEn: 'A VALORANT role built around getting the first kill. Their kit helps them enter and take duels.',
  },
  {
    id: 'initiator',
    term: 'Initiator',
    ar: 'المبادر',
    category: 'valorant',
    short: 'دور يكشف المعلومات للفريق ويمهّد للدخول عبر الوميض وكشف مواقع الخصوم والضغط قبل الهجوم.',
    shortEn: 'A role that reveals for the team and sets up the entry: flashes, info on enemy positions and pressure before the push.',
  },
  {
    id: 'controller',
    term: 'Controller',
    ar: 'المتحكم',
    category: 'valorant',
    short: 'دور مسؤول عن الدخان، إذ يقطع الرؤية ويغلق الممرات ليعبر الفريق بأمان.',
    shortEn: 'The role in charge of smokes, cutting vision and blocking lanes so the team can cross safely.',
  },
  {
    id: 'sentinel',
    term: 'Sentinel',
    ar: 'الحارس',
    category: 'valorant',
    short: 'دور يحمي الموقع بأدوات ثابتة كالكاميرات والفخاخ والجدران؛ ومهمته إعاقة الخصم ومعاقبته عند محاولة الدخول.',
    shortEn: 'A role that locks down a site with stationary tools: cameras, traps and walls. Their job is to make the enemy pay for entering.',
    // Agents page uses الحارس for Sentinel; keep the glossary aligned.
  },
];

/**
 * Forgiving search (same matcher as champion/agent search): Arabic spelling
 * variants and small typos match, exact term hits rank first. An empty query
 * returns every term; a symbol-only query returns none.
 */
export function searchGlossary(query: string, terms: GlossaryTerm[] = GLOSSARY): GlossaryTerm[] {
  const q = String(query || '').trim();
  if (!q) return terms;
  if (!normalizeSearchQuery(q)) return [];
  const isShortAscii = /^[a-z0-9]{1,5}$/i.test(q);
  const wordRe = isShortAscii ? new RegExp(`\\b${q}\\b`, 'i') : null;
  return terms
    .map((t, index) => {
      const fields = [t.term, t.ar || '', t.short, t.detail || '', t.shortEn, t.detailEn || ''];
      const score = fields.reduce(
        (best, field) => {
          if (!matchesSearch(field, q)) return best;
          if (wordRe && !wordRe.test(field)) return best;
          return Math.max(best, scoreSearchMatch(field, q));
        },
        0
      );
      return { t, index, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.t);
}

