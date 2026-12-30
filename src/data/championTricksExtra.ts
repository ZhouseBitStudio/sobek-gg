import type { ChampionProTrick } from './championTricksData';

export const EXTRA_CHAMPION_TRICKS: Record<string, { lol: ChampionProTrick; wr?: ChampionProTrick }> = {
  Orianna: {
    lol: {
      titleAr: 'الكرة المتقدمة و R-Flash المفاجئ',
      titleEn: 'Forward Ball & Surprise R-Flash',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'خلي الكرة متقدمة جنب موجة الخصم أو في العشب بعد التريد بدل ما ترجعها لنفسك، لأن قربها بيقصر سفر Q وبيخلي W وR شبه فوريين.',
        'اضغط W أو R وانت الكرة لسه بتتحرك بـQ عشان المهارة تتخزن وتضرب أول ما الكرة توصل، وحط الكرة بـE على حليف الدخول واستنى وصوله وسطهم ثم R.',
        'لو الكرة عليك وفريقك قريب، R وبعدها Flash فورًا وسط التجمع قبل اكتمال التأخير، واسحب الكرة بـE من خلال خصم اللين لضرر ودرع في نفس اللحظة.'
      ],
      tipsEn: [
        'Leave the Ball forward beside the enemy wave or in brush after a trade instead of pulling it back, because a nearby Ball shortens Q travel and makes W and R nearly instant.',
        'Press W or R while the Ball is still travelling with Q so it buffers and fires on arrival, and attach the Ball with E to your engager before R.',
        'With the Ball on you and your team close, R then Flash immediately into the clump before the delay finishes, and drag E through your lane opponent for damage plus a shield.'
      ],
      summaryAr: 'مكان الكرة المتقدم هو اللي بيخلي أوريانا تهدد من غير ما تقرب بجسمها.',
      summaryEn: 'A forward Ball lets Orianna threaten without stepping up herself.'
    },
    wr: {
      titleAr: 'الكرة المتقدمة وشد الـUlt لبرجك',
      titleEn: 'Forward Ball & Ult Pull Toward Your Tower',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'خلي الكرة متقدمة جنب موجة الخصم أو في العشب بعد التريد بدل ما ترجعها لنفسك، لأن قربها بيقصر سفر المهارة 1 وبيخلي المهارة 2 والـUlt أسرع.',
        'حط الكرة بالمهارة 3 على حليف الدخول واستنى وصوله وسطهم ثم Ult، وامشِ وراه بمسافة تحافظ على الكرة من الرجوع المفاجئ.',
        'حط الكرة بالمهارة 1 ورا الهدف قبل الـUlt في مستوى 5 عشان الشد يقربه منك وبرجك، واسحبها بالمهارة 3 من خلال خصم اللين لضرر ودرع 4 ثواني.'
      ],
      tipsEn: [
        'Leave the Ball forward beside the enemy wave or in brush after a trade instead of pulling it back, because a nearby Ball shortens Skill 1 travel and makes Skill 2 and Ult faster.',
        'Attach the Ball with Skill 3 to your engager and wait until they reach the middle before Ult, staying close enough to stop it snapping back.',
        'Place the Ball with Skill 1 behind the target before your level 5 Ult so the pull brings them toward you and your tower, and drag Skill 3 through your lane opponent for damage plus a 4-second shield.'
      ],
      summaryAr: 'الكرة المتقدمة ومكانها ورا الهدف هما سر تهديد أوريانا وشدها في Wild Rift.',
      summaryEn: 'A forward Ball placed behind the target is the secret of her threat and pull in Wild Rift.'
    }
  },
  Hwei: {
    lol: {
      titleAr: 'ربط كتاب المهارات (QQ / EE / EW) واستغلال الـ Passive',
      titleEn: 'Hwei Spellbook Combos (EE-QQ & EW Zone Control)',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'استخدم EE (Crushing Maw) لسحب الخصم للوسط ثم اضرب فوراً QQ أو QW لتفجير Passive (Signature of the Visionary).',
        'اضغط QE على موجة المينيون لمسح الـ Wave بأمان من بعيد ومنع خصمك من الـ Roam.',
        'احتفظ بـ EQ (Grim Visage — الخوف) لإيقاف أي Assassin يندفع نحوك، ولا تصرفه عشوائياً.'
      ],
      tipsEn: [
        'Pull enemies with EE into immediate QQ or QW to detonate your Passive mark.',
        'Use QE down the minion wave for safe clear and lane priority.',
        'Hold EQ (Fear) strictly to peel divers and assassins.'
      ],
      summaryAr: 'إتقان تبديل الكتب بسرعة يحوّل Hwei لأخطر Control Mage في التيم فايت.',
      summaryEn: 'Fast spellbook transitions turn Hwei into a teamfight control monster.'
    }
  },
  DrMundo: {
    lol: {
      titleAr: 'توقيت الـ W قبل الانفجار والدفاع عن علبة الـ Passive',
      titleEn: 'Dr. Mundo W Burst Mitigation & Canister Control',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضغط W (Heart Zapper) قبل ما تستقبل أكبر Combo من الخصم مباشرةً عشان تخزن الضرر وتسترجع 50%+ منه.',
        'امشِ فوق علبة الـ Passive أول ما تقع قبل ما خصمك يدوس عليها عشان تاخد الهيل وتقلل الـ Cooldown.',
        'اضرب E (Blunt Force Trauma) على مينيون هيموت عشان تطيره في وش خصمك كـ Poke مفاجئ.'
      ],
      tipsEn: [
        'Activate W right before eating enemy burst to store and heal back grey health.',
        'Pick up your dropped Passive canister before the enemy steps on it.',
        'Use E on a low-HP minion to launch it into the enemy laner for surprise poke.'
      ],
      summaryAr: 'قوة موندو في استغلال W ضد البيرست واسترجاع علبة الـ Passive.',
      summaryEn: 'Timing W against burst and securing your canister wins every Mundo lane.'
    }
  },
  Sion: {
    lol: {
      titleAr: 'ضربة Q من الـ Bush وتريكة الـ Proxy / Bausen Law',
      titleEn: 'Sion Bush Q Charge & Ult Turret Pressure',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اشحن Q من جوه الـ Bush — الخصم مش هيشوف علامة الشحن الحمراء لحد ما الضربة تنزل عليه بـ Stun.',
        'اضرب E على مينيون عشان يطير ويبطئ الخصم (Armor Shred) وبعدين اشحن Q فوراً وهو بطيء.',
        'استخدم R (Unstoppable Onslaught) لهدم الأبراج أو الهروب من الـ Ganks وقت الـ Proxy.'
      ],
      tipsEn: [
        'Charge Q from Fog of War/brush so enemies cannot see the ground indicator.',
        'E a minion into your opponent for slow + armor shred, guaranteeing a charged Q.',
        'Use R both to crash into turrets and as an unstoppable escape during proxy waves.'
      ],
      summaryAr: 'دفع الموجات بالـ E-Q واستغلال الضباب يجعل Sion كابوساً في السايد لين.',
      summaryEn: 'Fog-of-war Q charges and E-minion setups define high-elo Sion play.'
    }
  },
  Jax: {
    lol: {
      titleAr: 'تريكة E-Q-W-AA والـ Ward Hop للهروب',
      titleEn: 'Jax Counter Strike Timing & Ward-Hop Disengage',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضرب ضربة عادية ثم W فوراً كـ Auto-Attack Reset لرفع الضرر مع ضربة R التالتة.',
        'فعّل E (Counter Strike) وامشِ على الخصم بدون Q — احتفظ بـ Q للقفز وراه لو عمل Dash أو Flash.',
        'احفظ Control Ward أو Trinket دايماً عشان تعمل Q-Ward وتهرب فوق الجدران.'
      ],
      tipsEn: [
        'Reset your auto-attack with W right after a normal hit to stack R 3rd-hit passive.',
        'Walk in with E active and hold Q to follow enemy dashes or Flash.',
        'Keep a ward ready for Q ward-hops over walls.'
      ],
      summaryAr: 'احتفاظك بـ Q بعد تفعيل E يمنع الخصم من الهروب منك أبداً.',
      summaryEn: 'Holding Q until the enemy commits an escape guarantees Jax’s E stun.'
    }
  },
  Mordekaiser: {
    lol: {
      titleAr: 'سحب E-Q وعزل الجنجلر جوه الـ Death Realm',
      titleEn: 'Mordekaiser Isolated Q & Objective Ult Isolation',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب Q على هدف واحد معزول بره المينيونز عشان تاخد ضرر إضافي ضخم (Isolated Q).',
        'ارمِ E للخلف على الخصم اللي بيجري وراك عشان تبعده عنك وتهرب لو اتعمل عليك Gank.',
        'عند التنين أو البارون، استخدم R على جنجلر الخصم قبل ما يضرب Smite عشان تعزله وتاخد الهدف.'
      ],
      tipsEn: [
        'Land Q on isolated targets away from minions for massive bonus damage.',
        'Cast E backwards to push chasing enemies away when escaping ganks.',
        'Ult the enemy jungler right before Baron/Dragon Smite range.'
      ],
      summaryAr: 'عزل جنجلر الخصم بالـ R وقت الأهداف يضمن الـ Smite لفريقك.',
      summaryEn: 'Ulting the enemy jungler at objectives secures uncontested Smites.'
    }
  },
  Renekton: {
    lol: {
      titleAr: 'كسر الدروع بـ W الحمراء وتريكة E1-W-Q-E2',
      titleEn: 'Renekton Empowered W Shield Break & Fury Management',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'احفظ 50 Fury لـ W الحمراء عشان تكسر دروع خصوم زي Sett وTahm Kench وBarrier قبل التثبيت.',
        'ادخل بـ E1 على المينيون، اضرب AA + W + Q، واخرج بـ E2 قبل ما الخصم يرد عليك.',
        'اضغط R أثناء أنيميشن W عشان تكسب Fury وتكمل الضرر بدون ما تقف مكانك.'
      ],
      tipsEn: [
        'Hold 50 Fury for Empowered W to shatter shields like Sett W or Barrier.',
        'Dash in with E1, weave AA-W-Q, and dash out safely with E2.',
        'Press R during W animation to cancel cast lock and gain instant Fury.'
      ],
      summaryAr: 'التجارة السريعة E1-W-Q-E2 مع إدارة الـ Fury تسيطر على اللين بالكامل.',
      summaryEn: 'Clean E1-W-Q-E2 trades with 50 Fury dominate early Top lane.'
    }
  },
  Nasus: {
    lol: {
      titleAr: 'ضبط الـ Wither قبل القتال وإلغاء أنيميشن Q',
      titleEn: 'Nasus Safe Stacks & Q Auto-Reset Discipline',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'استخدم Q فوراً بعد الضربة العادية (AA Reset) لأخذ مينيونين ورا بعض أو مضاعفة الضرر في الـ 1v1.',
        'حط 2-3 نقاط في E لو بتواجه خصم صعب عشان تاخد الـ Farm بأمان من بعيد بدل ما تموت.',
        'فعّل W (Wither) على رامي الخصم في التيم فايت لتعطيل سرعة هجومه وحركته 5 ثوانٍ كاملة.'
      ],
      tipsEn: [
        'Use Q immediately after a basic attack as an auto-reset for double hits.',
        'Put early points into E in brutal matchups to farm safely from range.',
        'Cast Wither on the enemy ADC in teamfights to cripple their DPS.'
      ],
      summaryAr: 'الصبر في أول 10 دقائق مع استغلال R وW يحول Nasus لوحش في السايد لين.',
      summaryEn: 'Patient stacking into R + Wither power spikes makes Nasus unstoppable.'
    }
  },
  Volibear: {
    lol: {
      titleAr: 'برق E تحت صعق Q ودايف R على البرج',
      titleEn: 'E Lightning Under Q Stun & R Tower Dive',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ارمِ E في مكان هروب الهدف واجري بـ Q فورًا واصعقه تحتها، البرق بينزل بعد ثانيتين فتاخد الضرر والبطء والدرع معًا.',
        'متبدلش هدف W؛ العضة التانية على الموسوم نفسه بعد 5 ثواني هي العلاج والضرر الكبير.',
        'انزل بـ R جنب البرج وفريقك داخل مداه، التعطيل 2 / 3 / 4 ثواني حسب الرتبة ومبيتكررش.'
      ],
      tipsEn: [
        'Place E on the escape path and charge Q immediately to stun them inside it, the lightning lands after 2 seconds for damage, slow and shield together.',
        'Never switch W targets; the second bite on the same marked target after 5 seconds is the heal and big damage.',
        'Land R beside the tower with your team in range, the 2 / 3 / 4 second disable by rank does not repeat.'
      ],
      summaryAr: 'برق تحت الصعق وعضتين على نفس الموسوم ودايف بتعطيل البرج.',
      summaryEn: 'Lightning under the stun, two bites on the same marked target, and a tower-disable dive.'
    },
    wr: {
      titleAr: 'برق المهارة 3 تحت صعق المهارة 1 وعضة الهيجان',
      titleEn: 'Skill 3 Lightning Under Skill 1 Stun & Frenzy Bite',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ارمِ المهارة 3 على نفسك أو مكان هروب الهدف واجري بالمهارة 1 فورًا واصعقه تحتها قبل نزول البرق بعد ثانيتين.',
        'العضة التانية مش لازم نفس الهدف؛ المهم تحصل أثناء الهيجان وضد بطل أو وحش كبير قبل انتهاء 8 ثواني.',
        'انزل بـ Ult جنب البرج وفريقك داخل مداه، التعطيل 3 ثواني بس.'
      ],
      tipsEn: [
        'Place Skill 3 on yourself or the escape path and charge Skill 1 immediately to stun them inside it before the lightning lands after 2 seconds.',
        'The second bite need not hit the same target; it must land during Frenzy on a champion or large monster before the 8 seconds end.',
        'Land Ult beside the tower with your team in range, the disable lasts only 3 seconds.'
      ],
      summaryAr: 'برق تحت الصعق وعضة هيجان على بطل ودايف بتعطيل البرج 3 ثواني.',
      summaryEn: 'Lightning under the stun, a Frenzy bite on a champion, and a 3 second tower-disable dive.'
    }
  },
  Teemo: {
    lol: {
      titleAr: 'عمى Q لحظة الالتزام وكمين البوش وفطر يتنطط',
      titleEn: 'Q Blind on Commit, Brush Ambush and Bouncing Shrooms',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'احفظ Q للحظة ما صاحب الضربات يلتزم عليك؛ العمى لحد 3 ثواني بيضيّع ضرباته المهمة، بس مهاراته لسه شغالة.',
        'اتخفى في البوش قبل ما يوصل وافتح بضربات؛ سرعة هجوم الخروج لحد 80% لمدة 5 ثواني.',
        'ارمِ فطر على فطر جاهز عشان يتنطط لقدام ويغطي مدخل أبعد من غير ما تتقدم بنفسك.'
      ],
      tipsEn: [
        'Save Q for the moment an auto-attacker commits onto you; the blind up to 3 seconds wastes their key attacks, but abilities still work.',
        'Stealth in brush before they arrive and open with attacks; breaking stealth grants up to 80% attack speed for 5 seconds.',
        'Throw a mushroom onto a placed one so it bounces forward and covers a farther entrance without you walking up.'
      ],
      summaryAr: 'توقيت العمى وكمين البوش وفطر المداخل هو قلب تيمو.',
      summaryEn: 'Blind timing, brush ambushes and entrance mushrooms are the heart of Teemo.'
    },
    wr: {
      titleAr: 'تمويه المهارة 3 وتدحرج المهارة 2 وفطر يتنطط',
      titleEn: 'Skill 3 Camouflage, Skill 2 Roll and Bouncing Shrooms',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اختبئ بالمهارة 3 في بوش أو ضباب قبل ما يوصل، وافتح بضربات بسرعة هجوم الخروج من التمويه.',
        'احفظ تدحرج المهارة 2 لتفادي خطاف أو تحكم، مش للتقدم العشوائي.',
        'ارمِ فطر Ult على فطر جاهز عشان يتنطط لقدام ويغطي مدخل أبعد من غير ما تتقدم.'
      ],
      tipsEn: [
        'Hide with Skill 3 in brush or fog before they arrive, and open with attacks using post-camouflage attack speed.',
        'Save the Skill 2 roll to dodge a hook or crowd control, not to walk forward randomly.',
        'Throw an Ult mushroom onto a placed one so it bounces forward and covers a farther entrance without you walking up.'
      ],
      summaryAr: 'التمويه والتدحرج في وقته وفطر المداخل هو قلب تيمو في Wild Rift.',
      summaryEn: 'Camouflage, a timed roll and entrance mushrooms are the heart of Wild Rift Teemo.'
    }
  },
  Fizz: {
    lol: {
      titleAr: 'إخفاء الـ R جوه Q والقفز بـ E-Flash',
      titleEn: 'Fizz Q-R Animation Hide & E-Flash Burst',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضغط Q على مينيون ثم ارمِ R أثناء الطيران لإخفاء أنيميشن السمكة ومفاجأة الخصم.',
        'استخدم W كـ Auto-Reset مباشرة بعد الضربة العادية لإنهاء التبادل بسرعة.',
        'اضغط E ثم Flash في اللحظة الأخيرة قبل النزول على الأرض لنقل مكان الضرر والبطء لخصم بعيد.'
      ],
      tipsEn: [
        'Q through a minion and cast R mid-dash to hide the shark animation.',
        'Use W as an instant auto-attack reset for fast Electrocute procs.',
        'E-Flash right before landing to redirect your AoE slam onto backline carries.'
      ],
      summaryAr: 'إخفاء الـ Ult مع Q وحفظ E للخروج أو E-Flash يصنع فارقاً ضخماً.',
      summaryEn: 'Hiding R inside Q and redirecting E with Flash creates unavoidable picks.'
    }
  },
  Ekko: {
    lol: {
      titleAr: 'تفعيل W من الضباب وإخفاء Q في E',
      titleEn: 'Ekko Fog W Setup & E-Q Animation Cancel',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'ارمِ W (Parallel Convergence) وأنت مستخبي في الضباب — الخصم مش هيشوفها غير قبل ما تنزل بـ 0.5 ثانية.',
        'اضغط E1 ثم Q فوراً قبل E2 لإخفاء أنيميشن Q وضمان عودتها لتفجير الـ Passive.',
        'راقب شبح الـ R دايماً؛ تقدر تدوس R للعودة جوه منطقة W لتفجير الدرع والـ Stun على الفريق كله.'
      ],
      tipsEn: [
        'Cast W from Fog of War so enemies only see the stun zone at the last half-second.',
        'Buffer Q during E1 dash to hide cast animation and guarantee passive stacks.',
        'Track your R clone to blink back inside your W zone for massive AoE stuns.'
      ],
      summaryAr: 'الربط بين W من الضباب وشبح R يقلب التيم فايت لصالحك.',
      summaryEn: 'Fog-of-war W into R clone repositioning wins teamfights single-handedly.'
    }
  },
  Jhin: {
    lol: {
      titleAr: 'استغلال الطلقة الرابعة في Q-4th و W للـ Root',
      titleEn: 'Jhin Q Bounce Prep & 4th Shot Execute Combo',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'جهّز 3 مينيونز بدم قليل واضرب Q عليهم عشان القنبلة تنط على خصمك بضرر مضاعف، وبعدين اضربه بالطلقة الرابعة.',
        'استخدم W (Deadly Flourish) فوراً بعد أي ضربة من السبورت أو فخ E لتثبيت الخصم من مسافة بعيدة.',
        'في الـ All-in: اضرب الطلقة الرابعة ثم R فوراً قبل ما الخصم يخرج من المدى.'
      ],
      tipsEn: [
        'Prep 3 low-HP minions so Q bounces onto the enemy champion for huge bonus damage before your 4th shot.',
        'Follow ally poke or E traps immediately with W for long-range roots.',
        'Chain 4th shot into R to finish fleeing targets.'
      ],
      summaryAr: 'تجهيز قفزات Q والطلقة الرابعة مع سرعة الحركة يحسم اللين مبكراً.',
      summaryEn: 'Prepped Q bounces into 4th shot execute dominates lane trades.'
    }
  },
  Samira: {
    lol: {
      titleAr: 'رفع Style Rank إلى S في ثانية بـ AA-W-E-Q-AA',
      titleEn: 'Samira Instant S-Rank Combo & W Projectile Block',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'كومبو S السريع: AA → W1 (يضرب) → E-Q أثناء الطيران → W2 → AA — هتوصل لـ S وتفتح R في أقل من ثانية.',
        'احتفظ بـ W (Blade Whirl) لمسح الـ CC القاتل زي Lux Q أو Morgana Q أو Nautilus R.',
        'ما تدخلش بالـ E وسط 5 أعداء قبل ما يخلصوا مهارات الـ Stun بتاعتهم.'
      ],
      tipsEn: [
        'Fast S-Rank combo: AA → W1 → E+Q → W2 → AA to unlock Inferno Trigger almost instantly.',
        'Hold W to destroy game-changing CC projectiles.',
        'Wait out enemy hard CC before dashing in with E.'
      ],
      summaryAr: 'توقيت W ضد الـ CC وإتقان كومبو S السريع أساس حمل المباريات بـ Samira.',
      summaryEn: 'Blocking key CC with W and hitting fast S-rank combos wins every fight.'
    }
  },
  Draven: {
    lol: {
      titleAr: 'إمساك فأسين وتوجيه مكان سقوط الفأس',
      titleEn: 'Draven Axe Direction Control & E Interrupts',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اتحرك في الاتجاه اللي عايز الفأس ينزل فيه لحظة ما الضربة تلمس الهدف — الفأس دايماً بينزل في اتجاه حركتك.',
        'احفظ فأسين شغالين قبل أي قتال واستخدم W (Blood Rush) لإعادة التموضع بعد كل فأس بتلقطه.',
        'استخدم E (Stand Aside) لإيقاف اندفاع أبطال زي Leona E أو Lee Sin Q أو Tristana W في الهوا.'
      ],
      tipsEn: [
        'Click in your desired direction right as the axe hits to steer where it lands.',
        'Maintain two spinning axes and reset W movement speed on every catch.',
        'Save E to interrupt mid-air dashes like Leona E or Tristana W.'
      ],
      summaryAr: 'توجيه الفؤوس بالـ Orb Walking وإيقاف الداشات بالـ E يجعل Draven لا يُقهر في اللين.',
      summaryEn: 'Steering axe drops and interrupting dashes with E wins Draven lanes.'
    }
  },
  MissFortune: {
    lol: {
      titleAr: 'ضربة Q الثانية الكريتيكال وتريكة E-R',
      titleEn: 'Miss Fortune Q Bounce Crit & E-R Teamfight Setup',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب Q (Double Up) على مينيون هيموت عشان القذيفة التانية تضرب البطل وراه بـ Critical Damage مضمون.',
        'ارمِ E (Make It Rain) في منطقة ضيقة قبل الـ R مباشرة عشان الخصم يفضل بطيء جوه المطر لأطول وقت.',
        'اضرب W لتشغيل سرعة الحركة والـ Attack Speed أول ما تبدأ التبادل.'
      ],
      tipsEn: [
        'Bounce Q off a dying minion to guarantee a critical hit onto the champion behind it.',
        'Slow targets with E right before channeling R so they eat extra waves.',
        'Switch targets in lane to reapply Love Tap passive damage.'
      ],
      summaryAr: 'صيد الخصم بـ Q من ورا المينيون وتبطيئه بـ E قبل الـ R يصنع فارق الضرر.',
      summaryEn: 'Crit Q bounces and E-into-R setups maximize Miss Fortune’s impact.'
    }
  },
  Tristana: {
    lol: {
      titleAr: 'تفجير E بـ 4 ضربات وريست W للقفز',
      titleEn: 'Tristana W Reset & E-R Finisher Burst',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'لو فجّرت قنبلة E بـ 4 ضربات على بطل، الـ W (Rocket Jump) بتاخد Reset كامل فوراً — ادخل واطلع بأمان.',
        'تقدر تضرب E وأنت طاير بالـ W في الهوا عشان توصل للأرض بأول شحنة جاهزة.',
        'تقدر تبعد قاتل الخصم بـ R (Buster Shot) وتنط في الاتجاه المعاكس بـ W فوراً.'
      ],
      tipsEn: [
        'Detonating a max-stack E bomb on a champion resets W immediately.',
        'Cast E mid-air during W jump so it lands as you touch down.',
        'Buffer R into W away to peel assassins effortlessly.'
      ],
      summaryAr: 'حساب شحنات E قبل القفز بـ W يمنحك قتلات متتالية وخروجاً آمناً.',
      summaryEn: 'Playing around max-stack E resets makes Tristana deadly in skirmishes.'
    }
  },
  AurelionSol: {
    "lol": {
      "titleAr": "غبار النجوم والثقب والطيران من جانب",
      "titleEn": "Stardust, Singularity and Side Flight",
      "level": "أساسي",
      "levelEn": "Basic",
      "tipsAr": [
        "ضع الثقب الأسود على الموجة قبل قتل توابعها واقتلهم داخله، فكل موتة داخله غبار نجوم دائم وكل ثانية بطل محبوس فيه غبار إضافي بعد انتهائه.",
        "ثبت نفثة النور على الهدف نفسه ثانية كاملة حتى يحدث الانفجار وتجمع 2 من غبار النجوم، ولا تبدل الهدف قبل اكتمال الثانية.",
        "ضع الثقب الأسود خلف الهارب على طريق رجوعه لا فوقه، فيسحبه عكس اتجاهه ويبقيه داخل شعاعك أطول."
],
      "tipsEn": [
        "Place Singularity on the wave before killing its minions and kill them inside it; every death inside is permanent Stardust and every second a champion is trapped grants more when it ends.",
        "Hold Breath of Light on the same target for a full second so the burst triggers and grants 2 Stardust; do not switch targets before the second completes.",
        "Place Singularity behind a runner on their escape path, not on top of them, so the drag pulls against their movement and keeps them in your beam longer."
],
      "summaryAr": "جمع غبار النجوم بأمان وتثبيت النفثة ثانية كاملة والدخول بالطيران من جانب بعد ضياع التحكم هي ما يجعل أوريليون سول يكبر إلى آخر المباراة.",
      "summaryEn": "Safe Stardust gathering, full-second breath bursts and side flight after control is down let Aurelion Sol scale into the late game."
    },
    "wr": {
      "titleAr": "غبار النجوم والثقب والطيران من جانب",
      "titleEn": "Stardust, Singularity and Side Flight",
      "level": "أساسي",
      "levelEn": "Basic",
      "tipsAr": [
        "ضع الثقب الأسود على الموجة قبل قتل توابعها واقتلهم داخله، فموت الأعداء داخله وبقاء الأبطال فيه يجمعان غبار نجوم دائما.",
        "ثبت نفثة النور على الهدف نفسه ثانية كاملة وأنت تتحرك معه حتى يحدث الانفجار وتجمع غبار النجوم، ولا تبدل الهدف قبل اكتمال الثانية.",
        "ضع الثقب الأسود خلف الهارب على طريق رجوعه لا فوقه، فيسحبه عكس اتجاهه ويبقيه داخل شعاعك أطول."
],
      "tipsEn": [
        "Place Singularity on the wave before killing its minions and kill them inside it; deaths inside and champions staying inside grant permanent Stardust.",
        "Hold Breath of Light on the same target for a full second while moving with them so the burst triggers and grants Stardust; do not switch targets before the second completes.",
        "Place Singularity behind a runner on their escape path, not on top of them, so the drag pulls against their movement and keeps them in your beam longer."
],
      "summaryAr": "جمع غبار النجوم بأمان وتثبيت النفثة ثانية كاملة وأنت تتحرك والدخول بالطيران من جانب بعد ضياع التحكم هي ما يجعل أوريليون سول يكبر إلى آخر المباراة.",
      "summaryEn": "Safe Stardust gathering, full-second moving breath bursts and side flight after control is down let Aurelion Sol scale into the late game."
    }
  },
  Ashe: {
    "lol": {
      "titleAr": "شحنات التركيز وكشف الصقر وصعق السهم",
      "titleEn": "Focus Stacks, Hawkshot Vision and Arrow Picks",
      "level": "أساسي",
      "levelEn": "Basic",
      "tipsAr": [
        "اجمع 4 شحنات تركيز على التوابع قبل التبادل، ثم وابل الأسهم من جانب الموجة وتركيز الحارس بعد ضربة عادية مباشرة لتصفير مؤقت الضربة.",
        "أرسل رمية الصقر على مسار صائد غابة العدو أو مدخل الهدف قبل دخوله، ولا تترك الشحنتين ممتلئتين واحتفظ بواحدة قبل التنين أو البارون.",
        "احتفظ بالسهم الخارق لاصطياد هدف معزول فريقك جاهز لمتابعته أو لصعق الغائص الذي يصلك، فأنت بلا اندفاع."
      ],
      "tipsEn": [
        "Stack 4 Focus on minions before trading, then Volley from beside the wave and Ranger's Focus immediately after a basic attack for the timer reset.",
        "Send Hawkshot across the enemy jungler's path or an objective entrance before entering; do not sit on two full charges and keep one before Dragon or Baron.",
        "Hold Enchanted Crystal Arrow to pick an isolated target your team can follow or to stun the diver who reaches you, since you have no dash."
      ],
      "summaryAr": "الشحنات الجاهزة وكشف الصقر وتوقيت السهم هي ما يجعل آش تمسك القتال كله من بعيد.",
      "summaryEn": "Ready stacks, hawk vision and arrow timing let Ashe hold the whole fight from range."
    },
    "wr": {
      "titleAr": "توجيه السهم وكشف الصقر وشحنات التركيز",
      "titleEn": "Steered Arrow, Hawkshot Vision and Focus Stacks",
      "level": "أساسي",
      "levelEn": "Basic",
      "tipsAr": [
        "وجه السهم الخارق أثناء الطيران حول تفادي الخصم المعتاد، لكن لا تفرط في التوجيه فيتأخر الوصول وتضيع إصابة مباشرة.",
        "استعمل رمية الصقر قبل سهم طويل أو مدخل ضبابي، وفجر الصقر فوق المكان المطلوب كشفه، فهي بلا شحنات هنا.",
        "اجمع 4 شحنات تركيز قبل القتال ولا تفعّل المهارة الأولى وأنت تتراجع بلا هدف آمن، فثوانيها الست تضيع."
      ],
      "tipsEn": [
        "Steer Enchanted Crystal Arrow mid-flight around the enemy's usual dodge, but do not over-steer or it arrives late and a direct hit is ruined.",
        "Use Hawkshot before a long arrow or a foggy entrance and detonate the hawk over the area you need revealed; it has no charges here.",
        "Stack 4 Focus before the fight and do not activate Skill 1 while retreating with no safe target, or its 6 seconds are wasted."
      ],
      "summaryAr": "السهم الموجه والصقر والشحنات الجاهزة هي أدوات آش للسيطرة على القتال من بعيد.",
      "summaryEn": "The steered arrow, the hawk and ready stacks are Ashe's tools for controlling fights from range."
    }
  },
  Leona: {
    lol: {
      titleAr: 'كومبو السلسلة E-Q-R ومضاعفة الدروع بـ W',
      titleEn: 'Leona E-AA-Q-AA-R Maximum CC Chain',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضغط W قبل ما تضرب E عشان تنفجر وتضيف ضرر ودروع من أول لحظة دخول.',
        'استخدم Q كـ Auto-Attack Reset (AA → Q → AA) لكسر الـ Wards بسرعة وأنت بتنظف الرؤية.',
        'لا تضغط Q و R في نفس الثانية؛ استنى Stun الـ Q يخلص وبعدين نزل R عشان تثبت الخصم 3 ثوانٍ متواصلة.'
      ],
      tipsEn: [
        'Activate W before E lands for instant armor/MR and explosion damage.',
        'Use AA-Q-AA to instantly clear newly placed enemy wards.',
        'Stagger Q and R instead of overlapping them to maximize total CC duration.'
      ],
      summaryAr: 'توزيع الـ CC بدون تداخل يثبت هدفك 3 ثوانٍ كاملة بدون فرصة للهروب.',
      summaryEn: 'Staggering E, Q, and R maximizes lockdown duration on priority targets.'
    }
  },
  Lulu: {
    lol: {
      titleAr: 'تحويل القاتل بـ W وحماية الرامي بـ E-R',
      titleEn: 'Lulu Polymorph Peel & E-Q Extended Poke',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'استخدم W على العدو (Polymorph) لإبطال كومبو قتلة زي Zed وMaster Yi وKatarina بدل صرفها كسرعة بس.',
        'احط E (Pix) على مينيون قريب من الخصم ثم اضرب Q من موقع Pix لمدى هجوم مضاعف.',
        'اضغط R على الرامي لحظة دخول الخصم لرفعه في الهوا وإعطاء صحة إضافية.'
      ],
      tipsEn: [
        'Save W Polymorph for diving assassins instead of wasting it on random speed boosts.',
        'Cast E on a forward minion then Q from Pix’s position for double poke range.',
        'Time R knock-up right as divers engage onto your carry.'
      ],
      summaryAr: 'الـ Polymorph (W) في التوقيت الصح يعطل أخطر قاتل في تيم الخصم.',
      summaryEn: 'Clutch Polymorphs and Pix-extended Q poke make Lulu the queen of peel.'
    }
  },
  Nami: {
    lol: {
      titleAr: 'ضمان الفقاعة بـ E قبل Q ومضاعفة قفزات W',
      titleEn: 'Nami E-Slow Setup into Guaranteed Q Bubble',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'فعل E على نفسك أو على الرامي قبل ما ترمي Q — البطء من E بيخلي إصابة الفقاعة شبه مضمونة.',
        'اضرب W على حليفك وأنتما قريبين من الخصم عشان ترتد بين العلاج والضرر.',
        'في التيم فايت ارمِ R (Tidal Wave) وبعدها Q فوراً على نفس الخط لتثبيت متواصل.'
      ],
      tipsEn: [
        'Buff yourself or your ADC with E to slow the target before throwing Q.',
        'Cast W at bounce range to get both heal and damage in one trade.',
        'Chain R knock-up directly into Q bubble for extended teamfight CC.'
      ],
      summaryAr: 'تبطيء الخصم بـ E أو R قبل رمي فقاعة Q يضاعف نسبة نجاحك.',
      summaryEn: 'Using E or R slows to guarantee Q bubbles is the core of high-elo Nami.'
    }
  },
  Graves: {
    lol: {
      titleAr: 'توفير شحنات Grit بـ E وإلغاء ارتداد R',
      titleEn: 'Graves E Reload Cancel & Wall-Q Instant Detonation',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضرب طلقتين، ثم اضغط E فوراً لتعبئة طلقة وتجديد الدروع (True Grit) والحفاظ على الستاكات في الجنجل.',
        'ارمِ Q (End of the Line) على جدار قريب من الخصم عشان تنفجر القذيفة التانية فوراً بدون انتظار.',
        'استخدم W (Smoke Screen) على الرامي لعزل رؤيته تماماً وإجباره على الخروج من القتال.'
      ],
      tipsEn: [
        'Fire 2 shells then E to reload a shell and stack True Grit armor while kiting.',
        'Bounce Q off a wall next to enemies for instant second-tick detonation.',
        'Drop Smoke Screen on carries to cut their vision during skirmishes.'
      ],
      summaryAr: 'ضرب Q في الجدران وتراكم دروع E يضمن لك الفوز في أي 1v1 بالجنجل.',
      summaryEn: 'Wall-bounced Qs and stacked True Grit make Graves dominant in jungle skirmishes.'
    }
  },
  Hecarim: {
    lol: {
      titleAr: 'شحن 3 ستاكات Q قبل الدخول وتوجيه الخوف بـ R',
      titleEn: 'Hecarim Q Stack Maintenance & R Rear-Fear Angle',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'حافظ على 3 ستاكات من Q وأنت بتتنقل بين الكامبات عشان تدخل الفايت بأقصى سرعة وضرر.',
        'اضرب R خلف الخصم مباشرةً (مش قدامه) عشان يهرب من الخوف في اتجاه فريقك.',
        'فعّل W وقت ما يكون حواليك أعداء كتير مع Q لتسترجع صحة ضخمة في التيم فايت.'
      ],
      tipsEn: [
        'Keep 3 Q stacks active across jungle camps before ganking.',
        'Land R behind enemies so the fear pushes them back toward your team.',
        'Activate W in the middle of multiple enemies for massive omnivamp.'
      ],
      summaryAr: 'إبقاء Q على 3 ستاكات ودخول R خلف الأعداء يصنع جينكات لا تُصد.',
      summaryEn: 'Maintained Q stacks and behind-target R fears decide every Hecarim gank.'
    }
  },
  Shaco: {
    lol: {
      titleAr: 'توجيه الصندوق قبل الظهر وتفادي المهارات بـ R',
      titleEn: 'Shaco Backstab Q Crits & R Dodge Timing',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'احسب مسار هروب الخصم وحط Box (W) وراه قبل ما تضربه من الخلف (Backstab) عشان يجري جواه.',
        'وقت الاختفاء بـ Q استخدم الضربة من ظهر الخصم بالضبط لتاخد الـ Crit والضرر الإضافي.',
        'اضغط R لحظة نزول مهارة قاتلة عليك (زي Karthus R أو Zed R) لتختفي 0.5 ثانية وتلغي الضرر.'
      ],
      tipsEn: [
        'Place W Box behind the enemy’s escape path before opening from Q stealth.',
        'Always strike from directly behind targets to trigger Backstab.',
        'Use R’s brief vanish frames to dodge lethal ultimates.'
      ],
      summaryAr: 'وضع الصندوق في مسار الهروب واستغلال فريمات R يربك أي خصم.',
      summaryEn: 'Smart box placement and R vanish dodges define high-elo Shaco play.'
    }
  },
  Evelynn: {
    lol: {
      titleAr: 'تشغيل الـ Charm بـ Q أو الـ Rocketbelt من الزاوية العمياء',
      titleEn: 'Evelynn W CharmMindgames & R Execute Escape',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'استغل إن W بتدي الخصم تحذير بالسهم بعد اكتمالها؛ تعال من خلفه بالضبط أو استخدم Flash-E لتفجير الـ Charm فوراً.',
        'في القتالات السريعة مش لازم تستنى الـ Charm تكمل — فجر W فوراً للبطء واضرب Q-E-R للقتل السريع.',
        'استخدم R للقتل والهروب للخلف فوق الجدار في نفس الثانية.'
      ],
      tipsEn: [
        'Flank from behind enemy lines once W finishes charging so they walk right into you.',
        'In fast skirmishes, proc W early just for the slow and burst with Q-E-R.',
        'Use R both to execute low-HP carries and blink safely over walls.'
      ],
      summaryAr: 'الالتفاف من خلف العدو بعد Level 6 مع استغلال R للهروب يحسم الجيم.',
      summaryEn: 'Stealth flanks post-6 and clean R execute-escapes snowball Evelynn.'
    }
  },
  Pantheon: {
    lol: {
      titleAr: 'حساب الشحنات: الضربة الزيادة قبل Empowered E',
      titleEn: 'Pantheon Stack Counting: The Extra Attack Before Empowered E',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ادخل بـ5 شحنات: Empowered W ثم AA الثلاثية ثم Tap Q ثم AA زيادة، وبكده E الجاية Empowered؛ من غير الضربة الزيادة انت عندك 4 شحنات بس وE عادية.',
        'اضغط Q بضغطة سريعة (Tap) في القريب بدل الشحن، الطعنة بترجع 60% من انتظار Q وضررها بيزيد جدًا تحت 20% صحة.',
        'وجّه درع E ناحية مصدر ضرر الأعداء الأكبر لصد ضررهم من الأمام، وافتكر إن البرج بيضربك عادي وظهرك مكشوف.'
      ],
      tipsEn: [
        'Engage at 5 stacks: Empowered W, triple AA, Tap Q, then one more AA, and the next E is Empowered; without that extra attack you only have 4 stacks and E is plain.',
        'Tap Q in melee instead of charging; the thrust refunds 60% of Q cooldown and hits far harder below 20% health.',
        'Face E toward the biggest enemy damage source to block it from the front, and remember turret shots pass through and your back is exposed.'
      ],
      summaryAr: 'حساب الشحنات صح مع Tap Q واتجاه E هو الفرق بين دخلة كاملة ودخلة ناقصة.',
      summaryEn: 'Correct stack counting with Tap Q and E facing is the difference between a full entry and a half one.'
    }
  },
  Gangplank: {
    lol: {
      titleAr: 'تريكة Triple Barrel والـ Passive Reset بالبراميل',
      titleEn: 'Gangplank One-Part Combo & Passive True Damage Resets',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'حط برميل أول، اضرب برميل تاني في مدى السلسلة، فجّر الأول بـ Q — ولو معاك برميل تالت حطه بسرعة قبل الانفجار (Triple Barrel).',
        'اضرب الخصم بضربة عادية بالـ Passive (Trial by Fire) ثم فجر برميل عشان يتجدد الـ True Damage فوراً وتضربه تاني.',
        'احفظ W (Remove Scurvy) لفك أصعب Stun أو Suppress زي Malzahar R أو Mordekaiser R.'
      ],
      tipsEn: [
        'Master the Ghost/One-Part barrel (Q barrel at max range then immediately drop E2).',
        'Proc Passive True Damage, explode a barrel to reset Passive, then hit again.',
        'Hold W Oranges specifically to cleanse hard CC or Suppression.'
      ],
      summaryAr: 'تريكة تجديد الـ True Damage بالبراميل هي سر القتل السريع في اللين.',
      summaryEn: 'Resetting Passive True Damage off barrels doubles Gangplank’s 1v1 burst.'
    }
  },
  Shen: {
    lol: {
      titleAr: 'سحب السيف من خلال الخصم و E-Flash المفاجئ',
      titleEn: 'Shen Empowered Q Pull-Through & Taunt-Flash',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'حط السيف (Q) دايماً قدام في اللين بحيث لما تسحبه يمر من جوه خصمك لتاخد الضرر المضاعف وسرعة الهجوم.',
        'تقدر تضغط E (Shadow Dash) ثم Flash في آخر جزء من الداش لتمديد المسافة ومفاجأة أي خصم.',
        'راقب خريطة البوت والميد دايماً بـ R (Stand United) لقلب القتالات 2v2 لصالح فريقك.'
      ],
      tipsEn: [
        'Position your Spirit Blade behind enemies so pulling Q drags through them for Empowered autos.',
        'Buffer Flash at the end of E dash for unavoidable Taunt engages.',
        'Scan Bot/Mid health bars continuously for game-changing R saves.'
      ],
      summaryAr: 'تمرير السيف من جوه الخصم وR الخريطة يحولان Shen لصانع الانتصارات.',
      summaryEn: 'Empowered Q blade pull-throughs and timely R ultimates carry games.'
    }
  },
  Ornn: {
    lol: {
      titleAr: 'كومبو Q-R1-W-AA-R2-AA-E وتفجير Brittle كل مرة',
      titleEn: 'Ornn Triple Brittle Combo & W Unstoppable',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'وقّت W (Bellows Breath) في وش إزاحة جاية عليك — أنت Unstoppable ضد الإزاحة أثناء النفث وبتحط Brittle، بس مش بتنضف تحكم موجود ولا بتمنع الصعق العادي.',
        'كومبو القتل الكامل: Q → R1 → W → AA → R2 → AA → E في عمود أو جدار، وAA بين كل Brittle والتانية عشان ما تتكررش على الفاضي.',
        'اصنع آيتماتك في اللين بالـ Passive بين الموجات وانت في أمان، لأن قناة التصنيع 4 ثواني وبتتقطع بضرر بطل أو برج، عشان ما تخسرش موجة وXP في الرجوع للبيز.'
      ],
      tipsEn: [
        'Time W into incoming displacement like a pull or knockback: you are Unstoppable against displacement while breathing and apply Brittle, but it does not cleanse existing crowd control or stop a plain stun.',
        'Full combo: Q → R1 → W → AA → R2 → AA → E into a pillar or wall, with an AA between each Brittle so none overlap and go to waste.',
        'Forge items in lane between waves somewhere safe, because the 4 second forge channel is interrupted by champion or turret damage, to keep your XP and wave tempo.'
      ],
      summaryAr: 'استغلال W ضد الإزاحة وتفجير Brittle بضربة بين كل مصدر والتاني هو قلب ضرر أورن في التوب والتيم فايت.',
      summaryEn: 'Unstoppable W timing against displacement and popping Brittle between each source is the core of Ornn damage in lane and teamfights.'
    }
  },
  KSante: {
    lol: {
      titleAr: 'سحب الخصم ورا الجدار بـ R واستخدام W كـ Unstoppable',
      titleEn: 'K’Sante W CC Immunity & All Out Wall-Kidnap R',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضغط W (Path Maker) لصد أي CC تقيل أو تقليل أكبر ضربة في القتال، ثم اندفع بالخصم لجدار.',
        'اسحب الخصم بالـ R (All Out) من ورا جدار سميك عشان تفصله عن فريقه تماماً في الـ 1v1.',
        'تقدر تضرب Q3 (الزوبعة) وتدخل عليها فوراً بـ E أو W لتأكيد السحب.'
      ],
      tipsEn: [
        'Hold W to absorb heavy burst and ignore crowd control.',
        'Angle R into thick walls to kidnap a priority target away from their team.',
        'Chain Q3 knock-up directly into W or R.'
      ],
      summaryAr: 'عزل الخصم ورا الجدار بـ R يقلب أصعب تيم فايت لـ 1v1 مضمونة.',
      summaryEn: 'Wall-kidnapping carries with R turns teamfights into clean isolations.'
    }
  },
  Gwen: {
    lol: {
      titleAr: 'حماية الحافة بـ W (Gwen is Immune) وشحن 4 ضربات قبل Q',
      titleEn: 'Gwen Edge-of-W Immunity & E-Q Dash Slash',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'قف على حافة دايرة W من جوه — أي مهارة جاية من بره الدايرة مش هتلمسك نهائياً.',
        'اشحن 4 ستاكات على المينيونز وبعدين اعمل E-Q مع بعض لتندفع وتضرب Center True Damage على طول.',
        'اضرب AA بين كل شحنة R عشان تفعل الـ R التالتة وتزود الهيل من التانكات.'
      ],
      tipsEn: [
        'Stand near the edge of W so ranged enemies outside cannot touch you.',
        'Stack 4 autos on minions, then cast Q and E simultaneously to reposition the true-damage center.',
        'Weave autos between R casts to shred tanks.'
      ],
      summaryAr: 'توقيت حافة W ودمج E مع Q بـ 4 ستاكات يذيب التانكات في ثوانٍ.',
      summaryEn: 'W edge spacing and E-Q true damage slashes melt frontline tanks.'
    }
  },
  Tryndamere: {
    lol: {
      titleAr: 'الهجوم بـ Fury ممتلئ وتريكة E-Flash للإنهاء',
      titleEn: 'Tryndamere Fury Trading & E-Flash Finisher',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اشحن شريط الـ Fury على المينيونز قبل أي قتال عشان تاخد أعلى نسبة Crit من Level 1-2.',
        'اضغط E (Spinning Slash) في اتجاه خصمك واعمل Flash في نهاية الـ E لنقل الضرر لخصم بعيد.',
        'احتفظ بـ W (Mocking Shout) لتقليل AD الخصم وإبطائه لما يلف ضهره ويجري منك.'
      ],
      tipsEn: [
        'Build Fury on minions before forcing early trades for surprise Crits.',
        'E-Flash at the end of the spin to catch fleeing carries.',
        'Use W when enemies turn their backs to apply the massive slow.'
      ],
      summaryAr: 'القتال بـ Fury ممتلئ وحساب توقيت R لآخر لحظة يضمن لك الـ 1v2.',
      summaryEn: 'Full-Fury trading and patient R timing win side-lane skirmishes.'
    }
  },
  Olaf: {
    lol: {
      titleAr: 'تنضيف الـ CC بـ R وحلقة التقاط الفأس',
      titleEn: 'Olaf Axe Pickup Loop & Unstoppable R Chase',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ارمِ Q ورا خصمك بشوية في طريق جريك عشان تلقط الفأس وانت بتطارده، والالتقاط بيخلي انتظارها 2.5 ثانية أو أقل؛ الرمية القصيرة تبطيئها أقصر.',
        'اضرب AA وبعدها W فورًا عشان الـ reset، وخلي W وانت ناقص صحة فعلًا عشان الدرع يكبر، وبعدين E بالضرر الحقيقي.',
        'اضغط R لحظة وصول التحكم أو بعده لأنها بتنضفه، وكمل ضرب أبطال بـ AA أو E عشان مدتها تطول بدل ما تخلص وانت في النص.'
      ],
      tipsEn: [
        'Throw Q slightly past the target along your chase path so you collect the axe while running; pickup drops the remaining cooldown to 2.5 seconds or less, and short throws slow for less.',
        'Basic attack, then W immediately for the reset, saving W for genuinely low health so the shield is bigger.',
        'Cast R as crowd control lands or right after to cleanse it, then keep hitting champions to extend it.'
      ],
      summaryAr: 'رمي Q في طريق المطاردة والتقاطه باستمرار هو اللي بيخلي Olaf يلزق في هدفه.',
      summaryEn: 'Axe throws on the chase path, collected while running, are what keep Olaf attached.'
    }
  },
  TwistedFate: {
    lol: {
      titleAr: 'اختيار الكارت الأصفر أثناء R للوصول بـ Stun جاهز',
      titleEn: 'Twisted Fate W-During-R & Wave Push Tempo',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضغط R1 للكشف، وبعدين قفّل الكارت الأصفر (Gold Card) وأنت لسه بتنتقل بـ R2 عشان تنزل تضرب Stun في ثانية.',
        'استخدم الكارت الأحمر على المينيون التاني (Melee/Caster) لتفجير الموجة كلها مع Q.',
        'اضرب R للكشف عن أماكن الأعداء قبل ما فريقك يدخل يواجه في الضباب.'
      ],
      tipsEn: [
        'Lock in your Gold Card while channeling R2 teleport so you stun on arrival.',
        'Throw Red Card on the middle minion + Q to clear waves fast before roaming.',
        'Use R1 simply to reveal enemy positions around Dragon/Baron.'
      ],
      summaryAr: 'دفع الميد بسرعة والانتقال بـ Gold Card جاهز يقلب اللينات كلها.',
      summaryEn: 'Fast wave clear into Gold Card R teleports controls the entire map.'
    }
  },
  Veigar: {
    lol: {
      titleAr: 'حجز الخصم بحافة القفص E وحصد 2 Stacks بـ Q',
      titleEn: 'Veigar Cage Edge Stun & Double-Stack Q Farming',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب Q على مينيونين ضعاف في نفس الخط عشان تاخد 2 AP Stacks من ضربة واحدة.',
        'حط حافة القفص E (Event Horizon) فوق مكان الخصم مباشرةً عشان يتثبت فوراً بدون فرصة يوقف جوه.',
        'أول ما Stun الـ E يمسك ارمِ W فورًا عشان النيزك ينزل بعد 1.2 ثانية والهدف مثبت، وبعدين Q وR على صحة ناقصة.'
      ],
      tipsEn: [
        'Line up two low-HP minions to gain double AP stacks per Q.',
        'Aim the perimeter wall of E directly onto targets for instant stuns.',
        'Hold E defensively against dashes rather than fishing carelessly.'
      ],
      summaryAr: 'تصفيف المينيونز بالـ Q وحجز الخصم بحافة E يحسم الجيم بـ AP لا نهائي.',
      summaryEn: 'Double-stacking Qs and placing E walls directly on enemies wins fights.'
    },
    wr: {
      titleAr: 'حجز الخصم بحافة القفص وحصد ستاكين بالمهارة 1',
      titleEn: 'Veigar Cage Edge Stun & Double-Stack Skill 1 Farming',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب المهارة 1 على مينيونين ضعاف في نفس الخط عشان تاخد ستاكين AP من ضربة واحدة.',
        'حط حافة القفص على طريق هروب العدو لا مركزه فوقه، واللي يلمس الحافة بيتصعق وبياكل النيزك كامل.',
        'أول ما صعقة المهارة 3 تمسك ارمِ المهارة 2 فورًا، واستنى النيزك ينقص الهدف قبل Ult عشان ضررها يزيد.'
      ],
      tipsEn: [
        'Line up two low-HP minions to gain double AP stacks per Skill 1.',
        'Place the cage edge across the enemy escape path rather than centering it over them.',
        'Cast Skill 2 the instant the Skill 3 stun lands, and wait for the meteor to chunk before Ult so its damage rises.'
      ],
      summaryAr: 'تصفيف المينيونز بالمهارة 1 وحجز الخصم بحافة القفص يحسم الجيم بـ AP لا نهائي.',
      summaryEn: 'Double-stacking Skill 1 and placing cage walls on escape paths wins fights.'
    }
  },
  Vladimir: {
    lol: {
      titleAr: 'شحن E جوه البركة وFlash بالـ Crimson Rush',
      titleEn: 'E Charge Inside Pool & Crimson Rush Flash',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اشحن E الأول وبعدها ادخل W أثناء الشحن واطلق E وانت جوه البركة، إطلاقها مش بيلغي البركة.',
        'ابنِ نقطتي Crimson Rush على المينيونز وادخل بالـ Q المعززة على البطل قبل انتهاء نافذة 2.5 ثانية.',
        'حط R قبل ضررك وضرر فريقك عشان زيادة 10% تشمل الكومبو كله، ومتصرفش W للبوك في الخط.'
      ],
      tipsEn: [
        'Charge E first, enter W while charging and release E inside the pool, releasing does not cancel the pool.',
        'Build both Crimson Rush points on minions and step in with empowered Q on the champion before the 2.5 second window ends.',
        'Place R before your damage and your team damage so the 10% covers the whole combo, and never spend W to poke in lane.'
      ],
      summaryAr: 'شحن E جوه البركة ودخول بالمعززة في نافذتها وR قبل الضرر كله.',
      summaryEn: 'Charge E inside the pool, enter with the empowered cast in its window, and R before all the damage.'
    },
    wr: {
      titleAr: 'شحن المهارة 3 جوه البركة وPhase Rush بالمعززة',
      titleEn: 'Skill 3 Charge Inside Pool & Empowered Phase Rush',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اشحن المهارة 3 الأول وبعدها ادخل بالمهارة 2 واطلق الشحنة وانت جوه البركة، إطلاقها مش بيلغي البركة.',
        'ابنِ ستاكي المهارة 1 على التوابع وادخل بالمعززة على البطل قبل انتهاء نافذة Crimson Rush.',
        'حط Ult أولًا على التجمع وبعدها انفجر قبل انتهاء الأربع ثواني، ضررك أثناء الإصابة بيزود انفجارها وعلاجها.'
      ],
      tipsEn: [
        'Charge Skill 3 first, enter Skill 2 while charging and release the charge inside the pool, releasing does not cancel the pool.',
        'Build both Skill 1 stacks on minions and step in with the empowered cast on the champion before the Crimson Rush window ends.',
        'Place Ult first on the clump then burst before the four seconds end, your damage during the infection raises its burst and healing.'
      ],
      summaryAr: 'شحن المهارة 3 جوه البركة ودخول بالمعززة في نافذتها وUlt قبل الانفجار كله.',
      summaryEn: 'Charge Skill 3 inside the pool, enter with the empowered cast in its window, and Ult before the whole burst.'
    }
  },
  Kassadin: {
    lol: {
      titleAr: 'شحن 4 ستاكات R قبل الدخول وتريكة R-Flash',
      titleEn: 'Kassadin R-Flash Burst & W Auto-Reset',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضرب R1 و R2 في الضباب قبل الفايت عشان تدخل على الخصم بأعلى ضرر (800-Mana Riftwalk) على طول.',
        'استخدم R ثم Flash في نهاية الأنيميشن لنقل ضرر الـ R لمدى أطول ومفاجأة الرامي.',
        'استخدم W مباشرةً بعد الضربة العادية (AA-W) لإلغاء الأنيميشن واسترجاع المانا بسرعة.'
      ],
      tipsEn: [
        'Pre-stack R twice in Fog of War before blinking onto squishies.',
        'R-Flash extends Riftwalk damage onto unsuspecting carries.',
        'Use AA-W as an auto-reset to burst and restore mana immediately.'
      ],
      summaryAr: 'اللعب الهادئ قبل Level 6 ثم التحول لوحش بالـ R-Flash بعد Level 11/16.',
      summaryEn: 'Surviving pre-6 and exploding fights with stacked R-Flash spikes.'
    }
  },
  Talon: {
    lol: {
      titleAr: 'كومبو الـ Flower السريع W-Q-R-AA لتفجير Passive',
      titleEn: 'Talon Flower Combo (W-Q-R-AA) & Wall Roams',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'كومبو الـ Flower: W1 → Q → اضغط R وأنت طاير بالـ Q → AA لتفجير الـ Passive والنزيف في نصف ثانية.',
        'ادفع الميد بـ W على الموجة كلها وانزل البوت أو التوب فوق الجدران بالـ E (Assassin’s Path).',
        'استخدم Melee Q من قريب جداً عشان تضرب ضربة Critical مضاعفة.'
      ],
      tipsEn: [
        'Flower combo: W → Q → R mid-Q dash → AA to proc Passive bleed in 0.5s.',
        'Shove Mid with W and parkour over walls with E to punish side lanes.',
        'Use melee-range Q whenever possible for the guaranteed crit.'
      ],
      summaryAr: 'دفع الموجات بالـ W والقفز فوق الجدران لصيد اللينات التانية يصنع Snowball سريع.',
      summaryEn: 'Fast W wave clear into E wall-hops creates relentless map pressure.'
    }
  },
  Qiyana: {
    lol: {
      titleAr: 'استغلال عنصر العشب للاختفاء وكمبو E-Q-W-Q',
      titleEn: 'Qiyana Grass Q Stealth & R Wall-Stun Combo',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'خد عنصر العشب في التيم فايت واضرب Q عشان تختفي جوه السحابة لحد ما ترجع انتظارك، وW أثناءها ما بيكسرش الاختفاء.',
        'لما تعمل E على الخصم اضرب Q أثناء الداش؛ بتتصوب تلقائيًا بس لو الهدف قريب جدًا عند نهاية الداش.',
        'وجّه R بحيث الموجة تعدي على نهر أو عشب أو توصل لحدود جدار جنب الأعداء، مش في المفتوح.'
      ],
      tipsEn: [
        'Grab the brush element in teamfights and cast Q to stay invisible in the trail until cooldowns return; W does not break the stealth.',
        'Cast Q during the E dash; it only auto-aims if the target is very close at the end of the dash.',
        'Angle R so the wave crosses river or brush, or reaches wall edges beside the enemies, not into open ground.'
      ],
      summaryAr: 'الربط بين Grass Q وكمبو E-Q التلقائي وR الجدران يحسم التيم فايت.',
      summaryEn: 'Grass stealth resets and auto-aimed E-Q into R stuns make Qiyana lethal.'
    }
  },
  Kindred: {
    lol: {
      titleAr: 'قراءة علامات الـ Marks والقفز فوق الجدران الصغيرة بـ Q',
      titleEn: 'Kindred Mark Tracking & Q Wall-Hop Kiting',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'احفظ جدول العلامات: أول علامة في الجنجل بتظهر على Scuttle (3:30)، وبعد 4 علامات بتزيد مدى هجومك.',
        'تقدر تنط بالـ Q فوق أغلب الجدران الرفيعة في النهر والبيز للـ Kite والهروب.',
        'ارمِ E على الهدف قبل ما يخلص R (Lamb’s Respite) بـ 1 ثانية عشان تنزل الضربة التالتة أول ما الحماية تنتهي.'
      ],
      tipsEn: [
        'Track Mark spawn tiers (0: Scuttles, 1-3: Raptors/Gromp/Krugs) to path efficiently.',
        'Use Q over thin jungle and pit walls to kite melee bruisers.',
        'Stack 2 hits of E inside R, then land the 3rd-hit execute right as R ends.'
      ],
      summaryAr: 'تجهيز الضربة التالتة من E لنهاية R والقفز فوق الجدران يفوز بكل القتالات.',
      summaryEn: 'Timing E execute as R expires and hopping thin walls wins duels.'
    }
  },
  Nidalee: {
    lol: {
      titleAr: 'إعادة ضبط الـ Pounce بالصيد ووضع الفخاخ للكامبات',
      titleEn: 'Nidalee Spear-Mark Reset & Jungle Trap Tempo',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضرب الرمح Q من الضباب أو بعد ما خصمك يدخل في الـ CC عشان تضمن العلامة وتقز بالـ Cougar W بمدى مضاعف.',
        'تقدر تضغط E (العلاج) على نفسك قبل القتال عشان تكسب Attack Speed عالي وتسرّع الضربات.',
        'اعمل Animation Cancel بين التحول للقطة وW-E-Q في ثانية واحدة.'
      ],
      tipsEn: [
        'Throw Q from Fog of War or off ally CC to unlock long-range Cougar W pounce.',
        'Cast Human E on yourself for an instant Attack Speed buff in duels.',
        'Weave Cougar W-E-Q smoothly as soon as your Hunt mark lands.'
      ],
      summaryAr: 'الرمح من الضباب والسرعة في الكومبو المزدوج يصنعان هيمنة مبكرة.',
      summaryEn: 'Fog spears into instant Cougar execute combos snowball the early jungle.'
    }
  },
  Diana: {
    lol: {
      titleAr: 'إعادة شحن E بـ Q-E وكمبو E-R-Zhonya',
      titleEn: 'Diana Q-E Reset & R-Zhonya Teamfight Engage',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اضرب Q أولاً (Moonlight) ثم E عشان الـ E تتصفر وتفضل معاك E تانية للحاق أو الخروج.',
        'اضرب الضربتين العاديتين الأول قبل الدخول عشان التالتة تفجر الـ Passive AoE فوراً.',
        'في التيم فايت: Q → E وسط الفريق → R + Zhonya’s Hourglass قبل ما ينزلك الـ Moonfall.'
      ],
      tipsEn: [
        'Always land Q before E to reset Lunar Rush for a second dash.',
        'Prep 2 basic attacks on minions before dashing in for an instant Passive cleave.',
        'Engage with Q → E → R and press Zhonya’s Hourglass to survive enemy focus.'
      ],
      summaryAr: 'الـ E المزدوجة من Q ودخول R + Zhonya يقلب التيم فايت فوراً.',
      summaryEn: 'Moonlight E resets and R into Zhonya’s Hourglass win every teamfight.'
    }
  },
  Warwick: {
    lol: {
      titleAr: 'التفاف Q المطولة وخوف E قبل R',
      titleEn: 'Held-Q Swing & E Fear Before R',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضغط Q مطولًا ضد اللي عنده داش أو Flash عشان تلتف وراه وتتبعه، وسريعًا للعضة والعلاج بس.',
        'فعّل E قبل R وانت داخل وسطهم؛ الخوف بيشتغل حوالين هدف القمع وتقليل الضرر مبيخلصش بدري.',
        'استنى خوف E يمسك الهدف قبل R من قريب، كده القمع مضمون ومدة التثبيت الكلية أطول.'
      ],
      tipsEn: [
        'Hold Q against a dash or Flash to swing behind and follow them; tap it for quick damage and healing.',
        'Activate E before R when diving in; the fear fires around the suppressed target and the reduction does not end early.',
        'Wait for the E fear to land before close-range R, making suppression guaranteed and total lockdown longer.'
      ],
      summaryAr: 'التفاف ورا الهارب وخوف يثبته قبل القمع هو قلب وارويك.',
      summaryEn: 'Swinging behind runners and fearing them before suppression is Warwick at his core.'
    },
    wr: {
      titleAr: 'التفاف المهارة 1 وخوف المهارة 3 والضربة المقواة',
      titleEn: 'Skill 1 Swing, Skill 3 Fear & Empowered Attack',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضغط المهارة 1 مطولًا ضد اللي عنده داش أو Flash عشان تلتف وراه وتتبعه، وسريعًا للعضة والعلاج بس.',
        'فعّل المهارة 2 قبل قتال الأبطال، مينفعش تفعيلها أثناء قتالهم، وسرعتها بتطول قفزة Ult.',
        'بعد قفزة Ult لازم ضربتك المقواة تصيب بطل خلال 2.5 ثانية عشان القمع يحصل، والخوف بعد ثانية من المهارة 3 مبيوقفش تقليل الضرر.'
      ],
      tipsEn: [
        'Hold Skill 1 against a dash or Flash to swing behind and follow them; tap it for quick damage and healing.',
        'Activate Skill 2 before champion combat, it cannot activate during it, and its speed lengthens the Ult leap.',
        'After the Ult leap the empowered attack must hit a champion within 2.5 seconds for suppression, and the Skill 3 fear after 1 second does not stop the reduction.'
      ],
      summaryAr: 'التفاف ورا الهارب وخوف من غير خسارة تقليل الضرر وضربة مقواة في وقتها.',
      summaryEn: 'Swing behind runners, fear without losing reduction, and land the empowered attack on time.'
    }
  },
  Vi: {
    lol: {
      titleAr: 'تريكة Q-Flash المفاجئة وعزل الرامي بـ R',
      titleEn: 'Vi Q-Flash Unavoidable Engage & E Auto-Reset',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اشحن Q واضغط Flash في وسط أو نهاية الـ Dash عشان توصل لأي هدف بعيد قبل ما يلحق يتفادى.',
        'اضرب AA → Q → AA → E لتفجير دروع الـ Passive والـ Denting Blows في ثانية واحدة.',
        'استخدم R (Cease and Desist) على أخطر Carry في تيم الخصم — ما يقدرش أي CC يوقفك أثناء الـ R.'
      ],
      tipsEn: [
        'Charge Q and Flash mid-dash to extend engage range unpredictably.',
        'Chain AA → Q → AA → E for instant Denting Blows armor shred.',
        'Save R to lock down the primary enemy carry cleanly.'
      ],
      summaryAr: 'كومبو Q-Flash مع عزل الرامي بالـ R يضمن اصطياد أهم هدف في الخصم.',
      summaryEn: 'Q-Flash surprises into unstoppable R lockdowns win teamfights.'
    }
  },
  JarvanIV: {
    lol: {
      titleAr: 'كومبو E-Q-Flash وتبديل زاوية الـ Flag',
      titleEn: 'Jarvan IV E-Q-Flash Knock-Up & Ult Trap',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'نفّذ E → Q ثم اضغط Flash لحظة ما جسمك يوصل للعلم (Flag) لتنقل الـ Knock-up لمسافة بعيدة أو زاوية تانية.',
        'تقدر تضغط R تانية لقفل الجدار (Collapse) فوراً لو عايز تفتح الطريق لحلفائك.',
        'اضرب أول ضربة عادية (Passive) على كل بطل جديد لخصم نسبة من صحته الحالية.'
      ],
      tipsEn: [
        'Flash during the end of your E-Q dash to redirect the knock-up onto distant carries.',
        'Recast R to drop the terrain wall early if allies get trapped.',
        'Apply your Passive auto once per target in skirmishes for max %HP damage.'
      ],
      summaryAr: 'تريكة E-Q-Flash تعطي Jarvan أبعد وأسرع Engage في الجنجل.',
      summaryEn: 'E-Q-Flash redirects give Jarvan unmatched engage reach.'
    }
  },
  Zac: {
    lol: {
      titleAr: 'إخفاء القفزة الطويلة وصدم البطل بجندي قريب',
      titleEn: 'Hidden Long Leap and Slamming a Champion into a Minion',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'امسك البطل بالمهارة الأولى، ثم اضرب ضربة عادية على جندي أو وحش أو بطل آخر مختلف لتصدمهما ببعضهما. وردة الرؤية والبرج لا يصلحان هدفًا ثانيًا.',
        'اشحن القفزة الطويلة من خلف جدار أو من مكان مخفي، فيرى العدو ظل الهبوط متأخرًا ولا يجد وقتًا للهرب.',
        'امشِ على القطع الساقطة أثناء القتال والقفزات الأخيرة، فكل قطعة علاج ونقص في انتظار مهارة الانفجار.'
      ],
      tipsEn: [
        'Grab the champion with Q, then basic attack a minion, a monster, or a different champion to slam them together. A ward or a turret does not work as the second target.',
        'Charge the long leap from behind a wall or from hiding, so enemies see the landing shadow too late to escape.',
        'Walk over the fallen chunks during the fight and the ultimate bounces: every chunk is healing and a shorter W cooldown.'
      ],
      summaryAr: 'صدم البطل بجندي قريب والقفز من خلف الجدران هما قلب لعب زاك.',
      summaryEn: 'Slamming a champion into a nearby minion and leaping from behind walls are the heart of Zac.'
    }
  },
  Nilah: {
    lol: {
      titleAr: 'تحويل W للحلفاء والـ E-Q-R الجماعي',
      titleEn: 'Nilah Shared W Dodge & E-Q-R Teamfight Pull',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'فعّل W (Jubilant Veil) ثم المس السبورت أو الجنجلر بالـ E عشان تديه نفس الحصانة ضد الضربات العادية!',
        'استغل Passive زيادة الـ XP في البوت لين عشان توصل Level 2 و Level 6 قبل خصمك دايماً.',
        'استخدم E-Q مع بعض ثم R (Apotheosis) لسحب الفريق كله في نقطة واحدة وعلاج نفسك وحلفائك.'
      ],
      tipsEn: [
        'Activate W and dash through an ally to share auto-attack immunity with them.',
        'Abuse your passive bonus XP to hit Level 2 and 6 before enemy botlane.',
        'Dash in with E-Q and pull enemies together with R for massive healing.'
      ],
      summaryAr: 'سبق المستوى السادس وحصانة W المشتركة مع R الجماعي يحسمون البوت لين.',
      summaryEn: 'Level-6 XP leads and shared W dodge into R pulls carry botlane.'
    }
  },
  Zed: {
    lol: {
      titleAr: 'بطء الظل قبل النجمتين وثلاث نجوم على العلامة',
      titleEn: 'Shadow Slow into Double Shuriken and Triple Shuriken Mark',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'العب بالظل ثم ضربة الظل ثم النجوم حين يكون الظل بجانب الهدف: بطء ضربة الظل يجعل النجمتين أسهل، وإصابتهما الهدف نفسه تعيد إليك الطاقة.',
        'ضع الظل في زاوية هروب أو زاوية نجمة ثالثة قبل علامة الموت أو بعدها مباشرة، وتذكّر أن كل ظل يتبدل مرة واحدة وأن التبديل يغير مكان أمانك.',
        'المس أكثر من بطل بضربة الظل التي منك أنت في القتال الطويل، فكل إصابة تنقص انتظار الظل الحي 3 ثواني وترجع ظلالك أسرع.'
      ],
      tipsEn: [
        'Play Living Shadow, then Shadow Slash, then Razor Shuriken when your shadow is beside the target: the shadow slow makes both shurikens easy, and hitting the same target with both restores energy.',
        'Place Living Shadow on an escape angle or a third-shuriken angle right before or after Death Mark, and remember each shadow swaps only once and the swap moves your safe spot.',
        'Touch several champions with your own Shadow Slash in a long fight: each hit cuts 3 seconds off Living Shadow\'s cooldown and brings your shadows back faster.'
      ],
      summaryAr: 'البطء من الظل أولًا يجعل النجمتين مضمونتين، وثلاث نجوم داخل العلامة هي قتلك الكامل.',
      summaryEn: 'Slow from the shadow first makes both shurikens land, and three shurikens inside the mark are your full kill.'
    },
    wr: {
      titleAr: 'بطء الظل قبل النجمتين وثلاث نجوم على العلامة',
      titleEn: 'Shadow Slow into Double Shuriken and Triple Shuriken Mark',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'في المسار: الظل الحي ثم ضربة الظل للإبطاء ثم النجوم من زاويتين، وإصابة النجمتين الهدف نفسه تعيد إليك الطاقة.',
        'لأقصى ضرر: علامة الموت ثم الظل الحي لظل إضافي ثم ضربة الظل والنجوم، فتصل ثلاث نجوم إن اصطفت الزوايا على الهدف.',
        'للأمان: ضع ظل الظل الحي بعيدًا قبل علامة الموت ثم بدّل إليه بعد وضع العلامة أو لتفادي مهارة، وانتبه لبقائه 4.5 ثانية فقط.'
      ],
      tipsEn: [
        'In lane: Living Shadow, then Shadow Slash to slow, then Razor Shuriken from two angles, and hitting the same target with both shurikens restores energy.',
        'For maximum damage: Death Mark, then Living Shadow for an extra shadow, then Shadow Slash and Razor Shuriken, so three shurikens land if the angles line up.',
        'For safety: place your Living Shadow far away before Death Mark, then swap to it after applying the mark or to dodge a skill, and remember it lasts only 4.5 seconds.'
      ],
      summaryAr: 'البطء من الظل أولًا يجعل النجمتين مضمونتين، وثلاث نجوم داخل العلامة هي قتلك الكامل.',
      summaryEn: 'Slow from the shadow first makes both shurikens land, and three shurikens inside the mark are your full kill.'
    }
  },
  Zeri: {
    lol: {
      titleAr: 'ليزر الجدار والشحن الزائد والطلقات المخترقة',
      titleEn: 'Wall Laser, Overcharge and Piercing Rounds',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'أطلق الليزر على جدار خلف الخصم وصوّب على مكان هروبه، فالليزر يتأخر 0.85 ثانية ثم يبطئ ويضرب ضربة حرجة.',
        'افتح المهارة الخارقة حين تصيب موجتها بطلا وواصل إصابة الأبطال، فسرعتك تتكدس وحالتك تستمر.',
        'اندفع بزاوية على جدار سميك لتنزلق طوله، ثم أطلق نارك المخترق عبر الخط الأمامي 5 ثواني.'
      ],
      tipsEn: [
        'Fire the laser at a wall behind the enemy and aim at their escape path; it waits 0.85 seconds, then slows and crits.',
        'Open your ultimate when its nova hits a champion and keep hitting champions, so your speed stacks and the state continues.',
        'Dash at an angle into a thick wall to grind its length, then fire piercing Burst Fire through the front line for 5 seconds.'
      ],
      summaryAr: 'ليزر الجدار أولا، ثم شحن زائد يصيب بطلا، وطلقات مخترقة من زاوية آمنة.',
      summaryEn: 'Wall laser first, then an Overcharge that hits a champion, and piercing rounds from a safe angle.'
    },
    wr: {
      titleAr: 'ليزر الجدار والشحن الزائد والهجمات المخترقة',
      titleEn: 'Wall Laser, Overcharge and Piercing Attacks',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'أصب جدارا بالمهارة الثانية من جانب المسار لتحصل على ليزر أطول وإبطاء يسهل هجماتك والمهارة الأولى.',
        'افتح المهارة الخارقة حين تصيب موجتها بطلا وواصل ضرب الأبطال لتمديد شحنك وتكديس سرعتك.',
        'اندفع بالمهارة الثالثة فوق جدار ثم اضرب بهجماتك الثلاث المخترقة عبر الخط الأمامي.'
      ],
      tipsEn: [
        'Hit a lane-side wall with ability 2 for a longer laser and a slow that sets up your attacks and ability 1.',
        'Open your ultimate when its nova hits a champion and keep hitting champions to extend Overcharge and stack speed.',
        'Dash with ability 3 over a wall, then fire your 3 piercing attacks through the front line.'
      ],
      summaryAr: 'ليزر الجدار أولا، ثم شحن زائد يصيب بطلا، وهجمات مخترقة من زاوية آمنة.',
      summaryEn: 'Wall laser first, then an Overcharge that hits a champion, and piercing attacks from a safe angle.'
    }
  },
  Ziggs: {
    lol: {
      titleAr: 'الألغام أولا والعبوة للنجاة أو الهدم',
      titleEn: 'Mines First, Satchel to Survive or Demolish',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ضع حقل الألغام على طريق هروب الخصم أولا، ثم ارم القنبلة المرتدة على المبطأ فتصبح إصابتها شبه مضمونة.',
        'قف على جهة هروبك من العبوة قبل تفجيرها لتعبر جدارا أو تبتعد عن الغائص، فالوقوف فوق المركز يدفعك إلى أعلى.',
        'دوّر الفتيل القصير على البرج بين المهارات، فإذا دخل حد التفجير ضع العبوة عليه من مدى آمن.'
      ],
      tipsEn: [
        'Lay Minefield on the enemy escape path first, then throw Bouncing Bomb at the slowed target so it nearly always lands.',
        'Stand on your escape side of the satchel before detonating to cross a wall or leave a diver; dead center launches you upward.',
        'Cycle Short Fuse on the turret between abilities, and when it enters demolition range place the satchel from safety.'
      ],
      summaryAr: 'ألغام تغلق الطريق، وقنبلة تصيب المبطأ، وعبوة محفوظة للنجاة أو هدم البرج.',
      summaryEn: 'Mines close the path, the bomb hits the slowed target, and the satchel stays for survival or demolition.'
    },
    wr: {
      titleAr: 'القنبلة المعززة والألغام والعبوة للإنهاء',
      titleEn: 'Empowered Bomb, Mines and Satchel Finish',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اصرف تعزيز الفتيل القصير على مهارة أولى مصيبة أو على برج، فهجومك الأساسي عادي بلا تعزيز هنا.',
        'ضع المهارة الثالثة في طريق العدو ثم المهارة الأولى أثناء الإبطاء، وادفع الغائص بالثانية داخل الألغام.',
        'حاصر البرج بمهاراتك فكلها تضره، واحتفظ بالعبوة لإنهائه عند حد التفجير أو للقفز إلى الخلف.'
      ],
      tipsEn: [
        'Spend Short Fuse empowerment on a guaranteed ability 1 hit or a turret; your basic attack is plain here.',
        'Place ability 3 in the enemy path, then ability 1 during the slow, and knock the diver into mines with ability 2.',
        'Siege the turret with abilities because they all damage it, and save the satchel to finish it or jump back.'
      ],
      summaryAr: 'تعزيز يصيب، وألغام تبطئ، وعبوة تنهي البرج أو تنجيك.',
      summaryEn: 'Empowerment lands, mines slow, and the satchel finishes the turret or saves you.'
    }
  },
  Zilean: {
    lol: {
      titleAr: 'الإبطاء أولا والقنبلتان على الوحدة نفسها',
      titleEn: 'Slow First, Both Bombs on the Same Unit',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'أبطئ الهدف الحر أولا ثم قنبلة ورجوع وقنبلة على الوحدة نفسها، فالثانية وحدها تصنع الصعق.',
        'ضع القنبلتين على حليف مقاتل داخل وسط العدو فيحدث الصعق حوله بدل مطاردة بطل سريع.',
        'لا تنتظر آخر لحظة دائما في البعث، فالانفجار المفاجئ أو التحكم عليك يضيعانه.'
      ],
      tipsEn: [
        'Slow a free target first, then bomb, Rewind, bomb on the same unit; only the second creates the stun.',
        'Put both bombs on your melee ally inside the enemy team so the stun happens around them instead of chasing a fast champion.',
        'Do not always wait for the last instant to revive; sudden burst or crowd control on you wastes it.'
      ],
      summaryAr: 'إبطاء يثبت الهدف، وقنبلتان على وحدة واحدة تصعقان، وبعث في وقته ينقذ الحامل.',
      summaryEn: 'Slow holds the target, two bombs on one unit stun, and a timed revive saves the carry.'
    },
    wr: {
      titleAr: 'الحقل أولا والدرع للأقرب والبعث قبل الموت',
      titleEn: 'Field First, Shield to the Nearest, Revive Before Death',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ضع الحقل في طريق الهروب ثم قنبلتين على الهدف نفسه، واحتفظ بالشحنتين للصعق لا للموجة.',
        'قف بحيث يكون حاملك أقرب حليف قبل الدرع والسرعة، فهما تلقائيان للأقرب ولا يوجهان يدويا.',
        'ضع البعث قبل الضرر القاتل مباشرة، وأخر الحقل قليلا على مكان العودة لأنه أقصر من مدة البعث.'
      ],
      tipsEn: [
        'Place the field in the escape path, then two bombs on the same target, and hold both charges for the stun, not the wave.',
        'Stand so your carry is the nearest ally before shield and speed; they are automatic for the nearest and not aimed.',
        'Place revive right before lethal damage, and delay the field slightly on the return spot because it is shorter than the resurrection.'
      ],
      summaryAr: 'حقل يبطئ، وقنبلتان تصعقان، ودرع يصل للحامل، وبعث يحمي نهوضه.',
      summaryEn: 'Field slows, two bombs stun, shield reaches the carry, and revive protects the stand-up.'
    }
  },
  Zoe: {
    lol: {
      titleAr: 'نوم عبر جدار ونجمة أطول ما يمكن',
      titleEn: 'Wall Sleep and the Longest Star',
      level: 'متوسط', levelEn: 'Intermediate',
      tipsAr: ['أطلق فقاعة النوم عبر جدار من الضباب فتطول بعد التضاريس وتصل من زاوية لا ينتظرها الهدف.','لا توقظ النائم بضربة ضعيفة، بل اجعل نجمة طويلة أول ضرر حتى تأخذ مكافأة الضرر الحقيقي كاملة حتى حدها.','ارم النجمة خلفك ثم اقفز بالبوابة وأعد توجيهها، ومكان عودتك خلف جدار أو بجانب فريقك لا مكشوفا لتحكم.'],
      tipsEn: ['Fire Sleepy Trouble Bubble through a wall from fog so it travels farther from an unexpected angle.','Never wake the sleeper weakly; make a long star first damage for the full true-damage bonus up to its cap.','Throw the star behind you, portal forward and redirect it, keeping your return behind terrain or beside your team.'],
      summaryAr: 'نوم مخفي، ونجمة أطول ما يمكن أول ضرر، وبوابة زاوية لا هروب.',
      summaryEn: 'Hidden sleep, longest star as first damage, and a portal angle that is not an escape.'
    },
    wr: {
      titleAr: 'فقاعة عبر جدار ونجمة لا توقظ بضعف',
      titleEn: 'Wall Bubble and No Weak Wake-Up',
      level: 'متوسط', levelEn: 'Intermediate',
      tipsAr: ['ارم المهارة الثالثة عبر جدار لمدى أطول، وانتبه أن النوم هنا ثانيتان ولا ينقص مقاومة الهدف السحرية.','جهز المهارة الأولى خلفك وأعد توجيهها على النائم أول ضرر، ولا تضرب ضربة أساسية قبلها.','المهارة الخارقة زاوية ثانية واحدة ثم عودة معروفة وعجز لحظي، فلا تقفز من مكان ينتظره تحكم.'],
      tipsEn: ['Throw Skill 3 through a wall for range, noting sleep is 2 seconds here with no magic-resist shred.','Prepare Skill 1 behind you and redirect it onto the sleeper as first damage, with no basic attack before it.','Ultimate is a 1 second angle with a known return and brief lockout, so never jump where control waits.'],
      summaryAr: 'نوم ثانيتين عبر جدار، ونجمة طويلة أول ضرر، وعودة محمية.',
      summaryEn: 'Two-second wall sleep, long star first, and a protected return.'
    }
  },
};
