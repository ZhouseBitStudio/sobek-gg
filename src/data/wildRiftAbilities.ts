// Generated from the official Wild Rift champion pages (ar-ae + en-us) on 2026-12-16.
// Re-run: npm run fetch:wr-abilities  |  Then: npm run baseline:content
// Do not hand-edit the profile map; edit the generator instead.

export interface WildRiftSkill {
  slot: 'Passive' | '1' | '2' | '3' | '4';
  nameEn: string;
  nameAr: string;
  descAr: string;
  descEn: string;
  icon?: string;
}

export interface WildRiftChampProfile {
  wrDiffAr: string;
  wrDiffEn: string;
  skills: WildRiftSkill[];
}

const WR_SLUG_MAP: Record<string, string> = {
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
};

export function getWildRiftOfficialUrl(championId: string): string {
  const slug = WR_SLUG_MAP[championId] || championId.toLowerCase().replace(/[^a-z0-9-]/g, '');
  return `https://wildrift.leagueoflegends.com/en-us/champions/${slug}/`;
}

export const WILD_RIFT_PROFILES: Record<string, WildRiftChampProfile> = {
  "Aatrox": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DEATHBRINGER STANCE",
        "nameAr": "وضعية حامل الموت",
        "descAr": "من آنٍ لآخر، يلحق هجوم آتروكس الأساسي التالي ضررًا ماديًا إضافيًا ويعالجه بناءً على الحد الأقصى لصحة الهدف.",
        "descEn": "Periodically, Aatrox's next basic attack deals bonus physical damage and heals him, based on the target's max health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/a7f384dadc3eb5a196e91048e7a9f108d9dc685d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "THE DARKIN BLADE",
        "nameAr": "نصل الداركن",
        "descAr": "يضرب آتروكس بسيفه الضخم الأرض، فيلحق الضرر المادي. يمكنه الضرب به ثلاث مرات، حيث يحدث منطقة تأثير مختلفة مع كل ضربة.",
        "descEn": "Aatrox slams his greatsword down, dealing physical damage. He can swing three times, each with a different area of effect.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/5a5482291b30b1cab8e721dd04006e5a67c81110-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "INFERNAL CHAINS",
        "nameAr": "القيود الجهنمية",
        "descAr": "يضرب آتروكس الأرض، فيلحق الضرر بأول عدو يصيبه. يجب على الأبطال والوحوش الكبيرة مغادرة منطقة الصدمة بسرعة، وإلا فسيتم سحبهم إلى المركز ويتلقون الضرر من جديد.",
        "descEn": "Aatrox smashes the ground, dealing damage to the first enemy hit. Champions and large monsters have to leave the impact area quickly or they will be dragged to the center and take the damage again.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/82ded8da08dc89afc01bd783195e328725c4c599-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "UMBRAL DASH",
        "nameAr": "اندفاع الظل",
        "descAr": "كتأثير كامن، يعالج آتروكس لدى إلحاق الضرر بأبطال العدو. ولدى التفعيل، يندفع باتجاه معين.",
        "descEn": "Passively, Aatrox heals when damaging enemy champions. On activation, he dashes in a direction.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/195d9b1a7baed01c84b35e86c41f772b90773d0b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "WORLD ENDER",
        "nameAr": "مدمر العالم",
        "descAr": "يطلق آتروكس العنان لشكله الشيطاني، فيوقع الخوف في أتباع العدو في الجوار ويكسب ضرر الهجوم وعلاجًا أكبر وسرعة حركة. وإن حقق إطاحة، يتم تمديد هذا التأثير.",
        "descEn": "Aatrox unleashes his demonic form, fearing nearby enemy minions and gaining attack damage, increased healing, and Move Speed. If he gets a takedown, this effect is extended.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d856f3fef116a61f23a7303928bb70950395bbd7-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Ahri": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Essence Theft",
        "nameAr": "سرقة الجوهر",
        "descAr": "في كل مرة تصيب آري فيها هدفًا بتعويذتها، تكسب تكدسًا من سرقة الجوهر. وعندما يكون لديها تكدسات كافية، يمكن لتعويذتها التالية التي تصيب عدوًا أن تشفيها.",
        "descEn": "Whenever Ahri hits a target with a spell, she gains a stack of Essence Theft. When she has enough stacks, her next spell that hits an enemy also heals her.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e7995a2cb142c475d81e538a5178c29a763659de-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Orb of Deception",
        "nameAr": "بلورة الخداع",
        "descAr": "ترمي آري كرتها ثم تسحبها لتعود إليها فتلحق ضرر السحر في طريق خروجها والضرر الحقيقي في طريق عودتها.",
        "descEn": "Ahri sends out and pulls back her orb, dealing magic damage on the way out and true damage on the way back.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1c89cb84cf5504ccf930611c68a6e077d1a64ecf-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Fox-Fire",
        "nameAr": "لهب الثعلب",
        "descAr": "تحصل آري على دفقة وجيزة من سرعة الحركة وتطلق ثلاثة ألسنة لهب ثعلب، تثبت على الأهداف المحيطة وتهاجمها.",
        "descEn": "Ahri gains a brief burst of movement speed and releases three fox-fires, that lock onto and attack nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/04bd0ccb6ab36374422ba68ed04a96bb72047773-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Charm",
        "nameAr": "سحر",
        "descAr": "ترمي آري قبلة تلحق الضرر وتسحر عدوًا تصادفه، وتوقف بشكل فوري قدرات الحركة وتجعله يمشي باتجاهها دون إلحاق الأذى، كما يتلقى الهدف ضررًا إضافيًا من آري بشكل مؤقت.",
        "descEn": "Ahri blows a kiss that damages and charms an enemy it encounters, instantly stopping movement abilities and causing them to walk harmlessly towards her. The target temporarily takes increased damage from Ahri.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/01f4f879d256a69cbdaa7da4a90a0b02bed1f4e1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Spirit Rush",
        "nameAr": "اندفاع الروح",
        "descAr": "تندفع آري إلى الأمام وتطلق صواعق جوهر فتلحق الضرر بالأعداء المحيطين. ويمكن إلقاء تعويذة اندفاع الروح حتى ثلاث مرات قبل أن تدخل ضمن فترة التبريد.",
        "descEn": "Ahri dashes forward and fires essence bolts, damaging nearby enemies. Spirit Rush can be cast up to three times before going on cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/89d14ca6cc3e402726d4710f169297aba0e5af3a-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Akali": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ASSASSIN'S MARK",
        "nameAr": "علامة القاتل",
        "descAr": "يؤدي إلحاق ضرر التعويذة ببطل إلى تكوين حلقة طاقة حوله. يتكفل الخروج من تلك الحلقة بتعزيز هجوم أكالي التلقائي التالي مع مزيد من المدى والضرر.",
        "descEn": "Dealing spell damage to a champion creates a ring of energy around them. Exiting that ring empowers Akali's next autoattack with bonus range and damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/491bce87a1f9bc04bf4754991a79cdde1f01066d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "FIVE POINT STRIKE",
        "nameAr": "ضربة الخمس نقاط",
        "descAr": "ترمي أكالي خمسة خناجر كوناي، فتلحق الضرر حسب زيادة ضرر الهجوم وقوة القدرة لديها، كما تبطئ بأقصى مدى.",
        "descEn": "Akali throws out five kunai, dealing damage based on her bonus Attack Damage and Ability Power and slowing at maximum range.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/286a6c42f27ce255ef22f37061b27e5090451575-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "TWILIGHT SHROUD",
        "nameAr": "ستار الغسق",
        "descAr": "تلقي أكالي غطاءً من الدخان وتكسب لفترة وجيزة سرعة الحركة وتستعيد الطاقة. أثناء التواجد ضمن الستار، تصبح أكالي غير مرئية. يؤدي الهجوم أو استخدام القدرات إلى الكشف عنها لفترة وجيزة.",
        "descEn": "Akali drops a cover of smoke and briefly gains Movement Speed and restores Energy. While inside the shroud, Akali becomes invisible. Attacking or using abilities will briefly reveal her.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/ed64a69d9009c479d96e54004b9a7febccda7b74-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SHURIKEN FLIP",
        "nameAr": "شقلبة الشوريكن",
        "descAr": "تتشقلب أكالي إلى الخلف وتطلق نجمة شوريكن إلى الأمام، فتلحق ضرر السحر. يتم وسم أول عدو أو سحابة دخان تصيبها. تؤدي إعادة الإلقاء إلى الاندفاع باتجاه الهدف الموسوم، مما يلحق ضررًا إضافيًا.",
        "descEn": "Akali flips backward and fires a shuriken forward, dealing magic damage. The first enemy or smoke cloud hit is marked. Re-casting dashes to the marked target, dealing additional damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/4567127fda739f1e95e1ff32c4285c2be284a438-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "PERFECT EXECUTION",
        "nameAr": "الإعدام المثالي",
        "descAr": "تقفز أكالي باتجاه معين، فتلحق الضرر بالأعداء الذين تضربهم. تؤدي إعادة الإلقاء إلى الاندفاع باتجاه معين، مما يؤدي إلى إعدام كل الأعداء الذين تضربهم.",
        "descEn": "Akali leaps in a direction, damaging enemies she strikes. Re-casting dashes in a direction, executing all enemies she strikes.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3fa9f9b5cf7fd0ea7f33674ec88bd2e3d20bea5d-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Akshan": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DIRTY FIGHTING",
        "nameAr": "القتال الشرس",
        "descAr": "تلحق كل ثالث إصابة بهجوم أو قدرة ضررًا ماديًا إضافيًا. كما تكسب درعًا يحميك من الضرر لفترة وجيزة ضد الأبطال.",
        "descEn": "Every third attack or ability hit deals bonus physical damages. Against champions, also gains damage shield for brief moment.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/6ad8a62a37d7221936e23ecfe219528f514ebaec-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "AVENGERANG",
        "nameAr": "البومرانغ المنتقم",
        "descAr": "كتعويذة بومرانغ تقليدية، يمكن إصابة كل عدو مرتين (مرة في الذهاب وأخرى في الإياب). ويمكن للبومرانغ أن يبلغ بعض الوحدات الموجودة بعد آخر هدف مصاب، فإذا أصاب البومرانغ هدفًا مختلفًا خلال تلك الفترة، يزداد مداه (المدى النظري غير محدود)",
        "descEn": "Like a typical boomerang spell, can hit each enemy twice (once on way out and in). Boomerang will reach some units beyond the last target hit, if it hits a different target during this it’s range will extend (theoretically range is infinite)",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e8b1e3783d5d53c598bba4ed0e67b8750c32a362-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "GOING ROGUE",
        "nameAr": "التهوّر",
        "descAr": "التأثير الكامن: يتحول الأعداء الذي يقتلون حلفاء أكشان إلى أوغاد لبضعة ثوانٍ وجيزة. ويمنح قتل أحد الأوغاد أكشان ذهبًا إضافيًا، كما يقلص مؤقت موت الحليف الذي سقط. التأثير النشط: اكسب التمويه لبضعة ثوانٍ. يتم تجديد المدة عند تواجد أكشان بالقرب من جدار أو بين الأعشاب. يكسب سرعة الحركة عند التحرك باتجاه الأوغاد.",
        "descEn": "Passive: Enemies that kill Akshan’s allies become Scoundrels for few brief seconds. Killing a Scoundrel grants Akshan bonus golds and reduces the fallen ally’s death timer. Active: Gain camouflage for a few seconds. Duration is refreshed when Akshan is near a wall or in brush. Gains movement speed when moving toward Scoundrels.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c88213821b4a1ff0f0eb1d2e1c6f3f5a60a21527-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "HEROIC SWING",
        "nameAr": "التأرجح البطولي",
        "descAr": "يطلق أكشان حبلًا يتعلق بجدار لبضعة ثوانٍ للسماح له بالتأرجح الدائري. خلال التأرجح، يصيب أكشان عدوًا قد ألحق به الضرر مؤخرًا.",
        "descEn": "Akshan fires a rope that attaches to a wall for a few seconds to allow him to swing in a circle. While swinging, Akshan shoots an enemy he has recently damaged.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/058b4d550eb2850ef08b1c5920e000a643bc3b49-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "COMEUPPANCE",
        "nameAr": "القصاص العادل",
        "descAr": "يثبت على بطل معادٍ ويبدأ بالشحن الزائد لطلقات الضباب خلال بضعة ثوانٍ.",
        "descEn": "Locks onto an enemy champion and begins overcharging Mist shots over a few seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f25d2f3fc17a73c72a2982c74c3ea5f6ee38de31-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Alistar": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Triumphant Roar",
        "nameAr": "زئير المنتصر",
        "descAr": "يشحن أليستار زئيره عبر صعق أبطال العدو أو تغيير مكانهم، أو عند موت الأعداء في الجوار. وعند شحنه الكامل، يعالج نفسه وجميع الأبطال الحلفاء في محيطه.",
        "descEn": "Alistar charges his roar by stunning or displacing enemy champions or when nearby enemies die. When fully charged he heals himself all nearby allied champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/2a233067fb7679958f9e9eee2c5a9088c05c63e2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Pulverize",
        "nameAr": "سحق",
        "descAr": "يهشم أليستار الأرض، فيلحق الضرر بالأعداء المحيطين ويرمي بهم في الهواء.",
        "descEn": "Alistar smashes the ground, dealing damage to nearby enemies and tossing them into the air.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/74f01210c43ec2e508c7c37986015a015209d8e4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Headbutt",
        "nameAr": "النطحة",
        "descAr": "يصدم أليستار هدفًا برأسه، فيلحق بالهدف الضرر ويطيح به إلى الخلف. وقد يستهدف أبراج الحماية أيضًا لإحداث ضرر إضافي.",
        "descEn": "Alistar rams a target with his head, dealing damage and knocking the target back. May also target turrets to deal bonus damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/f7ea40d65e43ad9c9c454342c444943c2d1bd1ac-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Trample",
        "nameAr": "الدهس",
        "descAr": "يدهس أليستار وحدات العدو القريبة، متجاهلًا الارتطام بالوحدات، كما يكسب تكدسات إن ألحق الضرر ببطل معاد. وعند اكتمال التكدسات، يلحق هجوم أليستار الأساسي التالي ضد بطل معاد ضرر سحر إضافيًا ويصعقه.",
        "descEn": "Alistar tramples nearby enemy units, ignoring unit collision and gaining stacks if he damages an enemy champion. At full stacks Alistar's next basic attack against an enemy champion deals additional magic damage and stuns them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/c8d7240e6038834060ae3d9f0ff78b5373698fa3-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Unbreakable Will",
        "nameAr": "إرادة لا تنكسر",
        "descAr": "يطلق أليستار زئيرًا عاليًا، فيزيل كل تأثيرات التحكم الجماعي عن نفسه، ويقلص الضررين المادي والسحري الذين تم تلقيهم طيلة المدة.",
        "descEn": "Alistar lets out a wild roar, removing all crowd control effects on himself, and reducing incoming physical and magical damage for the duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/a8ebcb93ec42ca17735c5acdce29d07d1291728f-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Ambessa": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DRAKEHOUND'S STEP",
        "nameAr": "خطوة الكلب التنيني",
        "descAr": "يؤدي إعطاء أمر حركة أو هجوم أثناء إلقاء قدرة إلى اندفاع أمبيسا مسافة قصيرة بعد إلقاء القدرة، مما يمنح الهجوم التالي مدى إضافياً، وضرراً وسرعة هجوم إضافيتين، ويستعيد الطاقة.",
        "descEn": "Entering an attack or movement command while casting an ability will cause Ambessa to dash a short distance once the ability is cast, granting her next attack bonus range, damage, and attack speed, and refunding energy.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/12cafbd0f4399269f558fe93bccd8a94a755c382-512x512.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "CUNNING SWEEP / SUNDERING SLAM",
        "nameAr": "الاكتساح الماكر \\ اللطمة الممزقة",
        "descAr": "تطلق أمبيسا توأماً من كلاب التنين في نصف دائرة أمامها، ملحقةً ضررًا إضافيًا بالأعداء الذين تصيبهم النصال. يحول ضرب عدو الإلقاء التالي لهذه القدرة لفترة قصيرة، فتضرب توأم كلاب التنين في خط مستقيم أمامها وتلحق ضررًا إضافيًا بأول عدو تصيبه.",
        "descEn": "Ambessa sweeps her twin drakehounds in a semicircle in front of her, dealing bonus damage to enemies hit by the blades. Striking an enemy will transform the next cast of this ability for a short period of time, causing her to slam her twin drakehounds down in a line in front of her, dealing bonus damage to the first enemy hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/bdb86a3969c80c0eb1dde89126968165f583a9a4-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "REPUDIATION",
        "nameAr": "التنصل",
        "descAr": "تحصل أمبيسا على درع، وتستعد لفترة وجيزة ثم تخبط الأرض لتلحق ضررًا بالأعداء في الجوار. إذا صدّت أي ضربات من غير الأتباع أثناء استعدادها، تلحق هذه القدرة ضررًا إضافيًا.",
        "descEn": "Ambessa gains a shield, briefly braces herself, and then slams the ground to damage nearby enemies. If she blocked any non-minion damage while bracing herself, this ability will deal increased damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/66a518f54a41b14a7d8bc0efea4a8f48a5192506-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "LACERATE",
        "nameAr": "التقطيع",
        "descAr": "تطلق أمبيسا توأماً من كلاب التنين من حولها، فتلحق الضرر بالأعداء وتبطئهم. يفعّل استخدامها لخطوة الكلب التنيني أثناء استخدام هذه القدرة ضربة إضافية في نهاية الاندفاع.",
        "descEn": "Ambessa whips her twin drakehounds around herself, damaging and slowing nearby enemies. Initiating Drakehound's Step from this ability causes her to strike a second time at the end of its dash.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1cd0bddd824b53da43c80ccf8cea3f6100299691-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "PUBLIC EXECUTION",
        "nameAr": "الإجهاز العلني",
        "descAr": "تنتقل أمبيسا بومضة إلى أبعد عدو في خط مستقيم من اختيارها، ثم تقوم بقمعه لدى وصولها. ثم تخبط العدو بالأرض حيث يتلقى ضررًا ويتم صعقه.",
        "descEn": "Ambessa blinks to the farthest enemy champion in a line of her choosing and suppresses them upon her arrival. She then slams the enemy into the ground where they take damage and are stunned.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/42d558821aab18ebc8b78c2a0468c400a17eb0f7-512x512.png?accountingTag=WR"
      }
    ]
  },
  "Amumu": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Cursed Touch",
        "nameAr": "اللمسة الملعونة",
        "descAr": "تؤدي هجمات أمومو الأساسية إلى لعن أعدائه، مما يجعلهم يتلقون ضررًا حقيقيًا إضافيًا من أي ضرر سحر يحل بهم.",
        "descEn": "Amumu's basic attacks Curse his enemies, causing them to take bonus true damage from incoming magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/05075a2bfe7f8d885be0e9237738c055dcd4e4b1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Bandage Toss",
        "nameAr": "رمي اللفافة",
        "descAr": "يرمي أمومو لفافة لاصقة على أحد الأهداف، فتصعق الهدف وتلحق الضرر به بينما يسحب نفسه إليه.",
        "descEn": "Amumu tosses a sticky bandage at a target, stunning and damaging the target while he pulls himself to them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/72c747828b9206739fe60fb4653341df0ab3df12-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Despair",
        "nameAr": "اليأس",
        "descAr": "يتم الخضوع للمعاناة، ويخسر الأعداء المحيطون نسبة مئوية من صحتهم القصوى في كل ثانية، كما يتم تجديد لعناتهم.",
        "descEn": "Overcome by anguish, nearby enemies lose a percentage of their maximum Health each second and have their Curses refreshed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/01fccf6c11aee0d7b5a4602fd3c2c6ed5591ab62-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Tantrum",
        "nameAr": "نوبة الغضب",
        "descAr": "تقلص بشكل دائم الضرر المادي الذي يتلقاه أمومو. ويستطيع أمومو إطلاق لجام غضبه، فيلحق الضرر بالأعداء المحيطين. وكلما أصيب أمومو، تتقلص فترة تبريد نوبة الغضب بمقدار نصف ثانية.",
        "descEn": "Permanently reduces the physical damage Amumu would take. Amumu can unleash his rage, dealing damage to surrounding enemies. Each time Amumu is hit, the cooldown on Tantrum is reduced by 0.5 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/38640333263d6002d9b1911ec7eda5f742e3ea33-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Curse of the Sad Mummy",
        "nameAr": "لعنة المومياء الحزينة",
        "descAr": "يخنق أمومو وحدات العدو المحيطة باللفافات، فيطبق تأثير لعنته، ويلحق بها الضرر ويجعلها غير قادرة على الهجوم أو الحركة.",
        "descEn": "Amumu entangles surrounding enemy units in bandages, applying his Curse, damaging them and rendering them unable to attack or move.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/7a597597108f944a0001191562201d85e31e895c-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Annie": {
    "wrDiffAr": "في وايلد ريفت: الانهيار (Disintegrate) ينفجر في منطقة صغيرة، والدرع المنصهر (Molten Shield) لك ولتيبرز فقط بلا رد ضرر، ولا هالة حرق حول تيبرز، وإعادة إلقاء استدعاء تيبرز (Summon: Tibbers) انقضاض يرفع الهدف في الهواء.",
    "wrDiffEn": "Wild Rift difference: Disintegrate explodes in a small area, Molten Shield covers only Annie and Tibbers with no damage reflected, Tibbers has no burn aura, and recasting Summon: Tibbers makes him pounce and knock the target up.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Pyromania",
        "nameAr": "هوس الحرائق",
        "descAr": "بعد إلقائها 4 تعويذات، تؤدي التعويذة الهجومية التالية لآني إلى صعق الهدف.",
        "descEn": "After casting 4 spells, Annie's next offensive spell will stun the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b7f7813fe0367fe34e917b951cca3bc5cb7ca3b8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Disintegrate",
        "nameAr": "انهيار",
        "descAr": "تقذف آني كرة نارية مفعمة بالمانا تلحق الضرر في منطقة صغيرة وتعيد لها تكلفة المانا التي استهلكتها ونصف فترة تبريدها إذا دمرت الهدف.",
        "descEn": "Annie hurls a Mana infused fireball, dealing damage in a small area and refunding the Mana cost and half its cooldown if it destroys the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/c908b4808c5ca4af75de794c7274b8646fae4df4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Incinerate",
        "nameAr": "حرق",
        "descAr": "تلقي آني مخروطًا ناريًا ملتهبًا فتلحق الضرر بجميع الأعداء في المنطقة.",
        "descEn": "Annie casts a blazing cone of fire, dealing damage to all enemies in the area.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/61abec6d3cc48a6aa4956ef677f6baea0da6b992-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Molten Shield",
        "nameAr": "الدرع المنصهر",
        "descAr": "تلقي آني بدرعٍ عليها وعلى تيبرز وتكسب سرعة حركة",
        "descEn": "Annie casts a shield over herself and Tibbers and gains move speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/da1b68e857183f23d146c341318bbb2e3984d6ec-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Summon: Tibbers",
        "nameAr": "استدعاء: تيبرز",
        "descAr": "تستدعي آني تيبرز، مما يلحق ضررًا بالمنطقة. يدخل تيبرز في طور الغضب بعد الانقضاض على أحد الأعداء أو عند موت آني، مما يكسبه سرعة حركة وسرعة هجوم. إعادة الإلقاء: تأمر آني تيبرز بالانقضاض على هدف، فيُلحِق ضررًا بالهدف ويطيح به في الهواء عند وصوله إليه.",
        "descEn": "Annie summons Tibbers, dealing damage in the area. Tibbers enrages after pouncing on an enemy or when Annie dies, gaining move and attack speed. Recast: Annie orders Tibbers to pounce on a target. He deals damage and knocks up the target when he lands.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/610f1b34137a719fa2677c0897fbe46847d2aff1-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Ashe": {
    "wrDiffAr": "في وايلد ريفت: السهم الخارق Enchanted Crystal Arrow (Ult) تقدر تتحكم في اتجاهه وتلفه يمين وشمال وهو طاير في الخريطة!",
    "wrDiffEn": "Wild Rift difference: You can steer Enchanted Crystal Arrow (Ult) mid-flight across the map!",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Frost Shot",
        "nameAr": "رمية الصقيع",
        "descAr": "تبطئ هجمات آش أهدافها، مما يجعلها تلحق ضررًا متزايدًا بتلك الأهداف. ولا تلحق ضربات آش الحرجة أي ضرر إضافي، ولكنها تطبق تأثير إبطاء معزز على الهدف.",
        "descEn": "Ashe's attacks slow their target, causing her to deal increased damage to these targets. Ashe's critical strikes deal no bonus damage but apply an empowered slow to the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/23a3eff436b2ec32b2a79fe1b75221e2836ac8fb-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Ranger's Focus",
        "nameAr": "تركيز الحارس",
        "descAr": "تشحن آش التركيز عبر المهاجمة. وعند بلوغ التركيز شحنه الأقصى، تستطيع آش إلقاء تعويذة تركيز الحارس لاستهلاك كل رزم التركيز المتكدسة، مما يزيد بشكل مؤقت سرعة هجومها ويحول هجومها الأساسي إلى موجة هجوم قوية طوال المدة.",
        "descEn": "Ashe builds up Focus by attacking. At maximum Focus, Ashe can cast Ranger's Focus to consume all stacks of Focus, temporarily increasing her Attack Speed and transforming her basic attack into a powerful flurry attack for the duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b3c24bd3116da83096509ee2b9dfcda6a3d7c087-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Volley",
        "nameAr": "وابل",
        "descAr": "تطلق آش 9 أسهم ضمن مخروط لإلحاق ضرر إضافي. كما تطبق رمية الصقيع.",
        "descEn": "Ashe fires 9 arrows in a cone for increased damage. Also applies Frost Shot.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/19bd4b4200fec32c68be3a5f8513fbcc877c1efe-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Hawkshot",
        "nameAr": "رمية الصقر",
        "descAr": "ترسل آش روح الصقر الخاصة بها في مهمة استكشافية في أي مكان على الخريطة.",
        "descEn": "Ashe sends her Hawk Spirit on a scouting mission anywhere on the map.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/b3ee4b3f79a6b343907957f75470b9002a05dc19-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Enchanted Crystal Arrow",
        "nameAr": "سهم الكريستال المسحور",
        "descAr": "تطلق آش صاروخًا من الجليد يمكنها توجيهه في الهواء. وإن اصطدم السهم ببطل معاد، يلحق الضرر ويصعق البطل، وتزيد فترة الصعق مع زيادة المسافة التي يقطعها السهم. بالإضافة إلى ذلك، تتلقى وحدات العدو المحيطة الضرر ويتم إبطاؤها.",
        "descEn": "Ashe fires a missile of ice which she can steer in the air. If the arrow collides with an enemy Champion, it deals damage and stuns the Champion, stunning for longer the farther arrow has traveled. In addition, surrounding enemy units take damage and are slowed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/df785a4db250f45a6fb0e003926eb487d721ddb1-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "AurelionSol": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "COSMIC CREATOR",
        "nameAr": "المنشئ الكوني",
        "descAr": "تحطم قدرات ضرر أوريليون سول الأعداء لتحوّلهم إلى تكدسات دائمة من غبار النجوم الذي يتكفل بتحسين كل قدرة من قدراته.",
        "descEn": "Aurelion Sol's damaging abilities break down enemies into permanent stacks of Stardust, which improve each of his abilities.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3c64f48d9b44cb35ff343db64e86cfe55494250b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BREATH OF LIGHT",
        "nameAr": "نفحة النور",
        "descAr": "يوجه أوريليون سول نفَس التنين الخاص به لينفث شعاعًا من نار النجوم، فيكشف أول عدو يصيبه ويلحق الضرر به، كما ينشر ضررًا مخفضًا على الأعداء القريبين. يتم إلحاق ضرر إضافي مع كل ثانية يتم توجيه النفس فيها مباشرة نحو أحد الأعداء، ويتعزز الضرر بناءً على كمية غبار النجوم المجموعة. تجمع هذه القدرة غبار النجوم إذا كان الهدف بطلًا. يمكن للبطل أوريليون سول الحركة أثناء توجيه نفحة النور.",
        "descEn": "Aurelion Sol channels his dragon breath to exhale a beam of starfire, revealing and damaging the first enemy hit and splashing reduced damage onto nearby enemies. Each second the breath is channeled directly at an enemy will deal bonus damage, which is improved by the amount of Stardust that's been collected. This ability collects Stardust if the target is a champion. Aurelion Sol can move while channeling Breath of Light.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/54ade474b3ad02caa99b48919ab43987a07cb86d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ASTRAL FLIGHT",
        "nameAr": "التحليق النجمي",
        "descAr": "يطير أوريليون سول فوق التضاريس في اتجاه معين. خلال وجوده في هذه الحالة، يمكنه إلقاء قدرات أخرى. لا يوجد لقدرة نفحة النور فترة تبريد أو حد أقصى لمدة التوجيه، كما تسبب ضررًا متزايدًا أثناء الطيران. يتم تقليص فترة التبريد المتبقية لقدرة التحليق النجمي في كل مرة يموت فيها بطل عدو بعد تضرره مؤخرًا على يد أوريليون سول. يزيد غبار النجوم من النطاق الأقصى لقدرة التحليق النجمي.",
        "descEn": "Aurelion Sol flies over terrain in a targeted direction. While in this state, he can cast other abilities. Breath of Light no longer has a cooldown or maximum channel duration and deals increased damage while flying. Astral Flight's remaining cooldown is reduced whenever an enemy champion dies after being recently damaged by Aurelion Sol. Stardust increases Astral Flight's maximum range.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/31c2b211a790ded95baf9bc43419c25624fe03b0-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SINGULARITY",
        "nameAr": "نقطة التفرد",
        "descAr": "يستدعي أوريليون سول ثقبًا أسودَ، ويلحق الضرر بالأعداء ويسحبهم ببطء إلى مركزه. تمنح هذه القدرة غبار النجوم في كل مرة يموت فيها عدو داخل الثقب الأسود ولكل ثانية يبقى فيها أي بطل معادٍ داخله. يُجهز مركز الثقب الأسود على الأعداء الذين تقل نسبة صحتهم عن نسبة معينة من صحتهم القصوى. يزيد غبار النجوم من نطاق قدرة نقطة التفرد وكذلك عتبة الإعدام.",
        "descEn": "Aurelion Sol summons a black hole, damaging enemies and slowly pulling them toward its center. This ability grants Stardust each time an enemy dies within the black hole and for each second an enemy champion is caught inside it. The center of the black hole executes enemies who are below a certain percentage of their maximum health. Stardust increases Singularity's area as well as the execution threshold.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/9131b8fd371d078d90704b8af6e992c24dc10974-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "FALLING STAR / THE SKIES DESCEND",
        "nameAr": "تهاوي النجوم / انطباق السماء",
        "descAr": "تهاوي النجوم: يستدعي أوريليون سول نجمة. يسبب ارتطامها ضرر سحر ويصعق الأعداء المصابين مع منح غبار النجوم عن كل بطل معادٍ تصيبه. يؤدي جمع كمية كافية من غبار النجوم إلى تحويل الإلقاء التالي لقدرة أوريليون سول الخارقة إلى قدرة انطباق السماء. انطباق السماء: يستدعي أوريليون سول نجمة عملاقة من السماء بمنطقة تأثير موسعة وضرر متزايد، مطيحًا بالأعداء إلى الأعلى بدلًا من صعقهم. ثم تنتشر موجة ارتجاجية من حافة منطقة الارتطام، فتلحق الضرر وتبطئ الأعداء الذين تصيبهم.",
        "descEn": "Falling Star: Aurelion Sol calls down a star. The impact deals magic damage and stuns enemies hit while also granting Stardust for each enemy champion hit. Gathering enough Stardust transforms Aurelion Sol's next ult cast into The Skies Descend. The Skies Descend: Aurelion Sol calls a giant star down from the heavens with an increased impact zone and increased damage, knocking up enemies rather than stunning them. A shockwave then spreads from the edge of the impact zone, which damages and slows the enemies it hits.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/4d73f0006584c3effbee3a671d040e10028eb31f-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Aurora": {
    "wrDiffAr": "نزلت في وايلد ريفت باتش 6.2 (يوليو 2025) بقدرات معدلة مخصوص للموبايل.",
    "wrDiffEn": "Released in Wild Rift Patch 6.2 (July 2025) tuned for mobile.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "SPIRIT ABJURATION",
        "nameAr": "نداء الروح",
        "descAr": "تطرد تعويذات وهجمات أورورا الأرواح من الأعداء الذين تلحق بهم الضرر. تتبع الأرواح المُستحضَرة أورورا في الأرجاء وتعالجها.",
        "descEn": "Aurora's spells and attacks exorcise spirits from the enemies she damages. Exorcised spirits follow Aurora around and heal her.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/db12ec662ba9f6ee9cc707bfea650f593c5ab2cd-512x512.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "TWOFOLD HEX",
        "nameAr": "النقمة المزدوجة",
        "descAr": "ترسل أورورا قذيفة تجلب لعنة على أي عدو تصيبه. يمكنها بعد ذلك إعادة إلقاء قدرتها واستدعاء اللعنات النشطة إليها، ملحقة الضرر بالأعداء الذين تمر عبرهم.",
        "descEn": "Aurora sends out a missile that curses any enemies it hits. She can then recast the ability to draw active curses back toward herself, damaging foes who are hit along the way.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/364c220b7fda1a5c5ce47520568091d1b3a45341-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ACROSS THE VEIL",
        "nameAr": "عبر الحجاب",
        "descAr": "تقفز أورورا في الاتجاه الذي تختاره، وتدخل عالم الأرواح عند هبوطها، حيث تصبح غير مرئية وتكسب سرعة حركة لفترة وجيزة. تؤدي الإطاحة ببطل معادٍ إلى إعادة ضبط فترة تبريد هذه القدرة.",
        "descEn": "Aurora leaps in a direction of her choosing, entering the spirit realm upon landing, becoming invisible, and gaining Move Speed for a short duration of time. Taking down an enemy champion resets this ability's cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/e965f40fb2abb2f74909c8630df09ba91e37718e-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "THE WEIRDING",
        "nameAr": "الغرابة",
        "descAr": "تدمج أورورا بين العوالم، فترسل انفجارًا من سحر الأرواح يلحق الضرر بالأعداء المصابين ويبطئهم قبل أن تقفز عائدة إلى بر الأمان.",
        "descEn": "Aurora converges the realms, sending out a blast of spirit magic that damages and slows enemies before Aurora hops backward to safety.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/0a17f5902000b2a6d84a63cd1add8ad1eb24e402-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "BETWEEN WORLDS",
        "nameAr": "بين العوالم",
        "descAr": "تقفز أورورا في الاتجاه الذي تختاره، فترسل موجة ارتجاجية تلحق الضرر بالأعداء المصابين وتبطئهم. بعد ذلك، تنشئ أورورا منطقة تبطئ الأعداء بداخلها وتسمح لها بالانتقال السريع عبر المنطقة من طرف إلى آخر.",
        "descEn": "Aurora leaps in a direction of her choosing, releasing a shockwave that damages and slows any enemies it hits. Afterward, she creates an area that slows enemies within it and allows Aurora to teleport from one side of the area to the other.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/bc3de3a4b16af67f81ae5f957d3d9a9fd5160ad6-512x512.png?accountingTag=WR"
      }
    ]
  },
  "Bard": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "TRAVELER’S CALL",
        "nameAr": "نداء المسافر",
        "descAr": "يجذب بارد الأجراس ويجمعها، مما يمنحه نقاط خبرة ومانا وسرعة حركة خارج القتال. يعزز كل جرس مجموع مخلوقات الميبس لدى بارد .يستدعي بارد مخلوقات الميبس بشكل دوري، فتساعده في هجماته الأساسية وتلحق ضرر سحرٍ إضافيًا. حين يجمع بارد ما يكفي من الأجراس، تلحق مخلوقات الميبس ضررًا في منطقة وتبطئ الأعداء المصابين كذلك.",
        "descEn": "Bard attracts and collects Chimes, granting him XP, Mana, and out-of-combat Move Speed. Every collected Chime buffs Bard’s Meeps. Bard summons Meeps regularly, assisting with his basic attacks and dealing extra magic damage. When Bard has collected enough Chimes, his meeps will also deal damage in an area and slow enemies hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/bdfed53e63326d4f0db131312fa1ab4fa4eea5d4-256x256.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "COSMIC BINDING",
        "nameAr": "التكبيل الكوني",
        "descAr": "يطلق بارد قذيفة تلحق الضرر بأول عدوٍ تضربه وتبطئه، ثم تستمر إلى الأمام. إذا ضربت جدارًا، تصعق الهدف الأول، وإذا أصابت عدوًا آخر، تصعق كليهما.",
        "descEn": "Bard fires a missile which will damage and slow the first enemy struck, and continue onward. If it strikes a wall, it will stun the initial target; if it strikes another enemy, it will stun them both.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/843166b60b48c2993727b947b9f5405ccff45c08-256x256.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "CARETAKER’S SHRINE",
        "nameAr": "عطية الراعي",
        "descAr": "يستحضر بارد محراب صحة في موضع مستهدف، مما يمنح أول بطل حليف يدخله سرعة حركة وقوة قدرة وصحة. يواصل المحراب التوسع لمدة قصيرة، مما يزيد قيمة العلاج الذي يمنحه.",
        "descEn": "Bard conjures a Health shrine at a target location, granting the first ally champion to enter Move Speed, AP, and Health. The shrine continues growing for a short while, powering up its healing value.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/168f470456592a11f7a27b2813414145ef58174d-256x256.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "MAGICAL JOURNEY",
        "nameAr": "الرحلة السحرية",
        "descAr": "يفتح بارد بوابة في التضاريس المجاورة. يمكن للأبطال الحلفاء والأعداء كذلك الانطلاق في رحلة باتجاه واحد عبر تلك التضاريس من خلال عبور البوابة.",
        "descEn": "Bard opens a portal in nearby terrain. Ally and enemy champions alike can take a one-way trip through that terrain by moving into the portal.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/7ee6bbf423eb1efbfef0b10db5f4d1dd1579b6ce-256x256.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "TEMPERED FATE",
        "nameAr": "القدر المخفف",
        "descAr": "يرسل بارد موجة مقوسة من الطاقة الروحية إلى موضعٍ معين، فيدخل جميع المصابين من الأبطال والأتباع والوحوش وأبراج الحماية في حالة سبات لفترةٍ وجيزة، كما يتم صعقهم كذلك. يتم كشف مواقع الأعداء المصابين طيلة المدة.",
        "descEn": "Bard sends spirit energy arcing to a location, putting all champions, minions, monsters, and turrets hit into stasis for a brief time, as well as stunning them. Enemies hit are revealed for the duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b8352ce5c0e147b7b7b8af3383208c4319aba584-256x256.png?accountingTag=WR"
      }
    ]
  },
  "Blitzcrank": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Mana Barrier",
        "nameAr": "حاجز المانا",
        "descAr": "يكسب بليتزكرانك درعًا حسب المانا لديه عندما تنخفض صحته.",
        "descEn": "Blitzcrank gains a shield based on his mana when dropping to low health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/4df4393cd54bcddd5c7944d5caf52ef42eef11ae-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Rocket Grab",
        "nameAr": "القبضة الصاروخية",
        "descAr": "يطلق بليتزكرانك يده اليمنى للقبض على خصم في طريقها، فتلحق الضرر به وتسحبه عائدة إلى صاحبها.",
        "descEn": "Blitzcrank fires his right hand to grab an opponent on its path, dealing damage and dragging it back to him.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f76239e49408c780ab3a8607acd3dc7124f23765-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Overdrive",
        "nameAr": "تسارع",
        "descAr": "يشحن بليتزكرانك نفسه ليحصل على سرعة حركة كبيرة، ويستطيع إعادة التفعيل لاندفاعة أسرع، ثم يبطئ نفسه مؤقتا بعد انتهاء التأثير.",
        "descEn": "Blitzcrank super charges himself for greatly increased Movement Speed, can recast for a faster burst, and is temporarily slowed after the effect ends.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9d9aee1c960fc63b0ff813a90d9286c8d6544bc1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Power Fist",
        "nameAr": "قبضة القوة",
        "descAr": "يشحن بليتزكرانك قبضته لجعل هجومه التالي ضربة حاسمة، ويقذف هدفه في الهواء.",
        "descEn": "Blitzcrank charges up his fist to make his next attack critically strike and pop his target up in the air.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c25a81506f06657095434a9d6592c76fa6f0b6bb-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Static Field",
        "nameAr": "حقل ساكن",
        "descAr": "يتم وسم الأعداء الذين يهاجمهم بليتزكرانك ويتلقون ضرر البرق بعد ثانية واحدة. بالإضافة إلى ذلك، يستطيع بليتزكرانك تفعيل هذه القدرة لإلحاق الضرر بالأعداء في الجوار وإسكاتهم لبرهة.",
        "descEn": "Enemies attacked by Blitzcrank are marked and take lightning damage after 1 second. Additionally, Blitzcrank can activate this ability to damage nearby enemies, and silence them briefly.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/f8bc034f9655eacf2d3972753369b0d782752a3e-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Brand": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "BLAZE",
        "nameAr": "اللهيب",
        "descAr": "تشعل مهارات براند أهدافه 4 ثوان، ويتكدس الاشتعال حتى 3 مرات ويحرق كل طبقة الهدف بضرر سحري قدره 3% من صحته القصوى خلال 4 ثوان. وإن قتل براند عدوا مشتعلا استعاد مانا. وعند الطبقة الثالثة على بطل أو وحش كبير تصبح النار غير مستقرة وتنفجر بعد 2 ثانية، فتلحق بكل من حول الهدف ضررا سحريا نسبيا من صحته القصوى وتشعلهم بطبقة جديدة.",
        "descEn": "Brand's abilities set enemies ablaze for 4 seconds, stacking up to 3 times, each stack burning for magic damage equal to 3% of maximum health over 4 seconds. Killing an ablaze enemy restores mana. At 3 stacks on a champion or large monster the fire becomes unstable and detonates after 2 seconds, dealing percent maximum health magic damage to everyone around the target and applying a fresh stack.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/9082ae5399375300780db93e5d7b8a601ea77b81-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SEAR",
        "nameAr": "الحرق",
        "descAr": "يطلق مقذوفاً يتوقف عند إصابة أول عدو ويلحق به الضرر كما يطبق تأثير تكدس قدرة براند الكامنة. يتعرض الهدف أيضاً إلى الصعق لفترة قصيرة إن كان قد تعرض لقدرة براند الكامنة مسبقاً.",
        "descEn": "Launches a projectile that stops on the first enemy hit, dealing damage and applying a stack of Brand’s passive. If the target was previously afflicted by Brand’s passive they are also briefly stunned.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f2d9a1bef4999fc8945cd1b9dc545f5b94d00589-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "PILLAR OF FLAME",
        "nameAr": "عمود النار",
        "descAr": "بعد فترة قصيرة، ينشر براند عموداً ملتهباً في المنطقة المستهدفة، مما يلحق ضرر السحر بوحدات العدو ضمن المنطقة.",
        "descEn": "After a short delay, Brand creates a Pillar of Flame at a target area, dealing magic damage to enemy units within the area.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/c0ac793df4ab276fabf7a2162d0cfcb2383814bf-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "CONFLAGRATION",
        "nameAr": "الحريق الكبير",
        "descAr": "يستحضر براند انفجاراً قوياً يصيب به هدفه وينتشر تأثيره إلى الأعداء القريبين فيلحق ضرر السحر بهم. يتضاعف انتشار الحريق الكبير إن كان الهدف ملتهباً.",
        "descEn": "Brand conjures a powerful blast at his target that spreads to nearby enemies, dealing magic damage. If the target is ablaze, Conflagration's spread is doubled.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/bc2754465a07dbc07cb99d7df8b8f8644c4f448d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "PYROCLASM",
        "nameAr": "كارثة الحريق",
        "descAr": "يطلق مقذوفاً يحلق وصولاً إلى الهدف ليلحق به الضرر ويطبق تأثير تكدس قدرة براند الكامنة. يرتد المقذوف عقب ذلك ليصيب أقرب عدو. لا يلحق الضرر ببراند.",
        "descEn": "Launches a projectile that travels to the target, dealing damage and applying a stack of Brand’s passive. The projectile will then bounce to a nearby target. Does not damage Brand.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/11aef3994f7aae05e4a5dc3e94e7ed9ac535abeb-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Braum": {
    "wrDiffAr": "في وايلد ريفت أربع رتب للمهارات الأساسية والمهارة الخارقة في المستويات 5 و9 و13 وانتظارها 75 / 70 / 65 ثانية، والمهارة الأولى أرخص مانا وأقصر انتظارا، ومقاومات القفزة أقل، وتقليل ضرر الدرع يصل إلى 50% لا 55%.",
    "wrDiffEn": "In Wild Rift basic abilities have four ranks, the ultimate comes at levels 5, 9 and 13 with a 75 / 70 / 65 second cooldown, Skill 1 costs less mana and cools down faster, the leap grants fewer resistances, and shield damage reduction reaches 50% instead of 55%.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Concussive Blows",
        "nameAr": "ضربات ارتجاجية",
        "descAr": "تضع ضربات براوم العادية والمهارة الأولى علامة على العدو 4 ثوان، وبعد العلامة الأولى تضيف ضربات الحلفاء العادية علامات أيضا، وعند العلامة الرابعة يصعق الهدف 1.25 ثانية ويتلقى ضررا سحريا، وبعدها لا يقبل علامات جديدة ثواني لكن ضربات براوم عليه بضرر سحري إضافي.",
        "descEn": "Braum's basic attacks and Skill 1 mark an enemy for 4 seconds, and after the first mark allied basic attacks add marks too; at the fourth mark the target is stunned for 1.25 seconds and takes magic damage, and afterwards cannot gain new marks for a few seconds but takes bonus magic damage from Braum's attacks.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/a02ed9496ecb2abea5a5f6155adad3d364c8d881-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Winter's Bite",
        "nameAr": "عضة الشتاء",
        "descAr": "يرمي براوم جليدا في خط يصيب أول عدو بضرر سحري قدره 60 / 120 / 180 / 240 ويبطئه بنسبة 70% مدة 2 ثانية ويضع عليه علامة أولى، وتكلفتها 40 / 45 / 50 / 55 من المانا وانتظارها 9 / 8 / 7 / 6 ثوان.",
        "descEn": "Braum throws ice in a line hitting the first enemy for 60 / 120 / 180 / 240 magic damage, slowing them by 70% for 2 seconds and applying the first mark; costs 40 / 45 / 50 / 55 mana with a 9 / 8 / 7 / 6 second cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/4dbb7e9d62e639780af93f4fd99860b2caae2658-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Stand Behind Me",
        "nameAr": "قف خلفي",
        "descAr": "يقفز براوم إلى حليف أو تابع حليف، وعند الوصول يكسب هو والحليف درعا ومقاومة سحر إضافيين 10 / 15 / 20 / 25 مدة 3 ثوان، وتكلفتها 55 / 60 / 65 / 70 من المانا وانتظارها 11 / 10 / 9 / 8 ثوان، ويمكن رفع المهارة الثالثة أثناء القفزة.",
        "descEn": "Braum leaps to an ally or allied minion, and on arrival both gain 10 / 15 / 20 / 25 bonus armor and magic resist for 3 seconds; costs 55 / 60 / 65 / 70 mana with an 11 / 10 / 9 / 8 second cooldown, and Skill 3 can be raised during the leap.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/bd950a1381808356e13876f290c1542d2b7d2cf8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Unbreakable",
        "nameAr": "مضاد للكسر",
        "descAr": "يرفع براوم درعه في اتجاه يختاره فيعترض المقذوفات ويدمرها، ويلغي أول ضرر من الأمام تماما ويقلل ما بعده بنسبة 35 / 40 / 45 / 50% ويكسب سرعة حركة إضافية 10%، وتكلفتها 35 / 40 / 45 / 50 من المانا وانتظارها 16 / 14 / 12 / 10 ثوان.",
        "descEn": "Braum raises his shield in a chosen direction, intercepting and destroying projectiles, negating the first damage from the front and reducing later damage by 35 / 40 / 45 / 50% while gaining 10% bonus movement speed; costs 35 / 40 / 45 / 50 mana with a 16 / 14 / 12 / 10 second cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/45e02e412c681b26f4a170f022e5f4c4346c782d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Glacial Fissure",
        "nameAr": "الصدع الجليدي",
        "descAr": "يضرب براوم الأرض فيمتد شق جليدي أمامه يسبب ضررا سحريا قدره 150 / 250 / 350 ويرفع أول عدو في الهواء 1 / 1.25 / 1.5 ثانية ويترك جليدا 4 ثوان يبطئ بنسبة 40 / 50 / 60%، وتكلفتها 100 من المانا وانتظارها 75 / 70 / 65 ثانية.",
        "descEn": "Braum slams the ground and a fissure travels ahead dealing 150 / 250 / 350 magic damage, knocking the first enemy up for 1 / 1.25 / 1.5 seconds and leaving ice for 4 seconds that slows by 40 / 50 / 60%; costs 100 mana with a 75 / 70 / 65 second cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/ddcc54008d13e59d8d8596395a712f95ecfdc629-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Caitlyn": {
    "wrDiffAr": "في وايلد ريفت أربع رتب للمهارات الأساسية والمهارة الخارقة في المستويات 5 و9 و13 ومداها أقصر وانتظارها 65 / 55 / 45 ثانية وضررها يزيد مع صحة الهدف الناقصة، والمهارة الأولى أرخص مانا وأقصر انتظارا وأقل ضررا أساسيا، وشحنات الفخ تتجدد أبطأ مبكرا، وضرر الشبكة السحري أقل، وإصابة في الرأس (Headshot) كل ست ضربات وحدها الأعلى أقل.",
    "wrDiffEn": "In Wild Rift basic abilities have four ranks, the ultimate comes at levels 5, 9 and 13 with shorter range, a 65 / 55 / 45 second cooldown and damage that grows with the target's missing health, Skill 1 costs less mana with a shorter cooldown and lower base damage, trap charges recharge more slowly early, net magic damage is lower, and Headshot comes every six attacks with a lower top end.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "HEADSHOT",
        "nameAr": "إصابة في الرأس",
        "descAr": "تطلق كايتلين قدرة إصابة في الرأس كل بضع هجمات أساسية أو ضد هدف أوقعته في فخها أو في شباكها. تلحق قدرة إصابة في الرأس ضررًا إضافيًا يتزايد مع فرصة ضربتها الحرجة. يتضاعف مدى هجوم قدرة إصابة في الرأس لدى كايتلين بالنسبة للأهداف الواقعة في الأفخاخ أو الشباك.",
        "descEn": "Every few basic attacks, or against a target she has trapped or netted, Caitlyn will fire a headshot dealing bonus damage that scales with her critical strike chance. On trapped or netted targets, Caitlyn's Headshot attack range is doubled.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/615ecd9e9f576fd330756bd380934d9bc2b65a1b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "PILTOVER PEACEMAKER",
        "nameAr": "صانعة سلام بيلتوفر",
        "descAr": "تعزز كايتلين بندقيتها لمدة 1 ثانية من أجل إطلاق طلقة نافذة تلحق الضرر المادي (تلحق ضررًا أقل بالأهداف اللاحقة).",
        "descEn": "Caitlyn revs up her rifle for 1 second to unleash a penetrating shot that deals physical damage (deals less damage to subsequent targets).",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/6285bb59b7abe7561f222c8b819113225e917864-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "YORDLE SNAP TRAP",
        "nameAr": "مصيدة اليوردل",
        "descAr": "تنصب كايتلين فخًا للإيقاع بأبطال العدو. وعند الوقوع فيه، يكشف الفخ بطل العدو المصاب ويشل حركته لفترة قصيرة، مما يمنح كايتلين تعزيزًا لقدرة إصابة في الرأس.",
        "descEn": "Caitlyn sets a trap to find sneaky yordles. When sprung, the trap reveals and immobilizes the enemy champion for brief period, granting Caitlyn an empowered Headshot.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3a7fa9f660cd112bd587aa22d3aa3252f4329e79-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "90 CALIBER NET",
        "nameAr": "شبكة عيار 90",
        "descAr": "تطلق كايتلين شبكة ثقيلة لإبطاء هدفها. ويطيح الارتداد بكايتلين إلى الخلف.",
        "descEn": "Caitlyn fires a heavy net to slow her target. The recoil knocks Caitlyn back.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/0906295e23c34a119e27fbd5c95d2455395672fa-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "ACE IN THE HOLE",
        "nameAr": "الإبادة الحتمية",
        "descAr": "تستغرق كايتلين وقتًا لتصويب الطلقة المثالية، حيث تكشف هدفًا واحدًا على بعد كبير وتلحق به ضررًا هائلًا. يستطيع أبطال العدو اعتراض الرصاصة نيابة عن حليفهم.",
        "descEn": "Caitlyn takes time to line up the perfect shot, dealing massive damage to a single target at a huge range. Enemy champions can intercept the bullet for their ally.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/801861e397d864a0686e720ff209bd810886aa2c-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Camille": {
    "wrDiffAr": "درع ثابت 20% لا يكبر مع المستوى، وضرر حقيقي يكتمل عند المستوى 13، ومهارة ثانية انتظارها أطول وتطور أولا، وخطاف انتظارها طويل وخطؤها 3 ثوان، وخارقة ضررها في القفزة وحبسها أقصر وانتظارها أقصر.",
    "wrDiffEn": "Flat 20% shield, true damage completing at level 13, longer-cooldown Skill 2 maxed first, long-cooldown hookshot with a 3 second miss, and an ultimate with leap damage, shorter trap and shorter cooldown.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Adaptive Defenses",
        "nameAr": "دفاعات مكيفة",
        "descAr": "شرح مبسط: أول ضربة عادية على بطل تمنح درع حماية 20% من صحتك القصوى مدة ثانيتين ضد نوع ضرره الفيزيائي أو السحري وحده، فبادل وهو جاهز واخرج قبل انتهائه.",
        "descEn": "Simple: first basic attack on a champion grants a shield for 20% of maximum health for 2 seconds against only his physical or magic damage type; trade while ready and leave before it ends.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b51cc6aaacdd38ee84079be50413dbe0b9f67c57-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Precision Protocol",
        "nameAr": "بروتوكول الدقة",
        "descAr": "شرح مبسط: أول ضربة عادية على بطل تمنح درع حماية 20% من صحتك القصوى مدة ثانيتين ضد نوع ضرره الفيزيائي أو السحري وحده، فبادل وهو جاهز واخرج قبل انتهائه.",
        "descEn": "Simple: empowered strike with movement speed, and after 1.6 seconds a second readies converting part of its damage to true damage growing with level to full at 13; never strike before it readies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/3ef87839c3a4e01f2df0a47cf1d5969c1768a307-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Tactical Sweep",
        "nameAr": "المسح التكتيكي",
        "descAr": "شرح مبسط: أول ضربة عادية على بطل تمنح درع حماية 20% من صحتك القصوى مدة ثانيتين ضد نوع ضرره الفيزيائي أو السحري وحده، فبادل وهو جاهز واخرج قبل انتهائه.",
        "descEn": "Simple: delayed cone whose outer edge slows by 80% and heals you from champion damage, while the inner half is weak with no slow or heal.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/7594e00d2aebe3a0952e8e550530cc7c02f96c79-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Hookshot",
        "nameAr": "الضربة الخطافية",
        "descAr": "شرح مبسط: أول ضربة عادية على بطل تمنح درع حماية 20% من صحتك القصوى مدة ثانيتين ضد نوع ضرره الفيزيائي أو السحري وحده، فبادل وهو جاهز واخرج قبل انتهائه.",
        "descEn": "Simple: grapple to terrain then dive stunning for 0.75 seconds, cutting cooldown on hit and granting attack speed; a missed grapple has only a 3 second cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/728dc4a57ae6279ed0f3f9660912e57ea2415663-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "The Hextech Ultimatum",
        "nameAr": "إنذار الهيكستيك النهائي",
        "descAr": "شرح مبسط: أول ضربة عادية على بطل تمنح درع حماية 20% من صحتك القصوى مدة ثانيتين ضد نوع ضرره الفيزيائي أو السحري وحده، فبادل وهو جاهز واخرج قبل انتهائه.",
        "descEn": "Simple: untargetable leap dealing magic damage from the target current health and trapping him in a zone he cannot leave by any means, knocking others away.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b52799e214bf49b2cacd9cc09dc1a5f06eeb335d-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Chogath": {
    "wrDiffAr": "علاج آكل اللحوم (Carnivore) يتضاعف من الأبطال والأبراج والوحوش الخارقة، والمهارة الثالثة تطور أولا وأرقام أشواكها وصرخة المهارة الثانية وانتظاراتها مختلفة، والمهارة الخارقة من المستوى 5 و9 و13 وانتظارها أقصر، والطبقات لا تضيع عند الموت وحد غير الأبطال والوحوش الخارقة 6.",
    "wrDiffEn": "Carnivore healing doubles from champions, turrets and epic monsters, Skill 3 is maxed first with different spike and Skill 2 scream numbers and cooldowns, the ultimate arrives at levels 5, 9 and 13 with a shorter cooldown, and stacks are never lost on death with at most 6 from non-champions and non-epic monsters.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "CARNIVORE",
        "nameAr": "آكل اللحوم",
        "descAr": "شرح مبسط: كل قتلة تستعيد صحة قدرها 16 زائد ضعف مستواك ومانا قدرها 4 زائد 0.35 من مستواك، ويتضاعف التأثير من الأبطال والأبراج والوحوش الخارقة، فأنه التوابع بنفسك لتبقى في الخط.",
        "descEn": "Simple: every kill restores health equal to 16 plus twice your level and mana equal to 4 plus 0.35 of your level, doubled from champions, turrets and epic monsters, so finish minions yourself to stay in lane.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/cc79ca54535607f30edf4c21395b81e918120ccd-800x800.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "RUPTURE",
        "nameAr": "التصدع",
        "descAr": "شرح مبسط: انفجار بعد تأخير قصير يرفع الأعداء ثانية ويبطئهم بنسبة 60% مدة 1.5 ثانية وضرره يبدأ من 80، فضعه على طريق الهروب أو فوق مبطأ لا على مكان الهدف الحالي.",
        "descEn": "Simple: an eruption after a short delay knocks enemies up for 1 second and slows them by 60% for 1.5 seconds with damage starting at 80, so place it on the retreat path or over a slowed target, not his current spot.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b52ec0d5f211df0a8a550d5f883ef1e02cbdaa77-800x800.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "FERAL SCREAM",
        "nameAr": "الصرخة المتوحشة",
        "descAr": "شرح مبسط: صرخة مخروطية بضرر سحري قدره 80 / 130 / 180 / 230 وإسكات مدته 1.4 / 1.6 / 1.8 / 2 ثانية، فأسكت الهدف قبل خارقتك حتى لا يهرب ولا يدرع نفسه.",
        "descEn": "Simple: a cone scream for 80 / 130 / 180 / 230 magic damage and a 1.4 / 1.6 / 1.8 / 2 second silence, so silence the target before your ultimate so he cannot escape or shield.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/94181b4966a60ba4ed63bdde1953cf012f81a0c5-800x800.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "VORPAL SPIKES",
        "nameAr": "الأشواك الحادة",
        "descAr": "شرح مبسط: ثلاث ضربات أشواك خلال 6 ثوان بضرر 20 / 45 / 70 / 95 زائد نسبة من صحة الهدف القصوى وإبطاء 30% / 35% / 40% / 45%، فعلها قبل ضربتك الأولى وطورها أولا.",
        "descEn": "Simple: three spike attacks within 6 seconds dealing 20 / 45 / 70 / 95 plus a percent of target maximum health and slowing by 30% / 35% / 40% / 45%, so activate before your first attack and max it first.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1faf41fbb304bf963a67f86de0f24b984bf29f54-800x800.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "FEAST",
        "nameAr": "الوليمة",
        "descAr": "شرح مبسط: عضة بضرر حقيقي قدره 300 / 475 / 650 على الأبطال و1200 على غيرهم، وقتلتها تمنح طبقة دائمة صحة وحجما ومدى لا تضيع عند الموت، فاحسب العتبة قبل إلقائها.",
        "descEn": "Simple: a bite for 300 / 475 / 650 true damage to champions and 1200 to others, and a kill grants a permanent stack of health, size and range never lost on death, so learn the threshold before casting.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/51cefa20574dfdd403cdf1d5bc44ce0a9f88feb8-800x800.jpg?accountingTag=WR"
      }
    ]
  },
  "Corki": {
    "wrDiffAr": "الضرر الحقيقي 16% لا 20%، والحزمة (The Package) موجودة هنا فقط: ست إصابات بالمهارة الخارقة على الأبطال تنزلها وأخذها يمنح 4 صواريخ كبيرة ولا يقوي مهارة الطيران، والمهارة الخارقة من المستوى 5 و9 و13 وصاروخها يجهز كل 16 ثانية وتقصره الضربات العادية على الأبطال.",
    "wrDiffEn": "True damage is 16% not 20%, and The Package exists only here: 6 ultimate hits on champions deliver it and picking it up grants 4 Big One missiles without empowering the flight skill; the ultimate arrives at levels 5, 9 and 13, its missile readies every 16 seconds and basic attacks on champions shorten that wait.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "HEXTECH MUNITIONS",
        "nameAr": "ذخائر الهيكستيك",
        "descAr": "شرح مبسط: ضرباتك العادية وتأثيرات نصل التعويذة (Spellblade) تلحق ضررا حقيقيا إضافيا قدره 16%، ويكبر مع ضرباتك الحرجة، فلا يوقفه درع ولا مقاومة سحر.",
        "descEn": "Simple: your basic attacks and Spellblade effects deal 16% bonus true damage, growing with critical strikes, so neither armor nor magic resist stops it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d09485518c31e0d585787136ad28c9d60a8498c5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "PHOSPHORUS BOMB",
        "nameAr": "القنبلة الفسفورية",
        "descAr": "شرح مبسط: قنبلة تنفجر في منطقة فتلحق ضررا سحريا قدره 60 / 120 / 185 / 240 زائد 110% من قوة هجومك الإضافية زائد 100% من قوة قدرتك، وتكشف المنطقة والأبطال المصابين.",
        "descEn": "Simple: a bomb explodes in an area for 60 / 120 / 185 / 240 plus 110% bonus attack damage plus 100% ability power magic damage, revealing the area and champions hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/af69511c411057a1243622198ab68b2d61130fe1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "VALKYRIE",
        "nameAr": "فالكيري",
        "descAr": "شرح مبسط: تطير مسافة قصيرة فوق الجدران وتترك خط نار يدوم 2.5 ثانية يلحق ضررا سحريا مجموعه 150 / 250 / 350 / 450 زائد 60% من قوة هجومك الإضافية زائد 60% من قوة قدرتك لمن يبقى فيه.",
        "descEn": "Simple: you fly a short distance over walls, leaving a fire trail for 2.5 seconds dealing 150 / 250 / 350 / 450 plus 60% bonus attack damage plus 60% ability power magic damage in total to enemies who stay inside.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b40c6c22d5a2f0f2b90b0056e4629ca8503daa94-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "GATLING GUN",
        "nameAr": "رشاش غاتلينغ",
        "descAr": "شرح مبسط: رشاش في مخروط أمامك مدة 4 ثوان يلحق ضررا فيزيائيا مجموعه 80 / 140 / 200 / 260 زائد 55% من قوة هجومك الإضافية، ويقلل درع الأعداء المصابين ومقاومة سحرهم بمقدار 12 / 14 / 16 / 18 مدة ثانيتين.",
        "descEn": "Simple: a cone in front of you for 4 seconds deals 80 / 140 / 200 / 260 plus 55% bonus attack damage physical damage in total and reduces hit enemies' armor and magic resist by 12 / 14 / 16 / 18 for 2 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1c0f3cd441f305f77ba211595a796db7cab3e990-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "MISSILE BARRAGE",
        "nameAr": "وابل الصواريخ",
        "descAr": "شرح مبسط: تخزن حتى 4 صواريخ، وكل صاروخ يلحق ضررا فيزيائيا قدره 70 / 140 / 210 زائد 65% من قوة هجومك الإضافية وينفجر في أول عدو يصيبه، وكل صاروخ ثالث هو الصاروخ الكبير (Big One) بضرر قدره 140 / 210 / 280 زائد 130% من قوة هجومك الإضافية ومدى وانفجار أكبر.",
        "descEn": "Simple: you store up to 4 missiles; each deals 70 / 140 / 210 plus 65% bonus attack damage physical damage and explodes on the first enemy hit, and every third is a Big One dealing 140 / 210 / 280 plus 130% bonus attack damage with more range and a wider blast.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1ed44a286e69cccbea36d38fd19fa24c6d077768-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Darius": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "HEMORRHAGE",
        "nameAr": "النزيف",
        "descAr": "شرح مبسط: ضرباتك ومهاراتك المؤذية تضع طبقة نزيف مدة 5 ثوان تتراكم حتى 5 طبقات، وكل طبقة تلحق ضررا فيزيائيا مجموعه 18 إلى 46 بحسب مستواك زائد 40% من قوة هجومك الإضافية حتى 90 إلى 230 زائد 200% عند خمس طبقات، وحين تكملها على بطل أو تقتل بمهارتك الخارقة تدخل جبروت نوكسوس (Noxian Might) مدة 5 ثوان بقوة هجوم إضافية قدرها 32 إلى 236 وتضع كل إصابة خمس طبقات فورا.",
        "descEn": "Simple: your attacks and damaging abilities apply a bleed stack for 5 seconds, stacking up to 5 times; each stack deals 18 to 46 by level plus 40% bonus attack damage physical damage in total, up to 90 to 230 plus 200% at five stacks, and completing them on a champion or killing with your ultimate grants Noxian Might for 5 seconds with 32 to 236 bonus attack damage and five stacks applied at once per hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/269560c41111ef1c8af80713e311d295a0f936a2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "DECIMATE",
        "nameAr": "الإبادة",
        "descAr": "شرح مبسط: تجهز فأسك 0.75 ثانية ثم تكنس حولك، فيلحق النصل الخارجي ضررا فيزيائيا قدره 50 / 90 / 130 / 170 زائد 100 / 115 / 130 / 145% من قوة هجومك ويضع طبقة نزيف ويعالجك بنسبة 15% من صحتك الناقصة عن كل بطل أو وحش كبير يصيبه حتى 45%، والمقبض الداخلي يلحق 35% فقط من الضرر بلا طبقة ولا علاج.",
        "descEn": "Simple: you heft your axe for 0.75 seconds and swing around you; the outer blade deals 50 / 90 / 130 / 170 plus 100 / 115 / 130 / 145% attack damage physical damage, applies a bleed stack and heals you for 15% of your missing health per champion or large monster hit, up to 45%, while the inner handle deals only 35% damage with no stack or heal.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/330afd292d27e0292d00436f070e91b3fe47c251-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "CRIPPLING STRIKE",
        "nameAr": "الضربة المعيقة",
        "descAr": "شرح مبسط: ضربتك العادية التالية خلال 4 ثوان يزيد مداها 25 وتلحق ضررا فيزيائيا إضافيا قدره 30 / 40 / 50 / 60% من قوة هجومك وتبطئ الهدف بنسبة 90% مدة ثانية وتعيد ضبط مؤقت ضربتك، وإن قتلت هدفها ردت إليك كل المانا ونصف انتظارها.",
        "descEn": "Simple: your next basic attack within 4 seconds gains 25 range, deals 30 / 40 / 50 / 60% attack damage bonus physical damage, slows by 90% for 1 second and resets your attack timer, and killing the target refunds all the mana and half the cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/51f4e334929de95f79d1c6642a6e2773abde0c3f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "APPREHEND",
        "nameAr": "القبض",
        "descAr": "شرح مبسط: سلبيا يمنحك اختراق درع قدره 15 / 22 / 29 / 36% في كل وقت، وتفعيله يسحب الأعداء في مخروط أمامك إليك فيرتدون عنك 150 وحدة ويبطؤون بنسبة 40% مدة 1.5 ثانية ويكشف المنطقة مدة ثانية، ولا ضرر له ولا يضع طبقة نزيف.",
        "descEn": "Simple: passively it grants 15 / 22 / 29 / 36% armor penetration at all times, and activating it pulls enemies in a cone in front of you toward you so they rebound 150 units off you and are slowed by 40% for 1.5 seconds, revealing the area for 1 second; it deals no damage and applies no bleed stack.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/cd279d88756f7525b2cc6ef82a12a22a5cc0d629-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "NOXIAN GUILLOTINE",
        "nameAr": "مقصلة نوكسوس",
        "descAr": "شرح مبسط: تقفز على بطل عدو فتلحق به ضررا حقيقيا قدره 125 / 250 / 375 زائد 75% من قوة هجومك الإضافية يزيد بنسبة 20% مع كل طبقة نزيف عليه حتى 250 / 500 / 750 زائد 150% عند خمس طبقات، وإن مات خلال 0.15 ثانية بعد الضربة تجدد انتظار مهارتك الخارقة كاملا وردت ماناها ودخلت جبروت نوكسوس (Noxian Might).",
        "descEn": "Simple: you leap to an enemy champion for 125 / 250 / 375 plus 75% bonus attack damage true damage, increased by 20% for each bleed stack on them, up to 250 / 500 / 750 plus 150% at five stacks, and if they die within 0.15 seconds after the hit your ultimate cooldown resets completely, its mana is refunded and you gain Noxian Might.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/23d9a7331e9019364dc22163676e858206a8fb18-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Diana": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "MOONSILVER BLADE",
        "nameAr": "نصل ضوء القمر",
        "descAr": "شرح مبسط: كل ضربة عادية ثالثة تكنس القريبين من هدفك بضرر سحري إضافي يزيد مع مستواك وقوة سحرك، وإلقاء مهارة يمنحك سرعة هجوم تبدأ من 30% وتتدرج مع مستواك مدة 4 ثوان. حضّر ضربتين قبل الدخول فتكون أول ضربة داخل الاشتباك هي ضربة الكنس.",
        "descEn": "Simple: every third basic attack cleaves enemies near your target for bonus magic damage growing with level and ability power, and casting an ability grants attack speed starting at 30% and scaling with level for 4 seconds. Prime two attacks before going in so your first attack inside is the cleave.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/48e1919a464e9999719470a28095018d9de21ec8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "CRESCENT STRIKE",
        "nameAr": "ضربة الهلال",
        "descAr": "شرح مبسط: تكلفتها 50 / 55 / 60 / 65 مانا وانتظارها 8 / 7 / 6 / 5 ثوان. قوس قمري يلحق ضررا سحريا قدره 60 / 105 / 150 / 195 زائد 70% من قوة سحرك ويضع علامة ضوء القمر مدة 3 ثوان ويكشف المصابين، والعلامة شرط إعادة ضبط المهارة الثالثة.",
        "descEn": "Simple: costs 50 / 55 / 60 / 65 mana, cooldown 8 / 7 / 6 / 5 seconds. A lunar arc dealing 60 / 105 / 150 / 195 plus 70% ability power magic damage, afflicting enemies with Moonlight for 3 seconds and revealing them; Moonlight is what resets skill 3.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e90909bd2fd64569415e5a5d72444fb8913cc71e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "PALE CASCADE",
        "nameAr": "الشلال الشاحب",
        "descAr": "شرح مبسط: تكلفتها 70 مانا. درع قدره 50 / 80 / 110 / 140 زائد 40% من قوة سحرك وثلاث كرات تدور حولك مدة 5 ثوان وتنفجر عند لمس عدو، وإن انفجرت الثالثة حصلت على درع آخر بالمقدار نفسه يتكدس مع ما تبقى.",
        "descEn": "Simple: costs 70 mana. A shield of 50 / 80 / 110 / 140 plus 40% ability power and three orbs orbiting you for 5 seconds, exploding on enemy contact; when the third detonates you gain another shield of the same value, stacking with what remains.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/eeb23febb42ad327244fbb7473159ee0b9964535-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "LUNAR RUSH",
        "nameAr": "الاندفاع القمري",
        "descAr": "شرح مبسط: تكلفته 20 مانا وانتظاره 18 / 16 / 14 / 12 ثانية. تندفع إلى عدو بضرر سحري وتستهلك علامة ضوء القمر، وإن استهلكتها من هدفك نفسه نزل الانتظار إلى 0.5 ثانية فتندفع مرة ثانية فورا للملاحقة أو الخروج.",
        "descEn": "Simple: costs 20 mana, cooldown 18 / 16 / 14 / 12 seconds. Dash to an enemy for magic damage and consume Moonlight; consuming it from your target drops the cooldown to 0.5 seconds so you can dash again at once to chase or leave.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f2693fb876e179cd0cd8ab7a63eb7a3d296d2480-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "MOONFALL",
        "nameAr": "سقوط القمر",
        "descAr": "شرح مبسط: تكلفته 100 مانا وانتظاره 70 / 65 / 60 ثانية. منطقة تتسع حولك مدة شحن تصل إلى ثانية تبطئ من فيها بنسبة 20% وتعلّمهم، وتتحرك وتلقي مهاراتك أثناء الشحن، والهبوط يشد الأعداء ويبطئهم بنسبة 20% مدة ثانيتين وضرره يزيد مع الشحن حتى الضعف تقريبا.",
        "descEn": "Simple: costs 100 mana, cooldown 70 / 65 / 60 seconds. An expanding area around you charges for up to 1 second, slowing enemies inside by 20% and marking them while you move and cast; the fall drags enemies, slows them by 20% for 2 seconds, and its damage grows with charge up to roughly double.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/b455286831732745e1840396fb3afbbf5c2f388e-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "DrMundo": {
    "wrDiffAr": "في وايلد ريفت انتظار الكامنة 40 ثانية وأخذ العلبة يقلله 10 ثوان، والمهارة الأولى نسبتها ثابتة 20%، والمهارة الثانية مدتها 4 ثوان وعلاجها من الضرر المتحمل، والمهارة الثالثة تشتد حتى 60%، والمهارة الخارقة تفتح عند المستوى 5 وعلاجها 15 / 35 / 55%.",
    "wrDiffEn": "In Wild Rift the passive cooldown is 40 seconds and taking the canister cuts it by 10 seconds, skill 1 is a flat 20%, skill 2 lasts 4 seconds and heals from damage taken, skill 3 grows by up to 60%, and the ultimate unlocks at level 5 healing 15 / 35 / 55%.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "GOES WHERE HE PLEASES",
        "nameAr": "يذهب حيث يشاء",
        "descAr": "شرح مبسط: انتظارها 40 ثانية، تقاوم أول تثبيت وتدفع 3% من صحتك الحالية وتسقط علبة تعالجك بنسبة 4% من صحتك القصوى وتقلل الانتظار 10 ثوان إن مشيت عليها، وتتجدد صحتك بنسبة 1% من صحتك القصوى كل 5 ثوان.",
        "descEn": "Simple: 40 second cooldown; you resist the first immobilize, pay 3% of your current health and drop a canister that heals you for 4% of your maximum health and cuts the cooldown by 10 seconds if you walk over it, and you regenerate 1% of your maximum health every 5 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b0dd4fe2be33bdd3e7af378707126731de0c8c0e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "INFECTED BONESAW",
        "nameAr": "منشار العظم الملوث",
        "descAr": "شرح مبسط: انتظارها 40 ثانية، تقاوم أول تثبيت وتدفع 3% من صحتك الحالية وتسقط علبة تعالجك بنسبة 4% من صحتك القصوى وتقلل الانتظار 10 ثوان إن مشيت عليها، وتتجدد صحتك بنسبة 1% من صحتك القصوى كل 5 ثوان.",
        "descEn": "Simple: costs 50 health, 4 second cooldown, magic damage equal to 20% of the target current health, minimum 90, and a 40% slow for 2 seconds; a hit heals you, twice as much on a champion or monster.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/091e76cc15032518451cc6a8434da7b559e205a8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "HEART ZAPPER",
        "nameAr": "صاعق القلب",
        "descAr": "شرح مبسط: انتظارها 40 ثانية، تقاوم أول تثبيت وتدفع 3% من صحتك الحالية وتسقط علبة تعالجك بنسبة 4% من صحتك القصوى وتقلل الانتظار 10 ثوان إن مشيت عليها، وتتجدد صحتك بنسبة 1% من صحتك القصوى كل 5 ثوان.",
        "descEn": "Simple: costs 5% of your current health, cooldown 13 / 12 / 11 / 10 seconds; you electrocute yourself for 4 seconds storing part of the damage, and the detonation deals 20 / 40 / 60 / 80 magic damage and heals you for 30 / 35 / 40 / 45% of the damage taken if it hits a champion or monster.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/136b1e2f54efa5cc1c43ab209aba192c050da3de-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "BLUNT FORCE TRAUMA",
        "nameAr": "إصابة القوة الغاشمة",
        "descAr": "شرح مبسط: انتظارها 40 ثانية، تقاوم أول تثبيت وتدفع 3% من صحتك الحالية وتسقط علبة تعالجك بنسبة 4% من صحتك القصوى وتقلل الانتظار 10 ثوان إن مشيت عليها، وتتجدد صحتك بنسبة 1% من صحتك القصوى كل 5 ثوان.",
        "descEn": "Simple: costs 10 health, cooldown 8 / 7 / 7 / 6 seconds, 30 / 40 / 50 / 60 bonus attack damage growing as your health drops, and an empowered hit for 5 / 20 / 35 / 50 bonus damage increased by up to 60% based on missing health that flings whoever it kills.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/dea04d33b2f28efba5752bc0b16f31cd835ebd4d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "MAXIMUM DOSAGE",
        "nameAr": "الجرعة القصوى",
        "descAr": "شرح مبسط: انتظارها 40 ثانية، تقاوم أول تثبيت وتدفع 3% من صحتك الحالية وتسقط علبة تعالجك بنسبة 4% من صحتك القصوى وتقلل الانتظار 10 ثوان إن مشيت عليها، وتتجدد صحتك بنسبة 1% من صحتك القصوى كل 5 ثوان.",
        "descEn": "Simple: cooldown 70 / 65 / 60 seconds, unlocked at levels 5, 9 and 13, bonus health of 25 / 30 / 35% of your missing health, 15 / 25 / 35% movement speed and healing of 15 / 35 / 55% of your maximum health over 10 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/c3aac306cd79a33ffe3b30703d4e9c081e362223-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Draven": {
    "wrDiffAr": "في وايلد ريفت ذهب الشحنات 60 زائد 3 عن كل شحنة، والمهارة الأولى انتظارها أقصر ونسبتها أعلى، والمهارة الثانية انتظارها 10 ثوان، والمهارة الثالثة ضررها وبطؤها الأساسيان أعلى، والمهارة الخارقة تفتح عند المستوى 5 وانتظارها أقصر وتعدم من هبط دون الشحنات.",
    "wrDiffEn": "In Wild Rift stacks pay 60 plus 3 gold each, skill 1 has a shorter cooldown and higher ratio, skill 2 cooldown is 10 seconds, skill 3 base damage and slow are higher, and the ultimate unlocks at level 5 with a shorter cooldown and executes champions below the stacks.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "LEAGUE OF DRAVEN",
        "nameAr": "حلف درافن",
        "descAr": "شرح مبسط: إمساك فأس دوار أو قتل وحدة أو تدمير برج يمنحك شحنة إعجاب، وقتل بطل يستهلك الشحنات ويمنحك 60 زائد 3 ذهب عن كل شحنة، والموت يفقدك نصفها.",
        "descEn": "Simple: catching a Spinning Axe, killing a unit or destroying a turret grants an Adoration stack, a champion kill consumes the stacks for 60 plus 3 gold per stack, and dying loses half.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e7103b14b366e5e0f58a59107e820e8148eaf9c6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SPINNING AXE",
        "nameAr": "الفأس الدوار",
        "descAr": "شرح مبسط: تكلفتها 45 مانا وانتظارها 10 / 9 / 8 / 7 ثوان، وضربتك التالية تلحق ضررا إضافيا قدره 45 / 50 / 55 / 60 زائد 90 / 100 / 110 / 120% من قوة هجومك الإضافية، وإمساك الفأس المرتد يجهز آخر ويمكنك حمل فأسين.",
        "descEn": "Simple: costs 45 mana, cooldown 10 / 9 / 8 / 7 seconds, your next attack deals bonus damage of 45 / 50 / 55 / 60 plus 90 / 100 / 110 / 120% bonus attack damage, catching the ricochet readies another and you can hold two.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/5c9d5f18922fa553e748d9311685f46613805611-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BLOOD RUSH",
        "nameAr": "حرارة الدم",
        "descAr": "شرح مبسط: تكلفتها 40 / 35 / 30 / 25 مانا وانتظارها 10 ثوان، وتمنحك سرعة هجوم 25 / 30 / 35 / 40% مدة 3 ثوان وسرعة حركة 50 / 55 / 60 / 65% تتناقص خلال 1.5 ثانية، وإمساك فأس يعيد ضبطها.",
        "descEn": "Simple: costs 40 / 35 / 30 / 25 mana, cooldown 10 seconds, grants 25 / 30 / 35 / 40% attack speed for 3 seconds and 50 / 55 / 60 / 65% movement speed decaying over 1.5 seconds, and catching an axe resets it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/7abde75366de2cc1742acea6432f3abf41697b19-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "STAND ASIDE",
        "nameAr": "قف جانبًا",
        "descAr": "شرح مبسط: تكلفتها 70 مانا وانتظارها 15 / 14 / 13 / 12 ثانية، وتلحق ضررا قدره 75 / 120 / 165 / 210 زائد 50% من قوة هجومك الإضافية وتدفع الأعداء جانبا وتبطئهم بنسبة 25 / 30 / 35 / 40% مدة ثانيتين.",
        "descEn": "Simple: costs 70 mana, cooldown 15 / 14 / 13 / 12 seconds, deals 75 / 120 / 165 / 210 plus 50% bonus attack damage, knocks enemies aside and slows them by 25 / 30 / 35 / 40% for 2 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/7d13c4f940541575b69cb22a06d461f0af96ea43-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "WHIRLING DEATH",
        "nameAr": "زوبعة الموت",
        "descAr": "شرح مبسط: تكلفتها 100 مانا وانتظارها 70 / 65 / 60 ثانية وتفتح عند المستويات 5 و9 و13، وتلحق ضررا قدره 200 / 300 / 400 زائد 150% من قوة هجومك الإضافية ينقص بنسبة 5% مع كل هدف حتى 50% ويعود كاملا عند الانعكاس، وتعدم من هبطت صحته دون شحناتك.",
        "descEn": "Simple: costs 100 mana, cooldown 70 / 65 / 60 seconds, unlocks at levels 5, 9 and 13, deals 200 / 300 / 400 plus 150% bonus attack damage falling by 5% per target down to 50% and resetting on reversal, and executes champions below your stacks.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/9a8400e05e90632cfb60df06188fa731ee2ebc8f-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Ekko": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Z-DRIVE RESONANCE",
        "nameAr": "رنين الدافع الصفري",
        "descAr": "يؤدي توجيه ثالث هجوم أو تعويذة ضرر لذات الهدف إلى إلحاق ضرر سحر إضافي، كما يحصل إيكو على دفقة من السرعة إذا كان الهدف من الأبطال.",
        "descEn": "Every third attack or damaging spell on the same target deals bonus magic damage, and grants Ekko a burst of speed if the target is a champion.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9589c60f5329d26496ab94311c6eda2e1be33b0c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "TIMEWINDER",
        "nameAr": "معيد الزمن",
        "descAr": "يرمي إيكو قنبلة يدوية زمنية تنفجر لتشكيل حقل تشويه زمني عند ارتطامها بأحد أبطال العدو، حيث تبطئ وتلحق الضرر بكل الموجودين داخل الحقل. وبعد فترة قصيرة، تعود القنبلة اليدوية إلى إيكو، فتلحق الضرر على طريق عودتها أيضًا.",
        "descEn": "Ekko throws a temporal grenade that expands into a time-distortion field upon hitting an enemy champion, slowing and damaging anyone caught inside. After a delay, the grenade rewinds back to Ekko, dealing damage on its return.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/bb0ecba41db8d3f1cdd5cb284053bd58f49917c6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "PARALLEL CONVERGENCE",
        "nameAr": "التوافق الموازي",
        "descAr": "تُلحق هجمات إيكو الأساسية ضرر سحر إضافيًا بالأعداء منخفضي الصحة. ويمكنه إلقاء قدرة التوافق الموازي لشطر مجرى الزمن، حيث يكوّن حالة شاذة بعد بضع ثوانٍ تبطئ الأعداء في داخلها. وإذا دخل إيكو ضمن نطاق الحالة الشاذة، يكسب درعًا ويصعق الأعداء عبر تعليقهم ضمن الزمن.",
        "descEn": "Ekko's basic attacks deal bonus magic damage to low health enemies. He can cast Parallel Convergence to split the timeline, creating an anomaly after a few seconds that slows enemies caught inside. If Ekko enters the anomaly, he gains shielding and stuns enemies by suspending them in time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/055c1a1a4100c479fcaa1ce01a5a607f9fcee22c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "PHASE DIVE",
        "nameAr": "الغوص الطوري",
        "descAr": "يتدحرج إيكو مراوغًا أثناء شحن الدافع الصفري لديه. ويُلحق هجومه التالي ضررًا إضافيًا ويحرف مسار عالم الواقع، مما يجعله ينفذ الانتقال السريع إلى هدفه.",
        "descEn": "Ekko rolls evasively while charging up his Z-Drive. His next attack deals bonus damage and warps reality, teleporting him to his target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/fff8496d1fec4f7f3908f95c559980152eb48845-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "CHRONOBREAK",
        "nameAr": "كسر الزمن",
        "descAr": "يفتت إيكو مجراه الزمني، فيصبح غير قابل للاستهداف ويعود بالزمن إلى لحظة أفضل بالنسبة له. ثم يعود إلى النقطة التي كان فيها بعد بضع ثوانٍ، ويعالج بنسبة مئوية من الضرر المتلقى خلال تلك المدة. ويتلقى الأعداء بجوار منطقة وصوله ضررًا ضخمًا.",
        "descEn": "Ekko shatters his timeline, becoming untargetable and rewinding to a more favorable point in time. He returns to whenever he was a few seconds ago, and heals for a percentage of the damage received in that duration. Enemies near his arrival zone take massive damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/ecd1af4b45ea957dc369a91df31bf39f1e33a6dc-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Evelynn": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DEMON SHADE",
        "nameAr": "ظل الشيطان",
        "descAr": "عند تواجدها خارج القتال، تدخل إيفلين في هيئة ظل الشيطان. تعالج هيئة ظل الشيطان إيفلين عندما تنخفض صحتها، كما تمنحها تأثير التمويه بعد المستوى 5.",
        "descEn": "When out of combat, Evelynn enters Demon Shade. Demon Shade heals Evelynn when she is low on health and grants Camouflage after level 5.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/204da58dade31ef684fc76296ae595722b93ce43-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "HATE SPIKE",
        "nameAr": "شوكة الكراهية",
        "descAr": "تضرب إيفلين بسوطها مرتين، فتلحق الضرر بأول وحدة تصيبها. بعد ذلك، تستطيع إيفلين إعادة الإلقاء لإطلاق خيط آخر من الأشواك على الخصوم في الجوار.",
        "descEn": "Evelynn strikes out with her lasher twice, dealing damage to the first unit hit. Then, Evelynn can re-cast to shoot another line of spikes at nearby foes.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/9081503869757523aeed6f99ade96cffe9838ff3-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ALLURE",
        "nameAr": "الجاذبية",
        "descAr": "تحلّ إيفلين لعنتها على هدفها، مما يجعل هجومها أو تعويذتها التالية بعد فترة قادرة على إبطاء أو سحر هدفها، حسب وقت اللعنة، كما تقلص مقاومة سحره.",
        "descEn": "Evelynn curses her target, causing her next attack or spell after a delay to slow or charm her target, based on time cursed, and reduce their magic resist.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/2266643d9f8d3d505df00cf3db0c819ccb0fc71d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "WHIPLASH",
        "nameAr": "لسعة السوط",
        "descAr": "تلسع إيفلين هدفها بسوطها، فتلحق به الضرر. ثم تكتسب سرعة حركة لفترة قصيرة. عند الخروج من هيئة ظل الشيطان، تسحب لسعة السوط إيفلين باتجاه هدفها.",
        "descEn": "Evelynn whips her target with her Lasher, dealing damage. She then gains movement speed for a short duration. When exiting Demon Shade, Whiplash pulls Evelynn to her target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/9acd9a4142a208abdc739a988c315fc4cac17720-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "LAST CARESS",
        "nameAr": "اللمسة الأخيرة",
        "descAr": "تصبح إيفلين غير قابلة للاستهداف لفترة وجيزة وتدمر المنطقة الموجودة أمامها قبل أن تقطع مسافة بعيدة عائدة إلى الخلف.",
        "descEn": "Evelynn briefly goes untargetable and decimates the area in front of her before warping backwards a long distance.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/589f01487716aa00da95b8f9236768bec43c8e0f-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Ezreal": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Rising Spell Force",
        "nameAr": "قوة التعويذة الصاعدة",
        "descAr": "يكسب إزريال سرعة هجوم إضافية في كل مرة يصيب فيها تعويذة بنجاح، قابلة للتكديس حتى 4 مرات.",
        "descEn": "Ezreal gains increasing Attack Speed each time he successfully hits a spell, stacking up to 4 times.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/23fa797f779dae3db16d6c2dad0568d0aa14af22-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Mystic Shot",
        "nameAr": "الرمية الغامضة",
        "descAr": "يطلق إزريال صاعقة طاقة تلحق الضرر وتقلص كل فترات تبريده بشكل طفيف إن أصابت وحدة معادية.",
        "descEn": "Ezreal fires a damaging bolt of energy which reduces all of his cooldowns slightly if it strikes an enemy unit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/28e779a46c7103067d17cf91ef976b2f58621144-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Essence Flux",
        "nameAr": "دفقة الجوهر",
        "descAr": "يطلق إزريال كرة تلتصق بأول عدو أو هدف تصيبه. وإن أصاب إزريال عدوًا بالكرة فهي تنفجر وتلحق الضرر.",
        "descEn": "Ezreal fires an orb that sticks to the first champion or objective hit. If Ezreal hits an enemy with the orb, it detonates and deals damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/983025d2de4dc48b591a826e162be27c1212ad7c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Arcane Shift",
        "nameAr": "الانزياح الخفي",
        "descAr": "ينتقل إزريال بسرعة إلى موقع مجاور ويطلق صاعقة موجهة تضرب أقرب وحدات العدو. وتعطي الأولوية للأعداء المصابين بدفقة الجوهر.",
        "descEn": "Ezreal teleports to a target nearby location and fires a homing bolt which strikes the nearest enemy unit. Prioritizes enemies stuck with Essence Flux.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/bf066efa4c882272086fd78fa80d2c39c5fc5177-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Trueshot Barrage",
        "nameAr": "وابل الرميات الحقيقية",
        "descAr": "يتحضر إزريال قبل إطلاق وابل قوي من الطاقة يلحق ضررًا ضخمًا بكل وحدة يمر عبرها (يتقلص الضرر الملحق بالأتباع والوحوش غير الملحميين).",
        "descEn": "Ezreal winds up before firing a powerful barrage of energy that deals massive damage to each unit it passes through (damage is reduced for minions and non-epic monsters).",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8186530fdd1c9c2a8125e9335097d1a5e9aea0ed-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Fiddlesticks": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "A HARMLESS SCARECROW",
        "nameAr": "فزاعة مسالمة",
        "descAr": "عند المشاركة في قتل عدو، يترك فيدل ستيكس خلفه فزاعة قابلة للتحريك. تتحرك الفزاعة نحو أقرب بطل عدو وتنفجر عند قتله أو بعد عدة ثوانٍ، فتسبب الخوف.",
        "descEn": "When participating in a takedown Fiddlesticks leaves behind a movable scarecrow. The scarecrow will move toward the nearest enemy champion and explode when killed or after several seconds, causing fear.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/6dac9830dd7bf34eb5bc4e84be5a797b87cd1358-512x512.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "TERRIFY",
        "nameAr": "ترويع",
        "descAr": "تأثير كامن: عندما يكون فيدل ستيكس خارج القتال لفترة زمنية أطول ويكون غير مرئي لوحدات العدو، أو يبقى ثابتًا لفترة قصيرة، فإن قدرته التالية تخيف الهدف. يُطلق فيدل ستيكس غرابًا على هدف، مما يُلحق ضرر السحر به ويخيفه. يُلحق الغراب ضررًا إضافيًا إذا كانت الوحدة قد خضعت لتأثير الخوف مؤخرًا.",
        "descEn": "Passive: When Fiddlesticks is out of combat for a longer time period and is invisible to enemy units, or has been stationary for a short period, its next skill will fear the target. Fiddlesticks launches a raven at a target, dealing magic damage and fear. The raven deals bonus damage if the unit has been terrified recently.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1dc7ce0dead322408e8f8845ff1063620f1f6b5f-512x512.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BOUNTIFUL HARVEST",
        "nameAr": "حصاد وافر",
        "descAr": "يستنزف فيدل ستيكس الصحة من الأعداء في الجوار، فيلحق ضرر إجهازٍ إضافيًا في نهاية مدتها. أثناء التحضير، يتم إبطاء فيدل ستيكس ولا يمكنه إلقاء أي من القدرات الأخرى.",
        "descEn": "Fiddlesticks drains health from nearby enemies, dealing bonus execute damage at the end of the duration. During channeling, Fiddlestick is slowed and cannot cast any other abilities.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/573a40d34b9cc23b8d30b2479f6d7503addb7e00-512x512.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "REAP",
        "nameAr": "حصد",
        "descAr": "يضرب فيدل ستيكس المنطقة بمنجله، مما يبطئ كل الأعداء المصابين ويسكت الأعداء المصابين في مركز الضربة.",
        "descEn": "Fiddlesticks slashes an area with its scythe, slowing all enemies hit and silencing enemies hit in the center of the slash.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/ea791ca077627e148df36589c627501b7609503a-512x512.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "CROWSTORM",
        "nameAr": "عاصفة الغربان",
        "descAr": "تحتشد مجموعة من الغربان الهائجة حول فيدل ستيكس، حيث تلحق الضرر في الثانية بكل وحدات العدو في المنطقة.",
        "descEn": "A murder of crows flock wildly around Fiddlesticks, dealing damage per second to all enemy units in the area.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f9abcf2ad25eb471295e8dadd2f13554443b5272-512x512.jpg?accountingTag=WR"
      }
    ]
  },
  "Fiora": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Duelist's Dance",
        "nameAr": "رقصة المبارز",
        "descAr": "تتحدى فيورا أبطال العدو في الجوار بأن يتفادوها، فتحدد اتجاهًا تنوي محاولة الهجوم منه. وإن كان بإمكانها إكمال تحديها الشخصي، تتلقى تعزيزًا بسيطًا وتحدد اتجاهًا جديدًا.",
        "descEn": "Fiora challenges nearby enemy Champions to dodge her. She calls out a direction from which she will try to strike. If she can complete her own challenge, she receives a small bonus and calls out a new direction.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/670323b63d638d53c6e891d72014a4a4d4343dcb-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Lunge",
        "nameAr": "الاندفاع",
        "descAr": "تندفع فيورا في اتجاه معين وتطعن عدوًا قريباً لتلحق به الضرر المادي وتطبق تأثيرات عند الإصابة.",
        "descEn": "Fiora lunges in a direction and stabs a nearby enemy, dealing physical damage and applying on-hit effects.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b08a5e102f4d879f83ed1ce4f283a464ac9d4269-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Riposte",
        "nameAr": "الهجوم المضاد",
        "descAr": "تتفادى فيورا كل الضرر والمعطلات لفترة وجيزة ثم توجه طعنة في اتجاه معين. تبطئ هذه الطعنة أول بطل معاد تصيبه، أو تصعقه إن قامت فيورا بصد تأثير شل الحركة بواسطة هذه القدرة.",
        "descEn": "Fiora parries all incoming damage and disables for a short time, then stabs in a direction. This stab slows the first enemy champion hit, or stuns them if Fiora blocked an immobilizing effect with this ability.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/ee61fa9633bffc65d88847f42a45e51504bb90ba-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Bladework",
        "nameAr": "مهارة المبارزة",
        "descAr": "تتمتع فيورا بسرعة هجوم إضافية في الهجمتين التاليتين. يبطئ الهجوم الأول الهدف، أما الثاني فيوجه إليه ضربة حرجة.",
        "descEn": "Fiora has increased attack speed for the next two attacks. The first attack slows the target, and the second attack will critically strike.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/2328754e8658352023701552af128c3320804987-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Grand Challenge",
        "nameAr": "التحدي الأكبر",
        "descAr": "تكشف فيورا جميع المؤشرات الحيوية الأربعة على بطل معاد وتكسب سرعة الحركة أثناء التواجد قربه. وإن أصابت فيورا المؤشرات الحيوية الأربعة كلها، أو إن مات الهدف بعد إصابتها لمؤشر واحد على الأقل، تعالج فيورا وحلفاؤها في المنطقة خلال الثواني القليلة التالية.",
        "descEn": "Fiora reveals all four Vitals on an enemy champion and gains movement speed while near them. If Fiora hits all 4 Vitals or if the target dies after she has hit at least one, Fiora and her allies in the area are healed over the next few seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/77ad61038a528053c137eea65d75e87410ffd694-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Fizz": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "SEASTONE TRIDENT",
        "nameAr": "رمح صخر البحر الثلاثي",
        "descAr": "تلحق هجمات فيز ضررًا إضافيًا بمرور الوقت.",
        "descEn": "Fizz's attacks deal additional damage over time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9a6abbe76fc8ded3f349649e04751e216f976313-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Urchin Strike",
        "nameAr": "ضربة القنفذ",
        "descAr": "يندفع فيز عبر هدفه، حيث يلحق ضرر السحر ويطبق التأثيرات عند الإصابة.",
        "descEn": "Fizz dashes through his target, dealing magic damage and applying on hit effects.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/a405bc875edd56a7faa7b6dec3f0143ce95236a9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "RENDING WAVE",
        "nameAr": "موجة التمزيق",
        "descAr": "يقوي هجوم فيز التالي لإلحاق ضرر إضافي، ويؤدي قتل وحدة إلى إعادة تعيين فترة تبريد موجة التمزيق. وتلحق الهجمات الإضافية المزيد من الضرر.",
        "descEn": "Empowers Fizz' next attack to deal bonus damage, and killing a unit resets Rending Wave's cooldown. Additional attacks deal more damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/c9f260d44a280e70651cf98b598483ee6649598b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Playful / Trickster",
        "nameAr": "لعوب / محتال",
        "descAr": "يقفز فيز في الهواء، ويهبط بشموخ فوق رمحه ليصبح غير قابل للاستهداف. ومن هذا الموضع، يستطيع فيز ضرب الأرض أو اختيار القفز ثانية قبل الضرب عند نزوله.",
        "descEn": "Fizz hops into the air, landing gracefully upon his spear and becoming untargetable. From this position, Fizz can either slam the ground or choose to jump again before smashing back down.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/da240f73137f84a0cc776ac8418582660681c556-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Chum the Waters",
        "nameAr": "مصاحبة المياه",
        "descAr": "يرمي فيز سمكة في اتجاه معين تلتصق بأي بطل تلمسه، مما يبطئ الهدف. وبعد فترة قصيرة، تنبثق سمكة قرش من الأرض، وتطيح بالهدف في الهواء، كما تطيح بأي عدو في الجوار جانبًا. ويتلقى كل الأعداء المصابين ضرر سحر ويتم إبطاؤهم.",
        "descEn": "Fizz tosses a fish in a direction that attaches to any champion that touches it, slowing the target. After a short delay, a shark erupts from the ground, knocking up the target and knocking any nearby enemies aside. All enemies hit are dealt magic damage and slowed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/728b6b46da5a317bcb22582ac505e1a68a44ad90-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Galio": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "COLOSSAL SMASH",
        "nameAr": "التحطيم الهائل",
        "descAr": "كل بضع ثوان، يلحق هجوم غاليو الأساسي التالي ضرر سحر إضافيًا في منطقة معينة. يكسب غاليو سرعة هجوم عند تفعيل تأثير التحطيم الهائل. عندما تصيب قدرةٌ وحشًا خارقًا أو بطلًا معاديًا، تقلص فترة تبريد التحطيم الهائل بمقدار 3 ثوانٍ. لا يمكن تفعيل هذا التأثير إلا مرة واحدة لكل إلقاء.",
        "descEn": "Every few seconds, Galio's next basic attack deals bonus magic damage in an area. Galio gains attack speed when Colossal Smash is up. When an ability hits an epic monster or enemy champion, it reduces the cooldown of Colossal Smash by 3 seconds. This effect can only be triggered once per cast.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/3a2ee2db9d8184c2ecdcee4cf85d8f36cd97f8ae-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "WINDS OF WAR",
        "nameAr": "رياح الحرب",
        "descAr": "يطلق غاليو عصفتي ريح تندمجان متحولتين إلى إعصار ضخم يلحق الضرر بمرور الوقت.",
        "descEn": "Galio fires two windblasts that converge into a large tornado that deals damage over time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/823b17647ae9b1ddfe90022a8b58f7c64974c95e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SHIELD OF DURAND",
        "nameAr": "درع دوراند",
        "descAr": "يشحن غاليو وضعية دفاعية، فيتحرك ببطء. عقب إطلاق الشحنة، يستفز غاليو أبطال العدو في الجوار ويلحق بهم الضرر.",
        "descEn": "Galio charges a defensive stance, moving slowly. Upon releasing the charge, Galio will taunt and damage nearby enemy champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/a4cacd61c02fddb8147dc2c66356ea4bedb097f5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "JUSTICE PUNCH",
        "nameAr": "لكمة العدالة",
        "descAr": "يتراجع غاليو لفترة وجيزة ويشحن وضعيته، فيلحق الضرر بأول بطل معادٍ يصادفه ويطيح به في الهواء.",
        "descEn": "Galio will briefly step back and charge, damaging and knocking up the first enemy champion he encounters.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/e43d45e368c126f1442cff38d640cbecf168d33a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "HERO'S ENTRANCE",
        "nameAr": "دخول الأبطال",
        "descAr": "يحدد غاليو موقع أحد الحلفاء كنقطة هبوط له، فيمنح كل الحلفاء في المنطقة درعًا سحريًا. وبعد فترة، يحط غاليو بقوة على الموقع، مطيحًا بالأعداء القريبين.",
        "descEn": "Galio designates an ally's position as his landing spot, granting all allies in the area a magic shield. After a delay Galio smashes down location, knocking up nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/768f89f003877ad72f75ffe194454134f78d24b0-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Garen": {
    "wrDiffAr": "في وايلد ريفت: مهارة Judgment (3) بتعمل دمج حرج (Crit) في حافة الدائرة وبتضرب بـ Spin أسرع على الموبايل.",
    "wrDiffEn": "Wild Rift difference: Judgment (3) deals critical damage on its outer edge!",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Perseverance",
        "nameAr": "مثابرة",
        "descAr": "إن لم يتلق غارين أي ضرر أو قدرة عدو مؤخرًا، فهو يعيد توليد نسبة مئوية من كامل صحته كل ثانية.",
        "descEn": "If Garen has not recently been struck by damage or enemy abilities, he regenerates a percentage of his total health each second.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/3e3d2e20a694c5ac12f1957dbfa7f56cfe4fd5b3-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Decisive Strike",
        "nameAr": "ضربة حاسمة",
        "descAr": "يكسب غارين دفقة سرعة حركة، فيتحرر من جميع تأثيرات الإبطاء التي أصابته. ويصيب هجومه التالي منطقة حيوية عند خصمه، مما يلحق ضررًا إضافيًا به ويسكته.",
        "descEn": "Garen gains a burst of movement speed, breaking free of all slows affecting him. His next attack strikes a vital area of his foe, dealing bonus damage and silencing them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/01de0141e9db61e06c10dbc6f946650ddcc4476a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Courage",
        "nameAr": "شجاعة",
        "descAr": "يقلص غارين الضرر المتلقى لفترة قصيرة، ويكسب مقاومة إضافية للتحكم الجماعي.",
        "descEn": "Garen reduces damage taken for a short time, and gains bonus resistance to crowd control.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/f6839d73df499cc863d2b28c56b1004ac0a9c065-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Judgment",
        "nameAr": "الحساب",
        "descAr": "يدوّر غارين سيفه حول نفسه بسرعة، فيلحق الضرر المادي بالأعداء المحيطين. تُسدد ضربة حاسمة للأعداء المصابين بحدِّ عاصفة النصال.",
        "descEn": "Garen rapidly spins his sword around his body, dealing physical damage to nearby enemies. Enemies hit by the bladestorm's edge are critically struck.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/83cf33a4625f25572a6efab310576e03d32024a4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Demacian Justice",
        "nameAr": "عدالة ديماسية",
        "descAr": "يناشد غارين جبروت ديماسيا لمحاولة إعدام بطل معادٍ، ملحقًا الضرر في منطقة تحيط بهدفه.",
        "descEn": "Garen calls upon the might of Demacia to attempt to execute an enemy champion, dealing damage in an area around his target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/27bc2e231bc65fdb9d6e7edf0fa20327a3d221ca-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Gnar": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "RAGE GENE",
        "nameAr": "RAGE GENE",
        "descAr": "Gnar generates Rage when dealing and receiving damage. At maximum Rage his next ability will transform him into Mega Gnar, granting increased health, armor, magic resistance, and attack. Back in his Mini Gnar form he will still gain move speed and attack speed and range.",
        "descEn": "Gnar generates Rage when dealing and receiving damage. At maximum Rage his next ability will transform him into Mega Gnar, granting increased health, armor, magic resistance, and attack. Back in his Mini Gnar form he will still gain move speed and attack speed and range.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/780f09821c45e23b9098fa8780b5d4338fb9b633-128x128.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BOOMERANG THROW / BOULDER TOSS",
        "nameAr": "BOOMERANG THROW / BOULDER TOSS",
        "descAr": "Gnar throws a boomerang that damages and slows enemies it hits before returning to him. If he catches the boomerang its cooldown is reduced. Mega Gnar instead throws a boulder that stops on the first unit hit, damaging and slowing everything nearby. It can then be picked up to reduce the cooldown.",
        "descEn": "Gnar throws a boomerang that damages and slows enemies it hits before returning to him. If he catches the boomerang its cooldown is reduced. Mega Gnar instead throws a boulder that stops on the first unit hit, damaging and slowing everything nearby. It can then be picked up to reduce the cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d3180c6ae7decd93190653c7ada7cc89eae97e10-128x128.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "HYPER / WALLOP",
        "nameAr": "HYPER / WALLOP",
        "descAr": "Gnar's attacks and spells hype him up, dealing bonus damage and granting him Move Speed. Mega Gnar is too enraged to be hyper and instead can rear up on his hind legs and smash down on the area in front of him, stunning enemies in an area.",
        "descEn": "Gnar's attacks and spells hype him up, dealing bonus damage and granting him Move Speed. Mega Gnar is too enraged to be hyper and instead can rear up on his hind legs and smash down on the area in front of him, stunning enemies in an area.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/862ff235e9023f526d2579c1259653a4d09a5ef5-128x128.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "HOP / CRUNCH",
        "nameAr": "HOP / CRUNCH",
        "descAr": "Gnar leaps to a location and bounces off the head of any unit he lands on, traveling further. Mega Gnar is too large to bounce and instead lands with earth-shattering force, dealing damage in an area around him.",
        "descEn": "Gnar leaps to a location and bounces off the head of any unit he lands on, traveling further. Mega Gnar is too large to bounce and instead lands with earth-shattering force, dealing damage in an area around him.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d18caee7df90516fbd872c89b245f9dc88b3508a-128x128.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "GNAR!",
        "nameAr": "GNAR!",
        "descAr": "Mega Gnar throws everything around him in a chosen direction, dealing damage and slowing them. Any enemy that hits a wall is stunned and takes bonus damage.",
        "descEn": "Mega Gnar throws everything around him in a chosen direction, dealing damage and slowing them. Any enemy that hits a wall is stunned and takes bonus damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/84d5e92de7d9f434bdbb8ca35ded2d85a4ca00ed-128x128.png?accountingTag=WR"
      }
    ]
  },
  "Gragas": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Happy Hour",
        "nameAr": "ساعة التخفيضات",
        "descAr": "يخضع غراغاس للعلاج بشكل دوري لدى استخدامه لقدرة.",
        "descEn": "Gragas periodically heals upon using an ability.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/c19c83ad1e82baecf45d7b2796792d6d27dbf6b9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Barrel Roll",
        "nameAr": "دحرجة البرميل",
        "descAr": "يدحرج غراغاس برميله إلى موقع معين، حيث يمكن تفعيله للانفجار أو ينفجر من تلقاء نفسه بعد 3 ث. ويتعرض الأعداء المصابون بالانفجار إلى إبطاء سرعة حركتهم.",
        "descEn": "Gragas rolls his cask to a location, which can be activated to explode or will explode on its own after 3 seconds. Enemies struck by the blast have their Movement Speed slowed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/dd6a35997502bc3f7f41c9d0394d9ff0abace285-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Drunken Rage",
        "nameAr": "غضب مخمور",
        "descAr": "يتجرع غراغاس الشراب من برميله لمدة 1 ثانية. وبعد انتهائه، يصبح معززًا بحالته الثملة، فيلحق ضرر السحر بكل الأعداء المحيطين لدى هجومه الأساسي التالي، ويقلص الضرر المتلقى.",
        "descEn": "Gragas guzzles down brew from his cask for 1 second. After finishing, he becomes drunkenly empowered, dealing magic damage to all nearby enemies on his next basic attack and reducing damage received.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/2e64b237e7186e7857ab4b01c83dd9371ff3b7a2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Body Slam",
        "nameAr": "الضربة الجسدية",
        "descAr": "يندفع غراغاس إلى موقع معين ويصطدم بأول وحدة معادية يصادفها، مما يلحق الضرر بكل وحدات العدو المحيطة ويصعقها.",
        "descEn": "Gragas charges to a location and collides with the first enemy unit he comes across, dealing damage to all nearby enemy units and stunning them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1c0a37f1132b68a257c33a883499bd8e300d8ad2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Explosive Cask",
        "nameAr": "برميل متفجر",
        "descAr": "يقذف غراغاس ببرميله إلى موقع معين، حيث يلحق الضرر ويطيح بالأعداء ضمن نطاق الانفجار إلى الخلف.",
        "descEn": "Gragas hurls his cask to a location, dealing damage and knocking back enemies caught in the blast radius.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/65c872d529c771b12d7f393df180bf38d72b9c8e-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Graves": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "New Destiny",
        "nameAr": "قدر جديد",
        "descAr": "يمتلك شوتجن غريفز بعض الخصائص الفريدة. ويجب عليه إعادة التلقيم عندما تنفد ذخيرته. تطلق الهجمات 4 رصاصات لا يمكنها اختراق الوحدات. وتتم الإطاحة بغير الأبطال المصابين بعدة رصاصات إلى الخلف.",
        "descEn": "Graves' shotgun has some unique properties. He must reload when he runs out of ammo. Attacks fire 4 bullets, which cannot pass through units. Non-champions struck by multiple bullets are knocked back.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b6a550d5daf4a43b8f803fb6a7bae8b4ef883b8c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "End of the Line",
        "nameAr": "نهاية الخط",
        "descAr": "يطلق غريفز قذيفة متفجرة تنفجر بعد 1.5 ثانية، أو 0.25 ثانية إن ارتطمت بالأرض.",
        "descEn": "Graves fires an explosive shell that detonates after 1.5 seconds, or 0.25 seconds if it strikes terrain.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/27618aaf3e5ba62b149c9f66d2d621d770b3f6fa-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Smoke Screen",
        "nameAr": "الستار الدخاني",
        "descAr": "يطلق غريفز قذيفة دخانية على منطقة معينة، مما ينشر سحابة دخانية تقلص مدى الرؤية. ويتلقى الأعداء الذين يصيبهم الانفجار الأساسي ضرر السحر وتتقلص سرعة حركتهم لفترة وجيزة.",
        "descEn": "Graves fires a smoke canister at the target area creating a cloud of smoke that reduces sight range. Enemies caught in the initial impact are dealt magic damage and have their movement speed reduced briefly.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/e6010147d97a8ff41af6681aa2631ccab9fac40e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Quickdraw",
        "nameAr": "السحب السريع",
        "descAr": "يندفع غريفز إلى الأمام ويكتسب تعزيزًا للدروع لبضعة ثوان. وإن اندفع غريفز باتجاه بطل معاد، يكتسب رزمتين متكدستين من الجسارة الحقيقية بدلًا من ذلك. وتؤدي إصابة الأعداء بالهجمات الأساسية إلى تخفيض فترة تبريد هذه المهارة وتجدد معزز المقاومة.",
        "descEn": "Graves dashes forward gaining an Armor boost for several seconds. If Graves dashes towards an enemy champion, gain two stacks of True Grit instead. Hitting enemies with basic attacks lowers the cooldown of this skill and refreshes the resistance boost.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d76a41808c113ba489cf5493172c11c215800889-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Collateral Damage",
        "nameAr": "الأضرار الجانبية",
        "descAr": "يطلق غريفز قذيفة متفجرة تلحق ضررًا كبيرًا بأول بطل تصيبه، وتطيح بغريفز إلى الخلف بسبب ارتداد السلاح. وبعد إصابتها لبطل أو بلوغ نهاية مداها، تنفجر القذيفة ملحقة الضرر ضمن مخروط.",
        "descEn": "Graves fires an explosive shell dealing heavy damage to the first champion it hits, and pushing Graves back from recoil. After hitting a champion or reaching the end of its range, the shell explodes dealing damage in a cone.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/2818f2873c12f695685441cf641b3a101994919b-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Gwen": {
    "wrDiffAr": "في وايلد ريفت: جوين ممتازة في الـ Baron Lane وبتذيب التانكات بـ True Damage ومحصنة جوه ضبابها المقدس (2).",
    "wrDiffEn": "Wild Rift Baron Lane powerhouse with Hallowed Mist (2) immunity and true damage snips.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "THOUSAND CUTS",
        "nameAr": "الألف جرح",
        "descAr": "تُلحِقُ هجمات غوين ضرر سحر إضافيًا بناءً على صحة الهدف. وهي تعالج جزءًا من الضرر الذي تُلحقه بالأبطال من خلال هذا التأثير.",
        "descEn": "Gwen's attacks deal bonus magic damage based on the target's health. She heals for a portion of the damage dealt to champions by this effect.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/302ffb4029c54364ac227e123438f7e2859d173a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SNIP SNIP!",
        "nameAr": "القص!",
        "descAr": "تقصُّ غوين بمقصها بصورة مخروطية حتى 6 مرات، مما يُلحِقُ ضرر سحر. تُلحِقُ غوين ضررًا حقيقيًا بالوحدات الموجودة في المركز وتُطبّق تأثيرها الكامن عليها في كل قَصَّةٍ بمقصّها.",
        "descEn": "Gwen snips her scissors in a cone up to 6 times dealing magic damage. Gwen deals true damage to units in the center and applies her passive to them on each snip.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1c36ac7936a4ab01d3f3a1ed259d92f0de84cb62-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "HALLOWED MIST",
        "nameAr": "الضباب المُقدّس",
        "descAr": "تستدعي غوين الضباب الذي يحميها من الأعداء خارجه. ولا يمكن استهدافها إلا من قبل الأعداء الذين يدخلون الضباب.",
        "descEn": "Gwen summons mist that protects her from enemies outside of it. She can only be targeted by enemies who enter the mist.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/549641995240d8657cbe60b5972c48fb72bda6bf-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SKIP 'N SLASH",
        "nameAr": "التخطي والقطع",
        "descAr": "تندفع غوين مسافة قصيرة ثم تكسب سرعة هجوم ونطاق هجوم وضرر سحر عند الإصابة لبضع ثوان. وإذا أصابت عدوًا خلال تلك الفترة، يتم تعويض جزء من فترة تبريد هذه القدرة.",
        "descEn": "Gwen dashes a short distance then gains Attack Speed, attack range, and magic damage on-hit for a few seconds. If she hits an enemy during that time, this ability's cooldown is partially refunded.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6f28ad05427d9530556b04f22d7cde2a3e994a56-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "NEEDLEWORK",
        "nameAr": "الإبر",
        "descAr": "ترمي غوين إبرة تُبطِئ من الأعداء المصابين وتُلحٍق ضرر سحر وتُطبّق قدرة \"الألف جرح\" على الأبطال المصابين. يمكن استخدام هذه القدرة حتى مرتين أخريين، وترمي مع كل إلقاء قدرة إبرًا إضافية وتلحق مزيدًا من الضرر.",
        "descEn": "Gwen hurls a needle that slows enemies hit, deals magic damage, and applies A Thousand Cuts to champions hit. This ability can be cast up to two more times, with each cast throwing additional needles and dealing more damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/d3630543bf9ccd8588a5218434eb4e3da1996727-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Hecarim": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "WARPATH",
        "nameAr": "طريق الحرب",
        "descAr": "يكسب هيكاريم ضرر هجوم يساوي نسبة مئوية من سرعة حركته الإضافية.",
        "descEn": "Hecarim gains Attack Damage equal to a percentage of his bonus Move Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/90699903eb0a05252107d0d833ad8bf546ddd976-96x96.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "RAMPAGE",
        "nameAr": "اهتياج",
        "descAr": "يضرب هيكاريم الأعداء المحيطين ملحقًا ضررًا ماديًا بهم. إذا ألحق هيكاريم الضرر بعدوٍ واحد على الأقل، يزيد ضرره ويخفض فترة تبريد قدرات الاهتياج التالية.",
        "descEn": "Hecarim cleaves nearby enemies dealing physical damage. If Hecarim damages at least one enemy, he increases the damage and lowers the cooldown of subsequent Rampages.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b61313dc1bb9e5387877b2779308f45aeca9b909-96x96.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SPIRIT OF DREAD",
        "nameAr": "روح الفزع",
        "descAr": "يكسب هيكاريم دروعًا ومقاومة سحر. يلحق هيكاريم ضرر سحرٍ بالأعداء في الجوار، ويكسب صحةً تعادل نسبة مئوية من أي ضرر يتلقاه أولئك الأعداء.",
        "descEn": "Hecarim gains Armor and Magic Resist. Hecarim deals magic damage to nearby enemies, and gains Health equal to a percentage of any damage those enemies suffer.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6acf3dba72d549f599fcaa2edb95f643a7fa79fb-96x96.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "DEVASTATING CHARGE",
        "nameAr": "اندفاع مدمر",
        "descAr": "يكسب هيكاريم سرعة حركة إضافية، ويستطيع التحرك عبر الوحدات لفترة قصيرة. يطيح هجومه التالي بالهدف إلى الخلف ويلحق ضررًا ماديًا إضافيًا حسب المسافة التي قطعها منذ تفعيل القدرة.",
        "descEn": "Hecarim gains increasing Move Speed and can move through units for a short duration. His next attack knocks the target back and deals additional physical damage based on the distance he has traveled since activating the ability.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/7b4048342aeb45771082de5832cac2429c02f634-96x96.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "ONSLAUGHT OF SHADOWS",
        "nameAr": "انقضاض الأشباح",
        "descAr": "يستدعي هيكاريم أطياف المغيرين ويندفع إلى الأمام، فيلحق ضرر سحرٍ في خطٍ مستقيم. يطلق هيكاريم موجة ارتجاجية في نهاية الاندفاع، مما يتسبب في فرار الأعداء المجاورين فَزعًا.",
        "descEn": "Hecarim summons spectral riders and charges forward, dealing magic damage in a line. Hecarim creates a shockwave when he finishes his charge, causing nearby enemies to flee in terror.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/5289af14ade94e53faa9f047749cb8f4f764882d-96x96.png?accountingTag=WR"
      }
    ]
  },
  "Heimerdinger": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "HEXTECH AFFINITY",
        "nameAr": "تقارب الهيكستيك",
        "descAr": "تكسب سرعة حركة أثناء الوجود قرب أبراج الحلفاء وأبراج الحماية التي نشرها هايمردينغر.",
        "descEn": "Gain Move Speed while near allied towers and turrets deployed by Heimerdinger.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/54ba6a436e6d23a0ef69cb8f9d00e065e24eeb86-256x256.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "H-28 G EVOLUTION TURRET",
        "nameAr": "برج الحماية المتطور إتش-28 جي",
        "descAr": "ينشر هايمردينغر برج حماية يحمل مدفع إطلاق نيران سريع مزود بهجوم شعاعي ثانوي (تلحق أبراج الحماية نصف الضرر بالأبراج).",
        "descEn": "Heimerdinger lays down a rapid-fire cannon turret equipped with a secondary pass-through beam attack (turrets deal half damage to towers).",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b4a989e45a5f85a909bc78e98e1f64d5b4f8b166-256x256.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "HEXTECH MICRO-ROCKETS",
        "nameAr": "صواريخ الهيكستيك المصغرة",
        "descAr": "يقوم هايمردينغر بإطلاق صواريخ بعيدة المدى تتجمع حول مؤشر تصويبه.",
        "descEn": "Heimerdinger fires long-range rockets that converge on his cursor.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/68a59d272e7e267b9eb67bf38b4ce9a72b807199-256x256.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "CH-2 ELECTRON STORM GRENADE",
        "nameAr": "قنبلة عاصفة الإلكترونات سي إتش-2",
        "descAr": "يرمي هايمردينغر قنبلة يدوية على موقع، ملحقًا الضرر بوحدات العدو، كما يصعق كل من تصيبه مباشرة ويبطئ الوحدات المحيطة.",
        "descEn": "Heimerdinger lobs a grenade at a location, dealing damage to enemy units, as well as stunning anyone directly hit and slowing surrounding units.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d399be64c3d6fe833038842e70f18bcfd16dfcc8-256x256.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "UPGRADE!!!",
        "nameAr": "ترقية!!!",
        "descAr": "يخترع هايمردينغر ترقية، مما يؤدي إلى زيادة تأثيرات تعويذته التالية.",
        "descEn": "Heimerdinger invents an upgrade, causing his next spell to have increased effects.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/ecdd57ea2714a6d37d60b36894d50796ccf4d07c-256x256.png?accountingTag=WR"
      }
    ]
  },
  "Hwei": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "SIGNATURE OF THE VISIONARY",
        "nameAr": "بصمة صاحب الرؤية المميزة",
        "descAr": "يلحق هواي الضرر بأبطال العدو، فيهيئهم لحركة إجهازه المميزة. تكمل الإصابة الثانية بصمته المميزة، والتي تنفجر بعد مهلة، فتلحق ضرر سحر بالأعداء في مداها.",
        "descEn": "Hwei damages enemy champions, priming them for his signature finisher. The second hit completes his signature, which detonates after a delay, dealing magic damage to enemies in range.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/52e66b4b6326bf330913b0293c230c22ac2b9139-650x650.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SUBJECT: DISASTER",
        "nameAr": "موضوع الرسم: الكارثة",
        "descAr": "يستبدل هواي قدراته بقوى تلحق الضرر: النار المدمرة: تطلق مقذوفًا ملتهبًا. الصاعقة القاطعة: تطلق صاعقة برق بعيدة المدى. الصدع المنصهر: تطلق دربًا ناريًا يستمر في الثوران.",
        "descEn": "Hwei replaces his abilities with damaging powers: Devastating Fire – fires a flaming projectile. Severing Bolt – casts a long range lightning strike. Molten Fissure – shoot a fiery path that keeps erupting.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/d06e045810edd5dfe365a61834da83dab2267baf-650x650.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SUBJECT: SERENITY",
        "nameAr": "موضوع الرسم: السكينة",
        "descAr": "يستبدل هواي القدرات بتعزيزات تأثيرات مساعدة: التيار العابر: تزيد سرعة الحركة. بِركة التأمل: تنشئ درعًا مائيًا. الأضواء المبهرة: تستعيد مانا وتلحق ضررًا إضافيًا.",
        "descEn": "Hwei replaces abilities with utility buffs: Fleeting Current – increases move speed. Pool of Reflection – creates water shields. Stirring Lights – restores mana and inflicts bonus damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/ff240447e932c37fc4549eb821d31418e5210a27-650x650.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SUBJECT: TORMENT",
        "nameAr": "موضوع الرسم: العذاب",
        "descAr": "يستبدل هواي القدرات بقوى إعاقة تحكم: وجه الرعب: تسبب الإخافة والإبطاء. نظرة الهاوية: ترسل قذيفةً موجهةً على شكل عين تمنح رؤية حقيقية. الفك المفترس: تسحب الأعداء لإلحاق الضرر بهم وإبطائهم.",
        "descEn": "Hwei replaces abilities with crowd control powers: Grim Visage – fears and slows. Gaze of the Abyss – sends homing missile eye with True Sight. Crushing Maw – draws in foes to damage and slow.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/dbe6a82a9cb269a918f9558fa47f1a3710762382-650x650.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "SPIRALING DESPAIR",
        "nameAr": "اليأس المتفاقم",
        "descAr": "يأسر هواي أبطال العدو في نطاق متسع يتسبب في الإبطاء وإلحاق الضرر، وينفجر عند بلوغه حجمه الأقصى، أو عند هلاك البطل.",
        "descEn": "Hwei captures enemy champions in an expanding field that slows and damages, exploding upon reaching maximum size, or the champion’s demise.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/f6562e76ee86e0cc66d8f219915a95b0d73975d8-650x650.png?accountingTag=WR"
      }
    ]
  },
  "Irelia": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "IONIAN FERVOR",
        "nameAr": "الحماس الأيوني",
        "descAr": "عندما تضرب إيريليا الأعداء بالتعويذات، فهي تكسب تكدسًا إضافيًا لسرعة الهجوم. ولدى بلوغ الحد الأقصى من التكدس، تكسب أيضًا ضرر إصابة إضافي.",
        "descEn": "When Irelia strikes enemies with spells she gains stacking bonus Attack Speed. At maximum stacks she also gains bonus damage on hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/f90827da91c3efa3f73d507acc40037da034e0ab-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BLADESURGE",
        "nameAr": "إشهار النصل",
        "descAr": "تندفع إيريليا إلى الأمام لضرب هدفها، حيث تعالج نفسها. إن كان الهدف موسومًا، أو مات من تأثير إشهار النصل، تتجدد فترة تبريدها.",
        "descEn": "Irelia dashes forward to strike her target, healing herself. If the target is Marked or dies to Bladesurge, its cooldown refreshes.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/bcbb01c79f2aa5ce06229c43932172f97cd1c06a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "DEFIANT DANCE",
        "nameAr": "رقصة التحدي",
        "descAr": "تشحن إيريليا ضربة تلحق ضررًا أكبر مع تقدم الشحن. وتتلقى ضررًا ماديًا مخفضًا أثناء الشحن.",
        "descEn": "Irelia charges a strike that deals more damage as she charges. She takes reduced physical damage during the charge.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/2a501bed85c1436430ac1c5d2ec0c2f95b5eeaad-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "FLAWLESS DUET",
        "nameAr": "ثنائي بلا عيوب",
        "descAr": "ترسل إيريليا نصلين يندمجان معًا. الأعداء الذين يتعرضون للنصلين يلحق بهم الضرر والصعق والوسم.",
        "descEn": "Irelia sends out two blades which converge on each other. Enemies caught in between are damaged, stunned and Marked.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/96cb9194ba5e8bf4cc8e6e322b73689ebf68ee3f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "VANGUARD'S EDGE",
        "nameAr": "النصل الحارس",
        "descAr": "تطلق إيريليا عددًا كبيرًا من النصال التي تنفجر خارجة لدى إصابة بطل معاد. ويتعرض الأعداء المصابون بالنصال إلى الضرر والوسم. وتشكل النصال بعد ذلك جدارًا يلحق الضرر ويبطئ الأعداء الذين يسيرون عبره.",
        "descEn": "Irelia fires a massive number of blades that explode outward upon hitting an enemy champion. Enemies hit by the blades are damaged and Marked. Afterwards the blades form a wall that will damage and slow enemies that walk through it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/dd3c3ff7307886ebb1505304319ae71ae3454da7-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Janna": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Tailwind",
        "nameAr": "الرياح الدافعة",
        "descAr": "تكسب جانا عبر تأثيرها الكامن سرعة حركة وتمنح الأبطال الحلفاء القريبين منها نفس المكافأة.",
        "descEn": "Janna passively gains move speed and gives nearby allied champions the same bonus.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/061869532af51bade4078584b3c19338347c83c9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Howling Gale",
        "nameAr": "عاصفة العواء",
        "descAr": "تستدعي جانا زوبعةً قوية تلحق ضررًا وتطيح بالأعداء في طريقها.",
        "descEn": "Janna summons a powerful whirlwind, dealing damage and knocking up enemies in its path.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e2600241a8a3589be4223e09a2c25ff6e73143ee-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Zephyr",
        "nameAr": "نسيم عليل",
        "descAr": "تكسب جانا سرعة حركة، وتؤثر روح رياح الطبيعة على أقرب بطلين في نطاقها، حيث تمنح سرعة حركةٍ للحلفاء وتلحق ضررًا بالأعداء.",
        "descEn": "Janna gains move speed. The wind spirit affects the two closest champions in range, granting move speed to allies and damaging enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/4a1d7fd7580f2fed8c63ed1b8f4a5b1ff145ad90-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Eye Of The Storm",
        "nameAr": "عين العاصفة",
        "descAr": "تستحضر جانا عاصفةً دفاعية تمنح درعًا لها أو لحليف أو لبرج حماية إذا كان هناك برجٌ في الجوار. كما يمنح هذا الدرع ضرر هجوم.",
        "descEn": "Janna conjures a defensive gale that shields herself, an ally, or a turret if one is in range. This shield also grants attack damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b01a77fe51a90602694c9d53e012fdba86c4dc2b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Monsoon",
        "nameAr": "الرياح الموسمية",
        "descAr": "تناشد جانا جبروت رياح الإنقاذ للإطاحة بالأعداء المحيطين إلى الخلف و علاج الحلفاء في الجوار.",
        "descEn": "Janna calls forth mighty winds of salvation, knocking back surrounding enemies and healing nearby allies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/134b2f9f318e45cd6e3f8afe9b1a1c2185eb00c2-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "JarvanIV": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Martial Cadence",
        "nameAr": "إيقاع عسكري",
        "descAr": "يلحق هجوم جارفان الرابع الأساسي الأول على عدو ضررًا ماديًا إضافيًا حسب صحته الحالية. ولا يمكن لهذا التأثير التكرر على ذات العدو خلال بضع ثوانٍ.",
        "descEn": "Jarvan's first basic attack on an enemy deals bonus physical damage based on their current Health. This effect cannot occur again on the same enemy for a few seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e24dbf99fd6f81bb48e84081fff46ebeb2b83943-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Dragon Strike",
        "nameAr": "ضربة التنين",
        "descAr": "يرمي جارفان الرابع رمحه فيلحق ضررًا ماديًا، كما يخفض دروع الأعداء في طريقه. يؤدي هذا أيضًا إلى سحب جارفان إلى معياره الديماسي، فيطيح بالأعداء في طريقه.",
        "descEn": "Jarvan IV extends his lance, dealing physical damage and lowering the Armor of enemies in its path. Additionally, this will pull Jarvan to his Demacian Standard, knocking up enemies in his path.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c071cb5323b90fe8697afe0d0229bf30c13e9f2e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Golden Aegis",
        "nameAr": "الدرع الذهبي",
        "descAr": "يدعو جارفان الرابع ملوك ديماسيا القدماء لحمايته من الأذى وإبطاء الأعداء المحيطين.",
        "descEn": "Jarvan IV calls upon the ancient kings of Demacia to shield him from harm and slow surrounding enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3b5d4389afaa2caf8fe52e66b3c057afd8ddf24d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Demacian Standard",
        "nameAr": "المعيار الديماسي",
        "descAr": "يحمل جارفان الرابع شموخ ديماسيا، مما يمنحه بشكل كامن سرعة هجوم إضافية. ويسمح تفعيل المعيار الديماسي لجارفان الرابع بزرع علم ديماسي يلحق ضرر السحر عند الاصطدام ويمنح سرعة هجوم لأبطال الحلفاء القريبين. أعد الإلقاء لإلقاء ضربة التنين إلى العلم تلقائيًا.",
        "descEn": "Jarvan IV carries the pride of Demacia, passively granting him bonus Attack Speed. Activating Demacian Standard allows Jarvan IV to place a Demacian flag that deals magic damage on impact and grants Attack Speed to nearby allied champions. Cast again to automatically cast Dragon Strike to the flag.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/450b75c357e0db316ece274694989f52d28447f2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Cataclysm",
        "nameAr": "الكارثة",
        "descAr": "يثب جارفان الرابع ببسالة مخترقًا قلب المعركة ويندفع صوب هدفه بقوة تحيل المنطقة المحيطة به إلى حلقة. ويتعرض الأعداء القريبون إلى الضرر في لحظة الصدمة.",
        "descEn": "Jarvan IV heroically leaps into battle at a target with such force that he terraforms the surrounding area to create an arena around them. Nearby enemies are damaged at the moment of impact.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/ee63b6658f44354ed8ec5f0176e5026c67ac577a-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Jax": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Relentless Assault",
        "nameAr": "اعتداء بلا هوادة",
        "descAr": "تزيد هجمات جاكس الأساسية المتعاقبة من سرعة هجومه باستمرار.",
        "descEn": "Jax's consecutive basic attacks continuously increase his Attack Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/2b8133159ea071b862df7c9a2a15bdec89fe3778-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Leap Strike",
        "nameAr": "ضربة قافزة",
        "descAr": "يقفز جاكس باتجاه وحدة. فإن كانت معادية، يضربها بسلاحه.",
        "descEn": "Jax leaps toward a unit. If they are an enemy, he strikes them with his weapon.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/730faac65b0511921c8c7e1b7ecf4fb094a58cb4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Empower",
        "nameAr": "تعزيز",
        "descAr": "يشحن جاكس سلاحه بالطاقة، مما يجعل هجومه التالي يلحق ضررًا إضافيًا.",
        "descEn": "Jax charges his weapon with energy, causing his next attack to deal additional damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/87fbc50e2c1871520327a22781b8eba95b5e3253-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Counter Strike",
        "nameAr": "الضربة المضادة",
        "descAr": "إن بسالة جاكس في القتال تسمح له بتفادي كل الهجمات القادمة لفترة قصيرة، ثم الرد بهجوم سريع معاكس، مما يصعق كل الأعداء المحيطين.",
        "descEn": "Jax's combat prowess allows him to dodge all incoming attacks for a short duration and then quickly counterattack, stunning all surrounding enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b5bf944216d9154eb78967666700641e0d3f49d7-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Grandmaster's Might",
        "nameAr": "جبروت الأستاذ الأعظم",
        "descAr": "يلحق كل ثالث هجوم على التوالي ضرر سحر إضافي. علاوة على أن جاكس يستطيع تفعيل قدرته لتعزيز عزمه، مما يزيد دروعه ومقاومة سحره لفترة قصيرة.",
        "descEn": "Every third consecutive attack deals additional Magic Damage. Additionally, Jax can activate this ability to strengthen his resolve, increasing his Armor and Magic Resist for a short duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1012cba4be0d426c6bfc99d531ae00ddc60427f1-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Jayce": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "HEXTECH CAPACITOR",
        "nameAr": "مكثف الهيكستيك",
        "descAr": "عندما يبدل جايس بين سلاحيه، يكسب سرعة حركة لفترة قصيرة.",
        "descEn": "When Jayce swaps weapons he gains movement speed for a short duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/55043dccfd2a0500d8c14320e5af100f71a56d25-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "TO THE SKIES! / SHOCK BLAST",
        "nameAr": "إلى السماء! / الانفجار الصادم",
        "descAr": "وضعية المطرقة: يقفز نحو عدو ليلحق به الضرر المادي ويبطئ الأعداء. وضعية المدفع: يطلق بلورة كهربائية تنفجر عند إصابة أحد الأعداء (أو عند بلوغ نهاية طريقها)، حيث تلحق الضرر المادي بجميع الأعداء الذين تصيبهم.",
        "descEn": "Hammer Stance: Leaps to an enemy dealing physical damage and slowing enemies. Cannon Stance: Fires an orb of electricity that detonates upon hitting an enemy (or reaching the end of its path) dealing physical damage to all enemies hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/18b5b9c0648d58101d0bab3e1581a8fc8e0cda5f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "LIGHTNING FIELD / HYPER CHARGE",
        "nameAr": "حقل الصواعق / الاندفاع المفرط",
        "descAr": "وضعية المطرقة: تأثير كامن: يستعيد المانا مع كل ضربة. تأثير نشط: يخلق حقل صواعق يلحق الضرر بالأعداء في الجوار لبضعة ثوان. وضعية المدفع: يكسب دفقة من الطاقة، مما يزيد من سرعة الهجوم إلى الحد الأقصى خلال بضعة هجمات.",
        "descEn": "Hammer Stance: Passive: Restores Mana per strike. Active: Creates a field of lightning damaging nearby enemies for several seconds. Cannon Stance: Gains a burst of energy, increasing Attack Speed to maximum for several attacks.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3a14f8a3de984b6bc166ac5c6e226af312352626-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "THUNDERING BLOW / ACCELERATION GATE",
        "nameAr": "ضربة الرعد / بوابة التسارع",
        "descAr": "وضعية المطرقة: يلحق ضرر السحر بعدو ويطيح به إلى الخلف لمسافة قصيرة. وضعية المدفع: يفتح بوابة تسارع تزيد سرعة حركة جميع أبطال الحلفاء الذي يمرون عبرها. إن تم إطلاق الانفجار الصادم عبر البوابة، تزداد سرعة الصاروخ ومداه وضرره.",
        "descEn": "Hammer Stance: Deals magic damage to an enemy and knocks them back a short distance. Cannon Stance: Deploys an Acceleration Gate increasing the Movement Speed of all allied champions who pass through it. If Shock Blast is fired through the gate the missile speed, range, and damage will increase.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/a9b3315405982bfefe35f351d9b98ca87a2f38c9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "MERCURY CANNON / MERCURY HAMMER",
        "nameAr": "المدفع الزئبقي / المطرقة الزئبقية",
        "descAr": "وضعية المطرقة: تتحول المطرقة الزئبقية إلى المدفع الزئبقي فتكتسب قدرات جديدة ومدى أبعد. ويقلص الهجوم الأول بهذه الهيئة دروع الهدف ومقاومته للسحر. وضعية المدفع: يتحول المدفع الزئبقي إلى المطرقة الزئبقية فتكتسب قدرات جديدة وزيادة في الدروع ومقاومة السحر. ويلحق الهجوم الأول بهذه الهيئة ضرر سحر إضافيًا.",
        "descEn": "Hammer Stance: Transforms the Mercury Hammer into the Mercury Cannon gaining new abilities and increased range. The first attack in this form reduces the target's Armor and Magic Resist. Cannon Stance: Transforms the Mercury Cannon into the Mercury Hammer gaining new abilities and increasing Armor and Magic Resist. The first attack in this form deals additional magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/cb70e4541ed6f48ba2fbd31947dcb02da3328e1c-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Jhin": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Whisper",
        "nameAr": "همسة",
        "descAr": "يعتبر مدفع جين اليدوي، همسة، أداة دقيقة مصممة لإلحاق ضرر كبير. ويتم إطلاقه بمعدل ثابت، ويحمل أربع طلقات فقط. ويشبع جين الطلقة الأخيرة بأشكال السحر الأسود لتحقيق ضربة حرجة وإلحاق ضرر إعدام إضافي. وعند تحقيق همسة لضربة حرجة، يلهم هذا جين بدفقة من سرعة الحركة.",
        "descEn": "Jhin's hand cannon, Whisper, is a precise instrument designed to deal superior damage. It fires at a fixed rate and carries only four shots. Jhin imbues the final bullet with dark magics to critically strike and deal bonus execute damage. Whenever Whisper crits, it inspires Jhin with a burst of movement speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e68c9203ae7b25e39a78d9486fbc04f736ef61de-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Dancing Grenade",
        "nameAr": "قنبلة الرقص",
        "descAr": "يطلق جين خرطوشًا سحريًا على عدو. ويمكنه إصابة حتى أربعة أهداف، ويكسب الضرر كلما قتل هدفًا.",
        "descEn": "Jhin launches a magical cartridge at an enemy. It can hit up to four targets and gains damage each time it kills.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/30d346e4c5cdadf6ef4c281cae0392aba29d8572-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Deadly Flourish",
        "nameAr": "ازدهار مميت",
        "descAr": "يطلق جين طلقة واحدة بمدى هائل. حيث تخترق الأتباع والوحوش، ولكنها تتوقف لدى إصابة أول بطل. وإن كان الهدف قد أصيب مؤخرًا على يد حلفاء جين، أو أفخاخ اللوتس، أو قد تعرض للضرر من قبل جين، فسيتم تثبيته في مكانه.",
        "descEn": "Jhin fires a single shot with incredible range. It pierces through minions and monsters, but stops on the first champion hit. If the target was recently struck by Jhin's allies, lotus traps, or damaged by Jhin, they are rooted.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d18698db86b50fc17aea51d87b9c1ba8b0c2fb89-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Captive Audience",
        "nameAr": "جمهور مفتون",
        "descAr": "ينصب جين فخ لوتس غير مرئي يزهر لدى المشي فوقه. ويبطئ الأعداء المحيطين قبل أن يلحق الضرر عبر انفجار من البتلات المسننة. عندما يقتل جين أحد أبطال العدو، يزهر فخ لوتس بجانب مكان قتله.",
        "descEn": "Jhin places an invisible lotus trap that blooms when walked over. It slows nearby enemies before dealing damage with an explosion of serrated petals. When Jhin kills an enemy champion, a lotus trap will bloom near where they were killed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/b45ed71cf0afe522207dd31177f9ce3f5a270c57-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Curtain Call",
        "nameAr": "نداء الستارة",
        "descAr": "يقوم جين بالتوجيه، حيث يحول الهمسة إلى مدفع ضخم محمول على الكتف. ويستطيع إطلاق 4 طلقات خارقة بأقصى مدى ممكن تخترق الأتباع والوحوش، ولكنها تتوقف لدى إصابة أول بطل. ويعيق الهمسة الأعداء المصابين، مما يبطئهم ويلحق ضرر الإعدام بهم. وتكون الطلقة الرابعة مثالية التصنيع، وقوتها هائلة، وتضمن تحقيق ضربة حرجة.",
        "descEn": "Jhin channels, transforming Whisper into a shoulder-mounted mega-cannon. It is able to fire 4 super shots at extreme range that pierce through minions and monsters, but stop on the first champion impacted. Whisper cripples enemies hit, which slows them and deals execute damage. The 4th shot is perfectly crafted, epically powerful, and guaranteed to critically strike.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/a7675d9c1bc90207ebda6a9aeb4a67a2d10e0b8b-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Jinx": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Get Excited!",
        "nameAr": "ليشتعل حماسك!",
        "descAr": "تحصل جينكس على زيادة ضخمة في سرعة الحركة وسرعة الهجوم كلما ساعدت في قتل أحد وحوش الأدغال الملحمية التابعة لأبطال العدو أو تدمير بناء.",
        "descEn": "Jinx receives massively increased Movement Speed and Attack Speed whenever she helps kill or destroy an enemy champions epic jungle monster, or structure.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/15e2529b96f56993dac7b9218c44698fa561a3c2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Switcheroo!",
        "nameAr": "تبديل مفاجئ!",
        "descAr": "تعدل جينكس هجماتها الأساسية عبر التبديل بين رشاشها الدوار باو باو، وقاذف الصواريخ فيشبونز. وتمنح الهجمات باستخدام باو باو سرعة هجوم، بينما تلحق الهجمات باستخدام فيشبونز ضرر منطقة تأثير، وتكسب مدى أبعد، وتستنزف المانا.",
        "descEn": "Jinx modifies her basic attacks by swapping between Pow-Pow, her minigun and Fishbones, her rocket launcher. Attacks with Pow-Pow grant Attack Speed, while attacks with Fishbones deal area of effect damage, gain increased range, and drain Mana.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/30b22cf52c9cf21ece17a217af0153a4fb5d1eff-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Zap!",
        "nameAr": "صعق!",
        "descAr": "تستخدم جينكس الصاعق، وهو مسدسها الصاعق، لإطلاق شحنة تلحق الضرر بأول عدو تصيبه، مما يبطئه ويكشفه.",
        "descEn": "Jinx uses Zapper, her shock pistol, to fire a blast that deals damage to the first enemy hit, slowing and revealing it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/aaad94098f0a6ab6c0d70d67c99e4a28c52d1f19-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Flame Chompers!",
        "nameAr": "قواضم اللهب!",
        "descAr": "تطلق جينكس خيطًا من قنابل الأفخاخ التي تنفجر بعد 5 ثوان لتشعل النار في الأعداء. وتعض قواضم اللهب أبطال العدو الذين يمشون فوقها مما يثبتهم في مكانهم.",
        "descEn": "Jinx throws out a line of snare grenades that explode after 5 seconds, lighting enemies on fire. Flame Chompers will bite enemy champions who walk over them, rooting them in place.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/fa19f0effc1be6d30fe2afd5372237e12df5fb85-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Super Mega Death Rocket!",
        "nameAr": "صاروخ الموت العملاق الخارق!",
        "descAr": "تطلق جينكس صاروخًا خارقًا عبر الخريطة يزداد ضرره مع ازدياد المسافة التي يقطعها. وينفجر الصاروخ عند الارتطام ببطل معاد ويلحق الضرر به وبالأعداء المحيطين حسب صحتهم الناقصة.",
        "descEn": "Jinx fires a super rocket across the map that gains damage as it travels. The rocket will explode upon colliding with an enemy champion, dealing damage to it and surrounding enemies based on their missing Health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/7727824cd16c591254904058922187a4eccb8cc7-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "KSante": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DAUNTLESS INSTINCT",
        "nameAr": "فطرة البواسل",
        "descAr": "تؤدي قدرات كاسانتي التي تلحق الضرر إلى وسم الأعداء كي يتلقوا ضررًا أكبر في إصابته التالية. عندما يكون في طور القوة الجامحة، تلحق هجمات كاسانتي وقدراته وتأثيره الكامن المزيد من الضرر.",
        "descEn": "K’Sante’s damage dealing abilities mark enemies to take more damage on his next hit. When All Out, K’Sante’s attacks, abilities, and passive deal more damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/89738e4f1a418a2abe780849077b92e661315aa4-256x256.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "NTOFO STRIKES",
        "nameAr": "ضربات سلاح إنتوفو",
        "descAr": "يخبط كاسانتي بسلاحه، فيلحق ضررًا ماديًا ويبطئ الأعداء في خطٍ مستقيم. عند الإصابة، يحصل على تكدس من ضربات سلاح إنتوفو. عند بلوغ تكدسين، تطلق ضربات كاسانتي بدلًا مما سبق موجة ارتجاجية تصعق الأعداء وتجذبهم. عندما يكون في طور القوة الجامحة، يتم تقليص فترة التبريد.",
        "descEn": "K’sante slams his weapon, dealing physical damage and slowing enemies in a line. On hit, grants a stack of Ntofo Strikes. At 2 stacks, K’Sante instead fires a shockwave that stuns and pulls enemies. When All Out, the cooldown is reduced.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/38a40e5e53893d15e5ea7bd5d000f92e1720673e-256x256.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "PATH MAKER",
        "nameAr": "صانع الدروب",
        "descAr": "يشحن كاسانتي قوته، فيكسب مناعةً ضد تغيير موضعه ويقلص الضرر المتلقى. ثم يندفع للأمام، فيلحق الضرر بالأعداء ويطيح بهم إلى الخلف ويصعقهم. عندما يكون في طور القوة الجامحة، يتم تجديد فترة التبريد، ويلحق ضررًا إضافيًا، كما لا يواصل الإطاحة بالأعداء إلى الخلف ولا يصعقهم، لكنه يكسب أيضًا المزيد من تقليص الضرر وسرعة الاندفاع.",
        "descEn": "K’Sante charges up, gaining displacement immunity and reduced damage. He then dashes forward, dealing damage, knocking back and stunning enemies. When All Out, cooldown is refreshed, deals additional damage, no longer knocks back or stuns, but also grants increased damage reduction and dash speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/87e393f8026c31d6beb1cf9260ab497ecb3810f3-256x256.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "FOOTWORK",
        "nameAr": "حركة القدمين",
        "descAr": "يندفع كاسانتي ويكسب درعًا. إذا اندفع نحو حليف، تزداد مسافة الاندفاع ويكسب كلاهما درعًا. عندما يكون في طور القوة الجامحة، يتم تقليص فترة التبريد وزيادة سرعة الاندفاع.",
        "descEn": "K’Sante dashes and gains a shield. If he dashes to an ally, the dash distance is increased and both gain a shield. When All Out, cooldown is reduced and dash speed is increased.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/5311f274db1465351c376494bf2a6a83cd25e58c-256x256.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "ALL OUT",
        "nameAr": "القوة الجامحة",
        "descAr": "يصبح كاسانتي في طور لا يُقهر ويشطر سلاحي إنتوفو ليطيح بعدوٍ إلى الخلف. إذا اصطدم العدو بالتضاريس، يتم دفعه عبرها فيتلقى ضررًا إضافيًا. ثم يندفع كاسانتي خلفه ويدخل طور القوة الجامحة. حين يكون في طور القوة الجامحة، تتم ترقية قدرات كاسانتي. يكسب أيضًا سرعة هجوم واختراق دروع وعلاجًا كامنًا، في حين يفقد بعضًا من الصحة القصوى والدروع ومقاومة السحر.",
        "descEn": "K’Sante becomes unstoppable and splits his ntofos to know back an enemy. If the enemy collides with terrain, they are knocked through, taking additional damage. K’Sante, then dashes behind them and enters All Out. While All Out, K’Sante’s abilities are upgraded. He also gains Attack Speed, Armor Penetration, and Omnivamp, while losing some maximum Health, Armor, and Magic Resist.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3a022550213addb4aab8bc69f7dd79adb53d128d-256x256.png?accountingTag=WR"
      }
    ]
  },
  "Kaisa": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "SECOND SKIN",
        "nameAr": "جلد ثانٍ",
        "descAr": "تكدّس هجمات كايسا الأساسية البلازما، فتلحق ضرر سحر إضافي متزايد. تساعد تأثيرات شل الحركة لدى الحلفاء في تكدّس البلازما. إضافة إلى ذلك، ترقّي عمليات شراء العناصر التي تنفذها كايسا تعويذاتها الأساسية، فتصبح متمتعة بخصائص أكبر تأثيرًا.",
        "descEn": "Kai'Sa's basic attacks stack Plasma, dealing increasing bonus magic damage. Allies' immobilizing effects help stack Plasma. Additionally, Kai'Sa's item purchases upgrade her basic spells to have more powerful properties.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/8e5a628441a54cf36112a519fa2f1a8d804f95ac-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "ICATHIAN RAIN",
        "nameAr": "المطر الإيكاثي",
        "descAr": "تطلق كايسا سربًا من الصواريخ التي تلاحق الأهداف في الجوار. السلاح الحي: تتم ترقية المطر الإيكاثي لإطلاق المزيد من الصواريخ.",
        "descEn": "Kai'Sa shoots a swarm of missiles that seek out nearby targets. Living Weapon: Icathian Rain is upgraded to shoot more missiles.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/cbeadf202ac7a109004e6d1f36cf95767216ebca-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "VOID SEEKER",
        "nameAr": "الباحث عن الفويد",
        "descAr": "تطلق كايسا صاروخًا بعيد المدى، فتكشف الأعداء وتسمهم عبر تأثيرها الكامن. السلاح الحي: تتم ترقية قدرة الباحث عن الفويد كي تطبق المزيد من علامات البلازما، ومن أجل تخفيض فترة التبريد لدى إصابة الأبطال.",
        "descEn": "Kai'Sa shoots a long range missile, revealing and marking enemies with her passive. Living Weapon: Void Seeker is upgraded to apply more Plasma marks and reduce cooldown on champion hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1b0597ebeabe60f303b2180b28135c1e0703c5c5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SUPERCHARGE",
        "nameAr": "الشحنة الخارقة",
        "descAr": "تزيد كايسا من سرعة حركتها لفترة وجيزة، ثم تزيد من سرعة هجومها. السلاح الحي: تتم ترقية الشحنة الخارقة كي تمنح تأثير الغير مرئي لفترة وجيزة.",
        "descEn": "Kai'Sa briefly increases her movement speed, then increases her attack speed. Living Weapon: Supercharge is upgraded to briefly grant Invisibility.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/caa3546d3aa43b20cb2313f3053b002426121a57-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "KILLER INSTINCT",
        "nameAr": "غريزة القاتل",
        "descAr": "تندفع كايسا قرب بطل معادٍ موسوم بالبلازما وتكسب درعًا مؤقتًا.",
        "descEn": "Kai'Sa dashes near an enemy champion marked by Plasma and gains a temporary shield.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/3495f169849118d9086b0e7e7ec744911c89fad7-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Kalista": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "MARTIAL POISE",
        "nameAr": "الوقار العسكري",
        "descAr": "أدخل امر حركة أثناء تحضير هجوم أساسي لكاليستا أو قدرة الاختراق من أجل الاندفاع لمسافة قصيرة عندما تشن هجومها.",
        "descEn": "Enter a movement command while winding up Kalista's basic attack or Pierce to lunge a short distance when she launches her attack.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/f1701e112fb52ef14291bd6eb55af578e0179a05-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "PIERCE",
        "nameAr": "الاختراق",
        "descAr": "ارم رمحًا سريع الحركة يخترق الأعداء الذين يقتلهم.",
        "descEn": "Throw a fast moving spear that passes through enemies it kills.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3aa0e888fa1ca9712f4a4337bab6d91a2f6092f7-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SENTINEL",
        "nameAr": "الحارس",
        "descAr": "اكسب ضررًا إضافيًا عندما تضرب كاليستا وحليف يمين ولائها ذات الهدف. قم بالتفعيل لإرسال روح من أجل استطلاع الطريق، مما يكشف المنطقة أمامها.",
        "descEn": "Gain bonus damage when Kalista and her Oathsworn strike the same target. Activate to send a soul to scout out the path, revealing the area in front of it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/e5e63eb7386094d56b12def46cd8a2952edbc2b2-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "REND",
        "nameAr": "التمزيق",
        "descAr": "تخترق الهجمات أهدافها بالرماح. قم بالتفعيل لنزع الرماح، مما يبطئ ويلحق ضررًا متزايدًا.",
        "descEn": "Attacks impale their targets with spears. Activate to rip the spears out, slowing and dealing escalating damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/617efb12640afbb3db27a1e67bfa05379a589c49-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "FATE'S CALL",
        "nameAr": "نداء القدر",
        "descAr": "تنفذ كاليستا الانتقال السريع على حليف يمين ولائها لنقله إليها. ويكسبان القدرة على الاندفاع نحو موقع معين، مما يطيح بأبطال العدو إلى الخلف.",
        "descEn": "Kalista teleports the Oathsworn ally to herself. They gain the ability to dash toward a position, knocking enemy champions back.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/daee36366c2a407d053908c0984082406aa509dd-256x256.jpg?accountingTag=WR"
      }
    ]
  },
  "Karma": {
    "wrDiffAr": "في وايلد ريفت: ألت كارما Mantra (Ult) اتعدلت وبقت تفتح ساحة دائرية تسحب الأعداء وتعملهم Stun!",
    "wrDiffEn": "Wild Rift difference: Karma Ult (Transcendent Embrace) creates a ring that pulls and stuns enemies!",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "MANTRA",
        "nameAr": "مانترا",
        "descAr": "بعد استخدام 3 قدرات، يتم تعزيز قدرة كارما التالية.",
        "descEn": "After using 3 abilities, Karma's next ability will be enhanced.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/7bfe4f9b39db557a2d72c7564a7bc9839c7eaf67-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "INNER FLAME",
        "nameAr": "الشعلة الداخلية",
        "descAr": "ترسل كارما كرة من الطاقة الروحية إلى الأمام، فتنفجر وتلحق الضرر لدى اصطدامها بوحدة معادية. مكافأة المانترا: إضافة إلى الانفجار، تزيد المانترا من القوة التدميرية لقدرة الشعلة الداخلية لديها، فتنشئ ظاهرة كارثية تلحق الضرر بعد فترة قصيرة.",
        "descEn": "Karma sends forth a ball of spirit energy that explodes and deals damage upon hitting an enemy unit. Mantra Bonus: In addition to the explosion, Mantra increases the destructive power of her Inner Flame, creating a cataclysm which deals damage after a short delay.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b57d69fe63c9eca1358d5b65351c1ea1899a9bf3-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "FOCUSED RESOLVE",
        "nameAr": "عزم مركز",
        "descAr": "تنشئ كارما رابطًا بينها وبين عدوين مستهدفين كحد أقصى، فتلحق بهما الضرر وتكشفهما. إذا لم تتحطم الروابط، يتم تثبيت العدوين في مكانهما ويتعرضان للضرر مجددًا. مكافأة المانترا: تنشئ كارما رابطًا إضافيًا بين الهدفين، فتلحق ضررًا إضافيًا وتزيد من مدة التثبيت. في حال وجود عدو وحيد ضمن النطاق، يمتد رابط منه نحو العدو الأقرب إليه.",
        "descEn": "Karma creates a tether between herself and up to two targeted enemies dealing damage and revealing them. If the tethers are not broken, the enemies will be rooted and damaged again. Mantra Bonus: Karma creates an additional tether between the targets, dealing extra damage and extending the root duration. If only a single enemy is within range, a tether will spread from them to the next nearest enemy.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/105c213510bac0bfc4ecf71fa9dd3f886bd7fe02-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "INSPIRE",
        "nameAr": "الإلهام",
        "descAr": "تستدعي كارما درعًا حاميًا يمتص الضرر المتلقى ويزيد من سرعة حركة الحليف المحمي. مكافأة المانترا: تشع الطاقة من هدفها، فتعزز قوة الدرع الأصلي وتطبق تأثير الإلهام على الأبطال الحلفاء في الجوار.",
        "descEn": "Karma summons a protective shield that absorbs incoming damage and increases the Move Speed of the protected ally. Mantra Bonus: Energy radiates out from her target, strengthening the initial shield and applying Inspire to nearby allied champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3f31aa4a221a324cf354f23ac791f1852ffcf200-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "TRANSCENDENT EMBRACE",
        "nameAr": "عناق المتسامي",
        "descAr": "تشكّل كارما حلقة من الطاقة الروحية في موقع معين. بعد فترة قصيرة، تنفجر الحلقة، فتلحق ضرر السحر بكل الأعداء بداخلها وتبطئهم لبضعة ثوانٍ. إذا أصيب الأعداء على حافة الحلقة، يتم سحبهم نحو مركزها. وتدخل كارما فوريًا في وضعية المانترا.",
        "descEn": "Karma forms a ring of spirit energy at a target location. After a brief delay, it detonates, dealing magic damage to all enemies inside and slowing them for a few seconds. If enemies are hit at the edge of the ring, they will be pulled in toward the center. Karma immediately enters the Mantra state.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/506c25ed03aa3b9ea6e5d43802b9895eb8c10433-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Kassadin": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "VOID STONE",
        "nameAr": "حجر الفويد",
        "descAr": "عندما يلقي كاسادين بتعويذة بجوار بطل عدو مرئي، فإنه يكتسب درع سحر.",
        "descEn": "When Kassadin casts a spell near a visible enemy champion, he gains a magic shield.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/e8edc7324929cb69de2ef5c9179d945efb9ffcfb-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "NULL SPHERE",
        "nameAr": "كرة العدم",
        "descAr": "يطلق بلورة تلحق ضرر سحر وتُسكت أول عدو تصيبه.",
        "descEn": "Fires an orb that deals magic damage and silences the first enemy hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d45ce0e35e931ce61ca9dde770e84bbf1e079e9b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "NETHER BLADE",
        "nameAr": "نصل العدم",
        "descAr": "تُعزز هجومه الأساسي التالي لاكتساب المدى وإلحاق ضرر سحر إضافي واستعادة نسبة مئوية من المانا الناقصة عند الإصابة. إذا قتل نصل العدم الهدف، فسيتم تقليص فترة التبريد المتبقية.",
        "descEn": "Empowers his next basic attack within to gain range and deal bonus magic damage and restore a percentage of missing mana on hit. If Nether Blade kills the target its remaining cooldown is reduced.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/10fefc0f781c89555c85724d998de4ff0980c374-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "FORCE PULSE",
        "nameAr": "نبضة القوة",
        "descAr": "يلحق ضرر سحر بالأعداء في مخروط ويبطئهم. يتم تعزيز نبضة القوة بعد إلقاء التعويذات الأخرى في الجوار، مما يؤدي إلى إلحاق زيادة في ضرر السحر وتأثير الإبطاء بدلاً من ذلك.",
        "descEn": "Deals magic damage to enemies in a cone and slows them. Force Pulse becomes enhanced after other spells are cast nearby, dealing increased magic damage and slowing instead.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/75645f8b4542fcb120d0732e80f325ceabc8b286-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "RIFTWALK",
        "nameAr": "جولة الأخدود",
        "descAr": "تنتقل بومضة نحو الموقع المنشود وتلحق ضرر السحر بالأعداء في الجوار. إذا تم إلقاء جولة الأخدود الثانية في غضون فترة زمنية معينة بعد الأولى، فهي تلحق المزيد من الضرر وتكلف ضعف المانا. (3 مرات كحد أقصى)",
        "descEn": "Blinks to target location and deals magic damage to nearby enemies. Casting Riftwalk causes the next Riftwalk within a certain amount of time to deal more damage and cost double the mana. (Up to 3 times)",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/251e1fa529c267da8b9bf3643205ea3a06657cbf-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Katarina": {
    "wrDiffAr": "في وايلد ريفت: كاتارينا تقدر تتحرك ببطء أثناء استخدام الألت Death Lotus (Ult)!",
    "wrDiffEn": "Wild Rift difference: Katarina can slowly move while channeling Death Lotus (Ult)!",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "VORACITY",
        "nameAr": "الشراهة",
        "descAr": "كلما مات أحد الأعداء ممن تلقوا الضرر مؤخرًا على يد كاتارينا، تتقلص فترات تبريد قدراتها المتبقية بشكل كبير. وإذا أمسكت بخنجر، تستخدمه في الهجوم مندفعة عبر كل الأعداء في الجوار، وملحقة بهم ضرر السحر.",
        "descEn": "Whenever an enemy champion dies that Katarina has damaged recently, her remaining ability cooldowns are dramatically reduced. If Katarina picks up a Dagger, she uses it to slash through all nearby enemies, dealing magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/64522a426633969553de57153352991b090e5a8c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BOUNCING BLADE",
        "nameAr": "النصل المرتد",
        "descAr": "ترمي كاتارينا بخنجر على الهدف، ثم يرتد الخنجر على الأعداء المجاورين قبل أن يرتد على الأرض.",
        "descEn": "Katarina throws a Dagger at the target that then bounces to nearby enemies before ricocheting onto the ground.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/34a9768b260702eb1d92032d35a6cc81337719c1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "PREPARATION",
        "nameAr": "التحضير",
        "descAr": "تكسب كاتارينا دفقة من سرعة الحركة، فتلقي بخنجر في الهواء فوقها مباشرة.",
        "descEn": "Katarina gains a burst of movement speed, tossing a Dagger into the air directly above herself.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/b70f54b930e53b2f3647b33be7f4ec23ad13a08d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SHUNPO",
        "nameAr": "شونبو",
        "descAr": "تنتقل كاتارينا بومضة إلى موقع قريب من مكان تواجد خنجر أو وحدة، فتلحق الضرر بأقرب عدو. ويؤدي التقاط خنجر إلى تقليص فترة تبريد شونبو.",
        "descEn": "Katarina blinks to a location near a Dagger or unit, dealing damage to the nearest enemy. Picking up a Dagger reduces Shunpo's cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/6c26851015e722cc7b70c72311d78ed60aba83ee-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "DEATH LOTUS",
        "nameAr": "لوتس الموت",
        "descAr": "تتحول كاتارينا إلى موجة من النصال، فتلحق الضرر بمرور الوقت وتطبق تأثير تقليص العلاج. وتكون كاتارينا قادرة على إعادة التمركز ببطء لفترة قصيرة.",
        "descEn": "Katarina becomes a flurry of blades, dealing damage over time and applying healing reduction. Katarina is able to slowly reposition for a short time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/026f0679e80e02b3081f2db0c75299bcad7df7e3-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Kayle": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DIVINE ASCENT",
        "nameAr": "ارتقاء سماوي",
        "descAr": "تعزز السماء هجمات كايل مع ترقية مستواها وإنفاقها لنقاط المهارة. ويلتهب جناحاها مع كسبها تدريجيًا لسرعة الهجوم وسرعة الحركة ومدى الهجوم، إضافة إلى موجات نارية ترافق هجماتها.",
        "descEn": "Kayle's attacks are empowered by the heavens as she levels up and spends skill points. Her wings are lit aflame as she progressively gains Attack Speed, Movement Speed, Attack Range, and waves of fire on her attacks.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/29177357449ce40cbf88d8630e9a49a02b19d8be-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "RADIANT BLAST",
        "nameAr": "الانفجار المشع",
        "descAr": "تستحضر كايل بوابة، فتستدعي سيفًا سماويًا يخترق الأعداء، مما يؤدي إلى إبطاء جميع من يصيبهم، كما يلحق الضرر بهم ويقلص مقاوماتهم.",
        "descEn": "Kayle conjures a portal, summoning a celestial sword that pierces through enemies, slowing, damaging, and reducing the resistances of all hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/a94d29a7d0f60d3381471890250792a0d7dc40e1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "CELESTIAL BLESSING",
        "nameAr": "بركة سماوية",
        "descAr": "مع حصولها على المباركة السماوية، تطبق كايل العلاج وتمنح سرعة الحركة لنفسها ولأقرب حليف لها.",
        "descEn": "Blessed by the divine, Kayle heals and grants movement speed to herself and the nearest ally.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/ef3ae82c0a2f311d2526a849b173988cc6bd0ece-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "STARFIRE SPELLBLADE",
        "nameAr": "نصل تعويذة لهب النجوم",
        "descAr": "تأثير كامن: يلحق سيف كايل السماوي، فيرتشو، ضرر سحر إضافيًا بمن تهاجمهم من الأعداء. تأثير نشط: ينزل هجوم كايل التالي صاعقة السماء على هدفها مع النار السماوية، فيلحق ضررًا إضافيًا يتناسب مع صحة الهدف الناقصة.",
        "descEn": "Passive: Kayle's celestial sword, Virtue, deals bonus magic damage to enemies she attacks. Active: Kayle's next attack smites her target with celestial fire, dealing bonus damage proportionate to their missing health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/937d44bdd7c9227e1ab183c1829ab476dd17542e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "DIVINE JUDGMENT",
        "nameAr": "الحساب السماوي",
        "descAr": "تجعل كايل أحد الحلفاء منيعًا وتستدعي هيئات العدالة السابقة لتطهير المنطقة حول هدفها بمطر مقدس من السيوف.",
        "descEn": "Kayle makes an ally invulnerable and calls upon former Aspects of Justice to purify the area around her target with a holy rain of swords.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/6df49ee652057c43fc96bf3a69dd8b0273b3b5fa-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Kayn": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "THE DARKIN SCYTHE",
        "nameAr": "منجل الداركن",
        "descAr": "يحمل كاين سلاحًا قديمًا ويقاتل راست، الداركن الموجود داخله، من أجل فرض السيطرة. إما أن ينتصر الداركن أو يسيطر كاين على راست ويصبح القاتل الشبح. الداركن: يعالج مقابل نسبة مئوية من ضرر التعويذة الملحق بالأبطال. القاتل الشبح: خلال الثواني القليلة الأولى من القتال ضد أبطال العدو، يلحق ضررًا إضافيًا.",
        "descEn": "Kayn wields an ancient weapon and fights Rhaast, the darkin within it, for control. Either the Darkin will triumph, or Kayn will master Rhaast and become the Shadow Assassin. Darkin: Heal for a percentage of spell damage dealt to champions. Shadow Assassin: For the first few seconds in combat with enemy champions, deal bonus damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/42bfe3e43b846f48326334e3f06e43b2e26e3070-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "REAPING SLASH",
        "nameAr": "الضربة الحاصدة",
        "descAr": "يندفع كاين ثم يضرب بسلاحه، فيلحق الضرر في الحالتين.",
        "descEn": "Kayn dashes, then slashes. Both deal damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d9065eefc982731bf93850a9698306611bab3635-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BLADE'S REACH",
        "nameAr": "مدى النصل",
        "descAr": "يلحق كاين الضرر ويبطئ الأهداف في خط مستقيم.",
        "descEn": "Kayn damages and slows targets in a line.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6e58bb982cc87c720515d5866e5061c8fbb20a99-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SHADOW STEP",
        "nameAr": "خطوة الشبح",
        "descAr": "يستطيع كاين المشي عبر التضاريس.",
        "descEn": "Kayn can walk through terrain.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6381df16d124bc02207544718e46c8afc16f6ad9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "UMBRAL TRESPASS",
        "nameAr": "انتهاك الظل",
        "descAr": "يختبئ كاين داخل جسد أحد الأعداء، فيلحق ضررًا ضخمًا عندما ينبثق منه.",
        "descEn": "Kayn hides in an enemy's body, dealing massive damage when he bursts out.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/4105acd0d152cbe7cc8989d57dc16ee0e4fc692d-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Kennen": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "MARK OF THE STORM",
        "nameAr": "علامة العاصفة",
        "descAr": "يصعق كينين الأعداء الذين يصيبهم 3 مرات بقدراته.",
        "descEn": "Kennen stuns enemies he hits 3 times with his abilities.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/fdb6d6b214a1b33ca15fd569affc8631f3755bbd-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "THUNDERING SHURIKEN",
        "nameAr": "الشوريكن الهادر",
        "descAr": "يرمي نجمة شوريكن، فيلحق ضرر السحر بأول عدو يصيبه.",
        "descEn": "Throws a shuriken, dealing magic damage to the first enemy hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e5c92766223e78bb091ba4d5162107faa14492a9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ELECTRICAL SURGE",
        "nameAr": "العاصفة الكهربائية",
        "descAr": "يلحق كينين بشكل كامن ضررًا إضافيًا، ويضع علامة العاصفة على هدفه كل بضعة هجمات، كما يمكنه تفعيل هذه القدرة لإلحاق الضرر وإضافة علامة عاصفة أخرى على الأهداف الموسومة مسبقًا.",
        "descEn": "Kennen passively deals extra damage and adds a Mark of the Storm to his target every few attacks, and he can activate this ability to damage and add another Mark of the Storm to targets who are already marked.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e5bc1042245d4b46a8173410db98f91e09a902d2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "LIGHTNING RUSH",
        "nameAr": "انقضاض البرق",
        "descAr": "يتحول كينين إلى هيئة البرق، فيصبح غير قادر على الهجوم. ويكسب كينين سرعة الحركة عند دخوله تلك الهيئة، وسرعة الهجوم عند خروجه منها.",
        "descEn": "Kennen morphs into a lightning form, becoming unable to attack. Kennen gains movement speed when entering this form, and attack speed when leaving it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/7844a8ee4ae59f8528b2e839dcd4b571592396b2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "SLICING MAELSTROM",
        "nameAr": "دوامة التمزيق",
        "descAr": "يستدعي كينين عاصفة تضرب أبطال العدو في الجوار لإلحاق ضرر السحر بهم.",
        "descEn": "Kennen summons a storm that strikes at nearby enemy champions for magical damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3cb5d96bac4732b727dd551b16c7add786f1096e-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Khazix": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "UNSEEN THREAT",
        "nameAr": "خطر كامن",
        "descAr": "عندما يتوارى كازيكس عن أنظار العدو، يلحق هجومه التالي على أبطال العدو ضرر سحر إضافيًا ويبطئهم لفترة قصيرة.",
        "descEn": "When the enemy team loses sight of Kha'Zix its next attack against enemy champions deals bonus magic damage and slows them briefly.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/0371e2057feaccf934e6d986d6c79bd93d4be01a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "TASTE THEIR FEAR",
        "nameAr": "تذوق طعم خوفهم",
        "descAr": "يلحق كازيكس الضرر المادي بضربات مخالبه، كما يلحق ضررًا إضافيًا إذا كان الهدف معزولًا. مخالب الحاصد المتطورة: تمتلك الهجمات الأساسية وقدرة تذوق طعم خوفهم مدى إضافيًا، وإذا كان أحد الأهداف معزولًا، بمعنى وجوده بعيدًا عن أعضاء وأبراج حماية فريقه، يتم تعويض جزء كبير من فترة تبريد تذوق طعم خوفهم.",
        "descEn": "Kha'Zix causes physical damage by slashes with its claws dealing additional damage if the target is isolated. Evolved Reaper Claws: basic attacks and Taste Their Fear have increased range and if a target is isolated, meaning that they have no teammates or turrets nearby, then a significant portion of Taste Their Fear's cooldown is refunded.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/5b105c59f8f629f500c7dd5eca1a2fbe6c7f1c07-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "VOID SPIKE",
        "nameAr": "مسمار الفويد",
        "descAr": "يطلق كازيكس مساميرًا لإلحاق ضرر مادي، كما يعالج نفسه جزئيًا إذا كان ضمن نطاق الانفجار. رفوف المسامير المتطورة: يطلق مساميرًا إضافية تكشف الأعداء وتبطئهم لمدة قصيرة.",
        "descEn": "Kha'Zix fires spikes to deal physical damage while also partially healing itself if it is within the explosion. Evolved Spike Racks: fires additional spikes revealing and slowing enemies for a short duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c4476f83828908e33f911768f91b812c09c810d3-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "LEAP",
        "nameAr": "الوثبة",
        "descAr": "يثب كازيكس نحو منطقة منشودة ويلحق فيها الضرر المادي. الأجنحة المتطورة: تكسب الوثبة نطاقًا أكبر ويتم تعويض فترة التبريد لدى تحقيق الإطاحات بالأبطال.",
        "descEn": "Kha'Zix leaps to a targeted area and deals physical damage. Evolved Wings: Leap gains significant range and the cooldown is refunded on champion takedowns.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/94aad1127a4858320821cf29c665ee69084530b0-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "VOID ASSAULT",
        "nameAr": "هجوم الفويد",
        "descAr": "تأثير كامن: تسمح كل ترقية لقدرة هجوم الفويد بتطوير كازيكس لإحدى قدراته. تأثير نشط: يصبح كازيكس غير مرئي ويكسب سرعة الحركة لفترة قصيرة. العباءة المكيفة المطورة: يدوم طور الغير مرئي لفترة أطول ويمكن إلقاء القدرة عدة مرات.",
        "descEn": "Passive: each upgrade to Void Assault allows for Kha'Zix to evolve one of his abilities. Active: Kha'Zix becomes invisible and gains movement speed briefly. Evolved Adaptive Cloaking: invisibility duration lasts longer and can be cast multiple times.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/7de1100b260f41abc68b796d1fb076126b00de5f-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Kindred": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "MARK OF THE KINDRED",
        "nameAr": "علامة كيندريد",
        "descAr": "يستطيع كيندريد وسم الأهداف لصيدها. ويؤدي إنجاز عملية صيد بنجاح إلى تعزيز قدرات كيندريد الأساسية بشكل دائم. وتزيد كل 4 عمليات صيد منجزة أيضًا مدى هجوم كيندريد الأساسي.",
        "descEn": "Kindred can mark targets to Hunt. Successfully completing a Hunt permanently empowers Kindred's basic abilities. Every 4 hunts completed also increases Kindred's basic attack range.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/c0c168bf39bd9e6900b07f8e8f60cdb2c4f2cfe3-128x128.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "DANCE OF ARROWS",
        "nameAr": "رقصة السهام",
        "descAr": "يندفع كيندريد ويطلق حتى ثلاثة أسهم على الأهداف القريبة.",
        "descEn": "Kindred tumbles and shoots up to three arrows at nearby targets.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/f890567b4319283ca0db57f8224bce89324981fe-128x128.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "WOLF'S FRENZY",
        "nameAr": "جنون وولف",
        "descAr": "يثور وولف غضبًا ويهاجم الأعداء المحيطين به. تكسب لامب التكدسات بشكل كامن عبر الحركة والهجوم. عند اكتمال الشحن، يستعيد هجوم لامب التالي الصحة.",
        "descEn": "Wolf enrages and attacks enemies around him. Lamb passively gains stacks by moving and attacking. When fully charged, Lamb's next attack restores health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/8a2e2a821d8b2a70a0d8c6f91b7e0bb9efc8f3bc-128x128.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "MOUNTING DREAD",
        "nameAr": "الرهبة المتزايدة",
        "descAr": "تطلق لامب طلقة دقيقة التصويب فتبطئ الهدف. إذا شنت لامب هجومين آخرين على الهدف، فسوف يؤدي ذلك إلى تحول هجومها الثالث إلى توجيه وولف لينقض على الهدف ويمزقه محققًا بذلك ضررًا هائلًا.",
        "descEn": "Lamb fires a carefully placed shot, slowing the target. If Lamb attacks the target two more times, her third attack instead directs Wolf to pounce on the enemy, savaging them for massive damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9b1dfa4707e51e013e8f7aaa04d83cc7282b240b-128x128.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "LAMB'S RESPITE",
        "nameAr": "استراحة لامب",
        "descAr": "تمنح لامب كل الكائنات الحية ضمن منطقة معينة تأجيلًا للموت. لا يمكن أن يموت أحدٌ حتى انتهاء التأثير. وفي النهاية، يتم علاج الوحدات.",
        "descEn": "Lamb grants all living things inside a zone a respite from death. Until the effect ends, nothing can die. At the end, units are healed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/27edb7a95f1f2cd67f7b9a48a08a12a7cfe22280-100x100.jpg?accountingTag=WR"
      }
    ]
  },
  "KogMaw": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ICATHIAN SURPRISE",
        "nameAr": "مفاجأة إيكاثيا",
        "descAr": "عند الموت، يواصل كوغ ماو الحركة، فيكسب سرعة حركة لفترة وجيزة. ينفجر كوغ ماو بعد فترة قصيرة، فيلحق ضررًا حقيقيًا بالأعداء في الجوار.",
        "descEn": "Upon death, Kog’Maw continues moving, gaining Move Speed for a brief time. After a short period Kog’Maw explodes, dealing True Damage to nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/4ac81c154694c81a7df934e9a53956ad7ebaf683-800x800.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "CAUSTIC SPITTLE",
        "nameAr": "البصقة الكاوية",
        "descAr": "يطلق كوغ ماو قذيفة مسببة للتآكل تلحق ضرر السحر وتُضعف الدروع ومقاومة السحر لدى الهدف لفترة قصيرة.",
        "descEn": "Kog'Maw launches a corrosive projectile which deals Magic Damage and weakens the target's Armor and Magic Resist for a short time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/4d26e193295b0a4d596edba5ec697afd8e01498e-800x800.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BIO-ARCANE BARRAGE",
        "nameAr": "الوابل الغامض الحيوي",
        "descAr": "تكسب هجمات كوغ ماو الأساسية مدى أكبر، وتلحق نسبة مئوية من الصحة القصوى للهدف على شكل ضرر سحر.",
        "descEn": "Kog'Maw's basic attacks gain range and deal a percent of the target's maximum Health as Magic Damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d16e24a94abb4793b1ba1481f3ea7166f561e01e-800x800.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "VOID OOZE",
        "nameAr": "وحل الفويد",
        "descAr": "يطلق كوغ ماو وحلًا في اتجاه الهدف، فيلحق الضرر بكل الأعداء الذين يمر عبرهم، ويترك أثرًا يبطئ الأعداء.",
        "descEn": "Kog'Maw launches ooze in target direction damaging all enemies it passes through and leaves a trail slowing enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/139235899b0a57dd87b9cdfe64a9f3929075b5dc-800x800.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "LIVING ARTILLERY",
        "nameAr": "المدفعية الحية",
        "descAr": "تأثير كامن: يكسب كوغ ماو سرعة هجوم.\\nيطلق كوغ ماو حمضًا في منطقة، فيلحق ضرر سحر ويكشف الأعداء المصابين. يزداد الضرر عند استهداف الأعداء ذوي الصحة المنخفضة. إضافةً إلى ذلك، تؤدي الطلقات المتتالية من المدفعية الحيّة خلال فترة قصيرة إلى زيادة تكلفة المانا.",
        "descEn": "Passive: Kog’Maw gains Attack Speed. Kog'Maw fires acid in area dealing Magic Damage to and revealing enemies hit. Damage is increased when targeting low Health enemies. Additionally, multiple Living Artilleries in a short period of time cause them to cost additional Mana.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1564a9f4cf196fb021278a874aafbadaa704fd24-800x800.png?accountingTag=WR"
      }
    ]
  },
  "LeeSin": {
    "wrDiffAr": "في وايلد ريفت: مهارة Safeguard (2) بتعمل Dash حر في أي اتجاه بدون ما تحتاج Ward، وكمان بتديك Shield على طول!",
    "wrDiffEn": "Wild Rift difference: Safeguard (2) dashes freely in any direction without needing a ward.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Flurry",
        "nameAr": "فورة",
        "descAr": "بعد أن يستخدم لي سين قدرة، يكسب هجوماه الأساسيان التاليان سرعة هجوم ويعيدان الطاقة.",
        "descEn": "After Lee Sin uses an ability, his next 2 basic attacks gain Attack Speed and return Energy.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/d054deda664ef785931ed10873e76909866ee1ba-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Sonic Wave / Resonating Strike",
        "nameAr": "الموجة الصوتية / الضربة الرنانة",
        "descAr": "الموجة الصوتية: يرسل لي سين موجة صوت نشاز لتحديد موقع أعدائه، مما يلحق الضرر المادي بأول عدو تصادفه. إن أصابت الموجة الصوتية هدفها، يستطيع لي سين إلقاء الضربة الرنانة طيلة فترة الثلاث ثوان التالية. الضربة الرنانة: يندفع لي سين نحو العدو المصاب بالموجة الصوتية، ويلحق الضرر المادي حسب صحة الهدف الناقصة.",
        "descEn": "Sonic Wave: Lee Sin projects a discordant wave of sound to locate his enemies, dealing physical damage to the first enemy it encounters. If Sonic Wave hits, Lee Sin can cast Resonating Strike for the next 3 seconds. Resonating Strike: Lee Sin dashes to the enemy hit by Sonic Wave, dealing physical damage based on the target's missing Health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9394488507d896bf008bd2aa52c570e9d26d3b51-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Safeguard / Iron Will",
        "nameAr": "الحماية / الإرادة الحديدية",
        "descAr": "يندفع لي سين نحو موقع هدف، فيحمي نفسه من الضرر إذا كان هناك بطل عدو أو وحش بالقرب من نقطة الهبوط. وبعد استخدام قدرة الحماية، يستطيع لي سين إلقاء قدرة الإرادة الحديدية خلال الثواني القليلة التالية. الإرادة الحديدية: يلحق هجوم لي سين التالي ضرر سحر إضافيًا ولديه شفاء مطلق.",
        "descEn": "Lee Sin rushes to target position, shielding himself from damage if an enemy champion or monster is near the landing point. After using Safeguard, Lee Sin can cast Iron Will for the next few seconds. Iron Will: Lee Sin's next attack deals bonus magic damage and has omnivamp.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/884543307c6ae8a8113c682ca32c42dec89b05b8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Tempest / Cripple",
        "nameAr": "عاصفة / إعاقة",
        "descAr": "عاصفة: يضرب لي سين الأرض، فيرسل موجة ارتجاجية تلحق ضرر السحر وتكشف وحدات العدو المصابة. وإن أصابت العاصفة أحد الأعداء، يستطيع لي سين إلقاء تأثير الإعاقة خلال الثواني الثلاث التالية. إعاقة: يعيق لي سين الأعداء المحيطين المتضررين بالعاصفة، مما يقلص سرعة حركتهم لمدة 4 ثوان. وتتم استعادة سرعة الحركة الطبيعية تدريجيًا خلال تلك الفترة.",
        "descEn": "Tempest: Lee Sin smashes the ground, sending out a shockwave that deals magic damage and reveals enemy units hit. If Tempest hits an enemy, Lee Sin can cast cripple for the next 3 seconds. Cripple: Lee Sin cripples nearby enemies damaged by Tempest, reducing their Movement Speed for 4 seconds. Movement Speed recovers gradually over the duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/df423dd91f36e9ee792e167126705344585e8fd3-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Dragon's Rage",
        "nameAr": "غضب التنين",
        "descAr": "ينفذ لي سين ركلة مقوسة قوية تطيح بهدفه إلى الخلف فيلحق الضرر المادي بالهدف وبأي عدو يصطدم به. وتتم الإطاحة بمن يصطدم بالهدف من الأعداء في الهواء لفترة قصيرة.",
        "descEn": "Lee Sin performs a powerful roundhouse kick launching his target back, dealing physical damage to the target and any enemies they collide with. Enemies the target collides with are knocked into the air for a short duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8dfc7b2d51b5d53d6fb400fc38d8ef17da229877-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Leona": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "SUNLIGHT",
        "nameAr": "ضوء الشمس",
        "descAr": "تصيب تعويذات الضرر الأعداء بتأثير ضوء الشمس. وعندما يلحق أبطال الحلفاء الضرر بتلك الأهداف، يستهلكون ضوء الشمس لإلحاق ضرر سحر إضافي.",
        "descEn": "Damaging spells afflict enemies with Sunlight. When allied Champions deal damage to those targets, they consume the Sunlight to deal additional magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/d0f2105e9fbdfdb8003b55c595b3e2c49d7ab0ce-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SHIELD OF DAYBREAK",
        "nameAr": "درع بزوغ الفجر",
        "descAr": "تستخدم ليونا درعها لأداء هجومها الأساسي التالي فتلحق ضرر سحر إضافي وتصعق الهدف.",
        "descEn": "Leona uses her shield to perform her next basic attack, dealing bonus magic damage and stunning the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/a554b61b9ab3b2118d8e0be68a96abc63d1e916b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ECLIPSE",
        "nameAr": "الكسوف",
        "descAr": "ترفع ليونا درعها لكسب الدروع ومقاومة السحر. وعند بدء انتهاء التأثير، إن كان هناك أعداء قريبون فهي تلحق ضرر السحر بهم وتطيل مدة التأثير.",
        "descEn": "Leona raises her shield to gain Armor, and Magic Resist. When the duration first ends, if there are nearby enemies, she will deal magic damage to them and prolong the duration of the effect.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/bd144a6487d249ced5f12400028429195d250bc6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "ZENITH BLADE",
        "nameAr": "نصل الفلك",
        "descAr": "تطلق ليونا صورة شمسية من سيفها فتلحق ضرر السحر بكل الأعداء في خط مستقيم. وعندما تتلاشى الصورة، يتم تثبيت آخر بطل معاد أصيب بها لفترة وجيزة وتندفع ليونا باتجاهه.",
        "descEn": "Leona projects a solar image of her sword, dealing magic damage to all enemies in a line. When the image fades, the last enemy champion struck will be briefly rooted and Leona will dash to them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f879f7352d905daec1c4a189ee25a2701f2e0855-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "SOLAR FLARE",
        "nameAr": "الوهج الشمسي",
        "descAr": "تستدعي ليونا شعاعًا من الطاقة الشمسية، فيلحق الضرر بالأعداء ضمن منطقة محددة. ويتم صعق الأعداء في مركز تلك المنطقة، بينما يتم إبطاء الأعداء على الحافة الخارجية.",
        "descEn": "Leona calls down a beam of solar energy, dealing damage to enemies in an area. Enemies in the center of the area are stunned, while enemies on the outside are slowed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b3377baff2a2495573c7da1bf2262a1d44ec8428-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Lillia": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DREAM-LADEN BOUGH",
        "nameAr": "الغصن المثقل بالأحلام",
        "descAr": "تؤدي إصابة بطل أو وحش بمهارة إلى إلحاق ضرر إضافي متناسب مع الصحة القصوى مع مرور الوقت.",
        "descEn": "Hitting a champion or monster with a skill will deal additional max Health damage over time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/bd7244df76f95238f9f6ec781e1fbf249c9dd43b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BLOOMING BLOWS",
        "nameAr": "الضربات المزهرة",
        "descAr": "كتأثير كامن، تكسب ليليا سرعة حركة متكدسة عند إصابة الأعداء بالتعويذات. ويمكنها تفعيل هذه القدرة لإلحاق ضرر سحر بالأعداء في الجوار، لتلحق بذلك ضررًا حقيقيًا إضافيًا على الحافة.",
        "descEn": "Passively, Lillia gains stacking Move Speed when hitting enemies with spells. She can activate this to deal magic damage to nearby enemies, dealing extra true damage on the edge.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/f3a762746fec467b0ebaa7c9bf2a7f57d84812dd-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "WATCH OUT! EEP!",
        "nameAr": "انتبهوا! مفاجأة!",
        "descAr": "تلحق ليليا ضررًا في منطقة مجاورة، وتلحق ضررًا كثيفًا في المركز.",
        "descEn": "Lillia deals damage in a nearby area, dealing heavy damage in the center.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/60be50808fa385ca3663c3a4ce47e87d62075fa6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SWIRLSEED",
        "nameAr": "البذرة الدوارة",
        "descAr": "تلقي ليليا بذرة تلحق ضررًا وتبطئ من تسقط عليهم. إذا لم تصطدم بأي شيء، فهي تستمر بالتدحرج حتى تصطدم بجدار أو تصيبَ هدفًا.",
        "descEn": "Lillia hurls a seed that damages and slows those it lands on. If it doesn't hit anything, it will continue rolling until it hits a wall or target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/2ae87e42678bac86eec9856613156e5041a69e44-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "LILTING LULLABY",
        "nameAr": "التهويدة المرحة",
        "descAr": "بخصوص جميع الأعداء المصابين بغبار الأحلام، تتسبب ليليا بإصابتهم بتأثير النعاس قبل أن يسقطوا نائمين. ويتلقى هؤلاء الأعداء ضررًا إضافيًا عند إيقاظهم بالقوة.",
        "descEn": "Lillia causes all enemies with Dream Dust on them to become Drowsy before falling asleep. Those enemies will take extra damage on being forcibly woken up.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/93cc161152c99c252c5486b7585c2e89c173c40e-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Lissandra": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ICEBORN SUBJUGATION",
        "nameAr": "إخضاع مخلوقات الجليد",
        "descAr": "عندما يموت أحد أبطال الأعداء قرب ليساندرا، يصبح خاضعًا متجمدًا. يبطئ الخاضعون المتجمدون الأعداء في الجوار، ثم يتهشمون بعد برهة من شدة البرد، ويلحقون ضرر سحر بالأهداف المجاورة.",
        "descEn": "When an enemy champion dies near Lissandra they become a Frozen Thrall. Frozen Thralls slow nearby enemies and then, after a delay, shatter from the intense cold, dealing magic damage to nearby targets.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/2015c279d3734588e40472b75bf067b50d86b57d-256x256.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "ICE SHARD",
        "nameAr": "شظية الجليد",
        "descAr": "ترمي رمحًا جليديًا يتهشم عند إصابته لعدوٍ، مما يلحق ضرر سحر به ويبطئ سرعة حركته. تخترق الشظايا جسد الهدف فتلحق ذات الضرر ببقية المصابين من الأعداء.",
        "descEn": "Throws a spear of ice that shatters when it hits an enemy, dealing magic damage and slowing Move Speed. Shards pass through the target, dealing the same damage to other enemies hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/08cadccf97eecb00123167bea77d4543e3259729-256x256.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "RING OF FROST",
        "nameAr": "حلقة الصقيع",
        "descAr": "تجمِّد الأعداء القريبين في الجليد، وتلحق ضرر السحر بهم وتثبتهم في الأرض.",
        "descEn": "Freezes nearby enemies in ice, dealing magic damage and rooting them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/83bc1c59bdafd04646cd9e4e73f6a200ada612ab-256x256.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "GLACIAL PATH",
        "nameAr": "الدرب الجليدي",
        "descAr": "تنشئ ليساندرا مخلبًا جليديًا يلحق ضرر سحر. تؤدي إعادة تفعيل هذه القدرة إلى نقل ليساندرا إلى موقع المخلب الحالي.",
        "descEn": "Lissandra creates an ice claw that deals magic damage. Reactivating this ability transports Lissandra to the claw's current location.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/1f65a7117fdee24a5f0c665d0737f9c8676ab5e6-256x256.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "FROZEN TOMB",
        "nameAr": "القبر المتجمد",
        "descAr": "إذا تم إلقاؤها على بطلٍ معادٍ، يتجمد الهدف تمامًا ويُصعَق. أما إذا تم إلقاؤها على ليساندرا، فتحيط نفسها بغلافٍ من الجليد المظلم، حيث تعالج نفسها بينما تصبح منيعة وغير قابلة للاستهداف. ثم ينبعث الجليد المظلم بعد ذلك من الهدف، ملحقًا ضرر سحر بالأعداء كما يبطئ سرعة حركتهم.",
        "descEn": "If cast on an enemy champion, the target is frozen solid, stunning it. If cast on Lissandra, she encases herself in dark ice, healing herself while becoming untargetable and invulnerable. Dark ice then emanates from the target dealing magic damage to enemies and slowing Move Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/6755f83a30210fc7581499edb7647a8f6ea783de-256x256.png?accountingTag=WR"
      }
    ]
  },
  "Lucian": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "LIGHTSLINGER",
        "nameAr": "مقلاع الضوء",
        "descAr": "كلما استخدم لوشيان إحدى قدراته، يصبح هجومه التالي ضربة مزدوجة.",
        "descEn": "Whenever Lucian uses an ability, his next attack becomes a double-shot.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/11f13c63b279fcc0248174cd5fc679d298e78113-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "PIERCING LIGHT",
        "nameAr": "الضوء النافذ",
        "descAr": "يطلق لوشيان صاعقة من الضوء النافذ عبر الهدف.",
        "descEn": "Lucian shoots a bolt of piercing light through a target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/33ff1b85640d2bfa80613288eaf85d92d8af0212-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ARDENT BLAZE",
        "nameAr": "اللهيب المتأجج",
        "descAr": "يطلق لوشيان صاروخًا ينفجر على شكل نجمة، فيقوم بوسم الأعداء وكشفهم لفترة وجيزة. ويكسب لوشيان سرعة الحركة عند الهجوم على الأعداء الموسومين.",
        "descEn": "Lucian shoots a missile that explodes in a star shape, marking and briefly revealing enemies. Lucian gains Movement Speed for attacking marked enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/3ba13c855b2ced1e184035550cb05a3a8c3106dc-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "RELENTLESS PURSUIT",
        "nameAr": "مطاردة بلا هوادة",
        "descAr": "يندفع لوشيان بسرعة لمسافة قصيرة. وتقلص هجمات مقلاع الضوء فترة تبريد قدرة مطاردة بلا هوادة.",
        "descEn": "Lucian quickly dashes a short distance. Lightslinger attacks reduce Relentless Pursuit's cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/7a96dd37f3c2e9040d0fe78a338690e69e4d5a0d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "THE CULLING",
        "nameAr": "الغربلة",
        "descAr": "يطلق لوشيان سيلًا من الطلقات من أسلحته.",
        "descEn": "Lucian unleashes a torrent of shots from his weapons.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d677babea85a70b713000e65f98bc0507d9c07f5-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Lulu": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "PIX, FAERIE COMPANION",
        "nameAr": "بيكس، رفيق من الجن",
        "descAr": "يطلق بيكس سهامًا سحرية من الطاقة كلما هاجم البطل الذي يتبعه وحدة معادية. تكون هذه الصواعق موجهة، ولكن يمكن اعتراضها عبر الوحدات الأخرى.",
        "descEn": "Pix fires magical bolts of energy whenever the champion he's following attacks another enemy unit. These bolts are homing, but can be intercepted by other units.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/affa8a832f986546437e90aab1b2e4fe19637af5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "GLITTERLANCE",
        "nameAr": "الرمح اللامع",
        "descAr": "يطلق كل من بيكس ولولو صاعقة من الطاقة السحرية تبطئ جميع الأعداء الذين تصيبهم بشدة.",
        "descEn": "Pix and Lulu each fire a bolt of magical energy that heavily slows all enemies it hits.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/599fc3fd16fb4b6bdfa68292335e551a6be6feea-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "WHIMSY",
        "nameAr": "النزوة",
        "descAr": "إن تم إلقاؤها على حليف، تمنحه سرعة هجوم وسرعة حركة لفترة قصيرة. وإن تم إلقاؤها على عدو، تحوله إلى مخلوق وديع لا يمكنه الهجوم أو إلقاء التعويذات.",
        "descEn": "If cast on an ally, grants them Attack Speed and Movement Speed for a short time. If cast on an enemy, turns them into an adorable critter that can't attack or cast spells.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b1cda90078113a5ca219d29555fdcf620ed955ea-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "HELP, PIX!",
        "nameAr": "النجدة يا بيكس!",
        "descAr": "إن تم إلقاؤها على حليف، تأمر بيكس بالقفز نحو حليف وحمايته. ثم يتبعه ويعاونه في هجماته. وإن تم إلقاؤها على عدو، تأمر بيكس بالقفز نحو عدو وإلحاق الضرر به. ثم يتبعه ويسمح لك برؤية ذلك العدو.",
        "descEn": "If cast on an ally, commands Pix to jump to an ally and shield them. He then follows them and aids their attacks. If cast on an enemy, commands Pix to jump to an enemy and damage them. He then follows them and grants you vision of that enemy.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/04691a85d70982200321fd44dd191cf959899e7c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "WILD GROWTH",
        "nameAr": "النمو المفرط",
        "descAr": "تزيد لولو من حجم أحد الحلفاء (أو حجمها نفسها)، لتطيح بالأعداء المحيطين في الهواء وتمنح الحليف قدرًا كبيرًا من الصحة الإضافية. وطيلة الثواني القليلة التالية، يكسب ذلك الحليف هالة تبطئ الأعداء القريبين منه.",
        "descEn": "Lulu enlarges an ally (or herself), knocking nearby enemies into the air and granting the ally a large amount of bonus health. For the next few seconds, that ally gains an aura that slows nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/4f5e1ca4c0e4836727c5618695575542ea42afc0-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Lux": {
    "wrDiffAr": "في وايلد ريفت: الـ Light Binding (1) بتعدي من المينيونز، والألت Final Spark مداه عالمي (Global) على الخريطة كلها!",
    "wrDiffEn": "Wild Rift difference: Light Binding (1) passes through minions, and Final Spark (Ult) is global!",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Illumination",
        "nameAr": "تنوير",
        "descAr": "تشحن تعويذات ضرر لكس الهدف بالطاقة لمدة 5 ثوان. ويشعل هجوم لكس التالي تلك الطاقة، مما يلحق ضرر سحر إضافيًا (حسب مستوى لكس) بالهدف.",
        "descEn": "Lux's damaging spells charge the target with energy for 5 seconds. Lux's next attack ignites the energy, dealing bonus magic damage (depending on Lux's level) to the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/090fd8465f3f506ab1ddc5b2ae884acfa34aaa69-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Light Binding",
        "nameAr": "غلاف الضوء",
        "descAr": "تطلق لكس كرة من الضوء تثبت وتلحق الضرر بما يصل إلى اثنتين من وحدات العدو.",
        "descEn": "Lux releases a sphere of light that binds and deals damage to up to two enemy units.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/3f3f744d2a2730e5bf6b7d507f88cc641cc67312-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Prismatic Barrier",
        "nameAr": "الحاجز الموشوري",
        "descAr": "ترمي لكس عصاها وتحرف الضوء ليحيط بأي هدف حليف تلمسه، مما يحميه من ضرر العدو.",
        "descEn": "Lux throws her wand and bends the light around any friendly target it touches, protecting them from enemy damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/2c683da61dd7cc7bbba29448bf89b670339c1b16-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Lucent Singularity",
        "nameAr": "التفرد المشرق",
        "descAr": "تطلق كتلة غريبة من الضوء المنحرف على منطقة، مما يبطئ الأعداء في الجوار. وتستطيع لكس تفجيرها لإلحاق الضرر بالأعداء في منطقة التأثير.",
        "descEn": "Fires an anomaly of twisted light to an area, which slows nearby enemies. Lux can detonate it to damage enemies in the area of effect.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/72411e62eff9d511b01253d60225dcb1207dcba0-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Final Spark",
        "nameAr": "الشرارة الأخيرة",
        "descAr": "بعد تجميعها للطاقة، تطلق لكس شعاعًا من الضوء يلحق الضرر بكل الأهداف في المنطقة. إضافة إلى ذلك، تفعل قدرة لكس الكامنة وتجدد مدة مثبط التنوير.",
        "descEn": "After gathering energy, Lux fires a beam of light that deals damage to all targets in the area. In addition, triggers Lux's passive ability and refreshes the Illumination debuff duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/681b7dc3ab435f7684ac5288272dce4c88ba0807-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Malphite": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Granite Shield",
        "nameAr": "درع الجرانيت",
        "descAr": "يتحصن مالفايت بطبقة من الصخر تمتص ضررًا حتى 10% من الحد الأقصى لصحته. وإن لم يتعرض مالفايت للإصابة لمدة 8 ثوان، تتم إعادة شحن هذا التأثير.",
        "descEn": "Malphite is shielded by a layer of rock which absorbs damage up to 10% of his maximum Health. If Malphite has not been hit for 8 seconds, this effect recharges.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e91dc58fadccfba5d58809141220e533096c8cdd-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Seismic Shard",
        "nameAr": "الشظية المزلزلة",
        "descAr": "باستخدام مهارته في سحر عناصر الطبيعة البدائي، يرسل مالفايت شظية أرضية عبر الأرض نحو خصمه، فتلحق به الضرر عند الارتطام وتسرق سرعة الحركة لمدة 3 ثوان.",
        "descEn": "Using his primal elemental magic, Malphite sends a shard of the earth through the ground at his foe, dealing damage upon impact and stealing Movement Speed for 3 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/4ab3350c224b9ee23ab180eef8e348ab7fb7ba40-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Thunderclap",
        "nameAr": "قصف الرعد",
        "descAr": "يكسب مالفايت درعًا بشكل كامل. عندما يفعل مالفايت قصف الرعد، يهاجم بقوة كافية لتفجير قنبلة صوتية. وخلال الثواني القليلة التالية، تخلق هجماته صدمات ارتدادية أمامه.",
        "descEn": "Malphite passively gains armor. When Malphite activates Thunderclap, he attacks with such force that it creates a sonic boom. For the next few seconds, his attacks create aftershocks in front of him.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/f97f4c5499058532ef900a742f47b5acfc5fcf8f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Ground Slam",
        "nameAr": "ضربة الأرض",
        "descAr": "يضرب مالفايت الأرض فيرسل موجة ارتجاجية تلحق ضرر السحر المرتكز على درعه كضرر وتقلص سرعة هجوم الأعداء لفترة قصيرة.",
        "descEn": "Malphite slams the ground, sending out a shockwave that deals magic damage based on his Armor as damage and reduces the Attack Speed of enemies for a short duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/64f5c5dacc57a665ebfaf6bf6f64051863b40a6e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Unstoppable Force",
        "nameAr": "قوة لا تقهر",
        "descAr": "يندفع مالفايت بشراسة نحو موقع معين فيلحق الضرر بالأعداء ويطيح بهم في الهواء.",
        "descEn": "Malphite ferociously charges to a location, damaging enemies and knocking them into the air.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/7c1d88cdfa246cc355177211576045acd754acc4-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Maokai": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "SAP MAGIC",
        "nameAr": "سحر عصارة النبات",
        "descAr": "يؤدي هجوم ماوكاي الأساسي إلى علاجه أيضًا ويلحق ضررًا إضافيًا مع فترة تبريد متوسطة. كلما ألقى ماوكاي بتعويذة أو أصيب بتعويذة للعدو، يتم تقليص فترة التبريد تلك.",
        "descEn": "Maokai's basic attack also heals him and deals additional damage on a moderate cooldown. Each time Maokai casts a spell or is struck by an enemy's spell, this cooldown is reduced.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/163cccfcace22f88bd8b98d968795eb5426164d5-256x256.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BRAMBLE SMASH",
        "nameAr": "ضربة الأشواك",
        "descAr": "يطيح ماوكاي بالأعداء في الجوار إلى الخلف عبر موجة ارتجاجية، فيلحق بهم ضرر السحر ويبطئهم.",
        "descEn": "Maokai knocks back nearby enemies with a shockwave, dealing magic damage and slowing them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/4209549d1a759cf019881bea7472e10de25433b0-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "TWISTED ADVANCE",
        "nameAr": "التقدم الملتوي",
        "descAr": "يتحول ماوكاي إلى كتلة جذور متحركة، فيصبح غير قابل للاستهداف، ويندفع نحو الهدف. ولدى وصوله، يثبت الهدف في مكانه.",
        "descEn": "Maokai contorts into a mass of moving roots, becoming untargetable and dashing to the target. Upon arrival, he roots the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1229dc8ea14ddcaef25b843c15103da6cc05d9f7-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SAPLING TOSS",
        "nameAr": "رمية الشجيرة",
        "descAr": "يرمي ماوكاي نبتة صغيرة نحو المنطقة المستهدفة للحراسة. وتكون أكثر فعالية بين الأعشاب.",
        "descEn": "Maokai flings a sapling to the target area to stand guard. More effective in brush.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/36b807ee7b8560c834750774bbd159c6211b8e5b-256x256.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "NATURE'S GRASP",
        "nameAr": "قبضة الطبيعة",
        "descAr": "يستدعي ماوكاي جدارًا هائلًا من النباتات والأشواك التي تتقدم ببطء نحو الأمام وتلحق الضرر بأي عدو في طريقها وتثبته في مكانه.",
        "descEn": "Maokai summons a colossal wall of brambles and thorns that slowly advances forwards, damaging and rooting any enemies in the path.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/b25608e1fdeca2bbf14df9d0a139eb365b97dafe-256x256.png?accountingTag=WR"
      }
    ]
  },
  "MasterYi": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Double Strike",
        "nameAr": "الضربة المزدوجة",
        "descAr": "بعد كل بضع هجمات أساسية متعاقبة، يضرب ماستر يي مرتين.",
        "descEn": "Every few consecutive basic attacks, Master Yi strikes twice.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/91bf53294513d45bdfe562698d13afa117d1916a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Alpha Strike",
        "nameAr": "ضربة ألفا",
        "descAr": "ينتقل ماستر يي عبر ميدان القتال بسرعة تخطف البصر، فيلحق ضررًا ماديًا بعدة وحدات في طريقه، حيث يصبح غير قابل للاستهداف في الوقت نفسه. يمكن لضربة ألفا تحقيق إصابة حرجة، وتلحق ضررًا ماديًا إضافيًا بالوحوش. وتقلص الهجمات الأساسية فترة تبريد ضربة ألفا.",
        "descEn": "Master Yi teleports across the battlefield with blinding speed, dealing physical damage to multiple units in his path, while simultaneously becoming untargetable. Alpha Strike can critically strike and deals bonus physical damage to monsters. Basic attacks reduce Alpha Strike's cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/be69f33da86dc9196f37b179a6ecc597eda9846b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Meditate",
        "nameAr": "التأمل",
        "descAr": "يجدد ماستر يي حيوية جسمه عبر تركيز عقله، مما يعيد الصحة ويجعله يتلقى ضررًا مقلصًا لفترة قصيرة.",
        "descEn": "Master Yi rejuvenates his body by focus of mind, restoring Health and taking reduced damage for a short time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/ec8e23d4a69e7bfb47bc91abb493d0dafcd019a5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Wuju Style",
        "nameAr": "نمط الووجو",
        "descAr": "تمنح ضررًا حقيقيًا إضافيًا لدى شن الهجمات الأساسية.",
        "descEn": "Grants bonus true damage on basic attacks.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/5504824fb10d63628c08193f9a4cdd9c20f578f4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Highlander",
        "nameAr": "ساكن المرتفعات",
        "descAr": "يتحرك ماستر يي برشاقة لا نظير لها، مما يزيد سرعتي حركته وهجومه مؤقتًا كما يجعله منيعًا أمام كل تأثيرات الإبطاء. وأثناء تفعيلها، تطيل عمليات قتل الأبطال أو المساعدة في قتلهم مدة ساكن المرتفعات. وتقلص بشكل كامن فترة التبريد لقدراته الأخرى لدى تحقيق قتل أو مساعدة في القتل.",
        "descEn": "Master Yi moves with unparalleled agility, temporarily increasing his Movement and Attack Speeds as well as making him immune to all slowing effects. While active, Champion kills or assists extend Highlander's duration. Passively reduces cooldown for his other abilities on a kill or assist.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3b62831c3de9489edaf0d675c0c691e1395acffb-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Mel": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "SEARING BRILLIANCE",
        "nameAr": "التألق المحموم",
        "descAr": "كلما استخدمت ميل قدرةً، تكسب ثلاثة مقذوفات إضافية (إلى حدٍ أقصاه تسعة مقذوفات) في هجومها التالي. عندما تلحق ميل الضرر باستخدام قدرةٍ أو هجوم، فهي تطبق تأثير الغمر وهو قابل للتكدس بشكل لا نهائي. إذا أصابت ميل عدوًا لديه ما يكفي من ضرر الغمر، يتم استهلاك التكدسات والإجهاز على الهدف.",
        "descEn": "Whenever Mel uses an ability, she gains three bonus projectiles (up to nine maximum) on her next attack. When Mel deals damage through an ability or attack, she applies Overwhelm, which can stack infinitely. If the enemy is hit by Mel with enough Overwhelm damage, the stacks are consumed to execute the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/ea168c49ff42cb1cc514f4666df5212b30625641-512x512.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "RADIANT VOLLEY",
        "nameAr": "الوابل المشع",
        "descAr": "تطلق ميل وابلًا من المقذوفات التي تنفجر حول موضع الهدف، ملحقةً الضرر بشكلٍ متكرر بالأعداء ضمن تلك المنطقة.",
        "descEn": "Mel fires a barrage of projectiles that explode around a target location, dealing damage repeatedly to enemies within the area.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/1b93ac9d9e73577ddb3b221d346c3bc0a7bd07ad-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "REBUTTAL",
        "nameAr": "رد الاعتداء",
        "descAr": "تشكل ميل حاجزًا حول نفسها يرد مقذوفات العدو ليعيدها إلى مرسلها، كما يمنع عنها الضرر ويمنحها سرعة حركة.",
        "descEn": "Mel forms a barrier around herself that reflects enemy projectiles back at the attacker, prevents her from taking damage, and grants her movement speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/cf9c585b9f02ef016c5f1f184b1b7ac812a6210e-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SOLAR SNARE",
        "nameAr": "الكمين الشمسي",
        "descAr": "تُطلق ميل كرة مشعة إلى الأمام، فتُلحق الضرر وتُبطئ الأعداء ضمن النطاق، بينما تثبت الواقعين في مركزها.",
        "descEn": "Mel fires a radiant orb forward, dealing damage and slowing enemies within range, while rooting those at its center.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/d5eaece2463903b32e31f94921ca466277d4c838-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "GOLDEN ECLIPSE",
        "nameAr": "الكسوف الذهبي",
        "descAr": "تضرب ميل جميع الأعداء الموسومين بتأثير الغمر بغض النظر عن مدى بعدهم عنها، مما يلحق ضررًا إضافيًا لكل تكدس من الغمر. تؤدي ترقية قدرة الكسوف الذهبي إلى زيادة ضرر الغمر.",
        "descEn": "Mel strikes all enemies marked with Overwhelm regardless of their distance from her, dealing additional damage for each stack of Overwhelm. Ranks of Golden Eclipse increase Overwhelm's damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/c126dc1035c002e003877699d961f790c65ba6a3-512x512.png?accountingTag=WR"
      }
    ]
  },
  "Milio": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "FIRED UP!",
        "nameAr": "متقد الحماس!",
        "descAr": "تسحر قدرات ميليو الحلفاء عند اللمس، مما يجعل ضررهم التالي يلحق دفقة من الضرر الإضافي ويحرق الهدف.",
        "descEn": "Milio's abilities enchant allies on touch, making their next damage deal a burst of extra damage and burn the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/19767a64f3d9565b4007a6d99c6838ce9b6f882a-512x512.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "ULTRA MEGA FIRE KICK",
        "nameAr": "التسديدة النارية الحارقة الخارقة",
        "descAr": "تركل كرة تطيح بالعدو إلى الخلف. ترتفع الكرة في الهواء عند الإصابة ثم تسقط نحو العدو، مما يلحق الضرر بالأعداء في المنطقة عند الاصطدام ويبطئهم.",
        "descEn": "Kick a ball that knocks back an enemy. The ball launches upward on hit and falls toward the enemy, damaging and slowing enemies in the area upon impact.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/fb7edc345203b225ccef075001d065ca64fc3b37-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "COZY CAMPFIRE",
        "nameAr": "نيران التخييم الدافئة",
        "descAr": "تنشئ منطقة تعزيز تعالج الحلفاء وتزيد من مدى الهجوم لمن هم داخلها. تتبع المنطقة الحليف الأقرب إلى نقطة الإلقاء.",
        "descEn": "Create an empowering zone that heals allies and increases attack range to those inside. The zone follows the ally nearest to the cast point.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/94ad5e8334b31eadd300ffb7c4ff4c657817ce17-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "WARM HUGS",
        "nameAr": "عناق حار",
        "descAr": "يرمي ميليو درعًا لحليف، مما يزيد من سرعة حركته بشكلٍ مؤقت. لدى هذه القدرة شحنتان.",
        "descEn": "Milio tosses a shield to an ally, temporarily increasing their movement speed. This ability has 2 charges.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/62e1be1679cf0b13ee534fb1282236f769a15e75-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "BREATH OF LIFE",
        "nameAr": "نفحة الحياة",
        "descAr": "يطلق ميليو موجة من اللهب المهدئ تعالج الحلفاء وتزيل عنهم تأثيرات إعاقة التحكم ضمن النطاق.",
        "descEn": "Milio unleashes a wave of soothing flames that heal and remove crowd control effects from allies in range.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/04d0105a2b7b33abaea90c8669a8fe888c75eb09-512x512.png?accountingTag=WR"
      }
    ]
  },
  "MissFortune": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Love Tap",
        "nameAr": "تربيتة حب",
        "descAr": "تلحق ميس فورتشن ضررًا ماديًا إضافيًا كلما شنت هجومًا أساسيًا على هدف جديد.",
        "descEn": "Miss Fortune deals bonus physical damage whenever she basic attacks a new target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f742630f390586c3f9336a63674f4a5b1ae6699c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Double Up",
        "nameAr": "مضاعفة",
        "descAr": "تطلق ميس فورتشن رصاصة، وتلحق ضررًا بعدو وتسدد ضربة حاسمة لهدف وراءه. تطبق تأثيرات الإصابة.",
        "descEn": "Miss Fortune fires a bullet, damaging an enemy and critically striking a target behind them. Applies on-hit effects.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/a5545d2400dc4cf4f5e7386013b7ea48d39a68f1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Strut",
        "nameAr": "بخترة",
        "descAr": "تكسب ميس فورتشن بشكل كامن سرعة الحركة لدى عدم تعرضها للهجوم. ويمكن تفعيل هذه القدرة لمنح سرعة هجوم إضافية لمدة قصيرة. وأثناء وجودها ضمن فترة التبريد، تقلص تربيتات الحب فترة تبريد البخترة المتبقية.",
        "descEn": "Miss Fortune passively gains Movement Speed when not attacked. This ability can be activated to grant bonus Attack Speed for a short duration. While it's on cooldown, Love Taps reduce the remaining cooldown of Strut.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/30f86fe40b11934974fe24b67161f38504d74905-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Make It Rain",
        "nameAr": "فلتمطر السماء",
        "descAr": "تكشف ميس فورتشن منطقة بسيل من الطلقات، فتلحق موجات من الضرر بالخصوم وتبطئهم.",
        "descEn": "Miss Fortune reveals an area with a flurry of bullets, dealing waves of damage to opponents and slowing them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b72564fd01759862bf34ad46f7ffd7df547cfa00-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Bullet Time",
        "nameAr": "وقت الرصاص",
        "descAr": "توجه ميس فورتشن وابلًا من الطلقات ضمن مخروط أمامها، فتلحق كميات كبيرة من الضرر بالأعداء. ويمكن لكل موجة من وقت الرصاص أن تحقق ضربة حرجة",
        "descEn": "Miss Fortune channels a barrage of bullets into a cone in front of her, dealing large amounts of damage to enemies. Each wave of Bullet Time can critically strike",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d4d9e564880bee9ef9208743f72a65d7eca82149-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "MonkeyKing": {
  "wrDiffAr": "في Wild Rift الـ Passive بيكدس لحد 3 ستاكات على الأبطال بس بدل 5 على الأبطال والوحوش في PC، والمهارة 1 مفيهاش علاج ولا تقليل Armor وفيها إلقاء مقوى دوري بضرر زيادة 50%، والمهارة 2 نسختها بتتحرك باتجاهك ومدتها 3 – 4.5 ثانية وانتظارها أقصر، والمهارة 3 ضررها فيزيكال وسرعة هجومها 4 ثواني بدل سحري و5 ثواني في PC، وUlt انتظارها 80 – 60 ثانية ورفعها 0.75 ثانية وإلقاؤها التاني بين 3 و8 ثواني.",
  "wrDiffEn": "In Wild Rift Passive stacks up to 3 times on champions only instead of 5 on champions and monsters in PC, Skill 1 has no healing and no Armor reduction with a periodic empowered cast for 50% bonus damage, Skill 2 clone moves in your direction lasting 3 – 4.5 seconds on a shorter cooldown, Skill 3 deals physical damage with 4 seconds of attack speed instead of magic damage and 5 seconds in PC, and Ult has an 80 – 60 second cooldown with a 0.75 second knockup and second cast between 3 and 8 seconds.",
  "skills": [
    {
      "slot": "Passive",
      "nameEn": "STONE SKIN",
      "nameAr": "جلد الحجر",
      "descAr": "ضرب بطل عدو يكدس لحد 3 ستاكات لمدة 5 ثواني، وكل ستاك يدي ووكونغ Armor إضافي وتجديد صحة، والتكديس بيتجدد مع الضرب.",
      "descEn": "Damaging an enemy champion stacks up to 3 times for 5 seconds; each stack grants bonus Armor and health regeneration, refreshing on hit.",
      "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/0655c0b1c759bda95e7bffbbe3a9c167cd98b55e-96x96.jpg?accountingTag=WR"
    },
    {
      "slot": "1",
      "nameEn": "GOLDEN STAFF",
      "nameAr": "العصا الذهبية",
      "descAr": "ضربته الجاية مداها أطول وضررها الفيزيكال أكبر وبتصفر مؤقت ضربته، وكل فترة الإلقاء الجاي بيبقى مقوى بضرر زيادة 50%، ومفيش فيها علاج.",
      "descEn": "His next attack gains bonus range and bonus physical damage and resets his attack timer; periodically the next cast is empowered for 50% bonus damage, with no healing.",
      "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/40dabb603e639bb03b684e2c2f29199395cc42be-96x96.jpg?accountingTag=WR"
    },
    {
      "slot": "2",
      "nameEn": "WARRIOR TRICKSTER",
      "nameAr": "محتال محارب",
      "descAr": "بيختفي ثانية ويندفع ويسيب نسخة بتتحرك في نفس اتجاه حركته وقت الإلقاء، بتضرب لوحدها بضرر مخفض وبتحاكي المهارة 1 و3 وUlt ما عدا تقوية المهارة 1 الدورية.",
      "descEn": "He becomes invisible for 1 second and dashes, leaving a clone moving in his movement direction at cast time that attacks for reduced damage and mimics Skill 1, Skill 3 and Ult except the periodic Skill 1 empowerment.",
      "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d507fc509c705470c59870b354388ebead4284d9-96x96.jpg?accountingTag=WR"
    },
    {
      "slot": "3",
      "nameEn": "NIMBUS STRIKE",
      "nameAr": "ضربة السحاب القاتم",
      "descAr": "بيندفع لهدف وصوره بتضرب لحد عدوين إضافيين قريبين منه بضرر فيزيكال، وبيكسب سرعة هجوم مؤقتة.",
      "descEn": "He dashes to a target while images strike up to 2 extra nearby enemies for physical damage, gaining temporary attack speed.",
      "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e7f19f4008c6d91a449ded2db07185f8f46c616d-96x96.jpg?accountingTag=WR"
    },
    {
      "slot": "4",
      "nameEn": "CYCLONE",
      "nameAr": "الإعصار",
      "descAr": "بيلف بعصاه لحد ثانيتين بسرعة حركة زيادة، وكل عدو بيترفع مرة واحدة في الإلقاء، والإلقاء التاني بين 3 و8 ثواني من أول إلقاء لرفع جديد.",
      "descEn": "He spins his staff for up to 2 seconds with bonus move speed, knocking each enemy up once per cast; the second cast comes between 3 and 8 seconds after the first for a new knockup.",
      "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/65c4216d32b04b39325af841c1143ed9624af78a-96x96.jpg?accountingTag=WR"
    }
  ]
},
  "Mordekaiser": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DARKNESS RISE",
        "nameAr": "نهوض الظلام",
        "descAr": "يكسب مورديكايزر هالة ضرر قوية وسرعة حركة بعد النجاح في 3 هجمات أو تعويذات ضد الأبطال أو الوحوش.",
        "descEn": "Mordekaiser gains a powerful damage aura and Move Speed after landing 3 attacks or spells against champions or monsters.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/6a443232a5b3bfeaada3e2b97b471ee6bdcb1d6e-500x500.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "OBLITERATE",
        "nameAr": "الإبادة",
        "descAr": "يضرب مورديكايزر الأرض بصولجانه فيلحق الضرر بكل عدو يضربه. ويزداد الضرر لدى إصابة عدو واحد فقط.",
        "descEn": "Mordekaiser smashes the ground with his mace dealing damage to each enemy struck. Damage is increased when hitting a single enemy.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/4024e5617a7050c99ca26a559ad149797df30050-500x500.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "INDESTRUCTIBLE",
        "nameAr": "المنيع",
        "descAr": "يخزن مورديكايزر الضرر الذي يلحقه ويتلقاه لإنشاء درع. ويمكنه استهلاك الدرع للعلاج.",
        "descEn": "Mordekaiser stores damage he deals and takes to create a shield. He may consume the shield to heal.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/abb202d7e8349ee4cc510cedeadfea39c4c0e641-500x500.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "DEATH'S GRASP",
        "nameAr": "قبضة الموت",
        "descAr": "يسحب مورديكايزر كل الأعداء داخل منطقة معينة.",
        "descEn": "Mordekaiser pulls all enemies in an area.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/6f63ed5b7adf4ccec30dc3ab713d88b53078b37a-500x500.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "REALM OF DEATH",
        "nameAr": "مملكة الموت",
        "descAr": "يجر مورديكايزر ضحيته معه إلى عالمٍ موازٍ ويسرق جزءًا من إحصاءاتها. وإذا قتلها، يحتفظ بالإحصاءات حتى تتم إعادة تولّد الضحية.",
        "descEn": "Mordekaiser drags his victim to a different dimension with him and steals a portion of their stats. If he kills them, he keeps the stats until the victim respawns.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/bd9db471f6dfe724dd076913861c99b54413fc04-500x500.jpg?accountingTag=WR"
      }
    ]
  },
  "Morgana": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "SOUL SIPHON",
        "nameAr": "مصاص الأرواح",
        "descAr": "تستنزف مورغانا الأرواح من أعدائها، وتتعالج مع إلحاقها الضرر بالأبطال والأتباع الكبار ووحوش الأدغال المتوسطة والكبيرة.",
        "descEn": "Morgana drains spirit from her enemies, healing as she deals damage to champions, large minions, and medium and larger jungler monsters.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/1b89213c4f6991c771b1b3731758aebcc1c3e698-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "DARK BINDING",
        "nameAr": "غلاف الظلام",
        "descAr": "تثبّت مورغانا أحد الأعداء في مكانه بقوة السحر الأسود، فتجبره على الشعور بالألم الذي تسبب به وتلحق به ضرر السحر.",
        "descEn": "Morgana binds an enemy in place with dark magic, forcing them to feel the pain they've caused and dealing magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/acac8defd9bd80a58aa1caae9d69f6c12ae46e35-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "TORMENTED SHADOW",
        "nameAr": "الظل المعذب",
        "descAr": "تلقي مورغانا ظلًا ملعونًا في منطقة معينة، فتلحق الضرر بالأعداء الذين يتجرؤون على الوقوف ضمن دائرتها المظلمة. ويتلقى الأعداء ضرر السحر بمرور الوقت، ويزداد الضرر كلما انخفضت صحتهم أكثر.",
        "descEn": "Morgana casts a cursed shadow on an area, damaging enemies who dare stand in her dark circle. They receive magic damage over time, which increases the lower health they are.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d55651a1f1f08e25a85aae7bd2f854e57e905b95-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "BLACK SHIELD",
        "nameAr": "الدرع الأسود",
        "descAr": "تمنح مورغانا أحد الحلفاء حاجز حماية من لهب النجوم، حيث يمتص ضرر السحر وتأثيرات شل الحركة إلى أن ينكسر.",
        "descEn": "Morgana anoints an ally with a protective barrier of starfire, which absorbs magical damage and disabling effects until it is broken.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f90b85e95561042a61cbe60ada573fd0efbf4095-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "SOUL SHACKLES",
        "nameAr": "أغلال الروح",
        "descAr": "تطلق مورغانا لجام كامل قوتها السماوية مع تحرير جناحيها وتحليقها على ارتفاع من الأرض. وتستخدم سلاسل من الألم المظلم لضرب أبطال العدو في الجوار، فتكسب سرعة الحركة باتجاههم. وتمتلك السلاسل تأثير إبطاء وتلحق ضررًا أوليًا، وبعد مضي فترة، تصعق كل من لم يتمكنوا من كسرها.",
        "descEn": "Morgana unleashes the full force of her Celestial power as she unbinds her wings and hovers above the ground. She lashes chains of dark pain onto nearby enemy champions, gaining Move Speed towards them. The chains slow and deal initial damage and, after a delay, stun those who are unable to break them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/14a7205f81d4c340c1f66bac701a685465819ce7-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Nami": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Surging Tides",
        "nameAr": "أمواج متصاعدة",
        "descAr": "عندما تصيب قدرات نامي أبطال الحلفاء، يكسبون سرعة الحركة لفترة قصيرة.",
        "descEn": "When Nami's abilities hit allied champions they gain Movement Speed for a short duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/029ed19d4b70ba8d44d01a1301360a8a09a15163-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Aqua Prison",
        "nameAr": "السجن المائي",
        "descAr": "ترسل فقاعة نحو منطقة الهدف، مما يلحق الضرر ويصعق كل الأعداء عند الارتطام.",
        "descEn": "Sends a bubble to a target area, dealing damage and stunning all enemies on impact.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/38b37b63b605267258007958d7312fd15f095eec-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Ebb and Flow",
        "nameAr": "المد والجزر",
        "descAr": "تطلق تيار ماء يرتد إلى الأمام والخلف بين أبطال الحلفاء والعدو، حيث يشفي الحلفاء ويلحق الضرر بالأعداء.",
        "descEn": "Unleashes a stream of water that bounces back and forth between allied and enemy champions, healing allies and damaging enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/607f9526c3dabdcdc30b9e28887e1c5fbf8ce6a5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Tidecaller's Blessing",
        "nameAr": "نعمة منادي المد",
        "descAr": "تعزز بطلًا حليفًا لفترة قصيرة. وتلحق هجمات الحليف الأساسية وتعويذاته ضرر سحر إضافي وتبطئ الهدف.",
        "descEn": "Empowers an allied champion for a short duration. The ally's basic attacks and spells deal bonus magic damage and slow the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/3c837d03bb8e15d2cc03c8e01ca411c491792b3b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Tidal Wave",
        "nameAr": "الموجة العارمة",
        "descAr": "تستدعي موجة مد عارمة تطيح بالأعداء إلى الأعلى، وتبطئهم وتلحق بهم الضرر. ويكسب الحلفاء المصابون بها ضعف تأثير الأمواج المتصاعدة.",
        "descEn": "Summons a massive Tidal Wave that knocks up, slows, and damages enemies. Allies hit gain double the effect of Surging Tides.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f0eaa13d3cdc73b833af670a9ebbc92fd563ab18-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Nasus": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Soul Eater",
        "nameAr": "آكل الروح",
        "descAr": "تكسب مص دماء ماديًا إضافيًا.",
        "descEn": "Gains bonus physical vamp.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/ea571ee7e0ca9b8618bd9aa770790c7a4f92bbde-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Siphoning Strike",
        "nameAr": "الضربة الماصة",
        "descAr": "يضرب ناسوس خصمه، فيلحق به الضرر ويزيد قوة ضرباته الماصة التالية إن قتل هدفه.",
        "descEn": "Nasus strikes his foe, dealing damage and increasing the power of his future Siphoning Strikes if he slays his target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/054f17f0aadce296246bfde1f7d7c7535c25c72a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Wither",
        "nameAr": "ذبول",
        "descAr": "يصيب ناسوس بطلًا معاديًا بالشيخوخة، فينقص سرعتي حركته وهجومه بمرور الوقت.",
        "descEn": "Nasus ages an enemy champion, decelerating their Movement and Attack Speeds over time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/3d030d28176797f406f51da4bdb46cdb39fdabe1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Spirit Fire",
        "nameAr": "نار الروح",
        "descAr": "يطلق ناسوس وهج روح على موقع معين، فيلحق الضرر ويقلص دروع الأعداء المتواجدين داخل نطاقه.",
        "descEn": "Nasus unleashes a spirit flame at a location, dealing damage and reducing the Armor of enemies who stand on it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/ab7fea4e9a691fada2568c290494bc603ec644f6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Fury of the Sands",
        "nameAr": "اهتياج الرمال",
        "descAr": "يطلق ناسوس عاصفة رمال جبارة تضرب الأعداء المحيطين. ومع اشتداد العاصفة، يكسب زيادة في الصحة، ومدى الهجوم، ويلحق الضرر بالأعداء المحيطين، ويمتلك فترة تبريد مقلصة للضربة الماصة، كما يكسب زيادة في الدروع ومقاومة السحر طيلة المدة.",
        "descEn": "Nasus unleashes a mighty sandstorm that batters nearby enemies. While the storm rages, he gains increased Health, Attack Range, damages nearby enemies, has a reduced cooldown on Siphoning Strike, and gains bonus Armor and Magic Resistance for the duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8ea0ca2ccea0bd448dc12269b6ce417c0d606125-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Nautilus": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "STAGGERING BLOW",
        "nameAr": "الضربة الصاعقة",
        "descAr": "يؤدي هجوم نوتيلوس الأول ضد الهدف إلى زيادة الضرر المادي وتثبيته لفترة وجيزة.",
        "descEn": "Nautilus' first Attack against a target deals increased physical damage and roots them briefly.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/4d69aeeb436d31c6afed6fd0c1988fa7c93c7465-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "DREDGE LINE",
        "nameAr": "خط الجرافة",
        "descAr": "يرمي نوتيلوس المرساة إلى الأمام. الاصطدام بالعدو يسحبه هو ونوتيلوس معًا، مما يتسبب في إلحاق ضرر السحر. الاصطدام مع التضاريس يسحب نوتيلوس نحوها.",
        "descEn": "Nautilus hurls his anchor forward. Colliding with an enemy pulls them and Nautilus together, dealing magic damage. Colliding with terrain pulls Nautilus towards it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/81bdea7f8da620d3329b7c69bdbc6f11151f7ef2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "TITAN'S WRATH",
        "nameAr": "غضب العملاق",
        "descAr": "يكسب نوتيلوس درعًا مؤقتًا. وطوال وجوده، تسبب هجماته ضررًا بمرور الوقت على هدفه والأعداء المحيطين به.",
        "descEn": "Nautilus gains a temporary Shield. While it persists, his Attacks deal damage over time to his target and surrounding enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9e083e98b9fbe48a27de0bcc28c3b06c72931577-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "RIPTIDE",
        "nameAr": "عكس التيار",
        "descAr": "يُشكّل نوتيلوس ثلاث موجات متفجرة حوله. كل انفجار يلحق الضرر بالأعداء ويبطئهم.",
        "descEn": "Nautilus creates three exploding waves around himself. Each explosion damages and slows enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/62b883022dde80b7e7444fef3373e65d67f70836-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "DEPTH CHARGE",
        "nameAr": "شحنة الأعماق",
        "descAr": "يطلق نوتيلوس موجة ارتجاجية في الأرض تطارد خصمًا. هذه الموجة الارتجاجية تمزق الأرض من فوقها، وترمي الأعداء في الهواء. عندما تصل إلى الخصم، تنفجر الموجة الارتجاجية، فترمي هدفه في الهواء وتصعقه.",
        "descEn": "Nautilus fires a shockwave into the earth that chases an opponent. This shockwave rips up the earth above it, knocking enemies into the air. When it reaches the opponent, the shockwave erupts, knocking his target into the air and stunning them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/5e9575b001d05ea1d2aab5b80caeb1bd40fef637-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Nidalee": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "PROWL",
        "nameAr": "التصيّد",
        "descAr": "تزداد سرعة حركة نيدالي عندما تتحرك بين الأعشاب، وتزداد أكثر عند التحرك باتجاه عدو. تؤدي إصابة الأبطال أو الوحوش بقدرة رمية الرمح أو فخ الأدغال إلى تفعيل تأثير المطاردة، مما يمنحها رؤية حقيقية قصيرة الأمد لأهدافها. وخلال هذه المدة، تكسب نيدالي سرعة حركة (تزداد عند التحرك نحو الفريسة المستهدفة) وتتحسن قدرتا الإطاحة والانقضاض ضده.",
        "descEn": "Moving through brush increases Nidalee's Move Speed, increasing when moving towards an enemy. Hitting champions or monsters with Javelin Toss or Bushwhack triggers a Hunt, granting brief True Sight of them. During this time, Nidalee gains Move Speed (increased when moving towards the Hunted target) and her Takedown and Pounce are enhanced against them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b35d69ee96123c008b442d4acb2aa05c4cd00b55-128x128.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "JAVELIN TOSS / TAKEDOWN",
        "nameAr": "رمية الرمح \\ الإطاحة",
        "descAr": "في هيئتها البشرية، ترمي نيدالي رمحًا نحو هدفها فتلحق به ضرر سحر، ويزداد هذا الضرر كلما قطع الرمح مسافةً أطول. وفي هيئة أنثى أسد الجبال، يتسبب هجومها التالي في جرح الهدف ويلحق به ضررًا يزداد كلما انخفضت صحته.",
        "descEn": "In human form, Nidalee throws a javelin at her target dealing Magic Damage, that gains damage as it flies. In cougar form, her next attack will wound her target, dealing more damage the lower their health is.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8f64c5277ff50e5f66314b2911597603264ee46f-128x128.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BUSHWHACK / POUNCE",
        "nameAr": "فخ الأدغال \\ الانقضاض",
        "descAr": "في هيئتها البشرية، تنصب نيدالي فخًا مخفيًا يُلحق ضرر سحر ويكشف الهدف عند وقوعه فيه. وفي هيئة أنثى أسد الجبال، تثب نيدالي إلى الموقع المستهدف، فتلحق ضرر سحر بالأعداء في الجوار.",
        "descEn": "In human form, Nidalee lays a stealthed trap, dealing Magic Damage and revealing its target when sprung. In cougar form, she leaps in a target location, dealing Magic Damage to nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e5c888c843e4bd8355348a848bc113e08a571e61-128x128.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "PRIMAL SURGE / SWIPE",
        "nameAr": "الاندفاع البدائي \\ انقضاض المخالب",
        "descAr": "في هيئتها البشرية، تعالج نيدالي الهدف وتمنحه سرعة هجوم لفترة قصيرة. وفي هيئة أنثى أسد الجبال، تنقضّ بمخالبها في اتجاه الهدف، فتلحق ضرر سحر بالأعداء المصابين.",
        "descEn": "In human form, Nidalee heals the target and imbues Attack Speed for a short duration. In cougar form, she claws in a target direction, dealing Magic Damage to enemies hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/01df99fb71aa6e66e03fedf2a506cbfb995b9508-128x128.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "ASPECT OF THE COUGAR",
        "nameAr": "هيئة أنثى أسد الجبال",
        "descAr": "تأثير كامن: أثناء الوجود في الهيئة البشرية، يؤدّي وسم الأعداء كفريسة إلى إعادة ضبط فترة تبريد قدرة هيئة أنثى أسد الجبال. تأثير نشط: تتحوّل نيدالي بين هيئة أنثى أسد الجبال والهيئة البشرية، وتكسب قدرات جديدة مع كل هيئة.",
        "descEn": "Passive: While in Human Form, marking enemies as hunted will reset Aspect of the Cougar’s cooldown. Active: Nidalee transforms between cougar and human, gaining new abilities.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c77c11417c28ac0b9216aca20ca454da69bfe6bb-128x128.png?accountingTag=WR"
      }
    ]
  },
  "Nilah": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "JOY UNENDING",
        "nameAr": "بهجة بلا نهاية",
        "descAr": "تكتسب نيلا خبرة متزايدة من تحقيق آخر إصابة بالأتباع بالترافق مع قدرتها على زيادة ومشاركة العلاج والتدريع من حلفائها في الجوار.",
        "descEn": "Nilah gains increased experience from last-hitting minions along with the ability to enhance and share nearby healing and shielding from her allies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/a072bb11e54c27122c3211fbca19b89d6936c38d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "FORMLESS BLADE",
        "nameAr": "السيف عديم الشكل",
        "descAr": "بضربةٍ من سيف السوط لديها، تلحق نيلا ضررًا بأي عدوٍ تصيبه من الموجودين على طول الخط المستقيم في الاتجاه الذي تختاره. يقوم ذلك بتمديد نطاق هجومها لفترةٍ قصيرة.",
        "descEn": "With a snap of her whip-blade, Nilah damages any enemies she hits in a straight line in her chosen direction. This action extends her attack range for a short duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/87ff34c92bdc6387cb5aab1839e7b55cead6d9f9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "JUBILANT VEIL",
        "nameAr": "ستار البهجة",
        "descAr": "تحيط نيلا نفسها بالضباب، وتزيد سرعة حركتها مما يسمح لها بتجنب جميع الهجمات القادمة بأناقة. يكسب أي حليف تلمسه أثناء مدة انتشار الضباب ذلك التأثير أيضًا.",
        "descEn": "Nilah envelops herself in mist, increasing her movement speed and allowing her to gracefully dodge all incoming attacks. Any allies she touches during the mist's duration will also gain this effect.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/a16ab3389e90d3896fcc43fd99f37cdae9aa30e2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SLIPSTREAM",
        "nameAr": "المجرى المائي",
        "descAr": "تندفع نيلا بحماسة نحو هدفها، فتلحق ضررًا بأي عدو تعبره في طريقها.",
        "descEn": "Nilah enthusiastically dashes toward her target, dealing damage to any enemies she passes through on the way.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/ff1ed1d0c945a46be95b052b5fc16b5901b6a28d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "APOTHEOSIS",
        "nameAr": "التمجيد",
        "descAr": "تطيح نيلا بسيف السوط حولها بحماسة بهيجة، وتلحق ضررًا بالأعداء حولها قبل جذبهم أقرب إليها بسلاحها.",
        "descEn": "Twirling her whip-blade in joyful exuberance, Nilah deals damage to enemies around her before pulling them closer with her weapon.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/d4f0ed389a873b942617758fefe2ac4574dd103f-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Nocturne": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "UMBRA BLADES",
        "nameAr": "نصال الظل",
        "descAr": "كل بضعة ثوان، يضرب هجوم نوكتورن التالي الأعداء المحيطين لتحقيق ضرر مادي إضافي، كما يعالج نفسه. تقلص هجمات نوكتورن الأساسية فترة التبريد هذه.",
        "descEn": "Every few seconds, Nocturne's next attack strikes surrounding enemies for bonus physical damage and heals himself. Nocturne's basic attacks reduce this cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/c1a4425d2f2149c5b96e1417b64360a62c9b4fd2-256x256.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "DUSKBRINGER",
        "nameAr": "حامل الغسق",
        "descAr": "يرمي نوكتورن نصل ظل يلحق الضرر ويترك أثر غسق ويجعل الأبطال يتركون أثر غسق أيضًا. أثناء وجوده فوق الأثر، يستطيع نوكتورن التحرك عبر الوحدات ويمتلك زيادة في سرعة الحركة وضرر الهجوم.",
        "descEn": "Nocturne throws a shadow blade that deals damage, leaves a Dusk Trail, and causes champions to leave a Dusk Trail. While on the trail, Nocturne can move through units and has increased Move Speed and Attack Damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b74f5ca63bd27b4e53d5a7fcb66e158a522608b3-256x256.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SHROUD OF DARKNESS",
        "nameAr": "ستار الظلام",
        "descAr": "يعزز نوكتورن نصاله ويكتسب سرعة هجوم بشكل كامن. ويسمح تفعيل ستار الظلام للبطل نوكتورن بالاختفاء في الظلام، مما يخلق حاجزًا سحريًا يصد قدرة عدو واحد ويضاعف سرعة هجوم تأثيره الكامن في حال النجاح.",
        "descEn": "Nocturne empowers his blades, passively gaining Attack Speed. Activating Shroud of Darkness allows Nocturne to fade into the shadows, creating a magical barrier which blocks a single enemy ability and doubles his passive Attack Speed if successful.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/8bc13c5453326b5bf1a589c61f626cefb706d17a-256x256.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "UNSPEAKABLE HORROR",
        "nameAr": "رعب لا يوصف",
        "descAr": "يغرس نوكتورن كابوسًا في عقل هدفه، فيلحق ضررًا كل ثانية ويطبق تأثير الخوف على الهدف إن لم يخرج من مداه بنهاية المدة.",
        "descEn": "Nocturne plants a nightmare into his target's mind, dealing damage each second and applying fear to the target if they do not get out of range by the end of the duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/aa575f463cba60382e395a1af55fbc1c30916e09-256x256.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "PARANOIA",
        "nameAr": "بارانويا",
        "descAr": "يقلص نوكتورن نطاق الرؤية لدى كل أبطال العدو ويزيل إمكانية رؤيتهم للحلفاء كذلك. يمكنه عندها إطلاق نفسه على بطل معادٍ قريب.",
        "descEn": "Nocturne reduces the sight radius of all enemy champions and removes their ally vision in the process. He can then launch himself at a nearby enemy champion.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/16b159ca0e703ce615826b2805999712abfb4f72-256x256.png?accountingTag=WR"
      }
    ]
  },
  "Norra": {
    "wrDiffAr": "متوسطة",
    "wrDiffEn": "Medium",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "BELOVED TRINKETS",
        "nameAr": "الحلي المحبوبة",
        "descAr": "تترك قدرة نورا التالية حليًا في ساحة المعركة. عند لمس عدو لإحدى الحلي، يتم تفعيلها وتطلق مقذوفًا باتجاه العدو الذي فعّلها. عند إصابة قدرات نورا لأبطال العدو، يتم تقليص فترة تبريد القدرة.",
        "descEn": "Norra’s next ability leaves Trinkets on the battlefield. When an enemy touches a Trinket, it activates and fires a projectile at the triggering enemy. When Norra’s abilities hit enemy champions, the ability’s cooldown is reduced.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/0401ca45fd76ab4f86346e040562ec04b0881f5c-512x512.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "MEMORY SURGE",
        "nameAr": "تدفق الذكريات",
        "descAr": "تشحن نورا وتطلق صاعقة من الطاقة السحرية في الاتجاه المستهدف. تتعرض نورا للإبطاء أثناء الشحن. تتوقف صاعقة الطاقة عند إصابة أول بطل معادٍ، فتلحق ضرر السحر بالهدف والأعداء في الجوار. يتلقى الأعداء الموسومون بأختام الخيط ضرر سحر إضافيًا. عند الشحن الكامل، يتم تفعيل جميع الحلي ضمن المنطقة، ويُعتبر الهدف المصاب كأن حليةً تم تفعيلها عليه.",
        "descEn": "Norra charges and fires a bolt of magical energy in target direction. She’s slowed while charging. The energy bolt stops upon hitting the first enemy champion, dealing magic damage to the target and nearby enemies. Enemies marked with Thread Sigils take bonus magic damage. At full charge, all Trinkets within the area are activated and the hit target is treated as Trinket-activated.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e158dca2ed7aa12a58a47ab48455fc16f16cf42c-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "JOURNEY TO NOWHERE",
        "nameAr": "رحلةٌ بلا وجهة",
        "descAr": "تكشف نورا بوابة غامضة في منطقة دائرية مستهدفة، فتلحق ضرر السحر بجميع أبطال العدو داخل المنطقة وتنفيهم إلى عالم بديل. يصبح الأعداء المنفيون غير قابلين للاستهداف ويتم إبطاؤهم ولا يستطيعون إلقاء القدرات.",
        "descEn": "Norra reveals a mystical portal in a target circular area, dealing magic damage to all enemy champions within the area and banishing them to an alternate realm. Banished enemies are untargetable, slowed, and can’t cast.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/572ca309e885bdb5503b9310e30f6519e44aa335-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "THREADS OF HOMECOMING",
        "nameAr": "خيوط العودة للديار",
        "descAr": "تأثير كامن: تطبّق الحلي الملحقة للضرر ختم خيط على أهدافها. تستدعي نورا بوابات على جانبي منطقة مستهدفة. تطلق البوابات خيوطًا سحرية فيما بينها، فتلحق ضرر السحر بجميع الأعداء داخل المنطقة وتطبّق ختم الخيط. تتسبب أختام الخيط في إبطاء أهدافها وزيادة حجمهم ليسهل استهدافهم.",
        "descEn": "Passive: Damage dealing Trinkets apply a Thread Sigil to their targets. Norra summons portals on both sides of a target area. The portals fire magical threads between each other, dealing magic damage to all enemies in the area and applying Thread Sigils. Thread Sigils slow their targets and increase their collision size.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/fe338abd6834c71b5b59404f765ae39de22fdb5d-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "PORTALPALOOZA!",
        "nameAr": "البوابة الصاخبة!",
        "descAr": "تستحضر نورا بوابة ضخمة تحيط بكل الوحدات الموجودة داخل المنطقة. تنطلق المقذوفات السحرية أربع مرات، فتلحق ضرر السحر بجميع الأعداء في طريقها. يتم تحديد اتجاه المقذوف عبر التمرير. يلحق المقذوف الأخير ضررًا إضافيًا.",
        "descEn": "Norra conjures a huge portal enveloping all units within the area. Magical projectiles will fire four times, dealing magic damage to all enemies along their path. The projectile direction is determined by swiping. The last projectile deals bonus damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b7cfcb0f9773a775d4830e0f44643bfbc93c3c54-512x512.png?accountingTag=WR"
      }
    ]
  },
  "Nunu": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "CALL OF THE FRELJORD",
        "nameAr": "نداء الفريليورد",
        "descAr": "يزيد نونو من سرعة هجوم وسرعة حركة ويلامب وحليف مجاور، ويجعل هجمات ويلامب الأساسية تلحق الضرر بالأعداء حول الهدف.",
        "descEn": "Nunu increases the attack speed and movement speed of Willump and a nearby ally, and causes Willump's basic attacks to damage enemies around the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e8061f08256ca278b9238504f9dd822f029f2ad5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "CONSUME",
        "nameAr": "استهلاك",
        "descAr": "يأخذ ويلامب قضمة من أحد الأتباع أو الوحوش أو أبطال العدو، فيلحق به الضرر ويعالج نفسه.",
        "descEn": "Willump takes a bite out of a minion, monster, or enemy champion, dealing damage and healing himself.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/150d836deaba6ad81b31700d5d2becba3a8850f8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BIGGEST SNOWBALL EVER!",
        "nameAr": "أكبر كرة ثلج على الإطلاق!",
        "descAr": "يشكّل ويلامب كرة ثلج يزداد حجمها وسرعتها مع دحرجته لها. وتلحق كرة الثلج الضرر بالأعداء وتطيح بهم في الهواء.",
        "descEn": "Willump creates a snowball that grows in size and speed as he rolls it. The snowball damages and knocks up enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/34fe6fa918a83a2702927a358cb96a26b488652d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SNOWBALL BARRAGE",
        "nameAr": "وابل كرات الثلج",
        "descAr": "يرمي نونو عدة كرات ثلج تلحق الضرر بالأعداء. وعند انتهائه، يثبت ويلامب أي بطل أو وحش كبير أصيب بإحدى كرات الثلج.",
        "descEn": "Nunu throws multiple snowballs that damage enemies. When he's finished, Willump roots any champions or large monsters that were hit by a snowball.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1374b337f9c57b5408252ff2585810d657420dc0-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "ABSOLUTE ZERO",
        "nameAr": "الصفر المطلق",
        "descAr": "يشكّل نونو وويلامب عاصفة ثلجية قوية في منطقة معينة تؤدي إلى إبطاء الأعداء وإلحاق ضرر هائل بهم عند انتهائها.",
        "descEn": "Nunu & Willump create a powerful blizzard in an area that slows enemies and deals massive damage at the end.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e053ad79b9b5c2add0b525591e0e578d4527fd2e-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Olaf": {
    "wrDiffAr": "في Wild Rift المهارة 3 داش لعدو، والمهارة 2 سرعة هجومها 4 ثواني، وتبطيء المهارة 1 ثابت ثانيتين والتقاط الفأس بينقص انتظارها 4.5 ثانية، والـUlt بيبدأ 4 ثواني من مستوى 5.",
    "wrDiffEn": "In Wild Rift, Skill 3 dashes to an enemy, Skill 2 attack speed lasts 4 seconds, Skill 1 slow is a fixed 2 seconds with pickup cutting 4.5 seconds, and Ult starts at 4 seconds from level 5.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Berserker Rage",
        "nameAr": "غضب الهائج",
        "descAr": "سرعة هجوم ومص دماء مادي يزيدان كلما نقصت صحة أولاف، ويصلان إلى أقصاهما عند 70% صحة ناقصة.",
        "descEn": "Olaf gains attack speed and physical vamp as his health drops, maxing out at 70% missing health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/23e1c590cbbcb6c0fb1be62a7df2d7bdcd7f39a6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Undertow",
        "nameAr": "تيار سفلي",
        "descAr": "يرمي أولاف فأسًا يضر ويبطئ 20–35% لثانيتين ويقلل درع الأبطال المصابين 20% لأربع ثوانٍ؛ والتقاط الفأس يقلل فترة تبريد المهارة بمقدار 4.5 ثانية.",
        "descEn": "Olaf throws an axe that damages and slows by 20–35% for 2 seconds and shreds hit champions' Armor by 20% for 4 seconds; picking it up cuts the cooldown by 4.5 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/a642b89f20a9e61e863269adb55c6e94c25a4d87-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Vicious Strikes",
        "nameAr": "الضربات العنيفة",
        "descAr": "سرعة هجوم 35–80% لأربع ثوانٍ ودرع لثانيتين ونصف يكبر مع صحة أولاف الناقصة ويصل إلى أقصاه عند 70% صحة ناقصة.",
        "descEn": "Olaf gains 35–80% attack speed for 4 seconds and a 2.5-second shield that grows with his missing health, largest at 70% missing.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/8ec5a3d616009a36c374832734175faa20f27108-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Reckless Swing",
        "nameAr": "الضربة المتهورة",
        "descAr": "يندفع أولاف باتجاه عدو ويهاجم بقوة كبيرة تلحق الضرر الحقيقي بعدوه. إذا لم يمت العدو، يتلقى أولاف ضرر حقيقي.",
        "descEn": "Olaf dashes to an enemy and attacks with such force that it deals true damage to his target. If the target does not die, Olaf takes true damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/5db6db12705a809d4d1c0b64ab101adf48636763-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Ragnarok",
        "nameAr": "راغناروك",
        "descAr": "درع ومقاومة سحر إضافيان دائمًا؛ والتفعيل يتلعب أثناء التعطيل ويمنح حصانة من التعطيل 4 ثوانٍ وضرر هجوم وسرعة حركة ناحية الأعداء، وضرب الأبطال يطيل مدته.",
        "descEn": "Passively grants Armor and magic resist; the active can be cast while disabled, grants 4 seconds of crowd-control immunity plus bonus AD and move speed toward enemies, and hitting champions extends it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e2a848d5535d17d34e3cd6bb894f613fcbf2eb3d-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Orianna": {
    "wrDiffAr": "في Wild Rift الـUlt بيتفتح من مستوى 5 وانتظاره 75/65/55 ثانية، ودرع المهارة 3 بيقعد 4 ثواني، والمهارات الأساسية 4 مستويات بس.",
    "wrDiffEn": "In Wild Rift her Ult unlocks at level 5 on a 75/65/55 second cooldown, Skill 3 shield lasts 4 seconds, and basic skills have 4 ranks.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Clockwork Windup",
        "nameAr": "انتهاء التناغم",
        "descAr": "ضربات أوريانا عليها ضرر سحري إضافي بيزيد مع كل ضربة متتالية على نفس الهدف لحد ستاكين، وبيتصفر لو حولت لهدف تاني. الكرة بترجع لها لو بعدت عنها زيادة.",
        "descEn": "Orianna's attacks deal bonus magic damage that grows with each consecutive hit on the same target, up to two stacks, resetting when she switches targets. The Ball snaps back if she moves too far from it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d37d104a81847f7bd01de183065cf66683c3adbf-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Command: Attack",
        "nameAr": "أمر: هجوم",
        "descAr": "ضربات أوريانا عليها ضرر سحري إضافي بيزيد مع كل ضربة متتالية على نفس الهدف لحد ستاكين، وبيتصفر لو حولت لهدف تاني. الكرة بترجع لها لو بعدت عنها زيادة.",
        "descEn": "Orianna commands the Ball to fly to a location and remain there, damaging enemies along the way and on arrival, reduced for each extra target. Cooldown 7/6/4/3 seconds, mana 30/35/40/45.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/f0bcd7967ff11ddb8168d150a304f6cf2e9d017e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Command: Dissonance",
        "nameAr": "أمر: التنافر",
        "descAr": "ضربات أوريانا عليها ضرر سحري إضافي بيزيد مع كل ضربة متتالية على نفس الهدف لحد ستاكين، وبيتصفر لو حولت لهدف تاني. الكرة بترجع لها لو بعدت عنها زيادة.",
        "descEn": "The Ball releases a damage pulse and leaves a field that slows enemies and speeds allies by 20/25/30/35%, decaying over time. Cooldown 7 seconds, mana 70/80/90/100.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/54e86149bec0e487f86e7c7964607a9cce245b06-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Command: Protect",
        "nameAr": "أمر: حماية",
        "descAr": "ضربات أوريانا عليها ضرر سحري إضافي بيزيد مع كل ضربة متتالية على نفس الهدف لحد ستاكين، وبيتصفر لو حولت لهدف تاني. الكرة بترجع لها لو بعدت عنها زيادة.",
        "descEn": "Orianna commands the Ball to attach to an ally, damaging enemies it passes through, granting a 4-second shield plus Armor and Magic Resist while attached. Cooldown 9 seconds, mana 60.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/9816b07ca98ec19705049d8f4ae666e206f0dd85-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Command: Shockwave",
        "nameAr": "أمر: موجة ارتجاجية",
        "descAr": "ضربات أوريانا عليها ضرر سحري إضافي بيزيد مع كل ضربة متتالية على نفس الهدف لحد ستاكين، وبيتصفر لو حولت لهدف تاني. الكرة بترجع لها لو بعدت عنها زيادة.",
        "descEn": "After a short delay the Ball damages nearby enemies, pulls them inward and briefly holds them there. Cooldown 75/65/55 seconds, mana 100, unlocked at level 5.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/eb793c70ee0798f06c31f87c7f617ae06889a679-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Ornn": {
    "wrDiffAr": "في Wild Rift مفيش ترقيات Masterwork لستاتس الآيتمات؛ بدلها من مستوى 7 و10 و13 الحليف القريب بياخد ستاكات شراء من أي مكان، والـUlt بيتفتح من مستوى 5 وانتظاره 90/80/70 ثانية، وبطء المهارة 1 ‏55%، والمهارات الأساسية 4 مستويات بس.",
    "wrDiffEn": "In Wild Rift there are no Masterwork stat upgrades for items; instead at levels 7, 10 and 13 a nearby ally gains remote-buy stacks, Ult unlocks at level 5 on a 90/80/70 second cooldown, Skill 1 slows by 55%, and basic skills have only 4 ranks.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "LIVING FORGE",
        "nameAr": "المصهر الحي",
        "descAr": "يكسب أورن صحة وArmor ومقاومة سحر إضافية 7/12/17/22% من جميع المصادر الإضافية بتزيد مع المستوى. يستطيع أورن إنفاق الذهب لتصنيع عناصر غير قابلة للاستهلاك في أي مكان بقناة ثانيتين. ومن مستوى 7 و10 و13، لما يصنع آيتم وهو جنب حليف، الحليف بياخد 5 ستاكات شراء من أي مكان لحد 15 ستاك.",
        "descEn": "Ornn gains 7/12/17/22% bonus Health, Armor and Magic Resistance from all bonus sources, rising with level. Ornn can spend gold to forge non-consumable items anywhere with a 2 second channel. At levels 7, 10 and 13, forging an item near an ally grants that ally 5 remote-buy stacks, up to 15.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/732f4bb6fee38e4fc2997555c291b4d48a540dcd-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "VOLCANIC RUPTURE",
        "nameAr": "الصدع البركاني",
        "descAr": "يضرب أورن الأرض، فيُحدث شقًا يمتد ليلحق الضرر بالأعداء المصابين ويبطئ حركتهم 55% ثانيتين. وبعد وقت وجيز، يتشكل عمود من الصهارة 4 ثواني في نهاية الصدع ويتحسب جدار لصدمة المهارة 3. مانا 45.",
        "descEn": "Ornn slams the ground, sending out a fissure dealing damage and slowing enemies hit by 55% for 2 seconds. After a small delay, a magma pillar forms at the end location for 4 seconds and counts as terrain for Skill 3. Costs 45 mana.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/f04d0dd7cd2a3c3e0891dcfda3e69025719e6947-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BELLOWS BREATH",
        "nameAr": "النفس الناري",
        "descAr": "يتقدم أورن وهو ينفث النار بضرر 10–13% من صحة الهدف القصوى، وهو Unstoppable ضد الإزاحة أثناء النفث. الأعداء الذين تطالهم آخر لفحة من اللهب بيصابوا بـBrittle لمدة 3 ثواني: ضربته أو تثبيت عليه بيفجرها بضرر 7–22% من الصحة القصوى حسب مستواه والتثبيت بيطول 30%. مانا 45–60.",
        "descEn": "Ornn advances breathing fire for 10–13% of the target maximum health, Unstoppable against displacement while breathing. Enemies hit by the final gout become Brittle for 3 seconds: his attack or an immobilize pops it for 7–22% of maximum health based on his level and the immobilize lasts 30% longer. Costs 45–60 mana.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b30d82913017fa89e1981a4e636952eedc09ba3e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SEARING CHARGE",
        "nameAr": "الاندفاع الحارق",
        "descAr": "يندفع أورن ملحقًا الضرر بالأعداء الذين يمر عبرهم. إن اصطدم أورن بتضاريس أو عمود المهارة 1 أثناء الاندفاع، تخلق الصدمة موجة حوله تلحق الضرر وترفع الأعداء وتثبتهم 1.25 ثانية وبتكسر العمود. مانا 35–50 وانتظارها 13–10 ثواني.",
        "descEn": "Ornn charges, dealing damage to enemies he passes through. If Ornn collides with terrain or his Skill 1 pillar while charging, the impact creates a shockwave around him which deals damage, knocks up and stuns enemies for 1.25 seconds, and destroys the pillar. Costs 35–50 mana on a 13–10 second cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b85691454f99e873273a76d9835fc55de13210de-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "CALL OF THE FORGE",
        "nameAr": "نداء سيد المصهر",
        "descAr": "يستدعي أورن عنصرًا ضخمًا يندفع نحوه بسرعة متزايدة، ملحقًا الضرر بالأعداء الذين يدهسهم مع بطء وBrittle لمدة 3 ثواني. يستطيع أورن إعادة التفعيل للاندفاع في العنصر وإعادة توجيهه بالاتجاه الذي يصيبه منه، فاللي يدهسهم في الرجعة بيترفعوا وبياخدوا Brittle من جديد. مانا 100 وانتظاره 90/80/70 ثانية وبيتفتح مستوى 5.",
        "descEn": "Ornn summons a massive elemental which travels toward him with increasing speed. Enemies run over by the elemental take damage, are slowed and are made Brittle for 3 seconds. Ornn can recast to charge into the elemental, redirecting it in the direction he hits it, so enemies it runs over on the way back are knocked up and made Brittle again. Costs 100 mana on a 90/80/70 second cooldown and unlocks at level 5.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/be54ec007415ee6a2524d75f8e587eb9606b1df5-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Pantheon": {
    "wrDiffAr": "في Wild Rift المهارة 1 بتضرب نقديًا تحت 25% صحة وماناها 40 وانتظارها 8.5–7 ثواني وضررها على الوحوش أعلى 10%، والمهارة 3 انتظارها 15–12 ثانية والمعززة سرعة 60% لمدة 2.5 ثانية من غير دفاعات إضافية، والـUlt بتتفتح مستوى 5 وانتظارها 90/80/70 ثانية، والمهارات الأساسية 4 مستويات بس.",
    "wrDiffEn": "In Wild Rift Skill 1 critically strikes below 25% health, costs 40 mana on an 8.5–7 second cooldown and deals 10% more to monsters, Skill 3 cools down in 15–12 seconds and empowered grants 60% speed for 2.5 seconds with no bonus resistances, Ult unlocks at level 5 on a 90/80/70 second cooldown, and basic skills have only 4 ranks.",
    "skills": [
      {
              "slot": "Passive",
              "nameEn": "MORTAL WILL",
              "nameAr": "إرادة فانية",
              "descAr": "بعد خمس ضربات أو مهارات مهارتك الأساسية الجاية بتبقى معززة. جهّز التعزيز قبل الجانك واختار المهارة حسب اللحظة، والـUlt بتجهزه فورًا أول ما تنزل.",
              "descEn": "After five attacks or abilities your next basic skill is empowered. Prepare it before a gank and pick the skill for the moment; Ult readies it instantly on landing.",
              "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/d8edeb2027d59bf58c22269eb9f824751a88762a-96x96.jpg?accountingTag=WR"
      },
      {
              "slot": "1",
              "nameEn": "COMET SPEAR",
              "nameAr": "رمح المذنّب",
              "descAr": "ضغطة سريعة طعنة بترجع 60% من انتظارها، وشحنها رمية ضررها بيقل للنص بعد أول هدف. الصحة تحت 25% بتتضرب نقديًا، والمعززة بضرر إضافي، وضررها على الوحوش أعلى 10%. مانا 40 وانتظارها 8.5–7 ثواني.",
              "descEn": "Tap for a thrust refunding 60% of its cooldown, or charge a throw dealing half damage past the first target. Enemies below 25% health are critically struck, empowered adds bonus damage, and it deals 10% more to monsters. Costs 40 mana on an 8.5–7 second cooldown.",
              "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1aa0152655dbb4def4028e29012e46b311a090d9-96x96.jpg?accountingTag=WR"
      },
      {
              "slot": "2",
              "nameEn": "SHIELD VAULT",
              "nameAr": "قفزة الدرع",
              "descAr": "اندفاع موجه لهدف بيضرر جسديًا ويصعقه ثانية واحدة. المعززة بتخلي ضربتك الجاية ثلاث ضربات سريعة بترجعلك شحنات. مانا 55 وانتظارها 12–9 ثواني.",
              "descEn": "A targeted dash dealing physical damage and stunning for 1 second. Empowered makes your next attack strike three times, rebuilding your stacks. Costs 55 mana on a 12–9 second cooldown.",
              "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/5e80c2c36a2e0cc0992f920e02883aee50a26bc4-96x96.jpg?accountingTag=WR"
      },
      {
              "slot": "3",
              "nameEn": "AEGIS ASSAULT",
              "nameAr": "هجوم إيجيس",
              "descAr": "درع ثانية ونص بيمنع ضرر الأعداء من الأمام فقط، مش البرج، مع طعنات مخروطية وضربة أخيرة، وانت بتتباطأ لو اتحركت عكس اتجاهه. المعززة سرعة حركة 60% لمدة 2.5 ثانية بعد الضربة الأخيرة. مانا 80 وانتظارها 15–12 ثانية.",
              "descEn": "A 1.5 second shield blocking enemy damage from the front only, not turrets, with cone thrusts and a final slam, and you are slowed moving away from its direction. Empowered grants 60% move speed for 2.5 seconds after the slam. Costs 80 mana on a 15–12 second cooldown.",
              "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f60778df68cafcc4dbe5ac897bb8d9891c5883aa-96x96.jpg?accountingTag=WR"
      },
      {
              "slot": "4",
              "nameEn": "GRAND STARFALL",
              "nameAr": "سقوط النجوم العظيم",
              "descAr": "اختراق دروع سلبي 10/20/30%، وقفزة لمكان مختار: رمح بيبطئ 50% ثانيتين ثم نزول بضرر سحري في خط وبتجهز تعزيز Passive فورًا. بتتفتح مستوى 5 وانتظارها 90/80/70 ثانية ومانا 100.",
              "descEn": "Passive 10/20/30% armor penetration, and a leap to a chosen area: a spear slows by 50% for 2 seconds, then you crash down for magic damage in a line and your Passive empowerment is instantly ready. Unlocks at level 5 on a 90/80/70 second cooldown for 100 mana.",
              "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8af60988ad4fef1a9c403c103acbb213d003ce80-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Poppy": {
    "wrDiffAr": "في Wild Rift الترس كل 12 ثانية والعدو ما يقدرش يكسره، والمهارة 2 دفاعاتها بتتضاعف تحت 40% صحة، والـUlt من مستوى 5 وبتتشحن لحد 4 ثواني؛ ترتيب المهارات 1 ثم 3 ثم 2.",
    "wrDiffEn": "In Wild Rift the buckler returns every 12 seconds and enemies cannot destroy it, Skill 2 defenses double below 40% health, and Ult unlocks at level 5 and charges up to 4 seconds; skill order is 1, then 3, then 2.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "IRON AMBASSADOR",
        "nameAr": "سفيرة الحديد",
        "descAr": "ترمي بوبي ترسها ليرتد من على الهدف. وتستطيع بوبي التقاطه لكسب درع مؤقت.",
        "descEn": "Poppy throws her buckler that bounces off the target. Poppy can pick it up to gain a temporary shield.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c281b1897574bb81fdc0ad763140c81d0699db75-128x128.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "HAMMER SHOCK",
        "nameAr": "صدمة المطرقة",
        "descAr": "تضرب بوبي بمطرقتها، فتلحق الضرر وتكوّن منطقة تبطئ الأعداء ثم تنفجر بعد فترة وجيزة.",
        "descEn": "Poppy swings her hammer, dealing damage and creating a zone that will slow enemies and explode after a delay.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d424d808d8f0bca2795d9ac312f8db8221153c1b-128x128.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "STEADFAST PRESENCE",
        "nameAr": "الحضور الراسخ",
        "descAr": "تكتسب بوبي بشكل كامن الدروع ومقاومة السحر. تزداد هذه المكافأة عندما تكون صحتها منخفضة. تستطيع بوبي تفعيل قدرة الحضور الراسخ لكسب سرعة الحركة وإيقاف اندفاعات العدو حولها. إذا تم إيقاف اندفاع للعدو، يتم إبطاؤه وتثبيته بالأرض.",
        "descEn": "Poppy passively gains Armor and Magic Resist. This bonus increases when she is low on Health. Poppy can activate Steadfast Presence to gain Move Speed and stop enemy dashes around her. If a dash is stopped, the enemy is slowed and grounded.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e8f9cb32a27898071f4523e8a68aab58963d97e2-128x128.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "HEROIC CHARGE",
        "nameAr": "الاندفاع البطولي",
        "descAr": "تندفع بوبي نحو الهدف وتدفعه إلى الخلف. وإن تم دفع الهدف نحو حائط، يتم صعقه.",
        "descEn": "Poppy dashes to the target and pushes it back. If the target is pushed into a wall, it is stunned.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/7f4baf69cf41e550f0e04b3da83b5e676d0df0d8-128x128.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "KEEPER'S VERDICT",
        "nameAr": "حكم الحارسة",
        "descAr": "تحضّر بوبي ضربة مطرقة تطيح بالأعداء بعيدًا جدًا.",
        "descEn": "Poppy channels a hammer strike that knocks enemies very far away.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c0914102996462a76c3032c9eddcdf03e6650a30-128x128.png?accountingTag=WR"
      }
    ]
  },
  "Pyke": {
    "wrDiffAr": "في Wild Rift الصحة الرمادية 10% و50% مع عدوين قريبين، والمهارة 1 ضررها على المينيونز والوحوش النص وإلغاء شحنها بيرجع نص الانتظار والمانا، والمهارة 3 بتصعق 1.5 ثانية، والـUlt من مستوى 5 وإعادتها 15 ثانية؛ ترتيب المهارات 1 ثم 3 ثم 2.",
    "wrDiffEn": "In Wild Rift grey health stores 10%, or 50% with two enemies nearby, Skill 1 deals half damage to minions and monsters and cancelling its charge refunds half the cooldown and mana, Skill 3 stuns for 1.5 seconds, and Ult unlocks at level 5 with a 15 second recast; skill order is 1, then 3, then 2.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "GIFT OF THE DROWNED ONES",
        "nameAr": "هدية الغارقين",
        "descAr": "عندما يختفي بايك عن الأعداء، فإنه يجدد الضرر الذي تعرّض له مؤخرًا من الأبطال. كما لا يستطيع بايك كسب صحة قصوى إضافية من أي مصدر، لكنه بدلاً من ذلك يكسب ضرر هجوم إضافي.",
        "descEn": "When Pyke is hidden from enemies, he regenerates damage that he has recently taken from champions. Pyke also cannot gain extra Maximum Health from any source, and instead gains Bonus AD.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f4a0827d6e473e5ff752d943b9acfd47f698a1de-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BONE SKEWER",
        "nameAr": "السيخ العظمي",
        "descAr": "إما أن يطعن بايك العدو من أمامه أو أن يسحب العدو باتجاهه.",
        "descEn": "Pyke either stabs an enemy in front of him or pulls an enemy towards him.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/28dbd474e0d32b001664d6f149c802d6db547035-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "GHOSTWATER DIVE",
        "nameAr": "هجمة الشبح المائي",
        "descAr": "يدخل بايك في التمويه ويكسب سرعة حركة كبيرة تتلاشى بمرور الوقت.",
        "descEn": "Pyke enters Camouflage and gains significant movement speed that decays over time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/816987b8ce1986457374275d0d0f1ead75ed73f1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "PHANTOM UNDERTOW",
        "nameAr": "التيار السفلي الشبحي",
        "descAr": "يندفع بايك ويترك وراءه شبحًا سيعود إليه، ويُذهل أبطال العدو طوال طريقه.",
        "descEn": "Pyke dashes and leaves behind a phantom that will return to him, stunning enemy champions along its path.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/a2a0b9985af826baf7051412dd72e46693b59000-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "DEATH FROM BELOW",
        "nameAr": "الموت القادم من الأسفل",
        "descAr": "يومض بايك ويقتل الأعداء ذوي الصحة المنخفضة، مما يسمح له بإلقاء هذه التعويذة مرة أخرى ومنح ذهبًا إضافيًا إلى حليف يساعده.",
        "descEn": "Pyke blinks to and executes low health enemies, allowing him to cast this spell again and granting additional gold to an ally who assists.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/8c44262d9de51b9d14a240333c284cddfbc15a2d-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Rakan": {
    "wrDiffAr": "في وايلد ريفت الألت بتتفتح مستوى 5 وسرعتها 60% وانتظارها 80/70/60، والمهارات الأساسية 4 مستويات بأرقام مختلفة عن PC. المهارة 3 على Xayah درعها أكبر بـ25% وانتظارها أقل، بينما في PC مدى E على Xayah بيزيد من 700 لـ1000 والدرع نفسه مش بيكبر.",
    "wrDiffEn": "In Wild Rift the Ult unlocks at level 5 with 60% move speed on an 80/70/60 cooldown, and basic abilities have 4 ranks with different numbers from PC. Skill 3 on Xayah shields 25% more on a shorter cooldown, while on PC E range to Xayah rises from 700 to 1000 and the shield itself does not grow.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "FEY FEATHERS",
        "nameAr": "ريش الفطنة",
        "descAr": "يكسب راكان درعًا بشكل دوري. وثبة العاشقين: يستطيع راكان الانضمام إلى استدعاء زايا.",
        "descEn": "Rakan periodically gains a shield. Lover's Leap: Rakan can join Xayah's recall.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/953fed441cc67ba0bdc1f6dbb2ace3b6907ea715-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "GLEAMING QUILL",
        "nameAr": "الريشة اللامعة",
        "descAr": "يقذف بريشة سحرية تلحق ضرر السحر. ويؤدي ضرب بطل أو وحش خارق إلى جعل راكان قادرًا على علاج حلفائه.",
        "descEn": "Flings a magical feather that deals magic damage. Striking a champion or epic monster enables Rakan to heal his allies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/3b61a7b2c87985b49c2bda3a8653d4c9d4c8b1b4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "GRAND ENTRANCE",
        "nameAr": "الدخول المهيب",
        "descAr": "يندفع إلى موقع معين، فيطيح بالأعداء المجاورين في الهواء لدى وصوله إليه.",
        "descEn": "Dashes to a location, knocking up nearby enemies on arrival.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9b7824514914097282dd2423e16ac61f65c346b3-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "BATTLE DANCE",
        "nameAr": "رقصة القتال",
        "descAr": "يطير نحو بطل حليف ليمنحه درعًا. يمكن إعادة إلقاء القدرة مجانًا لمدة قصيرة. لدى إلقاء القدرة على زايا، يزيد الدرع بنسبة 25% وتتقلص فترة التبريد.",
        "descEn": "Flies to an allied champion granting them a shield. Can be re-cast for free for a short duration. When cast on Xayah, the shield amount is increased by 25% and the cooldown is reduced.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/927167ecd7b9d5512852779ac45b249828acb13e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "THE QUICKNESS",
        "nameAr": "السرعة",
        "descAr": "يكسب سرعة حركة، ويسحر من يلمسهم من الأعداء ويلحق ضرر السحر بهم.",
        "descEn": "Gains movement speed, charming and dealing magic damage to enemies touched.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/0227cd44f70802f5c0143eaf30a755a49ffcb4b0-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Rammus": {
    "wrDiffAr": "في وايلد ريفت الباسيف سرعة بره القتال 32–60 وبتزيد أثناء المهارة 1، والمهارة 2 شوكاتها ضرر سحري على الضربات و175% منه على الوحوش، والمهارة 3 فيها سرعة هجوم إضافية، والألت بتتفتح مستوى 5 وهزاتها بتضر وتبطئ بالتراكم؛ بينما في PC الباسيف AD من الدفاعات وE من غير سرعة هجوم وR من مستوى 6 وهزاتها بتجدد البطء بس.",
    "wrDiffEn": "In Wild Rift the passive is out-of-combat speed 32–60 rising during Skill 1, Skill 2 spikes add magic damage on attacks at 175% against monsters, Skill 3 grants bonus attack speed, and Ult unlocks at level 5 with damaging stacking aftershocks; on PC the passive is AD from resistances, E grants no attack speed, R unlocks at level 6 and its aftershocks only refresh the slow.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ROLLING ARMORDILLO",
        "nameAr": "دحرجة المدرع",
        "descAr": "يبدأ راموس بالدحرجة في طور خارج القتال، فيكسب سرعة الحركة. ويؤدي الدخول في قتال إلى تعطيل هذا التأثير مؤقتًا.",
        "descEn": "Rammus starts rolling while out of combat, gaining movement speed. Entering battle will temporarily disable this effect.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/91179f301d3d2a83fbd4af5282333ad26d80efb5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "POWERBALL",
        "nameAr": "كرة القوة",
        "descAr": "يتسارع راموس في هيئة كرة باتجاه أعدائه فيلحق الضرر ويبطئ الأهداف المتأثرين بالارتطام.",
        "descEn": "Rammus accelerates in a ball towards his enemies, dealing damage and slowing targets affected by the impact.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/aed09390efd288db10df1f3bdcb3387cf576187f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "DEFENSIVE BALL CURL",
        "nameAr": "دحرجة الكرة الدفاعية",
        "descAr": "يدخل راموس في تشكيل دفاعي، مما يزيد من قوة درعه ومقاومته للسحر بشكل كبير، ويضخم ضرر الشوكات، ويرد الضرر للأعداء ممن يشنون عليه هجمات أساسية.",
        "descEn": "Rammus goes into a defensive formation, vastly increasing his Armor and Magic Resistance, amplifying Spiked Shell damage, and returning damage to enemies that basic attack him.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/083cf8d1bb9e619da9be78399b3dee81df51620c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "FRENZYING TAUNT",
        "nameAr": "الاستهزاء المثير للجنون",
        "descAr": "يستهزئ راموس ببطل معادٍ أو وحش كي يجره إلى هجوم متهور عليه. كذلك يكسب سرعة هجوم أكبر لفترة قصيرة.",
        "descEn": "Rammus taunts an enemy champion or monster into a reckless assault against him. Additionally, he gains increased Attack Speed for a short time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/7e0d8339c0baef55cc295431bd4d76650c474b8f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "SOARING SLAM",
        "nameAr": "الضربة المحلقة",
        "descAr": "يقفز راموس في الهواء ثم يهبط بقوة، فيلحق الضرر ويكوّن صدمات ارتدادية. وتبطئ الصدمات الارتدادية الأعداء. وتزداد مسافة القفزة حسب سرعة كرة القوة الحالية.",
        "descEn": "Rammus hops into the air and slams down, dealing damage and creating aftershocks. Aftershocks slow enemies. The hopping distance increases based upon Powerball's current speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/67db2a2460a34e5c5f0c0e411da0e40ab9bd1cf0-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "RekSai": {
    "wrDiffAr": "في وايلد ريفت العلاج من الـFury لحد 10–21% وبيفضل 10 ثواني بره القتال، والمهارة 1 سرعة هجومها 40% وتبريدها 3.5/3/2.5/2 وPrey Seeker ضررها 55/95/135/175، وسرعة المهارة 2 تحت الأرض 25/30/35/40، وعضة المهارة 3 عند Fury كاملة 150% ضرر حقيقي والنفق بيعيش 5 دقايق، والألت من مستوى 5 وتبريدها 70/60/50 وضررها 175/275/375 زائد 15/20/25% من صحة الهدف القصوى؛ بينما في PC العلاج 9–20% والـFury بتقل بعد 8 ثواني وQ سرعة هجومها 35% وPrey Seeker تبريدها 10 ثواني وعضة E عند الاكتمال 120% والنفق بيعيش 10 دقايق وR من مستوى 6 وتبريدها 120/100/80.",
    "wrDiffEn": "In Wild Rift Fury healing reaches 10-21% and Fury holds 10 seconds out of combat, Skill 1 grants 40% attack speed on a 3.5/3/2.5/2 cooldown with Prey Seeker at 55/95/135/175, Skill 2 burrowed speed is 25/30/35/40, Skill 3 bite at full Fury deals 150% true damage and tunnels last 5 minutes, and Ult unlocks at level 5 on a 70/60/50 cooldown for 175/275/375 plus 15/20/25% of target maximum health; on PC healing is 9-20%, Fury decays after 8 seconds, Q grants 35% attack speed, Prey Seeker has a 10 second cooldown, E bite at full Fury is 120%, tunnels last 10 minutes and R unlocks at level 6 on a 120/100/80 cooldown.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "FURY OF THE XER’SAI",
        "nameAr": "فورة الزيرساي",
        "descAr": "تولّد هجمات ريكساي الأساسية وإصابات قدراتها الفورة. أثناء وجودها تحت الأرض، تستهلك الفورة على 3 ثوانٍ لتعالج لحد 10–21% من صحتها القصوى حسب المستوى.",
        "descEn": "Rek’Sai’s basic attacks and ability hits generate Fury. When Burrowed, she consumes Fury over 3 seconds to heal up to 10-21% of her maximum health by level.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/3ae6f1965381a10ac662ad8152b39079cef51f7c-256x256.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Queen’s Wrath / Prey Seeker",
        "nameAr": "غضب الملكة / البحث عن الفريسة",
        "descAr": "لمدة 3 ثوانٍ تكسب ريكساي 40% سرعة هجوم وهجماتها الـ3 التالية ضررًا جسديًا إضافيًا، وكل هجوم يجدد المدة. تحت الأرض: تطلق قذيفة تنفجر عند أول عدو، فتلحق ضررًا سحريًا بالأعداء القريبين وتكشفهم 5 ثوانٍ، وإصابة بطل تولّد فورة وتعلّمه للألت.",
        "descEn": "For 3 seconds Rek’Sai gains 40% attack speed and her next 3 attacks deal bonus physical damage, each attack refreshing the duration. While Burrowed: she fires a bolt that detonates on the first enemy, dealing magic damage to nearby enemies and revealing them for 5 seconds; hitting a champion generates Fury and marks them for Ult.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8e6bca38be386e26546935576e7290078210c911-64x64.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BURROW / UNBURROW",
        "nameAr": "الدخول في الجحر / الخروج من الجحر",
        "descAr": "تحفر ريكساي تحت الأرض، فتكسب قدرات جديدة وسرعة حركة إضافية 25/30/35/40. لا يمكنها استخدام الهجمات الأساسية ويتقلص نطاق رؤيتها، لكن حاسة الاهتزاز تُظهر الأعداء المتحركين غير المرئيين مرة كل ثانية. تحت الأرض: تفعيلها مجددًا يخرجها بضرر سحري ويرفع الأعداء القريبين ثانية واحدة.",
        "descEn": "Rek’Sai burrows into the ground, gaining new abilities and 25/30/35/40 bonus move speed. She cannot use basic attacks and her vision range is reduced, but Tremor Sense shows unseen moving enemies once per second. While Burrowed: activating again unburrows her for magic damage and knocks nearby enemies up for 1 second.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/40d8ebcabd9243fb22b1c76020bebe9fd9bf7a5f-256x256.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "FURIOUS BITE / TUNNEL",
        "nameAr": "عضة الغضب / النفق",
        "descAr": "تعض ريكساي هدفًا بضرر جسدي، وعند فورة كاملة الضرر 150% وكله حقيقي. تحت الأرض: تندفع إلى الأمام لإنشاء نفق بمدخلين يدوم 5 دقائق، حتى 8 أنفاق، ويمكنها إعادة استخدامه طالما بقي قائمًا.",
        "descEn": "Rek’Sai bites a target for physical damage; at max Fury it deals 150% damage, all of it true damage. While Burrowed: she surges forward to create a two-entrance tunnel lasting 5 minutes, up to 8 tunnels, reusable while it remains.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d34176bb564b34df91e45cbc3074f8b3e739cc52-256x256.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "VOID RUSH",
        "nameAr": "اندفاع الفويد",
        "descAr": "تعلّم ريكساي أبطال العدو الذين تلحق بهم الضرر لمدة 5 ثوانٍ والألت جاهزة. عند التفعيل تختفي تحت الأرض وتصبح غير قابلة للاستهداف، وبعد 0.9 ثانية تبرز قرب فريستها وتنقض عليها بضرر جسدي زائد 15/20/25% من صحتها القصوى.",
        "descEn": "Rek’Sai marks enemy champions she damages for 5 seconds while Ult is ready. Upon activating Void Rush she vanishes underground and becomes untargetable; after 0.9 seconds she emerges near her prey and lunges through them, dealing physical damage plus 15/20/25% of the target’s maximum health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/9310fb53e548ac80043d388c3ef6d07378f88456-64x64.png?accountingTag=WR"
      }
    ]
  },
  "Rell": {
    "wrDiffAr": "في وايلد ريفت سرقة المقاومة 2.5% للستاك لحد 12.5%، والمهارة 1 انتظارها 11/10/9/8 وضررها 70/130/190/250، والمهارة 2 انتظارها 9 ثواني ودرعها 30/60/90/120، والمهارة 3 سرعتها 10% و25% ناحية الأعداء أو بعضكم، والـ Ult انتظارها 75/70/65 وضررها 120/200/280 وبتتفتح مستوى 5. دي أرقام وايلد ريفت بس ومش أرقام PC.",
    "wrDiffEn": "In Wild Rift the resistance steal is 2.5% per stack up to 12.5%, Skill 1 cools down in 11/10/9/8 seconds for 70/130/190/250 damage, Skill 2 cools down in 9 seconds with a 30/60/90/120 shield, Skill 3 grants 10% Move Speed and 25% toward enemies or each other, and Ult cools down in 75/70/65 seconds for 120/200/280 damage from level 5. These are Wild Rift numbers only, not PC numbers.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "BREAK THE MOLD",
        "nameAr": "سلب المقاومة",
        "descAr": "تلحق هجمات ريل وقدراتها الأساسية ضرر سحر إضافيًا وتسرق الدروع ومقاومة السحر من البطل المعادي عند الإصابة. تتجدد مع الإصابات اللاحقة وتتكدس حتى 5 مرات. تلحق الهجمات الأساسية ضرر سحر إضافيًا.",
        "descEn": "Rell's Basic Attacks and Abilities deal additional Magic Damage and steal Enemy Champion’s Armor and Magic Resist on hit. Refreshes on subsequent hits and stacks up to 5 times. Basic attacks deal Bonus Magic Damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8aaa806a008b0509f0bbe829e0061e06d19decce-512x512.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SHATTERING STRIKE",
        "nameAr": "الضربة المحطِّمة",
        "descAr": "ترمي ريل رمحها، فتلحق ضرر سحرٍ بالأعداء المصابين، وتكسر درع الأعداء وتصعقهم.",
        "descEn": "Rell throws her lance, dealing Magic Damage to enemies hit, breaking Enemy Shields and stunning them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f7e942acf1aa3ce8cb7dd2c2ab5e1d05ef16c073-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "FERROMANCY: CRASHDOWN",
        "nameAr": "السحر المعدني: الهبوط المدمر",
        "descAr": "الركوب تأثير كامن: تكسب ريل سرعة حركة. تأثير نشط: تترجل ريل عن فرسها، وتثب في اتجاه موضع الهدف، فتطيح بالأعداء إلى الأعلى وتكسب درعًا. الترجل تأثير كامن: عند ترجلها، تكسب ريل الدروع ومقاومة السحر وسرعة الهجوم ومدى الهجوم، لكنها تصبح أبطأ. تأثير نشط: تستحضر ريل فرسها، فتكسب دفقةً من السرعة ويطيح هجومها الأساسي التالي بالأعداء المصابين.",
        "descEn": "Mounted Passive: Rell gains Move Speed. Active: Rell dismounts, leaping towards target location, knocking enemies up and gains a Shield. Dismounted Passive: While dismounted, Rell gains Armor, Magic Resist, Attack Speed, and Attack Range, but is slowed. Active: Rell forms her Mount, gaining a burst of speed and her next basic attack knocks up enemies hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/cd057c9c4edd983b563285c60ba5367d5136156d-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "FULL TILT",
        "nameAr": "السرعة القصوى",
        "descAr": "تمنح ريل نفسها وحليفها سرعة حركة، تتضاعف باتجاه الأعداء وباتجاه بعضهما البعض. ينفجر هجوم ريل الأساسي أو قدرة الضربة المحطِّمة التالي، مما يلحق ضرر سحر.",
        "descEn": "Rell grants herself and an ally Move Speed, doubled toward enemies and each other. Her next Basic Attack or Shattering Strike explodes, dealing Magic Damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/cdeab99b74c5bca3cfe61b220fe2228212714cb9-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "MAGNET STORM",
        "nameAr": "العاصفة المغناطيسية",
        "descAr": "تنفجر ريل في فورة مغناطيسية، فتجذب الأعداء القريبين باتجاهها. تواصل ريل جذب الأبطال المعادين القريبين، فتلحق ضرر سحر.",
        "descEn": "Rell explodes in a magnetic fury, pulling nearby enemies toward herself. Rell continues pulling in nearby enemy champions, dealing Magic Damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d4a77ee03a740b6aa4119798714823fdaa9ec9a1-512x512.png?accountingTag=WR"
      }
    ]
  },
  "Renekton": {
    "wrDiffAr": "في وايلد ريفت المهارة 1 انتظارها 7 ثواني وضررها 80/130/180/230 وعلاجها على البطل 16/24/32/40، والمهارة 2 انتظارها 14/12/10/8 وضررها 20/60/100/140 والمعززة 30/90/150/210، والمهارة 3 انتظارها 14.5/13/11.5/10 وخفض Armor بتاعها 25/30/35/40%، والـ Ult انتظارها 75/70/65 ومدتها 12 ثانية وصحتها 300/575/850 وبتتفتح مستوى 5، والـ Fury بتقل بعد 6 ثواني بره القتال. دي أرقام وايلد ريفت بس ومش أرقام PC.",
    "wrDiffEn": "In Wild Rift Skill 1 cools down in 7 seconds for 80/130/180/230 damage and 16/24/32/40 healing per champion, Skill 2 cools down in 14/12/10/8 seconds for 20/60/100/140 damage and 30/90/150/210 empowered, Skill 3 cools down in 14.5/13/11.5/10 seconds with 25/30/35/40% Armor shred, Ult cools down in 75/70/65 seconds for 12 seconds with 300/575/850 bonus Health from level 5, and Fury decays after 6 seconds out of combat. These are Wild Rift numbers only, not PC numbers.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "REIGN OF ANGER",
        "nameAr": "حكم الغضب",
        "descAr": "تولّد هجمات رينيكتون الفورة، وتزداد عندما تكون صحته منخفضة. وتستطيع هذه الفورة تعزيز قدراته بتأثيرات إضافية.",
        "descEn": "Renekton's attacks generate Fury, increased when he is low on life. This Fury can empower his abilities with bonus effects.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/50cde43c4dde7c120dde8114d412ffffcc47eeb2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "CULL THE MEEK",
        "nameAr": "ذبح الوديع",
        "descAr": "يضرب رينيكتون بنصله فيلحق ضررًا ماديًا متوسطًا بكل الأهداف حوله، ويعالج مقابل جزء بسيط من الضرر الملحق. وإن كان يملك أكثر من 50 فورة، يزداد ضرره وعلاجه.",
        "descEn": "Renekton swings his blade, dealing moderate physical damage to all targets around him, and heals for a small portion of the damage dealt. If he has more than 50 Fury, his damage and heal are increased.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/025145e9ab470726f4fb521ca7f1aeb021477dbd-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "RUTHLESS PREDATOR",
        "nameAr": "مفترس بلا هوادة",
        "descAr": "يُحدث رينيكتون جرحين في جسد هدفه، فيلحق ضررًا ماديًا متوسطًا ويصعقه. وإن كان رينيكتون يملك أكثر من 50 فورة، يجرح هدفه ثلاث مرات، مما يلحق ضررًا ماديًا كبيرًا بالهدف ويصعقه لمدة أطول.",
        "descEn": "Renekton slashes his target twice, dealing moderate physical damage and a stun. If Renekton has more than 50 Fury, he slashes his target three times, dealing high physical damage, and stunning for longer.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b36c17227b52720b83667d8f9b43c22e28d1c96d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SLICE AND DICE",
        "nameAr": "تقطيع وتشريح",
        "descAr": "يندفع رينيكتون، فيلحق الضرر بالوحدات في طريقه. ومع تعزيز قوته، يلحق رينيكتون ضررًا إضافيًا ويخفض دروع الوحدات التي يصيبها.",
        "descEn": "Renekton dashes, dealing damage to units along the way. Empowered, Renekton deals bonus damage and reduces the Armor of units hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/864ca9d31eb0c52b173b44d9824bf0ec5ca10d98-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "DOMINUS",
        "nameAr": "السيد",
        "descAr": "يتحول رينيكتون إلى هيئة الطاغية، فيكسب صحة إضافية ويلحق الضرر بالأعداء حوله. وخلال اتخاذه لتلك الهيئة يكتسب رينيكتون الفورة بشكل دوري.",
        "descEn": "Renekton transforms into the Tyrant form, gaining bonus Health and dealing damage to enemies around him. While in this form, Renekton gains Fury periodically.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/a1346ef84d7d13e33b7d48be3b9efeab95aa2c0e-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Rengar": {
    "wrDiffAr": "في وايلد ريفت المهارة 1 انتظارها 5/5/4/4 ثواني وضررها الإضافي 40/80/120/160 وأول ضربة بتضرب حرجة دايمًا، والمهارة 2 انتظارها 16/14/12/10 وضررها 60/100/140/180 وعلاجها 60% من ضرر آخر ثانيتين، والمهارة 3 انتظارها 10 ثواني وإبطاؤها 30% وتثبيت المعززة 1.75 ثانية، والـ Ult انتظارها 85/75/65 ومدتها 12/14/16 ثانية وخفض Armor بتاعها 16/24/32 وبتتفتح مستوى 5، والـ Ferocity بتضيع بعد 8 ثواني بره القتال. دي أرقام وايلد ريفت بس ومش أرقام PC.",
    "wrDiffEn": "In Wild Rift Skill 1 cools down in 5/5/4/4 seconds for 40/80/120/160 bonus damage with a first hit that always crits, Skill 2 cools down in 16/14/12/10 seconds for 60/100/140/180 damage and healing 60% of the last 2 seconds of damage, Skill 3 cools down in 10 seconds with a 30% slow and a 1.75-second empowered root, Ult cools down in 85/75/65 seconds for 12/14/16 seconds with 16/24/32 Armor shred from level 5, and Ferocity is lost after 8 seconds out of combat. These are Wild Rift numbers only, not PC numbers.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "UNSEEN PREDATOR",
        "nameAr": "مفترس غير مرئي",
        "descAr": "يقفز رينغار نحو هدفه عند الهجوم إذا كان بين الأعشاب. تمنحه الإطاحات الفريدة بأبطال العدو ضرر هجوم إضافيًا. يمنح إلقاء القدرات الأساسية رينغار الضراوة، مما يعزز قدراته الأساسية. يمنحه إلقاء القدرات المعززة سرعة حركة إضافية لفترة قصيرة.",
        "descEn": "Rengar leaps to his target when attacking if he is in the brush. Unique enemy champion takedowns grant him bonus Attack Damage. Casting basic abilities grants Rengar Ferocity which empowers his basic abilities. Casting empowered abilities briefly grants him bonus Movement Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/fe3944441fc21ae6cd5e5cee2ee0ac0b7e5e87fe-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SAVAGERY",
        "nameAr": "الوحشية",
        "descAr": "يكسب هجوما رينغار التاليان سرعة هجوم. يلحق الهجوم الأول ضررًا ماديًا إضافيًا وضربات حرجة، وتزيد فرصة الضربة الحرجة الضرر أكثر. الضراوة: يكسب رينغار مزيدًا من سرعة الهجوم، ويلحق الهجوم الأول مزيدًا من الضرر المادي حتى.",
        "descEn": "Rengar's next couple of attacks gain Attack Speed. The first attack deals additional physical damage and Critically Strikes, with Critical Strike Chance further increasing the damage. Ferocity: Rengar gains even more Attack Speed and the first attack deals even more physical damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8db8a6480c1c580365fed1ddfdae4e1296c5f475-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BATTLE ROAR",
        "nameAr": "صيحة المعركة",
        "descAr": "يلحق رينغار الضرر بالأعداء القريبين ويعالج نفسه من بعض الضرر الذي تلقاه مؤخرًا. الضراوة: يلحق رينغار مزيدًا من الضرر ويزيل كل تأثيرات إعاقة التحكم عنه.",
        "descEn": "Rengar damages nearby enemies and heals himself for some of the recent damage he has taken. Ferocity: Rengar deals more damage and removes all crowd control effects from himself.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/58153a183007c4b43c36bedc6386cb2e706814ef-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "BOLA STRIKE",
        "nameAr": "ضربة كرة الحبل",
        "descAr": "يرمي رينغار كرة حبل تُلحق ضررًا ماديًا وتبطئ الهدف المُصاب. تكشف كرة الحبل أيضًا عن الهدف وتمنح قابلية رؤية للمنطقة المحيطة. الضراوة: يلحق رينغار مزيدًا من الضرر ويثبت الهدف في مكانه.",
        "descEn": "Rengar throws a bola, dealing physical damage and slowing the target struck. The bola also reveals the target and grants vision of the surrounding area. Ferocity: Rengar deals more damage and roots the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/ce817364650f8ca92bebe472c391511e667ff75d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "THRILL OF THE HUNT",
        "nameAr": "إثارة الصيد",
        "descAr": "يكسب رينغار سرعة الحركة ويكشف بطل العدو الأقرب له لفترة من الوقت. وبعد مدة قصيرة من إلقاء القدرة، يدخل رينغار في طور التمويه، ويكون هجومه التالي قادرًا على تفتيت دروع الهدف لفترة من الوقت.",
        "descEn": "Rengar gains movement speed and reveals the nearest enemy champion for a period of time. Shortly after casting Rengar becomes camoflauged with his next attack shredding the target's armor for a period of time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/3ef9f1ce11529afaae63a542796f2f2ea546cdb5-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Riven": {
    "wrDiffAr": "في وايلد ريفت المهارة 1 انتظارها 12 ثانية وضررها 30/55/80/105، والمهارة 2 انتظارها 8.5/8/7.5/7 وضررها 55/95/135/175، والمهارة 3 انتظارها 9/8/7/6 ودرعها 85/120/155/190 لمدة ثانيتين، والـ Ult انتظارها 75/60/45 ومدتها 12 ثانية وبتدي 25% AD وبتتفتح مستوى 5، وأي إطاحة بتجدد تمزيق الرياح وبتمدد المدة 3 ثواني. دي أرقام وايلد ريفت بس ومش أرقام PC.",
    "wrDiffEn": "In Wild Rift Skill 1 cools down in 12 seconds for 30/55/80/105 damage, Skill 2 cools down in 8.5/8/7.5/7 seconds for 55/95/135/175 damage, Skill 3 cools down in 9/8/7/6 seconds with an 85/120/155/190 shield for 2 seconds, and Ult cools down in 75/60/45 seconds for 12 seconds with 25% bonus AD from level 5, with takedowns resetting Wind Slash and extending it by 3 seconds. These are Wild Rift numbers only, not PC numbers.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "RUNIC BLADE",
        "nameAr": "نصل الرون",
        "descAr": "تشحن قدرات ريفين نصلها، وتنفق هجماتها الأساسية الشحنات لإلحاق ضرر إضافي.",
        "descEn": "Riven's abilities charge her blade, and her basic attacks expend charges to deal an additional damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/620a140684393e24fd478c4cbca55a925f92553c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BROKEN WINGS",
        "nameAr": "الأجنحة المكسورة",
        "descAr": "تندفع ريفين لشن سلسلة من الضربات. ويمكن إعادة تفعيل هذه القدرة ثلاث مرات خلال فترة قصيرة، مع قدرة الإصابة الثالثة على الإطاحة بالأعداء في الجوار إلى الخلف.",
        "descEn": "Riven lashes out in a series of strikes. This ability can be reactivated three times in a short time frame with the third hit knocking back nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/f2e1256017f16597ca524ff1bc13df9ebfca57e7-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "KI BURST",
        "nameAr": "دفقة كي",
        "descAr": "تطلق ريفين دفقة كي فتلحق الضرر وتصعق الأعداء القريبين.",
        "descEn": "Riven emits a Ki Burst, damaging and stunning nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1ed015b028fcc96353f3e1200918321af6d2e7c2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "VALOR",
        "nameAr": "البسالة",
        "descAr": "تتقدم ريفين إلى الأمام لمسافة قصيرة وتصد الضرر القادم.",
        "descEn": "Riven steps forward a short distance and blocks incoming damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/40f8b5777edf79a07574485b517bf4aee232c836-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "BLADE OF THE EXILE",
        "nameAr": "نصل المنفى",
        "descAr": "تعزز ريفين سلاحها التذكاري بالطاقة، وتكسب ضرر ومدى هجوم. خلال هذا الوقت، تكسب أيضًا القدرة على استخدام قدرة تمزيق الرياح لمرة واحدة، وهي هجوم قوي بعيد المدى. وتؤدي الإطاحة بهدف على يدها إلى تمديد زمن القدرة ومنحها إمكانية إعادة إلقاء قدرة تمزيق الرياح.",
        "descEn": "Riven empowers her keepsake weapon with energy, and gains Attack Damage and Range. During this time, she also gains the ability to use Wind Slash, a powerful ranged attack, once. Taking down a target with her will extend the ability time and grant a re-cast of Wind Slash.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/02acead0cb59ca94a343b6c80e3ec674e62bb9ca-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Rumble": {
    "wrDiffAr": "في Wild Rift مهاراته 1 و2 و3 والـ Ult بيفتح في 5 و9 و13، والمهارة 1 انتظارها 8/7/6/5 وضررها على المينيونز 105%، والمهارة 2 انتظارها 5 ثواني، والحربة بتبطئ 30–45% وبتخفض المقاومة 8–20% وبتزيد على الهدف المبطأ، والـ Ult بيولع 5 ثواني بضرر 800/1200/1600 وإبطاء 45%.",
    "wrDiffEn": "In Wild Rift his abilities are Skills 1, 2, 3 and an Ult at 5, 9 and 13; Skill 1 cools down in 8/7/6/5 and deals 105% to minions, Skill 2 cools down in 5 seconds, the harpoon slows 30–45% and shreds 8–20% rising on slowed targets, and the Ult burns for 5 seconds for 800/1200/1600 with a 45% slow.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "JUNKYARD TITAN",
        "nameAr": "عملاق ساحة الخردة",
        "descAr": "تتكفل كل تعويذة يلقيها رامبل بمنحه الحرارة. عند بلوغه 50 حرارة، يدخل في منطقة الخطر، مما يمنح جميع قدراته الأساسية تأثيرات إضافية. عند بلوغه 150 حرارة، يدخل في طور الحرارة الزائدة، مما يكسبه سرعة هجوم إضافية ويمنح هجماته الأساسية ضررًا إضافيًا، لكن ذلك يجعله غير قادرٍ على إلقاء التعويذات لبضع ثوان.",
        "descEn": "Every spell Rumble casts grants him Heat. When he reaches 50 Heat he enters the Danger Zone, granting all his basic abilities bonus effects. When he reaches 150 Heat, he starts Overheating, gaining bonus Attack Speed and granting his basic attacks bonus damage, but making him unable to cast spells for a few seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c6f4daa024f674a93c90f73db21f39cadaf18fbc-128x128.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "FLAMESPITTER",
        "nameAr": "باصق اللهب",
        "descAr": "يحرق رامبل الخصوم أمامه، فيلحق ضرر سحر ضمن مخروط لمدة 3 ثوان. عند وجوده في منطقة الخطر، يزداد هذا الضرر.",
        "descEn": "Rumble torches opponents in front of him, dealing magic damage in a cone for 3 seconds. While in Danger Zone this damage is increased.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/68f86990502d606d55d12dc03b4573f0ba9e6c65-128x128.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SCRAP SHIELD",
        "nameAr": "درع الخردة",
        "descAr": "يرفع رامبل درعًا، مما يحميه من الضرر ويمنحه دفقة آنيةً من السرعة. عند وجوده في منطقة الخطر، تزداد قوة الدرع والسرعة الإضافية.",
        "descEn": "Rumble pulls up a shield, protecting him from damage and granting him a quick burst of speed. While in Danger Zone, the shield strength and speed bonus is increased.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/a0ec32260e272f2bd0838a8dd6d41b0b80084ea0-128x128.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "ELECTRO HARPOON",
        "nameAr": "الحربة المكهربة",
        "descAr": "يرمي رامبل حربة، مما يصيب هدفه بصعقةٍ كهربائية تلحق ضرر سحر، فيبطئ سرعة حركته ويقلص مقاومة السحر لديه. يستطيع رامبل حمل حربتين في ذات الوقت. عند وجوده في منطقة الخطر، يزداد الضرر والنسبة المئوية للإبطاء.",
        "descEn": "Rumble launches a harpoon, electrocuting his target with magic damage, slowing their Move Speed, and reducing their Magic Resist. Rumble can carry 2 harpoons at a time. While in Danger Zone the damage and slow percentage is increased.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/44167a211d40021a73edc4655ba41aa5deb9ad70-128x128.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "THE EQUALIZER",
        "nameAr": "الموازن",
        "descAr": "يطلق رامبل مجموعةً من الصواريخ، فتنشئ جدارًا من النيران يلحق الضرر بالأعداء ويبطئهم.",
        "descEn": "Rumble fires off a group of rockets, creating a wall of flames that damages and slows enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/07f2333ec63ae9346f3b7e6bc5bbda5555b0a145-128x128.png?accountingTag=WR"
      }
    ]
  },
  "Ryze": {
    "wrDiffAr": "في Wild Rift مهاراته 1 و2 و3 والـ Ult بيفتح في 5 و9 و13 وانتظاره 110/95/80 وبيصفر مهاراتك الأساسية ويدي سرعة 35% بعد النقل، والمهارة 1 انتظارها 5 ثواني وضررها 70/95/120/145 وسرعة الرونين 20–42.5%، والمهارة 2 ضررها 50/90/130/170، والمهارة 3 انتظارها 3/3/2/2 وضررها 80/110/140/170.",
    "wrDiffEn": "In Wild Rift his abilities are Skills 1, 2, 3 and an Ult at 5, 9 and 13 with a 110/95/80 cooldown that resets his basics and grants 35% move speed after the warp; Skill 1 cools down in 5 seconds for 70/95/120/145 damage with 20–42.5% two-Rune speed, Skill 2 deals 50/90/130/170, and Skill 3 cools down in 3/3/2/2 for 80/110/140/170.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ARCANE MASTERY",
        "nameAr": "إتقان الخبايا",
        "descAr": "مهارات رايز بتعمل ضرر إضافي حسب المانا الإضافية، وبيكسب زيادة في أقصى مانا حسب الـ AP.",
        "descEn": "Ryze's spells deal extra damage based on his Bonus Mana, and he gains a percentage increase to his maximum Mana based on his Ability Power.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/dcaae946c2ff618d130d45a9868324532ee7aef6-800x800.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "OVERLOAD",
        "nameAr": "الحمل الزائد",
        "descAr": "سلبيًا المهارة 2 و3 بيصفروا انتظار المهارة 1 وبيشحنوا رون، وعند رونين إلقاؤها بيديه سرعة حركة. بتطلق طاقة في خط بتضرر أول عدو، ولو عليه تدفق الضرر بيزيد وبيرتد على القريبين اللي عليهم تدفق.",
        "descEn": "Passively, Ryze's other basic abilities reset the cooldown of Overload and charge a rune. When Ryze casts Overload with 2 runes charged, he gains a brief burst of Move Speed. On cast, Ryze throws a charge of pure energy in a line, dealing damage to the first enemy struck. If the target has Flux on it, Overload deals extra damage and bounces to nearby enemies with Flux.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/0ff76e7e489a84e8f7a983c2a091242d91dfdbc7-521x521.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "RUNE PRISON",
        "nameAr": "سجن الرون",
        "descAr": "رايز بيحبس هدف في قفص رونات وبيضرره وبيبطئ حركته، ولو الهدف عليه تدفق بيتثبت مكانه بدل الإبطاء.",
        "descEn": "Ryze traps a target in a cage of runes, damaging them and slowing their movement. If the target has Flux on it, they are instead rooted.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8c4409b084422321d7b7828cab5838ea0a802efa-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SPELL FLUX",
        "nameAr": "تدفق التعويذة",
        "descAr": "رايز بيطلق كرة طاقة بتضرر عدو وبتحط تدفق عليه وعلى اللي حواليه، ومهاراته ليها تأثيرات إضافية على اللي عليهم تدفق.",
        "descEn": "Ryze releases an orb of pure magical power that damages an enemy and debuffs all nearby enemies. Ryze's spells have additional effects against the debuffed enemy.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6042e5eea881985c2d357ab542db540a5e66e357-800x800.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "REALM WARP",
        "nameAr": "نفق العوالم",
        "descAr": "سلبيًا المهارة 1 بتضرر اللي عليهم تدفق أكتر. تفعيله بيفتح بوابة لمكان قريب، وبعد ثواني الحلفاء اللي واقفين جنبها بيتنقلوا ليه.",
        "descEn": "Passively, Overload deals even more damage against targets with Flux. On cast, Ryze creates a portal to a nearby location. After a few seconds, allies standing near the portal are teleported to the target location.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1cb06298227eb4dd2a9dd8c64588ac664ca0badf-800x800.png?accountingTag=WR"
      }
    ]
  },
  "Samira": {
    "wrDiffAr": "في Wild Rift مهاراتها 1 و2 و3 والـ Ult بيفتح في 5 و9 و13 وانتظاره 6 ثواني ومن غير مانا وبيحتاج درجة S، والمهارة 1 ضررها 15/20/25/30 +115% AD، والمهارة 2 انتظارها 22/20/18/16 وضرر كل ضربة 20/40/60/80، والمهارة 3 سرعة هجومها 25/30/35/40% لثواني وضررها السحري 45/60/75/90.",
    "wrDiffEn": "In Wild Rift her abilities are Skills 1, 2, 3 and an Ult at 5, 9 and 13 with a 6 second cooldown, no mana cost and an S rank requirement; Skill 1 deals 15/20/25/30 +115% AD, Skill 2 cools down in 22/20/18/16 for 20/40/60/80 per slash, and Skill 3 grants 25/30/35/40% attack speed for 3 seconds with 45/60/75/90 magic damage.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DAREDEVIL IMPULSE",
        "nameAr": "دفعة الجسور",
        "descAr": "تحظى سميرة بمتتالية ضربات من خلال إصابة الهجمات أو القدرات المختلفة عن سابقتها. وتلحق هجمات سميرة في نطاق القتال اليدوي ضرر سحر إضافيًا. كما أن هجمات سميرة ضد الأعداء المصابين بشل الحركة ستدفعها إلى نطاق هجومها. وإذا تمت الإطاحة بالعدو في الهواء، فهي تبقي عليه في تلك الحالة لفترة وجيزة.",
        "descEn": "Samira builds a combo by hitting attacks or abilities unique from the previous hit. Samira's attacks in melee range deal additional magic damage. Samira's attacks against enemies affected by Immobilizing effects will dash her to her attack range. If the enemy is Knocked Up, she also keeps them Knocked Up briefly.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/842434ad82a25eecdf9c8b20f8608efcf76bee7d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "FLAIR",
        "nameAr": "الذوق",
        "descAr": "تطلق سميرة رصاصة أو تضرب بسيفها، فتلحق الضرر. وإذا تم الإلقاء أثناء قدرة الاندفاع الجامح، فإنها تضرب جميع الأعداء في طريقها عند الانتهاء.",
        "descEn": "Samira fires a shot or swings her sword, dealing damage. If cast during Wild Rush, strike all enemies in her path upon completion.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/8ca0e25878c87ec02760d3e2b418fd6dc6a65f60-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BLADE WHIRL",
        "nameAr": "دوامة النصال",
        "descAr": "تضرب سميرة حولها، مما يلحق الضرر بالأعداء ويدمر قذائفهم.",
        "descEn": "Samira slashes around her, damaging enemies and destroying enemy missiles.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/771365939e576d798f85293763ffd788d2e7353a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "WILD RUSH",
        "nameAr": "الاندفاع الجامح",
        "descAr": "تندفع سميرة عبر عدو (بما في ذلك الأبنية)، مما يؤدي إلى ضرب الأعداء الذين تمر عبرهم وتكسب سرعة هجوم. ولو تمكنت سميرة من قتل بطل معادٍ، فسيتم تجديد فترة تبريد قدرتها.",
        "descEn": "Samira dashes through an enemy (including structures), slashing enemies she passes through and gaining Attack Speed. Killing an enemy champion refreshes this ability's cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/2076b0d2987e9b33f7087bba7151377ba5ed3c8f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "INFERNO TRIGGER",
        "nameAr": "زناد الجحيم",
        "descAr": "تطلق سميرة وابلًا من الطلقات من أسلحتها بعنف على جميع الأعداء المحيطين بها.",
        "descEn": "Samira unleashes a torrent of shots from her weapons, wildly shooting all enemies surrounding her.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/21c0827d15a1b5996cda2f2c1af56fe89949bb0d-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Senna": {
    "wrDiffAr": "في Wild Rift مهاراتها 1 و2 و3 والـ Ult بيفتح في 5 و9 و13 وانتظاره 85/80/75 ثانية، وكل شحنة Mist بتدي 0.9 AD وكل 20 شحنة 10% ضربة حرجة وضرباتها الحرجة 80% من العادي، والمهارة 1 ضررها 30/60/90/120 وعلاجها 40/70/100/130، والمهارة 2 ضررها 90/155/220/285 وتثبيتها 1.3 ل2.2 ثانية، والمهارة 3 انتظارها 22/20/18/16 ومدتها 6 ل7.5 ثانية.",
    "wrDiffEn": "In Wild Rift her abilities are Skills 1, 2, 3 and an Ult at 5, 9 and 13 cooling down in 85/80/75 seconds; each Mist stack grants 0.9 AD, every 20 stacks grant 10% critical strike chance and her crits deal 80% of normal, Skill 1 deals 30/60/90/120 and heals 40/70/100/130, Skill 2 deals 90/155/220/285 with a 1.3 to 2.2 second root, and Skill 3 cools down in 22/20/18/16 for 6 to 7.5 seconds.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ABSOLUTION",
        "nameAr": "الغفران",
        "descAr": "عند موت الوحدات قرب سينا، تقع أرواحها حبيسة الضباب الأسود بشكل دوري. وتستطيع سينا مهاجمة تلك الأرواح لتحريرها، حيث تمتص الضباب الذي يقبض عليها في الموت. ويغذي الضباب قوة مدفعها الأثري مع زيادة في ضرر الهجوم ومداه وفي فرصة الضربة الحرجة. وتستغرق هجمات المدفع الأثري لدى سينا وقتًا أطول لإطلاقها، لكنها تلحق ضررًا إضافيًا وتمنحها لفترة وجيزة حصة من سرعة حركة هدفها.",
        "descEn": "When units die near Senna, their souls are periodically trapped by the Black Mist. Senna can attack these souls to free them, absorbing the Mist that held them in death. Mist fuels her Relic Cannon's power with increased Attack Damage, Attack Range, and Critical Strike Chance. Attacks from Senna's Relic Cannon take longer to fire, deals bonus damage , and briefly grant her a portion of her target's Movement Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9ac91a90f05f8d354954189671465257169c3913-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "PIERCING DARKNESS",
        "nameAr": "الظلمة النافذة",
        "descAr": "يتطابق مدى إلقاء الظلمة النافذة مع مدى هجوم سينا، ويطرأ تحسّن على زمن الإلقاء مع سرعة الهجوم. ويمكن للقدرة استهداف أي شيء، كما تطبق تأثيرات الإصابة على أبطال العدو.",
        "descEn": "Piercing Darkness’s cast range matches Senna’s attack range and its cast time is improved with Attack Speed. It can target anything and applies on-hit effects to enemy champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/12b639877795378586b33440f20f07f0a033ee6c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "LAST EMBRACE",
        "nameAr": "العناق الأخير",
        "descAr": "ترسل سينا أمامها موجة من الضباب الأسود. فإذا أصاب أحد الأعداء، يلتصق به بشكل وثيق، فيؤدي إلى تثبيته مع كل ما يوجد بجواره بعد مهلة قصيرة.",
        "descEn": "Senna sends forth a wave of Black Mist. If it hits an enemy it latches onto them hungrily, rooting them and everything nearby after a brief delay.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e6f14dc1e07f1b91e6d8bce4a95503ddb10d7d8e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "CURSE OF THE BLACK MIST",
        "nameAr": "لعنة الضباب الأسود",
        "descAr": "تسحب سينا الضباب الذي خزنته في سلاحها لتكوين عاصفة حولها، فتحتضن الظلام وتصبح شبحًا بداخله. ويتم تمويه الحلفاء الذين يدخلون في نطاقه، كما يظهرون كأشباح مع الضباب الذي يغلفهم. وتكسب الأشباح زيادة في سرعة الحركة، ولا يمكن اختيارها، كما تخفي هوياتها.",
        "descEn": "Senna draws the Mist she has stored in her weapon into a storm around her, embracing darkness and becoming a wraith within. Allies who enter the area are camouflaged and also appear as wraiths as the Mist shrouds them. Wraiths gain increased movement speed, are unselectable, and hide their identities.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/79125f040057878feebd3b2835dd3068f1fa0614-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "DAWNING SHADOW",
        "nameAr": "ظل الفجر",
        "descAr": "تستدعي سينا الحجارة الأثرية لمن سقطوا من الحراس، فتشطر مدفعها الأثري الذي يتحول إلى تشكيلة مقدسة من الظل والضوء. وبعدها تطلق شعاعًا شاملًا يدرع الحلفاء من الأذى، ويلحق الضرر بالأعداء الموجودين في المركز.",
        "descEn": "Senna calls upon the relic stones of fallen Sentinels, splitting her relic cannon into a holy array of shadow and light. She then fires a global beam that shields allies from harm, while damaging enemies caught in the center.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/2d3057c56896eb827665aca01e377091c8c24e15-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Seraphine": {
    "wrDiffAr": "في Wild Rift الـ Ult بيفتح مستوى 5 وبيتطوّر في 9 و13 وانتظاره 105/90/75 ثانية وضرره 150/250/350 +70% AP، والنغمات لحد 3 لمدة 5 ثواني، والمهارة 1 بعد تقوية 7.3i ضررها 60/85/110/135 وانتظارها 9/8/7/6 ثواني وإبطاء المهارة 3 بقى 1.2 ثانية، وعلاج المهارة 2 بيزيد مع كل حليف إضافي، وده مختلف عن PC في الأرقام والانتظار.",
    "wrDiffEn": "In Wild Rift the Ult unlocks at level 5, upgrades at 9 and 13, cools down in 105/90/75s and deals 150/250/350 +70% AP; Notes cap at 3 for 5 seconds; after the 7.3i buff Skill 1 deals 60/85/110/135 on a 9/8/7/6s cooldown and Skill 3 slows for 1.2s; Skill 2 healing grows per extra ally. Numbers and cooldowns differ from PC.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "STAGE PRESENCE",
        "nameAr": "الحضور المسرحي",
        "descAr": "يفعّل كل ثالث إلقاء قدرة تأثير الصدى، مما يؤدي إلى إلقائها مجددًا. إلقاء قدرات سيرافين يمنح نغمة للحلفاء القريبين. مقابل كل نغمة، يكسب هجوم سيرافين الأساسي التالي مدى هجوم وضررًا إضافيين.",
        "descEn": "Every third ability cast will Echo, casting it again. Casting Seraphine's abilities grants a Note to nearby allies. For each Note, Seraphine's next basic attack gains Attack Range and bonus damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8531a6b00deaac5ece9290c1614491183a9ef4b0-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "HIGH NOTE",
        "nameAr": "النغمة المرتفعة",
        "descAr": "تلحق سيرافين الضرر في منطقة معينة، ويزداد الضرر حسب صحة الأعداء الناقصة.",
        "descEn": "Seraphine deals damage in an area, increased by enemies' missing Health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6e1fbd7f2a3645a9f585c3147d230e1db70adc6b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SURROUND SOUND",
        "nameAr": "الصوت المحيطي",
        "descAr": "تدرّع سيرافين كل أبطال الحلفاء في الجوار وتمنحهم سرعة الحركة. إذا كانت سيرافين تحمل درعًا، يتم علاج الحلفاء في الجوار، وتزداد قيمة العلاج لكل حليف.",
        "descEn": "Seraphine shields all nearly ally champions and grants them Movement Speed. If Seraphine is already shielded, nearby allies are healed, increasing for each ally.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d2b2838cf760209eaac2475ce35547135a548842-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "BEAT DROP",
        "nameAr": "النبضات الموسيقية",
        "descAr": "تلحق سيرافين الضرر وتبطئ الأعداء. إذا كان العدو تحت تأثير الإبطاء سلفًا، يتم تثبيته في مكانه بدل ذلك. وإذا كان مثبتًا في مكانه سلفًا، يتم صعقه بدل ذلك.",
        "descEn": "Seraphine deals damage and slows enemies. If the enemy is already slowed, they are rooted instead. If they are already rooted, they are stunned instead.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c9483e9d9486de80408ea7588d8ee1bf56cd4fc6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "ENCORE",
        "nameAr": "الإعادة",
        "descAr": "تلحق سيرافين الضرر في خط معين، فتسحر الأعداء وتبطئهم. تطول مدة قدرة الإعادة في حال ملامستها لبطل حليف أو معادٍ.",
        "descEn": "Seraphine deals damage in a line, charming and slowing enemies. Encore extends if it touches an ally or enemy champion.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/20872128eabe45eb7a940a0c656ff2f0f5411659-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Sett": {
    "wrDiffAr": "في Wild Rift الـ Ult بيفتح مستوى 5 وبيتطوّر في 9 و13 وانتظاره 70/65/60 ثانية وضرره 200/300/400 وبيزيد مع 35/45/55% من صحة الهدف الإضافية، والمهارة 1 سرعتها 35% وانتظارها 9.5/8/6.5/5 ثواني، والمهارة 2 ضررها 80/105/130/155، والمهارة 3 إبطاؤها 50% وانتظارها 13/11.5/10/8.5 ثواني، وده مختلف عن PC في الأرقام والانتظار.",
    "wrDiffEn": "In Wild Rift the Ult unlocks at level 5, upgrades at 9 and 13, cools down in 70/65/60s and deals 200/300/400 plus 35/45/55% of the target bonus health; Skill 1 grants 35% move speed on a 9.5/8/6.5/5s cooldown, Skill 2 deals 80/105/130/155, and Skill 3 slows by 50% on a 13/11.5/10/8.5s cooldown. Numbers and cooldowns differ from PC.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "PIT GRIT",
        "nameAr": "جسارة القتال",
        "descAr": "يتناوب سيت على توجيه اللكمات بقبضتيه اليمنى واليسرى في الهجمات الأساسية. تتمتع اللكمة اليمنى بقوة وسرعة أكبر بشكل طفيف. كما يكره سيت الخسارة، حيث يربح تجدد صحة إضافيًا حسب مقدار صحته الناقصة.",
        "descEn": "Sett's basic attacks alternate between left and right punch. Right punch is slightly stronger and faster. Sett also hates losing, gaining additional health regeneration based off of his missing health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/32652f94db46ab7a1eddff988d61eee37ecfdacb-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "KNUCKLE DOWN",
        "nameAr": "تركيز القوة",
        "descAr": "يلحق هجوما سيت الأساسيان التاليان ضررًا إضافيًا حسب صحة الهدف القصوى. كما يكسب سيت سرعة الحركة أثناء تحركه باتجاه أبطال العدو.",
        "descEn": "Sett's next two attacks deal additional damage based off of the target's max health. Sett also gains movement speed while moving towards enemy champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f727e31b443df4141c5cbf24aa7599d023bdc179-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "HAYMAKER",
        "nameAr": "الضربة القاضية",
        "descAr": "يخزن سيت بشكل كامن الضرر الذي يتلقاه على شكل جسارة. عند الإلقاء، ينفق سيت كل الجسارة المخزنة لكسب درع وتوجيه لكمة في منطقة معينة، فيلحق الضرر الحقيقي في المركز والضرر المادي في الأطراف.",
        "descEn": "Sett passively stores damage he takes as Grit. On cast, Sett expends all stored Grit to gain a shield and punch an area, dealing true damage in the center and physical damage on the sides.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d21845fd4118aaf4b1a43a9dcc53c123d7a0cb10-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "FACEBREAKER",
        "nameAr": "مهشم الوجه",
        "descAr": "يسحب سيت إليه كل الأعداء المتواجدين على طرفين متقابلين، فيلحق بهم الضرر ويصعقهم. في حال تواجد الأعداء على طرف واحد فقط، يتم إبطاؤهم بدل صعقهم.",
        "descEn": "Sett pulls in all enemies on opposite sides of him, dealing damage and stunning them. If enemies were only on one side, they are slowed instead of stunned.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/5a8035d70241c46e81ae70da7b32f4a29debc67e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "THE SHOW STOPPER",
        "nameAr": "المهلكة",
        "descAr": "يحمل سيت أحد أبطال العدو في الهواء ثم يضربه بالأرض، فيلحق الضرر بكل الأعداء في جوار منطقة هبوطه ويبطئهم.",
        "descEn": "Sett carries an enemy champion through the air and slams them into the ground, dealing damage and slowing all enemies near where they land.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/01ce3997c16fabdac710e2cc6bed5d6180c9bfc9-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Shen": {
    "wrDiffAr": "في Wild Rift المهارة 2 بتبعت النصل لحليف أو لنفسك ومنطقة صد الضربات بتتحرك معاه، بينما في PC منطقة W ثابتة حوالين السيف وبتتفعّل بعد ثانيتين أو بدخول حليف. الـ Ult بيفتح مستوى 5 وانتظاره 120/110/100 ودرعه 160/260/360، بينما R في PC مستوى 6 وانتظاره 200/180/160 ودرعه 120/220/320. تكاليف الطاقة أقل في WR والمهارة 1 نسبتها أعلى، والبيلد تانك صحة بـ Heartsteel وSunfire Aegis بدل Titanic Hydra وDusk and Dawn في PC.",
    "wrDiffEn": "In Wild Rift Skill 2 sends the blade to an ally or yourself and the attack-blocking zone moves with it, while on PC the W zone stays around the blade and activates after 2 seconds or when an ally enters. Ult unlocks at level 5 with a 120/110/100 cooldown and a 160/260/360 shield, while PC R unlocks at level 6 with a 200/180/160 cooldown and a 120/220/320 shield. Energy costs are lower in WR and Skill 1 ratios are higher, and the build is a health tank with Heartsteel and Sunfire Aegis instead of PC Titanic Hydra and Dusk and Dawn.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "KI BARRIER",
        "nameAr": "حاجز كي",
        "descAr": "بعد إلقاء تعويذة، يحصل شين على درع. ويقلّص التأثير على بقية الأبطال فترة تبريد هذا التأثير.",
        "descEn": "After casting a spell, Shen gets a shield. Affecting other champions reduces the cooldown of this effect.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/4eacd53a66c7aa39d36d338ba0decdfb08d49250-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "TWILIGHT ASSAULT",
        "nameAr": "هجوم الغروب",
        "descAr": "يستدعي شين نصله الروحي للهجوم باستخدامه، فيلحق الضرر حسب صحة الهدف القصوى. وتتعزز الهجمات بشكل كبير إذا ارتطم النصل ببطلٍ معادٍ، كما يتم إبطاء كل الأعداء الذين يرتطم بهم النصل عند هربهم من شين.",
        "descEn": "Shen recalls his spirit blade to attack with it, dealing damage based on the target's max health. The attacks are greatly empowered if it collides with an enemy champion, and all collided enemies are slowed while running away from Shen.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b25bf4be48983c15c7ce7edccea858f687affadb-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SPIRIT'S REFUGE",
        "nameAr": "ملجأ الروح",
        "descAr": "يرسل شين نصله الروحي نحو حليف، فينشئ منطقة تصد هجمات العدو.",
        "descEn": "Shen sends his spirit blade to an ally, creating a zone that blocks enemy attacks.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1f2f92cbb03feb22b98e11c5a21c0f50459b62f9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SHADOW DASH",
        "nameAr": "اندفاع الظل",
        "descAr": "يندفع شين في اتجاه معين، فيستهزئ بالأعداء في طريقه",
        "descEn": "Shen dashes in a direction, taunting enemies in his path",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/792c164709502909fec11b85d7275c05fc9ed125-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "STAND UNITED",
        "nameAr": "في الاتحاد قوة",
        "descAr": "يحصّن شين بطلًا حليفًا من الضرر القادم، ثم ينفذ الانتقال السريع إلى موقعه بعد برهة.",
        "descEn": "Shen shields target allied champion from incoming damage, and soon after teleports to their location.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/2350f87cc35c800902c8e40ebe288f679c2d4823-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Shyvana": {
    "wrDiffAr": "في Wild Rift هي لسه بالكيت القديم: المهارة 1 Twin Bite ضربتين، والمهارة 2 Burnout نار وسرعة، والمهارة 3 Flame Breath بتعلّم الهدف لضرر 3% من صحته القصوى، والستاكات بتطوّر مهارات التنين كل 100. بينما في PC بعد الريوورك Q Emberstrike بسلسلة كاستات وعضّة ضرر حقيقي، وW Inferno Aegis درع بينفجر وبيعالج في التنين، وE Molten Burst بتبطئ وبتخترق في التنين، والباسيف Scalemail بيصلبها. الـUlt في WR بيفتح مستوى 5 وصحته الإضافية 350/475/600، بينما R في PC مستوى 6 وصحته 150/250/350 وبيخوّف اللي تحته.",
    "wrDiffEn": "In Wild Rift she keeps the old kit: Skill 1 Twin Bite strikes twice, Skill 2 Burnout is fire and speed, Skill 3 Flame Breath marks the target for 3% maximum-health damage, and stacks upgrade Dragon abilities every 100. On PC after the rework, Q Emberstrike is a cast chain ending in a true-damage bite, W Inferno Aegis is a shield that explodes and heals in Dragon form, E Molten Burst slows and pierces in Dragon form, and the Scalemail passive hardens her. WR Ult unlocks at level 5 with 350/475/600 bonus health, while PC R unlocks at level 6 with 150/250/350 bonus health and fears enemies underneath.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Fury of the Dragonborn",
        "nameAr": "فورة التنين",
        "descAr": "تكسب شيفانا تكدسات عند قتل الوحوش الكبيرة والوحوش الخارقة والأبطال. تمنح التنانين تكدسات إضافية. يعزز كل 100 تكدس إحدى قدرات شيفانا.",
        "descEn": "Shyvana gains stacks when slaying large and epic monsters, as well as champions. Dragons grant extra stacks. Every 100 stack enhances one of Shyvana's abilities.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/ba2de7940d4f05eb3225317e9fefa9eea126d37d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Twin Bite",
        "nameAr": "العضة المزدوجة",
        "descAr": "تضرب شيفانا مرتين في هجومها التالي. تقلص الهجمات الأساسية فترة تبريد العضة المزدوجة. هيئة التنين: تشطر العضة المزدوجة كل الوحدات أمام شيفانا. يؤدي قتل التنين الجبلي إلى جعل العضة المزدوجة تبطئ الأعداء أثناء التواجد في هيئة التنين.",
        "descEn": "Shyvana strikes twice on her next attack. Basic attacks reduce the cooldown of Twin Bite. Dragon Form: Twin Bite cleaves all units in front of Shyvana. Slaying Mountain Drake causes Twin Bite to slow enemies while in Dragon Form.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/cb597bf3e5189864061e54d2c58a37599553b792-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Burnout",
        "nameAr": "الحرق",
        "descAr": "تحيط شيفانا نفسها بالنار، فتلحق ضرر السحر في الثانية بالأعداء في الجوار، وتتحرك بسرعة أكبر لمدة 3 ث. تتقلص سرعة الحركة خلال مدة التعويذة. تمدد الهجمات الأساسية فترة الحرق. هيئة التنين: يكبر حجم الحرق. قتل التنين السحابي يمنح شيفانا 25% سرعة حركة إضافية أثناء تواجدها في هيئة التنين.",
        "descEn": "Shyvana surrounds herself in fire, dealing magic damage per second to nearby enemies and moving faster for 3 seconds. The Movement Speed reduces over the duration of the spell. Basic attacks extend the duration of Burnout. Dragon Form: Burnout grows in size. Slaying Cloud Drake gives Shyvana 25% extra Movement Speed while in Dragon Form.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/822b41a001e5bef94e961d2836b0b7fc09b3e2f4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Flame Breath",
        "nameAr": "نفخة اللهب",
        "descAr": "تطلق شيفانا كرة نارية تلحق الضرر بكل من تصادفهم من الأعداء، وتترك الرماد على الهدف، حيث تتسبب في وسمه لمدة 5 ث. وتلحق هجمات شيفانا الأساسية على الأهداف الموسومة نسبة مئوية من الحد الأقصى لصحتهم كضرر إصابة.هيئة التنين: تنفجر نفخة اللهب لدى الارتطام أو في الموقع المستهدف، فتلحق ضررًا إضافيًا وتحرق الأرض لفترة قصيرة. يؤدي قتل التنين الجهنمي إلى تحويل الضرر الملحق بالأعداء الموسومين إلى ضرر حقيقي أثناء التواجد في هيئة التنين.",
        "descEn": "Shyvana unleashes a fireball that deals damage to all enemies it encounters and leaves cinders on the target, marking them for 5 seconds. Shyvana's basic attacks on marked targets deal a percentage of their maximum Health as damage on-hit. Dragon Form: Flame Breath explodes on impact or at target location, dealing bonus damage and scorching the earth for a short duration. Slaying Infernal Drake converts damage dealt to marked enemies to true damage while in Dragon Form.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/91fb272a3f7b3710a4201b7443b32daa7f87b713-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Dragon's Descent",
        "nameAr": "أصول التنين",
        "descAr": "تتحول شيفانا إلى تنين وتحلق إلى موقع الهدف. ويتلقى الأعداء في طريقها الضرر، وتتم الإطاحة بهم باتجاه موقعها المستهدف. وتكسب شيفانا بشكل كامن الفورة في الثانية، كما تكسب 2 فورة لدى الهجوم الأساسي.",
        "descEn": "Shyvana transforms into a dragon and takes flight to a target location. Enemies along her path take damage and are knocked toward her target location. Shyvana passively gains Fury per second and gains 2 Fury on basic attack.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/a8bd73b9d7f2b6715142318fe7e68477a46e3bb1-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Singed": {
    "wrDiffAr": "في Wild Rift المهارة 3 بتندفع بدرعك ناحية الهدف وبتزق اللي في طريقك قبل الرمي، بينما E في PC رمي من مسافة قريبة من غير اندفاع. الباسيف في WR سرعة 20% لثانيتين مرة لكل بطل كل 10 ثواني، بينما في PC ستاكات 25% بتتجدد لحد 25 ستاك ونفس البطل كل 8 ثواني. اللاصق في WR بيضرر عند النزول وبطؤه 35% لحد 50% وانتظاره 14/13/12/11، بينما W في PC من غير ضرر وبطؤها 50% لحد 70% وانتظارها 17/16/15/14/13. الـUlt في WR بيفتح مستوى 5 وبيقعد 20 ثانية وبيشارك 30% مع أقرب حليف وانتظاره 70/65/60، بينما R في PC مستوى 6 و25 ثانية ليك لوحدك وانتظاره 100.",
    "wrDiffEn": "In Wild Rift Skill 3 dashes with your shield toward the target and knocks enemies in the path aside before the fling, while PC E is a close-range fling with no dash. The WR passive is 20% move speed for 2 seconds once per champion every 10 seconds, while PC stacks 25% refreshing up to 25 stacks with the same champion every 8 seconds. WR adhesive damages on landing with a 35% to 50% slow and a 14/13/12/11 cooldown, while PC W deals no damage with a 50% to 70% slow and a 17/16/15/14/13 cooldown. WR Ult unlocks at level 5, lasts 20 seconds, shares 30% with the nearest ally and cools down in 70/65/60, while PC R unlocks at level 6, lasts 25 seconds for you alone and cools down in 100.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Noxious Slipstream",
        "nameAr": "مسار نوكسوس الانزلاقي",
        "descAr": "مرورك جنب بطل بيديك 20% سرعة حركة لثانيتين، مرة واحدة لكل بطل كل 10 ثواني.",
        "descEn": "Passing near a champion grants 20% move speed for 2 seconds, once per champion every 10 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/82bff72f4bf213e63524a8000e7a3e574c6c61c2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Poison Trail",
        "nameAr": "الأثر المسموم",
        "descAr": "مفتاح تشغيل بيسيب أثر سم وراك بيضرر اللي يمشي فيه كل ثانية وبيستهلك مانا طول ما هو شغال.",
        "descEn": "Toggle that leaves a poison trail behind you, damaging enemies who walk through it each second while draining mana.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/aaf6fe45c3174c2c04c1f9171753881413759032-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Mega Adhesive",
        "nameAr": "اللاصق الشديد",
        "descAr": "بركة لاصق بتقعد 3 ثواني، بتضرر عند النزول وبتبطئ وبتأرض اللي يقف عليها فتمنع مهارات الحركة، واللي ترميه فيها بيتثبت مكانه.",
        "descEn": "Creates a 3-second adhesive pool that damages on landing, slows and grounds enemies inside to prevent movement abilities; enemies flung into it are rooted.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/0aeb46cdca0c5ddbe643cafd2ec3b333257a7808-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Fling",
        "nameAr": "الرمي",
        "descAr": "بتندفع بدرعك ناحية الهدف وبتزق الأعداء اللي في طريقك على جنب، ولو وصلت له بترميه ورا ضهرك بضرر حسب صحته القصوى، ولو نزل في اللاصق بيتثبت كمان.",
        "descEn": "Dashes with your shield toward the target, knocking enemies in your path aside, then flings the target behind you for damage based on their maximum health, rooting them if they land in Mega Adhesive.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/343d12652e4cb45e53b6d8dbf1798bbc8e14d3e9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Insanity Potion",
        "nameAr": "ترياق الجنون",
        "descAr": "جرعة 20 ثانية بتزود قوتك السحرية ودفاعاتك وسرعتك وتجدد صحتك وماناك، وأقرب حليف بياخد 30% من التأثير، وضررك السحري أثناءها بيقلل شفاء الأعداء.",
        "descEn": "For 20 seconds, boosts ability power, resistances, move speed and health and mana regeneration, sharing 30% with the nearest ally, while your magic damage reduces enemy healing.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/2b8ae93a939c9c3aab2a0f5555cf8ebb14bf48ed-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Sion": {
    "wrDiffAr": "في Wild Rift زيادة الصحة من القتلات في الباسيف نفسه: 5 لكل قتلة و20 للوحدات الكبيرة وإطاحات الأبطال، بينما في PC هي باسيف المهارة W وبعد تعلمها وبتدي 4 و15. رجوعه بعد الموت هنا بيخوف اللي حواليه ثانية وببطئهم 90% وضرره الإضافي سحري، بينما في PC مفيش خوف وضرره الإضافي مادي وضرره على الأبراج 40% بدل 50% هنا. المهارة 1 بتشحن لحد 1.75 ثانية وبتحتاج 0.75 ثانية للرفع وانتظارها 9/8/7/6، بينما Q في PC بتشحن ثانيتين وبتحتاج ثانية وانتظارها 10/9/8/7/6. المهارة 2 إعادة تفعيلها بعد ثانيتين وانتظارها 14/13/12/11، بينما W في PC بعد 3 ثواني وانتظارها 15/14/13/12/11. المهارة 3 بتقلل الـArmor ‏20% بينما E في PC بتقلله 25%. الـUlt بيفتح مستوى 5 وانتظاره 90/70/50، بينما R في PC مستوى 6 وانتظاره 140/100/60.",
    "wrDiffEn": "In Wild Rift the health from kills lives in the passive itself: 5 per kill and 20 for large units and champion takedowns, while on PC it is the W passive after learning it and grants 4 and 15. His return after death here fears nearby enemies for 1 second and slows them by 90% with bonus magic damage, while on PC there is no fear, the bonus damage is physical and his turret damage is 40% instead of 50% here. Skill 1 charges for up to 1.75 seconds, needs 0.75 seconds for the knock-up and cools down in 9/8/7/6, while PC Q charges for 2 seconds, needs 1 second and cools down in 10/9/8/7/6. Skill 2 recasts after 2 seconds with a 14/13/12/11 cooldown, while PC W recasts after 3 seconds with 15/14/13/12/11. Skill 3 shreds 20% armor while PC E shreds 25%. Ult unlocks at level 5 with a 90/70/50 cooldown, while PC R unlocks at level 6 with 140/100/60.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Glory in Death",
        "nameAr": "المجد في الموت",
        "descAr": "قتل الوحدات بيزود صحتك القصوى دائمًا، وبعد ما تموت بترجع وبتخوف وتبطئ اللي حواليك وبتضرب بسرعة وامتصاص صحة وضرر حسب صحة الهدف القصوى.",
        "descEn": "Killing units permanently increases your maximum health, and after dying you return fearing and slowing nearby enemies, attacking fast with life steal and damage based on the target's maximum health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b620dc72097afe1c659fc451c7fc0f5c7cc2b67d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Decimating Smash",
        "nameAr": "التحطيم الفتاك",
        "descAr": "بتشحن ضربة قوية قدامك؛ 0.75 ثانية شحن أو أكتر بترفع وتصعق اللي تصيبه، والشحن الأقل بيبطئ بس.",
        "descEn": "Charges a heavy strike in front of you; 0.75 seconds of charge or more knocks up and stuns enemies hit, and a shorter charge only slows.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/865eeddbd371dcece2ef7b03b815724b32dfbe04-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Soul Furnace",
        "nameAr": "فرن الروح",
        "descAr": "درع بيكبر مع صحتك القصوى، وبعد ثانيتين تقدر تفجره لضرر سحري حوالينك طول ما الدرع عايش.",
        "descEn": "A shield that grows with your maximum health; after 2 seconds you can detonate it for magic damage around you while the shield holds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/736f67e5527ee32bea4abc3c22813fa3b363fb11-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Roar of the Slayer",
        "nameAr": "زئير القاتل",
        "descAr": "موجة بتبطئ أول عدو وتقلل Armor بتاعه، ولو صابت مينيون بيطير وبيطبق نفس التأثير على اللي يعدي عليهم.",
        "descEn": "A shockwave that slows the first enemy and shreds their armor; if it hits a minion, that minion flies forward and applies the same effects to enemies it passes through.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/5738dc0c9408dcf458ce65805f958978cc71899e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Unstoppable Onslaught",
        "nameAr": "الانقضاض الذي لا يصد",
        "descAr": "بتندفع وانت محصّن ضد التحكم وبتوجّه وانت بتجري، والاصطدام بيضرر ويرفع ويصعق حسب مسافة الاندفاع.",
        "descEn": "Charges while immune to crowd control and steering as you run; the impact damages, knocks up and stuns based on the charge distance.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/c838fcde2c785be0c4a81e879e0001bf40a0550c-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Sivir": {
    "wrDiffAr": "في Wild Rift الباسيف سرعته 55 لحد 70 حسب المستوى، بينما في PC بيوصل 75. المهارة 1 انتظارها 9/9/8/8 وضررها 70/100/130/160 وضررها على غير الأبطال 75% وسرعة هجومك بتقصر رميها، بينما Q في PC انتظارها 10/9.5/9/8.5/8 وضررها بيقل مع الوحدات غير الأبطال لحد 40%. المهارة 2 سرعة هجومها 25% ثابتة وارتدادها 37.5/40/42.5/45% AD، بينما W في PC سرعة هجومها 20/25/30/35/40% وارتدادها لحد 8 مرات بضرر 40 لحد 50% AD. المهارة 3 درعها ثانيتين ولو مصدش بيرجع 50% من الانتظار وانتظارها 22/20/18/16، بينما E في PC درعها 1.5 ثانية وانتظارها 24/22.5/21/19.5/18 ومن غير رجوع انتظار. الـUlt بيفتح مستوى 5 وسرعته 15/20/25% وبيقلل انتظار مهاراتك 20/25/30% وبيجمع حماس بيزود AD وبيجدد مدته عند 8 تكديسات، بينما R في PC بيفتح مستوى 6 وسرعته 20/25/30% وضرباتك بتقلل الانتظار 0.5 ثانية والإطاحة بتجدد المدة.",
    "wrDiffEn": "In Wild Rift the passive speed is 55 to 70 by level, while on PC it reaches 75. Skill 1 cools down in 9/9/8/8 with 70/100/130/160 damage, 75% damage to non-champions, and your attack speed shortens its cast, while PC Q cools down in 10/9.5/9/8.5/8 and its damage falls with non-champion hits down to 40%. Skill 2 grants a flat 25% attack speed with 37.5/40/42.5/45% AD bounces, while PC W grants 20/25/30/35/40% attack speed and bounces up to 8 times for 40 to 50% AD. Skill 3 is a 2-second shield that refunds 50% of its 22/20/18/16-second cooldown if it blocks nothing, while PC E is a 1.5-second shield on a 24/22.5/21/19.5/18-second cooldown with no refund. Ult unlocks at level 5 with 15/20/25% speed, cuts your cooldowns by 20/25/30%, and builds Morale that adds AD and refreshes the duration at 8 stacks, while PC R unlocks at level 6 with 20/25/30% speed, attacks cutting cooldowns by 0.5 seconds, and takedowns refreshing the duration.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "FLEET OF FOOT",
        "nameAr": "على قدم السرعة",
        "descAr": "تكسب سيفير دفقة قصيرة من سرعة الحركة عندما تهاجم بطلًا معاديًا.",
        "descEn": "Sivir gains a short burst of Move Speed when she attacks an enemy champion.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/17299554b18651045d3837d5d92a7ed616bae4f7-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BOOMERANG BLADE",
        "nameAr": "نصل البومرانغ",
        "descAr": "تقذف سيفير نصلها الرباعي كالبومرانغ فتلحق الضرر ذهابًا وإيابًا.",
        "descEn": "Sivir hurls her crossblade like a boomerang, dealing damage each way.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/9dc244cc9badaad48afb954320d8a95c24cd8239-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "RICOCHET",
        "nameAr": "الارتداد",
        "descAr": "تكتسب هجمات سيفير الأساسية القليلة التالية سرعة حركة إضافية وتنتقل مرتدةً على الأهداف المجاورة، فتلحق ضررًا مخفضًا بها أثناء ارتدادها.",
        "descEn": "Sivir's next few basic attacks gain additional attack speed and bounce to nearby targets, dealing reduced damage while bouncing.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/3aca2a84f8315d60a4a03603cd6c544bdb77b2fe-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SPELL SHIELD",
        "nameAr": "درع التعويذة",
        "descAr": "تنشئُ حاجزًا سحريًا يصد قدرة عدو واحد تم إلقاؤها على سيفير. تحصل على صحة ودفقة سرعة حركة إذا تم التصدي لتعويذة.",
        "descEn": "Creates a magical barrier that blocks a single enemy ability cast on Sivir. She receives health and a burst of movement speed if a spell is blocked.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/3f17fcf469571a496230ee7abbc9cd1b9525f578-256x256.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "ON THE HUNT",
        "nameAr": "في المطاردة",
        "descAr": "تقود سيفير حلفاءها في القتال، فتمنحهم دفقة سرعة حركة لفترة قصيرة من الوقت. بالإضافة لذلك، تنخفض فترات تبريد قدراتها. ترتفع معنويات سيفير عند إلحاق الضرر بعدو، مما يمنح تعزيزًا لحلفائها ويجدد قدرتها الخارقة عند بلوغ معنوياتها الحد الأقصى.",
        "descEn": "Sivir leads her allies in battle, granting them a burst of move speed for a short time. In addition, her ability cooldowns are reduced. Sivir gains morale when damaging an enemy, granting a buff to allies and refreshing her ultimate at max morale.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d2428cdf3e99a8d83cd6cb37391b5f9fea538838-512x512.jpg?accountingTag=WR"
      }
    ]
  },
  "Skarner": {
    "wrDiffAr": "في Wild Rift الباسيف ضرره 5 لحد 10% من صحة الهدف القصوى، بينما في PC من 5 لحد 9%. المهارة 1 انتظارها 6/5/4/3 وماناها 45 وضررها 15/30/45/60 وسرعة هجومها 25/30/35/40% وتباطؤ ضربتها التالتة ورميتها 45%، بينما Q في PC انتظارها 8/6.75/5.5/4.25/3 وماناها 30 وضررها 10/20/30/40/50 وسرعة هجومها 20/25/30/35/40% والتباطؤ 40%. المهارة 2 ضررها 50/70/90/110 وتباطؤها 25% وانتظارها 8/7/6/5، بينما W في PC ضررها 50/70/90/110/130 وتباطؤها 20% وانتظارها 10/9/8/7/6، والدرع 8% من الصحة القصوى في اللعبتين. المهارة 3 ضررها 60/90/120/150 وصعق الحيطة 1.5 ثانية وانتظارها 18/16/14/12، بينما E في PC ضررها 30/60/90/120/150 والصعق 1.1 ثانية والانتظار 22/21/20/19/18 وبيقل 35% مع الخبطة. الـUlt بيفتح مستوى 5 وانتظاره 80/70/60، بينما R في PC بيفتح مستوى 6 وانتظاره 120/105/90، والقمع 1.5 ثانية وسرعة الحركة 40% والضرر 150/250/350 في اللعبتين.",
    "wrDiffEn": "In Wild Rift the passive deals 5 to 10% of the target maximum health, while on PC it is 5 to 9%. Skill 1 cools down in 6/5/4/3 for 45 mana with 15/30/45/60 damage, 25/30/35/40% attack speed and a 45% slow on the third hit and throw, while PC Q cools down in 8/6.75/5.5/4.25/3 for 30 mana with 10/20/30/40/50 damage, 20/25/30/35/40% attack speed and a 40% slow. Skill 2 deals 50/70/90/110 with a 25% slow on an 8/7/6/5-second cooldown, while PC W deals 50/70/90/110/130 with a 20% slow on a 10/9/8/7/6-second cooldown, and the shield is 8% of maximum health in both games. Skill 3 deals 60/90/120/150 with a 1.5-second wall stun on an 18/16/14/12-second cooldown, while PC E deals 30/60/90/120/150 with a 1.1-second stun on a 22/21/20/19/18-second cooldown cut by 35% on a slam. Ult unlocks at level 5 with an 80/70/60-second cooldown, while PC R unlocks at level 6 with a 120/105/90-second cooldown, and suppression is 1.5 seconds with 40% move speed and 150/250/350 damage in both games.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "THREADS OF VIBRATION",
        "nameAr": "خسف الأرض",
        "descAr": "تطبق هجمات سكارنر وقدرات الأرض المحطمة والثوران والاختراق تأثير زلزلة الأرض. عند الوصول إلى الحد الأقصى من تكدسات تأثير زلزلة الأرض، يتلقى الأعداء ضرر سحر بنسبة من صحتهم القصوى على مدار فترة التأثير.",
        "descEn": "Skarner's Attacks, Shattered Earth, Upheaval, and Impale, apply Quaking. At max stacks of Quaking, enemies take max Health magic damage over its duration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/326e7f2d1d5060f1181e6719d859db739e7d3fdb-256x256.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SHATTERED EARTH/UPHEAVAL",
        "nameAr": "الأرض المحطمة/الثوران",
        "descAr": "يقتلع سكارنر جلمودًا من الأرض يعزز هجماته ويمكن رميه كقذيفة قوية.",
        "descEn": "Skarner rips a boulder from the earth that empowers his attacks and can be thrown as a powerful projectile.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/c37f7109f557ebbb3a51ec897467f429a08491ba-256x256.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SEISMIC BASTION",
        "nameAr": "الحصن الزلزالي",
        "descAr": "يكسب سكارنر درعًا ويحدث زلزالًا تلحق موجاته الارتجاجية ضررًا بالعدو وتبطئه.",
        "descEn": "Skarner gains a shield and creates an earthquake whose shockwave damages and slows foes.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/735d32aee2455bd6537970890ccca2e93620a6f5-256x256.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "IXTAL'S IMPACT",
        "nameAr": "صدمة إشتال",
        "descAr": "يندفع سكارنر إلى الأمام مارًا عبر التضاريس. إذا اصطدم ببطل أو وحش كبير، يخبطه بالحائط التالي ليلحق الضرر به ويصعقه.",
        "descEn": "Skarner charges forward and passes through terrain. If he collides with a champion or large monster, he'll slam them into the next wall he hits to damage and stun them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/fa8ab350919f20376c02f1935fc6c7de47898e91-256x256.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "IMPALE",
        "nameAr": "الاختراق",
        "descAr": "يضرب سكارنر بذيوله لإلحاق الضرر بأبطال العدو وقمعهم. يجر سكارنر الضحايا المقموعين معه أثناء تحركه. إذا أصاب سكارنر بطلًا واحدًا على الأقل، يكسب سرعة حركة. إذا كانت الأرض المحطمة مفعلة، يلقي سكارنر الثوران أولًا.",
        "descEn": "Skarner's tails lash forward to damage and suppress enemy champions. Suppressed victims will be dragged along by Skarner as he moves around. If Skarner hits at least one champion, he gains Move Speed. If Shattered Earth is active, Skarner will first cast Upheaval.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/226a5dbf56591d6b314401b81f8c5b0f085a7423-256x256.png?accountingTag=WR"
      }
    ]
  },
  "Smolder": {
    "wrDiffAr": "في Wild Rift عتبات المهارة 1 عند 25 و100 و175 تكديسة وانتظارها 5.5/5/4.5/4 ثواني وماناها 30 وضررها 45/80/115/150، بينما Q في PC عتباتها 25 و125 و225 وانتظارها 5.5/5/4.5/4/3.5 ثواني وماناها 25 وضررها 60/70/80/90/100. المهارة 2 انتظارها 13/12/11/10 وضررها 65/85/105/125 وانفجارها 10/35/60/85، بينما W في PC انتظارها 14/13/12/11/10 وضررها 60/70/80/90/100 وانفجارها 25/50/75/100/125، والتباطؤ 35% لمدة 1.5 ثانية في اللعبتين. المهارة 3 انتظارها 22/19/16/13 وضرر قذيفتها 15/20/25/30 وقذيفة إضافية كل 65 تكديسة، بينما E في PC انتظارها 24/22/20/18/16 وضررها 10/15/20/25/30 وقذيفة إضافية كل 100 تكديسة، والطيران 1.25 ثانية بسرعة إضافية 75% في اللعبتين. الـUlt انتظاره 80/70/60 وضرره 200/300/400 ومركزه 300/450/600 وعلاجه 100/135/170 وبيتفتح مستوى 5، بينما R في PC انتظاره 120/110/100 وضرره 150/250/350 وعلاجه 100/175/250 وبيتفتح مستوى 6، وتباطؤ المركز 40% لمدة ثانيتين في اللعبتين.",
    "wrDiffEn": "In Wild Rift Skill 1 tiers sit at 25, 100 and 175 stacks with 5.5/5/4.5/4 seconds cooldown, 30 mana and 45/80/115/150 damage, while PC Q tiers sit at 25, 125 and 225 with 5.5/5/4.5/4/3.5 seconds cooldown, 25 mana and 60/70/80/90/100 damage. Skill 2 cooldown is 13/12/11/10 with 65/85/105/125 damage and 10/35/60/85 explosion, while PC W cooldown is 14/13/12/11/10 with 60/70/80/90/100 damage and 25/50/75/100/125 explosion, and the 35% slow for 1.5 seconds matches. Skill 3 cooldown is 22/19/16/13 with 15/20/25/30 bolt damage and an extra bolt every 65 stacks, while PC E cooldown is 24/22/20/18/16 with 10/15/20/25/30 damage and an extra bolt every 100 stacks, and 1.25 seconds flight with 75% bonus speed matches. Ult cooldown is 80/70/60 with 200/300/400 damage, 300/450/600 center and 100/135/170 healing unlocking at level 5, while PC R cooldown is 120/110/100 with 150/250/350 damage and 100/175/250 healing unlocking at level 6, and the 40% center slow for 2 seconds matches.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DRAGON PRACTICE",
        "nameAr": "تدريبات التنين",
        "descAr": "تؤدي إصابة الأبطال بالقدرات وقتل الأعداء باستخدام قدرة النَفَس الحارق الخارق إلى منح تكدس من تأثير تدريبات التنين. تزيد هذه التكدسات من ضرر قدرات سمولدر الأساسية.",
        "descEn": "Hitting champions with abilities and killing enemies with Super Scorcher Breath grants a stack of Dragon Practice. Stacks increase the damage of Smolder’s basic abilities.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/bd99a83f831ff02bb0a43ad9a548aaa921342cdc-512x512.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SUPER SCORCHER BREATH",
        "nameAr": "النَفَس الحارق الخارق",
        "descAr": "ينفث سمولدر النيران على عدو، فيلحق الضرر المادي وضرر السحر على حدٍ سواء. إذا قُتل الهدف، يستعيد سمولدر مانا. كلما كسب المزيد من التكدسات، تصبح هذه القدرة أكثر قوة. تأثير كامن: تكدسات المستوى 1 - تلحق القدرة ضررًا بجميع الأعداء في المنطقة. تكدسات المستوى 2 - تفعّل القدرة انفجارات خلف الهدف. تكدسات المستوى 3 - تحرق القدرة الهدف لإلحاق ضرر حقيقي، مجهزةً على أبطال الأعداء ذوي الصحة المنخفضة.",
        "descEn": "Smolder breathes fire on an enemy, dealing both physical and magic damage. If the target is killed Smolder refunds mana. As he gains more stacks, this ability becomes more powerful. Passive: Level 1 stacks–ability deals damage to all enemies in the area. Level 2 stacks–ability triggers explosions behind the target. Level 3 stacks–abilitiy burns target for true damage, executing low-health enemy champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/99582dd343b2833485c2b9fab1fda6aab6d2c0a6-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ACHOOO!",
        "nameAr": "هاتشووو!",
        "descAr": "يطلق سمولدر عطسة ملتهبة ظريفة تنفجر فور إصابتها لأبطال العدو. تسبب الانفجارات التي تليها في إلحاق كميات أقل من الضرر. تأثير كامن: يلحق الانفجار ضرر سحر إضافي.",
        "descEn": "Smolder lets out an adorable flaming sneeze that explodes when hitting enemy champions. Subsequent explosions deal smaller amounts of damage. Passive: the explosion deals bonus magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/50cba9719ad8cf7d30d5e56f8593fdf3e6f237db-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "FLAP, FLAP, FLAP",
        "nameAr": "خفقات أجنحة التنين",
        "descAr": "يحلق سمولدر متجاهلًا التضاريس ويقصف العدو صاحب الصحة الأقل. أثناء الطيران، يزداد مدى رؤية سمولدر. تأثير كامن: تلحق ضرر سحر إضافي لكل إصابة وتكسب صواعق إضافية.",
        "descEn": "Smolder takes flight ignoring terrain and bombarding the lowest health enemy. In flight Smolder’s vision range is increased. Passive: deal bonus magic damage for each hit and gain extra bolts.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/9a4d780c2faa097cad4b3f6779655390df9b3d44-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "MMOOOMMMM!",
        "nameAr": "مامااااااا!",
        "descAr": "يستدعي سمولدر والدته لتنفث النيران من الأعلى، فتلحق ضررًا إضافيًا وتبطئ الأعداء وسط نيرانها. عندما تصيب النيران سمولدر نفسه، فإنه يكسب صحة.",
        "descEn": "Smolder calls his mom to breathe fire from above, dealing extra damage and slowing enemies in the center of her fire. Getting hit by the fire himself, Smolder gains health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/883c0867e6183e90565b1b8e251843b390981ddb-512x512.png?accountingTag=WR"
      }
    ]
  },
  "Sona": {
    "wrDiffAr": "في Wild Rift مفيش Accelerando ولا ألوان Power Chord؛ انتظار المهارات الأساسية بيقل 2% لحد 20% بالمستوى، والضربة المشحونة بعد 3 مهارات بتضرر 20 - 160 (+15% AP) وبتصعق 0.5 ثانية ومبتتصرفش على المينيونز، بينما PC فيها أزرق وأخضر وبنفسجي و120 تكديسة. المهارة 1 انتظارها 8 ثواني وماناها 60 / 65 / 70 / 75 وضررها 40 / 80 / 120 / 160، بينما Q في PC ماناها 50 / 55 / 60 / 65 / 70 وضررها 50 / 85 / 120 / 155 / 190. المهارة 2 علاجها 35 / 50 / 65 / 80 ودرعها 25 / 50 / 75 / 100 لمدة 3 ثواني، بينما W في PC علاجها 30 / 45 / 60 / 75 / 90 ودرعها 25 / 45 / 65 / 85 / 105 لمدة 1.5 ثانية. المهارة 3 سرعة ليك 15 / 16 / 17 / 18% وللحلفاء 10 / 11 / 12 / 13% لمدة 5 ثواني وماناها 80، بينما E في PC سرعة ليك 20% لحد 7 ثواني وللحلفاء 10 / 12 / 14 / 16 / 18% لمدة 3 ثواني وماناها 65. الـUlt وتر بطيء بيقعد 3.75 ثانية ونبضاته 35 / 60 / 85 وتباطؤه 25 / 30 / 35% وصعقه ثانية وهالاته بتتقوى 20% لمدة 20 ثانية وانتظاره 80 / 75 / 70 وبيتفتح مستوى 5، بينما R في PC موجة فورية بضرر 150 / 250 / 350 وصعق 1.5 ثانية وانتظارها 140 / 120 / 100 وبتتفتح مستوى 6.",
    "wrDiffEn": "In Wild Rift there is no Accelerando and no Power Chord colours; basic cooldowns are reduced by 2% to 20% by level, and the empowered attack after 3 abilities deals 20 - 160 (+15% AP) and stuns for 0.5 seconds without being spent on minions, while PC has blue, green and purple chords and 120 stacks. Skill 1 cooldown is 8 seconds with 60 / 65 / 70 / 75 mana and 40 / 80 / 120 / 160 damage, while PC Q costs 50 / 55 / 60 / 65 / 70 mana and deals 50 / 85 / 120 / 155 / 190. Skill 2 heals 35 / 50 / 65 / 80 with a 25 / 50 / 75 / 100 shield for 3 seconds, while PC W heals 30 / 45 / 60 / 75 / 90 with a 25 / 45 / 65 / 85 / 105 shield for 1.5 seconds. Skill 3 gives you 15 / 16 / 17 / 18% and allies 10 / 11 / 12 / 13% move speed for 5 seconds costing 80 mana, while PC E gives you 20% for up to 7 seconds and allies 10 / 12 / 14 / 16 / 18% for 3 seconds costing 65 mana. Ult is a slow chord lasting 3.75 seconds with 35 / 60 / 85 pulses, 25 / 30 / 35% slow, a 1 second stun and 20% stronger auras for 20 seconds on an 80 / 75 / 70 cooldown unlocking at level 5, while PC R is an instant wave dealing 150 / 250 / 350 with a 1.5 seconds stun on a 140 / 120 / 100 cooldown unlocking at level 6.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Power Chord",
        "nameAr": "وتر القوة",
        "descAr": "بعد إلقاء 3 تعويذات، يلحق هجوم سونا التالي ضرر سحر إضافيًا ويصعق الهدف.",
        "descEn": "After 3 spell casts, Sona's next attack will deal bonus magic damage and stun the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/7e52dfb8a130ad06948717decbafa02599686979-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Hymn of Valor",
        "nameAr": "نشيد البسالة",
        "descAr": "تعزف سونا نشيد البسالة، فترسل صواعق صوتية، وتلحق ضرر السحر باثنين من الأعداء في الجوار، وتعطى الأولوية للأبطال والوحوش. وتكسب سونا هالة مؤقتة تمنح الحلفاء الموسومين في المنطقة ضررًا إضافيًا عند هجومهم التالي على الأعداء.",
        "descEn": "Sona plays the Hymn of Valor, sends out bolts of sound, dealing magic damage to two nearby enemies, prioritizing champions and monsters. Sona gains a temporary aura that grants allies tagged by the zone bonus damage on their next attack against enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/738af7b5914e01e554545c8492d9c7a9cc20f19e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Aria of Perseverance",
        "nameAr": "لحن المثابرة",
        "descAr": "تعزف سونا لحن المثابرة، فترسل نغمات حامية، مما يعالج سونا وأحد حلفائها المصابين في الجوار. وتكسب سونا هالة مؤقتة تمنح الحلفاء الموسومين في المنطقة درعًا مؤقتًا.",
        "descEn": "Sona plays the Aria of Perseverance, sending out protective melodies, healing Sona and a nearby wounded ally. Sona gains a temporary aura that grants allies tagged by the zone a temporary shield.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/567b420b26e3b99c32b7601f71b75833c113be65-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Song of Celerity",
        "nameAr": "ترنيمة السرعة",
        "descAr": "تعزف سونا ترنيمة السرعة، فتمنح الحلفاء المجاورين سرعة الحركة. وتكسب سونا هالة مؤقتة تمنح أبطال الحلفاء الموسومين في المنطقة سرعة حركة إضافية.",
        "descEn": "Sona plays the Song of Celerity, granting nearby allies bonus Movement Speed. Sona gains a temporary aura that grants allied champions tagged by the zone bonus Movement Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/021f6518254f8c65902a506128f916170a35b09c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Crescendo",
        "nameAr": "نغمة تصاعدية",
        "descAr": "تأثير كامن: تُعزز قوة هالة سونا، ما يمنح المزيد من التعزيزات. ينطلق وتر القدرة الخارقة لدى سونا ببطء نحو نقطة الهدف، فيلحق الضرر على طول الطريق. يتم صعق كل عدو يُصاب للمرة الأولى.",
        "descEn": "Passive: Sona’s halo strengthens, providing higher buffs. Sona’s ultimate chord advances slowly to the target point, dealing damage on its way. Every enemy hit for the first time is stunned.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/bd3c54c2e782f14be6fa8d2240fca3158966c4da-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Soraka": {
    "wrDiffAr": "في Wild Rift الباسيف سرعته 100% ناحية حليف تحت 35% صحة، بينما PC سرعته 90% والعتبة تحت 40% وفي مدى 2500. المهارة 1 ضررها 60 / 110 / 160 / 210 (+40% AP) وتباطؤها 30% لمدة ثانيتين وعلاج Rejuvenation بتاعها 60 / 90 / 120 / 150 (+45% AP) على 2.5 ثانية وبيقلل انتظار المهارة 2 ثانيتين، وبعد علاج حلفاء 3 مرات النجمة الجاية أكبر وضررها 140%، وانتظارها 7 / 6 / 5 / 4 ثواني وماناها 45 / 50 / 55 / 60، بينما Q في PC ضررها 85 / 120 / 155 / 190 / 225 (+35% AP) وتباطؤها 30% لمدة 1.5 ثانية وعلاجها 60 / 75 / 90 / 105 / 120 (+30% AP) وانتظارها 8 / 7 / 6 / 5 / 4 ثواني وماناها 45 / 50 / 55 / 60 / 65. المهارة 2 علاجها 50 / 80 / 110 / 140 (+55% AP) والزائد درع بسقف 50 / 85 / 120 / 155 ومن غير خصم من صحة سوراكا ومفيش نقل Rejuvenation، وانتظارها 7 / 6 / 5 / 4 ثواني وماناها 55 / 60 / 65 / 70، بينما W في PC علاجها 90 / 110 / 130 / 150 / 170 (+50% AP) وبتخصم 10% من صحتها القصوى وبتقل التكلفة مع Rejuvenation وبتنقله للحليف وانتظارها 6 / 5 / 4 / 3 / 2 ثانية وماناها 40 / 45 / 50 / 55 / 60. المهارة 3 ضررها 70 / 120 / 170 / 220 (+40% AP) مرتين وصمتها 1.5 ثانية وروتها 1.25 / 1.5 / 1.75 / 2 ثانية وانتظارها 20 / 18 / 16 / 14 ثانية وماناها 70، بينما E في PC ضررها 70 / 95 / 120 / 145 / 170 (+40% AP) مرتين وروتها 1 / 1.25 / 1.5 / 1.75 / 2 ثانية وانتظارها 20 / 19 / 18 / 17 / 16 ثانية وماناها 70 / 75 / 80 / 85 / 90. الـUlt علاجها 130 / 200 / 270 (+45% AP) وزيادة 50% تحت 35% وانتظارها 85 / 80 / 75 ثانية وبتتفتح مستوى 5 و9 و13، بينما R في PC علاجها 150 / 250 / 350 (+50% AP) وزيادة 50% تحت 40% وانتظارها 150 / 135 / 120 ثانية وبتتفتح مستوى 6 و11 و16.",
    "wrDiffEn": "In Wild Rift the passive gives 100% move speed toward an ally below 35% health, while PC gives 90% with a below 40% threshold within 2500 range. Skill 1 deals 60 / 110 / 160 / 210 (+40% AP) with a 30% slow for 2 seconds, Rejuvenation healing 60 / 90 / 120 / 150 (+45% AP) over 2.5 seconds and a 2 seconds Skill 2 cooldown cut, and after healing allies 3 times the next star is bigger and deals 140% damage, on a 7 / 6 / 5 / 4 seconds cooldown costing 45 / 50 / 55 / 60 mana, while PC Q deals 85 / 120 / 155 / 190 / 225 (+35% AP) with a 30% slow for 1.5 seconds, healing 60 / 75 / 90 / 105 / 120 (+30% AP) on an 8 / 7 / 6 / 5 / 4 seconds cooldown costing 45 / 50 / 55 / 60 / 65 mana. Skill 2 heals 50 / 80 / 110 / 140 (+55% AP) with excess becoming a shield capped at 50 / 85 / 120 / 155, costs Soraka no health and does not pass Rejuvenation, on a 7 / 6 / 5 / 4 seconds cooldown costing 55 / 60 / 65 / 70 mana, while PC W heals 90 / 110 / 130 / 150 / 170 (+50% AP), costs 10% of her maximum health reduced by Rejuvenation which it passes to the ally, on a 6 / 5 / 4 / 3 / 2 seconds cooldown costing 40 / 45 / 50 / 55 / 60 mana. Skill 3 deals 70 / 120 / 170 / 220 (+40% AP) twice with a 1.5 seconds silence and 1.25 / 1.5 / 1.75 / 2 seconds root on a 20 / 18 / 16 / 14 seconds cooldown costing 70 mana, while PC E deals 70 / 95 / 120 / 145 / 170 (+40% AP) twice with a 1 / 1.25 / 1.5 / 1.75 / 2 seconds root on a 20 / 19 / 18 / 17 / 16 seconds cooldown costing 70 / 75 / 80 / 85 / 90 mana. Ult heals 130 / 200 / 270 (+45% AP) with 50% more below 35% on an 85 / 80 / 75 seconds cooldown unlocking at levels 5, 9 and 13, while PC R heals 150 / 250 / 350 (+50% AP) with 50% more below 40% on a 150 / 135 / 120 seconds cooldown unlocking at levels 6, 11 and 16.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Salvation",
        "nameAr": "خلاص",
        "descAr": "تركض سوراكا بسرعة أكبر باتجاه الحلفاء منخفضي الصحة في الجوار.",
        "descEn": "Soraka runs faster towards nearby low health allies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/177f8d1678cf430025cc36cd98d74cffe1530aed-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Starcall",
        "nameAr": "نداء النجوم",
        "descAr": "تسقط نجمة من السماء على الموقع المستهدف، فتلحق ضرر سحر وتبطئ الأعداء. إذا أصيب بطل معادٍ بتأثير نداء النجوم، تتجدد حيوية سوراكا وتستعيد الصحة. بعد علاج 3 أبطال حلفاء، يتم تعزيز الإلقاء التالي لقدرة نداء النجوم وتلحق المزيد من الضرر في منطقة أكبر.",
        "descEn": "A star falls from the sky at the target location dealing magic damage and slowing enemies. If an enemy champion is hit by Starcall, Soraka is rejuvenated and recovers Health. After healing 3 ally champions, her next Starcall is empowered and deals more damage in a larger area.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e15465e241c4a66ecb541b9b8d539eb13b5fc3b7-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Astral Infusion",
        "nameAr": "تسريب نجمي",
        "descAr": "تعالج سوراكا بطلًا حليفًا، ويتحول العلاج الزائد إلى درع.",
        "descEn": "Soraka heals a friendly champion. Excess healing is converted into a shield.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/ea8b1be4f96c8f44d68d4716f75361a3fc4d8146-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Equinox",
        "nameAr": "الاعتدال الفصلي",
        "descAr": "تنشئ منطقة يتم إسكات كل الأعداء وإلحاق الضرر بهم داخلها. وعندما تزول المنطقة، يتم تثبيت كل الأعداء الذين ما زالوا في داخلها.",
        "descEn": "Creates a zone at a location that damages and silences all enemies inside. When the zone expires, all enemies still inside are rooted.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c5173986c29fbcde347ed89cec6e73a28169df13-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Wish",
        "nameAr": "الأمنية",
        "descAr": "تملأ سوراكا حلفاءها بالأمل، فتستعيد الصحة بشكل فوري لنفسها ولكل الأبطال الأصدقاء.",
        "descEn": "Soraka fills her allies with hope, instantly restoring health to herself and all friendly champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/26f95883b00046f25f10bf5ba813285a8ab2cc85-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Swain": {
    "wrDiffAr": "في وايلد ريفت: المهارة 2 ضررها بيزيد 50% على المثبّت ومداها 1500 بس، والمهارة 3 بتضرر رايح جاي وانتظارها 10 ثواني ثابت، والـ Ult انتظاره 75 / 65 / 55 وDemonflare بيتجدد كل 6 ثواني، وعلاج الجزء 4.5 / 5 / 5.5 / 6% و16 صحة قصوى، عكس PC.",
    "wrDiffEn": "Wild Rift difference: Skill 2 deals 50% bonus damage to immobilised targets at only 1500 range, Skill 3 damages both ways on a flat 10 seconds cooldown, Ult cooldown is 75 / 65 / 55 with Demonflare refreshing every 6 seconds, and fragments heal 4.5 / 5 / 5.5 / 6% for 16 maximum health, unlike PC.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Ravenous Flock",
        "nameAr": "السرب المفترس",
        "descAr": "تجمع غربان سواين أجزاء الروح التي تعالجه وتزيد صحته القصوى بشكل دائم وتتزايد قوتها مع قوة القدرة.",
        "descEn": "Swain's ravens collect Soul Fragments that heal him and permanently increase his maximum health and scaling with Ability Power.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/eb1adbdc116bb9eb9ca089219aafc43ea6af0726-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Death's Hand",
        "nameAr": "يد الموت",
        "descAr": "يطلق سواين عدة سهام من الطاقة الملعونة التي تخترق الأعداء. يتلقى الأعداء المصابون المزيد من الضرر لكل سهم يصيبهم.",
        "descEn": "Swain unleashes several bolts of eldritch power that pierce through enemies. Enemies hit take more damage for each bolt they are struck by.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/fa98600b9fb687b3eda3643ebb0e61dd1bb1d43a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Vision of Empire",
        "nameAr": "الرؤية الإمبراطورية",
        "descAr": "يفتح سواين عينًا شيطانية تلحق الضرر بالأعداء وتبطئهم. يتم كشف الأبطال المصابين بها، كما تمنح سواين جزءًا من الروح.",
        "descEn": "Swain opens a demon eye that deals damage and slows enemies. Champions hit are revealed and also grant Swain a Soul Fragment.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6f9b9d97a51c8ed732056e3244826652da55703f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Nevermove",
        "nameAr": "الحركة ممنوعة",
        "descAr": "يطلق سواين موجة من القوة الشيطانية إلى الأمام. ثم تعود إلى سواين وتثبت الأعداء الذين تصيبهم. يمكن لسواين بعد ذلك اختيار سحب الأبطال المثبتين نحوه.",
        "descEn": "Swain launches a wave of demonic power forward. It then returns to Swain and roots enemies it hits. Swain can then choose to pull all rooted champions closer.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f8f19abf5115d2913230cc4d5a2063dfa995b0d8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Demonic Ascension",
        "nameAr": "الارتقاء الشيطاني",
        "descAr": "يتحول سواين إلى هيئة شيطانية، ويستنزف الصحة من أبطال العدو والأتباع والوحوش المحايدة في الجوار. يستطيع سواين إلقاء وهج الشيطان لتدمير الأعداء القريبين عدة مرات وإبطائهم باستخدام وهج من نار الروح. تبقى هذه الهيئة لفترة غير محدودة طالما أن سواين يستنزف الصحة من أبطال العدو.",
        "descEn": "Swain transforms into a demon and drains health from nearby enemy champions, minions, and neutral monsters. Swain can cast Demonflare to decimate multiple times and slow nearby enemies with a nova of soulfire. This form is indefinite as long as Swain drains enemy champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/abb38b0db16286903e4b12742d95e6698339c93d-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Sylas": {
    "wrDiffAr": "في Wild Rift مهاراته 1 و2 و3 وUlt: المهارة 1 انفجارها على المينيونز 35% وتباطؤها 20 لحد 35%، والمهارة 2 علاجها 30 لحد 120 وبيكبر 6.5% من الصحة الإضافية، وإعادة المهارة 3 بتصعق 0.5 ثانية ثم ترفع 0.5 ثانية، والـ Ult بيتفتح مستوى 5 وسرقته بتفضل معاك ونفس البطل مقفول 200% وبحد أدنى 40 ثانية.",
    "wrDiffEn": "In Wild Rift his skills are 1, 2, 3 and Ult: Skill 1 explosion deals 35% to minions with a 20 to 35% slow, Skill 2 heals 30 to 120 scaling with 6.5% bonus health, the Skill 3 recast stuns 0.5 seconds then knocks up 0.5 seconds, and Ult unlocks at level 5 with the steal held and the same champion locked for 200%, minimum 40 seconds.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "PETRICITE BURST",
        "nameAr": "الدفقة المتحجرة",
        "descAr": "بعد استخدام قدرة، يخزن سايلاس شحنة، مع إمكانية تكدس حتى ثلاث. تستهلك هجمات سايلاس الأساسية شحنة، فيضرب بسلاسله ويلحق ضرر سحر إضافيًا بالأعداء المصابين. إذا كان لدى سايلاس شحنة واحدة على الأقل، يكسب سرعة هجوم.",
        "descEn": "After using an ability, Sylas stores a charge, stacking up to three. Sylas’ basic attacks expend a charge, whirling his chains and dealing bonus magic damage to enemies hit. If Sylas has at least one charge, he gains attack speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/f9fe3f8b98bde4f52a1c713055681ba175d58a5c-512x512.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "CHAIN LASH",
        "nameAr": "لسعة السلاسل",
        "descAr": "يجلد سايلاس بسلاسله، فيلحق الضرر بالأعداء ويبطئهم. بعد فترة وجيزة، تنفجر الطاقة من نقطة تقاطع السلاسل فتلحق ضرر سحر.",
        "descEn": "Sylas lashes out with his chains, dealing damage and slowing enemies. After a delay, energy explodes from the chains’ intersection point, dealing magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/1c617c652a581ec99405240226ca677467b6cb5d-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "KINGSLAYER",
        "nameAr": "قاتل الملوك",
        "descAr": "يندفع سايلاس نحو أحد الأعداء بقوة سحرية، فيلحق ضرر سحر ويعالج نفسه أمام أبطال العدو.",
        "descEn": "Sylas lunges at an enemy with magical force, dealing magic damage and healing himself against enemy champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/e5f020d67d7861a00eb7146673a858d05c2bae93-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "ABSCOND/ABDUCT",
        "nameAr": "الفرار / الاختطاف",
        "descAr": "يندفع سايلاس إلى موقع معين ويستعد لإعادة إلقاء القدرة. يستطيع إعادة إلقاء القدرة، فيرمي سلاسله ويسحب نفسه نحو أول عدو تصيبه ويلحق به الضرر.",
        "descEn": "Sylas dashes to a location and prepares a recast. He can recast the ability, throwing his chains out, pulling himself to the first enemy hit, and dealing damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/2c965de8330fe73c80088eec10762fcf121ab8a9-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "HIJACK",
        "nameAr": "السرقة",
        "descAr": "يسرق سايلاس القدرة الخارقة لبطل معادٍ، ويصبح قادرًا على استخدامها بحرية.",
        "descEn": "Sylas hijacks an enemy champion, stealing their ultimate ability to use freely.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/2539d88abcace84ef274d79c15dd660b7af491c2-512x512.png?accountingTag=WR"
      }
    ]
  },
  "Syndra": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "TRANSCENDENT",
        "nameAr": "متسامي",
        "descAr": "تجمع سيندرا شظايا الغضب عبر إلحاق ضرر القدرات بالأعداء وكلما قامت بترقية مستوى قدرة. يمكن استخدام شظايا الغضب لترقية قدراتها وزيادة قوة القدرة.",
        "descEn": "Syndra collects Splinters of Wrath by dealing ability damage to enemies and every time she levels up an ability. Splinters of Wrath can be used to upgrade her abilities and increase ability power.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/8b3a11545161e2ed512ceba4a52eb8f69fb896f7-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "DARK SPHERE",
        "nameAr": "الكرة المظلمة",
        "descAr": "تستحضر سيندرا كرة مظلمة تلحق ضرر السحر في المكان الذي تظهر فيه. تبقى الكرة ويمكن التحكم بها بواسطة قواها الأخرى. ترقية: تكسب سيندرا شحنة إضافية من الكرة المظلمة.",
        "descEn": "Syndra conjures a Dark Sphere that deals magic damage where it appears. The sphere remains and can be manipulated by her other powers. Upgrade: Syndra gains an additional charge of Dark Sphere.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/22dab9b1867c6edb83ce9fb90e8b8cd7b1a8c143-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "FORCE OF WILL",
        "nameAr": "قوة الإرادة",
        "descAr": "تقذف سيندرا أقرب كرة مظلمة نحو موقع مستهدف، مما يلحق ضرر السحر ويبطئ من سرعة حركة الأعداء داخل المنطقة. ترقية: تلحق سيندرا ضررًا حقيقيًا إضافيًا.",
        "descEn": "Syndra hurls the nearest Dark Sphere at a target location, dealing magic damage and slowing the Move Speed of enemies within the area. Upgrade: Syndra deals bonus true damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/7070806481d30c8cf36741229fac0690c64e943e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SCATTER THE WEAK",
        "nameAr": "تفريق الضعفاء",
        "descAr": "ترسل سيندرا موجة من القوة، فتلحق ضرر السحر وتطيح بالأعداء والكرات المظلمة للخلف. يخضع الأعداء الذين تصيبهم الكرات المظلمة لتأثير الصعق ويتلقون ضررًا إضافيًا. ترقية: تزيد سيندرا من مدى موجة القوة.",
        "descEn": "Syndra sends out a wave of force, dealing magic damage and knocking back enemies and Dark Spheres. Enemies hit by Dark Spheres are stunned and take additional damage. Upgrade: Syndra increases the range of the wave of force.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/8ab5d7bb180d146fef2526fd5a218f6e8684e7f0-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "UNLEASHED POWER",
        "nameAr": "القوة المنفلتة",
        "descAr": "تطلق سيندرا الكرات المظلمة التي تدور حولها وأي كرة قريبة نحو بطل عدو، مما يلحق ضرر السحر عن كل كرة. ترقية: تُجهز الكرات المظلمة على الأعداء ذوي الصحة المنخفضة. عند قتل عدو، تنفجر الكرات في المكان وتلحق الضرر بأبطال العدو القريبين.",
        "descEn": "Syndra launches the Dark Spheres orbiting her and any nearby at an enemy champion, dealing magic damage for each Sphere. Upgrade: The Dark Spheres execute enemies with low Health. When killing an enemy, the Spheres will explode on the spot and deal damage to nearby enemy champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/6ce0878fccf8b84daef332d8f9f85bdbf2d11134-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Taliyah": {
    "wrDiffAr": "في Wild Rift مهاراتها 1 و2 و3 وUlt: الباسيف سرعته 5 لحد 35% جنب الحيطان، والمهارة 1 انتظارها 6 لحد 3 ثواني وصخرتها الثقيلة بتباطؤ 25 لحد 40% وانتظارها أقل 30% على الأرض المشغولة، والمهارة 3 انتظارها 13 ثانية وتباطؤها 20% لمدة 0.5 ثانية وانفجاراتها لحد 5، والـ Ult بيتفتح مستوى 5 وانتظاره 100 لحد 80 ثانية وحيطته 4 ثواني.",
    "wrDiffEn": "In Wild Rift her skills are 1, 2, 3 and Ult: passive speed is 5 to 35% near walls, Skill 1 cooldown is 6 to 3 seconds with a 25 to 40% boulder slow and 30% less cooldown on Worked Ground, Skill 3 cooldown is 13 seconds with a 20% slow for 0.5 seconds and up to 5 detonations, and Ult unlocks at level 5 with 100 to 80 seconds cooldown and a 4 second wall.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ROCK SURFING",
        "nameAr": "التزلج على الصخور",
        "descAr": "حين تكون تاليا خارج القتال، تكسب سرعة حركة قرب الجدران.",
        "descEn": "When not in combat, Taliyah gains Move Speed near walls.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/2aa6cbe71e60bc3cf879f21f9ce1f24be5cc3f5f-128x128.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "THREADED VOLLEY",
        "nameAr": "الوابل اللولبي",
        "descAr": "تقذف تاليا وابلًا من الصخور في اتجاه مستهدف، فتلحق كل صخرة ضرر سحر بأول عدوٍ مصاب وتنشئ محجرًا في المنطقة حوله. إذا ألقت تاليا الوابل اللولبي في محجر، تستهلك الأرض لرمي جلمودٍ أقوى يلحق الضرر بالأعداء ويبطئهم.",
        "descEn": "Taliyah throws a volley of rocks in a target direction, each rock dealing magic damage to the first enemy hit and creating a quarry in the area around them. If Taliyah casts Threaded Volley in a quarry, she consumes the ground to throw a stronger boulder that damages and slows enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/ca4e1f0f2480b17723ca84014626fd3de5eb30b6-128x128.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SEISMIC SHOVE",
        "nameAr": "الدفعة الزلزالية",
        "descAr": "تجعل تاليا مساحة من الأرض تنبثق، وترمي بالأعداء الموجودين فيها في الاتجاه الذي تختاره.",
        "descEn": "Taliyah causes an area of ground to erupt and throws enemies within it in a direction of her choosing.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/bdb0ed908613d0ad12113fee39f96aeb414477e0-128x128.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "UNRAVELED EARTH",
        "nameAr": "الأرض المفككة",
        "descAr": "تنشئ تاليا حقل ألغام بتأثير إبطاء. إذا اندفع الأعداء عبره أو تمت الإطاحة بهم من خلاله، تنفجر الألغام، مما يلحق الضرر بهم ويبطئهم.",
        "descEn": "Taliyah creates a slowing minefield. If enemies dash through it or are knocked through it, the mines explode, damaging and slowing them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/e89929c23626fe4d0f46d3a91e384770407cd262-128x128.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "WEAVER'S WALL",
        "nameAr": "جدار النسّاجة",
        "descAr": "تستدعي تاليا جدارًا ضخمًا. إذا ألقت القدرة مجددًا مباشرةً، تقف عليه وتتزلج على طوله. يطيح الجدار بالأعداء إلى الخلف. عند تشكّله بالكامل، تستطيع تاليا الإلقاء مجددًا لتدميره مبكرًا.",
        "descEn": "Taliyah summons a massive wall. If she immediately casts it again, she steps on and surfs along it. The wall knocks back enemies. Once it’s fully formed, Taliyah can cast again to destroy it early.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/69fd6704e3575f30acbde478f5d531d2da38fb43-128x128.png?accountingTag=WR"
      }
    ]
  },
  "Talon": {
    "wrDiffAr": "في Wild Rift مهاراته 1 و2 و3 وUlt: الباسيف نزيفه 100 لحد 300 و90% على الوحوش وسرعة 50% لو بطل مات وهو بينزف، والمهارة 1 انتظارها 7 لحد 5.5 ثواني وقتلها بيعالج 35 لحد 70 وبيقلل الانتظار 65% وسرعة نطتها بتزيد مع اختراق الدروع، والمهارة 2 راجعتها بتباطؤ 40 لحد 55% و80% على الوحوش، والمهارة 3 حيطةها بتقفل 135 لحد 60 ثانية، والـ Ult بيتفتح مستوى 5 وانتظاره 65 لحد 45 ثانية وإعادة إلقائه بعد ثانية بتجمع الشفرات.",
    "wrDiffEn": "In Wild Rift his skills are 1, 2, 3 and Ult: passive bleed is 100 to 300 at 90% against monsters with 50% move speed if a champion dies bleeding, Skill 1 cooldown is 7 to 5.5 seconds with a kill healing 35 to 70 and cutting cooldown by 65% and dash speed scaling with armor penetration, Skill 2 return slows 40 to 55% at 80% against monsters, Skill 3 wall locks 135 to 60 seconds, and Ult unlocks at level 5 with 65 to 45 seconds cooldown and a recast after 1 second converging the blades.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "BLADE'S END",
        "nameAr": "نهاية النصل",
        "descAr": "تجرح تعويذات تالون الأبطال والوحوش الكبيرة، وهي قابلة للتكدس حتى 3 مرات. عندما يهاجم تالون بطلًا بـ 3 تكدسات من الجروح، ينزف متلقيًا ضررًا كبيرًا بمرور الوقت.",
        "descEn": "Talon's spells Wound champions and large monsters, stacking up to 3 times. When Talon attacks a champion with 3 stacks of Wound, they bleed for heavy damage over time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8f6773f770de4b73bb319ef6aba99080bed479f2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "NOXIAN DIPLOMACY",
        "nameAr": "دبلوماسية نوكسوس",
        "descAr": "يطعن تالون الوحدة المستهدفة. إن كانت ضمن مدى القتال القريب، يلحق هذا الهجوم ضررًا حرجًا. وإن كانت خارج مدى القتال القريب، يثب تالون نحو هدفه قبل طعنه. يستعيد تالون بعض الصحة وفترة التبريد إن قتل الهدف بهذه القدرة.",
        "descEn": "Talon stabs the target unit. If they are within melee range, this attack deals critical damage. If they are outside melee range, Talon will leap at his target before stabbing them. Talon refunds some health and cooldown if this ability kills the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/63b8e93ffe5ce66cc11d03b7b97c8f2b44541b4d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "RAKE",
        "nameAr": "كنس",
        "descAr": "يرسل تالون وابلًا من الخناجر التي تعود إليه بعد ذلك، حيث تلحق الضرر المادي كلما مرت بعدو. تلحق النصال العائدة ضررًا إضافيًا، كما تبطئ الوحدات المصابة.",
        "descEn": "Talon sends out a volley of daggers that then return back to him, dealing physical damage every time it passes through an enemy. The returning blades deal bonus damage and slow units hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d5e5bf17767be08f54f37ba64585c7721575617e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "ASSASSIN'S PATH",
        "nameAr": "درب القاتل",
        "descAr": "يقفز تالون عبر أي تضاريس أو بناء، مع حد أقصى للمسافة. تمتلك هذه القدرة فترة تبريد منخفضة، ولكنها تضع التضاريس المستخدمة ضمن فترة تبريد طويلة.",
        "descEn": "Talon vaults over any terrain or structure, up to a max distance. This ability has a low cooldown, but puts the used terrain on a long cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/208ed82bb7ef98fc51416bcf6dfa478961cc479e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "SHADOW ASSAULT",
        "nameAr": "هجوم الشبح",
        "descAr": "ينثر تالون حلقة من النصال ويصبح غير مرئي بينما يكسب سرعة حركة إضافية. عندما يبرز تالون من طور غير المرئي، تلتقي النصال في اتجاه موقعه. كلما تحركت النصال، تلحق قدرة هجوم الشبح ضررًا ماديًا بالأعداء المصابين بنصل واحد على الأقل.",
        "descEn": "Talon disperses a ring of blades and becomes Invisible while gaining additional Move Speed. When Talon emerges from Invisibility, the blades converge on his location. Each time the blades move, Shadow Assault deals physical damage to enemies hit by at least one blade.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/1b7bf6e1615eb09d9cb7494a8ed3101b6ff577ba-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Teemo": {
    "wrDiffAr": "في وايلد ريفت: سموم Toxic Shot بقت Passive، والمهارة (2) Move Quick فيها تدحرج قصير، والمهارة (3) Guerrilla Warfare تمويه (Camouflage) نشط في أي مكان!",
    "wrDiffEn": "Wild Rift difference: Toxic Shot is his Passive, skill (2) Move Quick has a short roll, and skill (3) Guerrilla Warfare is an active Camouflage anywhere!",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "TOXIC SHOT",
        "nameAr": "الرمية السامة",
        "descAr": "تلحق هجمات تيمو ضرر سحر إضافي بمرور الوقت.",
        "descEn": "Teemo's attacks deal bonus magic damage over time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/84a469fb026b7b30437f75dd2d29c09293edc245-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BLINDING DART",
        "nameAr": "سهم العمى",
        "descAr": "يطلق تيمو سهمًا يعمي هدفه، فيجعل هجماته غير قادرة على إلحاق أي ضرر لفترة وجيزة.",
        "descEn": "Teemo fires a dart that blinds its target, causing its attacks to deal no damage for a brief period.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/eb3e64721db4e2771ccab36f20e6c5f7fa545cc2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "MOVE QUICK",
        "nameAr": "تحرك بسرعة",
        "descAr": "يهرول تيمو في الأرجاء، فيزيد بشكل كامن سرعة حركته إلى أن يتعرض إلى إصابة بطل أو برج حماية معاد. ويؤدي تفعيل قدرة \"تحرك سريع\" إلى جعل تيمو يتدحرج إلى الأمام لمسافة قصيرة، حيث تتسارع حركته لبضعة ثوانٍ. خلال تلك الفترة، تتضاعف سرعة تأثير \"تحرك سريع\" الكامن، ولا يمكن إزالتها لدى تلقي الضرر.",
        "descEn": "Teemo scampers around, passively increasing his Movement Speed until he is struck by an enemy champion or turret. Activating Move Quick causes Teemo to roll forward a short distance, sprinting for a few seconds. During this time, Move Quick's passive speed is doubled, and cannot be removed by damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/ea2cb35a418c5338e656f9c3f97e186b58a4830e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "GUERILLA WARFARE",
        "nameAr": "حرب العصابات",
        "descAr": "بعد فترة، يصبح تيمو مموهًا، ولا تكون رؤيته ممكنة ما لم يكن قريبًا من بطل أو برج حماية معادٍ. وبعد الخروج من طور التمويه، يكسب تيمو سرعة الهجوم.",
        "descEn": "After a delay, Teemo becomes camouflaged, unable to be seen unless near an enemy champion or turret. After exiting camouflage, Teemo gains Attack Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f32ffd6ca3b6f869ef7abf1e52d98336295d300e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "NOXIOUS TRAP",
        "nameAr": "فخ نوكسوس",
        "descAr": "يرمي تيمو فخًا مسمومًا متفجرًا باستخدام أحد الفطور المخزنة في جعبته. فإن خطا أحد الأعداء فوق الفخ، فهو يحرر بركة سامة، مما يبطئ الأعداء ويلحق الضرر بهم مع مرور الوقت. وإن رمى تيمو بفطر على فطر آخر، فهو يرتد عنه، فيكسب مدى إضافيًا.",
        "descEn": "Teemo throws an explosive poisonous trap using one of the mushrooms stored in his pack. If an enemy steps on the trap, it will release a poisonous puddle, slowing enemies and damaging them over time. If Teemo throws a mushroom onto another mushroom it will bounce, gaining additional range.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/86013087251c458e056b1eaeb21c1beda539873c-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Thresh": {
    "wrDiffAr": "في Wild Rift الروح بتدي 2 Armor و2 AP بينما PC بتدي 1 و1. المهارة 1 ضررها 100 / 160 / 220 / 280 (+80% AP) وانتظارها 18 / 15 / 12 / 9 ثواني، بينما Q في PC ضررها 100 / 150 / 200 / 250 / 300 (+90% AP) وانتظارها 19 / 16.5 / 14 / 11.5 / 9 ثواني. درع المهارة 2 هو 50 / 90 / 130 / 170 (+2 لكل روح) بينما W في PC درعها 50 / 70 / 90 / 110 / 130. المهارة 3 بتتكبر الأول وضررها 75 / 115 / 155 / 195 (+60% AP) وشحنتها بتكمل في 6 ثواني، بينما E في PC بتتكبر تانية وشحنتها 10 ثواني. Ult حوائطها 4 ثواني وضررها 250 / 400 / 550 وانتظارها 85 / 80 / 75 ثانية وبتتفتح عند 5 و9 و13، بينما R في PC حوائطها 5 ثواني وضررها 200 / 350 / 500 وانتظارها 120 / 100 / 80 ثانية.",
    "wrDiffEn": "In Wild Rift a Soul grants 2 Armor and 2 AP while PC grants 1 and 1. Skill 1 deals 100 / 160 / 220 / 280 (+80% AP) on an 18 / 15 / 12 / 9 second cooldown, while PC Q deals 100 / 150 / 200 / 250 / 300 (+90% AP) on 19 / 16.5 / 14 / 11.5 / 9 seconds. Skill 2 shields for 50 / 90 / 130 / 170 (+2 per Soul) while PC W shields for 50 / 70 / 90 / 110 / 130. Skill 3 is maxed first, deals 75 / 115 / 155 / 195 (+60% AP) and charges in 6 seconds, while PC E is maxed second and charges over 10 seconds. Ult walls last 4 seconds, deal 250 / 400 / 550, cool down in 85 / 80 / 75 seconds and unlock at 5, 9 and 13, while PC R walls last 5 seconds, deal 200 / 350 / 500 and cool down in 120 / 100 / 80 seconds.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DAMNATION",
        "nameAr": "لعنة",
        "descAr": "يمكن لثريش حصد أرواح الأعداء الذين يموتون قربه. مما يمنحه بشكل دائم الدروع وقوة القدرة.",
        "descEn": "Thresh can harvest the souls of enemies that die near him, permanently granting him Armor and Ability Power.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/7ef2abddfecb6e4da55a4b514a84661a63a9c4b4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "DEATH SENTENCE",
        "nameAr": "حكم الإعدام",
        "descAr": "يربط ثريش أحد الأعداء بسلاسله ويسحبه نحوه. يؤدي تفعيل هذه القدرة مرة ثانية إلى سحب ثريش نحو العدو.",
        "descEn": "Thresh binds an enemy in chains and pulls them toward him. Activating this ability a second time pulls Thresh to the enemy.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/53df783e03f30f74bf28e4910acbdb29af507ab7-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "DARK PASSAGE",
        "nameAr": "ممر الظلام",
        "descAr": "يرمي مصباحًا نحو الموقع المنشود. إذا التقطه أحد الحلفاء، يسحب ثريش ذلك الحليف نحوه.",
        "descEn": "Throws a Lantern to a target location. If an ally collects it Thresh will pull the ally to him.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/795afe86761e5d232d2bfb957d41bc0b7670a90d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "FLAY",
        "nameAr": "سلخ",
        "descAr": "يتم شحن هجمات ثريش، فتلحق المزيد من الضرر كلما انتظر لفترة أطول بين الهجمات. عند تفعيلها، يلوّح ثريش بسلسلته، مطيحًا بكل من يصيبهم من الأعداء باتجاه الضربة.",
        "descEn": "Thresh's attacks wind up, dealing more damage the longer he waits between attacks. When activated, Thresh sweeps his chain, knocking all enemies hit in the direction of the blow.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/4328042c9e525904d9edca591cc96a21fd5ee7f9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "THE BOX",
        "nameAr": "الصندوق",
        "descAr": "سجن من الجدران يمتلك تأثير الإبطاء ويلحق الضرر في حال تحطيمه.",
        "descEn": "A prison of walls that slow and deal damage if broken.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/c3b8968a42859fdecfa4742fb5511648d09083b2-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Tristana": {
    "wrDiffAr": "في Wild Rift مداها الأساسي 575 وبيزيد 10 كل ليفل، بينما PC مداها 550 وبيوصل 700. المهارة 1 سرعة هجومها 60 / 80 / 100 / 120% وانتظارها 17 / 16 / 15 / 14 ثانية من غير مانا، بينما Q في PC سرعة هجومها 40 / 60 / 80 / 100 / 120% وانتظارها 20 / 19 / 18 / 17 / 16 ثانية وبتكلف مانا. ضرر القفزة 2 هو 80 / 120 / 160 / 200 (+80% AD إضافي) وبطئها 50%، بينما W في PC ضررها 70 / 105 / 140 / 175 / 210 (+100% AD إضافي) وبطئها 40%. قنبلة المهارة 3 ضررها 80 / 110 / 140 / 170 (+120% AD إضافي) وانتظارها 16 / 15 / 14 / 13 ثانية، بينما E في PC ضررها بيبدأ 60 / 85 / 110 / 135 / 160 (+80% AD إضافي). Ult ضررها 300 / 350 / 400 وانتظارها 70 / 65 / 60 ثانية وبتتفتح عند 5 و9 و13، بينما R في PC ضررها 225 / 275 / 325 وانتظارها 100 ثانية.",
    "wrDiffEn": "In Wild Rift her base range is 575 and grows by 10 per level, while PC range is 550 growing to 700. Skill 1 grants 60 / 80 / 100 / 120% attack speed on a 17 / 16 / 15 / 14 second cooldown with no mana cost, while PC Q grants 40 / 60 / 80 / 100 / 120% on 20 / 19 / 18 / 17 / 16 seconds and costs mana. Skill 2 deals 80 / 120 / 160 / 200 (+80% bonus AD) with a 50% slow, while PC W deals 70 / 105 / 140 / 175 / 210 (+100% bonus AD) with a 40% slow. The Skill 3 bomb deals 80 / 110 / 140 / 170 (+120% bonus AD) on a 16 / 15 / 14 / 13 second cooldown, while PC E starts at 60 / 85 / 110 / 135 / 160 (+80% bonus AD). Ult deals 300 / 350 / 400 on a 70 / 65 / 60 second cooldown unlocked at 5, 9 and 13, while PC R deals 225 / 275 / 325 on a 100 second cooldown.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DRAW A BEAD",
        "nameAr": "تصويب دقيق",
        "descAr": "تزيد مدى تريستانا الخاص بهجماتها، وبقدرة العبوة الناسفة، وبقدرة الطلقة الساحقة، مع ترقية مستواها.",
        "descEn": "Increases Tristana's range for her attacks, Explosive Charge, and Buster Shot as she levels.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/4768e6596e22f2e54c49249fca68e7031646e2f4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "RAPID FIRE",
        "nameAr": "إطلاق نار سريع",
        "descAr": "تزيد تريستانا سرعة الهجوم لديها لفترة قصيرة.",
        "descEn": "Tristana increases her Attack Speed for a short time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/700bdd0071110700a15a936f9ff9b2d521b728f4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ROCKET JUMP",
        "nameAr": "القفزة الصاروخية",
        "descAr": "تطلق تريستانا سلاحها باتجاه الأرض لتطير إلى موقع بعيد، مما يلحق الضرر ويبطئ الوحدات المحيطة لفترة وجيزة في مكان هبوطها. وتتكفل الإطاحات وتفجيرات العبوة الناسفة كاملة الرزم على الأبطال بإعادة ضبط فترة تبريد القفزة الصاروخية.",
        "descEn": "Tristana fires at the ground to propel her to a distant location, dealing damage and slowing surrounding units for a brief period where she lands. Takedowns and fully stacked Explosive Charge detonations on champions reset Rocket Jump's cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/749d8fcbeb137e8f1d95bcbb8d1f289469a16839-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "EXPLOSIVE CHARGE",
        "nameAr": "العبوة الناسفة",
        "descAr": "عندما تقتل تريستانا إحدى الوحدات، تنفجر قذائف مدفعها وتطلق الشظايا، مما يلحق الضرر بالأعداء المحيطين. ويمكن تفعيلها لوضع قنبلة على هدف أو برج حماية معادٍ لتنفجر بعد فترة قصيرة وتلحق الضرر بالوحدات المحيطة.",
        "descEn": "When Tristana kills a unit, her cannonballs burst into shrapnel, dealing damage to surrounding enemies. Can be activated to place a bomb on a target enemy or turret that explodes after a short duration dealing damage to surrounding units.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/8ab5705c2288373c2339ea3836dc57faa9445b46-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "BUSTER SHOT",
        "nameAr": "الطلقة الساحقة",
        "descAr": "تلقم تريستانا قذيفة مدفع ضخمة في سلاحها وتطلقها على وحدة معادية. ويؤدي هذا إلى إلحاق ضرر السحر ودفع الهدف إلى الخلف.",
        "descEn": "Tristana loads a massive cannonball into her weapon and fires it at an enemy unit. This deals Magic Damage and knocks the target back.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/7f573fd6e565856371b488f733445a20df269413-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Tryndamere": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Battle Fury",
        "nameAr": "حمية القتال",
        "descAr": "يكسب تريندامير الفورة مقابل كل هجوم، وضربة حرجة، وضربة قاتلة ينفذها. وتزيد الفورة بشكل كامن فرصة ضربته الحرجة، ويمكن استهلاكها مع تعويذة التعطش للدماء لديه.",
        "descEn": "Tryndamere gains Fury for each attack, critical strike, and killing blow he makes. Fury passively increases his Critical Strike Chance and can be consumed with his Bloodlust spell.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/184a3037ab6c864295bbf81167a22bc5e7669859-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Bloodlust",
        "nameAr": "تعطش للدماء",
        "descAr": "يعيش تريندامير على إثارة المعارك، مما يزيد ضرر هجومه مع ازدياد عدد جروحه. ويستطيع إلقاء تعويذة تعطش للدماء لاستهلاك فورته وعلاج نفسه.",
        "descEn": "Tryndamere thrives on the thrills of combat, increasing his Attack Damage as he is more and more wounded. He can cast Bloodlust to consume his Fury and heal himself.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/65261c0970d87df3224b81af3fb86e8cb3881ede-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Mocking Shout",
        "nameAr": "صيحة ساخرة",
        "descAr": "يطلق تريندامير صرخة إهانة، مما يقلص ضرر هجوم الأبطال المحيطين. كما يتم تقليص سرعة حركة من يديرون ظهورهم من الأعداء لتريندامير.",
        "descEn": "Tryndamere lets out an insulting cry, decreasing surrounding champions' Attack Damage. Enemies with their backs turned to Tryndamere also have their Movement Speed reduced.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9d6cb44b1613a0177432fc9999599b2b84df5ae7-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Spinning Slash",
        "nameAr": "الحزة الدوارة",
        "descAr": "يشق تريندامير طريقه نحو وحدة معادية، فيلحق الضرر بالأعداء في طريقه.",
        "descEn": "Tryndamere slices toward a target unit, dealing damage to enemies in his path.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/61c39ecf2c12ec73f7b6c92a8be490a8dca603aa-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Undying Rage",
        "nameAr": "غضب لا يموت",
        "descAr": "تصبح شهوة تريندامير للقتال كبيرة لدرجة يصبح معها عصيًا على الموت، بغض النظر عن مدى خطورة جراحه.",
        "descEn": "Tryndamere's lust for battle becomes so strong that he is unable to die, no matter how wounded he becomes.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/86318c917e24d66155c98ffc7804b94b28a70d93-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "TwistedFate": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Loaded Dice",
        "nameAr": "النرد المشحون",
        "descAr": "عند قتل وحدة، يرمي تويستد فايت نرده 'المحظوظ' ليتلقى الذهب الإضافي.",
        "descEn": "Upon killing a unit, Twisted Fate rolls his 'lucky' dice receiving bonus gold.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/807306195f80238e63b54751b4bfe2444ae9a6d6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Wild Cards",
        "nameAr": "أوراق رابحة",
        "descAr": "يرمي تويستد فايت ثلاث بطاقات، فيلحق الضرر بكل وحدة معادية تمر عبرها.",
        "descEn": "Twisted Fate throws three cards, dealing damage to each enemy unit they pass through.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c163a3b85352ceb23de87f2d0705181d80fc362e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Pick a Card",
        "nameAr": "اختر بطاقة",
        "descAr": "يختار تويستد فايت بطاقة سحرية من بين أوراق لعبه، ويستخدمها في هجومه التالي، مما يسبب تأثيرات إضافية. تلحق البطاقات الحمراء ضررًا في منطقة وتبطئ هدفها، فيما تلحق البطاقات الزرقاء ضررًا وتستعيد المانا، وتلحق البطاقات الذهبية ضررًا وتصعق هدفها.",
        "descEn": "Twisted Fate chooses a magic card from his deck, and uses that for his next attack, causing bonus effects. Red Cards deal damage in an area and slow, Blue Cards deal damage and restore mana, and Gold Cards deal damage and stun.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/834c04df8f609ee892c47f3892954c690156959d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Stacked Deck",
        "nameAr": "مناورة مخادعة",
        "descAr": "كل 4 هجمات، يلحق تويستد فايت ضررًا إضافيًا. تزداد سرعة هجومه عن طريق تفعيل هذه المهارة، ويهاجم أبطال العدو برمي نرده المشحون.",
        "descEn": "Every 4 attacks, Twisted Fate deals bonus damage. Activating this skill increases his Attack Speed, and attacking enemy champions rolls his Loaded Dice.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/f6331175153003520f50b26840b2c38f2c2c2f10-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Destiny",
        "nameAr": "المصير",
        "descAr": "يتنبأ تويستد فايت بأقدار خصومه، حيث يكشف كل أبطال العدو ويسمح باستخدام تأثير البوابة القادر على نقل تويستد فايت سريعًا إلى أي موقع هدف خلال 1.5 ثانية.",
        "descEn": "Twisted Fate predicts the fortunes of his foes, revealing all enemy champions and enabling the use of Gate, which teleports Twisted Fate to any target location in 1.5 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e37efb04b174e0fd2a8195286e4e3f4973fb4269-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Twitch": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DEADLY VENOM",
        "nameAr": "السم المُميت",
        "descAr": "تصيب هجمات تويتش الأساسية الهدفَ فتُلحق ضررًا حقيقيًا في كل ثانية.",
        "descEn": "Twitch's basic attacks infect the target, dealing true damage each second.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/d075a7841bc9f4a92cf466db39092fcadb46673d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "AMBUSH",
        "nameAr": "الكمين",
        "descAr": "يصبح تويتش مموهًا لمدة قصيرة ويكسب سرعة حركة. عندما يترك التمويه، يكسب تويتش سرعة هجوم لمدة قصيرة. عندما يموت بطل معادٍ بتأثير السم المميت، يُعاد ضبط فترة تبريد الكمين.",
        "descEn": "Twitch becomes Camouflaged for a short duration and gains Move Speed. When leaving Camouflage, Twitch gains Attack Speed for a short duration. When an enemy champion with Deadly Venom dies, Ambush's cooldown is reset.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/4ceec8b7ec8fdec497d2fa19ef75976a46f44849-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "VENOM CASK",
        "nameAr": "برميل السم",
        "descAr": "يقذف تويتش ببرميل من السم ينفجر في منطقة معينة، مما يبطئ الأهداف ويطبق تأثير السم المميت على الهدف.",
        "descEn": "Twitch hurls a cask of venom that explodes in an area, slowing targets and applying deadly venom to the target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/e83894e52caacac80f3db5a5e56142685fe41059-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "CONTAMINATE",
        "nameAr": "التلويث",
        "descAr": "يتسبب تويتش بمزيد من الفوضى بين الأعداء المُسمّمين وذلك بنشر أمراضه الدنيئة بينهم.",
        "descEn": "Twitch wreaks further havoc on poisoned enemies with a blast of his vile diseases.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/342b76bba6990b0ac7871e2511e0fcb408b55040-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "SPRAY AND PRAY",
        "nameAr": "إطلاق بلا توقف",
        "descAr": "يطلق تويتش القوة الكاملة لقوسه، فيطلق الصواعق لمسافة بعيدة تخترق كل الأعداء الموجودين في طريقها.",
        "descEn": "Twitch unleashes the full power of his crossbow, shooting bolts over a great distance that pierce all enemies caught in their path.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/fe53e784a146aafad8afcc39ceb3eb5a27ad730e-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Urgot": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ECHOING FLAMES",
        "nameAr": "صدى ألسنة اللهب",
        "descAr": "تطلقُ هجمات أورغوت الأساسية وقدرة التطهير لديه انفجارات نارية مصدرها أقدامه، مما يلحق ضررًا ماديًا.",
        "descEn": "Urgot's basic attacks and Purge periodically trigger blasts of flame from his legs, dealing physical damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/40d2ff0fadbdcfcdffeb6eba58c89fcdf708d4c9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "CORROSIVE CHARGE",
        "nameAr": "الشحنة المدمرة",
        "descAr": "يتم إطلاق عبوة ناسفة على الموقع المنشود، مما يُلحق ضررًا ماديًا ويبطئ الأعداء في مكان الانفجار.",
        "descEn": "Fires an explosive charge at the target location, dealing physical damage and slowing enemies caught in the explosion.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f2682df49b4155d0144a57f21c8812b0d358e61b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "PURGE",
        "nameAr": "التطهير",
        "descAr": "يبطئ أورغوت نفسه بينما يفرغ ذخيرة سلاحه على الأعداء في الجوار. ويعطي الأولوية لأبطال العدو الذين أصابهم مؤخرًا بقدراته الأخرى ويفعّل قدرة صدى ألسنة اللهب.",
        "descEn": "Urgot slows himself while he unloads his weapon on nearby enemies. Prioritizes enemy champions Urgot has recently struck with other abilities and triggers Echoing Flames.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/3772fdd8ed3b85c9044ff3edb406bdaba58e2fde-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "DISDAIN",
        "nameAr": "الازدراء",
        "descAr": "يندفع أورغوت في اتجاه معين، حيث يدرع نفسه ويدهس الأعداء من غير الأبطال. وإن أمسك ببطل معاد، يتوقف ويقذفه بعيدًا عن طريقه.",
        "descEn": "Urgot charges in a direction, shielding himself and trampling non-champion enemies. If he catches an enemy champion, he will stop and hurl them out of his way.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/452a804bf55ae9b8ea623652ca39c5023a69f39e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "FEAR BEYOND DEATH",
        "nameAr": "خوف ما بعد الموت",
        "descAr": "يطلق أورغوت حفارًا كيميائيًا يخترق أول بطل معادٍ يصيبه. وإذا انخفضت صحة ذلك البطل دون عتبة معينة، يعتبره أورغوت ضعيفًا ويستطيع إعدامه.",
        "descEn": "Urgot fires a chem-drill that impales the first enemy champion hit. If that champion falls below a health threshold, Urgot judges them weak and can execute them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/eca38c2679bde1bf6944dd545b4a40b23f9e5e9e-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Varus": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Living Vengeance",
        "nameAr": "الانتقام الحي",
        "descAr": "لدى القتل أو المساعدة بالقتل، يكسب فاروس بشكل مؤقت سرعة الهجوم. وتصبح هذه الزيادة أكبر إن كان العدو بطلًا.",
        "descEn": "On kill or assist, Varus temporarily gains Attack Speed. This bonus is larger if the enemy is a champion.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/14c275f8f04323032045623b5a793d24034a59bd-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Piercing Arrow",
        "nameAr": "سهم نافذ",
        "descAr": "يستعد فاروس ثم يطلق طلقة قوية تكسب مدى وضررًا يزدادان مع طول المدة التي قضاها في التحضير للإطلاق.",
        "descEn": "Varus readies and then fires a powerful shot that gains extra range and damage the longer he spends preparing to fire.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d5a722a276c0ada86db0869d9d07d70b08ee6aac-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Blighted Quiver",
        "nameAr": "الجعبة التالفة",
        "descAr": "تأثير كامن: تلحق هجمات فاروس الأساسية ضرر سحر إضافي وتطبق تأثير الوباء. وتفجر قدرات فاروس الأخرى الوباء، مما يلحق ضرر سحر يرتكز على الحد الأقصى لصحة الهدف. تأثير نشط: يعزز فاروس سهمه النافذ التالي.",
        "descEn": "Passive: Varus' basic attacks deal bonus magic damage and apply Blight. Varus' other abilities detonate Blight, dealing magic damage based on the target's maximum Health. Active: Varus empowers his next Piercing Arrow.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b6ed488f0a88ce747ab4e5efe6e60dc28d9b3b4f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Hail of Arrows",
        "nameAr": "وابل سهام",
        "descAr": "يطلق فاروس وابلًا من السهام التي تلحق الضرر المادي وتدنس الأرض. وتبطئ الأرض المدنسة سرعة حركة الأعداء، وتقلص علاجهم الذاتي وتجدد صحتهم.",
        "descEn": "Varus fires a hail of arrows that deal physical damage and desecrate the ground. Desecrated ground slows enemies' Movement Speed and reduces their self healing and regeneration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/92af0a6a1c01ff35b605134397cd2cb1669e0efb-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Chain of Corruption",
        "nameAr": "سلسلة الفساد",
        "descAr": "يرمي فاروس فرعًا فاسدًا يلحق الضرر ويشل أول بطل معاد يصيبه، ثم ينتشر باتجاه الأبطال غير المصابين، حيث يشلهم أيضًا عند لمسهم.",
        "descEn": "Varus flings out a damaging tendril of corruption that immobilizes the first enemy champion hit and then spreads towards nearby uninfected champions, immobilizing them too on contact.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/40fe8e66e73971887ea23f8a879e3be032bbc9ce-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Vayne": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Night Hunter",
        "nameAr": "صيادة الليل",
        "descAr": "تطارد فاين بلا هوادة الأشرار، حيث تكسب 30 سرعة حركة عند التحرك باتجاه الأبطال الأعداء في الجوار.",
        "descEn": "Vayne ruthlessly hunts evil-doers, gaining 30 Move Speed when moving toward nearby enemy champions.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/97e5965b2529a9e553b64325d547b1789de9ba7e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Tumble",
        "nameAr": "السقطة",
        "descAr": "تسقط فاين، وتناور لاختيار موضع رميتها التالية بعناية. حيث يلحق هجومها التالي ضررًا إضافيًا.",
        "descEn": "Vayne tumbles, maneuvering to carefully place her next shot. Her next attack deals bonus damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/95118f38a406dc5f3e33127281ae20d6a5d2bdb7-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Silver Bolts",
        "nameAr": "سهام فضية",
        "descAr": "تضيف فاين إلى رؤوس سهامها معدنًا نادرًا يتميز بقدرته على تسميم الأشرار. ويؤدي ثالث هجوم أو قدرة على التوالي ضد الهدف ذاته إلى إلحاق نسبة مئوية من الحد الأقصى لصحة الهدف كضرر حقيقي إضافي. يمنح تفعيل هذه القدرة فاين سرعة هجوم إضافية، وتعالج بقيمة بعض ضرر السهام الفضية.",
        "descEn": "Vayne tips her bolts with a rare metal, toxic to evil things. The third consecutive attack or ability against the same target deals a percentage of the target's max health as bonus true damage. Activating this ability gives Vayne bonus Attack Speed and she heals for some of Silver Bolts' damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e5406bc711247f3f78f3b7c190577b941fa029d5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Condemn",
        "nameAr": "إدانة",
        "descAr": "تسحب فاين قوسًا ثقيلًا من ظهرها، وتطلق صاعقة ضخمة على هدفها، حيث تطيح به إلى الخلف وتلحق الضرر به. وإن ارتطم بالأرض، يتم اختراقه، مما يلحق به ضررًا إضافيًا ويصعقه.",
        "descEn": "Vayne draws a heavy crossbow from her back, and fires a huge bolt at her target, knocking them back and dealing damage. If they collide with terrain, they are impaled, dealing bonus damage and stunning them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/e958e743a0fa920cde3da51bc893ace2db3b0b40-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Final Hour",
        "nameAr": "الساعة الأخيرة",
        "descAr": "مع استعدادها لمواجهة بطولية، تكسب فاين ضرر هجوم إضافيًا، وقدرة التخفي أثناء السقطة، إضافة إلى زيادة سرعة الحركة من صياد الليل. عندما يموت بطل عدو ألحقت به فاين ضررًا خلال بضع ثوانٍ، يتم تمديد فترة الساعة الأخيرة.",
        "descEn": "Readying herself for an epic confrontation, Vayne gains increased Attack Damage, Invisibility during Tumble, and more bonus Movement Speed from Night Hunter. When an enemy champion damaged by Vayne dies within a few seconds, Final Hour's duration is extended.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/ed832452c2e6c8e43c433491293750cd929f3657-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Veigar": {
    "wrDiffAr": "في Wild Rift قتل أي وحدة بأي مهارة بيدي ستاك والمشاركة في قتلة بطل بتدي ستاكات 7، والمهارة 2 ضررها 100 / 160 / 220 / 280 وانتظارها بيقل 10% مع كل ستاكات 50، وصعقة القفص 1.75 / 2 / 2.25 / 2.5 ثانية، وUlt انتظارها 60 / 55 / 50 وضررها أقصى حاجة تحت 35% صحة.",
    "wrDiffEn": "In Wild Rift killing any unit with any ability grants a stack and champion takedowns grant 7 stacks, Skill 2 deals 100 / 160 / 220 / 280 with its cooldown reduced by 10% per 50 stacks, the cage stun lasts 1.75 / 2 / 2.25 / 2.5 seconds, and Ult has a 60 / 55 / 50 second cooldown with maximum damage below 35% health.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "PHENOMENAL EVIL POWER",
        "nameAr": "قوة الشر الهائل",
        "descAr": "يكتسب فيغار الآن تكدسات زرم التأثير الكامن عبر إصابة أبطال العدو مرة أخرى.",
        "descEn": "Veigar now gains passive stacks by hitting enemy champions once again.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/6e5ce73c9475b9de8aaa235199189aae1873aa9d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BALEFUL STRIKE",
        "nameAr": "الضربة المشؤومة",
        "descAr": "يطلق فيغار سهمًا من الطاقة المظلمة يلحق ضرر السحر بأول عدوين يصيبهما. وتمنح الوحدات المقتولة بهذا السهم فيغار بعض قوة القدرة بشكل دائم.",
        "descEn": "Veigar unleashes a bolt of dark energy that deals magic damage to the first two enemies hit. Units killed by this bolt grant Veigar some ability power permanently.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/cb7656cc9a81bfd94034f191c2b3ce3a306d496c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "DARK MATTER",
        "nameAr": "المادة المظلمة",
        "descAr": "يستدعي فيغار كتلة هائلة من المادة المظلمة كي تسقط من السماء على الموقع المنشود، حيث تلحق ضرر السحر لدى هبوطها. وتقلص رزم الشر الهائل المتكدسة فترة تبريد المادة المظلمة.",
        "descEn": "Veigar calls a great mass of dark matter to fall from the sky to the target location, dealing magic damage when it lands. Stacks of Phenomenal Evil reduce Dark Matter's cooldown.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e5b91bb24bb81dd43d9967771e4af00831037f34-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "EVENT HORIZON",
        "nameAr": "أفق الحدث",
        "descAr": "يلوي فيغار حواف الفضاء، فينشئ قفصًا يصعق الأعداء الذين يمرون عبره.",
        "descEn": "Veigar twists the edges of space, creating a cage that Stuns enemies that pass through.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/7d9274b70e74b6c293accf72bc60301de83fb22c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "PRIMORDIAL BURST",
        "nameAr": "انفجار بدائي",
        "descAr": "تفجر بطل العدو المستهدف، فتلحق قدرًا كبيرًا من ضرر السحر، يزداد حسب كمية الصحة الناقصة لدى الهدف.",
        "descEn": "Blasts target enemy champion, dealing a large amount of magic damage, increasing based on the target's missing health.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/303c7c779ee994f8ded506c526091ee57704a416-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Velkoz": {
    "wrDiffAr": "في Wild Rift الباسيف بيفجر ضرر حقيقي 20 + 8 مع كل مستوى (+45% AP) عند 3 ستاكات، والمهارة 1 ضررها 80 / 135 / 190 / 245 (+75% AP) وبطئها 70%، والمهارة 2 ضربتين 30 / 60 / 90 / 120 وبعدها 45 / 85 / 125 / 165 بشحنتين، والمهارة 3 انتظارها 13 / 12 / 11 / 10 وتطييرها 0.75 ثانية، وUlt انتظارها 80 / 70 / 60 وضررها 450 / 625 / 800 (+125% AP) وبيبقى حقيقي على Researched.",
    "wrDiffEn": "In Wild Rift the passive bursts for 20 + 8 per level (+45% AP) true damage at 3 stacks, Skill 1 deals 80 / 135 / 190 / 245 (+75% AP) with a 70% slow, Skill 2 hits twice for 30 / 60 / 90 / 120 then 45 / 85 / 125 / 165 with two charges, Skill 3 has a 13 / 12 / 11 / 10 second cooldown with a 0.75 second knock-up, and Ult has an 80 / 70 / 60 second cooldown dealing 450 / 625 / 800 (+125% AP), becoming true damage on Researched targets.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ORGANIC DECONSTRUCTION",
        "nameAr": "ORGANIC DECONSTRUCTION",
        "descAr": "Vel'Koz's abilities apply Organic Deconstruction to enemies on hit. If 3 stacks are accumulated, the enemy will take a burst of true damage.",
        "descEn": "Vel'Koz's abilities apply Organic Deconstruction to enemies on hit. If 3 stacks are accumulated, the enemy will take a burst of true damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/44779c39dd2de75f7d7574bb0a9d562c60684045-128x128.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "PLASMA FISSION",
        "nameAr": "PLASMA FISSION",
        "descAr": "Vel'Koz shoots a bolt of plasma that splits in two on reactivation or upon hitting an enemy. The bolt slows and damages on hit.",
        "descEn": "Vel'Koz shoots a bolt of plasma that splits in two on reactivation or upon hitting an enemy. The bolt slows and damages on hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/48a81cec0b6ff6ad180ec53907b245d31c1e3504-128x128.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "VOID RIFT",
        "nameAr": "VOID RIFT",
        "descAr": "Vel'Koz opens a rift to the void that deals an initial burst of damage, then explodes for a second burst of damage after a delay.",
        "descEn": "Vel'Koz opens a rift to the void that deals an initial burst of damage, then explodes for a second burst of damage after a delay.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/b9eaa4db859b94bc5cadec17cea252e545dc304e-128x128.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "TECTONIC DISRUPTION",
        "nameAr": "TECTONIC DISRUPTION",
        "descAr": "Vel'Koz causes an explosive anomaly at target location, knocking up enemies and knocking close enemies slightly away. The closer the anomaly is to Vel’Koz the stronger the knockback effect.",
        "descEn": "Vel'Koz causes an explosive anomaly at target location, knocking up enemies and knocking close enemies slightly away. The closer the anomaly is to Vel’Koz the stronger the knockback effect.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/c9028236ab551ec1553cfd1293a309e5bf758c98-128x128.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "LIFE FORM DISINTEGRATION RAY",
        "nameAr": "LIFE FORM DISINTEGRATION RAY",
        "descAr": "Passive: Apply 3 Deconstruction stacks to an enemy champion marking them as Researched for 7 seconds. Active: Vel'Koz unleashes a channelled beam that he can steer in a target direction to deal magic damage and slow enemies hit. Researched enemy champions take true damage instead.",
        "descEn": "Passive: Apply 3 Deconstruction stacks to an enemy champion marking them as Researched for 7 seconds. Active: Vel'Koz unleashes a channelled beam that he can steer in a target direction to deal magic damage and slow enemies hit. Researched enemy champions take true damage instead.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/7d1fbc9407f2529f12d0c0a3a8d3aaf6cf4773dd-128x128.png?accountingTag=WR"
      }
    ]
  },
  "Vex": {
    "wrDiffAr": "في Wild Rift خوف Doom ثابت 0.75 ثانية وبيجهز كل 22 ثانية وبيقل مع المستوى، والمهارة 1 ضررها 60 / 120 / 180 / 240 (+65% AP) وانتظارها 7 ثواني، والمهارة 2 درعها 50 / 85 / 120 / 155 (+70% AP) وانتظارها 18 ثانية، والمهارة 3 بطئها 30 / 35 / 40 / 45% وانتظارها 13 ثانية، وUlt انتظارها 80 ثانية وضررها 75 / 125 / 175 وبعدها 150 / 250 / 350 وبتتصفر لو الموسوم مات خلال 6 ثواني.",
    "wrDiffEn": "In Wild Rift the Doom fear is a fixed 0.75 seconds readying every 22 seconds and less at higher levels, Skill 1 deals 60 / 120 / 180 / 240 (+65% AP) on a 7 second cooldown, Skill 2 shields for 50 / 85 / 120 / 155 (+70% AP) on an 18 second cooldown, Skill 3 slows by 30 / 35 / 40 / 45% on a 13 second cooldown, and Ult has an 80 second cooldown dealing 75 / 125 / 175 then 150 / 250 / 350, resetting if the marked target dies within 6 seconds.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DOOM 'N GLOOM",
        "nameAr": "هلاك وظلام",
        "descAr": "تصبح فيكس مُعزَّزة بصورة دورية، مما يجعل قدرتها الأساسية التالية تخيف الأعداء وتقطع الاندفاعات. عندما يندفع عدو في الجوار، تقوم فيكس بتطبيق علامة يمكن استهلاكها لإلحاق ضرر إضافي يقلص أيضًا من فترة تبريد حالتها المعززة.",
        "descEn": "Vex periodically becomes empowered, causing her next basic Ability to fear enemies and interrupt dashes. Whenever a nearby enemy dashes, Vex applies a mark that can be consumed for bonus damage that also reduces the cooldown of her empowered state.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/44148ffcd6778a14fb4149bfb43ad17b1381dcfd-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "MISTRAL BOLT",
        "nameAr": "رياح صاعقة",
        "descAr": "اطلق مقذوفًا ملحقًا للضرر يتسارع في منتصف طيرانه.",
        "descEn": "Launch a damaging missile that accelerates mid-flight.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/dd962f63c1a426139b74818cf90148019ed067c6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "PERSONAL SPACE",
        "nameAr": "مساحة شخصية",
        "descAr": "اكسب درعًا وألحق الضرر بالأعداء في الجوار.",
        "descEn": "Gain a shield and damage nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/0acc142e9a3739f8b4944ebdb18cf8e4fcd5112f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "LOOMING DARKNESS",
        "nameAr": "ظلمة وشيكة",
        "descAr": "استدعِ منطقة إبطاء وإلحاق ضرر تقوم بتطبيق الظلام على الأعداء.",
        "descEn": "Summon a damaging and slowing zone that applies Gloom to enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/117f24c3ddc0d548e614e2c6a08ef1f4857fa49a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "SHADOW SURGE",
        "nameAr": "اندفاع الظل",
        "descAr": "أطلق مقذوفًا يضع علامة على بطل عدو. أعيد الإلقاء للاندفاع إليه وإلحاق الضرر به.",
        "descEn": "Fire a missile that marks an enemy champion. Recast to dash to them and deal damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6468741b8f42f29b929201655b6206c3f139cf33-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Vi": {
    "wrDiffAr": "في Wild Rift الباسيف هو Denting Blows نفسه: ضرر فيزيائي إضافي 4.8 – 9% من الصحة القصوى وكسر دروع 20% وسرعة هجوم 27 – 55%، والمهارة 2 Blast Shield زر بتفعله بنفسك بستاكات لحد 5 لدرع 60 / 85 / 110 / 135 وسرعة حركة 47% عند الحد الأقصى، والمهارة 1 ضررها 60 / 95 / 130 / 165 وبيوصل 120 / 190 / 260 / 330 وانتظارها 9 / 8 / 7 / 6، والمهارة 3 ضررها الإضافي 20 / 45 / 70 / 95 وشحنة كل 11 / 10 / 9 / 8، وUlt انتظارها 80 / 70 / 60 وضررها 150 / 300 / 450 وتعلية 1.25 ثانية.",
    "wrDiffEn": "In Wild Rift the passive is Denting Blows itself: 4.8 – 9% of maximum health bonus physical damage, 20% armor reduction and 27 – 55% attack speed, Skill 2 Blast Shield is a button you activate yourself with up to 5 stacks for a 60 / 85 / 110 / 135 shield and 47% movement speed at maximum stacks, Skill 1 deals 60 / 95 / 130 / 165 rising to 120 / 190 / 260 / 330 on a 9 / 8 / 7 / 6 cooldown, Skill 3 deals 20 / 45 / 70 / 95 bonus damage with a charge every 11 / 10 / 9 / 8, and Ult has an 80 / 70 / 60 cooldown dealing 150 / 300 / 450 with a 1.25 second knock-up.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "DENTING BLOWS",
        "nameAr": "ضربات انبعاجية",
        "descAr": "يلحق كل ثالث هجوم على العدو ذاته نسبة من صحته القصوى، ويقلص دروعه، ويمنح فاي سرعة هجوم.",
        "descEn": "Every third attack on the same enemy deals a percentage of their maximum Health, reduces their Armor, and grants Vi Attack Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/bf1d2befd59d40514ea64e1739c0e309739a490e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Vault Breaker",
        "nameAr": "كاسر الباب المدرع",
        "descAr": "تشحن فاي قفازها وتطلق لكمة تفتت الصخر، حيث تحملها إلى الأمام. وتتم الإطاحة بمن تصيبهم من الأعداء إلى الخلف، ويتلقون رزمة متكدسة من الضربات الانبعاجية.",
        "descEn": "Vi charges her gauntlets and unleashes a vault shattering punch, carrying her forward. Enemies she hits are knocked back and receive a stack of Denting Blows.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/182b204bbfca0be1fe480fbfe0b2fd923cd87b8f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BLAST SHIELD",
        "nameAr": "درع مصفح",
        "descAr": "تكسب فاي تكدسات من الدرع المصفح عند إصابة عدو بهجوم أو قدرة. يؤدي تفعيل الدرع المصفح إلى توليد درع يمتص الضرر. وعند بلوغ العدد الأقصى للتكدسات، تكسب فاي حركة كذلك.",
        "descEn": "Vi gains stacks of Blast Shield when hitting an enemy with an attack or ability. Activating Blast Shield generates a shield that absorbs damage. At maximum stacks, Vi also gains Movement Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/0fb4751e8fe0b5d3ca8bbc34afefd6406af6efd1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Relentless Force",
        "nameAr": "قوة جبارة",
        "descAr": "يخترق هجوم فاي التالي جسد هدفها، مما يلحق الضرر بالأعداء خلفه.",
        "descEn": "Vi's next attack blasts through her target, dealing damage to enemies behind it.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/7330a72f7fdc8f04a07de37bfec0a7e4e9eb0fb8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Cease and Desist",
        "nameAr": "الملاحقة القانونية",
        "descAr": "تركض فاي باتجاه أحد الأعداء، فتطيح جانبًا بكل من في طريقها. ولدى بلوغها هدفها، تطيح به في الهواء، وتقفز وراءه، وتضربه في الأرض.",
        "descEn": "Vi runs down an enemy, knocking aside anyone in the way. When she reaches her target she knocks it into the air, jumps after it, and slams it back into the ground.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/8d6c285e075928129c29a0c1cec99c7b6fd06419-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Viego": {
    "wrDiffAr": "في Wild Rift العلاج الأساسي للاستحواذ 5% من صحة الهدف القصوى وبيزيد مع AD الإضافي وAP وسرعة الهجوم، والمهارة 1 انتظارها 4 / 4 / 3 / 3 وضررها الإضافي 3 / 4 / 5 / 6% من الصحة الحالية وطعنتها 25 / 45 / 65 / 85 وضربتها التانية 15% AD وعلاجها 135%، والمهارة 2 انتظارها 7 وضررها السحري 80 / 150 / 220 / 290 وصعقها 0.4 – 1.25 ثانية، والمهارة 3 انتظارها 12 / 10 / 8 / 6 وسرعة هجومها 35 / 40 / 45 / 50% وسرعة حركتها 25 / 30 / 35 / 40%، وUlt انتظارها 90 / 75 / 60 وضرر الصحة المفقودة 14 / 17 / 20%.",
    "wrDiffEn": "In Wild Rift the base possession heal is 5% of the target's maximum health scaling with bonus AD, AP and attack speed, Skill 1 has a 4 / 4 / 3 / 3 cooldown with 3 / 4 / 5 / 6% of current health bonus damage, a 25 / 45 / 65 / 85 thrust, a 15% AD second strike and 135% healing, Skill 2 has a 7 second cooldown dealing 80 / 150 / 220 / 290 magic damage with a 0.4 – 1.25 second stun, Skill 3 has a 12 / 10 / 8 / 6 cooldown with 35 / 40 / 45 / 50% attack speed and 25 / 30 / 35 / 40% movement speed, and Ult has a 90 / 75 / 60 cooldown with 14 / 17 / 20% missing-health damage.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "SOVEREIGN'S DOMINATION",
        "nameAr": "سيطرة المتسيد",
        "descAr": "يصبح الأعداء الذين يسقطون على يد فيغو أشباحًا. عبر مهاجمة شبح، يتولى فيغو زمام التحكّم مؤقتًا بجسد العدو الميت، فيعالج نفسه بنسبةٍ مئويةٍ من صحة هدفه القصوى ويستطيع استخدام قدراته الأساسية وعناصره. كما يستبدل قدرته عدوه الخارقة بإمكانية إلقاء قدرته الخارقة الشخصية مجانًا.",
        "descEn": "Enemies who fall before Viego become wraiths. By attacking a wraith, Viego temporarily seizes control of the dead enemy's body, healing for a percentage of his target's max health and gaining access to their basic abilities and items. He replaces their Ultimate with a free cast of his own.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b8f7f3d99331fc10fcdbb0e025aa1d4bba2001b0-64x64.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BLADE OF THE RUINED KING",
        "nameAr": "نصل الملك المحطَم",
        "descAr": "يلحق نصل فيغو الطيفي عبر تأثيره الكامن ضررًا لدى الإصابة بنسبةٍ مئويةٍ من الصحة الحالية، ويضرب مرتين ضد الأعداء الذين أصيبوا مؤخرًا بالقدرة، فيسرق الصحة. بوسع فيغو تفعيل هذه القدرة لإشهار سيفه الهائل واختراق الأعداء في مواجهته.",
        "descEn": "Viego's spectral blade passively deals bonus percent current Health damage On-Hit and strikes twice vs. enemies he recently hit with an Ability, stealing Health. Viego can activate this Ability to thrust his zweihander forward, impaling enemies in front of him.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/713f726d2e4919f1947f2137484b3b603b6ec7cf-65x65.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SPECTRAL MAW",
        "nameAr": "الفك الطيفي",
        "descAr": "يشحن فيغو قدرته قبل الاندفاع إلى الأمام، فيطلق كرةً من الضباب الأسود المركّز تصعق أول عدوٍ يصاب بها.",
        "descEn": "Viego charges up before dashing forward, releasing a ball of concentrated Black Mist that stuns the first enemy hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/72a48b1a29fe8275c4c1cf1e8e7fb7576a04b37c-65x65.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "HARROWED PATH",
        "nameAr": "المسار المروع",
        "descAr": "يأمر فيغو الضباب الأسود بتطويق جزءٍ من التضاريس ومطاردة من فيه. بوسع فيغو الاختباء في الضباب على هيئة شبح، فيكسب طور التمويه وسرعة الحركة وسرعة الهجوم.",
        "descEn": "Viego commands the Black Mist to haunt and surround a piece of terrain. Viego can hide in the Mist as a wraith, gaining camouflage, Move Speed, and Attack Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/a451588ae7e8d381a480d0213d54b48bbb188e36-64x64.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "HEARTBREAKER",
        "nameAr": "محطم القلوب",
        "descAr": "ينتقل فيغو بشكلٍ خاطف إلى موقعٍ في الجوار ويُعدم أحد الأبطال المعادين لدى وصوله، فيخترق قلبه ويتسبب في موجة ارتجاجية مدمرةٍ حوله تطيح بحلفاء عدوه بعيدًا.",
        "descEn": "Viego teleports to a nearby location and executes an enemy champion on arrival, piercing their heart and causing a destructive shockwave around them that knocks away their allies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/abe11e5c8f70824e6f2c13c32c663da1960398cc-64x64.jpg?accountingTag=WR"
      }
    ]
  },
  "Viktor": {
    "wrDiffAr": "في Wild Rift الشظايا 3 من المينيون والوحش العادي و5 من الكانون والسوبر والوحش الكبير و25 من مشاركة قتلة بطل، وUlt بتتطور تلقائيًا بعد تطوير المهارات الأساسية الثلاثة من غير 100 زيادة، والمهارة 1 انتظارها 8 / 7 / 6 / 5 وضررها الأول 50 / 70 / 90 / 110 ودرعها المطوّر 50 / 90 / 130 / 170، والمهارة 2 انتظارها 13 / 12 / 11 / 10 وبطؤها 30 / 35 / 40 / 45% وصعقها عند 3 علامات، والمهارة 3 انتظارها 10 / 9 / 8 / 7 وضررها 70 / 115 / 160 / 205 وانفجارها 20 / 60 / 100 / 140، وUlt انتظارها 75 / 65 / 55 وضررها الأول 100 / 175 / 250 وضربتها كل ثانية 50 / 80 / 110.",
    "wrDiffEn": "In Wild Rift fragments are 3 from minions and normal monsters, 5 from siege, super and epic monsters and 25 from champion takedowns, and Ult evolves automatically after all three basic evolutions with no extra 100, Skill 1 has an 8 / 7 / 6 / 5 cooldown with 50 / 70 / 90 / 110 first damage and a 50 / 90 / 130 / 170 evolved shield, Skill 2 has a 13 / 12 / 11 / 10 cooldown with a 30 / 35 / 40 / 45% slow and a stun at 3 marks, Skill 3 has a 10 / 9 / 8 / 7 cooldown dealing 70 / 115 / 160 / 205 with a 20 / 60 / 100 / 140 explosion, and Ult has a 75 / 65 / 55 cooldown with 100 / 175 / 250 initial damage and 50 / 80 / 110 damage per second.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "GLORIOUS EVOLUTION",
        "nameAr": "التطور المجيد",
        "descAr": "يستطيع فيكتور تحسين قدراته الأساسية عند قتله الأعداء.",
        "descEn": "Viktor can augment his basic abilities when he gets kills on enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/80dced5fdda48e695cad1f4ed6bea81402722cc2-512x512.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "SIPHON POWER",
        "nameAr": "القوة الماصة",
        "descAr": "يفجر فيكتور وحدة معادية ملحقًا ضرر السحر، فيكسب درعًا ويعزز هجومه الأساسي التالي. تحسين: يزداد درع القوة الماصة بنسبة %60، ويكسب فيكتور سرعة حركة إضافية بعد الإلقاء.",
        "descEn": "Viktor blasts an enemy unit dealing magic damage, gaining a shield and empowering his next basic attack. Augment: Siphon Power's shield is increased by 60% and Viktor gains bonus Move Speed after casting.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f46864d3d37cc5d4fe9d0e49dbbd1ecf2f5618b9-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "GRAVITY FIELD",
        "nameAr": "حقل الجاذبية",
        "descAr": "يستحضر فيكتور حقل جاذبية قوي التأثير يبطئ حركة الأعداء ضمن نطاقه. يتم صعق الأعداء إذا بقوا داخل نطاق الحقل لفترة أطول من اللازم. تحسين: تطبق تعويذات فيكتور غير الدورية تأثير إبطاء على الأعداء.",
        "descEn": "Viktor conjures a heavy gravitational field that slows enemies in its radius. Enemies who stay within the device for too long are stunned. Augment: Viktor's non-periodic spells apply a slow to enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/f9bcbe5e372a1148373eba3d69c82c0e334a042b-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "HEXTECH RAY",
        "nameAr": "شعاع الهيكستيك",
        "descAr": "يستخدم فيكتور ذراعه الآلية لإطلاق شعاع فوضى يخترق الميدان في خط مستقيم، فيلحق الضرر بكل الأعداء في طريقه. تحسين: يحدث انفجار في أعقاب شعاع الفوضى، ملحقًا ضرر السحر.",
        "descEn": "Viktor uses his robotic arm to fire a chaos beam that cuts across the field in a line, dealing damage to all enemies in its path. Augment: An explosion follows the Death Ray's wake, dealing magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/c75e53bd7c0355a8012a9f805657693e039010db-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "ARCANE STORM",
        "nameAr": "عاصفة الآركين",
        "descAr": "يستحضر فيكتور نقطة تفرد في الميدان، فتلحق ضرر السحر وتعترض عمليات تحضير قدرات العدو. تلحق نقطة التفرد بعد ذلك ضرر السحر بكل الأعداء في الجوار بشكل دوري.",
        "descEn": "Viktor conjures a singularity on the field which deals magic damage and interrupts enemy channels. The singularity then periodically does magic damage to all nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/4c52e831e383e7047ee63460823751877e20a7b6-512x512.png?accountingTag=WR"
      }
    ]
  },
  "Vladimir": {
    "wrDiffAr": "في Wild Rift التحويل أقوى: AP يساوي 5% من الصحة الإضافية والصحة تساوي 150% من AP، والمهارة 1 انتظارها 9 / 7 / 6 / 4 وضررها 70 / 100 / 130 / 160 وعلاجها 15 / 20 / 25 / 30 والمعززة بضرر زيادة 85%، والمهارة 2 انتظارها 25 / 22 / 19 / 16 وبتكلف 20% من الصحة الحالية وعلاجها 15% من ضررها، والمهارة 3 انتظارها 12 / 10 / 7 / 5 وضررها الأدنى 30 / 50 / 70 / 90 (+35% AP) (+2% صحة قصوى) وبطؤها 40 / 45 / 50 / 55%، وUlt انتظارها 90 ثانية وبتنفجر بعد 4 ثواني بضرر أساسي 150 زائد 10% من الضرر اللي الهدف خده وهو مصاب وعلاج 150 عن أول بطل.",
    "wrDiffEn": "In Wild Rift the conversion is stronger: AP equal to 5% of bonus health and health equal to 150% of AP, Skill 1 has a 9 / 7 / 6 / 4 cooldown dealing 70 / 100 / 130 / 160 with 15 / 20 / 25 / 30 healing and 85% bonus empowered damage, Skill 2 has a 25 / 22 / 19 / 16 cooldown costing 20% current health and healing 15% of its damage, Skill 3 has a 12 / 10 / 7 / 5 cooldown with 30 / 50 / 70 / 90 (+35% AP) (+2% maximum health) minimum damage and a 40 / 45 / 50 / 55% slow, and Ult has a 90 second cooldown bursting after 4 seconds for 150 base damage plus 10% of the damage each target took while infected with 150 healing for the first champion.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "CRIMSON PACT",
        "nameAr": "الميثاق القرمزي",
        "descAr": "تمنح كل 30 نقطة من الصحة الإضافية فلاديمير 1 قوة قدرة، وتمنح كل 1 نقطة من قوة القدرة فلاديمير 1.6 صحة إضافية (لا تتكدس مع نفسها).",
        "descEn": "Every 30 points of bonus Health gives Vladimir 1 Ability Power and every 1 point of Ability Power gives Vladimir 1.6 bonus Health (does not stack with itself).",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/f54b1f86c8b3c1fc0326a9159c62fa1a92d9a1b8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "TRANSFUSION",
        "nameAr": "نقل الدم",
        "descAr": "يسرق فلاديمير الحياة من الهدف المعادي، وعند اكتمال موارد فلاديمير، يستفيد نقل الدم من زيادة ضخمة للضرر والعلاج لفترة وجيزة.",
        "descEn": "Vladimir steals life from the target enemy. When Vladimir's resource is full, Transfusion will benefit from massively increased damage and healing for a brief time.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1f478246978315efd2ba0e160c078507e5bf7247-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SANGUINE POOL",
        "nameAr": "حوض الدماء",
        "descAr": "يغوص فلاديمير داخل بركة من الدم، فيصبح غير قابل للاستهداف لمدة ثانيتين، فضلًا عن إبطاء الأعداء فوق البركة وامتصاص فلاديمير للصحة منهم.",
        "descEn": "Vladimir sinks into a pool of blood, becoming untargetable for 2 seconds. Additionally, enemies on the pool are slowed and Vladimir siphons life from them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/2f2700bd00e8f489494cb5424e72639b53473a4d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "TIDES OF BLOOD",
        "nameAr": "أمواج الدم",
        "descAr": "يُنفق فلاديمير جزءًا من صحته لشحن خزانٍ من الدم يلحق الضرر لدى إفراغه في المنطقة المحيطة به، ولكن يمكن صده من قبل الوحدات المعادية.",
        "descEn": "Vladimir pays his own health to charge up a reservoir of blood which, when released, deals damage in the area around him but can be blocked by enemy units.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f41d177c123b13f783235fcc5a3748a00e5bdc36-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "HEMOPLAGUE",
        "nameAr": "طاعون الدم",
        "descAr": "يصيب فلاديمير منطقة معينة بوباء فتاك، ويتلقى الأعداء المصابون ضررًا أكبر خلال فترة التأثير. بعد بضع ثوان، يلحق طاعون الدم ضرر سحر بالأعداء المصابين، ويعالج فلاديمير مقابل كل إصابة لبطل معاد.",
        "descEn": "Vladimir infects an area with a virulent plague. Affected enemies take increased damage for the duration. After a few seconds, Hemoplague deals magic damage to infected enemies and heals Vladimir for each enemy Champion hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/179bef101af7f2478cd6aa12400e176cc3e5c316-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Volibear": {
    "wrDiffAr": "في Wild Rift المهارة 1 انتظارها 13 / 12 / 11 / 10 وسرعتها 10 / 15 / 20 / 25% بتتضاعف ناحية الأبطال ولو اتثبتّ مدتها بتتوقف مؤقتًا، والمهارة 2 مش وسم على نفس الهدف لكن هيجان 8 ثواني بعد ضرب بطل أو وحش كبير والعضة أثناءه بضرر 8 / 48 / 88 / 128 (+176% AD) وعلاج 20 / 30 / 40 / 50 زائد 5 / 8 / 11 / 14% من الصحة الناقصة، والمهارة 3 انتظارها 13 ثانية وضررها 80 / 110 / 140 / 170 (+50% AP) زائد 11 / 12 / 13 / 14% من صحة الهدف القصوى ودرعها 2.5 ثانية، وUlt انتظارها 90 / 80 / 70 وبتعطل البرج 3 ثواني دايمًا.",
    "wrDiffEn": "In Wild Rift Skill 1 has a 13 / 12 / 11 / 10 cooldown with 10 / 15 / 20 / 25% speed doubled toward champions and its duration pauses while immobilized, Skill 2 is not a same-target mark but 8 seconds of Frenzy after hitting a champion or large monster with the Frenzy bite dealing 8 / 48 / 88 / 128 (+176% AD) and healing 20 / 30 / 40 / 50 plus 5 / 8 / 11 / 14% missing health, Skill 3 has a 13 second cooldown dealing 80 / 110 / 140 / 170 (+50% AP) plus 11 / 12 / 13 / 14% target maximum health with a 2.5 second shield, and Ult has a 90 / 80 / 70 cooldown always disabling towers for 3 seconds.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "THE RELENTLESS STORM",
        "nameAr": "عاصفة بلا هوادة",
        "descAr": "تمنح هجمات فوليبير وقدراته سرعة هجوم، ممّا يؤول إلى جعل هجماته تلحق ضرر سحرٍ إضافيًا بالأعداء القريبين.",
        "descEn": "Volibear's Attacks and abilities grant Attack Speed, and eventually cause his Attacks to deal bonus magic damage to nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/5e1e2446c9dc697dd5d7c538f8bd779e6f923f66-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "THUNDERING SMASH",
        "nameAr": "الرعد الهادر",
        "descAr": "يكتسب فوليبير سرعة حركة باتجاه الأعداء، فيصعق أول عدو يهاجمه ويلحق به الضرر.",
        "descEn": "Volibear gains speed towards enemies, Stunning and damaging the first one he Attacks.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/7febe52e611c29c35b7d80fb29c3dadf85ff3358-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "FRENZIED MAUL",
        "nameAr": "الهجوم الهائج",
        "descAr": "يعض فوليبير عدوًا ملحقًا ضررًا فيزيائيًا، وضرب بطل أو وحش كبير يفعّل الهيجان. العضة أثناء الهيجان ضد بطل أو وحش كبير تلحق ضررًا أكبر وتعالج فوليبير.",
        "descEn": "Volibear bites an enemy for physical damage, and hitting a champion or large monster starts Frenzy. Biting during Frenzy against a champion or large monster deals bonus damage and heals Volibear.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d54d88bd843372e17b005b04b08be9f9451eaebc-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SKY SPLITTER",
        "nameAr": "قاسم السماء",
        "descAr": "يستدعي فوليبير صاعقة برق لتضرب في موقع معيّن، مما يلحق الضرر بالأعداء ويبطئ حركتهم، في حين يتلقى فوليبير درعًا إذا كان داخل نطاق عصفة الرعد.",
        "descEn": "Volibear summons a lightning bolt at a location, dealing damage and Slowing enemies while granting Volibear a shield if he's inside the blast radius.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/5622bbd71b290ba4717da7f9b27a049ec4b24f14-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "STORMBRINGER",
        "nameAr": "حامل العواصف",
        "descAr": "يقفز فوليبير إلى موقع الهدف، فيبطئ الأعداء تحته ويلحق بهم الضرر، في حين يحصل هو على صحة إضافية. تتعطل أبراج العدو بالقرب من موقع هبوطه مؤقتًا.",
        "descEn": "Volibear leaps to a target location, Slowing and damaging enemies beneath him while gaining bonus Health. Enemy towers near his landing location become temporarily disabled.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/68d7df543f0778a59a35265cd958eba87db943c0-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Warwick": {
    "wrDiffAr": "في Wild Rift علاج Passive تحت 50% صحة بس ومفيش زيادة تحت الربع زي PC، والمهارة 1 انتظارها 6 ثواني وعلاجها 42.5 / 55 / 67.5 / 80%، والمهارة 2 مكافآتها بتبقى 150% تحت 35% صحة ومينفعش تفعيلها أثناء قتال الأبطال، والمهارة 3 إعادة تفعيلها بعد ثانية بتخوف وتقليل الضرر بيكمل لنهايته، وUlt قفزة لمكان وضربتك المقواة الجاية على بطل خلال 2.5 ثانية هي اللي بتقمع ثانية واحدة وبتضرب 4 مرات.",
    "wrDiffEn": "In Wild Rift Passive healing works only below 50% health with no extra healing below a quarter like PC, Skill 1 has a 6 second cooldown healing 42.5 / 55 / 67.5 / 80%, Skill 2 bonuses rise to 150% below 35% health and it cannot activate during champion combat, Skill 3 recast after 1 second fears while damage reduction runs to its end, and Ult leaps to a location with your next empowered attack on a champion within 2.5 seconds suppressing for 1 second over 4 strikes.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "ETERNAL HUNGER",
        "nameAr": "الجوع الأزلي",
        "descAr": "تُلحق هجمات وارويك الأساسية ضرر سحر إضافيًا. إذا كانت نسبة صحة وارويك أقل من 50%، فإنه يعالج بنفس المقدار.",
        "descEn": "Warwick's basic attacks deal bonus magic damage. If Warwick is below 50% health, he heals for the same amount.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/28a4e239c4de34c4773d6bdee6c16ea26bcf6b47-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "JAWS OF THE BEAST",
        "nameAr": "الفك المفترس",
        "descAr": "يندفع وارويك للأمام ويعض هدفه، فيلحق ضررًا بناءً على صحته القصوى ويعالج نفسه بمقدار الضرر المُلحق.",
        "descEn": "Warwick lunges forward and bites his target, dealing damage based on their maximum health and healing for damage dealt.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/7e73fada4059a4654ec2a3e7b077f532011d216b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "BLOODHUNT",
        "nameAr": "صيد الدم",
        "descAr": "يستشعر وارويك الأعداء الذين تقل صحتهم عن 50%، ويكسب سرعة حركة نحوهم وسرعة هجوم ضدهم. وعندما تقل نسبة صحتهم عن 35% تصبح المكافآت 150%.",
        "descEn": "Warwick senses enemies below 50% health, gaining Move Speed toward and Attack Speed against them. When they fall below 35% health, these bonuses rise to 150%.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/5fcbde3a0ae9cc88362cba2e51260801858296e4-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "PRIMAL HOWL",
        "nameAr": "عواء بدائي",
        "descAr": "يكسب وارويك تقليص الضرر لمدة 2.5 ثانية. في النهاية، أو إذا تمت إعادة تفعيل القدرة، فإنه يعوي، مما يتسبب في فرار الأعداء في الجوار لمدة ثانية واحدة.",
        "descEn": "Warwick gains damage reduction for 2.5 seconds. At the end, or if re-activated, he howls, causing nearby enemies to flee for 1 second.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/4b8605b3cc0524b3fc44d7d50961aaadec78d1e7-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "INFINITE DURESS",
        "nameAr": "إجبار بلا نهاية",
        "descAr": "يقفز وارويك لمكان يتناسب مداه مع سرعة حركته، وضربته العادية المقواة التالية على بطل خلال 2.5 ثانية تقمعه لمدة ثانية واحدة وتضربه 4 مرات.",
        "descEn": "Warwick leaps to a location with range scaling on his Move Speed; his next empowered basic attack on a champion within 2.5 seconds suppresses them for 1 second over 4 strikes.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/7b5e3608177a4a811ef6bcbe9d409e03cb0621c3-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Xayah": {
    "wrDiffAr": "في وايلد ريفت Ult بتتفتح مستوى 5 وانتظارها 80 / 70 / 60 ثانية وضررها 150 / 250 / 350، والمهارات الأساسية 4 رتب بأرقام مختلفة: المهارة 1 انتظارها 10 / 9 / 8 / 7 وتكلفتها 50 مانا، والمهارة 2 سرعة هجومها 40 / 45 / 50 / 55% وسرعة حركتها 30%، والمهارة 3 ضررها 70 / 80 / 90 / 100 وبيزيد مع الكريت وانتظارها 11 / 10 / 9 / 8. في PC المهارات Q وW وE وR بخمس رتب، وR انتظارها 140 / 120 / 100 وضررها 200 / 300 / 400.",
    "wrDiffEn": "In Wild Rift Ult unlocks at level 5 with an 80 / 70 / 60 second cooldown and 150 / 250 / 350 damage, and basic abilities have 4 ranks with different numbers: Skill 1 cooldown 10 / 9 / 8 / 7 at 50 mana, Skill 2 attack speed 40 / 45 / 50 / 55% with 30% move speed, and Skill 3 damage 70 / 80 / 90 / 100 scaling with crit on an 11 / 10 / 9 / 8 cooldown. On PC abilities are Q, W, E and R with five ranks, and R cooldown is 140 / 120 / 100 with 200 / 300 / 400 damage.",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "CLEAN CUTS",
        "nameAr": "الجروح العميقة",
        "descAr": "بعد استخدام قدرة، تصبح هجمات زايا الأساسية التالية قادرة على إصابة جميع الأهداف في طريقها، وتترك خلفها ريشة. وثبة العاشقين: تستطيع زايا الانضمام إلى نداء راكان.",
        "descEn": "After using an ability, Xayah's next basic attacks will hit all targets along their path and leave a Feather. Lover's Leap: Xayah can join Rakan's recall.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/1115328c45a907f27e2a3dc0ffea2cbcadd0f032-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "DOUBLE DAGGERS",
        "nameAr": "الخنجران المزدوجان",
        "descAr": "ترمي زايا خنجرين قادرين على إلحاق الضرر، كما يسقطان ريشات يمكن لزايا استدعاؤها.",
        "descEn": "Xayah throws two damaging daggers that also drop Feathers she can recall.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/4aedad53ae76eebe922a916ad54565f3f5557545-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "DEADLY PLUMAGE",
        "nameAr": "الريش المميت",
        "descAr": "تكوّن زايا عاصفة من النصال التي تزيد من سرعة وضرر هجومها الأساسي، مع منحها سرعة الحركة إن هاجمت بطلًا. في حال وجود راكان حليف على مقربة منها، فهو يكسب بدوره تأثيرات هذه القدرة.",
        "descEn": "Xayah creates a storm of blades that increase her basic attack speed and damage while granting her movement speed if she attacks a champion. If an ally Rakan is nearby, he also gains the effects of this ability.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c2bc1f84aa3abe91b0333b8c44e8a6699a074f45-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "BLADECALLER",
        "nameAr": "نداء النصل",
        "descAr": "تستدعي زايا كل الريش الذي سقط أرضًا، فتلحق الضرر بالأعداء وتثبتهم إذا أصيبوا بـ3 ريشات أو أكثر.",
        "descEn": "Xayah calls back all her dropped Feathers dealing damage and rooting enemies if hit with 3 or more.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/29fe7c22facc66deb6d859522239295dad06dab0-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "FEATHERSTORM",
        "nameAr": "عاصفة الريش",
        "descAr": "تقفز زايا في الهواء، فيصبح استهدافها غير ممكن، وترمي مجموعة من الخناجر على شكل مروحة، فتوقع هذه الخناجر ريشات يمكن لزايا استدعاؤها.",
        "descEn": "Xayah leaps into the air becoming untargetable and throwing out a fan of daggers, dropping Feathers she can recall.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/de3906f82a93ebaeceb99128977f161fd34fc0fd-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "XinZhao": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Determination",
        "nameAr": "العزيمة",
        "descAr": "يلحق كل ثالث هجوم ضررًا إضافيًا ويشفي زين جاو.",
        "descEn": "Every third attack deals bonus damage and heals Xin Zhao.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/b28071cfe8fe1af7a110ce73e1ce43673944594b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Three Talon Strike",
        "nameAr": "ضربة المخالب الثلاثة",
        "descAr": "تلحق هجمات زين جاو العادية الثلاثة التالية ضررًا أكبر، مع قدرة الهجوم الثالث على الإطاحة بالخصم في الهواء.",
        "descEn": "Xin Zhao's next 3 standard attacks deal increased damage with the third attack knocking an opponent into the air.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/ea0c7af213e571a9bdd30889b8868aa400d4631e-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Wind Becomes Lightning",
        "nameAr": "تحول الرياح إلى برق",
        "descAr": "يمزق زين جاو من أمامه برمحه، ثم يندفع به إلى الأمام، فيبطئ الأعداء المصابين.",
        "descEn": "Xin Zhao slashes in front of himself with his spear, then thrusts it forward, slowing affected enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/ffe2fbca388bf0bb551b5f807ec460d4e215fbc6-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Audacious Charge",
        "nameAr": "اندفاع جريء",
        "descAr": "يندفع زين جاو باتجاه أحد الأعداء، فيلحق الضرر بكل الأعداء في المنطقة، ويبطئهم لفترة وجيزة.",
        "descEn": "Xin Zhao charges to an enemy, dealing damage to all enemies in the area and slowing them briefly.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6a3b4693f1c13dccc304659b0b55ab46b637dee5-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Crescent Guard",
        "nameAr": "حارس الهلال",
        "descAr": "يلحق زين جاو الضرر بالأعداء في الجوار حسب صحتهم الحالية، ويطيح بالأهداف غير الخاضعة للتحدي إلى الخلف. ويكون زين جاو منيعًا ضد الضرر الملحق بالأبطال خارج الحلقة المكونة.",
        "descEn": "Xin Zhao deals damage to nearby enemies based on their current Health and knocks non-challenged targets back. Xin Zhao is impervious to damage dealt by champions outside of the circle created.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/37d0a2e79fb324e283b4042a8fc407d9d7b57c20-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Yasuo": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Way of the Wanderer",
        "nameAr": "طريق الهائم",
        "descAr": "تتضاعف فرصة الضربة الحرجة لدى ياسو. وبالإضافة إلى ذلك، يشحن ياسو للحصول على درع في أي وقت يتحرك فيه. ويتم تفعيل الدرع عندما يتلقى الضرر من بطل أو وحش.",
        "descEn": "Yasuo's Critical Strike Chance is doubled. Additionally, Yasuo builds toward a shield whenever he is moving. The shield triggers when he takes damage from a champion or monster.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/bc023cb8d66261ad463de6b359744d94b036cb39-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Steel Tempest",
        "nameAr": "عاصفة الفولاذ",
        "descAr": "يندفع إلى الأمام، فيلحق الضرر بكل الأعداء ضمن خط مستقيم.لدى الإصابة، يمنح تكدس رزمة من بوادر العاصفة لبضع ثوان. وعند تكديس رزمتين، تطلق عاصفة الفولاذ زوبعة تطيح بالأعداء في الهواء.وتتم معاملة عاصفة الفولاذ كهجوم أساسي، وتتناسب مع كل التأثيرات المماثلة.",
        "descEn": "Thrusts forward, damaging all enemies in a line. On hit, grants a stack of Gathering Storm for a few seconds. At 2 stacks, Steel Tempest fires a whirlwind that knocks Airborne. Steel Tempest is treated as a basic attack and scales with all the same things.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/52c450a97ae34f72728ae11991a7da732a32de6b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Wind Wall",
        "nameAr": "جدار الرياح",
        "descAr": "تنصب جدارًا متحركًا يصد كل مقذوفات العدو لمدة 4 ثوان.",
        "descEn": "Creates a moving wall that blocks all enemy projectiles for 4 seconds.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/103009e358b4be4055dca6d444aef16a756458c2-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Sweeping Blade",
        "nameAr": "النصل الكاسح",
        "descAr": "يندفع عبر الهدف المعادي، فيلحق به ضرر السحر. ويزيد كل إلقاء الضرر الأساسي لاندفاعك التالي، حتى حد أقصى .لا يمكن إعادة إلقائه على ذات العدو خلال بضع ثوان.إن تم إلقاء عاصفة الفولاذ أثناء الاندفاع، تضرب على شكل دائرة.",
        "descEn": "Dashes through target enemy, dealing magic damage. Each cast increases your next dash's base Damage, up to a max amount. Cannot be re-cast on the same enemy for a few seconds. If Steel Tempest is cast while dashing, it will strike as a circle.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/37d3f831101515480d95915ec92c85ab093e6c46-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Last Breath",
        "nameAr": "النفس الأخير",
        "descAr": "ينتقل بشكل خاطف إلى بطل معاد في الهواء ويلحق الضرر المادي، ويبقي على كل الأعداء في الهواء في المنطقة على وضعهم هذا. وتمنح القدرة الحد الأقصى من التدفق، ولكنها تعيد ضبط كل رزم بوادر العاصفة المتكدسة.ولفترة قصيرة من الوقت بعد ذلك، تكسب ضربات ياسو الحرجة زيادة اختراق دروع كبيرة.",
        "descEn": "Blinks to an Airborne enemy champion, dealing physical damage and holding all Airborne enemies in the area in the air. Grants maximum Flow but resets all stacks of Gathering Storm. For a moderate time afterwards, Yasuo's critical strikes gain significant Bonus Armor Penetration.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/b73893eb774be615d51cdd61a2dcdb9f34acfab7-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Yone": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "WAY OF THE HUNTER",
        "nameAr": "طريق الصائد",
        "descAr": "يلحق يوناي ضرر سحر مع كل هجومٍ ثانٍ، بالإضافة إلى ذلك، تزداد فرصة الضربة الحرجة لديه.",
        "descEn": "Yone deals magic damage with every second Attack. In addition, his critical strike chance is increased.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1001c9a986072a7b3068d89041ebcb8866105529-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "MORTAL STEEL",
        "nameAr": "فولاذ فتاك",
        "descAr": "يندفع إلى الأمام، فيلحق الضرر بكل الأعداء ضمن خط مستقيم. لدى الإصابة، يمنح تكدس رزمة من بوادر العاصفة لبضع ثوان. وعند تكدس رزمتين، يتسبب \"الفولاذ الفتاك\" في اندفاع يوناي إلى الأمام على هيئة عاصفة رياح تطيح بالأعداء في الهواء. وتتم معاملة الفولاذ الفتاك بوصفه هجومًا أساسيًا ويتناسب مع كل التأثيرات المماثلة.",
        "descEn": "Thrusts forward, damaging all enemies in a line. On hit, grants a stack of Gathering Storm for a few seconds. At 2 stacks, Mortal Steel causes Yone to dash forward with a gust of wind, knocking enemies Airborne. Mortal Steel is treated as a basic Attack and scales with all the same things.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9dacef8906ecaf947565e253a07a0b0c9cba08e3-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SPIRIT CLEAVE",
        "nameAr": "ساطور الأرواح",
        "descAr": "يضرب بسلاحه أمامه، ويلحق الضرر بجميع الأعداء على شكل مخروط. يمنح درعًا ليوناي. تزداد قيمة الدرع مع ازدياد عدد الأبطال الذين أصيبوا. تتناسب فترة تبريد ساطور الأرواح ومدة إلقائه مع سرعة الهجوم.",
        "descEn": "Cleaves forward, damaging all enemies in a cone. Grants a shield to Yone. The shield's value is increased by the number of champions hit. Spirit Cleave's cooldown and cast time scale with Attack Speed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/6ea22a3de8d677a4ad4e9c7b819f1a12ec794dea-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SOUL UNBOUND",
        "nameAr": "انفصال الروح",
        "descAr": "تترك روح يوناي جسده وراءه، ويكسب سرعة حركة. عندما تنتهي هذه المهارة، تُجبَرُ روح يوناي على العودة إلى جسده ويكرر جزءًا من الضرر الذي ألحقه بصفته روحًا.",
        "descEn": "Yone's spirit leaves his body behind, gaining Move Speed. When this skill ends, Yone's spirit is forced back to his body and he repeats a portion of the damage he dealt as a spirit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/73b30a17ff9aeb330e30768e537b343f9ce76b2f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "FATE SEALED",
        "nameAr": "مصير محتوم",
        "descAr": "ينتقل يوناي بومضة إلى خلف البطل الأخير في خط مستقيم بضربة قوية لدرجة أنه يجذب نحوه جميع الأعداء المصابين.",
        "descEn": "Yone blinks behind the last champion in a line with a slash so powerful it pulls all enemies hit towards him.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/742a75e2ef6eb9366d316d6e3d23da4be87eb183-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Yunara": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "VOW OF THE FIRST LANDS",
        "nameAr": "عهد الأراضي الأولى",
        "descAr": "تلحق ضربات يونارا الحرجة ضرر سحر إضافيًا.",
        "descEn": "Yunara's Critical Strikes deal bonus magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/61725ced401ffafd8c3553054e463c45ade2104e-512x512.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "CULTIVATION OF SPIRIT",
        "nameAr": "تنمية الروح",
        "descAr": "تكسب يونارا سرعة هجوم وضررًا إضافيًا عند الإصابة، وتنتشر هجماتها لتصيب الأعداء في الجوار.",
        "descEn": "Yunara gains Attack Speed, bonus damage On-Hit, and her Attacks spread to nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/4225de98294eca92c9d4218b83825814039709dd-512x512.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ARC OF JUDGMENT | ARC OF RUIN",
        "nameAr": "درب الحساب | درب الخراب",
        "descAr": "تطلق يونارا خرزة دوّارة تُلحق الضرر بالأعداء وتبطئهم. عندما تكون في حالة التسامي، تطلق بدلًا من ذلك شعاعًا يلحق الضرر ويُبطئ الأعداء.",
        "descEn": "Yunara fires a spinning prayer bead that deals damage and slows enemies. While in her Transcendent State she instead fires off a laser that deals damage and slows enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/9b4f79983424cf447e59c51745a5b0db67f7ce1c-512x512.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "KANMEI'S STEPS | UNTOUCHABLE SHADOW",
        "nameAr": "خطوات كانمي | ظل لا يمس",
        "descAr": "تكسب يونارا سرعة حركة وتأثيرًا شبحيًا. عندما تكون في حالة التسامي، تندفع بدلًا من ذلك في اتجاه معين.",
        "descEn": "Yunara gains Move Speed and becomes Ghosted. While in her Transcendent State she instead dashes in a direction.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/56df3a666ad10d9bee4f1d5cc3aaaa069c531345-512x512.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "TRANSCEND ONE'S SELF",
        "nameAr": "تسامي الذات",
        "descAr": "تدخل يونارا في حالة التسامي التي تعمل على ترقية قدراتها الأساسية.",
        "descEn": "Yunara enters a Transcendent State that upgrades her basic Abilities.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/7dde88fac7a755597b10fe18a2315a2174bf8983-512x512.png?accountingTag=WR"
      }
    ]
  },
  "Yuumi": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Feline Friendship",
        "nameAr": "صداقة القطط",
        "descAr": "بشكلٍ دوري، ستمنح هجمات يومي الأساسية وقدراتها درعًا ليومي. إذا كانت يومي متشبثة بحليف أو كانت قد تشبثت به خلال بضع ثوانٍ، فإنهما سيحصلان على الدرع بالمقدار نفسه.حين تكون يومي متشبثة بحليف، فإنها تمنحه تكدسات الصداقة عندما يقتل أبطال العدو أو الأتباع. سوف يصبح الحليف الذي يحظى بأعلى قدر من تكدسات الصداقة أفضل صديق ليومي، مما يعزّز قدراتها الموجَّهة نحوه.",
        "descEn": "Periodically, Yuumi’s Basic Attacks and Abilities will Shield Yuumi. If Yuumi is Attached to an ally or attaches within a few seconds they are Shielded for the same amount. While Attached to an ally, Yuumi grants them Friendship stacks when they kill enemy champions or minions. The ally with the highest Friendship stack becomes Yuumi’s Best Friend, which empowers her abilities towards them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/60e3dca169c7d953ebdc70dc41cabc9b88d340fe-128x128.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "PROWLING PROJECTILE",
        "nameAr": "القذيفة الطوافة",
        "descAr": "تطلق يومي صاروخًا يلحق ضرر سحر بأول هدف يصيبه. يلحق ضررًا إضافيًا ويسبب الإبطاء إن استغرق ثانية واحدة على الأقل للوصول إلى هدفه. في طور التشبث، يمكن التحكم بالصاروخ عبر مؤشر الفأرة لديك.مكافأة الصديق المفضل: يتم تطبيق تأثير الإبطاء عند الإصابة، وعند إصابة بطل معادٍ، يكسب حليف يومي المتشبثة به ضرر سحر إضافيًّا موجهًا نحوه.",
        "descEn": "Yuumi fires a missile, dealing Magic Damage to the first target hit. It deals bonus damage and Slows if it takes at least 1 second to get to its target. While Attached, the missile can be controlled with your cursor. Best Friend Bonus: Applies Slow on hit, and when hitting an enemy champion, Yuumi’s Attached ally gains bonus Magic Damage toward them.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/4e33e5d5745482505c15bcd037b839de4f0b39cd-128x128.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "YOU AND ME!",
        "nameAr": "أنا وأنت!",
        "descAr": "تأثير كامن: حين تكون يومي متشبثة بصديقها المفضل، تكسب علاجًا ودرعًا إضافيين، ويحصل صديقها المفضل بدوره على تأثيرات علاج إضافية.\\n\\nتأثير نشط: تندفع يومي نحو حليفٍ مستهدف، وتصبح غير قابلة للاستهداف من كل شيء باستثناء أبراج الحماية.",
        "descEn": "Passive: While Yuumi is Attached to her Best Friend, She gains bonus Healing and Shielding, and her Best Friend also receives additional Healing effects. Active: Yuumi dashes to a target ally, becoming untargetable from everything except turrets.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/dc6fba97428f45c9d11a868e5387f1f73f7deda6-128x128.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "ZOOMIES",
        "nameAr": "زوميز",
        "descAr": "تمنح يومي نفسها درعًا وتكسب سرعة هجوم. وتكسب أيضًا سرعة حركة ما دام الدرع فعّالًا.إذا كانت يومي في طور التشبث، تؤثر قدرة الجري السريع على حليفها.",
        "descEn": "Yuumi grants herself a Shield and gains Attack Speed. She also gains Move Speed while the Shield is active. If Yuumi is Attached, Zoomies affect her ally.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/f28f25053b898ee4e0de6088ec3e46e2eff63bae-128x128.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "FINAL CHAPTER",
        "nameAr": "الفصل الأخير",
        "descAr": "تطلق يومي خمس موجات في اتجاه الهدف. إذا كانت يومي في طور التشبث، يمكنها توجيه تلك الموجات. يؤدّي إلغاء التشبث إلى إيقاف هذا التأثير الإضافي.يُعالَج أبطال الحلفاء الذين تصيبهم الموجات، ويحصل صديقها المفضل على زيادة في العلاج. يتحول العلاج الزائد إلى درع.يتلقى الأعداء الذين تصيبهم الموجات ضرر سحر ويتعرضون لإبطاء. يتكدس تأثير الإبطاء ويتجدد مع كل إصابة.",
        "descEn": "Yuumi launches five waves in the target direction. While Attached Yuumi can steer the direction of the waves. Detaching stops this bonus effect. Allied champions hit by the waves are Healed, with increased Healing for the Best Friend. Excess Healing converts into a Shield. Enemies struck by the waves take Magic Damage and are Slowed. The Slow stacks and refreshes on each hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/1f82f439c0c2f8d76c2b68f34baac9d7052dff15-128x128.png?accountingTag=WR"
      }
    ]
  },
  "Zed": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Contempt for the Weak",
        "nameAr": "احتقار الضعفاء",
        "descAr": "تلحق هجمات زيد الأساسية بالأهداف منخفضي الصحة ضرر سحر إضافي. ويمكن لهذا التأثير أن يحصل مرة واحدة كل بضع ثوانٍ على ذات الهدف.",
        "descEn": "Zed's basic attacks against low health targets deals bonus Magic Damage. This effect can only occur once every few seconds on the same target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/5b3a55746b42e243e3a0485ef9ea92f7aacab046-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Razor Shuriken",
        "nameAr": "نجمة الشوريكن القاطعة",
        "descAr": "يرمي زيد مع ظلاله نجوم الشوريكن. وتلحق كل نجمة شوريكن الضرر مع كل إصابة عدو.",
        "descEn": "Zed and his shadows throw their shurikens. Each shuriken deals damage to every enemy hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/c2c7e8cefa2b4e4c5013fc781aa76d2130a284bf-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Living Shadow",
        "nameAr": "الظل الحي",
        "descAr": "تأثير كامن: يكسب زيد الطاقة كلما ضرب هو وظله عدوًا بذات القدرة. ويمكن كسب الطاقة لمرة واحدة فقط كل إلقاء قدرة. تأثير نشط: يندفع ظل زيد إلى الأمام، ويبقى في مكانه لبضع ثوان. وتؤدي إعادة تفعيل الظل الحي إلى تبديل زيد المواقع مع ظله.",
        "descEn": "Passive: Zed gains energy whenever he and his shadows strike an enemy with the same ability. Energy can only be gained once per cast ability. Active: Zed's shadow dashes forward, remaining in place for a few seconds. Reactivating Living Shadow will cause Zed to switch positions with this shadow.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/80628d13a12fdb7b311c24380f9583ffd519e443-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Shadow Slash",
        "nameAr": "جرح الظل",
        "descAr": "يضرب زيد هو وظله للإصابة بجروح، فيلحق الضرر بالأعداء المحيطين.",
        "descEn": "Zed and his shadows slash, dealing damage to nearby enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/9b4d439de1acfaab6c5e4bb93c2d29586cefb50b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Death Mark",
        "nameAr": "علامة الموت",
        "descAr": "يصبح زيد غير قابل للاستهداف ويندفع نحو بطل معاد، فيقوم بوسمه. وبعد بضعة ثوان، يتم تفعيل العلامة، فتكرر جزءًا من كل الضرر الذي ألحقه زيد بالهدف بينما كان موسومًا. يترك زيد ظلًا خلفه ويمكنه استعادة علامة الموت لتبديل الأماكن مع ظله.",
        "descEn": "Zed becomes untargetable and dashes to an enemy champion, marking them. After a few seconds the mark triggers, repeating a portion of all the damage Zed dealt to the target while they were marked. Zed leaves a shadow behind and can reactive Death Mark to switch places with this shadow.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/3d13f92b3513a3b80341b2a951699e9adaa3f5b4-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Zeri": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "LIVING BATTERY",
        "nameAr": "البطارية الحية",
        "descAr": "تكسب زيري سرعة حركة كلما حصلت على درع. عندما تلحق ضررًا بدرع عدو معيّن، فإنها تمتص طاقته وتدرّعُ نفسها.",
        "descEn": "Zeri gains Move Speed whenever she receives a shield. When she damages an enemy shield she absorbs its energy, shielding herself.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/ae2ee36768555f3c9a6ba35b1abc7d110e6ef2a7-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "BURST FIRE",
        "nameAr": "دفقة الطلقات",
        "descAr": "تطلق زيري دفقة من الطلقات تلحق ضررًا ماديًا بأوّل عدو مصاب. يوجد سقفٌ لسرعة الهجوم، ويتم تحويل سرعة الهجوم الإضافية إلى ضرر هجوم، وعند الإلقاء بشكل مستمر، يتم إطلاق صاعقة برق تلحق ضرر سحر وتتسبب في الإبطاء.",
        "descEn": "Zeri fires a burst of rounds that deals physical damage to the first enemy hit. There is a cap on the Attack Speed and bonus Attack Speed will be converted into Attack Damage; when actively cast, a lightning bolt will be fired, dealing magic damage and a slow.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/ddc82f059214d82338a4c39561dc13545e621e3c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "ULTRASHOCK LASER",
        "nameAr": "ليزر الصعقة الكبرى",
        "descAr": "تطلق زيري نبضة كهربائية تُلحق الضرر وتبطئ أول عدو تصيبه. إذا اصطدمت هذه النبضة بجدار، فإنها تتوسع لتصبح ليزر طويل المدى.",
        "descEn": "Zeri fires an electric pulse that slows and damages the first enemy hit. If the pulse hits a wall it expands into a long range laser.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/85fa4709f7b287261c7f4247b3862e5195a7002b-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SPARK SURGE",
        "nameAr": "اندفاع الشرارة",
        "descAr": "تندفع زيري لمسافة قصيرة وتعزز طلقاتها الثلاث التالية من الزخات النارية، مما يجعلها تخترق الأعداء. ويمكنها القفز فوق أي تضاريس تلمسها.",
        "descEn": "Zeri dashes a short distance and energizes her next 3 shots of Burst Fire, causing them to pierce through enemies. She will vault and grind over any terrain she touches.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/82343bfc9f5670ed5c926c46ef0ffc8a4b6fea1f-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "LIGHTNING CRASH",
        "nameAr": "سقوط الصاعقة",
        "descAr": "تفرّغ زيري وهجًا من الكهرباء وتشحن نفسها بجرعة زائدة، مما يؤدي إلى زيادة الضرر وتكدسات سرعة الحركة التي تتجدد وتزداد قوة في كل مرة تصيب فيها بطلًا من الأعداء. أثناء الشحن الزائد، تصبح الزخات النارية ضربة ثلاثية أسرع تعمل على ضرب الأعداء بالبرق بالتسلسل.",
        "descEn": "Zeri discharges a nova of electricity and overcharges herself, gaining increased damage and stacking Move Speed that refreshes and gets stronger every time she hits an enemy champion. While overcharged, Burst fire becomes a faster triple shot that chains lightning between enemies.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/f56d8327ca38ea2015244678275176b55b10664b-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Ziggs": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "Short Fuse",
        "nameAr": "فتيل قصير",
        "descAr": "تلحق جميع قدرات زيغس الضرر بالأبنية أيضًا. بشكل دوري، تلحق قدرته التالية ضرر سحر إضافيًا. تتقلص فترة تبريد هذه القدرة في أي وقت يستعمل فيه زيغس قدرة.",
        "descEn": "All of Ziggs’s abilities also damage structures. Periodically, his next ability deals bonus magic damage. This cooldown is reduced whenever Ziggs uses an ability.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/7ff27f375c46d2bfcf9e258c28d704678ef3756d-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "Bouncing Bomb",
        "nameAr": "قنبلة وثابة",
        "descAr": "يرمي زيغس قنبلة متقافزة تلحق ضرر السحر.",
        "descEn": "Ziggs throws a bouncing bomb that deals magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/048b1938c593978abc012641da2e6a3d011711a9-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "Satchel Charge",
        "nameAr": "عبوة الحقيبة",
        "descAr": "يرمي زيغس عبوة ناسفة تنفجر بعد 4 ثوان، أو عند تفعيل هذه القدرة مجددًا. ويلحق الانفجار ضرر السحر بالأعداء، ويطيح بهم بعيدًا. كما يتعرض زيغس إلى الإطاحة به بعيدًا، ولكنه لا يتلقى أي ضرر. ويستطيع زيغس استخدام ''الحقيبة'' لتفجير أبراج حماية العدو الضعيفة بواسطة قنابل الهيكس.",
        "descEn": "Ziggs flings an explosive charge that detonates after 4 seconds, or when this ability is activated again. The explosion deals magic damage to enemies, knocking them away. Ziggs is also knocked away, but takes no damage. Ziggs can use the Satchel to hexplode vulnerable enemy turrets.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/14f0b8ab1a1071f299e46972b82e540394b8dfae-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "Hexplosive Minefield",
        "nameAr": "حقل ألغام الهيكستك",
        "descAr": "ينثر زيغس الألغام في محيطه، وتنفجر عند ملامسة العدو، فتلحق ضرر السحر به وتبطئه. انفجارات الألغام المتتالية على الهدف نفسه تسبب ضررًا أقل.",
        "descEn": "Ziggs scatters proximity mines that detonate on enemy contact, dealing magic damage and slowing. Successive mine detonations on the same target deal reduced damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/947ca890d3baa2dec7e0b4388f03aebf8b4e455a-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "Mega Inferno Bomb",
        "nameAr": "قنبلة جهنمية ضخمة",
        "descAr": "ينشر زيغس ابتكاره الخارق، القنبلة الجهنمية الضخمة، ويقذفها لمسافة هائلة. يتلقى الأعداء في منطقة الانفجار الأساسية ضررًا أكبر ممن يكونون أبعد. عند الإلقاء السريع، تستهدف القنبلة العدو صاحب أقل صحة.",
        "descEn": "Ziggs deploys his ultimate creation, the Mega Inferno Bomb, hurling it an enormous distance. Enemies in the primary blast zone take more damage than those farther away. When quick casting, the bomb will target the enemy with the lowest HP.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/913aa713b1ac03c67ac1500655cadc149b0d3e44-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Zilean": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "TIME IN A BOTTLE",
        "nameAr": "قارورة الزمن",
        "descAr": "يخزن زيليان الوقت على شكل خبرة ويمكنه منحها لحلفائه. يستطيع زيليان منح ما لديه من الخبرة لأقرب بطل حليف عندما يمتلك ما يكفي لإتمام ترقية مستوى ذلك البطل. يتلقى زيليان كمية خبرة تعادل الكمية التي يمنحها.",
        "descEn": "Zilean stores time as Experience and can grant it to his allies. Zilean can impart this Experience on the nearest allied champion when he has enough to complete their next level up. Zilean receives as much Experience as he gives.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/fcca69f985c939b5b4101b88e9bb5994f515c64f-256x256.png?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "TIME BOMB",
        "nameAr": "القنبلة الزمنية",
        "descAr": "يرمي قنبلة على منطقة الهدف فتلتصق بالوحدات التي تقترب منها وتعطي الأولوية للأبطال والوحدات التي تحمل قنبلة بالفعل. عندما تنفجر، تلحق ضرر السحر بالهدف والأعداء في الجوار. إن تم تفجير القنبلة الزمنية مبكرًا بواسطة قنبلة زمنية أخرى، فسوف تصعق الأعداء أيضًا. يمكن إعادة شحن القنبلة الزمنية مرتين.",
        "descEn": "Tosses a bomb to target area that sticks to units that come near it, prioritizing champions and units already carrying a bomb. When it detonates it deals magic damage to the target and nearby enemies. If a Time Bomb is detonated early by another Time Bomb, it also stuns enemies. The Time Bomb can be recharged 2 times.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/acada10b489da07a03c502c0602199aee5d60d09-256x256.png?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "TWISTED TIMEFLOW",
        "nameAr": "التدفق الزمني الملتوي",
        "descAr": "يسّرع الزمن من منظوره الشخصي، فيطبق تأثير الوقت العابر على نفسه ويكسب درعًا يمتص الضرر. يمنح زيليان تأثير الوقت العابر ودرعًا مطابقًا لأقرب بطل حليف له.\\nيزيد تأثير الوقت العابر من سرعة المقذوفات ويمنح سرعة حركة. يزيد تأثير الوقت العابر كذلك من تسارع قدرة زيليان.",
        "descEn": "Makes time flow faster for himself, applying Fleeting Time to himself and gaining a damage absorbing shield. Zilean also grants Fleeting Time and identical shield to his nearest ally champion. Fleeting Time increases projectile speeds and grants move speed. Fleeting Time also increases Zilean’s ability haste.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/c9188c4fdaaae309f3af77d4d48cd74e122fd258-256x256.png?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "TEMPORAL MIRAGE",
        "nameAr": "السراب الزمني",
        "descAr": "ينشئ حقل قوة يطوّع الوقت في موقع الهدف. حين يكون الأبطال المعادون والمقذوفات داخل حقل القوة، يتم إبطاؤهم.",
        "descEn": "Creates a time-bending force field at target location. Within the force field enemy champions and projectiles are slowed.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/b09072b22165707688354ab119e6ea575587ab08-256x256.png?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "CHRONOSHIFT",
        "nameAr": "النقلة الزمنية",
        "descAr": "يضع رون زمن وقائيًا حول زيليان أو حول بطل حليف. إذا تلقى حامل الرون ضررًا مميتًا خلال هذا الوقت، ينفّذ الانتقال السريع عائدًا بالزمن ويصبح غير قابل للاستهداف قبل إنعاشه وعلاجه.\\nإذا لم يفعّل حامل الرون تأثير إنعاش الرون، يتم تعويض جزء من فترة تبريد النقلة الزمنية.",
        "descEn": "Places a protective time rune on Zilean or an allied champion. If the rune bearer takes lethal damage during this time, they teleport back in time and become untargetable before they are revived and healed. If the rune bearer does not trigger the rune's revival effect, a part of Chronoshift's cooldown will be refunded.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1bf01227f5880f522897bef496c9703bd02aea19-256x256.png?accountingTag=WR"
      }
    ]
  },
  "Zoe": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "MORE SPARKLES!",
        "nameAr": "شرارات إضافية!",
        "descAr": "إنّ هجوم زوي الأساسي التالي بعد إلقاء تعويذة يُلحق ضرر سحر إضافيًا.",
        "descEn": "Zoe's next basic attack after casting a spell deals bonus magic damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data/41ea501d4e89ab505f29db95d124d60237428266-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "PADDLE STAR!",
        "nameAr": "نجمة المجذاف!",
        "descAr": "تطلق زوي صاروخًا يمكنها إعادة توجيهه أثناء الطيران. وهو يلحق المزيد من الضرر كلما قطع مسافة أطول في خط مستقيم.",
        "descEn": "Zoe fires a missile that she can redirect in flight. Deals more damage the longer it flies in a straight line.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/2acfcb729b53768dde3e1579178c18888d15fc56-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "SPELL THIEF",
        "nameAr": "لصة التعويذة",
        "descAr": "يمكن لزوي التقاط بقايا تعويذة المستدعي وتأثيرات العناصر النشطة الخاصة بالأعداء وإلقائها مرة واحدة بنفسها. كلما ألقت تعويذة مستدعي، تكسب 3 صواريخ تطلقها على أقرب هدف.",
        "descEn": "Zoe can pick up the remnants of enemy summoner spell and active item casts and cast them once herself. Whenever she casts a summoner spell, she gains 3 missiles that fire at the nearest target.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/dfa8a09e6ea9b71518547da24bb5edc05ad13e3c-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "SLEEPY TROUBLE BUBBLE",
        "nameAr": "فقاعة اضطرابات النوم",
        "descAr": "تتسبب في إصابة الهدف بالنعاس ثم تنوّمُه. يتضاعف مصدر الضرر الأول الذي يوقظ الهدف من النوم، مع وجود حد أقصى.",
        "descEn": "Causes the target to become drowsy, then fall asleep. The first source of damage that breaks the sleep is doubled, up to a cap.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/a8611191e09d7995d43fb2a0562688c675b4e8a1-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "PORTAL JUMP",
        "nameAr": "قفزة البوابة",
        "descAr": "تنتقل بومضة إلى موقع في الجوار لمدة 1 ثانية. ثم تعود بومضة إلى موضعها الأول.",
        "descEn": "Blink to a nearby position for 1 second. Then blink back.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/3450fd39cd4b3f671ccf5eb191856e8770a210a8-96x96.jpg?accountingTag=WR"
      }
    ]
  },
  "Zyra": {
    "wrDiffAr": "",
    "wrDiffEn": "",
    "skills": [
      {
        "slot": "Passive",
        "nameEn": "GARDEN OF THORNS",
        "nameAr": "حديقة الأشواك",
        "descAr": "عند إصابة الأعداء بقدرة الجذور القابضة، توّلد زايرا باصقات أشواك تقاتل لصالحها. إن أخطأت هدفها، تتولد باصقة أشواك في نهاية الدرب الذي يقطعه الجذر بدل ذلك. تهاجم باصقات الأشواك هدف زايرا تلقائيًا، فتلحق به ضرر سحر. تولّد الأشواك المميتة أو الأشواك الخانقة باصقات أشواك إضافية لقاء كل بطلٍ معادٍ أو وحشٍ كبيرٍ أو وحشٍ خارقٍ إضافيٍ تمت إصابته.",
        "descEn": "When hitting enemies with Grasping Roots, Zyra spawns Thorn Spitters who fight for her. If it misses, a Thorn Spitter will spawn at the end of the root’s travel path instead. Thorn Spitters automatically attack Zyra’s target, dealing Magic Damage. Deadly Spines or Stranglethorns spawn additional Thorn Spitters for each extra enemy champion, large monster, or epic monster hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/a70c126505cb5ae0b82e0f09657a093b50bd91c8-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "1",
        "nameEn": "DEADLY SPINES",
        "nameAr": "الأشواك المميتة",
        "descAr": "تنتشر جذور الكرمة الكثيفة عبر الأرض وتنفجر متحولة إلى أشواك، فتلحق ضرر السحر بالأعداء ضمن المنطقة. توّلد زيرا أيضًا باصقة أشواك تلحق الضرر. مع كل إصابة للعدو، يزداد عدد باصقات الأشواك.",
        "descEn": "Thick vines spread through the ground and explode into spines, dealing magic damage to enemies within the area. Zyra will also spawn a Thorn Spitter, dealing damage. For each enemy hit the number of Thorn Spitters will increase.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/18b4b95cda0c2f9b44a6f78b3d5c8946c9bbc1dc-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "2",
        "nameEn": "RAMPANT GROWTH",
        "nameAr": "النمو المستفحل",
        "descAr": "تستثير زايرا جميع باصقات الأشواك القريبة منها. تتم إعادة ضبط مدة باصقات الأشواك الثائرة وتكسب صحةً إضافيةً وضرر هجومٍ إضافيًا.",
        "descEn": "Zyra enrages all Thorn Spitters near her. Enraged Thorn Spitters’ duration get reset and they gain bonus Health and bonus Attack Damage.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/9cf84134d32d87a462c28ccfedd80ca15c6f4d49-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "3",
        "nameEn": "GRASPING ROOTS",
        "nameAr": "الجذور القابضة",
        "descAr": "ترسل زايرا جذور الكرمة عبر الأرض للإيقاع بهدفها، فتلحق ضرر سحرٍ وتثبت الأعداء في طريقها. توّلد زايرا باصقة أشواك عندما تصيب جذور الكرمة العدو الأول، أو بعد إلقاء القدرة إن لم تصب أي عدو.",
        "descEn": "Zyra sends forth vines through the ground to ensnare her target, dealing Magic Damage and rooting enemies they come across. Zyra spawns a Thorn Spitter when the vines hit the first enemy, or after the skill is cast if no enemy is hit.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/1b06869777426fb1946924d154ff3beb33332a60-96x96.jpg?accountingTag=WR"
      },
      {
        "slot": "4",
        "nameEn": "STRANGLETHORNS",
        "nameAr": "الأشواك الخانقة",
        "descAr": "تستدعي زايرا دغلًا هائلًا في موقع مستهدف، فيلحق ضرر سحر بالأعداء مع اتساع نطاقه، ويطيح بهم في الهواء مع انكماشه. عند إصابة بطلٍ معادٍ، تتولد باصقة أشواك.",
        "descEn": "Zyra summons a massive thicket at a target location, dealing Magic Damage to enemies as it expands and knocking them airborne as it contracts. When enemy champions are hit, a Thorn Spitter will spawn.",
        "icon": "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/07d45db9dca335fe0f579b1ab08f007fb51ead28-96x96.jpg?accountingTag=WR"
      }
    ]
  }
};
