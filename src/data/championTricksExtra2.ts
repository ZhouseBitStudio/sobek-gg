import type { ChampionProTrick } from './championTricksData';

export const EXTRA_CHAMPION_TRICKS_2: Record<string, { lol: ChampionProTrick; wr?: ChampionProTrick }> = {
  Akshan: {
    lol: {
      titleAr: 'تريكة الدوران بالـ E وإلغاء الضربة التانية للـ Kite',
      titleEn: 'Akshan E Swing Angles & Double-Shot Cancel',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضرب ضربة عادية واحدة واتحرك فوراً (بدل ما تكمل التانية) لتاخد سرعة حركة عالية للـ Kite.',
        'وجّه الخطاف E على جدار بعيد عن الخصم عشان تدور بزاوية آمنة بدون ما تصطدم بالبطل وتقف.',
        'اخطف إحياء حلفائك بقتل صاحب الـ Scoundrel mark قبل ما ينسحب في التيم فايت.'
      ],
      tipsEn: [
        'Cancel your second passive auto by moving immediately for free bonus Move Speed.',
        'Hook walls away from enemies so E spins cleanly without body-blocking early.',
        'Prioritize Scoundrel-marked enemies in teamfights to revive fallen allies.'
      ],
      summaryAr: 'التحكم في زوايا E وإحياء الفريق يقلب أي تيم فايت خسران.',
      summaryEn: 'Clean E swing angles and Scoundrel revives swing losing fights.'
    }
  },
  Alistar: {
    lol: {
      titleAr: 'كومبو W-Q-E و W-Flash-Q المفاجئ',
      titleEn: 'Alistar W-Q Combo & Flash-Q-W Knockback',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضغط Q في وسط طيران الـ W (Headbutt) عشان ترفع الخصم مكانك بدل ما تزقه بعيد عن فريقك.',
        'لو عايز تسحب خصم لورا: اعمل Flash → Q → امشي وراه → W ازقه جوه فريقك أو تحت البرج.',
        'اضغط R (Unbreakable Will) لحظة ما تاخد Stun — الـ R بيفك الـ CC فوراً ويقلل الضرر 55-75%.'
      ],
      tipsEn: [
        'Press Q mid-W dash to Pulverize in place instead of knocking enemies away.',
        'Insec combo: Flash → Q → walk behind → W enemy into your team or turret.',
        'Use R to cleanse hard CC immediately while soaking turret and teamfight damage.'
      ],
      summaryAr: 'إتقان W-Q وفك الـ CC بالـ R يجعل Alistar أصلب Engage Support.',
      summaryEn: 'Crisp W-Q combos and CC-cleansing R dives define Alistar.'
    }
  },
  Ambessa: {
    lol: {
      titleAr: 'استغلال الـ Dash بعد كل مهارة و R من الزوايا العمياء',
      titleEn: 'Ambessa Passive Dash Weaving & R Backline Dive',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'بعد كل مهارة (Q1/Q2/W/E) اضغط كليك حركة عشان تعمل Dash بـ Drakehound’s Step وتضرب AA مشحونة لاسترجاع الـ Energy.',
        'اضرب حافة Q1 على الخصم لضرر إضافي، وبعدين افتح Q2 المندفعة للإنهاء.',
        'ادخل بالـ R (Public Execution) على الرامي المعزول من الجنب عشان تثبته وتنقل نفسك وراه.'
      ],
      tipsEn: [
        'Input a movement command after every spell to dash with Passive and weave empowered autos for Energy.',
        'Clip enemies with outer Q1 to unlock sweeping Q2 burst.',
        'Angle R onto isolated carries from flanks for an instant Suppress + backline slam.'
      ],
      summaryAr: 'ربط الداشات بالضربات المشحونة يحافظ على الـ Energy ويلاحق أي خصم.',
      summaryEn: 'Weaving passive dashes and empowered autos keeps Ambessa’s Energy full.'
    }
  },
  Amumu: {
    lol: {
      titleAr: 'شحنتي Q-Q والـ R-Flash المفاجئ',
      titleEn: 'Amumu Double-Q Engage & R-Flash Surprise',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'استغل إن Q ليها شحنتين: ادخل بـ Q1 على مينيون أو تانك، وبعدين اضرب Q2 على الرامي وراهم.',
        'اضغط R ثم Flash في نفس الثانية (R-Flash) لتثبيت فريق الخصم كله قبل ما يلحق يضرب Flash.',
        'شغّل W وخلي الـ E تضرب وسط المينيونز لأن كل ضربة بتقلل Cooldown الـ E.'
      ],
      tipsEn: [
        'Use Q1 on a frontline target or minion to close distance, then Q2 onto the backline.',
        'Cast R-Flash to reposition your AoE stun before enemies can react.',
        'Stand inside minion waves to reset E cooldown rapidly.'
      ],
      summaryAr: 'شحنة Q التانية وR-Flash يصنعان أسهل وأقوى Engage في الجيم.',
      summaryEn: 'Double-Q gap closing into R-Flash wins teamfights on the spot.'
    }
  },
  Anivia: {
  "lol": {
    "titleAr": "عضة أثناء طيران الكرة وجدار يقطع القناة",
    "titleEn": "Frostbite Mid-Flight and Wall Channel Cuts",
    "level": "متوسط",
    "levelEn": "Intermediate",
    "tipsAr": [
      "أطلق عضة الصقيع (Frostbite) أثناء طيران الصقيع الوامض (Flash Frost) بعد مروره على الهدف، فالوسم وصل إليه والعضة أسرع من الكرة، وبذلك تبدأ عودة انتظارها مبكرا بدل انتظار الانفجار.",
      "ضع التبلور (Crystallize) فوق خصم يجهز انتقالا أو عودة إلى القاعدة فتزيحه وتقطع قناته، وتذكر أن الإزاحة تجذب انتباه البرج إليك إن كنت في مداه.",
      "شغّل ساعة زونيا الرملية (Zhonya's Hourglass) وأنت واقف داخل عاصفتك عند الغوص عليك، فالعاصفة لا تنطفئ في الجمود وتستمر في ضرب من حولك وإبطائهم."
    ],
    "tipsEn": [
      "Cast Frostbite (E) while Flash Frost (Q) is still flying after passing through the target; the mark is already on them and Frostbite travels faster, so its cooldown starts sooner than waiting for the explosion.",
      "Place Crystallize (W) on top of an enemy channeling Teleport or recall to displace and interrupt them, remembering the displacement draws turret aggro if you are in range.",
      "Use Zhonya's Hourglass while standing inside your storm when dived; Glacial Storm (R) does not end in stasis and keeps damaging and slowing everyone around you."
    ],
    "summaryAr": "وسم الكرة يبدأ قبل انفجارها، والجدار إزاحة تقطع القناة، والعاصفة تعمل وأنت في جمود الساعة.",
    "summaryEn": "The sphere marks before it explodes, the wall displaces to cut channels, and the storm keeps working through Hourglass stasis."
  }
},
  Annie: {"lol":{"titleAr":"صعق مفاجئ بالدرع أثناء طيران الانهيار","titleEn":"Hidden Stun: Shield Mid-Flight","level":"متوسط","levelEn":"Intermediate","tipsAr":["قف عند 3 شحنات من هوس الحرائق (Pyromania)، وارم الانهيار (Disintegrate) ثم ألق الدرع المنصهر (Molten Shield) وهي طائرة فيكتمل الصعق قبل وصولها من دون إنذار.","إن شككت أن منطقة استدعاء تيبرز (Summon: Tibbers) ستصيب، اصعق بالانهيار (Disintegrate) المضمون أولا ثم أنزل تيبرز على الهدف الثابت.","وجّه تيبرز بإعادة إلقاء استدعاء تيبرز (Summon: Tibbers) على الهارب أو حامل الضرر، واصعق بطلا وهو قائم فيهيج من جديد."],"tipsEn":["Sit at 3 Pyromania stacks, throw Disintegrate, then cast Molten Shield mid-flight so the stun completes before it lands with no warning.","If the Summon: Tibbers area might miss, stun first with guaranteed Disintegrate, then drop Tibbers on the stationary target.","Direct Tibbers by recasting Summon: Tibbers onto the fleeing carry, and stun a champion while he is out to enrage him again."],"summaryAr":"شحنة رابعة مخفية أثناء الطيران، وصعق مضمون قبل تيبرز، وتوجيه دائم للدب.","summaryEn":"A hidden fourth stack mid-flight, a guaranteed stun before Tibbers, and constant bear direction."},"wr":{"titleAr":"انقضاض تيبرز بعد انتهاء الصعق لا فوقه","titleEn":"Pounce After the Stun, Not Over It","level":"متوسط","levelEn":"Intermediate","tipsAr":["لا تتداخل بإعادة إلقاء استدعاء تيبرز (Summon: Tibbers) مع صعق هوس الحرائق (Pyromania)، وانتظر انتهاءه أو هروب الهدف ثم انقض عليه فترفعه ثانية إضافية.","قف عند 3 شحنات ثم ألق الدرع المنصهر (Molten Shield) وأنت تتقدم، فيكتمل الصعق مع سرعة ودرع لك ولتيبرز فقط.","انقضاض تيبرز لا يتوقف، فاحفظه لمن صرف الوميض (Flash) أو اندفاعه بدل صرفه على هدف ما زال مصعقا."],"tipsEn":["Do not overlap the Summon: Tibbers recast with the Pyromania stun; wait for it to end or the target to flee, then pounce for an extra second of knockup.","Sit at 3 stacks and cast Molten Shield while advancing; the stun completes with speed and a shield for you and Tibbers only.","The Tibbers pounce is unstoppable, so save it for targets that already spent Flash or their dash."],"summaryAr":"صعق ثم انفجار ثم انقضاض محفوظ للهارب، بلا تداخل يضيع التحكم.","summaryEn":"Stun, burst, then a saved pounce for the fleeing target with no wasted overlap."}},
  Aphelios: {"lol":{"titleAr":"إفراغ الأقدم دائما وجمع الشاكرامات بالأحمر والأبيض","titleEn":"Empty the Older Weapon and Stack Chakrams with Red and White","level":"احترافي","levelEn":"Pro","tipsAr":["أفرغ سيفيروم (Severum) أولا ثم كاليبروم (Calibrum) ثم غرافيتم (Gravitum) ثم إنفيرنوم (Infernum)، وبعدها أفرغ الأقدم دائما، فتأتيك أزواج الأحمر والأبيض والأبيض والأخضر والأزرق والأحمر بترتيب معروف.","بزوج سيفيروم (Severum) وكريسيندوم (Crescendum) ألق الهجوم الكاسح (Onslaught) قريبا من بطل عدو لتجمع الشاكرامات وتتعالج، ثم بدّل إلى الأبيض واضرب من أقرب مسافة آمنة.","بزوج كريسيندوم (Crescendum) وكاليبروم (Calibrum) ضع الحارس (Sentry) في مدخل أو عشب فيعلّم بالأخضر، ثم بدّل واضرب العلامة من بعيد فتضرب بالأبيض وتجمع شاكراما، واحتفظ بانفجار إنفيرنوم (Infernum) الخارق للفريق المتجمع."],"tipsEn":["Empty Severum first, then Calibrum, Gravitum and Infernum, and from then on always empty the older weapon, so red with white, white with green and blue with red arrive in a known order.","With Severum and Crescendum, cast Onslaught close to an enemy champion to stack chakrams and heal, then swap to white and attack from the closest safe distance.","With Crescendum and Calibrum, place the Sentry in an entrance or brush so it marks with green, then swap and strike the mark from range to hit with white and gain a chakram, and save the Infernum ultimate burst for a grouped team."],"summaryAr":"ترتيب إفراغ ثابت، وشاكرامات تجمع بالأحمر، وبرج يعلّم بالأخضر.","summaryEn":"A fixed emptying order, chakrams stacked with red, and a sentry marking with green."}},
  AurelionSol: {
    lol: {
      titleAr: 'سحب المينيونز بـ E ثم حرقهم بـ Q لجمع Stardust بسرعة',
      titleEn: 'Aurelion Sol E-Q Stardust Farming & W Reset',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'حط E (Singularity) على موجة المينيونز الأول عشان تجمعهم وتاخد Stardust على كل مينيون يموت جواها بـ Q.',
        'اضغط W (Astral Flight) من الجنب وأنت بتضرب Q باستمرار؛ لو قتلت خصم بتاخد Reset لـ 90% من Cooldown الـ W!',
        'اضغط R (The Skies Descend) لما تكتمل 75 Stardust لعمل موجة صدمة ضخمة تهز الخريطة.'
      ],
      tipsEn: [
        'Cast E over waves and channel Q to farm maximum Stardust stacks safely.',
        'Fly with W while channeling Q; takedowns reset 90% of W’s cooldown.',
        'Hold empowered R (The Skies Descend) for objective teamfights.'
      ],
      summaryAr: 'تجميع Stardust بالـ E-Q والتحليق بـ W يجعل Aurelion Sol أقوى Late-Game Mage.',
      summaryEn: 'Efficient E-Q Stardust stacking scales Aurelion Sol into a late-game monster.'
    }
  },
  Aurora: {
    "lol": {
      "titleAr": "ثلاث إصابات باللعنة والغرابة والخروج بالحجاب المتصفر",
      "titleEn": "Three-Hit Curse Trades and Reset Veil Exits",
      "level": "أساسي",
      "levelEn": "Basic",
      "tipsAr": [
        "اللعنة المزدوجة ثم الغرابة ثم سحب اللعنة على الهدف نفسه ثلاث إصابات تكمل طرد الأرواح، فتأخذ ضرر نسبة الصحة والعلاج وأنت راجعة إلى الخلف بعيدا عن رده.",
        "تحرك بالعرض بعد رمي اللعنة المزدوجة قبل سحبها، فخط العودة يتبع مكانك الجديد ويمر على الهدف وهو يحاول الهرب من الخط الأول.",
        "انتظر نقص صحة الهدف قبل سحب اللعنة ما دامت قائمة، فضرر العودة يكبر مع الصحة الناقصة حتى 50% زيادة، والسحب يعمل مهما ابتعدت عن الهدف."
      ],
      "tipsEn": [
        "Twofold Hex, The Weirding, then the curse recall on the same target is three hits that complete Spirit Abjuration, giving percent health damage and healing while you hop backward away from the reply.",
        "Sidestep after throwing Twofold Hex before recalling it; the return line follows your new position and crosses the target as they dodge the first line.",
        "Wait for the target health to drop before recalling the curse while it lasts, because return damage grows with missing health up to 50% more and the recall works however far away you are."
      ],
      "summaryAr": "تبادل قصير من ثلاث إصابات يكمل طرد الأرواح، وخط عودة يتبع مكانك، وخروج بعبر الحجاب المتصفرة بعد أول قتلة.",
      "summaryEn": "Short three-hit trades complete Spirit Abjuration, the return line follows your position, and the reset Across the Veil gets you out after the first kill."
    },
    "wr": {
      "titleAr": "ثلاث إصابات باللعنة والغرابة والخروج بالحجاب المتصفر",
      "titleEn": "Three-Hit Curse Trades and Reset Veil Exits",
      "level": "أساسي",
      "levelEn": "Basic",
      "tipsAr": [
        "اللعنة المزدوجة ثم الغرابة ثم استدعاء اللعنة على الهدف نفسه ثلاث إصابات تكمل طرد الأرواح، فتأخذ ضرر نسبة الصحة والعلاج وأنت راجعة إلى الخلف.",
        "استدعاء اللعنة مداه غير محدود وضرره يكبر مع الصحة الناقصة، فاصب أولا وأنقص الصحة ثم استدع وأنت خارج مدى الرد تماما.",
        "تحرك بالعرض أو اقفز بعبر الحجاب بعد رمي اللعنة قبل استدعائها، فخط العودة يتبع مكانك الجديد ويمر على الهدف من زاوية لا يتوقعها."
      ],
      "tipsEn": [
        "Twofold Hex, The Weirding, then the curse recall on the same target is three hits that complete Spirit Abjuration, giving percent health damage and healing while you hop backward.",
        "The curse recall has unlimited range and grows with missing health, so land the first cast, chunk them, then recall from completely outside reply range.",
        "Sidestep or hop with Across the Veil after throwing the curse and before recalling it; the return line follows your new position and crosses the target from an unexpected angle."
      ],
      "summaryAr": "تبادل قصير من ثلاث إصابات يكمل طرد الأرواح، واستدعاء لعنة بلا حد للمدى، وخروج بعبر الحجاب المتصفرة بعد أول قتلة.",
      "summaryEn": "Short three-hit trades complete Spirit Abjuration, the curse recall has unlimited range, and the reset Across the Veil gets you out after the first kill."
    }
  },
  Azir: {
    lol: {
      titleAr: 'انزلاق شوريما وتوزيع الجنود على خطوط الطعن',
      titleEn: 'Shurima Shuffle and Soldier Stab Lines',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
              "أخر رمال قاهرة (Conquering Sands) إلى قرب نهاية اندفاع رمال متبدلة (Shifting Sands) في الانزلاق، فالإلقاء المبكر يقصر مسافتك والمتأخر يوقفك عند الجندي قبل أن تتحرك الجنود.",
              "ضع الجندي بجانب الموجة لا في قلبها، فيمر خط طعنته بالتوابع والخصم الواقف خلفهم في الضربة نفسها وتصعب عليه الزراعة بأمان.",
              "وزع الجنود على زوايا مختلفة بدل تكديسهم، فالجندي الثاني على الهدف نفسه يسبب 25% فقط، والتوزيع يغطي طريق هروب الخصم ويجبره على عبور خط طعنة أينما تحرك."
      ],
      tipsEn: [
              "Delay Conquering Sands until near the end of the Shifting Sands dash in the shuffle; casting early shortens your travel and casting late stops you at the soldier before the soldiers move.",
              "Place the soldier beside the wave rather than in its center, so one stab line crosses the minions and the enemy standing behind them and makes safe farming hard.",
              "Spread soldiers at different angles instead of stacking them, because a second soldier on the same target deals only 25% while spread soldiers cover the retreat path and force a stab line crossing wherever they move."
      ],
      summaryAr: 'أخر رمال قاهرة (Conquering Sands) في الانزلاق، ووزع الجنود على خطوط طعن مختلفة، فلا سرعة هجوم إضافية من ثلاثة جنود.',
      summaryEn: 'Delay Conquering Sands in the shuffle and spread soldiers on different stab lines; three soldiers grant no bonus attack speed.'
    }
  },
  Blitzcrank: {
    "lol": {
      "titleAr": "رفع مجهز أثناء السحب وإسكات يزيل الدروع",
      "titleEn": "Preloaded Knockup During the Pull and a Shield-Breaking Silence",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "فعّل قبضة القوة (Power Fist) أثناء طيران القبضة الصاروخية (Rocket Grab) فتخرج الضربة الرافعة لحظة وصول الهدف، ولا يجد وقتا للوميض (Flash) بين السحب والرفع.",
        "احتفظ بحقل ساكن (Static Field) لمن يعتمد على درع حماية مثل الحاجز (Barrier) أو قلادة سولاري الحديدية (Locket of the Iron Solari)، فإزالة الدرع قبل ضرر فريقك أقوى من ضرر المهارة نفسه.",
        "اجر بتسارع (Overdrive) نحو الخصم دون رمي الخطاف حتى يصرف الوميض (Flash) خوفا من الرفع، ثم اسحبه بالقبضة الصاروخية (Rocket Grab) وهو بلا وميض."
      ],
      "tipsEn": [
        "Activate Power Fist while Rocket Grab is in flight so the knockup attack fires the moment the target arrives, leaving no window to Flash between pull and knockup.",
        "Save Static Field for enemies who rely on a shield such as Barrier or Locket of the Iron Solari, because removing the shield before your team's damage is worth more than the ability's own damage.",
        "Run at the enemy with Overdrive without throwing the hook until they spend Flash fearing the knockup, then pull them with Rocket Grab while Flash is down."
      ],
      "summaryAr": "رفع مجهز أثناء السحب، وإسكات يزيل الدروع قبل ضرر الفريق، وسرعة تجبر الخصم على صرف الوميض.",
      "summaryEn": "A knockup preloaded during the pull, a silence that breaks shields before team damage, and speed that forces Flash."
    },
    "wr": {
      "titleAr": "رفع مجهز أثناء السحب وإسكات فوري ضد الهروب",
      "titleEn": "Preloaded Knockup During the Pull and Instant Silence Against Escapes",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "فعّل قبضة القوة (Power Fist) أثناء سحب الهدف بالقبضة الصاروخية (Rocket Grab) فتخرج الضربة الرافعة لحظة وصوله، ولا يجد وقتا للوميض (Flash) بين السحب والرفع.",
        "ضد هدف له اندفاع أو الوميض (Flash) جاهز فعّل المهارة الخارقة فور وصوله للإسكات ثم ارفعه بقبضة القوة (Power Fist)، فالمهارة الخارقة لا تعمل أثناء طيران اليد ولا تزيل الدروع هنا.",
        "لا تعيد تفعيل تسارع (Overdrive) إلا إن ضمنت الوصول أو النجاة، فإبطاؤك الذاتي بعدها 99% ويتركك واقفا ثانية كاملة أمام العدو."
      ],
      "tipsEn": [
        "Activate Power Fist while the target is being pulled by Rocket Grab so the knockup attack fires the moment they arrive, leaving no window to Flash between pull and knockup.",
        "Against a target with a dash or Flash ready, cast your ultimate immediately on arrival for the silence and then knock them up with Power Fist, because the ultimate cannot be cast while the hand is in flight and does not remove shields here.",
        "Do not recast Overdrive unless arrival or survival is guaranteed, because your self-slow afterwards is 99% and leaves you standing still for a full second in front of the enemy."
      ],
      "summaryAr": "رفع مجهز أثناء السحب، وإسكات فوري يغلق الاندفاع والوميض، وإعادة تفعيل سرعة لا تستعمل إلا مضمونة.",
      "summaryEn": "A knockup preloaded during the pull, an instant silence that closes dashes and Flash, and a speed recast used only when guaranteed."
    }
  },
  Bard: {
    "lol": {
      "titleAr": "صعق التكبيل الكوني نحو الجدران وتجميد البرج والهدف",
      "titleEn": "Wall-Angle Cosmic Binding Stuns and Turret or Objective Freezes",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "ارم التكبيل الكوني (Cosmic Binding) عبر تابع أمام الخصم أو على الخصم أمام جدار، فالمقذوف يكمل 300 وحدة خلف الهدف الأول ولا يصعق إلا إن وجد جدارا أو هدفا ثانيا.",
        "ضربة الميب والتكبيل الكوني (Cosmic Binding) إصابتان منفصلتان تفعلان الصعق الكهربائي (Electrocute) معا، فابدأ بضربة الميب من المستوى الأول ولا تحتاج ضربة ثالثة.",
        "جمد برج العدو بالقدر المخفف (Tempered Fate) لحظة الغوص تحته أو جمد وحشا ملحميا لتأخير إنهائه، واجمع الأجراس حين تكون الموجة مدفوعة وحامل ضررك آمنا."
      ],
      "tipsEn": [
        "Fire Cosmic Binding through a minion in front of the enemy or at an enemy before a wall, because the bolt continues 300 units behind the first target and only stuns if it finds terrain or a second target.",
        "A Meep attack and Cosmic Binding are separate hits that trigger Electrocute together, so start with the Meep attack from level 1 and you need no third hit.",
        "Freeze the enemy turret with Tempered Fate the moment you dive under it or freeze an epic monster to stall its finish, and collect chimes while the wave is pushed and your carry is safe."
      ],
      "summaryAr": "زوايا صعق نحو الجدران، وتبادل ميب يفعل الصعق الكهربائي، وتجميد برج أو وحش ملحمي يصنع فارق الخريطة.",
      "summaryEn": "Wall-angle stuns, a Meep trade that triggers Electrocute, and turret or epic monster freezes make the map difference."
    },
    "wr": {
      "titleAr": "صعق المهارة 1 نحو الجدران وتجميد البرج والهدف",
      "titleEn": "Wall-Angle Skill 1 Stuns and Turret or Objective Freezes",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "عند 3 أجراس تبدأ ضربة الميب في الإبطاء وعند 9 أجراس تصيب منطقة، فاجمع الأجراس الآمنة مبكرا لتصل إلى المستوى الثاني أولا ثم تتجول دون ترك حامل ضررك أمام دخول.",
        "المهارة 1 بلا جدار أو هدف ثان إبطاء فقط، فصوب بزاوية نحو جدار أو تابع خلف الخصم، وضربة الميب تعد إصابتين نحو الصعق الكهربائي (Electrocute) والمهارة 1 تكمله.",
        "المهارة الخارقة تجمد البرج والوحش الملحمي نفسه، فاستخدمها لتأخير إنهاء تنين أو بارون أو إيقاف ضرر برج أثناء غوص، وانتظر عند مخرج بوابة المهارة 3 بالمهارة 1 نحو جدار لمن يتبعك."
      ],
      "tipsEn": [
        "At 3 chimes Meep attacks start slowing and at 9 chimes they hit an area, so collect safe chimes early to hit level 2 first and roam without leaving your carry against hard engage.",
        "Skill 1 without a wall or second target only slows, so angle it toward terrain or a minion behind the enemy, and a Meep attack counts as two hits toward Electrocute with Skill 1 completing it.",
        "The ultimate freezes turrets and epic monsters themselves, so use it to stall a Dragon or Baron finish or stop turret damage during a dive, and wait at the Skill 3 portal exit with Skill 1 aimed at a wall for whoever follows."
      ],
      "summaryAr": "أجراس آمنة مبكرة، وصعق نحو الجدران يكمل الصعق الكهربائي، وتجميد برج أو وحش ملحمي يصنع فارق الخريطة.",
      "summaryEn": "Safe early chimes, wall-angle stuns completing Electrocute, and turret or epic monster freezes make the map difference."
    }
  },
  Belveth: {
    "lol": {
      "titleAr": "تناوب الاندفاع والضربة ومرجان معزز يضغط البرج",
      "titleEn": "Dash and Attack Weaving with Enhanced Coral Turret Pressure",
      "level": "متوسط",
      "levelEn": "Intermediate",
      "tipsAr": [
        "اضرب ضربة عادية بعد كل اندفاع فراغ (Void Surge)، فالاندفاع يعيد ضبط مؤقت ضربتك وكل إلقاء يمنحك سرعة هجوم إضافية قدرها 20% لمدة 3 ثوان، وفي أول اللعبة الانتظار بين الإلقاءات 4 ثوان فلا تصرف اتجاهين متتابعين بلا ضربة بينهما.",
        "الدوامة الملكية (Royal Maelstrom) تضرب أقل عدو نسبة صحة داخل نصف قطرها وتصيب هدفا لا تراه، فافتحها على هدف قليل الصحة أو لامتصاص انفجار، وألغها بعد 0.75 ثانية باندفاع إن خرج الهدف من نطاقها.",
        "استهلاك المرجان يستهلك كل المرجان الموجود دفعة واحدة ويمنحك طبقة خزامى وعلاجا عن كل استهلاك، والمرجان المعزز من يرقات الفراغ (Voidgrubs) أو رسول الوادي (Rift Herald) أو بارون ناشور (Baron Nashor) يخرج توابع فراغ من التوابع التي تموت قربك، فابق قرب الموجة عند الضغط على البرج."
      ],
      "tipsEn": [
        "Attack after every Void Surge, because the dash resets your attack timer and every cast grants 20% bonus attack speed for 3 seconds, and early the lockout between casts is 4 seconds so never spend two directions back to back with no attack between.",
        "Royal Maelstrom slashes the lowest health percentage enemy in its radius and can hit a target you cannot see, so open it on a low target or to absorb burst, and cancel it after 0.75 seconds with a dash if the target leaves the radius.",
        "Consuming coral consumes every existing coral at once and grants a Lavender stack and a heal, and Enhanced Void Coral from Voidgrubs, Rift Herald or Baron Nashor spawns Void Remora from minions dying near you, so stay near the wave while pushing the turret."
      ],
      "summaryAr": "ضربة بعد كل اندفاع، ودوامة ملكية على قليل الصحة أو لامتصاص الانفجار، ومرجان معزز مع الموجة يضغط البرج.",
      "summaryEn": "An attack after every dash, Royal Maelstrom on a low target or to absorb burst, and enhanced coral with the wave pressures the turret."
    }
  },
  Brand: {
    lol: {
      titleAr: "إشعال مضمون ثم صعق وانفجار اللهيب في التجمع",
      titleEn: "Guaranteed Ignite Into Stun and Blaze Detonation",
      level: "أساسي",
      levelEn: "Basic",
      tipsAr: [
              "أشعل تابعا أماميا بعمود النار (Pillar of Flame) ثم اضربه بالحريق الكبير (Conflagration)، فيتضاعف انتشار الاشتعال ويصل إلى حامل الضرر خلف الموجة، وبعدها يصبح صعق الحرق (Sear) جاهزا عليه.",
              "ارم الحرق (Sear) ثم أشعل الهدف بالحريق الكبير (Conflagration) قبل أن تصل الكرة، فيتحقق الصعق عند الإصابة لأن شرطه الاشتعال قبل الوصول لا قبل الإلقاء.",
              "في القتال الفردي اقترب خطوة قبل كارثة الحريق (Pyroclasm) حتى ترتد الكرة عليك وتعود إلى الخصم، فتكمل طبقات الاشتعال الثلاث بدل أن تضيع الارتدادات في الفراغ.",
              "لا ترم كارثة الحريق (Pyroclasm) على هدف وحيد بعيد، وانتظر بطلين على الأقل في مدى الارتداد أو موجة تابعين بجانب الهدف أو ممرا ضيقا عند هدف كبير.",
              "حين يقترب انفجار اللهيب (Blaze) بعد 2 ثانية ضع عمود النار (Pillar of Flame) على طريق خروج الهدف، فيختار بين الانفجار والعمود ولا يخرج سالما من الاثنين.",
              "بعد صولجان كريستال رايلاي (Rylai's Crystal Scepter) يبطئ حرقك الهدف مع كل مهارة، فابدأ بعمود النار (Pillar of Flame) من بعيد وسيصبح خط الحرق (Sear) للصعق أسهل بكثير."
      ],
      tipsEn: [
              "Ignite a front minion with Pillar of Flame then blast it with Conflagration so the doubled spread reaches the carry behind the wave, making your Sear stun ready on them.",
              "Throw Sear then ignite the target with Conflagration before the fireball arrives, so the stun triggers on impact because its condition is Blaze before arrival, not before the cast.",
              "In a duel step closer before Pyroclasm so the fireball bounces off you back onto the enemy and completes 3 Blaze stacks instead of wasting its bounces.",
              "Never throw Pyroclasm at a lone distant target; wait for at least two champions in bounce range, a minion wave beside the target, or a choke at an objective.",
              "As the Blaze detonation approaches after 2 seconds, place Pillar of Flame on the target escape path so they must choose between the explosion and the pillar.",
              "After Rylai's Crystal Scepter your burn slows with every ability, so open with Pillar of Flame from range and the Sear stun line becomes far easier."
      ],
      summaryAr: "أشعل أولا ثم اصعق، واجعل انفجار اللهيب وكارثة الحريق يصيبان تجمعا لا هدفا وحيدا بعيدا.",
      summaryEn: "Ignite first, then stun, and make the Blaze detonation and Pyroclasm hit a clump, not a lone distant target."
    },
    wr: {
      titleAr: "إشعال مضمون ثم صعق وانفجار اللهيب في التجمع",
      titleEn: "Guaranteed Ignite Into Stun and Blaze Detonation",
      level: "أساسي",
      levelEn: "Basic",
      tipsAr: [
              "أشعل تابعا أماميا بعمود النار (Pillar of Flame) ثم اضربه بالحريق الكبير (Conflagration)، فيتضاعف انتشار الاشتعال ويصل إلى حامل الضرر خلف الموجة، وبعدها يصبح صعق الحرق (Sear) جاهزا عليه.",
              "ارم الحرق (Sear) ثم أشعل الهدف بالحريق الكبير (Conflagration) قبل أن تصل الكرة، فيتحقق الصعق عند الإصابة لأن شرطه الاشتعال قبل الوصول لا قبل الإلقاء.",
              "في القتال الفردي اقترب خطوة قبل كارثة الحريق (Pyroclasm) حتى ترتد الكرة عليك وتعود إلى الخصم، فتكمل طبقات الاشتعال الثلاث بدل أن تضيع الارتدادات في الفراغ.",
              "لا ترم كارثة الحريق (Pyroclasm) على هدف وحيد بعيد، وانتظر بطلين على الأقل في مدى الارتداد أو موجة تابعين بجانب الهدف أو ممرا ضيقا عند هدف كبير.",
              "حين يقترب انفجار اللهيب (Blaze) بعد 2 ثانية ضع عمود النار (Pillar of Flame) على طريق خروج الهدف، فيختار بين الانفجار والعمود ولا يخرج سالما من الاثنين.",
              "بعد صولجان كريستال رايلاي (Rylai's Crystal Scepter) يبطئ حرقك الهدف مع كل مهارة، فابدأ بعمود النار (Pillar of Flame) من بعيد وسيصبح خط الحرق (Sear) للصعق أسهل بكثير."
      ],
      tipsEn: [
              "Ignite a front minion with Pillar of Flame then blast it with Conflagration so the doubled spread reaches the carry behind the wave, making your Sear stun ready on them.",
              "Throw Sear then ignite the target with Conflagration before the fireball arrives, so the stun triggers on impact because its condition is Blaze before arrival, not before the cast.",
              "In a duel step closer before Pyroclasm so the fireball bounces off you back onto the enemy and completes 3 Blaze stacks instead of wasting its bounces.",
              "Never throw Pyroclasm at a lone distant target; wait for at least two champions in bounce range, a minion wave beside the target, or a choke at an objective.",
              "As the Blaze detonation approaches after 2 seconds, place Pillar of Flame on the target escape path so they must choose between the explosion and the pillar.",
              "After Rylai's Crystal Scepter your burn slows with every ability, so open with Pillar of Flame from range and the Sear stun line becomes far easier."
      ],
      summaryAr: "أشعل أولا ثم اصعق، واجعل انفجار اللهيب والمهارة الخارقة يصيبان تجمعا لا هدفا وحيدا بعيدا.",
      summaryEn: "Ignite first, then stun, and make the Blaze detonation and the ultimate hit a clump, not a lone distant target."
    }
  },
  Braum: {
    lol: {
      titleAr: "علامة على هدف حامل الضرر ودرع في وجه أخطر مقذوف",
      titleEn: "Mark the Carry Target and Shield the Worst Projectile",
      level: "أساسي",
      levelEn: "Basic",
      tipsAr: [
              "ضع علامة أولى بعضة الشتاء (Winter's Bite) على الهدف الذي يضربه حامل ضررك الآن، لا على أقرب عدو إليك، فالصعق يحتاج ضربات الحلفاء بعد علامتك.",
              "بعد صعق هدف بدل علامتك إلى عدو ثان فورا، فالأول لا يقبل علامات جديدة ثواني، وضرباتك عليه في هذه المدة بضرر إضافي إن بقي قريبا.",
              "اقفز بقف خلفي (Stand Behind Me) إلى حامل ضررك وارفع الذي لا ينكسر (Unbreakable) أثناء القفزة، فيصل الدرع مرفوعا قبل أول مقذوف لا بعد وصولك.",
              "اقفز إلى تابع حليف أمامي في الخط لتقترب فجأة، ثم ضربة عادية أو عضة الشتاء (Winter's Bite) تبدأ العلامات وحامل ضررك خلفك يضرب.",
              "ارفع درعك في وجه أخطر مقذوف فقط واحفظ إلغاء أول ضرر له، فرفعه على وخز خفيف يتركك بلا حماية حين تأتي المهارة الحاسمة.",
              "حين يغوص عدو على حامل ضررك ضع علامة عليه أولا ثم الشق الجليدي (Glacial Fissure)، فيجتمع الرفع والإبطاء وصعق العلامات على الغواص نفسه."
      ],
      tipsEn: [
              "Put the first Winter's Bite mark on the target your carry is hitting now, not the enemy closest to you, because the stun needs allied attacks after your mark.",
              "After stunning one target, switch your mark to a second enemy at once, because the first cannot gain new marks for a few seconds and your attacks on them deal bonus damage if they stay close.",
              "Leap to your carry with Stand Behind Me and raise Unbreakable during the leap, so the shield arrives already up before the first projectile.",
              "Leap to a forward allied minion in lane to suddenly close distance, then a basic attack or Winter's Bite starts the marks while your carry hits from behind you.",
              "Raise your shield into the most dangerous projectile only and save the full first-hit negation for it, because spending it on light poke leaves you with no protection when the decisive ability comes.",
              "When an enemy dives your carry, mark them first and then cast Glacial Fissure, so the knock-up, the slow and the mark stun all land on the same diver."
      ],
      summaryAr: "علم الهدف الذي يضربه فريقك، واقفز لحامل ضررك وارفع درعك في وجه أخطر مقذوف.",
      summaryEn: "Mark the target your team is hitting, leap to your carry and raise your shield into the most dangerous projectile."
    },
    wr: {
      titleAr: "علامة على هدف حامل الضرر ودرع في وجه أخطر مقذوف",
      titleEn: "Mark the Carry Target and Shield the Worst Projectile",
      level: "أساسي",
      levelEn: "Basic",
      tipsAr: [
              "ضع علامة أولى بالمهارة الأولى على الهدف الذي يضربه حامل ضررك الآن، لا على أقرب عدو إليك، فالصعق يحتاج ضربات الحلفاء بعد علامتك.",
              "بعد صعق هدف بدل علامتك إلى عدو ثان فورا، فالأول لا يقبل علامات جديدة ثواني، وضرباتك عليه في هذه المدة بضرر إضافي إن بقي قريبا.",
              "اقفز بالمهارة الثانية إلى حامل ضررك وارفع المهارة الثالثة أثناء القفزة، فيصل الدرع مرفوعا قبل أول مقذوف لا بعد وصولك.",
              "اقفز بالمهارة الثانية إلى تابع حليف أمامي في الخط لتقترب فجأة، ثم المهارة الأولى تبدأ العلامات وحامل ضررك خلفك يضرب.",
              "ارفع درعك في وجه أخطر مقذوف فقط واحفظ إلغاء أول ضرر له، فرفعه على وخز خفيف يتركك بلا حماية حين تأتي المهارة الحاسمة.",
              "عند التنين قف عند مدخل الحفرة وضع علامة على أول وجه يدخل ونسق ضربات فريقك عليه، ولا توزع العلامات على الداخلين كلهم."
      ],
      tipsEn: [
              "Put the first Skill 1 mark on the target your carry is hitting now, not the enemy closest to you, because the stun needs allied attacks after your mark.",
              "After stunning one target, switch your mark to a second enemy at once, because the first cannot gain new marks for a few seconds and your attacks on them deal bonus damage if they stay close.",
              "Leap to your carry with Skill 2 and raise Skill 3 during the leap, so the shield arrives already up before the first projectile.",
              "Leap with Skill 2 to a forward allied minion in lane to suddenly close distance, then Skill 1 starts the marks while your carry hits from behind you.",
              "Raise your shield into the most dangerous projectile only and save the full first-hit negation for it, because spending it on light poke leaves you with no protection when the decisive ability comes.",
              "At dragon, stand at the pit entrance, mark the first enemy who walks in and focus your team's attacks on them instead of spreading marks across everyone entering."
      ],
      summaryAr: "علم الهدف الذي يضربه فريقك، واقفز لحامل ضررك وارفع درعك في وجه أخطر مقذوف.",
      summaryEn: "Mark the target your team is hitting, leap to your carry and raise your shield into the most dangerous projectile."
    }
  },
  Briar: {
    "lol": {
      "titleAr": "الخروج من الهياج بالصرخة وتبديل الهدف بالقفزة",
      "titleEn": "Leave Frenzy with the Scream and Switch Targets with the Leap",
      "level": "متوسط",
      "levelEn": "Intermediate",
      "tipsAr": [
        "إن سحبك هياج الدم (Blood Frenzy) تحت برج أو وسط الفريق اضغط الصرخة المجمدة (Chilling Scream) فورا وأطلقها مبكرا، ولا تشحنها كاملة إلا وجدار خلف العدو تريد صعقه به.",
        "أثناء الهياج اقفز باندفاع الرأس (Head Rush) إلى البطل الذي تريده فعلا لتبديل المطاردة إليه، وتجنب القفز إلى تابع أو وحش لأنه يوقف تفضيلك للأبطال.",
        "اقفز باندفاع الرأس (Head Rush) إلى حليف أو أداة رؤية أو نبتة غابة خلف جدار للهروب، فالقفزة لا تشترط عدوا وتصلح للخروج كما تصلح للدخول.",
        "احفظ العضة الخاطفة (Snack Attack) حتى تنقص صحة الهدف بضربات الهياج لأكبر ضرر وعلاج، وعض مبكرا فقط إن كان علاجها هو ما يبقيك حيا.",
        "لا تدخل هياج الدم (Blood Frenzy) بجانب موجة تابعين وهدفك البطل خلفها، فمطاردتك ستذهب لأقرب وحدة، واقترب أولا باندفاع الرأس (Head Rush) أو من جانب الموجة.",
        "ارم الموت المحقق (Certain Death) في خط خال تماما، فأول بطل في الطريق يصبح فريستك ولو كان المدافع الصلب، وانتظر ابتعاده عن حامل الضرر أو تحركك لزاوية نظيفة."
      ],
      "tipsEn": [
        "If Blood Frenzy drags you under a turret or into the team, press Chilling Scream at once and release early; only fully charge it with a wall behind the enemy to stun them into.",
        "During Frenzy, Head Rush onto the champion you truly want to switch the chase to them, and avoid leaping to a minion or monster because it stops your champion priority.",
        "Head Rush to an ally, ward or jungle plant behind a wall to escape, because the leap does not require an enemy and works for leaving as well as entering.",
        "Hold Snack Attack until Frenzy attacks have lowered the target health for the most damage and healing, and bite early only if its healing keeps you alive.",
        "Do not enter Blood Frenzy beside a minion wave when your target champion is behind it, because your chase goes to the nearest unit; get close first with Head Rush or from the side of the wave.",
        "Fire Certain Death down a completely clear line, because the first champion in the path becomes your prey even if it is the tank, and wait for him to step away from the carry or move to a clean angle."
      ],
      "summaryAr": "تحكمك في خروجك من الهياج واختيار هدف مطاردتك هو الفرق بين براير تقتل وبراير تسحب إلى موتها.",
      "summaryEn": "Controlling your Frenzy exit and choosing your chase target is the difference between a Briar who kills and a Briar dragged to her death."
    }
  },
  Caitlyn: {
    lol: {
      titleAr: "فخ تحت التثبيت وطلقة قبل الإصابة",
      titleEn: "Trap Under Crowd Control, Shot Before Headshot",
      level: "أساسي",
      levelEn: "Basic",
      tipsAr: [
        "جهز شحنات إصابة في الرأس (Headshot) من العشب قبل تقدم الخصم لآخر ضربة، فالضرب من العشب يشحن بضعف السرعة وضربتك الأولى تكون الأقوى.",
        "ضع مصيدة اليوردل (Yordle Snap Trap) تحت قدم هدف ثبته مساندك أولا، لا في وسط القتال، فالفخ يحتاج ثانية ليتفعل والتثبيت يضمن أن يطأه.",
        "بعد أن يطأ الهدف الفخ أطلق صانعة سلام بيلتوفر (Piltover Peacemaker) قبل الضربة العادية، فالمكشوف بالفخ يأخذ ضرر الطلقة كاملا ولو مرت على تابع قبله، ثم خذ إصابة في الرأس (Headshot) المعززة.",
        "أطلق شبكة عيار 90 (90 Caliber Net) إلى الخلف ثم صانعة سلام بيلتوفر (Piltover Peacemaker) أثناء الارتداد، فيخرج ضررك وأنت تبتعد والهدف مبطأ، لكن لا تفعلها إن كان غواص آخر ينتظر صرف شبكتك.",
        "حين يطاردك عدو في خط مستقيم ضع مصيدة اليوردل (Yordle Snap Trap) أثناء ارتداد الشبكة في طريق مطاردته لا تحت قدميه، فتتفعل قبل وصوله إليها.",
        "قبل حصار برج أو هدف كبير ازرع فخاخك عند المداخل وحول مكان وقوفك قبل بدء القتال، فالفخ المعد سلفا يثبت من يدخل ويمنحك إصابة بمدى مضاعف من أمانك.",
      ],
      tipsEn: [
        "Charge Headshot stacks from brush before the enemy steps up to last-hit, because brush attacks stack twice as fast and your first hit becomes your strongest.",
        "Place Yordle Snap Trap under a target your support already rooted, not into a moving fight, because the trap needs 1 second to arm and the root guarantees they spring it.",
        "After a target springs the trap, fire Piltover Peacemaker before the basic attack, because a trap-revealed enemy takes full shot damage even through a minion, then take the empowered Headshot.",
        "Fire 90 Caliber Net backward, then Piltover Peacemaker during the recoil, so your damage comes out while you back away from a slowed target, but never if another diver is waiting for your net to be spent.",
        "When an enemy chases you in a straight line, drop Yordle Snap Trap during the net recoil in their chase path rather than under their feet, so it arms before they reach it.",
        "Before a turret siege or a major objective, plant traps at the entrances and around your standing spot, because a pre-set trap roots whoever enters and grants a double-range Headshot from safety.",
      ],
      summaryAr: "جهز إصابتك من العشب، وثبت بالفخ تحت تحكم حليفك، وأطلق الطلقة الكاملة قبل الإصابة المعززة.",
      summaryEn: "Charge Headshot from brush, trap under ally crowd control, and fire the full-damage shot before the empowered Headshot."
    },
    wr: {
      titleAr: "فخ عند المدخل وشبكة للخلف",
      titleEn: "Trap the Entrance, Net Backward",
      level: "أساسي",
      levelEn: "Basic",
      tipsAr: [
        "جهز إصابة في الرأس (Headshot) من العشب قبل تقدم الخصم لآخر ضربة، فالضرب من العشب يشحن بضعف السرعة والعداد تحت المانا يخبرك بقربها.",
        "ضع مصيدة اليوردل (Yordle Snap Trap) تحت هدف ثبته حليفك بالنقر على زرها، ثم خذ إصابة الفخ المعززة وأطلق صانعة سلام بيلتوفر (Piltover Peacemaker) كاملة الضرر عليه وهو مثبت.",
        "أطلق شبكة عيار 90 (90 Caliber Net) إلى الخلف ثم صانعة سلام بيلتوفر (Piltover Peacemaker) أثناء الارتداد، فيخرج ضررك وأنت تنسحب والهدف مبطأ، ولا تفعلها وغواص آخر ينتظر صرف شبكتك.",
        "قبل غوص متوقع ضع فخا عند قدميك وآخر عند مدخل النهر أو العشب، فشحناتك محدودة والفخ المعد سلفا يثبت من يصلك ويمنحك إصابة بمدى مضاعف.",
        "حين يطاردك عدو وجّه الشبكة عكس اتجاه هروبك فوق جدار رقيق إن أمكن، فتكسب مسافة وجدارا بينك وبينه لا مسافة فقط.",
        "عند التنين أو البارون ازرع فخاخك عند المداخل قبل بدء القتال وقف بأقصى مدى، واترك الطلقة الحاسمة (Ace in the Hole) لهارب قليل الصحة لا يعترض خطها مدافع.",
      ],
      tipsEn: [
        "Charge Headshot from brush before the enemy steps up to last-hit, because brush attacks stack twice as fast and the counter under your mana bar tells you how close it is.",
        "Tap Yordle Snap Trap under a target your ally rooted, then take the empowered trap Headshot and a full-damage Piltover Peacemaker while they are held.",
        "Fire 90 Caliber Net backward, then Piltover Peacemaker during the recoil, so your damage comes out while you retreat from a slowed target, and never while another diver waits for your net.",
        "Before an expected dive, place a trap at your feet and another at the river or brush entrance, because charges are limited and a pre-set trap roots whoever reaches you for a double-range Headshot.",
        "When chased, aim the net opposite your escape over a thin wall when possible, gaining a wall between you and the chaser rather than distance alone.",
        "Around Dragon or Baron, plant traps at the entrances before the fight and stand at maximum range, saving Ace in the Hole for a low fleeing target no tank can cover.",
      ],
      summaryAr: "ازرع فخاخك عند المداخل قبل القتال، وخذ إصابة الفخ من مداها المضاعف، واترك الشبكة لهروبك.",
      summaryEn: "Plant traps at entrances before fights, take trap Headshots from doubled range, and save the net for your escape."
    }
  },
  Cassiopeia: {
    lol: {
      titleAr: 'حبس الاندفاع بغيوم السم ومفاجأة نظرة التحجير مع الوميض',
      titleEn: 'Ground the Dive with Miasma and Surprise with Petrifying Gaze Flash',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
              "ضع غيوم السم (Miasma) تحت قدمي من سيندفع أو في طريق هروبه، فداخلها لا اندفاع ولا وميض (Flash)، ثم أصبه بانفجار السم (Noxious Blast) وكرر الناب المزدوج (Twin Fang) وهو محبوس في السم.",
              "أطلق نظرة التحجير (Petrifying Gaze) ثم اومض بالوميض (Flash) إلى الأمام فورا قبل خروجها، فيصلك المخروط إلى خصوم وجههم إليك قبل أن يديروا ظهورهم، واتجاه المخروط لا يتغير بالوميض (Flash).",
              "لا تكرر الناب المزدوج (Twin Fang) على غير المسموم إلا لإنهاء قتلة، فبلا سم لا ضرر إضافي ولا علاج وتفرغ المانا.",
              "تحرك بسرعة انفجار السم (Noxious Blast) بين كل ناب مزدوج (Twin Fang) وآخر، فسرعتك تقويها رشاقة الأفعى (Serpentine Grace) وهي دفاعك بدل الوقوف مكانك.",
              "احفظ غيوم السم (Miasma) لصد الغواصين في القتال الجماعي إن لم يكن معك من يحميك، فمنع اندفاعهم أهم من ضررها.",
              "أنه التابعين بالناب المزدوج (Twin Fang) لتعود إليك تكلفته من المانا، فتستطيع مواصلة الضغط بانفجار السم (Noxious Blast) دون أن تجف ماناك مبكرا."
      ],
      tipsEn: [
              "Place Miasma under whoever will dash or on his retreat path, because inside it there is no dash and no Flash, then hit Noxious Blast and repeat Twin Fang while he is trapped in poison.",
              "Cast Petrifying Gaze then Flash forward at once before it fires, so the cone reaches enemies facing you before they turn away, and Flash does not change the cone direction.",
              "Never repeat Twin Fang on an unpoisoned target except to finish a kill, because without poison there is no bonus damage, no healing, and your mana empties.",
              "Move with Noxious Blast speed between every Twin Fang, because Serpentine Grace strengthens that speed and it is your defense instead of standing still.",
              "Hold Miasma to stop divers in teamfights when nobody peels for you, because blocking their dash matters more than its damage.",
              "Finish minions with Twin Fang to refund its mana cost, so you can keep pressuring with Noxious Blast without running dry early."
      ],
      summaryAr: 'سم يفتح أنيابا تعالجك، وغيوم تمنع الاندفاع والهروب، ونظرة تصعق من وجهه إليك.',
      summaryEn: 'Poison opens healing fangs, clouds deny dashes and escape, and the gaze stuns whoever faces you.'
    }
  },
  Chogath: {
    "lol": {
      "titleAr": "إبطاء الأشواك وتصدع مضمون وعضة عند العتبة",
      "titleEn": "Spike Slow, Guaranteed Rupture and Threshold Bite",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "فعل الأشواك الحادة (Vorpal Spikes) واضرب الهدف أولا فيبطأ، ثم ضع التصدع (Rupture) على طريق رجوعه وهو بطيء، فتصيب الدائرة التي كانت تخطئ الهدف السريع.",
        "أسكت الهدف بالصرخة المتوحشة (Feral Scream) قبل الوليمة (Feast) مباشرة، فلا يستطيع الوميض (Flash) ولا درع نفسه ولا العلاج لحظة العضة.",
        "على التنين والبارون اجمع الوليمة (Feast) مع العقاب (Smite) في اللحظة نفسها، فضررها الحقيقي على غير الأبطال مع العقاب أكبر تأمين عندك، ولا تصرفها على تابع قبل الهدف إن اكتملت طبقات التوابع الست.",
        "خذ طبقات الوليمة (Feast) الست الأولى من التوابع والوحوش غير الخارقة مبكرا كلما عادت، ثم احفظها بعد ذلك للأبطال والوحوش الخارقة وحدها فلا نمو من غيرهم.",
        "ضع التصدع (Rupture) تحت قدميك ضد من يندفع عليك أو على صفك الخلفي، فإصابته عندها أسهل بكثير من إلقائه هجوميا من أقصى مدى على هدف منتبه.",
        "اضرب ضربة عادية ثم فعل الأشواك الحادة (Vorpal Spikes) فورا، فتفعيلها يصفر مؤقت ضربتك فتأتي ضربة الأشواك الأولى بلا انتظار وتكمل وابل النصال (Hail of Blades) ضرباته السريعة الثلاث."
      ],
      "tipsEn": [
        "Activate Vorpal Spikes and hit the target first so he is slowed, then place Rupture on his retreat path while he is slow; the circle that misses a fast target now lands.",
        "Silence the target with Feral Scream right before Feast, so he cannot Flash, shield himself or heal at the moment of the bite.",
        "On Dragon and Baron combine Feast with Smite in the same moment; its true damage against non-champions plus Smite is your biggest secure, and do not spend it on a minion before the objective once your six minion stacks are capped.",
        "Take your first six Feast stacks from minions and non-epic monsters early whenever it returns, then save it strictly for champions and epic monsters, the only growth left.",
        "Drop Rupture at your own feet against divers heading for you or your backline; landing it there is far easier than a maximum range offensive cast on an alert target.",
        "Basic attack first, then activate Vorpal Spikes immediately; activation resets your attack timer so the first spike attack comes with no wait and completes your Hail of Blades rapid three hits."
      ],
      "summaryAr": "إبطاء يجعل الرفع يصيب، وإسكات يلغي النجاة، ووليمة تختم بطبقة دائمة.",
      "summaryEn": "Slow makes the knockup land, silence removes survival, and Feast ends it with a permanent stack."
    },
    "wr": {
      "titleAr": "إبطاء الأشواك وتصدع مضمون وخارقة عند العتبة",
      "titleEn": "Spike Slow, Guaranteed Rupture and Threshold Ultimate",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "فعل المهارة الثالثة الأشواك الحادة (Vorpal Spikes) قبل ضربتك الأولى لا بعدها، فيبدأ الإبطاء من أول لمسة وتضع المهارة الأولى التصدع (Rupture) على طريق هروب الهدف وهو بطيء.",
        "المهارة الأولى التصدع (Rupture) وحدها تتفادى، فألقها من عشب أو بعد إبطاء أشواك مهارتك الثالثة أو فوق تحكم حليف، ولا ترمها من بعيد على بطل منتبه.",
        "أسكت الهدف بالمهارة الثانية الصرخة المتوحشة (Feral Scream) بعد رفع مهارتك الأولى وقبل خارقتك، فلا يندفع ولا يومض ولا يدرع نفسه لحظة العضة.",
        "تعلم عتبة قتل مهارتك الخارقة الوليمة (Feast) بدقة قبل إلقائها، فإلقاؤها بلا قتل يضيع نموك وأقوى أداة تأمين أهداف عندك معا.",
        "على التنين والبارون اجمع مهارتك الخارقة مع العقاب (Smite) في اللحظة نفسها لتأمين بضرر حقيقي ينافس عقاب غابة العدو، ولا تصرفها على موجة قبل هدف قريب إن اكتملت طبقات التوابع الست.",
        "خذ طبقات مهارتك الخارقة الست الأولى من التوابع والوحوش غير الخارقة مبكرا من المستوى 5، ثم احفظها للأبطال والوحوش الخارقة، فتأخير النمو يتركك أصغر من خصمك طوال منتصف المباراة."
      ],
      "tipsEn": [
        "Activate Skill 3 Vorpal Spikes before your first attack, not after, so the slow starts from the first touch and Skill 1 Rupture lands on the slowed target retreat path.",
        "Skill 1 Rupture alone gets dodged, so cast it from brush, after your Skill 3 spike slow, or over allied control, never from range at an alert champion.",
        "Silence the target with Skill 2 Feral Scream after your Skill 1 knockup and before your ultimate, so he cannot dash, Flash or shield at the moment of the bite.",
        "Learn your ultimate Feast kill threshold exactly before casting; casting without a kill wastes your growth and your best objective secure together.",
        "On Dragon and Baron combine your ultimate with Smite in the same moment for a true damage secure that rivals the enemy jungler Smite, and do not spend it on a wave before a nearby objective once your six minion stacks are capped.",
        "Take your first six ultimate stacks from minions and non-epic monsters early from level 5, then save it for champions and epic monsters; delaying growth leaves you smaller than your opponent through the mid game."
      ],
      "summaryAr": "نمو أبكر من المستوى 5، وعلاج يتضاعف من الأبطال والأبراج والوحوش الخارقة، وطبقات لا تضيع.",
      "summaryEn": "Earlier growth from level 5, doubled healing from champions, turrets and epic monsters, and stacks that never fade."
    }
  },
  Corki: {
    "lol": {
      "titleAr": "صاروخ كبير جاهز ورشاش يقلل المقاومة وضرر حقيقي",
      "titleEn": "Ready Big One, Gatling Shred and True Damage",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "احسب صواريخ وابل الصواريخ (Missile Barrage) وادخل القتال والصاروخ الكبير (Big One) جاهز أو يفصله صاروخ واحد، ولا تفرغه على التوابع قبل هدف مهم.",
        "شغل رشاش غاتلينغ (Gatling Gun) وأنت مواجه الصف الأمامي، ثم ناوب بين الضربة العادية والقنبلة الفسفورية (Phosphorus Bomb) والصواريخ حتى يبقى تقليل المقاومة عاملا.",
        "كل ضربة عادية بين الصواريخ تستفيد من ذخائر الهيكستيك (Hextech Munitions) ومن نصل التعويذة (Spellblade) وتقصر انتظار الصاروخ التالي، فلا ترم الصواريخ وحدها وأنت في مدى ضرب آمن.",
        "استخدم القنبلة الفسفورية (Phosphorus Bomb) لكشف العشب ومداخل النهر قبل عبورها، فكشفها يدوم 6 ثوان ويحميك من كمين.",
        "ألق رشاش غاتلينغ (Gatling Gun) أثناء طيران فالكيري (Valkyrie) حين تهرب من غائص، فيلحقه تقليل المقاومة والنار وأنت تبتعد فوق الجدار.",
        "صوب الصاروخ على تابع ملاصق للبطل حين يختبئ خلف موجته، فيصيبه انفجار المنطقة، واختر خطا خاليا من التوابع حين تريد الصاروخ نفسه على البطل."
      ],
      "tipsEn": [
        "Count your Missile Barrage stock and enter fights with a Big One ready or one missile away; do not spend it on minions before an important objective.",
        "Start Gatling Gun while facing the frontline, then weave basic attack, Phosphorus Bomb and missiles so the resistance shred stays active.",
        "Every basic attack between missiles uses Hextech Munitions and Spellblade and shortens the next missile's wait, so do not fire missiles alone while in safe attack range.",
        "Use Phosphorus Bomb to reveal brush and river entrances before crossing them; the reveal lasts 6 seconds and guards you from ambushes.",
        "Cast Gatling Gun during Valkyrie flight when escaping a diver, so shred and fire follow him while you leave over the wall.",
        "Aim a missile at a minion hugging the champion when he hides behind his wave so the blast touches him, and pick a clear line when you want the missile itself on the champion."
      ],
      "summaryAr": "ذخيرة محسوبة وتقليل مقاومة يجعل كل ضربة وصاروخ أثقل.",
      "summaryEn": "Counted ammunition and shred make every attack and missile heavier."
    },
    "wr": {
      "titleAr": "حزمة قبل الهدف وصواريخ كبيرة وضرر حقيقي",
      "titleEn": "Package Before the Objective, Big Ones and True Damage",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "أصب أبطال العدو بمهارتك الخارقة وابل الصواريخ (Missile Barrage) ست مرات قبل التنين أو البارون، ثم خذ الحزمة (The Package) قبل اختفائها واضرب صواريخها الكبيرة الأربعة من بعيد.",
        "احسب صواريخك وادخل القتال والصاروخ الكبير (Big One) جاهز أو يفصله صاروخ واحد، ولا تفرغه على التوابع قبل هدف مهم.",
        "شغل رشاش غاتلينغ (Gatling Gun) وأنت قريب ومواجه الصف الأمامي، ثم ناوب بين الضربة العادية والقنبلة الفسفورية (Phosphorus Bomb) والصواريخ حتى يبقى تقليل المقاومة عاملا.",
        "كل ضربة عادية بين الصواريخ تستفيد من ذخائر الهيكستيك (Hextech Munitions) ومن نصل التعويذة (Spellblade) وتقصر انتظار الصاروخ التالي، فلا ترم الصواريخ وحدها وأنت في مدى ضرب آمن.",
        "استخدم القنبلة الفسفورية (Phosphorus Bomb) لكشف العشب ومداخل النهر قبل عبورها، فتكشف المنطقة والأبطال المصابين وتحميك من كمين.",
        "صوب الصاروخ على تابع ملاصق للبطل حين يختبئ خلف موجته، فيصيبه انفجار المنطقة، واختر خطا خاليا من التوابع حين تريد الصاروخ نفسه على البطل."
      ],
      "tipsEn": [
        "Hit enemy champions with your ultimate, Missile Barrage, 6 times before Dragon or Baron, then take The Package before it disappears and fire its 4 Big One missiles from range.",
        "Count your missiles and enter fights with a Big One ready or one missile away; do not spend it on minions before an important objective.",
        "Start Gatling Gun close and facing the frontline, then weave basic attack, Phosphorus Bomb and missiles so the resistance shred stays active.",
        "Every basic attack between missiles uses Hextech Munitions and Spellblade and shortens the next missile's wait, so do not fire missiles alone while in safe attack range.",
        "Use Phosphorus Bomb to reveal brush and river entrances before crossing them; it reveals the area and champions hit and guards you from ambushes.",
        "Aim a missile at a minion hugging the champion when he hides behind his wave so the blast touches him, and pick a clear line when you want the missile itself on the champion."
      ],
      "summaryAr": "ست إصابات تنزل الحزمة، وأربعة صواريخ كبيرة تقلب قتال الهدف.",
      "summaryEn": "Six hits deliver The Package, and four Big One missiles flip the objective fight."
    }
  },
  Darius: {
    "lol": {
      "titleAr": "خمس طبقات ونصل خارجي وسلسلة مقصلة",
      "titleEn": "Five Stacks, Outer Blade and Guillotine Chain",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "اضرب ضربة عادية ثم الضربة المعيقة (Crippling Strike) فورا فتضيف طبقتين بسرعة، ثم اخط خطوة إلى الخلف والكنس بالإبادة (Decimate) ليصيب النصل الخارجي فتكمل ثلاث طبقات مع العلاج.",
        "بعد سحب القبض (Apprehend) لا تكنس وأنت ملتصق بالهدف، بل اضرب ضربة عادية والضربة المعيقة (Crippling Strike) ثم اخط إلى الخلف حتى يقع الهدف على النصل الخارجي لا على المقبض.",
        "احفظ القبض (Apprehend) لقطع اندفاع الخصم أو سحبه وهو يهرب، فانتظاره 26 إلى 16 ثانية وخيبته تتركك بلا وسيلة وصول وهدفك يبتعد عنك بأمان.",
        "اقتل تابعا بالضربة المعيقة (Crippling Strike) قبل التبادل فتسترد المانا ونصف انتظارها، ثم ادخل على البطل وبطؤها جاهز تقريبا من جديد.",
        "حين يعمل جبروت نوكسوس (Noxian Might) انقل خمس طبقات إلى هدف جديد بضربة واحدة أو بنصل الإبادة (Decimate) وجدد الجبروت قبل انتهاء ثوانيه الخمس، ولا تطارد هدفا بعيدا فتفقده في الطريق.",
        "أعد وضع نصل الإبادة (Decimate) بالوميض (Flash) أثناء تجهيزها حين يهرب الهدف من حافتها أو يتجمع فريقهم، بشرط أن يكون العلاج أو القتل حاسما لأن الوميض انتظار طويل لا يصرف للزينة."
      ],
      "tipsEn": [
        "Basic attack, then Crippling Strike at once for two fast stacks, then step back and swing Decimate so the outer blade lands for a third stack and the heal.",
        "After an Apprehend pull do not swing glued to the target; basic attack, Crippling Strike, then step back so the target stands on the outer blade, not the handle.",
        "Hold Apprehend to cut off a dash or drag back a fleeing enemy; its 26 to 16 second cooldown means a miss leaves you with no way in while they walk away safely.",
        "Kill a minion with Crippling Strike before trading to refund its mana and half its cooldown, then engage the champion with the slow nearly ready again.",
        "When Noxian Might is active, pass five stacks to a new target with one hit or a Decimate blade and refresh it before its 5 seconds end; do not chase a distant target and lose it on the way.",
        "Reposition the Decimate blade with Flash during its windup when a target escapes its edge or their team groups, only when the heal or kill is decisive, because Flash is a long cooldown not spent for show."
      ],
      "summaryAr": "طبقات كاملة على هدف واحد ثم مقصلة تقتل وتفتح التي بعدها.",
      "summaryEn": "Full stacks on one target, then a Guillotine kill that opens the next."
    },
    "wr": {
      "titleAr": "خمس طبقات ونصل خارجي وتجديد خارقة",
      "titleEn": "Five Stacks, Outer Blade and Ultimate Reset",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "اضرب ضربة عادية ثم المهارة الثانية الضربة المعيقة (Crippling Strike) فورا فتضيف طبقتين بسرعة، ثم اخط خطوة إلى الخلف والكنس بالمهارة الأولى الإبادة (Decimate) ليصيب النصل الخارجي فتكمل ثلاث طبقات مع العلاج.",
        "بعد سحب المهارة الثالثة القبض (Apprehend) لا تكنس وأنت ملتصق بالهدف، بل اضرب ضربة عادية والمهارة الثانية ثم اخط إلى الخلف حتى يقع الهدف على النصل الخارجي لا على المقبض، وبطء السحب هنا يدوم 1.5 ثانية فيمنحك الوقت.",
        "احفظ المهارة الثالثة لقطع اندفاع الخصم أو سحبه وهو يهرب، فانتظارها 18 إلى 12 ثانية وخيبتها تتركك بلا وسيلة وصول وهدفك يبتعد عنك بأمان.",
        "اقتل تابعا بالمهارة الثانية قبل التبادل فتسترد كل المانا ونصف انتظارها، ثم ادخل على البطل وبطؤها جاهز تقريبا من جديد.",
        "لا تصرف مهارتك الخارقة قبل خمس طبقات إلا إن حسبت قتلها مؤكدا، فقتلها يجدد انتظارها كاملا ويرد ماناها ويدخلك جبروت نوكسوس (Noxian Might) لسلسلة الإعدام.",
        "فعّل كاسر الخطى (Stridebreaker) بعد سحب المهارة الثالثة فيندفع بك وبطؤه يبقي الهدف داخل نصل المهارة الأولى، فتكمل طبقاتك وعلاجك بدل أن يخرج من الحافة."
      ],
      "tipsEn": [
        "Basic attack, then skill 2 Crippling Strike at once for two fast stacks, then step back and swing skill 1 Decimate so the outer blade lands for a third stack and the heal.",
        "After a skill 3 Apprehend pull do not swing glued to the target; basic attack, skill 2, then step back so the target stands on the outer blade, not the handle, and the pull slow here lasts 1.5 seconds, giving you the time.",
        "Hold skill 3 to cut off a dash or drag back a fleeing enemy; its 18 to 12 second cooldown means a miss leaves you with no way in while they walk away safely.",
        "Kill a minion with skill 2 before trading to refund all its mana and half its cooldown, then engage the champion with the slow nearly ready again.",
        "Do not spend your ultimate before five stacks unless you have counted a certain kill, because its kill resets the cooldown completely, refunds the mana and grants Noxian Might for the execution chain.",
        "Activate Stridebreaker after a skill 3 pull so its dash and slow keep the target inside your skill 1 blade, completing your stacks and heal instead of letting them leave the edge."
      ],
      "summaryAr": "طبقات كاملة على هدف واحد ثم خارقة تقتل وتجدد انتظارها.",
      "summaryEn": "Full stacks on one target, then an ultimate kill that resets its cooldown."
    }
  },
  Diana: {
    "lol": {
      "titleAr": "علامة واندفاع معاد وسحب متعدد",
      "titleEn": "Moonlight, Reset Dash and Multi Pull",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "حضّر ضربتين من نصل ضوء القمر (Moonsilver Blade) على التوابع أو الوحوش قبل الدخول، فتكون أول ضربة داخل الاشتباك هي ضربة الكنس الجماعية لا ضربة عادية.",
        "ضربة الهلال (Crescent Strike) ثم الاندفاع القمري (Lunar Rush) على المعلّم يعيد الاندفاع بعد 0.25 ثانية، لكن العلامة تستهلك من كل الأعداء فلا اندفاع ثالث من الضربة نفسها؛ الثاني للملاحقة أو الخروج فقط.",
        "فعّل الشلال الشاحب (Pale Cascade) أثناء الاندفاع أو فور الوصول حتى تنفجر الكرات الثلاث على الهدف ويمتص الدرع المتجدد الرد طوال الاشتباك.",
        "في القتال الجماعي: ضربة الهلال (Crescent Strike) على المتجمعين ثم الاندفاع إلى الوسط ثم سقوط القمر (Moonfall)، وإن كان التركيز عليك فعّل ساعة زونيا الرملية (Zhonya's Hourglass) بعد السحب لتعيش حتى ينزل الضرر بعد ثانية.",
        "سقوط القمر (Moonfall) ثم الوميض (Flash) فورا يضع السحب في قلب تجمع أبعد من مدى الخارقة العادي، وبعده ضربة الهلال (Crescent Strike) تمنحك علامة واندفاعا معادا؛ لا تصرفه إلا لسحب حاسم لأن انتظاره طويل.",
        "إن علّمت ضربة الهلال (Crescent Strike) أكثر من عدو فاختر هدف الاندفاع بموقعه لا بقربه، واحفظ الاندفاع الثاني للخروج إن لم يكن القتل مضمونا بدل مطاردة هدف ثان في وسط فريقهم."
      ],
      "tipsEn": [
        "Prime two Moonsilver Blade attacks on minions or monsters before going in, so your first attack inside the fight is the cleaving strike rather than a plain basic attack.",
        "Crescent Strike into Lunar Rush on a Moonlit target resets the dash after 0.25 seconds, but Moonlight is consumed from every enemy, so there is no third dash from the same cast; the second is for chasing or leaving only.",
        "Activate Pale Cascade during the dash or the moment you arrive so all three orbs detonate on the target and the refreshed shield absorbs the answer throughout the trade.",
        "In a team fight: Crescent Strike the grouped enemies, Lunar Rush into the middle, then Moonfall, and if the focus is on you activate Zhonya's Hourglass after the pull to live until the damage falls after 1 second.",
        "Moonfall into Flash immediately places the pull in the middle of a group beyond the ultimate's normal reach, and Crescent Strike afterward grants Moonlight and a reset dash; spend it only for a decisive pull because its cooldown is long.",
        "If Crescent Strike marks several enemies, choose your dash target by position rather than proximity, and keep the second dash for leaving if the kill is not guaranteed instead of chasing a second target inside their team."
      ],
      "summaryAr": "علّم بضربة الهلال ثم اندفع واخرج بالاندفاع المعاد، وفي التجمع اسحب بسقوط القمر وابق حيا حتى ينزل ضرره.",
      "summaryEn": "Mark with Crescent Strike, dash in and leave on the reset; in a group, pull with Moonfall and stay alive until its damage falls."
    },
    "wr": {
      "titleAr": "علامة واندفاع معاد وخارقة مشحونة متحركة",
      "titleEn": "Moonlight, Reset Dash and a Moving Charged Ultimate",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "حضّر ضربتين من نصل ضوء القمر (Moonsilver Blade) على التوابع أو الوحوش قبل الدخول، فتكون أول ضربة داخل الاشتباك هي ضربة الكنس الجماعية.",
        "المهارة الأولى ضربة الهلال (Crescent Strike) ثم المهارة الثالثة على المعلّم يعيد الاندفاع بعد 0.5 ثانية، فاحفظ الاندفاع الثاني للخروج إلى تابع أو لملاحقة الهارب لا لهدف ثان في وسط فريقهم.",
        "فعّل المهارة الثانية الشلال الشاحب (Pale Cascade) أثناء الاندفاع أو فور الوصول حتى تنفجر الكرات الثلاث ويتجدد درعك أثناء الاشتباك لا بعده.",
        "لا تشحن المهارة الخارقة سقوط القمر (Moonfall) كاملا دائما؛ نحو ثلثي الشحن غالبا يكفي ضررا وبطأ وعلامة قبل أن يخرج الأعداء من المنطقة المتسعة.",
        "ابدأ شحن مهارتك الخارقة من زاوية أو خلف تضاريس ثم تحرك أو اندفع بالمهارة الثالثة أو الوميض (Flash) أثناء الشحن، فوضع المنطقة على الصف الخلفي أهم من الشحن الكامل.",
        "علامة مهارتك الخارقة تعيد فتح المهارة الثالثة بعد الهبوط، فاستعمل الاندفاع المعاد لتنظيف هارب معلّم أو للخروج إن انقلب القتال عليك."
      ],
      "tipsEn": [
        "Prime two Moonsilver Blade attacks on minions or monsters before going in, so your first attack inside the fight is the cleaving strike.",
        "Skill 1 Crescent Strike into skill 3 on a Moonlit target resets the dash after 0.5 seconds; keep the second dash for leaving to a minion or chasing a runner, not for a second target inside their team.",
        "Activate skill 2 Pale Cascade during the dash or the moment you arrive so all three orbs detonate and your shield refreshes during the trade, not after it.",
        "Do not always charge your ultimate Moonfall fully; around two thirds of the charge usually gives enough damage, slow and Moonlight before enemies leave the expanding area.",
        "Start charging your ultimate from an angle or behind terrain, then move, dash with skill 3 or Flash during the charge; placing the area on the back line matters more than a full charge.",
        "Your ultimate's Moonlight reopens skill 3 after it falls, so spend the reset dash cleaning up a marked runner or leaving if the fight turns on you."
      ],
      "summaryAr": "علّم بالمهارة الأولى ثم اندفع واخرج بالاندفاع المعاد، واشحن مهارتك الخارقة وأنت تتحرك نحو الصف الخلفي.",
      "summaryEn": "Mark with skill 1, dash in and leave on the reset; charge your ultimate while moving toward the back line."
    }
  },
  DrMundo: {
    "lol": {
      "titleAr": "علبة ومنشار وعلاج مؤجل",
      "titleEn": "Canister, Bonesaw and Delayed Healing",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "شغل صاعق القلب (Heart Zapper) قبل تسلسل الخصم لا بعده، وفجره وأنت ملتصق ببطل عدو ليعود 100% من المخزن بدل 50%.",
        "العلبة تسقط باتجاه مصدر التثبيت، فخطط لطريق أخذها ولا تركض خلفها إلى خطاف أو برج، واجعل العدو يختار بين ضربك وإنكارها.",
        "اقتل تابعا بإصابة القوة الغاشمة (Blunt Force Trauma) أمام بطل عدو فيطير جسده إليه مضايقة من مدى أبعد من ضربتك.",
        "ألق منشار العظم الملوث (Infected Bonesaw) من فتحة في الموجة أو حين يقترب الخصم لأخذ تابع؛ إصابته ترد تكلفته كلها على بطل وتبطئه بنسبة 40% مدة ثانيتين فتفتح التبادل.",
        "ألق الجرعة القصوى (Maximum Dosage) وصحتك ناقصة وفي قلب القتال، وفي رتبتها الثالثة انتظر قرب أعداء أكثر إن أمكن بلا موت لأن كل بطل قريب يزيد صحتها وتجددها.",
        "اضرب ضربة عادية ثم فعّل إصابة القوة الغاشمة (Blunt Force Trauma) فورا لإعادة ضبط ضربك، وكلما نقصت صحتك زاد ضررها حتى 40% فلا تصرفها مبكرا بصحة كاملة إن كان التبادل سيطول."
      ],
      "tipsEn": [
        "Switch Heart Zapper on before the enemy combo, not after, and detonate while stuck to an enemy champion so 100% of the stored health returns instead of 50%.",
        "The canister lands toward the source of the immobilize, so plan your path to it, never chase it into a hook or tower, and make the enemy choose between hitting you and denying it.",
        "Kill a minion with Blunt Force Trauma in front of an enemy champion so its body flies into them as poke from beyond your attack range.",
        "Throw Infected Bonesaw through a gap in the wave or as the enemy steps up to last-hit; hitting a champion refunds the full cost and slows them by 40% for 2 seconds, opening the trade.",
        "Cast Maximum Dosage while missing health in the middle of the fight, and at rank 3 wait for more nearby enemies if you can without dying, because each one increases its health and regeneration.",
        "Basic attack, then cast Blunt Force Trauma at once to reset your swing, and the lower your health the more its damage grows, up to 40%, so do not spend it at full health if the trade will run long."
      ],
      "summaryAr": "أصب المنشار فادخل خلف بطئه، وشغل صاعق القلب قبل ضررهم وفجره على بطل، والجرعة القصوى وصحتك ناقصة في قلب القتال.",
      "summaryEn": "Land the bonesaw and walk in behind its slow, start Heart Zapper before their damage and detonate it on a champion, and cast Maximum Dosage while missing health in the middle of the fight."
    },
    "wr": {
      "titleAr": "علبة ومنشار وخارقة من المستوى 5",
      "titleEn": "Canister, Bonesaw and a Level 5 Ultimate",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "شغل المهارة الثانية صاعق القلب (Heart Zapper) قبل تسلسل الخصم لا بعده، وفجرها وأنت ملتصق ببطل ليعود العلاج الأكبر من الضرر المتحمل.",
        "اجعل العدو يختار بين ضربك وإنكار علبة الكامنة، ولا تركض خلفها إلى خطاف أو برج مقابل علاج صغير.",
        "اقتل وحدة بالمهارة الثالثة إصابة القوة الغاشمة (Blunt Force Trauma) أمام بطل عدو فيطير جسدها إليه مضايقة من مدى أبعد.",
        "ألق المهارة الأولى منشار العظم الملوث (Infected Bonesaw) من فتحة في الموجة؛ بطؤها بنسبة 40% مدة ثانيتين هو ما يوصلك لأنك بلا اندفاع.",
        "ألق مهارتك الخارقة الجرعة القصوى (Maximum Dosage) وصحتك ناقصة وفي قلب القتال، فصحتها الإضافية وعلاجها يكبران مع الناقص وسرعتها تبقيك على الهدف.",
        "المهارة الثالثة تشتد حتى 60% كلما نقصت صحتك، فاحفظ ضربتها لآخر التبادل الطويل بدل صرفها بصحة كاملة في أوله."
      ],
      "tipsEn": [
        "Switch skill 2 Heart Zapper on before the enemy combo, not after, and detonate while stuck to a champion for the larger heal from the damage you took.",
        "Make the enemy choose between hitting you and denying your passive canister, and never chase it into a hook or tower for a small heal.",
        "Kill a unit with skill 3 Blunt Force Trauma in front of an enemy champion so its body flies into them as poke from longer range.",
        "Throw skill 1 Infected Bonesaw through a gap in the wave; its 40% slow for 2 seconds is what gets you in, because you have no dash.",
        "Cast your ultimate Maximum Dosage while missing health in the middle of the fight, since its bonus health and healing grow with what is missing and its speed keeps you on the target.",
        "Skill 3 grows by up to 60% as your health drops, so save its hit for late in a long trade instead of spending it at full health at the start."
      ],
      "summaryAr": "أصب المهارة الأولى فادخل خلف بطئها، وشغل المهارة الثانية قبل ضررهم وفجرها على بطل، ومهارتك الخارقة وصحتك ناقصة في قلب القتال.",
      "summaryEn": "Land skill 1 and walk in behind its slow, start skill 2 before their damage and detonate it on a champion, and cast your ultimate while missing health in the middle of the fight."
    }
  },
  Draven: {
    "lol": {
      "titleAr": "فأسان وإمساك يعيد السرعة",
      "titleEn": "Two Axes and Catch-Reset Speed",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "اتجاه مشيك لحظة إصابة الفأس الدوار (Spinning Axe) يحدد مكان نزوله: إلى الأمام للمطاردة، وإلى الخلف للتراجع المضبوط، وعلى الجانب لتفادي المهارات.",
        "ادخل القتال وفأسان دواران جاهزان، واضغط حرارة الدم (Blood Rush) بعد كل إمساك لأن الإمساك يعيد ضبطها، بدل المشي ببطء إلى مكان النزول التالي.",
        "احفظ قف جانبا (Stand Aside) للحظة اندفاع الخصم، فدفعها الجانبي يقطعه في الهواء وبطؤها يمنحك ضربات إضافية.",
        "اترك الفأس يسقط إن كان إمساكه سيدخلك في تثبيت أو تحت برج أو وسط فريقهم؛ الموت يفقدك 50% من شحنات الإعجاب.",
        "تابع عدد شحناتك قبل زوبعة الموت (Whirling Death): البطل الهارب الذي صحته دون العدد يعدم، وأعد الإلقاء بعد ثانية إن تجاوز الفأسان الهدف.",
        "حول شحناتك بقتل مضمون قبل مطاردة بعيدة أو لوح برج طمعا، فالذهب المحول أداة مبكرة والشحنات غير المحولة تموت معك نصفها."
      ],
      "tipsEn": [
        "Your movement direction as Spinning Axe lands steers the drop: forward to chase, back to kite, sideways to dodge skillshots.",
        "Enter fights with two axes ready and press Blood Rush after every catch, because catching resets it, instead of walking slowly to the next marker.",
        "Save Stand Aside for the enemy dash itself, since its sideways knock interrupts it mid-flight and its slow buys extra hits.",
        "Let an axe drop if catching it walks you into crowd control, turret range or their whole team; dying loses 50% of your Adoration.",
        "Track your stacks before Whirling Death: a runner below that health number is executed, and recast after 1 second if the axes pass the target.",
        "Cash stacks in on a secured kill before a long chase or greedy plate, because converted gold is an early item and unconverted stacks half-die with you."
      ],
      "summaryAr": "وجه مكان نزول الفأس بمشيك، واضغط حرارة الدم بعد كل إمساك، واحفظ قف جانبا لاندفاعهم وحول شحناتك قبل أن تموت.",
      "summaryEn": "Steer the axe drop with your movement, press Blood Rush after every catch, save Stand Aside for their dash and cash stacks before you die."
    },
    "wr": {
      "titleAr": "فأسان وخارقة من المستوى 5",
      "titleEn": "Two Axes and a Level 5 Ultimate",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "اتجاه مشيك بعد ضربة المهارة الأولى الفأس الدوار (Spinning Axe) يوجه مكان النزول: إلى الأمام للمطاردة، وإلى الخلف للتراجع المضبوط، وعلى الجانب لتفادي المهارات.",
        "إمساك الفأس يعيد ضبط المهارة الثانية حرارة الدم (Blood Rush) فورا، فاربط دفعات السرعة بعد كل إمساك آمن بدل صرفها قبله.",
        "احفظ المهارة الثالثة قف جانبا (Stand Aside) للحظة اندفاع الخصم، فدفعها يقطعه وبطؤها يمنحك ضربات إضافية أو مسافة هروب.",
        "اترك الفأس يسقط إن كان إمساكه سيمشي بك إلى تثبيت أو تحت برج أو في كمين، فصحتك وشحناتك أهم من شحنة واحدة.",
        "جهز فأسين دوارين قبل قتال تنين أو بارون، وتابع شحناتك: مهارتك الخارقة تعدم الهارب الذي صحته دون عددها.",
        "حول شحناتك بقتل مضمون مبكرا، فذهبها هنا 60 زائد 3 عن كل شحنة والموت قبل التحويل يمحو نصفها."
      ],
      "tipsEn": [
        "Your movement after a skill 1 Spinning Axe attack steers the drop: forward to chase, back to kite, sideways to dodge skillshots.",
        "Catching an axe resets skill 2 Blood Rush at once, so chain speed bursts after every safe catch instead of spending it before.",
        "Save skill 3 Stand Aside for the enemy dash itself, since its knock interrupts it and its slow buys extra hits or escape distance.",
        "Drop an axe if catching it walks you into crowd control, turret range or a gank; your health and stacks are worth more than one stack.",
        "Ready two spinning axes before a Dragon or Baron fight, and track your stacks: your ultimate executes a runner below that number.",
        "Cash stacks in on a secured early kill, because the gold is 60 plus 3 per stack and dying before conversion erases half."
      ],
      "summaryAr": "وجه مكان نزول الفأس بمشيك، واربط سرعة المهارة الثانية بعد كل إمساك، واحفظ الثالثة لاندفاعهم وحول شحناتك مبكرا.",
      "summaryEn": "Steer the axe drop with your movement, chain skill 2 speed after every catch, save skill 3 for their dash and cash stacks early."
    }
  },
  Elise: {
    "lol": {
      "titleAr": "شرنقة ثم إجهاز وهبوط يخرجك",
      "titleEn": "Cocoon Into Execute and Rappel Out",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "ألق عنكبوتا متفجرا (Volatile Spiderling) جانبا لا على الهدف، ثم تحول واهبط بالخيط (Rappel) وعض بعضة سامة (Venomous Bite)، فيندفع العنكبوت المتفجر إلى هدف العضة وينفجر عليه وأنت فوقه.",
        "جهز عناكبك الصغيرة بضرب وحش بمهارات الإنسان قبل الهجوم، واجعلها تتحمل ضربات الوحوش وتقف بينك وبين مهارة خطية خطيرة، فهي حاجز وضرر في وقت واحد.",
        "استخدم هبوطا بالخيط (Rappel) في آخر لحظة لتفادي ضربة برج أو مهارة قاتلة، وابق فوق حتى يمر الخطر ثم انزل على وحدة عادية أو وحش بعيد للخروج، لا في مكانك وسطهم.",
        "الشرنقة (Cocoon) بلا ضرر فلا تجذب ضربات البرج، لكن الوحدات تحجبها؛ ارمها من العشب أو الضباب وخطك خال، وإن أخطأت فلا تدخل بهيئة العنكبوت على هدف يستطيع الرد عليك.",
        "اضرب ضربة عادية ثم فعل هيجانا سريعا (Skittering Frenzy) فيعيد ضبط مؤقت الضربة وتضرب فورا من جديد، وافتح بسم عصبي (Neurotoxin) على الصحة الممتلئة واحفظ العضة للصحة الناقصة.",
        "التحول بهيئة العنكبوت (Spider Form) وحده لا يشغل نصل الليتش (Lich Bane)؛ اشحنه بمهارة إنسان أو بالعضة التي تطبق تأثيرات الإصابة، ووفر ماناك بتنظيف الغابة بهيئة العنكبوت."
      ],
      "tipsEn": [
        "Cast Volatile Spiderling aside, not at the target, then transform, Rappel in and Venomous Bite, so the volatile spider dashes to the bite target and explodes on them while you are on top of them.",
        "Ready spiderlings by hitting a camp with human abilities before a gank, and let them tank camps and stand between you and a dangerous skillshot; they are a shield and damage at once.",
        "Use Rappel at the last moment to dodge a turret shot or lethal spell, stay above until the danger passes, then descend on a distant minion or camp to exit instead of landing in place among them.",
        "Cocoon deals no damage so it does not draw turret attacks, but minions block it; throw it from brush or fog on a clear line, and if it misses do not enter Spider Form on a target who can turn on you.",
        "Basic attack, then activate Skittering Frenzy to reset the attack timer and hit again at once; open with Neurotoxin on high health and save the bite for missing health.",
        "Transforming with Spider Form alone does not charge Lich Bane; charge it with a human ability or with the bite that applies on-hit effects, and save mana by clearing in Spider Form."
      ],
      "summaryAr": "جهز عناكبك، اصطد بالشرنقة، أجهز بالعضة على الصحة الناقصة، واحفظ الهبوط بالخيط للخروج.",
      "summaryEn": "Ready spiderlings, pick with Cocoon, execute missing health with the bite, and save Rappel for the exit."
    }
  },
  Fiddlesticks: {
    lol: {
      titleAr: 'الـ Fear الجماعي من الضباب أو ورا الجدار مع R',
      titleEn: 'Fiddlesticks Fog-of-War R Multi-Fear & Effigy Sweeping',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'لو رميت R وأنت بره رؤية الخصم (في الضباب أو ورا جدار)، كل مهارة أو ضربة تعمل **Fear** للخصوم كلهم أول ما تنزل!',
        'حط Effigy (الـ Trinket بتاعك) في الـ Bush قبل ما تشحن R عشان تتأكد إنه مفيش Ward كاشفاك.',
        'تقدر تضغط R → Flash فوراً أو R + Zhonya’s Hourglass وسط 5 خصوم للبقاء والضرر.'
      ],
      tipsEn: [
        'Channeling R from out of enemy vision makes Crowstorm Fear everyone it hits.',
        'Drop an Effigy to sweep vision before committing to an R channel.',
        'Pair R engages with Zhonya’s Hourglass to survive enemy focus.'
      ],
      summaryAr: 'الضرب من بره الرؤية مع فحص الـ Wards بالـ Effigy يقلب التيم فايت.',
      summaryEn: 'Unseen R channels after clearing wards create game-winning multi-fears.'
    }
  },
  Galio: {
    lol: {
      titleAr: 'حماية الحلفاء بـ R وتريكة W-Flash للـ Taunt الجماعي',
      titleEn: 'Galio E-W-Q Combo & Global R Counter-Engage',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ادخل بـ E (Justice Punch) ثم اشحن W (Taunt) وسط الأعداء، وبعدها Q + Passive AA لتفجير الضرر.',
        'ادفع الموجة بـ Q-Passive بسرعة وراقب الميني ماب دايماً للنزول بـ R على أي قتال في البوت أو الجنجل.',
        'استفد من درع الـ Passive ضد الـ AP؛ Galio من أقوى الـ Counters لأبطال السحر.'
      ],
      tipsEn: [
        'Combo: E knock-up → charged W Taunt → Q + Passive smash.',
        'Shove Mid fast to hover side lanes with R counter-engages.',
        'Abuse your anti-magic shield against AP midlaners.'
      ],
      summaryAr: 'دفع الميد السريع والنزول بـ R على قتالات الخريطة يحمل الجيم.',
      summaryEn: 'Fast wave clear into global R saves makes Galio a map-control powerhouse.'
    }
  },
  Gnar: {
    lol: {
      titleAr: 'توقيت الـ Rage على 85-95 قبل الفايت وقفزة E للتحول بـ R',
      titleEn: 'Gnar Rage Management & Double-Hop E-R Wall Slam',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'جهز شريط الغضب (Rage) عند 85-95 قبل ظهور التنين أو البارون عشان تتحول لـ Mega Gnar لحظة بداية القتال.',
        'نط بالـ E على مينيون أو بطل وأنت بتتحول لـ Mega Gnar واضغط R في الهوا قبل ما تنزل لتثبيت الفريق في الجدار!',
        'في حالة Mini Gnar: ركز على التقاط الـ Q (Boomerang) لتقليل الـ Cooldown وضرب 3 ضربات W للـ Kite.'
      ],
      tipsEn: [
        'Prep 85-95 Rage right before objectives so you transform as the fight starts.',
        'Hop with E at 100 Rage to cast R mid-air into walls upon landing.',
        'Catch Mini Q boomerangs consistently and kite with 3-hit W speed.'
      ],
      summaryAr: 'إدارة عداد الـ Rage وقفزة E-R المفاجئة هما مفتاح اللعب بـ Gnar.',
      summaryEn: 'Disciplined Rage timing and mid-hop R wall slams win teamfights.'
    }
  },
  Gragas: {
    lol: {
      titleAr: 'كومبو E-Flash للـ Knock-up وتريكة R للزق جوه Q',
      titleEn: 'Gragas E-Flash (Bodyslam) & R-into-Q Barrel Combo',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضغط E (Bodyslam) ثم Flash في آخر لحظة للوصول لأي هدف بدون ما يلحق يبعد (E-Flash).',
        'حط Q (البرميل) على الأرض الأول، وبعدين اضرب R (Explosive Cask) ورا الخصم عشان يطير فوق البرميل المتشحن وينفجر!',
        'اضغط W قبل أي دخول لتقليل الضرر وإضافة ضرر % صحة على الضربة الجاية.'
      ],
      tipsEn: [
        'E-Flash extends Bodyslam unpredictably for instant pick setups.',
        'Pre-place Q on the ground, then R enemies straight onto the fully fermented barrel.',
        'Drink W before engaging for damage reduction and empowered auto burst.'
      ],
      summaryAr: 'كومبو E-Flash ورمي الخصم بـ R فوق برميل Q المشحون لا يُقاوم.',
      summaryEn: 'E-Flash engages and R-into-preplaced-Q combos delete priority targets.'
    }
  },
  Heimerdinger: {
    lol: {
      titleAr: 'مثلث الأبراج E-W وتفجير ليزر الأبراج',
      titleEn: 'Heimerdinger Turret Triangle & E-Stun Laser Burst',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'حط الأبراج في شكل مثلث متباعد (مش فوق بعض) عشان الخصم ما يمسحهمش بضربة AoE واحدة.',
        'لما الخصم يدخل عليك، ارمِ E (Stun) في وشه — ده بيشحن الليزر الأبيض لكل الأبراج فوراً ويقتله!',
        'في التيم فايت، R-Q (البرج العملاق) بيدمر التانكات، بينما R-E بيثبت الفريق كله.'
      ],
      tipsEn: [
        'Space turrets in a triangle so single AoE spells cannot clear them all at once.',
        'Landing E or W rockets charges all nearby turret lasers simultaneously.',
        'Use R-Q for sustained zone/objective control and R-E for multi-man engages.'
      ],
      summaryAr: 'توزيع الأبراج في مثلث وإصابة E وسط الأبراج يحول منطقتك لفخ قاتل.',
      summaryEn: 'Triangle turret spacing and E-triggered laser beams punish any engage.'
    }
  },
  Illaoi: {
    lol: {
      titleAr: 'سحب الروح بـ E بين مخلبين و R وسط الفريق',
      titleEn: 'Illaoi E Spirit Pull Setup & Flash-R Multi-Tentacle',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'لو الجنجلر جاي يعمل عليك Gank، اسحب روح واحد منهم بـ E الأول وبعدين اضغط R عشان يطلعلك مخالب إضافية ويهيلك!',
        'حاول تخلي مخلبين على الجدران حوالين منطقة القتال قبل ما تسحب الروح بـ E.',
        'لا تضغط R غير وأنت ساحب روح (Spirit) عشان عدد المخالب والضربات يتضاعف.'
      ],
      tipsEn: [
        'When ganked, land E Spirit first, then press R to spawn maximum tentacles and heal.',
        'Stand between two wall tentacles before pulling a Spirit for automatic double slams.',
        'Use W immediately after R to trigger instant, fast tentacle slams.'
      ],
      summaryAr: 'إصابة E قبل R يحوّل أي 1v2 أو 1v3 لصالح Illaoi.',
      summaryEn: 'E-into-R setups turn enemy ganks into easy double kills for Illaoi.'
    }
  },
  Ivern: {
    lol: {
      titleAr: 'سرقة Buff الخصم بـ Passive-Smite والتحكم في Daisy',
      titleEn: 'Ivern Enemy Buff Invade & Daisy Knock-Up Micro',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'في Level 1: علّم على Buff في جنجل الخصم بالـ Passive واستخدم Smite لتسرقه في ثانية واحدة بدون قتال!',
        'حط درع E على Daisy (R) لما تدخل وسط الأعداء عشان تنفجر وتبطئهم وتسهل ضربتها التالتة (Knock-up).',
        'حط W (عشب) على حلفائك أو تحت الـ ADC وقت أخذ التنين والبارون لإخفائهم.'
      ],
      tipsEn: [
        'Level 1: Tap an enemy Buff with Passive + Smite for an instant zero-risk steal.',
        'Shield Daisy with E as she dives so the slow guarantees her 3rd-hit knock-up.',
        'Drop W brush over carries at objectives to deny enemy targeted attacks.'
      ],
      summaryAr: 'سرقة الباف بالـ Smite ووضع الدروع على Daisy يصنعون سيطرة كاملة.',
      summaryEn: 'Fast Smite steals and shielded Daisy engages control skirmishes.'
    }
  },
  Janna: {
    lol: {
      titleAr: 'إلغاء الداشات بـ Q السريعة وحماية الرامي بـ R-E',
      titleEn: 'Janna Double-Tap Q Interrupts & R Peel Timing',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضغط Q مرتين بسرعة (Double-Tap) لإيقاف اندفاعات خطيرة زي Leona E وLee Sin Q وZac E في الهوا.',
        'ارمِ W (Zephyr) للبطء والـ Poke، وحط درع E على راميك لحظة ما يبدأ يضرب عشان يستفيد من الـ Bonus AD.',
        'استخدم R (Monsoon) لإبعاد القتلة عن فريقك وليس لدفع هدف ميت بعيد عن قتلك.'
      ],
      tipsEn: [
        'Double-tap Q instantaneously to cancel enemy dashes mid-air.',
        'Shield your carry right as they trade so they utilize E’s bonus AD.',
        'Use R decisively to knock away diving assassins and reset the fight.'
      ],
      summaryAr: 'إيقاف الداشات بالـ Q الفورية هو أقوى سلاح دفاعي في اللعبة.',
      summaryEn: 'Instant Q dash-interrupts and clutch R peel make Janna untouchable.'
    }
  },
  Jayce: {
    lol: {
      titleAr: 'تريكة Q ثم E (أمامك مباشرةً) للـ Shock Blast السريع',
      titleEn: 'Jayce Q-into-E Gate Combo & Hammer Execute',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضغط Q الأول ثم حط E (Acceleration Gate) قدام شخصيتك مباشرةً عشان القذيفة تسرع فوراً قبل ما الخصم يتوقعها!',
        'شغّل W في هيئة المدفع (3 ضربات سريعة) وبعدين تحول للـ Hammer (R) واضرب Q-E للانفجار والابتعاد.',
        'اضغط Hammer E على الخصم لما يقفز عليك عشان تبعده وتمنع رده.'
      ],
      tipsEn: [
        'Cast Q first, then drop E right in front of yourself so the Shock Blast accelerates late and fast.',
        'Activate Cannon W (3 rapid autos), swap to Hammer R, and Q-E to burst and disengage.',
        'Use Hammer E to knock back divers.'
      ],
      summaryAr: 'ضرب Q قبل E مباشرةً ودمج Cannon W مع Hammer Q يحسم اللين.',
      summaryEn: 'Q-before-E gates and Cannon-to-Hammer burst combos dominate lane.'
    }
  },
  Kalista: {
    lol: {
      titleAr: 'تفجير E على مينيون مع البطل لتصفير الـ Cooldown',
      titleEn: 'Kalista E Minion-Kill Reset & Objective Rend Secure',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضرب مينيون بضربتين واغرس رماح في الخصم، ثم اضغط E (Rend) لقتل المينيون وتصفير الـ Cooldown مع ترك الضرر والبطء على الخصم!',
        'استخدم Q لنقل كل الرماح المغروسة في مينيون ميت إلى البطل اللي وراه.',
        'على التنين والبارون، شحنات E مع الـ Smite تضمنلك عدم سرقة الهدف أبداً.'
      ],
      tipsEn: [
        'Prep a low-HP minion while trading so Rend kills the minion, resets E cooldown, and chunks the enemy.',
        'Pierce dying minions with Q to transfer all stacked spears onto champions behind them.',
        'Combine Rend stacks with Jungler Smite to out-secure Dragon and Baron.'
      ],
      summaryAr: 'تصفير E على المينيون ونقل الرماح بـ Q هما أساس الهيمنة بـ Kalista.',
      summaryEn: 'E minion resets and Q spear transfers create relentless lane pressure.'
    }
  },
  Karma: {
    lol: {
      titleAr: 'تخفيض Cooldown الـ Mantra بالضربات و R-W للعلاج المفاجئ',
      titleEn: 'Karma R-Q Poke & Clutch R-W Bait Healing',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'لما دمك يبقى قليل وخصمك يعمل Dive عليك، اضغط R + W (Renewal) عشان تاخد هيل ضخم مرتين وتثبته تحت البرج.',
        'كل مهارة أو ضربة بتصيب بطل بتقلل Cooldown الـ R (Mantra) — استغل ده في التبادلات المستمرة.',
        'في التيم فايت المتقدم، R + E (درع وسرعة للفريق كله) غالباً أقوى من R + Q.'
      ],
      tipsEn: [
        'Use R-W when low HP against divers to bait with massive two-tick missing-HP healing.',
        'Keep hitting spells to reset Mantra R cooldown rapidly.',
        'Prioritize R-E team shields in late-game teamfights.'
      ],
      summaryAr: 'طُعم الـ R-W تحت البرج ودرع الفريق R-E يصنعان فارقاً ضخماً.',
      summaryEn: 'Baiting dives with R-W healing and shielding teams with R-E wins games.'
    }
  },
  Karthus: {
    lol: {
      titleAr: 'ضرب Q المنفردة (Isolated) وتوقيت R من البداية أو الموت',
      titleEn: 'Karthus Isolated Q Farming & Passive Death Ult',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'استهدف خصمك بـ Q على طرف الدايرة بعيد عن المينيونز عشان ياخد ضعف الضرر (Isolated Q).',
        'في التيم فايت، ادخل بـ E وسط الأعداء — ولو مت، اضغط Q-Q ثم R في آخر ثانيتين من الـ Passive عشان محدش يقدر يوقفك (Unstoppable)!',
        'حط جدار W للبطء وتقليل الـ Magic Resist قبل ما تضرب Q وR.'
      ],
      tipsEn: [
        'Clip single enemies with the edge of Q away from minions for double isolated damage.',
        'In fights, die inside the enemy team, spam Q, and channel R during Passive so no CC can cancel it.',
        'Drop W wall first to shred MR and guarantee Q hits.'
      ],
      summaryAr: 'تجنب تشتيت Q بالمينيونز وتشغيل R جوه الـ Passive يضمن أقصى ضرر.',
      summaryEn: 'Isolated Qs and uninterruptible Passive R casts top every damage chart.'
    }
  },
  Kayle: {
    lol: {
      titleAr: 'الوصول السالم لـ Level 6/11/16 وتوقيت R على Carry الفريق',
      titleEn: 'Kayle Wave Freeze Scaling & Clutch R Invulnerability',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'قبل Level 6: خد XP أهم من الجولد؛ اعمل Freeze قريب من برجك واضرب بـ Q وE فقط من بعيد.',
        'استخدم E كـ Auto-Attack Reset (AA → E) لإنهاء الأهداف بضرر % صحة مفقودة.',
        'في التيم فايت، تقدر تحط R (Divine Judgment) على حليفك اللي دخل وسط الخصوم أو على نفسك مع الاستمرار في الضرب بعد الثانية الأولى.'
      ],
      tipsEn: [
        'Pre-6, prioritize XP over risky CS; use Q and E safely until your ranged spike.',
        'Use E as an auto-reset execute when enemies drop low.',
        'Cast R proactively to absorb the main enemy burst onto yourself or your engage.'
      ],
      summaryAr: 'الصبر في اللين للوصول لـ Level 11/16 يحول Kayle لأقوى بطل في الجيم.',
      summaryEn: 'Safe early XP scaling into Level 16 unlocks unmatched AoE hypercarry DPS.'
    }
  },
  Kennen: {
    lol: {
      titleAr: 'تريكة E-Flash-R-W-Zhonya وتخبيئة الـ Stun',
      titleEn: 'Kennen Flash-R-W-Zhonya Teamfight Engage',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضرب E → Flash → R → W وسط الفريق + Zhonya’s Hourglass عشان تثبت الفريق كله بـ 3 شحنات Mark وتعيش.',
        'استخدم ضربة W المشحونة (كل 5 ضربات) مع Q وW لتثبيت خصمك في اللين بدون استخدام R.',
        'ادخل من الجنب (Flank) عبر الضباب أو بالـ TP من ورا التيم فايت.'
      ],
      tipsEn: [
        'Engage with E → Rocketbelt/Flash → R → W and press Zhonya’s Hourglass instantly.',
        'Prep your 5th-hit empowered W auto in lane for quick Q-W stuns.',
        'Look for Fog-of-War flanks or Teleport wards behind fights.'
      ],
      summaryAr: 'الدخول من الجوانب بالـ R + W + Zhonya يحسم التيم فايت في ثانيتين.',
      summaryEn: 'Flank Flash-R-W engages into Zhonya’s Hourglass win teamfights cleanly.'
    }
  },
  Khazix: {
    lol: {
      titleAr: 'استغلال الـ Isolation وتريكة القفز المزدوج (Double Jump)',
      titleEn: 'Kha’Zix Isolation Burst & Evolved E Double Jump',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'استنى لحظة ما المينيونز يموتوا أو الرامي يبعد عن السبورت عشان تاخد علامة Isolation وتضرب Q بضرر مضاعف.',
        'مع تطوير E (Leap): اقتل هدف بـ Q في الهوا واضغط E تاني قبل ما تنزل للخروج فوراً (Double Jump).',
        'استخدم R للاختفاء وإعادة تفعيل الـ Passive (Unseen Threat) البطيء والضرر الإضافي مرتين.'
      ],
      tipsEn: [
        'Wait for enemies to step away from minions/allies to unlock massive Isolated Q damage.',
        'With Evolved E, buffer your second jump mid-air right as Q scores a takedown.',
        'Use R stealth to reset your Passive slow and bonus damage twice per duel.'
      ],
      summaryAr: 'صيد الأهداف المعزولة واستغلال الـ R لتجديد الـ Passive أساس Kha’Zix.',
      summaryEn: 'Punishing isolated targets and chaining Evolved E resets snowballs hard.'
    }
  },
  Kled: {
    lol: {
      titleAr: 'توقيت النقطة التالتة بـ W لإعادة ركوب Skaarl فوراً',
      titleEn: 'Kled Dismounted Courage Bait & W Cooldown Hold',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'لا ترفع نقطة W (Violent Tendencies) أول ما توصل Level 2 — خليها مش مرفوعة لحد ما تبدأ قتال فعلي عشان ما تضيعش على المينيونز!',
        'لما تنزل من على Skaarl، اضرب ضربات W السريعة + Q للخلف لملء عداد الشجاعة (100 Courage) والركوب تاني بنص دم!',
        'اربط Q (Bear Trap) ثم E مرتين لمتابعة أي Dash يعمله الخصم.'
      ],
      tipsEn: [
        'Hold your W skill point at Level 2 until you actually engage an enemy champion.',
        'When dismounted, save W + Pocket Pistol Q to quickly reach 100 Courage and remount mid-fight.',
        'Use E2 to follow targets back over walls after hitting E1.'
      ],
      summaryAr: 'طُعم إعادة الركوب بالـ Courage وتوفير شحنات W يفوز بأغرب القتالات.',
      summaryEn: 'Holding W until trade start and baiting remounts wins 1v2 skirmishes.'
    }
  },
  KogMaw: {
    lol: {
      titleAr: 'القتال فقط أثناء W والاعتماد على مدى W + Q Shred',
      titleEn: 'Kog’Maw W Window Discipline & Q Armor/MR Shred',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'قوتك كلها جوه مدة W (Bio-Arcane Barrage): ادخل القتال فقط لما W تكون جاهزة، وتراجع أول ما تخلص.',
        'اضرب Q على التانك اللي قدامك الأول لتقليل دروعه ومقاومته السحرية قبل ما تكمل ضرب.',
        'استخدم R (Living Artillery) لكشف الضباب وإنهاء الهاربين بدم قليل (ضرر مضاعف تحت 40% صحة).'
      ],
      tipsEn: [
        'Only commit to extended trades while W range steroid is active; back off when it expires.',
        'Open with Q on frontline tanks to shred their Armor and MR.',
        'Use R to scout brush and execute targets below 40% HP.'
      ],
      summaryAr: 'توقيت اللعب حوالين الـ W وتكسير دروع التانك بـ Q يحمي Kog’Maw ويضاعف ضرره.',
      summaryEn: 'Playing strictly around W windows and Q shred maximizes Kog’Maw’s DPS.'
    }
  },
  Leblanc: {
    lol: {
      titleAr: 'كمبو Q-R-W و W-Q-R-E مع العودة السريعة للعلامة',
      titleEn: 'LeBlanc W-Q-R-E Burst & Chain Snapback',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'ادخل بـ W (Distortion) للمسافة بس، وبعدين اضغط Q → R → E، وارجع فوراً بالضغط على W تاني قبل ما الخصم يرد!',
        'تقدر ترجع بالـ W حتى لو السلسلة E لسه شغالة — السلسلة هتفضل مربوطة وتثبت الخصم وأنت في أمان.',
        'استخدم W أو RW لفتح مسار قريب من غير ما ترميها فوق الخصم لو معاه CC خطير.'
      ],
      tipsEn: [
        'Use W just to get in range, fire Q → R → E, then snap back to W safely.',
        'Your E chains stay tethered even after snapping back to your W pad.',
        'Hold R to mimic either W for double-dash mobility or Q/E for burst.'
      ],
      summaryAr: 'الدخول والخروج السريع بالـ W مع تثبيت E عن بُعد يسيطر على الميد.',
      summaryEn: 'Safe W snapbacks while E chains tether make LeBlanc impossible to catch.'
    }
  },
  Lillia: {
    lol: {
      titleAr: 'إصابة الحافة الخارجية لـ Q والحفاظ على 4 ستاكات سرعة',
      titleEn: 'Lillia Outer-Ring Q True Damage & R-Zhonya',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضرب دايماً بالحافة الخارجية من Q (Blooming Blows) لأنها بتضرب True Damage إضافي.',
        'حافظ على 4 ستاكات سرعة (Prance) من الكامبات أو المينيونز قبل ما تدخل الجينك أو التيم فايت.',
        'ادخل وسط الأعداء بـ Q-R واضرب W في المركز على النايمين أو Zhonya لو الفريق كله ركز عليك.'
      ],
      tipsEn: [
        'Always space enemies onto the outer ring of Q for bonus True Damage.',
        'Maintain 4 Prance speed stacks off camps or minions before entering fights.',
        'Tag multiple enemies with Q/E, cast R, and drop center W on sleeping targets.'
      ],
      summaryAr: 'الحفاظ على ستاكات السرعة والضرب بحافة Q يحول Lillia لإعصار في التيم فايت.',
      summaryEn: 'Maintained Prance stacks and outer-ring Q true damage melt teams.'
    }
  },
  Lissandra: {
    lol: {
      titleAr: 'تريكة E الخفية جوه الجدار و Self-R + Zhonya',
      titleEn: 'Lissandra Wall-Hidden E & Double-Stasis R-Zhonya',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'وجه مخلب E (Glacial Path) جوه جدار سميك عشان الخصم ما يشوفوش غير لحظة ما تنزل بـ W وR.',
        'في التيم فايت: E وسط الفريق → W → Q → R على نفسك (Self-Ult) للشفاء والضرر، وبعدين Zhonya لإطالة البقاء 5 ثوانٍ!',
        'استفد من الـ Passive (تمثال الجليد) اللي بينفجر بعد قتل كل خصم.'
      ],
      tipsEn: [
        'Hide your E claw inside thick walls so enemies cannot see your engage angle.',
        'Dive with E → W → Q → Self-R → Zhonya’s for 5 seconds of untargetable AoE damage.',
        'Use R onto an enemy assassin instead if you need guaranteed single-target lockdown.'
      ],
      summaryAr: 'إخفاء E في الجدار ومضاعفة الحماية بـ Self-R + Zhonya يحسم التيم فايت.',
      summaryEn: 'Wall-hidden E engages into Self-R + Zhonya’s shatter teamfights.'
    }
  },
  Locke: {
    lol: {
      titleAr: 'السيطرة على المسافات وإدارة الموارد في اللين',
      titleEn: 'Locke Cooldown Discipline & Wave Tempo',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'راقب توقيت الـ Cooldowns الأساسية قبل الدخول في أي تبادل طويل في اللين.',
        'ادفع موجة المينيونز بذكاء قبل التحرك للأهداف أو مساعدة الجنجلر في النهر.',
        'احفظ مهارة الهروب أو الحماية للحظة دخول قتلة الخصم عليك في التيم فايت.'
      ],
      tipsEn: [
        'Track key spell cooldowns before committing to extended lane trades.',
        'Secure wave push priority before rotating to river skirmishes or objectives.',
        'Hold defensive mobility/utility strictly for enemy dive threats.'
      ],
      summaryAr: 'إدارة الموجات وحفظ مهارة الأمان هما مفتاح الفوز في التيم فايت.',
      summaryEn: 'Clean wave priority and defensive cooldown discipline win fights.'
    }
  },
  Malzahar: {
    lol: {
      titleAr: 'نقل الـ E بـ Q وتوقيت R ضد أخطر قاتل',
      titleEn: 'Malzahar E-W Wave Push & Q Reset Duration',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب E على مينيون، ولما يبدأ ينزل استنى واضرب Q (Call of the Void) على البطل أو المينيون لتجديد مدة الـ E من جديد!',
        'ما تضغطش R غير بعد ما تتأكد إن درعك الـ Passive شغال أو محدش معاه CC يقطعك.',
        'استعمل E-W لمسح موجة الميد في ثانيتين والتحرك مع الجنجلر.'
      ],
      tipsEn: [
        'Cast Q on targets affected by E right before E expires to refresh its full duration.',
        'Clear waves effortlessly with E-W so you hold constant Mid priority.',
        'Save R Suppression strictly for the highest-threat diver or carry.'
      ],
      summaryAr: 'تجديد الـ E بالـ Q ومسك أخطر بطل بالـ R ينهي أي Snowball للخصم.',
      summaryEn: 'Refreshing E with Q and shutting down carries with R wins teamfights.'
    }
  },
  Maokai: {
    lol: {
      titleAr: 'الـ Root الآمن بـ W ووضع شجيرات E في الأعشاب',
      titleEn: 'Maokai Untargetable W Dodge & Empowered Brush E',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضغط W (Twisted Advance) لحظة ما مهارة قاتلة تقرب منك — Maokai بيكون Untargetable أثناء الـ W وبيتفادى الضرر!',
        'بعد W، امشِ خطوة قدام الخصم واضرب Q عشان تزقه في اتجاه فريقك (مش بعيد عنهم).',
        'ارمِ شجيرات E جوه الأعشاب فقط عشان تاخد مدة أطول وضرر % صحة مضاعف.'
      ],
      tipsEn: [
        'Use W’s untargetable dash frames to dodge key enemy skillshots.',
        'Step behind your W target before pressing Q to knock them back toward your team.',
        'Always toss E saplings into brush for double damage and slow.'
      ],
      summaryAr: 'تفادي المهارات بـ W وزق الخصم بـ Q للخلف يصنع جينكات مضمونة.',
      summaryEn: 'Untargetable W dodges and behind-target Q knockbacks guarantee picks.'
    }
  },
  Mel: {
    lol: {
      titleAr: 'عكس أخطر المهارات بـ W وتفجير الـ Execute بـ R',
      titleEn: 'Mel W Projectile Reflection & R Overwhelm Execute',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'احفظ W (Rebuttal) لعكس أقوى مهارات الخصم (زي Blitzcrank Q، Lux R، Morgana Q، Ashe R) وردها في وشهم!',
        'راكم علامات الـ Overwhelm على الخصوم بالـ Q والـ E والضربات العادية، ثم اضغط R لتفجيرها وإنهائهم.',
        'ارمِ E من بعيد لتثبيت الخصم جوه مجال الضرر قبل ما يضرب القذائف التانية من Q.'
      ],
      tipsEn: [
        'Save W Rebuttal specifically to reflect game-changing enemy projectiles back at them.',
        'Stack Overwhelm marks across enemies with Q, E, and autos before detonating R.',
        'Root targets with E center to guarantee every Q volley lands.'
      ],
      summaryAr: 'توقيت W لعكس المهارات القاتلة وتراكم علامات R يحسم كل تيم فايت.',
      summaryEn: 'Clutch W projectile reflects and stacked R executes dominate fights.'
    }
  },
  Milio: {
    lol: {
      titleAr: 'تنظيف الـ CC للفريق بـ R وتوسيع مدى الرامي بـ W',
      titleEn: 'Milio W Attack-Range Buff & R Team Cleanse',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'حط W (Cozy Campfire) على راميك أول ما يبدأ القتال عشان ياخد مدى هجوم أطول ويضرب بأمان، واستخدم W تانية لتحريك النار معاه.',
        'احفظ R (Breath of Life) اللحظة اللي خصمك يثبت فريقك فيها بـ Amumu R أو Leona R أو Seraphine R لفك الـ CC فوراً!',
        'استعمل Q (Ultra Mega Fire Kick) لصد أي بطل يندفع عليك في الهوا.'
      ],
      tipsEn: [
        'Cast W on your ADC to extend their Attack Range and recast W to follow them.',
        'Hold R strictly to cleanse multi-target hard CC for your team.',
        'Use Q knockback to interrupt incoming dashes.'
      ],
      summaryAr: 'مدى الـ W وتنظيف الفريق بالـ R يجعل راميك لا يُمس.',
      summaryEn: 'Extended W range and instant R team cleanses protect hypercarries.'
    }
  },
  MonkeyKing: {
  "lol": {
    "titleAr": "نسخة W قبل R ورفعين متباعدين",
    "titleEn": "W Clone Before R & Spaced Double Knockup",
    "level": "متوسط",
    "levelEn": "Intermediate",
    "tipsAr": [
      "اعمل W قبل R وسط الفريق عشان النسخة الثابتة تلف معاك وتوسع منطقة الرفع، من غير رفعين لنفس العدو في نفس الإلقاء.",
      "اقف مكانك بـ S لحظة أحيانًا بدل W عشان الخصم يفتكرك النسخة ويصرف مهارته عليك.",
      "متضغطش إلقاءي R ورا بعض فورًا؛ ارفع وامش معاهم أو اضرب Q وبعدين ارفع تاني خلال 8 ثواني."
    ],
    "tipsEn": [
      "Cast W before R inside a team so the stationary clone spins with you and widens the knockup zone, without two knockups on the same enemy in one cast.",
      "Sometimes press S and stand still instead of W so the enemy mistakes you for the clone and wastes a spell.",
      "Do not fire both R casts back to back; knock up, walk with them or land Q, then knock up again within 8 seconds."
    ],
    "summaryAr": "نسخة بتلف معاك ورفعين متباعدين في وقتهم يربكان أي تيم فايت.",
    "summaryEn": "A clone spinning with you and two well-spaced knockups decide teamfights."
  },
  "wr": {
    "titleAr": "توجيه النسخة وإلقاء Ult التاني في نافذته",
    "titleEn": "Aim the Clone & Time the Second Ult",
    "level": "متوسط",
    "levelEn": "Intermediate",
    "tipsAr": [
      "وجّه حركتك لحظة المهارة 2 ناحية مكان الخدعة أو القتال، النسخة بتكمل في نفس الاتجاه وبتحاكي مهاراتك هناك.",
      "اعمل المهارة 2 قبل Ult عشان النسخة تلف معاك وتوسع منطقة الرفع، من غير رفعين لنفس العدو في نفس الإلقاء.",
      "متضغطش Ult التانية فورًا؛ اضرب المهارة 1 بين الإلقاءين وأعد Ult بين 3 و8 ثواني لما يتجمعوا أو يهربوا."
    ],
    "tipsEn": [
      "Aim your movement the moment you cast Skill 2 toward the trick spot or fight; the clone continues that way and mimics your skills there.",
      "Cast Skill 2 before Ult so the clone spins with you and widens the knockup zone, without two knockups on the same enemy in one cast.",
      "Do not fire the second Ult instantly; land Skill 1 between casts and recast between 3 and 8 seconds as they regroup or flee."
    ],
    "summaryAr": "نسخة موجهة صح ورفعين متباعدين في نافذتهم يقلبان التيم فايت.",
    "summaryEn": "A well-aimed clone and two knockups spaced inside their window turn teamfights."
  }
},
  Naafiri: {
    lol: {
      titleAr: 'ضمان ضربتين Q للـ Bleed واستخدام الكلاب لصد المهارات',
      titleEn: 'Naafiri Double-Q Bleed & Packmate Skillshot Block',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'أهم مصدر ضرر هو إصابة Q1 ثم Q2 على نفس الهدف لتفجير النزيف وهيل الصحة.',
        'دائماً شغّل R قبل الدخول بـ W عشان تزود عدد الكلاب وسرعتك ودرع القتل.',
        'استعمل E للقفز فوق الجدران وإعادة ترتيب كلابك وحمايتهم من الموت.'
      ],
      tipsEn: [
        'Landing both Q1 and Q2 on the same target triggers huge bleed + heal burst.',
        'Cast R before committing W dash for extra Packmates and reset shields.',
        'Use E to hop walls and heal/reposition your Packmates.'
      ],
      summaryAr: 'إصابة Q المرتين مع تفعيل R قبل الدخول يضمن حذف الرامي فوراً.',
      summaryEn: 'Double-Q bleed hits and pre-dive R buffs guarantee clean picks.'
    }
  },
  Neeko: {
    lol: {
      titleAr: 'التنكر كمينيون لإخفاء شحن R المفاجئ',
      titleEn: 'Neeko Minion Disguise & Hidden R-Flash Engage',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'تنكّر في شكل مينيون (Passive) وامشِ مع الموجة — الخصم مش هيحسبك بطل ومش هياخد باله غير لما تفجر R وسطهم!',
        'اضغط E (Tangle-Barbs) عبر مينيون الأول عشان تثبت البطل اللي وراه لمدة أطول.',
        'شغّل W للانقسام وإرسال نسختك تكشف الـ Bushes والـ Traps بدل ما تعرض نفسك للخطر.'
      ],
      tipsEn: [
        'Disguise as a minion and walk into lane with the wave for undetectable R engages.',
        'Pass E through at least one minion/target to empower its root duration.',
        'Send your W clone into brush to facecheck safely and block skillshots.'
      ],
      summaryAr: 'التنكر كمينيون أثناء شحن R يجعل مفاجآت Neeko مستحيلة التوقع.',
      summaryEn: 'Minion disguises hiding R channels create devastating surprise engages.'
    }
  },
  Nocturne: {
    lol: {
      titleAr: 'رمي Q أثناء طيران R وصد الـ CC بـ W',
      titleEn: 'Nocturne R-Q Mid-Flight & W Spellshield Timing',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب Q وأنت لسه طاير بالـ R (Paranoia) في اتجاه الخصم عشان تنزل على طول فوق مسار الضرر والسرعة.',
        'خلي W (Shroud of Darkness) جاهزة لحظة وصولك لصد أول Stun يرميه السبورت أو الميد، فتاخد ضعف سرعة الهجوم!',
        'استعمل R أحياناً فقط لإطفاء خريطة الخصم (Nearsight) ومنعهم من مساعدة حليفهم.'
      ],
      tipsEn: [
        'Cast Q mid-flight during R2 so you land directly onto your Dusk Trail.',
        'Time W spellshield against the enemy’s peel CC for huge bonus Attack Speed.',
        'Use R1 Nearsight just to deny vision during objective fights.'
      ],
      summaryAr: 'دمج Q في طيران R وصد أول CC بـ W يضمن القتل الفوري.',
      summaryEn: 'Mid-flight R-Q combos and clutch W spellshields delete backliners.'
    }
  },
  Nunu: {
    lol: {
      titleAr: 'كومبو Q + Smite للسرقة المضمونة ودوران كرة W',
      titleEn: 'Nunu Double-Smite (Q+Smite) & Snowball Gank Angles',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'على التنين والبارون اضرب Q ثم Smite في نفس الثانية (2000+ True Damage) — مستحيل أي جنجلر يسرق منك!',
        'ابعد وابدأ دحرجة كرة W من نص الجنجل عشان توصل للين بأقصى حجم وسرعة بدون ما تتكشف بالـ Ward بدري.',
        'ارمِ E لتبطيء وتثبيت الخصم بعد ما تصدمه بالكرة ثم اشحن R في الـ Bush (الخصم مش بيشوف دايرة R جوه الـ Bush!).'
      ],
      tipsEn: [
        'Combine Q + Smite simultaneously at Dragon/Baron for 2000+ instant True Damage.',
        'Start W snowballs early from fog to hit max size and speed before ganking.',
        'Channel R inside brush so enemies cannot see the ground indicator.'
      ],
      summaryAr: 'Q+Smite في الأهداف والـ R المخفي جوه الـ Bush يحسمان كل جيم.',
      summaryEn: 'Q+Smite objective locks and hidden brush R channels win games.'
    }
  },
  Poppy: {
    lol: {
      titleAr: 'إيقاف كل الداشات بـ W والدفع في الجدران بـ E',
      titleEn: 'Poppy W Dash Denial & E Wall-Pin Combos',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'فعّل W ردًا على داشة بدأت فعلًا زي Lee Sin Q أو Zac E عشان توقفها وتثبت صاحبها بالأرض؛ البلينك وFlash والداشة غير القابلة للإيقاف مش بيقفوا.',
        'دوّر على زاوية تدفع بيها الخصم في جدار أو برج بـ E قبل الدخول، لأن التثبيت بيضمن ضربتي Q؛ من غير جدار استنى أو افصل بس.',
        'اضغط R ضغطة سريعة Tap R في قلب القتال للرفع الفوري في المكان، واشحنها بس لإبعاد غواص أو جانجلر عن هدف ناحية قاعدته.',
        'ارمِ الترس قبل التريد والتقطه للدرع، وافتكر إن العدو في PC يقدر يدوس عليه ويكسره فمتسيبوش في طريقه.'
      ],
      tipsEn: [
        'Activate W in reaction to a dash that has actually started, like Lee Sin Q or Zac E, to stop and ground the dasher; blinks, Flash and unstoppable dashes are not stopped.',
        'Find the E angle into a wall or turret before going in, because the stun guarantees both Q hits; without terrain, wait or peel only.',
        'Tap R for the instant in-place knockup mid-fight, and charge it only to remove a diver or jungler from an objective toward their base.',
        'Throw the buckler before a trade and pick it up for the shield, remembering enemies on PC can step on and destroy it.'
      ],
      summaryAr: 'إلغاء الداشات بـ W والتثبيت في الجدران بـ E والـ Tap R للفصل السريع يصنعون تفوقًا دفاعيًا مذهلًا.',
      summaryEn: 'Reactive W anti-dash zones, E wall pins and Tap-R knock-ups shut down divers.'
    }
  },
  Quinn: {
    lol: {
      titleAr: 'تريكة E لقطع الداشات وسلسلة ثلاث علامات Harrier',
      titleEn: 'Quinn E Dash Interrupt & Triple Harrier Chain',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'احفظ E لقطع داش الخصم عليك بالدفع القصير والارتداد لمسافة آمنة، وهي مش بتوقف Unstoppable.',
        'سلسلة العلامات: AA على Harrier ثم E ثم AA ثم Q على الهدف الأساسي ثم AA، ثلاث ضربات معززة.',
        'فعّل W وانت في داش E عشان تكشف مكان نزولك، وبعد مستوى 6 ادفع وطر بـR لهدف معزول وارجع قبل ما تخسر موجات.'
      ],
      tipsEn: [
        'Save E to interrupt an enemy dashing onto you with the knockback and leap out; it does not stop Unstoppable.',
        'Mark chain: AA on Harrier, then E, AA, Q on the primary target, AA — three empowered attacks.',
        'Cast W during the E dash to scout your landing, and after level 6 shove and fly R at an isolated target, returning before losing waves.'
      ],
      summaryAr: 'حفظ E لردع الدخول وسلسلة علامات Harrier والروم بـR يخنقوا أي خط جانبي.',
      summaryEn: 'Reactive E interrupts, Harrier chains and R roams strangle any side lane.'
    }
  },
  Rakan: {
    lol: {
      titleAr: 'تريكة R ثم Flash ثم W والخروج بـE',
      titleEn: 'Rakan R, Flash, W Engage and E Escape',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'فعّل R واستنى لحظة التفعيل تخلص، وبعدين Flash وسط التجمع وW عشان السحر يمسكهم قبل الرفع.',
        'اتأكد إن معاك حليف قريب في مدى E عشان ترجع بأمان بعد الدخول، ومع Xayah مدى E بيزيد من 700 لـ1000.',
        'استخدم Q على بطل أثناء القتال والمس حليفك فورًا عشان العلاج يشتغل بدل انتظار 3 ثواني.'
      ],
      tipsEn: [
        'Cast R and let the cast finish, then Flash into the group and W so the charm holds them before the knock-up.',
        'Make sure an ally is in E range to return to safely; with Xayah, E range rises from 700 to 1000.',
        'Hit Q on a champion during the fight and touch your ally at once so the heal triggers instead of waiting 3 seconds.'
      ],
      summaryAr: 'R ثم Flash ثم W بيمسك التجمع بالسحر والرفع، وإعادة E هي مخرجك.',
      summaryEn: 'R into Flash and W locks a group with charm and knock-up, and the E recast is your way out.'
    }
  },
  Rammus: {
    lol: {
      titleAr: 'تفعيل W بعد Taunt وكمبو Q-R بعيد المدى',
      titleEn: 'Rammus Q-E-W Taunt Lock & Long-Range R Slam',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ادخل بـ Q (Powerball) واصطدم بالخصم نفسه من زاوية نظيفة → اضرب E (Taunt) فورًا → وبعدين شغّل W (Defensive Ball Curl) عشان ضرباته تدخل في الدرع ورد الضرر!',
        'كل ما سرعتك تزيد بـ Q، مدى قفزة الـ R (Soaring Slam) بيكبر بشكل ضخم — تقدر تنط من ورا الجدار مباشرةً.',
        'إنهاء W مبكرًا مش بيديك سرعة؛ Q نفسها بتنهيها لو هتطارد أو تنسحب بيها بعد الـ Taunt.'
      ],
      tipsEn: [
        'Collide with Q from a clean angle → E Taunt at once → W curl so forced attacks land in your reflect.',
        'Higher Q Move Speed drastically increases R leap range over walls.',
        'Ending W early grants no speed; Q itself ends it if you want to chase or disengage.'
      ],
      summaryAr: 'السرعة القصوى بـ Q قبل R ثم E-W تجعل Rammus كابوس الـ AD.',
      summaryEn: 'High-speed Q-R engages into E-W Taunt locks destroy AD teams.'
    }
  },
  Rell: {
    lol: {
      titleAr: 'R أثناء قفزة W وكسر الدروع بـ Q',
      titleEn: 'Mid-Leap W-R Pull and Shield-Breaking Q',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضرب R وانت طاير في قفزة W عشان السحب يجمع الخصوم على نقطة الهبوط والرفع، وبعدها Q لصعق المتجمعين.',
        'Flash قبل W مش أثناءها، لأن Flash بتتقفل وانت في القفزة. وQ بتكسر دروع الحماية قبل الصعق، لكن درع التعاويذ بيصدها.',
        'فعّل E مع حليفك قبل الدخول للسرعة، ووانت مترجل اقف بين الهدف وفريقك قبل ضربة القلب عشان ترميه ناحيتهم.'
      ],
      tipsEn: [
        'Cast R during the W leap so the pull gathers enemies onto the landing knock-up, then Q to stun the group.',
        'Flash before W, not during it, because Flash is disabled in the leap. Q breaks damage shields before the stun, but spell shields block it.',
        'Cast E with an ally before engaging for speed, and while dismounted stand between the target and your team before the flip attack.'
      ],
      summaryAr: 'تجميع بـ W وR في القفزة، وكسر دروع وصعق بـ Q، وقلب الهدف ناحية فريقك وانت مترجل.',
      summaryEn: 'Gather with mid-leap W-R, break shields and stun with Q, and flip targets toward your team while dismounted.'
    },
    wr: {
      titleAr: 'الـ Ult أثناء قفزة المهارة 2 وكسر الدروع بالمهارة 1',
      titleEn: 'Mid-Leap Skill 2 Ult Pull and Shield-Breaking Skill 1',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضرب الـ Ult وانت طاير في قفزة المهارة 2 عشان السحب يجمع الخصوم على نقطة الهبوط والرفع، وبعدها المهارة 1 لصعق المتجمعين.',
        'Flash قبل المهارة 2 مش أثناءها عشان توصل لمدى النزول، والمهارة 1 بتكسر دروع الحماية قبل الصعق.',
        'فعّل المهارة 3 مع حليفك قبل الدخول للسرعة، ووانت نازل اقف بين الهدف وفريقك قبل ضربة القلب عشان ترميه ناحيتهم.'
      ],
      tipsEn: [
        'Cast Ult during the Skill 2 leap so the pull gathers enemies onto the landing knock-up, then Skill 1 to stun the group.',
        'Flash before Skill 2, not during it, so you are in Crash Down range; Skill 1 breaks damage shields before the stun.',
        'Cast Skill 3 with an ally before engaging for speed, and while dismounted stand between the target and your team before the flip attack.'
      ],
      summaryAr: 'تجميع بالمهارة 2 والـ Ult في القفزة، وكسر دروع وصعق بالمهارة 1، وقلب الهدف ناحية فريقك وانت نازل.',
      summaryEn: 'Gather with mid-leap Skill 2 and Ult, break shields and stun with Skill 1, and flip targets toward your team while dismounted.'
    }
  },
  Renata: {
    lol: {
      titleAr: 'توقيت W لإنقاذ الـ Carry ورمي Q و R في الممرات',
      titleEn: 'Renata W Bailout Timing, Q Throws and Corridor R',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'حط W على اللي هيكمل ضرب ويقدر يحقق إطاحة قبل ما يموت بلحظة؛ الإطاحة أثناء الحرق بتوقفه وبتثبته على 20% صحة، ولو هارب ومش هيضرب هيموت بالحرق.',
        'بعد Q ارمِ اللي مسكته في زميله لصعق اللي يخبط فيهم 0.5 ثانية، أو بعيد عن حليفك للحماية؛ الحيطة لوحدها مش صعق.',
        'وجّه E تعدي على حليفك والعدو معًا للدرع والبطء في إلقاء واحد، واضربها قبل وصول الضرر لأن الدرع 3 ثواني.',
        'اطلق R في ممر ضيق أو من جنب على فريق متجمع بيعتمد على الضربات العادية، وFlash أثناء الإلقاء بيغيّر زاويتها.'
      ],
      tipsEn: [
        'W an ally who will keep attacking and can score a takedown, a moment before they die; a takedown during the burn stops it and sets them to 20% health, while someone fleeing dies to the burn.',
        'After Q, throw the target into a teammate to stun anyone they collide with for 0.5 seconds, or away from your ally to peel; a wall alone does not stun.',
        'Aim E through your ally and the enemy together for shield and slow in one cast, and cast it before damage lands because the shield lasts 3 seconds.',
        'Fire R down a corridor or from the side into a grouped basic-attack team, and Flash during the cast to change its angle.'
      ],
      summaryAr: 'W على اللي هيجيب إطاحة، ورمي Q للصعق أو الحماية، وR في الممرات تقلب القتال.',
      summaryEn: 'W whoever can score the takedown, throw with Q to stun or peel, and corridor R turns the fight.'
    }
  },
  Renekton: {
    lol: {
      titleAr: 'إعادة ضبط W وإلغاء حركتها بـ R وحفظ E التانية للخروج',
      titleEn: 'Renekton W Reset, R Animation Cancel and Saving Second E',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'AA ثم W ثم AA: W بتعيد ضبط ضربتك، فالترتيب ده بيطلع ثلاث ضربات بسرعة وبيبني Fury وConqueror أسرع.',
        'فعّل R بعد ما W المعززة توصل عشان تلغي بقية حركتها وتتحرك على طول، وR بدري بتبني Fury لتعزيز تاني.',
        'E الأولى عبر المينيونز والتانية خروج قبل الرد؛ لو صرفت الاتنين في الدخول هتبقى من غير مخرج وانتظارها طويل بدري.'
      ],
      tipsEn: [
        'AA then W then AA: W resets your attack, so this order lands three strikes quickly and stacks Fury and Conqueror faster.',
        'Cast R right after empowered W connects to cancel the rest of its animation, and an early R builds Fury for a second empowerment.',
        'First E in through minions, second E out before the answer; spending both to engage leaves no exit while its cooldown is long early.'
      ],
      summaryAr: 'ثلاث ضربات بإعادة ضبط W، وR تلغي حركتها، وE التانية مخرجك مش مطاردتك دايمًا.',
      summaryEn: 'Three strikes from the W reset, R cancels its animation, and second E is your exit, not always your chase.'
    },
    wr: {
      titleAr: 'بناء Fury قبل الدخول وحفظ الاندفاعة التانية والـ Ult بدري',
      titleEn: 'Renekton Build Fury First, Save Second Dash, Early Ult',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ابنِ Fury على المينيونز قبل ما تقرب؛ الدخول من غير 50 Fury بيخلي صعق المهارة 2 أقصر وضررك أقل بكتير.',
        'الاندفاعة الأولى من المهارة 3 دخول والتانية خروج قبل الرد، ومتحرقش الاتنين في المطاردة إلا لو القتل مضمون.',
        'فعّل الـ Ult أول القتال عشان الصحة والـ Fury اللي بييجي مع الوقت يبنولك مهارة معززة تانية، ومتفعّلهاش عند 100 Fury.'
      ],
      tipsEn: [
        'Build Fury on minions before stepping up; engaging below 50 Fury makes Skill 2 stun shorter and your damage far lower.',
        'First Skill 3 dash in, second dash out before the answer, and do not burn both chasing unless the kill is certain.',
        'Cast Ult at the start of the fight so its health and Fury over time build a second empowered ability, and not at 100 Fury.'
      ],
      summaryAr: 'Fury جاهزة قبل الدخول، واندفاعة تانية للخروج، وUlt بدري لتعزيز تاني.',
      summaryEn: 'Fury ready before engaging, second dash to leave, and an early Ult for a second empowerment.'
    }
  },
  Rengar: {
    lol: {
      titleAr: 'Q قبل القفز وE في الهوا واختيار المعززة وحفظ W',
      titleEn: 'Rengar Q Before the Leap, Mid-Air E, Empowered Choice and Holding W',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'فعّل Q قبل القفز وارمِ E وانت في الهوا؛ Q الوحيدة اللي مش بتنهي R، وE في الهوا بتوصل معاك وبتكمل Ferocity قبل الهبوط.',
        'اختر المعززة حسب الموقف: Q للقتل، E لتثبيت هارب، W لإزالة التحكم والنجاة، ومتحرقش التعزيز على ضرر زيادة وانت عارف إن تحكمهم جاهز.',
        'احفظ W لبعد الضرر أو التحكم؛ علاجها من الصحة الرمادية وتنضيفها بيضيعوا لو ضربتها بدري، وFlash من العشب بيلغي قفزتك فمتضربهاش وانت مستني تقفز.'
      ],
      tipsEn: [
        'Activate Q before leaping and throw E mid-air; Q is the only ability that does not end R, and mid-air E lands with you and builds Ferocity before touchdown.',
        'Pick the empowered ability by situation: Q to kill, E to root a runner, W to cleanse crowd control and survive, and do not burn empowerment on extra damage when their crowd control is ready.',
        'Hold W until after damage or crowd control; its grey-health heal and cleanse are wasted early, and Flashing out of brush cancels your leap, so never Flash while waiting to leap.'
      ],
      summaryAr: 'Q قبل القفز، E في الهوا، معززة حسب الموقف، وW بعد الضرر مش قبله.',
      summaryEn: 'Q before the leap, E mid-air, empowerment by situation, and W after the damage, not before it.'
    },
    wr: {
      titleAr: 'المهارة 1 قبل القفز والمهارة 3 في الهوا وحفظ المهارة 2',
      titleEn: 'Rengar Skill 1 Before the Leap, Mid-Air Skill 3 and Holding Skill 2',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'فعّل المهارة 1 قبل القفز وارمِ المهارة 3 وانت في الهوا؛ أول ضربة بتوصل معززة وحرجة والإبطاء أو التثبيت بيوصل معاك.',
        'اختر المعززة حسب الموقف: المهارة 1 للقتل، المهارة 3 لتثبيت هارب، المهارة 2 لإزالة التحكم والنجاة.',
        'جهّز 4 Ferocity على كامب لو عايز تثبيت فوري، واحفظ المهارة 2 لبعد الضرر عشان علاج 60% من ضرر آخر ثانيتين ميضيعش.'
      ],
      tipsEn: [
        'Activate Skill 1 before leaping and throw Skill 3 mid-air; the first hit lands empowered and crits and the slow or root arrives with you.',
        'Pick the empowered ability by situation: Skill 1 to kill, Skill 3 to root a runner, Skill 2 to cleanse crowd control and survive.',
        'Pre-stack 4 Ferocity on a camp for an instant root, and hold Skill 2 until after damage so the 60% recent-damage heal is not wasted.'
      ],
      summaryAr: 'مهارة 1 قبل القفز، مهارة 3 في الهوا، معززة حسب الموقف، ومهارة 2 بعد الضرر.',
      summaryEn: 'Skill 1 before the leap, Skill 3 mid-air, empowerment by situation, and Skill 2 after the damage.'
    }
  },
  Riven: {
    lol: {
      titleAr: 'Fast Q بنقرة حركة وDoublecast بعد E وإخفاء R',
      titleEn: 'Riven Fast Q Move Cancel, E Doublecast and Hidden R',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'Fast Q: Q ثم نقرة حركة على الأرض جنبك ثم AA، وكرر مع الضربة التانية والتالتة؛ نقرة الحركة بتلغي استرداد Q فشحنات Passive بتطلع أسرع بكتير.',
        'Doublecast: اندفع بـ E واستنى لحظة صغيرة جدًا وبعدين W وQ مع بعض، الصعق والضرر بيوصلوا في نفس اللحظة، واخفي R جوه E قبل Flash في الكومبو الكامل.',
        'جهز Q ببطء قبل القتال عشان الرفعة التالتة تبقى جاهزة لحظة الدخول، وافتكر إن Q التالتة بس بتعدي الحوائط الرفيعة وE بتقف عند الحائط.'
      ],
      tipsEn: [
        'Fast Q: Q, move-click the ground beside you, then basic attack, repeating for the second and third casts; the move click cancels Q recovery so Passive stacks land far faster.',
        'Doublecast: dash with E, wait a tiny moment, then W and Q together so stun and damage land in the same instant, and hide R inside E before Flash in the full combo.',
        'Space Q casts out before a fight so the third knockback is ready on entry, and remember only the third Q crosses thin walls while E stops at walls.'
      ],
      summaryAr: 'نقرة حركة بين كل Q، وW وQ مع بعض بعد E، وR مخفية قبل Flash.',
      summaryEn: 'Move-click between every Q, W and Q together after E, and R hidden before Flash.'
    },
    wr: {
      titleAr: 'ضربة بين كل مهارة وإخفاء الـ Ult في المهارة 3',
      titleEn: 'Riven Attack Between Abilities and Ult Hidden in Skill 3',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'ضربة عادية بعد كل مهارة والغي أنيميشنها بالمهارة اللي بعدها، وجهز ضربات المهارة 1 ببطء قبل القتال عشان الرفعة التالتة تبقى جاهزة لحظة الدخول.',
        'المهارة 3 بتلغي أنيميشن الـ Ult فادخل 3 ثم Ult وانت بتتحرك، وبعد المهارة 3 العب المهارة 2 والمهارة 1 بسرعة عشان الصعق يوصل من غير توقف.',
        'كل إطاحة وانت في الـ Ult بتجدد تمزيق الرياح وبتمدد الوقت 3 ثواني، فمتضربهاش على صحة مليانة لو فيه قتلة قريبة، والضربة التالتة بس بتعدي الحوائط.'
      ],
      tipsEn: [
        'Attack after every ability and cancel its animation with the next one, and space Skill 1 casts out before a fight so the third knockback is ready on entry.',
        'Skill 3 cancels the Ult cast animation, so engage with Skill 3 then Ult while moving, and chain Skill 2 with Skill 1 after Skill 3 so the stun lands with no self-stop.',
        'Every takedown during Ult resets Wind Slash and extends it by 3 seconds, so do not fire it into full health when a kill is near, and only the third cast crosses walls.'
      ],
      summaryAr: 'ضربة بين كل مهارة، وUlt مخفية في المهارة 3، وتمزيق الرياح بيتجدد بالإطاحة.',
      summaryEn: 'Attack between abilities, Ult hidden in Skill 3, and Wind Slash resets on takedowns.'
    }
  },
  Rumble: {
    lol: {
      titleAr: 'حساب الحرارة: 50 للتبادل و90 للسخونية الزيادة',
      titleEn: 'Rumble Heat Math: 50 to Trade, 90 to Overheat',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'كل مهارة أساسية 20 Heat: من 50–69 تلعب 4 مهارات معززة من غير Overheat، ومن 90–109 تلات مهارات بيوصلوك Overheat قصدًا وانت قريب.',
        'سخّن بـ W على الموجة قبل التبادل، وابدأ بـ E لخفض المقاومة والإبطاء وبعدين Q كاملة، واحتفظ بالحربة التانية لاندفاعة الخصم.',
        'ارسم R بالعرض على طريق الهروب أو عبر ممر، ومتسخنش زيادة قبله لأنك مش هتعرف تلقيه وانت مقفول عليك 4 ثواني.'
      ],
      tipsEn: [
        'Each basic cast is 20 Heat: from 50–69 you get four empowered casts with no Overheat, and from 90–109 three casts Overheat you on purpose in melee range.',
        'Warm up with W on the wave, open with E for shred and slow into a full Q, and hold the second harpoon for his dash.',
        'Draw R across the escape path or a corridor, and never Overheat before it — you cannot cast it while locked out for 4 seconds.'
      ],
      summaryAr: 'احسب الحرارة قبل التبادل، حربة قبل النار، وR بالعرض على طريق الهروب.',
      summaryEn: 'Count Heat before trading, harpoon before flames, R across the escape path.'
    },
    wr: {
      titleAr: 'حرارة 40–60 وحربة قبل النار وUlt يدوي',
      titleEn: 'Rumble 40–60 Heat, Harpoon First, Manual Ult',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'ادخل التبادل وانت عند 40–60 حرارة، وابدأ بالمهارة 3 لخفض المقاومة والإبطاء وبعدين المهارة 1 كاملة وانت ماشي مع الهدف.',
        'احتفظ بالحربة التانية لاندفاعة الخصم، والإصابة على هدف مبطأ أصلًا بتزود الإبطاء وخفض المقاومة.',
        'وجّه الـ Ult يدويًا بالعرض على طريق الهروب، والسخونية الزيادة بس وانت قريب وبعد صرف مهاراتك.'
      ],
      tipsEn: [
        'Start trades at 40–60 Heat, open with Skill 3 for shred and slow, then a full Skill 1 while walking with the target.',
        'Hold the second harpoon for his dash; hitting an already slowed enemy raises the slow and shred.',
        'Aim the Ult manually across the escape path, and Overheat only in melee range after spending your spells.'
      ],
      summaryAr: 'حرارة جاهزة، حربة قبل النار، وUlt مرسوم يدويًا بالعرض.',
      summaryEn: 'Heat ready, harpoon before flames, Ult drawn manually across the path.'
    }
  },
  Ryze: {
    lol: {
      titleAr: 'رونين للسرعة وFlux على الموجة وStormraider بعد 25%',
      titleEn: 'Two Runes for Speed, Flux the Wave, Stormraider at 25%',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'افتح بـ Q لو خطها فاضي، وبعدين E ثم Q المعززة، وW للإبطاء أو احتفظ بيها للتثبيت بعد E تانية: كل E أو W بتصفر Q وبتشحن Rune.',
        'حط Flux على المينيونز مرتين واضرب Q فيهم، الانتشار بيوصل للبطل ورا الموجة، ورونين جاهزين بيخلوا سرعة Q هروبك لو الجانجلر ظهر.',
        'Stormraider’s Surge بيشتغل بعد ضرر 25% من صحة البطل القصوى في 3 ثواني مش بعد 3 ضربات، ومتعملش Zhonya وانت فاتح R لأن البوابة بتتقطع.'
      ],
      tipsEn: [
        'Open with Q when the line is clear, then E into the empowered Q, with W as a slow or held for the root after a second E: every E or W resets Q and charges a Rune.',
        'Flux the minions twice and fire Q into them — the spread reaches the champion behind the wave, and two ready Runes make Q speed your escape if the jungler shows.',
        'Stormraider’s Surge triggers after dealing 25% of a champion’s maximum health within 3 seconds, not after three hits, and never Zhonya while R channels or the portal cancels.'
      ],
      summaryAr: 'Q زيادة، Flux على الموجة، ورونين جاهزين للسرعة قبل ما تتقدم.',
      summaryEn: 'Extra Q, Flux the wave, and two Runes ready for speed before stepping up.'
    },
    wr: {
      titleAr: 'المهارة 3 قبل 2 للتثبيت ورونين لسرعة المهارة 1',
      titleEn: 'Skill 3 Before 2 to Root, Two Runes for Skill 1 Speed',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'افتح بالمهارة 1 لو خطها فاضي، وبعدين 3 ثم 1 المعززة، والمهارة 2 للإبطاء أو احتفظ بيها للتثبيت بعد 3 تانية: المهارة 2 و3 بيصفروا المهارة 1 وبيشحنوا رون.',
        'حط التدفق على المينيونز مرتين واضرب المهارة 1 فيهم، الارتداد بيوصل للبطل ورا الموجة، ورونين جاهزين بيخلوا سرعتها هروبك.',
        'البوابة بتنقل الحلفاء والمينيونز وتصفر مهاراتك الأساسية وبتدي سرعة 35%، بس التحكم بيقطعها ومكان الوصول باين، فافتحها بعيد عن تحكمهم الجاهز.'
      ],
      tipsEn: [
        'Open with Skill 1 when the line is clear, then Skill 3 into the empowered Skill 1, with Skill 2 as a slow or held for the root after a second Skill 3: Skills 2 and 3 reset Skill 1 and charge a Rune.',
        'Flux the minions twice and fire Skill 1 into them — the bounce reaches the champion behind the wave, and two ready Runes make its speed your escape.',
        'The portal moves allied champions and minions, resets your basics and grants 35% move speed, but crowd control cancels it and the destination is visible, so open it away from ready crowd control.'
      ],
      summaryAr: 'مهارة 1 زيادة، تدفق على الموجة، ورونين جاهزين قبل ما تتقدم.',
      summaryEn: 'Extra Skill 1, Flux the wave, and two Runes ready before stepping up.'
    }
  },
  Samira: {
    lol: {
      titleAr: 'W بضربتيها حوالين E+Q ومتفتحش R قبل تحكمهم',
      titleEn: 'Split W Around E+Q, Never R Into Ready CC',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'كومبو S السريع: AA ثم ضربة W الأولى ثم E+Q أثناء الاندفاعة ثم ضربة W التانية ثم AA ثم R، بشرط كل ضربة تصيب بطل وبطل يفضل جوه W التانية.',
        'W بتمسح المقذوفات 0.75 ثانية بس مبتحميش من تحكم فوري أو قريب ولا ضربات البرج، فاحتفظ بيها للمقذوف اللي هيوقف R.',
        'E بتندفع بس ناحية عدو أو مبنى والإطاحة بتجددها، فخطط لطريق الخروج قبل الدخول ومتفتحش R وتحكمهم الرئيسي جاهز.'
      ],
      tipsEn: [
        'Fast S combo: AA, first W slash, E+Q during the dash, second W slash, AA, then R, as long as every hit lands on a champion and one stays inside the second W.',
        'W clears projectiles for 0.75 seconds but does not block instant or melee crowd control or turret shots, so hold it for the projectile that would stop R.',
        'E only dashes toward an enemy or structure and takedowns reset it, so plan the exit before going in and never open R into ready key crowd control.'
      ],
      summaryAr: 'عدّ درجاتك، اقسم W حوالين الاندفاعة، وافتح R بعد تحكمهم بس.',
      summaryEn: 'Count your grades, split W around the dash, and open R only after their crowd control.'
    },
    wr: {
      titleAr: 'المهارة 2 بضربتيها حوالين 3 مع 1 والـ Ult بعد تحكمهم',
      titleEn: 'Split Skill 2 Around 3+1, Ult After Their CC',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'كومبو S السريع: AA ثم ضربة المهارة 2 الأولى ثم المهارة 3 مع 1 أثناء الاندفاعة ثم ضربة 2 التانية ثم AA ثم الـ Ult، بشرط كل ضربة تصيب بطل.',
        'المهارة 2 بتمسح المقذوفات 0.75 ثانية وهي دفاعك الوحيد ضد تحكم بعيد، فمتضيعهاش على الموجة واحتفظ بيها للي هيوقف الـ Ult.',
        'المهارة 3 بتندفع بس ناحية عدو أو مبنى والإطاحة بتجددها، فخطط للخروج قبل الدخول ومتفتحش الـ Ult وتحكمهم الرئيسي جاهز.'
      ],
      tipsEn: [
        'Fast S combo: AA, first Skill 2 slash, Skill 3 with Skill 1 during the dash, second Skill 2 slash, AA, then the Ult, as long as every hit lands on a champion.',
        'Skill 2 clears projectiles for 0.75 seconds and is your only defense against ranged crowd control, so never waste it on the wave and hold it for what would stop the Ult.',
        'Skill 3 only dashes toward an enemy or structure and takedowns reset it, so plan the exit before going in and never open the Ult into ready key crowd control.'
      ],
      summaryAr: 'عدّ درجاتك، اقسم المهارة 2 حوالين الاندفاعة، وافتح الـ Ult بعد تحكمهم بس.',
      summaryEn: 'Count your grades, split Skill 2 around the dash, and open the Ult only after their crowd control.'
    }
  },
  Sejuani: {
    lol: {
      titleAr: 'E قبل R وكسر Icebreaker مرتين',
      titleEn: 'E Before R, Shatter Icebreaker Twice',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'AA ثم W بضربتيها ثم AA بيكمل 4 Frost، وبعدها E وAA فورًا لكسر Icebreaker لأن E بتجدد مؤقت ضربتك.',
        'E قبل R على نفس الهدف: صعقة وكسر وبعدين R صعقة تانية وكسر تاني، لأن R بتستهلك الشحنات وبتقفل Frost 8 ثواني فمفيش E بعدها عليه.',
        'العب جنب حليف Melee يضرب هدفك عشان E تيجي أسرع، وQ مع Flash أثناء الاندفاعة بينقل الرفع لهدف أبعد.'
      ],
      tipsEn: [
        'AA, both W swings, then AA makes 4 Frost; follow with E and an instant AA to shatter Icebreaker, because E resets your attack timer.',
        'E before R on the same target: stun and shatter, then R for a second stun and shatter, because R consumes the stacks and locks Frost out for 8 seconds.',
        'Play beside a melee ally hitting your target so E arrives faster, and Q with Flash mid-dash moves the knockup onto a farther target.'
      ],
      summaryAr: 'كمّل 4 Frost، اكسر بعد E، وبعدين R واكسر تاني.',
      summaryEn: 'Finish 4 Frost, shatter after E, then R and shatter again.'
    }
  },
  Senna: {
    lol: {
      titleAr: 'اسحب Mist بـ AA-Q وW على المينيون المحتضر',
      titleEn: 'Pull Mist With AA-Q, W the Dying Minion',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'AA ثم Q على بطل بيسحب Mist بالضربة التانية وبيشفي وبيضرر في شعاع واحد، متستناش روح على الأرض.',
        'العب Q عبر حليف أو مينيون أو وارد عشان توصل لبطل وراهم، وارمِ W على مينيون يحتضر جنب بطل عشان التثبيت ينفجر فورًا عند موته.',
        'E للعبور المخفي مع الجانجلر قبل الأهداف، وR عبر فريقك للدرع الواسع مش على العدو بس، وضرر المنطقة لسه بيصيبك في الضباب.'
      ],
      tipsEn: [
        'Attack then Q a champion to pull Mist on the second hit while healing and damaging in one beam; do not wait for a ground soul.',
        'Fire Q through an ally, minion or ward to reach a champion behind them, and throw W at a dying minion next to a champion so the root detonates instantly.',
        'Use E for hidden rotations with your jungler before objectives and R across your team for the wide shield, remembering area damage still hits in the mist.'
      ],
      summaryAr: 'ضباب من الأبطال نفسهم، تثبيت فوري من موت المينيون، ودرع جماعي عبر الخريطة.',
      summaryEn: 'Mist from champions themselves, instant roots from dying minions, and a team shield across the map.'
    },
    wr: {
      titleAr: 'اسحب Mist بـ AA-1 والمهارة 2 على المينيون المحتضر',
      titleEn: 'Pull Mist With AA-1, Skill 2 the Dying Minion',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'AA ثم المهارة 1 على بطل بيسحب Mist بالضربة التانية وبيشفي وبيضرر في شعاع واحد.',
        'العب المهارة 1 عبر حليف أو مينيون أو وارد عشان توصل لبطل وراهم، وارمِ المهارة 2 على مينيون يحتضر جنب بطل عشان التثبيت ينفجر فورًا.',
        'المهارة 3 للتحرك المخفي مع الجانجلر قبل الأهداف، والـ Ult عبر فريقك للدرع الواسع، وضرر المنطقة لسه بيصيبك في الضباب.'
      ],
      tipsEn: [
        'Attack then Skill 1 a champion to pull Mist on the second hit while healing and damaging in one beam.',
        'Fire Skill 1 through an ally, minion or ward to reach a champion behind them, and throw Skill 2 at a dying minion next to a champion so the root detonates instantly.',
        'Use Skill 3 for hidden rotations with your jungler before objectives and the Ult across your team for the wide shield, remembering area damage still hits in the mist.'
      ],
      summaryAr: 'ضباب من الأبطال نفسهم، تثبيت فوري من موت المينيون، ودرع جماعي عبر الخريطة.',
      summaryEn: 'Mist from champions themselves, instant roots from dying minions, and a team shield across the map.'
    }
  },
  Seraphine: {
    lol: {
      titleAr: 'جهّز Echo: E للتثبيت وW للعلاج وR عبر الفريق',
      titleEn: 'Set Echo: E to Root, W to Heal, R Through the Team',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'Echo على E بيثبّت لوحده لأن الأولى بتبطئ 99% والتانية بتوصل وهو مبطّأ، وEcho على W بيشفي لأن الأولى بتدرّعك والتانية بتلاقيك مدرّعة.',
        'العب R من ورا حلفائك وعبر الخط الأمامي؛ كل بطل تلمسه الموجة بيجدّد مداها، وبعدها E على المسحورين بيصعقهم.',
        'إبطاء حليف أو Rylai’s قبل E بيحوّلها لتثبيت، بس Q لوحدها مبتبطئش فمبتجهّزش E، وخليك ورا فريقك لأن معندكيش داش.'
      ],
      tipsEn: [
        'Echoed E roots by itself because the first wave slows by 99% and the second lands on a slowed target; Echoed W heals because the first cast shields you and the second finds you shielded.',
        'Fire R from behind your allies through the frontline; every champion it touches resets its range, then E the charmed targets to stun them.',
        'An ally slow or Rylai’s before E upgrades it to a root, but Q alone does not slow and never sets E up; stay behind your team, you have no dash.'
      ],
      summaryAr: 'Echo متجهّز على المهارة الصح وR عبر الفريق بيقلبوا القتال الجماعي.',
      summaryEn: 'Echo set on the right ability and R through the team turn teamfights.'
    },
    wr: {
      titleAr: 'جهّز الصدى: المهارة 3 للتثبيت والمهارة 2 للعلاج',
      titleEn: 'Set Echo: Skill 3 to Root, Skill 2 to Heal',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'صدى المهارة 3 بيثبّت لوحده لأن الأولى بتبطئ 99% والتانية بتوصل وهو مبطّأ، وصدى المهارة 2 بيشفي لأن الأولى بتدرّعك والتانية بتلاقيك مدرّعة.',
        'العب الـ Ult من ورا حلفائك وعبر الخط الأمامي؛ كل بطل تلمسه الموجة بيطوّل مداها، وبعدها المهارة 3 على المسحورين.',
        'خليك ورا فريقك وراقب الخطافات، معندكيش داش وانتظار المهارة 2 طويل فمتحرقهاش على بوك خفيف.'
      ],
      tipsEn: [
        'Echoed Skill 3 roots by itself because the first wave slows by 99% and the second lands on a slowed target; Echoed Skill 2 heals because the first cast shields you and the second finds you shielded.',
        'Fire the Ult from behind your allies through the frontline; every champion it touches extends its range, then Skill 3 the charmed targets.',
        'Stay behind your team and watch for hooks; you have no dash and Skill 2 has a long cooldown, so do not burn it on light poke.'
      ],
      summaryAr: 'صدى متجهّز على المهارة الصح وUlt عبر الفريق بيقلبوا القتال الجماعي.',
      summaryEn: 'Echo set on the right ability and the Ult through the team turn teamfights.'
    }
  },
  Sett: {
    lol: {
      titleAr: 'صعق E من الجهتين وW بعد ما تاكل الضرر',
      titleEn: 'Two-Sided E Stun and W After Taking Damage',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'قف بين الخصم ومينيون على الجنب التاني قبل E، فالسحب يصعق ثانية بدل إبطاء 70% قصير، وبعدها لكمتي Q مضمونين.',
        'متضربش W وGrit فاضي؛ استنى تاكل ضرر الأول واصرفها ومركزها على الهدف، ولو هيخرج من المركز اعمل Flash أثناء إلقائها.',
        'اخبط التانك عالي الصحة الإضافية بـ R في خطه الخلفي، وانتبه لجدار وراه بيقصّر الطيران، أو ابعد اللي يدخل على فريقك.'
      ],
      tipsEn: [
        'Stand between the enemy and a minion on the other side before E, so the pull stuns for 1 second instead of a short 70% slow, and both Q punches are guaranteed.',
        'Do not fire W at empty Grit; take damage first and spend it centered on the target, and if they leave the center Flash during the cast.',
        'Slam the high bonus-health tank with R into their backline, watching for a wall shortening the leap, or peel whoever dives your team.'
      ],
      summaryAr: 'مكان وقوفك قبل E وتوقيت W بعد الضرر هما قتال سيت كله.',
      summaryEn: 'Your position before E and W timing after taking damage are Sett fights.'
    },
    wr: {
      titleAr: 'صعق المهارة 3 من الجهتين والمهارة 2 بعد الضرر',
      titleEn: 'Two-Sided Skill 3 Stun and Skill 2 After Damage',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'قف بين الخصم ومينيون على الجنب التاني قبل المهارة 3، فالسحب يصعق ثانية بدل إبطاء 50% قصير، وبعدها لكمتي المهارة 1 مضمونين.',
        'متضربش المهارة 2 وGrit فاضي؛ استنى تاكل ضرر الأول واصرفها ومركزها على الهدف، ولو هيخرج اعمل Flash أثناء إلقائها.',
        'اخبط التانك بالـ Ult في خطه الخلفي من مستوى 5، وانتبه للجدار بيوقف الطيران بدري.'
      ],
      tipsEn: [
        'Stand between the enemy and a minion on the other side before Skill 3, so the pull stuns for 1 second instead of a short 50% slow, and both Skill 1 punches are guaranteed.',
        'Do not fire Skill 2 at empty Grit; take damage first and spend it centered on the target, and if they leave Flash during the cast.',
        'Slam the tank with the Ult into their backline from level 5, watching for terrain ending the leap early.'
      ],
      summaryAr: 'مكان وقوفك قبل المهارة 3 وتوقيت المهارة 2 هما قتال سيت كله.',
      summaryEn: 'Your position before Skill 3 and Skill 2 timing are Sett fights.'
    }
  },
  Shaco: {
    lol: {
      titleAr: 'صندوق ورا الهدف وانت مختفي وCrit من ورا',
      titleEn: 'Box Behind Them While Invisible, Crit From Behind',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'إلقاء W وR وانت مختفي بـ Q مش بيكسر الاختفاء، فحط الصندوق في طريق هروب الهدف وانت لسه مش باين وبعدين اضرب من وراه.',
        'الصندوق قبل ما يختفي يقدر يصد مهارة تصويب واحدة، فحطه في طريق Charm أو Cocoon وانت بتهرب أو بتدخل.',
        'حرّك الكلون بإعادة إلقاء R وخليه يمشي زي لاعب حقيقي، وابعتُه الأول في العشب المشبوه عشان يكشف الكمين ويفجر الصناديق فيهم.'
      ],
      tipsEn: [
        'Casting W or R while invisible from Q does not break invisibility, so drop the box on their escape path while unseen, then attack from behind.',
        'Before it stealths, a box can block one skillshot, so place it in the path of Charm or Cocoon while escaping or engaging.',
        'Move the clone with the R recast and walk it like a real player; send it first into suspicious brush to reveal the ambush and explode its boxes on them.'
      ],
      summaryAr: 'صندوق وراه من الاختفاء، ضرب من ورا، وخنجر يخلص.',
      summaryEn: 'Box behind them from invisibility, hit from behind, shiv to finish.'
    }
  },
  Shen: {
    lol: {
      titleAr: 'السيف ورا الخصم واستفزاز بـ Flash أثناء الداش',
      titleEn: 'Blade Behind Them and Taunt-Flash During the Dash',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'سيب السيف الروحي ورا الخصم في اللين، فسحب Q يعدي من جواه وتاخد أعلى ضربات وبطء الهروب وسرعة الهجوم 50%.',
        'اعمل Flash أثناء داش E قبل ما يخلص، إجبار العدو على الهجوم بيطبق في مكان وصولك الجديد فبيبقى شبه مستحيل يتفادى.',
        'Q وW يتلعبوا أثناء الداش، والعب R بدري على اللي بيتهاجم لأن الدرع الفوري بينقذه مش وصولك بعد الشانل.'
      ],
      tipsEn: [
        'Park the Spirit Blade behind the enemy in lane, so pulling Q drags it through them for the highest attacks, the flee slow and 50% attack speed.',
        'Flash during the E dash before it ends; the taunt applies at your new arrival point and becomes nearly impossible to sidestep.',
        'Q and W can be cast during the dash, and cast R early on the ally being attacked because the instant shield saves them, not your arrival after the channel.'
      ],
      summaryAr: 'سيف وراه، استفزاز مفاجئ، ودرع R في وقته يقلب أي قتال.',
      summaryEn: 'Blade behind them, a surprise taunt, and a timely R shield turn any fight.'
    },
    wr: {
      titleAr: 'النصل ورا الخصم والمهارة 2 للكاري مش لنفسك',
      titleEn: 'Blade Behind Them, Skill 2 to the Carry Not Yourself',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'حط نصلك ورا الخصم قبل التبادل، فسحب المهارة 1 يعدي من جواه وتاخد أعلى ضربات وبطء الهروب وسرعة الهجوم 50%.',
        'المهارة 2 انت اللي بتبعت النصل بيها، فابعتها للكاري اللي بيتهاجم عشان منطقة صد الضربات تبقى حواليه مش حواليك وانت بعيد.',
        'اعمل Flash أثناء اندفاعة المهارة 3 لمد إجبار العدو على الهجوم، والعب الـ Ult بدري لأن الدرع الفوري بينقذ الحليف قبل وصولك.'
      ],
      tipsEn: [
        'Park your blade behind the enemy before trading, so pulling Skill 1 drags it through them for the highest attacks, the flee slow and 50% attack speed.',
        'Skill 2 lets you send the blade, so send it to the carry being attacked so the attack-blocking zone sits around them, not around you from far away.',
        'Flash during the Skill 3 dash to extend the taunt, and cast Ult early because the instant shield saves your ally before you arrive.'
      ],
      summaryAr: 'نصل وراه، حماية للكاري، ودرع Ult في وقته يقلب أي قتال.',
      summaryEn: 'Blade behind them, protection for the carry, and a timely Ult shield turn any fight.'
    }
  },
  Shyvana: {
    lol: {
      titleAr: 'AA بين كل كاست Q ودرع W وسط التجمع',
      titleEn: 'AA Between Every Q Cast and W Shield Inside the Clump',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'كل كاست Q بيقوّي ضربة واحدة بس، فاعمل AA بين الكاستات عشان تفعّل ضرر الصحة القصوى وتقلل انتظار Q، والعضّة التالتة في التنين ضرر حقيقي.',
        'العب W وانت محاط بأبطال أعداء عشان الدرع يكبر 30% مع كل واحد، ومتعيدش كاستها ودرعك مليان لأن الانفجار بيستهلكه.',
        'E في التنين بتخترق وبتسيب نار، اضربها في خط أو تجمع ومتقفش تستنى، وكمل بضرباتك وهم مبطئين 30%.'
      ],
      tipsEn: [
        'Each Q cast empowers only one attack, so AA between casts to proc max-health damage and cut Q cooldown; the third Dragon cast is a true-damage bite.',
        'Cast W surrounded by enemy champions so the shield grows 30% per champion, and do not recast it at full shield because the explosion consumes it.',
        'Dragon E pierces and leaves fire; fire it through a line or clump and keep attacking while they are slowed by 30%.'
      ],
      summaryAr: 'ضربة بين كل Q، درع أكبر وسطهم، وعضّة حقيقية تنهي الكاري.',
      summaryEn: 'An attack between every Q, a bigger shield inside them, and a true-damage bite to finish the carry.'
    },
    wr: {
      titleAr: 'العلامة الأول والتنانين قبل أي قتال',
      titleEn: 'Mark First and Dragons Before Any Fight',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'علّم بالمهارة 3 الأول وبعدين AA وصفّر بالمهارة 1، ضربتين على هدف معلّم بـ3% من صحته القصوى كل ضربة.',
        'كل تنين 35 ستاك وتطوير دائم، فامشِ في الجانجل بحيث توصل قبل ظهوره واحفظ Fury كامل لقتاله.',
        'متضيعش المهارة 2 وانت ماشي من بعيد، سرعتها بتقل مع الوقت فالعبها وانت قريب عشان تلزق وتحرق.'
      ],
      tipsEn: [
        'Mark with Skill 3 first, then AA and reset with Skill 1 for two hits on a target marked for 3% of its maximum health per attack.',
        'Every Dragon is 35 stacks and a permanent upgrade, so path to arrive before it spawns and save full Fury for its fight.',
        'Do not waste Skill 2 from far away; its speed decays, so cast it up close to stick and burn.'
      ],
      summaryAr: 'علامة، ضربتين، وتنين ورا تنين لحد ما التطويرات تكمل.',
      summaryEn: 'Mark, double hit, and Dragon after Dragon until the upgrades complete.'
    }
  },
  Singed: {
    lol: {
      titleAr: 'اللاصق وراك والرمي جواه وضربة وهو طاير',
      titleEn: 'Adhesive Behind You, Fling Into It, Attack Mid-Air',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'حط W وراك في مكان النزول بالظبط وبعدين ارميه بـE جواها، الربط بيخليه واقف في سم Q وميقدرش يداش ولا يعمل Flash.',
        'اضرب AA وهو طاير من E، ضربة مجانية قبل ما ينزل ويبدأ يتحرك أو يرد عليك.',
        'اعمل Proxy بين البرجين بـQ بس وانت عارف مكان الجانجلر ومعاك Ghost أو R، واسحب اتنين وراك بعيد عن الهدف.'
      ],
      tipsEn: [
        'Drop W behind you exactly where they will land, then fling them into it with E; the root holds them in Q poison with no dash or Flash out.',
        'Land a basic attack while they are airborne from E, a free hit before they land and can move or answer.',
        'Proxy between turrets with Q only when you know where the jungler is and Ghost or R is ready, drawing two enemies away from the objective.'
      ],
      summaryAr: 'لاصق، رمي، ربط في السم، وبروكسي بيجر الفريق وراك.',
      summaryEn: 'Adhesive, fling, root in the poison, and proxy pressure that drags their team after you.'
    },
    wr: {
      titleAr: 'اللاصق مكان النزول والرمي بالاندفاع',
      titleEn: 'Adhesive on the Landing Spot and the Dashing Fling',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'حط المهارة 2 مكان نزول الهدف وبعدين ارميه فيها بالمهارة 3، اندفاع الرمي بيساعدك توصله والتثبيت بيخليه في سمك.',
        'العب المهارة 2 على مدخل حفرة الهدف، التأريض بيمنع اندفاعات العدو وهم داخلين يتنافسوا.',
        'اشرب Ult وانت قريب من الكاري عشان ياخد 30% من التأثير، ومتضيعهاش للهروب بس.'
      ],
      tipsEn: [
        'Place Skill 2 where the target will land, then fling them into it with Skill 3; the dashing fling helps you reach them and the root holds them in your poison.',
        'Drop Skill 2 on the objective pit entrance; the ground stops enemy dashes as they try to contest.',
        'Drink Ult near your carry so they receive 30% of the buff, and do not spend it only to escape.'
      ],
      summaryAr: 'لاصق في مكان النزول، رمي بالاندفاع، وUlt بتقويك انت والكاري.',
      summaryEn: 'Adhesive on the landing spot, a dashing fling, and an Ult that buffs you and your carry.'
    }
  },
  Sion: {
    lol: {
      titleAr: 'شحن من الضباب ومينيون بيطير ودرع قبل الدخول',
      titleEn: 'Fog Charge, Flying Minion and Shield Before You Go In',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اشحن Q من بوش أو ضباب مش متشاف؛ المؤشر مش بيبان للأعداء غير لما الضربة تنزل، وثانية شحن كفاية للرفع والصعق.',
        'اضرب E على مينيون في خط الخصم؛ بيطير فيه بالبطء وتقليل الـArmor وبيوصل أبعد من مدى E نفسها، وبعدين اشحن Q وهو بطيء.',
        'فعّل W قبل الدخول أو أثناء R؛ إعادة تفعيله بعد 3 ثواني فالانفجار بييجي وانت وسطهم، ولو الدرع قرب يموت فجّره قبل ما يضيع.'
      ],
      tipsEn: [
        'Charge Q from an unseen brush or fog; enemies do not see the indicator until the slam drops, and 1 second of charge is enough for the knock-up and stun.',
        'Fire E through a minion in the enemy line; it flies into them with the slow and armor shred and reaches further than E itself, then charge Q while they are slowed.',
        'Activate W before going in or during R; its recast opens after 3 seconds so the detonation lands among them, and if the shield is about to break, detonate before it is wasted.'
      ],
      summaryAr: 'شحن مخفي، مينيون بيوصّل البطء، وانفجار درع جاهز لحظة الدخول.',
      summaryEn: 'A hidden charge, a minion delivering the slow, and a shield detonation ready the moment you go in.'
    },
    wr: {
      titleAr: 'شحن 0.75 ثانية ومينيون بيطير وانفجار بعد ثانيتين',
      titleEn: '0.75-Second Charge, Flying Minion and a Two-Second Detonation',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اشحن المهارة 1 من عشب أو ضباب؛ 0.75 ثانية شحن كفاية للرفع والصعق، والشحن الكامل في العراء بيضيع لو بعدوا.',
        'اضرب المهارة 3 على مينيون في خط الخصم؛ بيطير فيه بالبطء وتقليل الـArmor، وبعدين اشحن المهارة 1 وهو بطيء.',
        'فعّل المهارة 2 قبل التريد؛ إعادة تفعيلها بعد ثانيتين بس في Wild Rift، فالانفجار بييجي وانت لسه جنبهم.'
      ],
      tipsEn: [
        'Charge Skill 1 from brush or fog; 0.75 seconds is enough for the knock-up and stun, and a full charge in the open is wasted if they walk away.',
        'Fire Skill 3 through a minion in the enemy line; it flies into them with the slow and armor shred, then charge Skill 1 while they are slowed.',
        'Activate Skill 2 before the trade; its recast opens after only 2 seconds in Wild Rift, so the detonation lands while you are still next to them.'
      ],
      summaryAr: 'شحن قصير كفاية، مينيون بيوصّل البطء، وانفجار أسرع من PC.',
      summaryEn: 'A short charge is enough, a minion delivers the slow, and the detonation comes faster than on PC.'
    }
  },
  Sivir: {
    lol: {
      titleAr: 'تصفير W ورجوع Q ودرع لأخطر مهارة',
      titleEn: 'W Reset, Q Return Path and Shield for the Deadliest Spell',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'فعّل W بعد ضربة عادية على طول؛ تفعيلها بيصفّر مؤقت ضربتك لو الباف مش شغال، فبتكسب ضربة وارتداداتها بتبدأ فورًا على التجمع.',
        'اتحرك لجنب بعد ما ترمي Q؛ البوميرانج بيرجع لمكانك الحالي، فخطوة صغيرة بتخلي الرجوع يعدي على خصم تفادى الذهاب.',
        'احفظ E لأخطر مهارة ومتفتحهاش بدري؛ مدتها 1.5 ثانية وانتظارها 24 ثانية أول رتبة، ولو صدت بتتعالج وسرعتك بتشتغل.'
      ],
      tipsEn: [
        'Cast W right after a basic attack; it resets your attack timer if the buff is not active, so you gain an attack and the bounces start at once into the group.',
        'Step sideways after throwing Q; the boomerang returns to your current position, so a small step puts the return through an enemy who dodged the first pass.',
        'Save E for the deadliest ability and never open it early; it lasts 1.5 seconds with a 24-second cooldown at first rank, and a block heals you and triggers your speed.'
      ],
      summaryAr: 'ضربة مصفّرة، رجوع بوميرانج محسوب، ودرع محفوظ للحظة اللي تقتل.',
      summaryEn: 'A reset attack, a planned boomerang return, and a shield saved for the lethal moment.'
    },
    wr: {
      titleAr: 'تصفير المهارة 2 ورجوع المهارة 1 وحماس الـUlt',
      titleEn: 'Skill 2 Reset, Skill 1 Return and Ult Morale',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'فعّل المهارة 2 بعد ضربة عادية على طول؛ تفعيلها بيصفّر مؤقت ضربتك، ولو الضربة الأولى عملت كريت الارتدادات بتعمل كريت زيها.',
        'اتحرك لجنب بعد ما ترمي المهارة 1؛ النصل بيرجع لمكانك الحالي، فخطوة صغيرة بتخلي الرجوع يعدي على خصم تفادى الذهاب.',
        'كمل ضرب أبطال أثناء الـUlt لحد 8 تكديسات حماس فمدته بتتجدد، والإطاحة بتديك تكديسين، واحفظ المهارة 3 لأخطر مهارة.'
      ],
      tipsEn: [
        'Cast Skill 2 right after a basic attack; it resets your attack timer, and if the first attack crits the bounces crit too.',
        'Step sideways after throwing Skill 1; the blade returns to your current position, so a small step puts the return through an enemy who dodged the first pass.',
        'Keep hitting champions during Ult to 8 Morale stacks to refresh its duration, takedowns grant two stacks, and save Skill 3 for the deadliest ability.'
      ],
      summaryAr: 'ضربة مصفّرة بكريت مرتد، رجوع محسوب، وحماس بيجدد الـUlt.',
      summaryEn: 'A reset attack with critting bounces, a planned return, and Morale refreshing the Ult.'
    }
  },
  Skarner: {
    lol: {
      titleAr: 'خبطة حيطة E وصخرة Q وسحب R',
      titleEn: 'E Wall Slam, Q Boulder and R Drag',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'صوّب E بحيث الحيطة تكون ورا الهدف؛ الخبطة بتصعق 1.1 ثانية وبتقلل انتظار E بنسبة 35%، ومن غير حيطة مفيش صعق.',
        'امسك صخرة Q قبل الاندفاع، مدتها بتقف أثناء E، وارمها بإعادة Q لما الهدف يبعد بدل مطاردة الضربة التالتة.',
        'اعمل Flash قبل R مش أثناءها، وامشِ ناحية فريقك فورًا وانت ساحب لحد 3 أبطال، وفعّل W في الطريق.'
      ],
      tipsEn: [
        'Aim E so a wall sits behind the target; the slam stuns for 1.1 seconds and cuts E cooldown by 35%, and without terrain there is no stun.',
        'Hold the Q boulder before charging, its duration pauses during E, and throw it with Q recast when the target retreats instead of chasing the third hit.',
        'Flash before R, never during it, walk toward your team at once while dragging up to 3 champions, and cast W on the way.'
      ],
      summaryAr: 'حيطة ورا الهدف، صخرة جاهزة، وسحب جماعي لفريقك.',
      summaryEn: 'A wall behind the target, a ready boulder, and a group drag into your team.'
    },
    wr: {
      titleAr: 'خبطة حيطة المهارة 3 وصخرة المهارة 1 وسحب الـUlt',
      titleEn: 'Skill 3 Wall Slam, Skill 1 Boulder and Ult Drag',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'صوّب المهارة 3 بحيث الحيطة تكون ورا الهدف؛ الخبطة بتصعق 1.5 ثانية، ومن غير حيطة انت بس ساحبه.',
        'امسك صخرة المهارة 1 قبل الاندفاع، وارمها بإعادة المهارة 1 لما الهدف يبعد عشان تباطؤ 45% يوقفه.',
        'اعمل Flash قبل الـUlt مش أثناءه، وامشِ ناحية فريقك فورًا وانت ساحب لحد 3 أبطال، وفعّل المهارة 2 في الطريق.'
      ],
      tipsEn: [
        'Aim Skill 3 so a wall sits behind the target; the slam stuns for 1.5 seconds, and without terrain you only drag them.',
        'Hold the Skill 1 boulder before charging, and throw it with Skill 1 recast when the target retreats so the 45% slow stops them.',
        'Flash before Ult, never during it, walk toward your team at once while dragging up to 3 champions, and cast Skill 2 on the way.'
      ],
      summaryAr: 'حيطة ورا الهدف، صخرة جاهزة، وسحب جماعي لفريقك.',
      summaryEn: 'A wall behind the target, a ready boulder, and a group drag into your team.'
    }
  },
  Smolder: {
    lol: {
      titleAr: 'تكديس Q لحد 225 وهروب E فوق الحيطة',
      titleEn: 'Stacking Q to 225 and E Wall Escape',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اختم المينيونز بـ Q طول اللين؛ القتل بيكدّس وبيرجع 15 مانا، وبعد 25 تكديسة اضرب Q على مينيون جنب الخصم عشان الانفجار يوصله.',
        'ارمِ W من أقصى مدى قبل القتال للبوك والتباطؤ والتكديسات، واحفظ E للهروب فوق حيطة قصيرة ومتكاستش وانت طاير.',
        'اضرب R بحيث النار تعدي عليك وانت قليل الصحة عشان العلاج، وبعد 225 تكديسة ركّز Q على المنخفضين للإعدام تحت 6.5%.'
      ],
      tipsEn: [
        'Last-hit minions with Q all lane; kills stack and refund 15 mana, and after 25 stacks Q a minion beside the enemy so the splash reaches them.',
        'Throw W at max range before fights for poke, slow and stacks, and save E to escape over a short wall without casting mid-flight.',
        'Aim R so the flames pass over you when low for the heal, and after 225 stacks focus Q on low targets for the execute below 6.5%.'
      ],
      summaryAr: 'تكديس صبور بالـ Q، بوك بالـ W، وهروب بالـ E لحد إعدام الليت جيم.',
      summaryEn: 'Patient Q stacking, W poke, and E escape into the late-game execute.'
    },
    wr: {
      titleAr: 'تكديس المهارة 1 لحد 175 وهروب المهارة 3 فوق الحيطة',
      titleEn: 'Stacking Skill 1 to 175 and Skill 3 Wall Escape',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اختم المينيونز بالمهارة 1 فتاخد تكديسة ومانا، وعتبات Wild Rift هي 25 و100 و175 فراقب العداد قبل الأهداف.',
        'المهارة 2 بتعدي المينيونز فاصيب بيها البطل اللي وراهم من بعيد، واحفظ المهارة 3 للهروب فوق حيطة قصيرة مش للدخول.',
        'اقف جوه نار الـUlt لو صحتك قليلة عشان العلاج، وبعد 175 تكديسة ركّز المهارة 1 على المنخفضين للإعدام تحت 6.5%.'
      ],
      tipsEn: [
        'Last-hit minions with Skill 1 for a stack and mana refund; Wild Rift tiers are 25, 100 and 175, so check your counter before objectives.',
        'Skill 2 passes through minions, so hit the champion behind the wave from range, and save Skill 3 to escape over a short wall, never to engage.',
        'Stand inside Ult fire when low for the heal, and after 175 stacks focus Skill 1 on low targets for the execute below 6.5%.'
      ],
      summaryAr: 'تكديس صبور بالمهارة 1، بوك بالمهارة 2، وهروب بالمهارة 3 لحد إعدام الليت جيم.',
      summaryEn: 'Patient Skill 1 stacking, Skill 2 poke, and Skill 3 escape into the late-game execute.'
    }
  },
  Sona: {
    lol: {
      titleAr: 'ألوان Power Chord وتجميع Accelerando',
      titleEn: 'Power Chord Colours and Accelerando Stacking',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'جهّز شحنتين واختار اللون بالإلقاء التالت: أزرق Q للضرر، أخضر W على القاتل لتقليل ضرره 25% لمدة 3 ثواني، بنفسجي E لتباطؤ 50% على اللي بيطارد الكاري.',
        'متحرقش W على صحة كاملة؛ العلاج الحقيقي أو الدرع الكافي هو اللي بيديك تكديسة Accelerando لحد 120.',
        'المس حلفاءك بالهالة وانت بتتحرك، واحتفظ بـ R أو Flash ثم R لتجمع أو دخول على خطك الخلفي.'
      ],
      tipsEn: [
        'Prime 2 stacks and pick the colour with the third cast: blue Q for damage, green W on the assassin to cut damage by 25% for 3 seconds, purple E for a 50% slow on whoever chases your carry.',
        'Never burn W on full health; a real heal or sufficient shield grants an Accelerando stack up to 120.',
        'Tag allies with auras while moving, and hold R or Flash then R for a clump or a backline dive.'
      ],
      summaryAr: 'اختيار لون الضربة وتجميع التكديسات بأمان بيحول Sona لمحرك هالات لا يتوقف.',
      summaryEn: 'Choosing chord colours and stacking safely turns Sona into a nonstop aura engine.'
    },
    wr: {
      titleAr: 'ضربة مشحونة صاعقة وهالات مقواة بعد الـUlt',
      titleEn: 'Stunning Power Chord and Empowered Auras after Ult',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'مفيش ألوان في Wild Rift؛ جهّز شحنتين وبعدين ضربة والمهارة 1 وضربة مشحونة بتصعق 0.5 ثانية.',
        'الشحنات مبتتصرفش على المينيونز وبترجع كاملة بعد الموت، فامشِ مشحون واضرب أول بطل يقرب.',
        'الـUlt بيتحرك ببطء فحطه على مدخل هدف أو دخول عدو، وبعده دوّر هالاتك المقواة 20% لمدة 20 ثانية على فريقك.'
      ],
      tipsEn: [
        'There are no colours in Wild Rift; prime 2 stacks, then auto, Skill 1 and an empowered attack stunning for 0.5 seconds.',
        'Stacks are not spent on minions and return full after respawning, so walk charged and hit the first champion who steps close.',
        'Ult travels slowly, so place it on an objective entrance or enemy engage, then rotate your 20% empowered auras for 20 seconds across your team.'
      ],
      summaryAr: 'صعق الضربة المشحونة وتدوير الهالات المقواة هو قلب Sona في Wild Rift.',
      summaryEn: 'The stunning empowered attack and empowered aura rotation are the heart of Wild Rift Sona.'
    }
  },
  Soraka: {
    lol: {
      titleAr: 'إصابة Q قبل W لنقل Rejuvenation وحفظ E للصمت',
      titleEn: 'Land Q before W to Pass Rejuvenation, Hold E Silence',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اصيب Q على بطل عدو الأول وبعدين عالج بـ W وانت عندك Rejuvenation؛ تكلفة الـ 10% من صحتك القصوى بتقل 80 / 85 / 90 / 95 / 100% وRejuvenation بيتنقل للحليف.',
        'حط E تحت القاتل اللي نط على الكاري أو على مخرجه؛ الصمت 1.5 ثانية بيقطع كومبوه والروت بيمسك اللي يفضل جوه، واستخدمها لقطع شانل زي Katarina R.',
        'راقب الخريطة واضرب R لما حليف بعيد يبقى تحت 40% عشان ياخد 50% علاج زيادة، ومتكررش W من غير Q فتموت انت بدل الكاري.'
      ],
      tipsEn: [
        'Land Q on an enemy champion first, then heal with W while Rejuvenation is active; the 10% maximum health cost drops by 80 / 85 / 90 / 95 / 100% and Rejuvenation passes to the ally.',
        'Drop E under the assassin jumping your carry or on their exit; the 1.5 seconds silence cuts their combo, the root holds anyone staying inside, and it cuts channels like Katarina R.',
        'Watch the map and cast R when a distant ally drops below 40% for 50% more healing, and never repeat W without Q or you die instead of the carry.'
      ],
      summaryAr: 'ربط Q مع W ووضع E في طريق القاتل بيخلي فريقك يعيش أطول من ضرر العدو.',
      summaryEn: 'Chaining Q into W and placing E on the assassin path keeps your team alive longer than enemy damage.'
    },
    wr: {
      titleAr: 'نجمة معززة بعد 3 علاجات وعلاج زائد بيبقى درع',
      titleEn: 'Empowered Star after 3 Heals, Excess Heal Becomes Shield',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب المهارة 1 على بطل قبل المهارة 2؛ Rejuvenation بيعالجك وبيقلل انتظار العلاج ثانيتين، وفي Wild Rift العلاج مبيخصمش من صحتك ومبينقلش Rejuvenation.',
        'عد علاجاتك للحلفاء؛ بعد 3 مرات النجمة الجاية أكبر وضررها 140% وتباطؤها 30%، فالعبها في ممر ضيق أو على تجمع.',
        'عالج بالمهارة 2 قبل اشتباك وشيك حتى لو الحليف ممتلئ فالزائد درع، واحفظ المهارة 3 لصمت القاتل وروته، وUlt تحت 35% بيعالج 50% زيادة.'
      ],
      tipsEn: [
        'Land Skill 1 on a champion before Skill 2; Rejuvenation heals you and cuts the heal cooldown by 2 seconds, and in Wild Rift healing costs you no health and does not pass Rejuvenation.',
        'Count ally heals; after 3 the next star is bigger, deals 140% damage and slows by 30%, so play it into a narrow corridor or a clump.',
        'Heal with Skill 2 before an imminent fight even at full health so excess becomes a shield, hold Skill 3 to silence and root the assassin, and Ult heals 50% more below 35%.'
      ],
      summaryAr: 'عد العلاج وتوقيت النجمة المعززة والدرع الزائد هو قلب Soraka في Wild Rift.',
      summaryEn: 'Counting heals and timing the empowered star and excess shield are the heart of Wild Rift Soraka.'
    }
  },

  Swain: {
    lol: {
      titleAr: 'روت الرجوع ثم W والسحب جواها وتمديد R',
      titleEn: 'Return Root into W Pull and Extending R',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ارمِ E بحيث الرجوع يعبر طريق الهروب، وحط W فور الروت ثم اسحب بإعادة E جواها قبل ما يخلص؛ Fragment من W وFragment من السحب.',
        'قرّب قبل Q عشان قذائف أكتر تصيب نفس الهدف، واجمع Fragments طول الجيم فكل جزء علاج 6% و15 صحة قصوى دائمة.',
        'فعّل R جوه أبطال أعداء بس؛ من غير بطل تسحب منه الطاقة بتخلص، واحفظ Demonflare للفينيش أو تباطؤ الهروب.'
      ],
      tipsEn: [
        'Throw E so the return crosses the escape path, drop W on the root, then pull with the E recast into it; a fragment from W and another from the pull.',
        'Step close before Q so more bolts hit one target, and farm fragments all game for a 6% heal and 15 permanent maximum health each.',
        'Ult only inside enemy champions; with no champion to drain energy empties, and hold Demonflare to finish or slow runners.'
      ],
      summaryAr: 'صيد E وW والسحب وتمديد R جوه الأبطال هو قلب سواين.',
      summaryEn: 'E and W picks with the pull and extending R inside champions are the heart of Swain.'
    },
    wr: {
      titleAr: 'مهارة 2 على المثبّت بضرر زيادة 50%',
      titleEn: 'Skill 2 on Rooted Targets for 50% Bonus Damage',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ارمِ المهارة 3 بحيث الرجوع يربط، وحط المهارة 2 فورًا على المثبّت فضررها بيزيد 50% في Wild Rift، ثم اسحب بإعادة 3 جواها واضرب المهارة 1 من قريب.',
        'اجمع Fragments من المهارة 2 وسحب 3؛ كل جزء علاج لحد 6% و16 صحة قصوى دائمة.',
        'فعّل Ult جوه أبطال بس ومتفجرش Demonflare بدري؛ بيتجدد كل 6 ثواني طول التحول.'
      ],
      tipsEn: [
        'Root with the Skill 3 return, drop Skill 2 on the immobilised target for 50% bonus damage in Wild Rift, then pull with the Skill 3 recast into it and fire Skill 1 point-blank.',
        'Farm fragments from Skill 2 and Skill 3 pulls; each heals up to 6% and adds 16 permanent maximum health.',
        'Ult only inside champions and hold Demonflare; it refreshes every 6 seconds while transformed.'
      ],
      summaryAr: 'ضرر المهارة 2 الزيادة على المثبّت والسحب جواها هو قلب سواين في Wild Rift.',
      summaryEn: 'Boosted Skill 2 on rooted targets and pulling into it are the heart of Wild Rift Swain.'
    }
  },

  Sylas: {
    lol: {
      titleAr: 'ضربة باسيف بين كل مهارة وسرقة R قبل الخناقة',
      titleEn: 'Passive Attack Between Spells and Stealing R Early',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'مهارة ثم ضربة باسيف ثم مهارة؛ رمي المهارات ورا بعض بيضيع شحنات الباسيف وأغلب ضررك.',
        'اضرب W وانت في داش E1 ثم E2 من قريب، واحفظ W التانية وانت قليل عشان علاجها يوصل للضعف.',
        'اسرق R اللي فريقك محتاجه قبل الخناقة، وادخل بـ E2 ونفذها من قلب التجمع.'
      ],
      tipsEn: [
        'Ability, passive attack, ability; dumping spells wastes passive charges and most of your damage.',
        'Cast W during the E1 dash then E2 point-blank, and hold the next W while low for double healing.',
        'Steal the R your team needs before the fight, enter with E2 and cast it inside the group.'
      ],
      summaryAr: 'إيقاع الضربة بين المهارات وسرقة R الصح هو قلب سايلاس.',
      summaryEn: 'The attack-between-spells rhythm and the right R steal are the heart of Sylas.'
    },
    wr: {
      titleAr: 'مهارة 1 وضربة والمهارة 2 من غير صرف المهارة 3',
      titleEn: 'Skill 1, Attack, Skill 2 Without Spending Skill 3',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'تريد قصير بالمهارة 1 ثم ضربة باسيف ثم المهارة 2، وخلي المهارة 3 للخروج أو الدخول المضمون.',
        'إعادة المهارة 3 بتصعق وبترفع، فاضرب المهارة 1 وهو مرفوع عشان الانفجار ميضيعش.',
        'اسرق Ult قبل الخناقة وبيفضل معاك؛ متسرقش عشوائي ونفس البطل مقفول 200% وبحد أدنى 40 ثانية.'
      ],
      tipsEn: [
        'Short trade Skill 1, passive attack, Skill 2, keeping Skill 3 for exit or guaranteed entry.',
        'The Skill 3 recast stuns and knocks up, so cast Skill 1 while they are airborne and the explosion lands.',
        'Steal Ult before the fight and hold it; never steal blindly, same champion locks for 200%, minimum 40 seconds.'
      ],
      summaryAr: 'التريد القصير وسرقة Ult قبل الخناقة هو قلب سايلاس في Wild Rift.',
      summaryEn: 'Short trades and stealing Ult before the fight are the heart of Wild Rift Sylas.'
    }
  },

  TahmKench: {
    lol: {
      titleAr: 'عد الستاكات وغطس بالحليف ومتحرقش الصحة الرمادية',
      titleEn: 'Count Stacks, Dive With Your Ally, Keep Grey Health',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'الستاكات بتقع واحدة كل 0.67 ثانية بعد مدتها، فعند ستاكتين اضرب مرة بسرعة بدل ما تبدأ من صفر.',
        'تقدر تستخدم W وانت شايل حليف في R؛ الإنقاذ الحقيقي R ثم W بعيد، وعلامة W بتظهر للعدو بعد 0.75 ثانية فغطس من الضباب.',
        'متحولش الصحة الرمادية لدرع بـ E إلا لو هتموت؛ لو خرجت من الضرر 4 ثواني بترجع علاج كبير.'
      ],
      tipsEn: [
        'Stacks expire one every 0.67 seconds after their duration, so at two stacks hit once quickly instead of restarting.',
        'W works while carrying an ally in R; the real save is R then W away, and the W marker shows after 0.75 seconds so dive from fog.',
        'Only convert grey health with E when you would die; avoid damage for 4 seconds and it returns as a large heal.'
      ],
      summaryAr: 'عد الستاكات والإنقاذ بـ R وW والصحة الرمادية هي قلب تام كينش.',
      summaryEn: 'Stack counting, R plus W saves and grey health are the heart of Tahm Kench.'
    }
  },

  Taliyah: {
    lol: {
      titleAr: 'حقل E أثناء تأخير W وصخرة الأرض المشغولة',
      titleEn: 'E During the W Delay and the Worked Ground Boulder',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب E أثناء تأخير W في مكان السقوط، مش بعد ما الهدف يقع؛ كده الانفجار والصعقة مضمونين.',
        'الصخرة الثقيلة من الأرض المشغولة بتصعق الوحوش 3 ثواني وبتكلف 10 مانا؛ خطوة براها بترجع وابل الخمس صخور الكامل.',
        'R مش لازم تركبه؛ حيطة واقفة بتقطع هروب أحسن من نزول وسطهم، واهدمها لو قطعت فريقك.'
      ],
      tipsEn: [
        'Cast E during the W delay on the landing spot, not after they land; that guarantees detonation and stun.',
        'The Worked Ground boulder stuns monsters 3 seconds for 10 mana; one step off it restores the full five-rock volley.',
        'You do not have to ride R; a standing wall cutting escape beats landing inside them, and collapse it if it cuts your team.'
      ],
      summaryAr: 'توقيت E مع W وإدارة الأرض المشغولة هو قلب تاليا.',
      summaryEn: 'Timing E with W and managing Worked Ground are the heart of Taliyah.'
    },
    wr: {
      titleAr: 'المهارة 3 والدفعة بالمهارة 2 وصخرة الأرض المشغولة',
      titleEn: 'Skill 3, Skill 2 Shove and the Worked Ground Boulder',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'حط المهارة 3 وادفع عبرها بالمهارة 2، أو ادفع الأول وحط الحقل أثناء التأخير على مكان السقوط؛ الطريقتين بيضمنوا الانفجار.',
        'الصخرة الثقيلة بتصعق الوحوش 3 ثواني وبتكلف 10 مانا؛ خطوة برا الأرض المشغولة بترجع وابل الخمس صخور.',
        'الـ Ult مش لازم تركبه؛ حيطة واقفة بتفصل الفايت أحسن من نزول وسطهم، واهدمها لو قطعت فريقك.'
      ],
      tipsEn: [
        'Lay Skill 3 and shove across it with Skill 2, or shove first and lay the field during the delay; both guarantee the detonation.',
        'The boulder stuns monsters 3 seconds for 10 mana; one step off Worked Ground restores the five-rock volley.',
        'You do not have to ride Ult; a standing wall splitting the fight beats landing inside them, and collapse it if it cuts your team.'
      ],
      summaryAr: 'توقيت الحقل مع الدفعة وإدارة الأرض المشغولة هو قلب تاليا في Wild Rift.',
      summaryEn: 'Timing the field with the shove and managing Worked Ground are the heart of Wild Rift Taliyah.'
    }
  },
  Talon: {
    lol: {
      titleAr: 'كومبو Flower بـ R في نص نطة Q وحيطة الخروج',
      titleEn: 'Flower Combo With R Mid-Q Leap and the Exit Wall',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'في Flower اضرب W ثم Q واضرب R وانت في نص النطة؛ الضربة العادية عند الوصول بتجمع الشفرات على الهدف وبتفتح النزيف.',
        'من قريب Q كريتيكال 150% وبتصفّر الضربة؛ AA ثم Q ثم AA أسرع انفجار من غير R.',
        'اختار حيطة خروج مختلفة قبل الدخول؛ الحيطة اللي نطيتها بـ E بتقفل عليك مدة طويلة.'
      ],
      tipsEn: [
        'In Flower cast W then Q and press R mid-leap; the basic attack on arrival converges the blades on the target and triggers the bleed.',
        'Up close Q crits for 150% and resets the attack; AA, Q, AA is your fastest burst without R.',
        'Pick a different exit wall before going in; the wall you vaulted with E locks for a long time.'
      ],
      summaryAr: 'توقيت R مع نطة Q وإدارة الحيطان هو قلب تالون.',
      summaryEn: 'Timing R with the Q leap and managing walls are the heart of Talon.'
    },
    wr: {
      titleAr: 'المهارة 2 والـ Ult وكسر الاختفاء بالمهارة 1',
      titleEn: 'Skill 2, Ult and Breaking Stealth With Skill 1',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب المهارة 2 ثم Ult واكسر الاختفاء بالمهارة 1 على الهدف؛ الشفرات كلها بتتجمع عليه والضربة بتفتح النزيف.',
        'من قريب المهارة 1 كريتيكال 150% وبتصفّر الضربة، وقتلها بيقلل انتظارها 65% فتقدر تنط على هدف تاني.',
        'اختار حيطة خروج مختلفة قبل الدخول؛ الحيطة اللي نطيتها بالمهارة 3 بتقفل عليك مدة طويلة.'
      ],
      tipsEn: [
        'Cast Skill 2 then Ult and break stealth with Skill 1 on the target; every blade converges on them and the attack triggers the bleed.',
        'Up close Skill 1 crits for 150% and resets the attack, and a kill cuts its cooldown by 65% so you can leap to a second target.',
        'Pick a different exit wall before going in; the wall you vaulted with Skill 3 locks for a long time.'
      ],
      summaryAr: 'توقيت Ult مع المهارة 2 وإدارة الحيطان هو قلب تالون في Wild Rift.',
      summaryEn: 'Timing Ult with Skill 2 and managing walls are the heart of Wild Rift Talon.'
    }
  },
  Taric: {
    lol: {
      titleAr: 'صعق E من الحليف وR بدري ومتضيعش Q بشحنة',
      titleEn: 'E Stun Through Your Ally, Early R, No One-Charge Q',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'حط W على اللي هيدخل وسط الخصوم واضرب E قبل ما يوصل بثانية؛ الصعق 1.5 ثانية هيطلع منه وهو في قلبهم وانت بأمان ورا.',
        'E ثم Flash في آخر لحظة من تأخير الثانية بيغيّر زاوية الشعاع فجأة بعد ما الخصم اختار طريق هروبه.',
        'R بتاخد 2.5 ثانية قبل الحصانة؛ اضغطها أول ما الخناقة تلتزم، وQ متضيعهاش بشحنة واحدة وماناها ثابتة 60.'
      ],
      tipsEn: [
        'Put W on the ally diving in and cast E one second before they arrive; the 1.5 second stun fires from them inside the enemy team while you stay safe.',
        'E then Flash at the last moment of the 1 second delay suddenly changes the beam angle after the enemy picked an escape path.',
        'R takes 2.5 seconds before invulnerability; press it as the fight commits, and never waste Q at one charge for the same flat 60 mana.'
      ],
      summaryAr: 'صعق من جسم الحليف وR بدري وإيقاع Bravado هو قلب تاريك.',
      summaryEn: 'Stunning through your ally, early R and the Bravado rhythm are the heart of Taric.'
    }
  },
  Trundle: {
    lol: {
      titleAr: 'سرقة الدروع بـ R بعد تفعيل تانك الخصم وقطع الداش بـ E',
      titleEn: 'Trundle Post-Buff R Tank Shred & E Pillar Interrupt',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ما تضغطش R (Subjugate) على تانك زي Rammus أو Leona أو Sejuani إلا **بعد** ما يشغلوا مهارة الدروع بتاعتهم عشان تسرق أقصى Armor/MR!',
        'اضغط AA → Q كـ Auto-Reset لتسريع هدم الأبراج وسرقة AD الخصم.',
        'حط عمود E (Pillar of Ice) مباشرةً ورا الخصم للهروب أو لقطع القفزات والـ Channels.'
      ],
      tipsEn: [
        'Hold R until enemy tanks pop their armor buffs (Rammus W, Sejuani Passive) to steal maximum stats.',
        'Weave AA → Q auto-resets to melt turrets and duels.',
        'Use E Pillar directly under enemies to interrupt dashes and channels.'
      ],
      summaryAr: 'توقيت سرقة دروع التانك بـ R وإسقاط عمود E تحت الخصم يحسمان القتال.',
      summaryEn: 'Stealing peak tank stats with R and clutch E pillars dominate skirmishes.'
    }
  },
  Twitch: {
    lol: {
      titleAr: 'الدخول من الاختفاء Q بـ R-Spray و E عند 6 ستاكات',
      titleEn: 'Twitch Q Stealth Ambush Angles & R Spacing',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ادخل بالاختفاء (Q)، افتح من زاوية جانبية بعيد عن قتلة الخصم، واضغط R (Spray and Pray) لما تضمن إنهم متجمعين في خط واحد.',
        'تقدر تضرب W (السم) وأنت بتضغط Q، وتفجر E (Contaminate) فقط عند 6 ستاكات لأقصى ضرر.',
        'استفد من الـ Q Reset بعد كل قتل لإعادة الاختفاء أو الهروب.'
      ],
      tipsEn: [
        'Use Q stealth to find safe flank angles once enemy CC is spent, then open with R.',
        'Detonate E at full 6 Venom stacks for maximum execute damage.',
        'Abuse Q stealth resets after takedowns to reposition immediately.'
      ],
      summaryAr: 'انتظار صرف الـ CC ثم فتح R من زاوية القتل بـ Q يحذف الفريق كله.',
      summaryEn: 'Patient Q flank ambushes and piercing R lines wipe grouped teams.'
    }
  },
  Udyr: {
    lol: {
      titleAr: 'إدارة Awaken Passive (Awakened Q للـ 1v1 / Awakened R للـ Teamfight)',
      titleEn: 'Udyr Awakened Stance Choice & E Stun Cycling',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'في القتال الفردي استخدم Awakened Q على هدف معزول عشان البرق يرجعله بدل ما يتوزع، وفي التيم فايت Awakened R بعد ما تضرب الهدف اللي عايز العاصفة تطارده.',
        'اضرب E على كل بطل مرة واحدة بالترتيب لتثبيت الكل 0.75 ثانية، ومتضيعش ضربة على هدف لسه محصن من تثبيتك.',
        'العب ضربتين بعد كل موقف قبل التبديل، واستعمل Awakened W ودمك نازل عشان الدرع يتكدس فوق اللي فاضل من الدرع الأول.'
      ],
      tipsEn: [
        'Use Awakened Q on an isolated target so the lightning returns to them instead of spreading, and Awakened R in teamfights after hitting the target you want the storm to chase.',
        'Tag each champion once with E in sequence to stun everyone for 0.75 seconds instead of wasting attacks on a target still immune to your stun.',
        'Play two attacks after every stance before switching, and use Awakened W while your health is dropping so its shield stacks on the first shield.'
      ],
      summaryAr: 'اختيار الموقف الصح للإيقاظ وتوقيته هو اللي بيخلي Udyr يقدر يعمل كل حاجة.',
      summaryEn: 'Choosing the right stance to awaken, and when, is what lets Udyr do everything.'
    }
  },
  Urgot: {
    lol: {
      titleAr: 'تريكة Toggle W وقلبة E-Flash وخوف إعدام R',
      titleEn: 'Urgot W-Toggle DPS Trick & E-Flash Flip',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'بعد ما W تتمكس وتبقى Toggle: تلات ضربات W وبعدين طفيها واضرب AA عادية كاملة الضرر وافتحها تاني، وكررها على الأبراج والأهداف الثابتة.',
        'اضغط E (Disdain) لحظة ما يوصلك الصعق أو الهوك عشان تكمل الاندفاعة وتقلب الخصم، وتقدر تعمل E وبعدها Flash فورًا لمفاجأة اللي بره المدى.',
        'اعمل Flash وسط فريق العدو أثناء قناة سحب R عشان خوف الإعدام يمسك اللي حواليك كلهم، وامشِ حوالين الخصم أثناء W لتشغيل رجول المدافع الستة بالترتيب.'
      ],
      tipsEn: [
        'Once W is maxed and becomes a toggle: three W shots, toggle off for a full-damage normal AA, toggle back on, and repeat it on turrets and stationary targets.',
        'Buffer E as a stun or hook lands to finish the dash and flip the enemy, or E then Flash instantly to surprise targets out of range.',
        'Flash into the enemy team during the R reel channel so the execute fear catches everyone around you, and circle the enemy during W to fire all six shotgun legs in sequence.'
      ],
      summaryAr: 'Toggle W بعد ما تتمكس وقلبة E-Flash وخوف إعدام R في النص هي لحظات أورغوت الحقيقية.',
      summaryEn: 'Maxed W toggling, E-Flash flips and an R execute fear in the middle are Urgot’s real moments.'
    }
  },
  Varus: {
    lol: {
      titleAr: 'تفجير 3 ستاكات Blight بـ W وQ وسلسلة R المزدوجة',
      titleEn: 'Varus 3-Stack Blight Pop, W-Q Execute & Double R Detonation',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضرب 3 ضربات عادية على الهدف نفسه الأول، وبعدين فعّل W واشحن Q لتفجير 3 ستاكات Blight مع ضرر الصحة الناقصة.',
        'لو الهدف عليه 3 ستاكات قبل R، السلسلة هتفجرهم وبعدين هتحط 3 جداد على مدار التثبيت، فاستنى تكمل وفجر تاني.',
        'E هي التفجير السريع لما مفيش وقت تشحن: بطء وتقليل علاج وتفجير ستاكات في ضغطة واحدة على طريق الهروب.'
      ],
      tipsEn: [
        'Land 3 basic attacks on the same target first, then activate W and charge Q to pop 3 Blight stacks with missing-health damage.',
        'If the target already has 3 stacks before R, the chain pops them then builds 3 fresh ones over the root, so wait and pop again.',
        'E is the fast pop when there is no time to charge: slow, anti-heal and stack detonation in one press on the escape path.'
      ],
      summaryAr: 'تفجير 3 ستاكات Blight بـ W وQ وسلسلة R اللي بتفجر مرتين هي لحظات فاروس الحقيقية.',
      summaryEn: '3-stack Blight pops with W-Q and the double-detonation R chain are Varus real moments.'
    }
  },
  Vayne: {
    lol: {
      titleAr: 'تلات ضربات على هدف واحد وE في الحائط واختفاء R مع Q',
      titleEn: 'Vayne 3-Hit Silver Bolts, Wall Condemn & Final Hour Invisible Tumbles',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ثبت على هدف واحد لحد ما تالتة W تنفجر بالضرر الحقيقي، وAA ثم Q ثم AA أسرع طريق لستاكين لأن Q بتعيد ضبط ضربتك.',
        'ضربتان ثم E ناحية حائط بتفجر W وتصعق الهدف في نفس الضغطة، وE وبعدها Flash فورًا بتغير زاوية الزقة لصعقة مفاجئة.',
        'أثناء R اتدحرج بالعرض أو لورا وانت مختفي مش دايمًا لقدام، كده بتضيع تصويبهم وبتغير زاويتك قبل الضربة الجاية.'
      ],
      tipsEn: [
        'Stick to one target until the third W hit pops its true damage, and AA then Q then AA is the fastest way to two stacks because Q resets your attack.',
        'Two attacks then E toward a wall pops W and stuns in the same press, and E then Flash at once changes the knockback angle for a surprise pin.',
        'During R tumble sideways or backward while invisible instead of always forward, breaking their aim and changing your angle before the next shot.'
      ],
      summaryAr: 'تفجير تالتة W على هدف واحد وصعقة E في الحائط واختفاء R مع Q بالعرض هي لحظات فاين الحقيقية.',
      summaryEn: 'Third-hit Silver Bolts pops on one target, wall Condemn stuns and sideways invisible Final Hour tumbles are Vayne real moments.'
    }
  },
  Velkoz: {
    lol: {
      titleAr: 'زوايا انقسام Q وتفجير الباسيف قبل R',
      titleEn: "Vel'Koz Geometry Q Splits & Researched True Damage R",
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ارمِ Q بزاوية جنب الموجة وفجرها في الهوا عشان فرع يلف ورا المينيونز ويصيب الخصم المستخبي ويبطئه 70%.',
        'Q وبعدها W على طول بيكملوا 3 ستاكات وتفجير الباسيف، وبعدها R على هدف Researched بضرر حقيقي صافي.',
        'E القريبة بتزق اللي داخل عليك بعيد، فاحفظها دفاعيًا قدام القتلة ومتحرقهاش على بوك وانت مكشوف.'
      ],
      tipsEn: [
        'Angle Q beside the wave and split it mid-flight so one branch curves behind the minions onto the hiding champion with a 70% slow.',
        'Q into W completes 3 stacks and the passive burst, then R on the Researched target deals pure true damage.',
        'Close-range E pushes divers away, so hold it defensively against assassins instead of burning it on poke while exposed.'
      ],
      summaryAr: 'انقسام Q بزاوية وتفعيل البحث قبل R يذيب حتى التانكات بالضرر الحقيقي.',
      summaryEn: 'Angled Q splits and Researched true damage R casts shred even tanks.'
    },
    wr: {
      titleAr: 'زوايا انقسام المهارة 1 وتفجير الباسيف قبل Ult',
      titleEn: "Vel'Koz Geometry Skill 1 Splits & Researched True Damage Ult",
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ارمِ المهارة 1 بزاوية جنب الموجة وفجرها في الهوا عشان فرع يلف ورا المينيونز ويصيب الخصم المستخبي ويبطئه 70%.',
        'المهارة 1 وبعدها المهارة 2 على طول بيكملوا 3 ستاكات وتفجير الباسيف، وبعدها Ult على هدف Researched بضرر حقيقي صافي.',
        'المهارة 3 القريبة بتزق اللي داخل عليك بعيد، فاحفظها دفاعيًا قدام القتلة ومتحرقهاش على بوك وانت مكشوف.'
      ],
      tipsEn: [
        'Angle Skill 1 beside the wave and split it mid-flight so one branch curves behind the minions onto the hiding champion with a 70% slow.',
        'Skill 1 into Skill 2 completes 3 stacks and the passive burst, then Ult on the Researched target deals pure true damage.',
        'Close-range Skill 3 pushes divers away, so hold it defensively against assassins instead of burning it on poke while exposed.'
      ],
      summaryAr: 'انقسام المهارة 1 بزاوية وتفعيل البحث قبل Ult يذيب حتى التانكات بالضرر الحقيقي.',
      summaryEn: 'Angled Skill 1 splits and Researched true damage Ult casts shred even tanks.'
    }
  },
  Vex: {
    lol: {
      titleAr: 'خوف Doom يقطع الداشات ودخول R2-W الجماعي',
      titleEn: 'Vex Doom Fear Anti-Dash & R2-W Area Fear',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'احتفظ بـ Doom الجاهز ضد أصحاب الداش ومتضيعوش على الموجة، وحط مركز E ورا العدو فيخاف ناحيتك مش بعيد عنك.',
        'أي داش أو بلينك قريب بيحط Gloom على صاحبه، فجره فورًا بضربة عادية أو Q أو W عشان الضرر و25% رجوع من انتظار Doom.',
        'ادخل بـ R بس وDoom جاهز وبعد الوصول W فورًا للخوف الجماعي والدرع، وقتلة الموسوم خلال 8 ثواني بتفتح R تانية.'
      ],
      tipsEn: [
        'Hold ready Doom against dash champions instead of wasting it on the wave, and center E behind the enemy so they fear toward you.',
        'Any nearby dash or blink marks its owner with Gloom; detonate it instantly with a basic attack, Q or W for the damage and 25% Doom refund.',
        'Take R in only with Doom ready and press W instantly on arrival for the area fear and shield; killing the marked target within 8 seconds opens another R.'
      ],
      summaryAr: 'خوف جاهز يقطع الداش ودخول R2-W يحسم القتال الجماعي ويجدد R بالقتلة.',
      summaryEn: 'Ready Doom fear stops dashes and R2-W engages win teamfights and reset R on kills.'
    },
    wr: {
      titleAr: 'خوف الشحنة يقطع الداشات ودخول Ult والمهارة 2',
      titleEn: 'Vex Charge Fear Anti-Dash & Ult Skill 2 Engage',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'احفظ شحنة الخوف ضد أصحاب الداش ومتضيعهاش على الموجة، وحط مركز المهارة 3 ورا العدو فيخاف ناحيتك مش بعيد عنك.',
        'أي داش أو بلينك قريب بيحط Gloom على صاحبه، فجره فورًا بضربة عادية أو المهارة 1 أو 2 عشان الضرر و25% رجوع من انتظار الشحنة.',
        'ادخل بـ Ult بس والشحنة جاهزة وبعد الوصول المهارة 2 فورًا للخوف والدرع، وموت الموسوم خلال 6 ثواني بيصفر Ult.'
      ],
      tipsEn: [
        'Hold the fear charge against dash champions instead of wasting it on the wave, and center Skill 3 behind the enemy so they fear toward you.',
        'Any nearby dash or blink marks its owner with Gloom; detonate it instantly with a basic attack, Skill 1 or Skill 2 for the damage and 25% charge refund.',
        'Take Ult in only with the charge ready and press Skill 2 instantly on arrival for fear and shield; the marked target dying within 6 seconds resets Ult.'
      ],
      summaryAr: 'شحنة جاهزة تقطع الداش ودخول Ult والمهارة 2 يحسم القتال ويصفر Ult بالقتلة.',
      summaryEn: 'Ready charge fear stops dashes and Ult into Skill 2 wins fights and resets Ult on kills.'
    }
  },
  Vi: {
    lol: {
      titleAr: 'Q-Flash أثناء الداش وتفجير W بإعادة ضبط E',
      titleEn: 'Q-Flash Mid-Dash & E Reset W Proc',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اشحن Q من بره الرؤية ويا Flash وانت بتشحن وبعدها اطلق، يا اطلق Q وFlash أثناء الداش عشان تنزل على هدف ورا حد.',
        'Q ثم AA ثم E إعادة ضبط بيفجروا W في أول ثانية بكسر دروع 20% وسرعة هجوم، ودرع Passive بيطلع مع إصابة Q أو E ومش مع R.',
        'قبل R بص على مكان الهبوط، الهدف ممكن يسحبك بـ Flash تحت برج، وخلي Q جاهزة بعد القفل للإطاحة أو الخروج.'
      ],
      tipsEn: [
        'Charge Q out of vision: either Flash mid-charge then release, or release Q and Flash mid-dash to land on a target behind someone.',
        'Q then AA then E reset procs W in the first second for 20% armor shred and attack speed, and the passive shield triggers on Q or E hits, not R.',
        'Check your landing spot before R; the target can Flash you under a turret, so keep Q ready after the lockdown for the knockback or the exit.'
      ],
      summaryAr: 'Q-Flash بيوصلك للكاري المحمي وتفجير W السريع بيكسر دروعه قبل R.',
      summaryEn: 'Q-Flash reaches the protected carry and the fast W proc shreds their armor before R.'
    },
    wr: {
      titleAr: 'Flash أثناء اندفاع المهارة 1 ودرع المهارة 2 الكامل',
      titleEn: 'Skill 1 Mid-Dash Flash & Full-Stack Skill 2 Shield',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'أطلق المهارة 1 وFlash أثناء الاندفاع لتغيير مكان الإطاحة واتجاهها، مش Flash أثناء الشحن.',
        'ضربة ثم المهارة 3 ثم ضربة ثم المهارة 3 أسرع طريق لتفجير الباسيف وكسر دروع 20% على نفس الهدف.',
        'احفظ المهارة 2 لحد ما الضرر يبدأ، وعند 5 ستاكات الدرع أكبر وسرعة حركة 47% بتخليك تلزق أو تخرج.'
      ],
      tipsEn: [
        'Release Skill 1 then Flash mid-dash to change the knockback spot and angle, not Flash while charging.',
        'Auto then Skill 3 then auto then Skill 3 is the fastest route to the passive proc and 20% armor shred on one target.',
        'Hold Skill 2 until damage starts; at 5 stacks the shield is largest and 47% movement speed lets you stick or walk out.'
      ],
      summaryAr: 'Flash أثناء الاندفاع بيوصلك للكاري ودرع الستاكات الكاملة بيحميك بعد القفل.',
      summaryEn: 'Mid-dash Flash reaches the carry and the full-stack shield protects you after the lockdown.'
    }
  },
  Viego: {
    lol: {
      titleAr: 'علامة Q بين كل قدرة وسلسلة الاستحواذ بـ R المجانية',
      titleEn: 'Q Mark Between Abilities & Possession Chain Free R',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'بين كل قدرة وضربة عادية استهلك علامة Q، الضربة المزدوجة هي ضررك وعلاجك وضغط القدرات ورا بعض بيضيعها.',
        'اشحن W جوه ضباب E أو بره الرؤية، وFlash وانت بتشحن وبعدها اطلق على الوصول لصعق مفاجئ.',
        'متستحوذش فورًا دايمًا، توقيت مهاجمة الشبح ممكن يفادي مهارة قاتلة، وR المجانية بتنهي الجسم فمتضغطهاش إلا لقتلة أو خروج.'
      ],
      tipsEn: [
        'Between every ability and basic attack consume the Q mark; the double strike is your damage and healing and pressing abilities back to back wastes it.',
        'Charge W inside E mist or out of vision, and Flash mid-charge then release on arrival for a surprise stun.',
        'Do not possess instantly every time; timing the wraith attack can dodge a lethal ability, and the free R ends the body so only press it for a kill or an exit.'
      ],
      summaryAr: 'علامة بين كل قدرة وضربة، واستحواذ في توقيته، وR مجانية للهدف اللي بعده.',
      summaryEn: 'A mark between every ability and attack, a timed possession, and a free R onto the next target.'
    },
    wr: {
      titleAr: 'الضربة المزدوجة بين المهارات وسلسلة الاستحواذ بـ Ult المجانية',
      titleEn: 'Double Strike Between Skills & Possession Chain Free Ult',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'بين كل مهارة وضربة عادية استهلك الضربة المزدوجة بتاعة المهارة 1، هي ضررك وعلاجك وضغط المهارات ورا بعض بيضيعها.',
        'اشحن المهارة 2 جوه ضباب المهارة 3 أو من زاوية جانبية، الشحن المكشوف بيبطئك 10% وبيتكشف.',
        'متستحوذش فورًا دايمًا، توقيت مهاجمة الشبح ممكن يفادي مهارة قاتلة، وUlt المجانية بتنهي الجسم فمتضغطهاش إلا لقتلة أو خروج.'
      ],
      tipsEn: [
        'Between every ability and basic attack consume the Skill 1 double strike; it is your damage and healing and pressing abilities back to back wastes it.',
        'Charge Skill 2 inside Skill 3 mist or from a side angle; charging in the open slows you by 10% and telegraphs it.',
        'Do not possess instantly every time; timing the wraith attack can dodge a lethal ability, and the free Ult ends the body so only press it for a kill or an exit.'
      ],
      summaryAr: 'ضربة مزدوجة بين كل مهارة وضربة، واستحواذ في توقيته، وUlt مجانية للهدف اللي بعده.',
      summaryEn: 'A double strike between every ability and attack, a timed possession, and a free Ult onto the next target.'
    }
  },
  Viktor: {
    lol: {
      titleAr: 'ترقية E والكانون وحقل W تحت رجليك',
      titleEn: 'E Augment, Cannon Fragments & W Under Your Feet',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'رقِّ E أول حاجة وخد الكانون دايمًا، 10 شظايا وترقية الشعاع هي أولوية الخط وتنظيف الموجة.',
        'حط W تحت رجليك أو في ممر ضيق ضد الدايفر، الصعق محتاج الستاك الخامس فمتحطهاش فوق داش جاهز.',
        'قطع قناة R بيحصل عند الإلقاء الأول بس، احتفظ بيها لقناة خطيرة ووجّه العاصفة فوق الكاري بعدها.'
      ],
      tipsEn: [
        'Augment E first and always take the cannon, 10 fragments and the augmented ray secure waveclear and lane priority.',
        'Place W under yourself or in a choke against divers, the stun needs the fifth stack so never drop it on a ready dash.',
        'The R channel interrupt only happens on the initial cast, hold it for a key channel and steer the storm onto the carry after.'
      ],
      summaryAr: 'شظايا الكانون وترقية E وحقل في مكانه الصح وعاصفة موجهة طول القتال.',
      summaryEn: 'Cannon fragments, the E augment, a well-placed field and a steered storm.'
    },
    wr: {
      titleAr: 'تطوير المهارة 3 وحقل المهارة 2 تحتك',
      titleEn: 'Skill 3 Evolution & Skill 2 Field Under You',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'طوّر المهارة 3 أول حاجة وبعدها 1 وبعدها 2، وUlt بتتطور تلقائيًا بعد الثلاثة من غير شظايا زيادة.',
        'حط المهارة 2 تحتك أو على طريق الهروب، الصعق محتاج 3 علامات فمتحطهاش فوق داش جاهز.',
        'اسحب Ult باستمرار فوق التجمع أو الكاري، تركها ثابتة بيضيع ضرباتها الدورية.'
      ],
      tipsEn: [
        'Evolve Skill 3 first, then Skill 1, then Skill 2, with Ult evolving automatically after all three at no extra fragments.',
        'Place Skill 2 under yourself or on an escape path, the stun needs 3 marks so never drop it on a ready dash.',
        'Drag Ult continuously onto the clump or carry, leaving it idle wastes its periodic ticks.'
      ],
      summaryAr: 'تطوير الشعاع أولًا وحقل في مكانه الصح وعاصفة بتتسحب ورا الهدف.',
      summaryEn: 'Evolve the beam first, place the field well, and drag the storm after the target.'
    }
  },
  Xayah: {
    "lol": {
      "titleAr": "روت Q-AA-E السريع وتغيير زاوية الريش بـ E-Flash",
      "titleEn": "Xayah Q-AA-E Fast Root & E-Flash Redirect",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "للروت السريع: Q بتسيب ريشتين، AA بعدها بتسيب التالتة، وبعدها E فورًا لو خط الريش عبر الهدف.",
        "اضغط E وبعدها Flash فورًا لتغيير زاوية رجوع الريش وإصابة اللي تفادى الخط الأصلي.",
        "احفظ R لأخطر مهارة أو دايف، ووجّه ريشها ورا المطاردين وبعدها اسحبها بـ E بعد الهبوط."
      ],
      "tipsEn": [
        "Fast root: Q leaves two Feathers, the next AA leaves the third, then E at once if the Feather line crosses the target.",
        "Press E then Flash instantly to change the Feather return angle onto someone who dodged the first line.",
        "Save R for the deadliest spell or dive, aim its Feathers behind chasers, then pull them with E after landing."
      ],
      "summaryAr": "روت ثلاث ريش سريع وتغيير زاوية الرجوع بالـ Flash وحفظ R للدايف أساس الخبرة بـ Xayah.",
      "summaryEn": "Fast three-Feather roots, Flash return redirects and a saved R for dive win fights."
    },
    "wr": {
      "titleAr": "روت المهارة 1 وAA و3 وتفادي Ult",
      "titleEn": "Xayah Skill 1-AA-3 Root & Ult Dodge",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "للروت السريع: المهارة 1 بتسيب ريشتين، AA بعدها بتسيب التالتة، وبعدها المهارة 3 فورًا لو خط الريش عبر الهدف.",
        "حرّك مكانك قبل المهارة 3، الريش بترجع ليك انت فزاويتك هي اللي بتصنع الروت.",
        "احفظ Ult لأخطر مهارة أو دايف، ووجّه ريشها ورا المطاردين وبعدها اسحبها بالمهارة 3 بعد الهبوط."
      ],
      "tipsEn": [
        "Fast root: Skill 1 leaves two Feathers, the next AA leaves the third, then Skill 3 at once if the Feather line crosses the target.",
        "Move before Skill 3: Feathers return to you, so your angle makes the root.",
        "Save Ult for the deadliest spell or dive, aim its Feathers behind chasers, then pull them with Skill 3 after landing."
      ],
      "summaryAr": "روت ثلاث ريش سريع وزاوية رجوع صح وحفظ Ult للدايف أساس الخبرة بـ Xayah في وايلد ريفت.",
      "summaryEn": "Fast three-Feather roots, true return angles and a saved Ult for dive win Wild Rift fights."
    }
  },
  Xerath: {
    lol: {
      titleAr: 'تجديد المانا بالـ Passive وتوقيت الـ E-W-Q ضد الـ Dive',
      titleEn: 'Xerath Passive Mana Sustain & E-W-Q Anti-Dive',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'استعمل ضربة الـ Passive على بطل كل ما تكون جاهزة (ضعف المانا مقارنة بالمينيونز) عشان ما تخلصش مانا أبداً.',
        'ابدأ الكومبو بـ W (بطء المركز) الأول عشان تسهل إصابة E (Stun) وQ.',
        'عند R (Rite of the Arcane)، غير إيقاع ضرباتك (ما تضربش كل الطلقات بنفس السرعة) عشان الخصم ما يتوقعش التوقيت.'
      ],
      tipsEn: [
        'Proc Passive mana autos on champions whenever safe for double mana restore.',
        'Slow targets with W center first to guarantee E stun and Q.',
        'Vary the cadence of your R shots so enemies cannot rhythm-dodge them.'
      ],
      summaryAr: 'تبديل إيقاع طلقات الـ R وتبطيء W قبل E يزيدان دقة الإصابة.',
      summaryEn: 'Center W slows and varied R shot timings maximize long-range picks.'
    }
  },
  XinZhao: {
    lol: {
      titleAr: 'دخول E-AA-Q ثم عزل الفريق بـ R',
      titleEn: 'Xin Zhao W-Extended E Engage & R Zone Immunity',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'لو صبت الخصم بـ W من مسافة بعيدة، مدى القفز بـ E بيتضاعف — ادخل عليه من نص الشاشة!',
        'اضرب AA → Q فوراً كـ Auto-Reset لتسريع الـ Knock-up في الضربة التالتة.',
        'استعمل R (Crescent Guard) وسط الفايت عشان تبقى منيع من ضربات الأعداء اللي بره الدايرة.'
      ],
      tipsEn: [
        'Landing W from afar doubles your E Audacious Charge range onto that target.',
        'Use AA → Q as an instant reset to land the 3rd-hit knock-up fast.',
        'Position R carefully so enemy ranged carries stay outside the immunity circle.'
      ],
      summaryAr: 'تمديد مدى E بضربة W والحصانة من المدى البعيد بـ R تسيطر على الجينكات.',
      summaryEn: 'W-extended E dashes and R ranged immunity dominate early skirmishes.'
    }
  },
  Yorick: {
    lol: {
      titleAr: 'تجهيز 4 قبور ثم E + Maiden للدفع المزدوج في السايد لين',
      titleEn: 'Yorick 4-Grave E Burst & Maiden Split-Push',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اجمع 4 قبور (Graves) بالـ Q، وارمِ E على خصمك — القبور هتتحول وتنط عليه كلها مرة واحدة ثم احبسه بـ W!',
        'تقدر تطلق Maiden (R) في سايد لين فاضي (Recast R) وتروح تساعد فريقك في التنين عشان تضغط خطين في نفس الوقت!',
        'استعمل AA → Q لهدم الأبراج بسرعة خرافية.'
      ],
      tipsEn: [
        'Stack 4 graves with Q before landing E so all Mist Walkers leap onto the target.',
        'Release Maiden down an empty side lane to split-push while you group for objectives.',
        'Weave AA → Q auto-resets onto turrets to melt plates.'
      ],
      summaryAr: 'حبس الخصم بالـ W وسط 4 غيلان وإطلاق الـ Maiden يحطمان الأبراج.',
      summaryEn: '4-grave E-W traps and split-pushing Maidens tear down bases.'
    }
  },
  Yunara: {
    lol: {
      titleAr: 'إدارة المسافة واستغلال أوقات الذروة في الاشتباك',
      titleEn: 'Yunara Spacing, Combo Tempo & Objective Priority',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'استغل أفضليتك الحركية وتابع ضرباتك الأساسية بين المهارات للحفاظ على أعلى DPS متواصل.',
        'امسح موجات المينيونز قبل التحرك مع الجنجلر لأي اشتباك حول النهر أو التنين.',
        'احفظ مهارة الأمان الخاصة بك للحظة اندفاع خط المواجهة أو القتلة نحوك.'
      ],
      tipsEn: [
        'Weave auto-attacks cleanly between spell casts to maintain peak DPS.',
        'Push waves first before rotating to river skirmishes and Dragon/Baron.',
        'Hold your defensive cooldown strictly for enemy dive threats.'
      ],
      summaryAr: 'التموضع الآمن وضغط الموجات يضاعفان تأثير Yunara في التيم فايت.',
      summaryEn: 'Clean spacing and wave priority maximize Yunara’s teamfight impact.'
    }
  },
  Yuumi: {
    lol: {
      titleAr: 'حماية الـ Best Friend واستخدام W-AA فقط وقت أمان الـ CC',
      titleEn: 'Yuumi Best-Friend Scaling & Safe E/Q Timing',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ركز على البقاء مع بطلك الـ Best Friend لأن كل مهاراتك (Q، E، R) بتاخد قوة إضافية معاه.',
        'ارمِ Q عبر انحناءة الماوس من ورا المينيونز عشان تصيب الخصم وتجيب هيل الـ Passive بدون ما تنزل.',
        'ما تنزلش من على حليفك أبداً لو خصمك معاه CC جاهز لأن W بتدخل في Cooldown 5 ثوانٍ لو اتثبتت!'
      ],
      tipsEn: [
        'Maximize Best Friend synergy on your hypercarry for bonus healing, shields, and on-hit.',
        'Curve Q around minion waves to proc Passive healing without detaching.',
        'Never detach near hard CC since getting immobilized puts W on a 5-second lockout.'
      ],
      summaryAr: 'توجيه Q من ورا المينيونز والبقاء بأمان على الـ Best Friend يحمل الـ Late Game.',
      summaryEn: 'Curved Q poke and smart R healing keep your Best Friend unstoppable.'
    }
  },
  Zaahen: {
    lol: {
      titleAr: 'تجميع التكدسات وحافة E وعلاج R الجماعي',
      titleEn: 'Stack Determination, E Edge and Multi-Champion R Healing',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'العب على التريدات الطويلة وانت بتضرب أبطال عشان تكدسات Determination تكمل، والتريد القصير والبوك من بعيد بيمنعوك توصل للإحياء.',
        'ادخل بـ E بحيث الخصم على الحافة الخارجية لضرر أكبر ونسبة من صحته القصوى، واحتفظ بإعادة Q للتطيير لحظة هروبه.',
        'اجمع الأعداء بسحب W وافتح R وصحتك ناقصة وسط أكتر من بطل، العلاج بيتحسب عن كل بطل تصيبه.'
      ],
      tipsEn: [
        'Play extended trades while hitting champions so Determination completes; short trades and ranged poke deny your revive.',
        'Dash with E so the enemy is on the outer edge for higher percent-health damage, and hold the Q recast knock-up for their escape.',
        'Group enemies with the W pull and open R at missing health among several champions; healing is per champion hit.'
      ],
      summaryAr: 'التكدسات الكاملة وحافة E وR وسط الفريق بيخلوا Zaahen يعيش ويكسب الخناقة الطويلة.',
      summaryEn: 'Full stacks, the E edge and R inside the team keep Zaahen alive through long fights.'
    }
  },
  Zeri: {
    lol: {
      titleAr: 'القفز فوق الجدران السميكة بـ E وشحن سرعة R',
      titleEn: 'Zeri Long-Wall E Escapes & R Overcharge Kiting',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضغط E بزاوية على جدار سميك (زي جدار البوت أو الجنجل) عشان تتزحلق طول الجدار كله وتهرب أو تهاجم من بعيد!',
        'اضرب R وسط الأعداء لتفعيل Overcharge وخلي ضربات Q سريعة متواصلة مع حركة عرضية للـ Kite.',
        'اضرب W عبر الجدار عشان يتحول لشعاع ليزر عريض بيعمل Crit مضمون!'
      ],
      tipsEn: [
        'Angle E into thick walls to grind across huge terrain distances for flanks or escapes.',
        'Fire W through terrain to turn it into a high-damage laser that always Crits.',
        'Keep hitting Q during R Overcharge to stack endless Move Speed.'
      ],
      summaryAr: 'التزحلق على الجدران الطويلة بـ E وتفجير ليزر W-Wall يصنعان الفارق.',
      summaryEn: 'Wall-grinding E mobility and terrain W lasers define high-elo Zeri.'
    }
  },
  Ziggs: {
    lol: {
      titleAr: 'تدمير الأبراج تحت 25-35% بـ W ورمي Q للـ Bounce',
      titleEn: 'Ziggs W Turret Execute & W Self-Peel',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'أول ما البرج يوصل تحت العلامة الحمراء (25-35% HP)، ارمِ W (Satchel Charge) عليه لتفجيره فوراً!',
        'احتفظ بـ W في اللين للدفاع عن نفسك — لو قاتل نط عليك، حط W بينك وبينه وفجرها لإبعاده وهروبك.',
        'ارمِ R (Mega Inferno Bomb) على موجات السايد لين البعيدة أو جوه أي تيم فايت.'
      ],
      tipsEn: [
        'Execute any turret below the threshold marker immediately with W Satchel Charge.',
        'Hold W defensively in lane to blast diving assassins away from you.',
        'Drop R onto clustered teamfights or cross-map waves.'
      ],
      summaryAr: 'إعدام الأبراج بالـ W وحفظها للدفاع يحول Ziggs لآلة هدم حصون.',
      summaryEn: 'W turret executes and self-peel satchels take towers faster than anyone.'
    }
  },
  Zilean: {
    lol: {
      titleAr: 'تريكة Q-W-Q السريعة للـ Stun وتبطيء E بنسبة 99%',
      titleEn: 'Zilean E-Slow into Guaranteed Q-W-Q Stun & R Timing',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'بطّئ الخصم بـ E (99% Slow!) الأول، وبعدين ارمِ Q → W → Q على الهدف البطيء — الـ Stun مضمون 100%!',
        'اضغط R (Chronoshift) على الـ Carry في آخر جزء من الثانية قبل الموت عشان الخصم يكون صرف مهاراته عليه.',
        'تقدر تحط قنبلتين Q-W-Q على حليف بيدخل وسط الأعداء عشان ينفجروا مع دخوله.'
      ],
      tipsEn: [
        'Slow targets with E first (up to 99%) so landing Q-W-Q double-bomb stuns is effortless.',
        'Time R right before lethal damage hits so enemies waste burst.',
        'Attach double bombs onto an engaging melee ally for delivery.'
      ],
      summaryAr: 'تبطيء E بنسبة 99% قبل القنبلتين يجعل الـ Stun مستحيل التفادي.',
      summaryEn: 'E-slow setups into Q-W-Q stuns and clutch R revives carry teamfights.'
    }
  },
  Zoe: {
    lol: {
      titleAr: 'زيادة مدى Q بـ Q1 للخلف → R للأمام → Q2',
      titleEn: 'Zoe Q1-Backwards → R → Q2 Max-Range Nuke & Wall E',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'ارمِ Q1 للخلف، امشِ للأمام واضغط R (Portal Jump)، ثم وجّه Q2 على الهدف — كده بتاخد أقصى مدى وأعلى ضرر في الجيم!',
        'ارمِ E (Sleepy Trouble Bubble) عبر الجدران السميكة لأن مداها بيكمل طول الجدار كله!',
        'اجمع الـ Summoner Spells اللي بتقع في اللين بالـ W لقلب التبادلات.'
      ],
      tipsEn: [
        'Cast Q1 behind you, walk forward + R forward, then fire Q2 for maximum Paddle Star damage.',
        'Fire E Bubbles through thick walls — terrain extends Bubble travel distance.',
        'Wait out enemy sleep with a max-range Q instead of waking them early with a weak auto.'
      ],
      summaryAr: 'رمي E من ورا الجدران وقذيفة Q1-R-Q2 الطويلة تحذف الخصم من الشاشة.',
      summaryEn: 'Wall-extended E Bubbles into max-range Q-R-Q nukes delete carries.'
    }
  },
  Zyra: {
    lol: {
      titleAr: 'ازرع أثناء الإلقاء وألق الأجمة مبكرا',
      titleEn: 'Plant During the Cast, Thicket Early',
      level: 'متوسط', levelEn: 'Intermediate',
      tipsAr: ['ازرع البذرة أثناء إلقاء الأشواك أو الجذور لا قبلها، حتى لا ينتبه الخصم ويدوس البذرة أو يبتعد عنها.', 'ألق أشواك الخنق مبكرا فوق المثبتين ونباتاتك، فالرفع يأتي بعد ثانيتين والنباتات التي تنمو أثناء التوسع تتهيج وتضرب وابلًا بمجموع 150% من الضرر.', 'اضرب الهدف الأهم ضربة عادية واحدة حين تكون آمنا، فعلامة الأولوية تجعل نباتاتك تضربه هو لا التوابع.'],
      tipsEn: ['Plant the seed during Deadly Spines or Grasping Roots, not before, so the enemy cannot step on it or walk away early.', 'Cast Stranglethorns early over rooted enemies and your plants; the knockup comes after 2 seconds and plants growing during expansion enrage and fire a volley worth 150% damage in total.', 'Basic-attack the key target once when safe; the priority mark makes your plants hit them instead of minions.'],
      summaryAr: 'زرع خفي أثناء الإلقاء، وأجمة مبكرة فوق المثبتين، وضربة عادية توجه النباتات.',
      summaryEn: 'Hidden planting during the cast, an early thicket over rooted enemies, and one basic attack to aim the plants.'
    },
    wr: {
      titleAr: 'نم النباتات أولا ثم هيجها قريبا منها',
      titleEn: 'Grow Plants First, Then Enrage Up Close',
      level: 'متوسط', levelEn: 'Intermediate',
      tipsAr: ['نم النباتات بالمهارتين الثالثة والأولى أو بالمهارة الخارقة أولا، ثم هيجها بالمهارة الثانية وأنت قريب منها، ولا تهيج أرضا فارغة.', 'المهارة الخارقة لا تهيج النباتات الموجودة هنا، فالتهييج وظيفة المهارة الثانية بعد نمو نباتات الخارقة.', 'تثبيت المهارة الثالثة أقصر من ثانيتي رفع الخارقة، فاطلب متابعة أو إبطاء أو مكانا ضيقا قبل إلقائها.'],
      tipsEn: ['Grow plants with Skills 3 and 1 or the ultimate first, then enrage with Skill 2 while near them; never enrage empty ground.', 'The ultimate does not enrage existing plants here; enraging is Skill 2 after ultimate plants grow.', 'The Skill 3 root is shorter than the 2 second ultimate delay, so ask for follow-up, a slow or a choke before casting it.'],
      summaryAr: 'نباتات كثيرة أولا، وتهييج قريب، ورفع يحتاج متابعة.',
      summaryEn: 'Many plants first, enrage up close, and a knockup that needs follow-up.'
    }
  },
  Camille: {
    "lol": {
      "titleAr": "ضربة مشحونة على تابع وخطاف من جدار جانبي",
      "titleEn": "Primed Strike and Side-Wall Hookshot",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "اضرب الضربة الأولى من بروتوكول الدقة (Precision Protocol) على تابع قريب ثم ادخل بالخطاف (Hookshot) واضرب البطل بالثانية المشحونة، فيصله الضرر الحقيقي فور وصولك بدل انتظار الشحن أمامه.",
        "حين يجهز درع دفاعات متكيفة (Adaptive Defenses) تقدم لضربة واحدة واخرج، وكرر ذلك مع كل عودة للدرع، فتبادلاتك القصيرة تربح لأن الخصم يضرب الدرع وأنت تضرب صحته.",
        "ألق المسح التكتيكي (Tactical Sweep) أثناء طيرانك بالخطاف (Hookshot) بحيث تقع حافته الخارجية على الهدف لحظة هبوطك، فيجتمع الصعق والإبطاء والعلاج في دخول واحد.",
        "احتفظ بإنذار الهيكستيك الأخير (The Hextech Ultimatum) حتى يصرف الهدف اندفاعه أو وميضه (Flash) في محاولة هروب، ثم احبسه، فلا يبقى له مخرج من المنطقة.",
        "ادخل بالخطاف (Hookshot) من جدار جانبي لا من الجدار المواجه للخصم، فزاوية الانقضاض الجانبية أصعب في التفادي وتضاعف مداك نحو البطل.",
        "في الخط الجانبي اضرب برج العدو بالضربتين المعززتين من بروتوكول الدقة (Precision Protocol) مع انتظار الشحن بينهما، فالضرر الإضافي يأكل صحة البرج بسرعة وسرعة الحركة تخرجك قبل وصول المدافع."
      ],
      "tipsEn": [
        "Prime the first Precision Protocol hit on a nearby minion, then Hookshot in and land the charged second hit on the champion, so the true damage arrives with you instead of charging in front of him.",
        "Step up for one hit whenever Adaptive Defenses is ready and leave before it ends; repeated short trades win because he hits your shield while you hit his health.",
        "Cast Tactical Sweep during Hookshot flight so its outer edge lands the moment you arrive, combining stun, slow and heal in one entry.",
        "Hold The Hextech Ultimatum until the target spends his dash or Flash escaping, then trap him with no way out of the zone.",
        "Hookshot from a side wall rather than the wall facing the enemy; the angled dive is harder to sidestep and doubles in range toward champions.",
        "In a side lane, hit the tower with both empowered Precision Protocol strikes, waiting for the charge between them, and use the movement speed to leave before the defender arrives."
      ],
      "summaryAr": "درع للتبادل القصير، وضربة مشحونة بضرر حقيقي، وحبس لا خروج منه.",
      "summaryEn": "Shield for short trades, charged true damage, and an inescapable trap."
    },
    "wr": {
      "titleAr": "ضربة مشحونة على تابع وخطاف انتظارها طويل",
      "titleEn": "Primed Strike and Long-Cooldown Hookshot",
      "level": "احترافي",
      "levelEn": "Pro",
      "tipsAr": [
        "اضرب الضربة الأولى من المهارة الأولى بروتوكول الدقة (Precision Protocol) على تابع، وانتظر تجهز الثانية، ثم ادخل بالمهارة الثالثة الخطاف (Hookshot) واضرب البطل بها مشحونة فيصله الضرر الحقيقي فور وصولك.",
        "حين يجهز درع دفاعات متكيفة (Adaptive Defenses) تقدم لضربة واحدة واخرج قبل انتهاء الثانيتين، واختر أول بطل تضربه بحسب نوع الضرر الذي تخشاه أكثر.",
        "ألق المهارة الثانية المسح التكتيكي (Tactical Sweep) أثناء طيرانك بالمهارة الثالثة الخطاف (Hookshot) بحيث تقع حافتها الخارجية على الهدف لحظة هبوطك، فيجتمع الصعق والإبطاء والعلاج.",
        "إن أخطأ خطافك التضاريس فانتظاره 3 ثوان فقط، فلا تهرب بعيدا مذعورا، بل أعد التمركز قرب جدار وحاول من زاوية أخرى.",
        "احتفظ بالمهارة الخارقة إنذار الهيكستيك الأخير (The Hextech Ultimatum) حتى يصرف الهدف اندفاعه، ثم احبسه واضرب ضربتك الثانية المشحونة داخل المنطقة قبل انتهائها.",
        "في الخط الجانبي اضرب البرج بالضربتين المعززتين مع انتظار الشحن بينهما، وسرعة الحركة من المهارة الأولى تخرجك قبل وصول المدافع."
      ],
      "tipsEn": [
        "Prime the first Skill 1 Precision Protocol hit on a minion, wait for the second to charge, then enter with Skill 3 Hookshot and land it on the champion so the true damage arrives with you.",
        "Step up for one hit whenever Adaptive Defenses is ready and leave before the 2 seconds end, choosing your first target by the damage type you fear most.",
        "Cast Skill 2 Tactical Sweep during Skill 3 Hookshot flight so its outer edge lands as you arrive, combining stun, slow and heal.",
        "If your grapple misses terrain its cooldown is only 3 seconds, so reposition near a wall and try another angle instead of fleeing in panic.",
        "Hold the ultimate until the target spends his dash, then trap him and land the charged second Skill 1 hit inside the zone before it ends.",
        "In a side lane, hit the tower with both empowered strikes, waiting for the charge between them, and use the movement speed to leave before the defender arrives."
      ],
      "summaryAr": "درع ثابت، وضرر حقيقي يكتمل متأخرا، وحبس قصير ضرره في القفزة.",
      "summaryEn": "Flat shield, late-completing true damage, and a short trap with leap damage."
    }
  },
};
