// AUTO-GENERATED from verified team-comps & meta guide (2026-12-27).
// Strictly separates LoL PC (Patch 26.24) and Wild Rift (Patch 7.3i). No source URLs included.

export interface MetaChampCard {
  id: string;
  name: string;
  tier: string;
  winRate?: string;
  games?: string;
  reason: string;
}

export interface TeamCompMember {
  role: string;
  id: string;
  name: string;
  rune: string;
  items: string[];
}

export interface TeamCompEntry {
  id: string;
  titleAr: string;
  styleEn: string;
  difficulty: string;
  members: TeamCompMember[];
  synergy: string;
  winCondition: string;
  plan: { early: string; mid: string; late: string };
  weakness: string;
}

export const META_LAST_UPDATED_AR = '27 ديسمبر 2026';
export const META_LAST_UPDATED_EN = 'Dec 27, 2026';

export const LOL_TOP5_META: Record<'Top' | 'Jungle' | 'Mid' | 'ADC' | 'Support', MetaChampCard[]> = {
  "Top": [
    {
      "id": "Fiora",
      "name": "Fiora",
      "tier": "S+",
      "winRate": "52.42%",
      "games": "71,778",
      "reason": "تفوز بالمواجهة الفردية وتضغط على المسار الجانبي طوال المباراة."
    },
    {
      "id": "Zaahen",
      "name": "Zaahen",
      "tier": "S+",
      "winRate": "52.98%",
      "games": "60,151",
      "reason": "قوي في القتال الطويل ويبقى صامدًا يواصل الهجوم في الوقت نفسه."
    },
    {
      "id": "Olaf",
      "name": "Olaf",
      "tier": "S",
      "winRate": "52.24%",
      "games": "51,703",
      "reason": "يندفع نحو الهدف ولا يمكن إيقافه بمهارات التقييد."
    },
    {
      "id": "Camille",
      "name": "Camille",
      "tier": "S",
      "winRate": "51.97%",
      "games": "73,732",
      "reason": "تحتجز هدفًا واحدًا وتقضي عليه، وتتحرك بسرعة في أرجاء الخريطة."
    },
    {
      "id": "Kayle",
      "name": "Kayle",
      "tier": "S-",
      "winRate": "53.71%",
      "games": "38,969",
      "reason": "ضعيفة في البداية، لكنها تصبح خطيرة جدًا عند الوصول إلى أواخر المباراة."
    }
  ],
  "Jungle": [
    {
      "id": "Chogath",
      "name": "Cho'Gath",
      "tier": "S+",
      "winRate": "53.22%",
      "games": "70,334",
      "reason": "يزداد حجمًا مع كل إقصاء ويؤمّن التنين والبارون بضربة واحدة قوية."
    },
    {
      "id": "Sion",
      "name": "Sion",
      "tier": "S+",
      "winRate": "57.22%",
      "games": "87,036",
      "reason": "أعلى نسبة فوز في القائمة، لكن انتبه إلى أن معظم مبارياته كانت قبل تعديل 15 ديسمبر."
    },
    {
      "id": "Lillia",
      "name": "Lillia",
      "tier": "S",
      "winRate": "53.43%",
      "games": "74,114",
      "reason": "سريعة ويصعب الإمساك بها، وتنوّم الفريق المنافس في القتال الجماعي الكبير."
    },
    {
      "id": "JarvanIV",
      "name": "Jarvan IV",
      "tier": "S",
      "winRate": "51.72%",
      "games": "127,074",
      "reason": "يبدأ القتال بنفسه ويحبس الأعداء في مكان واحد."
    },
    {
      "id": "RekSai",
      "name": "Rek'Sai",
      "tier": "S-",
      "winRate": "53.21%",
      "games": "22,325",
      "reason": "قوية مبكرًا وتضغط على المسارات قبل أن يقوى الفريق المنافس."
    }
  ],
  "Mid": [
    {
      "id": "Ekko",
      "name": "Ekko",
      "tier": "S+",
      "winRate": "53.35%",
      "games": "81,077",
      "reason": "بقي في القمة رغم إضعافه في التحديث، ويمكنه العودة بالزمن إذا أخطأ."
    },
    {
      "id": "Vladimir",
      "name": "Vladimir",
      "tier": "S+",
      "winRate": "53.01%",
      "games": "65,777",
      "reason": "يعالج نفسه ويلحق الضرر بالفريق المنافس كله في أواخر المباراة."
    },
    {
      "id": "Ahri",
      "name": "Ahri",
      "tier": "S",
      "winRate": "52.95%",
      "games": "165,307",
      "reason": "الأكثر اختيارًا في المسار الأوسط، آمنة وسريعة وتمسك الهدف بمهارة واحدة."
    },
    {
      "id": "Katarina",
      "name": "Katarina",
      "tier": "S",
      "winRate": "52.46%",
      "games": "97,262",
      "reason": "إذا دخلت القتال في التوقيت الصحيح تقضي على الفريق المنافس تباعًا."
    },
    {
      "id": "Galio",
      "name": "Galio",
      "tier": "S",
      "winRate": "52.34%",
      "games": "72,447",
      "reason": "صلب أمام السحرة وينتقل جوًا لمساعدة حلفائه في أي مكان."
    }
  ],
  "ADC": [
    {
      "id": "Zeri",
      "name": "Zeri",
      "tier": "S+",
      "winRate": "52.77%",
      "games": "87,669",
      "reason": "سريعة جدًا ويصعب الإمساك بها، ويزداد ضررها مع طول القتال."
    },
    {
      "id": "Jinx",
      "name": "Jinx",
      "tier": "S",
      "winRate": "52.58%",
      "games": "153,924",
      "reason": "عندما تسقط هدفًا تزداد سرعتها في الحركة والهجوم وتواصل القضاء على البقية."
    },
    {
      "id": "KogMaw",
      "name": "Kog'Maw",
      "tier": "S-",
      "winRate": "54.06%",
      "games": "38,697",
      "reason": "أعلى نسبة فوز بين الرماة، يذيب المدافعين من مسافة بعيدة."
    },
    {
      "id": "Twitch",
      "name": "Twitch",
      "tier": "A+",
      "winRate": "52.79%",
      "games": "91,334",
      "reason": "يظهر من التخفي ويلحق الضرر بالفريق المنافس كله دفعة واحدة."
    },
    {
      "id": "Jhin",
      "name": "Jhin",
      "tier": "A",
      "winRate": "51.93%",
      "games": "305,600",
      "reason": "أكثر رامٍ اختيارًا في هذا التحديث، ضرباته قوية ومداه طويل."
    }
  ],
  "Support": [
    {
      "id": "Thresh",
      "name": "Thresh",
      "tier": "S+",
      "winRate": "52.77%",
      "games": "202,221",
      "reason": "أكثر داعم اختيارًا، يمسك الهدف ويحمي حليفه في الوقت نفسه."
    },
    {
      "id": "Senna",
      "name": "Senna",
      "tier": "S",
      "winRate": "53.53%",
      "games": "91,062",
      "reason": "أعلى نسبة فوز في القائمة، ويزداد ضررها كلما طالت المباراة."
    },
    {
      "id": "Rell",
      "name": "Rell",
      "tier": "S",
      "winRate": "52.95%",
      "games": "59,718",
      "reason": "تندفع إلى وسط الفريق المنافس وتجمع أفراده في مكان واحد."
    },
    {
      "id": "Nami",
      "name": "Nami",
      "tier": "S",
      "winRate": "52.38%",
      "games": "189,686",
      "reason": "تعالج حليفها وتزيد سرعته وتوقف الأعداء بموجة كبيرة."
    },
    {
      "id": "Blitzcrank",
      "name": "Blitzcrank",
      "tier": "S-",
      "winRate": "52.93%",
      "games": "123,421",
      "reason": "سحبة واحدة منه كفيلة بقلب مجرى المباراة بأكملها."
    }
  ]
};

export const WR_TOP5_META: Record<'Baron' | 'Jungle' | 'Mid' | 'Dragon' | 'Support', MetaChampCard[]> = {
  "Baron": [
    {
      "id": "Mordekaiser",
      "name": "Mordekaiser",
      "tier": "S+",
      "reason": "قدرته القصوى تعزل عدوًا واحدًا وتجبره على القتال بمفرده بعيدًا عن فريقه."
    },
    {
      "id": "Ambessa",
      "name": "Ambessa",
      "tier": "S+",
      "reason": "كثيرة الحركة ويصعب الإمساك بها، وقدرتها القصوى تمسك الهدف ولا يمكن إيقافها."
    },
    {
      "id": "Shen",
      "name": "Shen",
      "tier": "S+",
      "reason": "يحمي حليفه في أي مكان من الخريطة وينتقل إليه فورًا."
    },
    {
      "id": "Aatrox",
      "name": "Aatrox",
      "tier": "S",
      "reason": "يعالج نفسه أثناء القتال، فيفوز بالمعارك الطويلة في المسار."
    },
    {
      "id": "KSante",
      "name": "K'Sante",
      "tier": "S+",
      "reason": "صلب جدًا ولا يزال قادرًا على القضاء على هدف هش بمفرده."
    }
  ],
  "Jungle": [
    {
      "id": "Shyvana",
      "name": "Shyvana",
      "tier": "S+",
      "reason": "تجمع الموارد بسرعة، وعندما تتحول تصبح قوية جدًا في القتال الجماعي."
    },
    {
      "id": "LeeSin",
      "name": "Lee Sin",
      "tier": "S+",
      "reason": "سريع ويضغط مبكرًا، ويستطيع إخراج الهدف من موقعه بركلة واحدة."
    },
    {
      "id": "Nidalee",
      "name": "Nidalee",
      "tier": "S+",
      "reason": "إذا أصاب رمحها الهدف، تقضي عليه بسرعة كبيرة."
    },
    {
      "id": "Amumu",
      "name": "Amumu",
      "tier": "S+",
      "reason": "يندفع إلى وسط الأعداء وتثبت قدرته القصوى جميع من حوله."
    },
    {
      "id": "Viego",
      "name": "Viego",
      "tier": "S",
      "reason": "كلما قضى على عدو استولى على هيئته وواصل القتال."
    }
  ],
  "Mid": [
    {
      "id": "Hwei",
      "name": "Hwei",
      "tier": "S+",
      "reason": "مداه طويل ويمتلك حلًا لكل موقف في القتال."
    },
    {
      "id": "Orianna",
      "name": "Orianna",
      "tier": "S+",
      "reason": "قدرتها القصوى إذا أصابت في التوقيت الصحيح تحسم القتال الجماعي وحدها."
    },
    {
      "id": "Lissandra",
      "name": "Lissandra",
      "tier": "S+",
      "reason": "تثبّت أي بطل سريع في مكانه، مما يجعلها آمنة ضد من يندفع نحوها."
    },
    {
      "id": "Galio",
      "name": "Galio",
      "tier": "S+",
      "reason": "صلب أمام السحرة وينتقل جوًا لمساعدة حلفائه بسرعة."
    },
    {
      "id": "Viktor",
      "name": "Viktor",
      "tier": "S+",
      "reason": "ينظف موجة الأتباع بسرعة ويلحق ضررًا كبيرًا في أواخر المباراة."
    }
  ],
  "Dragon": [
    {
      "id": "Ezreal",
      "name": "Ezreal",
      "tier": "S+",
      "reason": "مداه طويل ويجيد الإفلات من الخطر، ولا يزال قويًا بعد تعديل 7.3i."
    },
    {
      "id": "Smolder",
      "name": "Smolder",
      "tier": "S+",
      "reason": "ضعيف في البداية، لكن كلما جمع تكدساته أصبح خطيرًا في أواخر المباراة."
    },
    {
      "id": "Corki",
      "name": "Corki",
      "tier": "S+",
      "reason": "ضرره مختلط، لذا يصعب بناء دفاع واحد فعال ضده."
    },
    {
      "id": "Xayah",
      "name": "Xayah",
      "tier": "S",
      "reason": "تحمي نفسها بالريش وقدرتها القصوى، فيصعب على الخصوم الوصول إليها."
    },
    {
      "id": "Sivir",
      "name": "Sivir",
      "tier": "S",
      "reason": "تنظف موجة الأتباع في ثوانٍ وتزيد سرعة فريقها بأكمله."
    }
  ],
  "Support": [
    {
      "id": "Braum",
      "name": "Braum",
      "tier": "S",
      "reason": "يصد الهجمات عن فريقه ويوقف كل من يقترب منه."
    },
    {
      "id": "Thresh",
      "name": "Thresh",
      "tier": "S",
      "reason": "يمسك الهدف من مسافة بعيدة ويسحب حليفه إلى بر الأمان."
    },
    {
      "id": "Sona",
      "name": "Sona",
      "tier": "S",
      "reason": "تعالج فريقها وتعزز قوته طوال القتال دون توقف."
    },
    {
      "id": "Leona",
      "name": "Leona",
      "tier": "S",
      "reason": "تندفع نحو الهدف وتثبته في مكانه حتى يقضي عليه فريقها."
    },
    {
      "id": "Milio",
      "name": "Milio",
      "tier": "S",
      "reason": "أصبح درعه أقوى في تحديث 7.3i، ويحمي الرامي بكفاءة عالية."
    }
  ]
};

export const LOL_TEAM_COMPS: TeamCompEntry[] = [
  {
    "id": "lol-comp-1",
    "titleAr": "قتال جماعي وضرب منطقة",
    "styleEn": "Teamfight / AoE",
    "difficulty": "متوسط",
    "members": [
      {
        "role": "Top",
        "id": "Zaahen",
        "name": "Zaahen",
        "rune": "Conqueror",
        "items": [
          "Trinity Force",
          "Stridebreaker",
          "Death's Dance",
          "Endless Hunger"
        ]
      },
      {
        "role": "Jungle",
        "id": "Lillia",
        "name": "Lillia",
        "rune": "Conqueror",
        "items": [
          "Liandry's Torment",
          "Riftmaker",
          "Zhonya's Hourglass"
        ]
      },
      {
        "role": "Mid",
        "id": "Vladimir",
        "name": "Vladimir",
        "rune": "Stormraider's Surge",
        "items": [
          "Stormsurge",
          "Rabadon's Deathcap",
          "Shadowflame"
        ]
      },
      {
        "role": "ADC",
        "id": "Zeri",
        "name": "Zeri",
        "rune": "Lethal Tempo",
        "items": [
          "Yun Tal Wildarrows",
          "Runaan's Hurricane",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Rell",
        "name": "Rell",
        "rune": "Aftershock",
        "items": [
          "Zeke's Convergence",
          "Knight's Vow",
          "Locket of the Iron Solari"
        ]
      }
    ],
    "synergy": "تعتمد الفكرة على أن الأبطال الخمسة يفضلون القتال الطويل متقاربين من بعضهم. تجمع Rell الخصوم في مكان واحد، وتنوّمهم Lillia بقدرتها القصوى، ثم يواصل Vladimir وZeri وZaahen إلحاق الضرر في المنطقة كلها دون توقف. كلما طال القتال، ازدادت قوة هذه التشكيلة لأن ضررها مستمر وليس مجرد ضربة واحدة.",
    "winCondition": "إجبار الخصم على قتال جماعي حول هدف مهم مثل التنين أو البارون، وإطالة أمد القتال أثناء تمركزك في ممر ضيق يضطر الخصم إلى عبوره.",
    "plan": {
      "early": "العب بهدوء واجمع الذهب. تحتاج Lillia إلى التجول بين الوحوش لترتفع قوتها، وVladimir ضعيف مبكرًا فلا تدخل قتالات كبيرة دون داعٍ.",
      "mid": "ابدأ بالتجمع حول التنين. بمجرد أن تجد Rell أو Lillia فرصة للدخول على خصمين أو ثلاثة معًا، اندفعوا جميعًا دفعة واحدة.",
      "late": "أنتم الأقوى في القتال الجماعي الكامل. تحركوا معًا دائمًا، ولا تتركوا أحدًا يمشي بمفرده في منطقة مكشوفة."
    },
    "weakness": "تضعف أمام تشكيلات الهجوم من بعيد التي تستنزف صحتك قبل القتال، وأمام من يشتتون الفريق ويصطادون عضوًا واحدًا بمفرده. وإذا رفض الخصم القتال الجماعي وواصل دفع المسارات الجانبية، فستعاني هذه التشكيلة."
  },
  {
    "id": "lol-comp-2",
    "titleAr": "اصطياد واحد لوحده",
    "styleEn": "Pick",
    "difficulty": "متوسط",
    "members": [
      {
        "role": "Top",
        "id": "Camille",
        "name": "Camille",
        "rune": "Grasp of the Undying",
        "items": [
          "Trinity Force",
          "Ravenous Hydra",
          "Death's Dance",
          "Sterak's Gage"
        ]
      },
      {
        "role": "Jungle",
        "id": "JarvanIV",
        "name": "Jarvan IV",
        "rune": "Conqueror",
        "items": [
          "Black Cleaver",
          "Death's Dance",
          "Eclipse"
        ]
      },
      {
        "role": "Mid",
        "id": "Ahri",
        "name": "Ahri",
        "rune": "Electrocute",
        "items": [
          "Malignance",
          "Shadowflame",
          "Zhonya's Hourglass"
        ]
      },
      {
        "role": "ADC",
        "id": "Jhin",
        "name": "Jhin",
        "rune": "Fleet Footwork",
        "items": [
          "Hubris",
          "Phantom Dancer",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Thresh",
        "name": "Thresh",
        "rune": "Aftershock",
        "items": [
          "Locket of the Iron Solari",
          "Knight's Vow",
          "Zeke's Convergence"
        ]
      }
    ],
    "synergy": "يمتلك كل بطل في هذه التشكيلة طريقة لإمساك هدف واحد وتثبيته في مكانه. تحبس Camille الهدف داخل دائرة بقدرتها القصوى فلا يستطيع الخروج، ويغلق Jarvan طريقه، وتسحره Ahri بالـ Charm، ويسحبه Thresh بالخطاف، ويكمل Jhin من مسافة بعيدة. إذا أصابت إحدى هذه المهارات، يتابع البقية ويسقط الهدف قبل وصول فريقه.",
    "winCondition": "اصطياد عضو مهم من الخصم أثناء تحركه بمفرده أو وضعه للرؤية، ثم القضاء عليه وأخذ هدف كبير بمواجهة خمسة ضد أربعة.",
    "plan": {
      "early": "يزور Jarvan المسارات مبكرًا لأن تدخلاته قوية منذ بداية المباراة. يضغط Thresh وJhin في المسار السفلي ويحاولان إمساك خصم بالخطاف.",
      "mid": "تحركوا في الغابة معًا وضعوا رؤية عميقة في جانب الخصم. أي خصم يظهر بمفرده على الخريطة يصبح هدفكم.",
      "late": "لا تدخل قتال خمسة ضد خمسة وأنتم متعادلون. انتظر خطأ الخصم، واصطد هدفًا واحدًا، ثم خذ البارون أو أحد الأبراج."
    },
    "weakness": "تضعف أمام الفرق التي تتحرك متجمعة دائمًا ولا تترك أحدًا بمفرده، وأمام الأبطال الصلبين الذين يصعب القضاء عليهم سريعًا حتى بعد الإمساك بهم. وإذا فشلت أول محاولة للإمساك، تفقد التشكيلة أهم سلاح لديها."
  },
  {
    "id": "lol-comp-3",
    "titleAr": "ضرب من بعيد وحصار برج",
    "styleEn": "Poke / Siege",
    "difficulty": "صعب",
    "members": [
      {
        "role": "Top",
        "id": "Gangplank",
        "name": "Gangplank",
        "rune": "Deathfire Touch",
        "items": [
          "Essence Reaver",
          "The Collector",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Jungle",
        "id": "Zyra",
        "name": "Zyra",
        "rune": "Electrocute",
        "items": [
          "Liandry's Torment",
          "Shadowflame",
          "Zhonya's Hourglass"
        ]
      },
      {
        "role": "Mid",
        "id": "Hwei",
        "name": "Hwei",
        "rune": "Arcane Comet",
        "items": [
          "Blackfire Torch",
          "Shadowflame",
          "Rabadon's Deathcap"
        ]
      },
      {
        "role": "ADC",
        "id": "Ziggs",
        "name": "Ziggs",
        "rune": "Arcane Comet",
        "items": [
          "Luden's Echo",
          "Shadowflame",
          "Rabadon's Deathcap"
        ]
      },
      {
        "role": "Support",
        "id": "Senna",
        "name": "Senna",
        "rune": "Deathfire Touch",
        "items": [
          "Black Cleaver",
          "Statikk Shiv",
          "Rapid Firecannon",
          "Infinity Edge"
        ]
      }
    ],
    "synergy": "يهاجم الأبطال الخمسة من مسافة بعيدة. يستنزف Hwei وZiggs وZyra وSenna صحة الخصم وهو واقف تحت برجه، بينما يضغط Gangplank ببراميله وقدرته القصوى في أي مكان من الخريطة. ويجد الخصم نفسه أمام خيارين سيئين: إما البقاء واستنزاف صحته حتى يضطر إلى الانسحاب، وإما الاندفاع عليك وأنت مستعد له.",
    "winCondition": "استنزاف صحة الخصم من بعيد قبل أي قتال، ثم حصار البرج وإسقاطه وهو عاجز عن الدفاع، وتكرار ذلك مع برج تلو الآخر.",
    "plan": {
      "early": "العب في المسارات بهدوء واجمع الذهب. تستطيع Zyra الضغط مبكرًا بنباتاتها، لكن لا تخاطر بقتالات قريبة.",
      "mid": "تجمعوا أمام برج واحد وهاجموا من بعيد. إذا انخفضت صحة الخصم إلى النصف، فسيسقط البرج تقريبًا دون مقاومة.",
      "late": "حاصروا أبراج القاعدة من بعيد ولا تدخلوا إلى الداخل. وإذا اندفع الخصم نحوكم فجأة، تراجعوا مع مواصلة الهجوم ولا تقفوا للقتال المباشر."
    },
    "weakness": "تضعف أمام الدخول الإجباري السريع الذي يصل إليك قبل أن تتمكن من استنزاف صحة الخصم، كما تفعل تشكيلات Malphite وRell. تفتقر هذه التشكيلة إلى مدافع صلب يقف في الأمام، فإذا وصل الخصم إليكم فستنهار بسرعة."
  },
  {
    "id": "lol-comp-4",
    "titleAr": "حماية النجم",
    "styleEn": "Protect the Carry",
    "difficulty": "متوسط",
    "members": [
      {
        "role": "Top",
        "id": "Ornn",
        "name": "Ornn",
        "rune": "Grasp of the Undying",
        "items": [
          "Sunfire Aegis",
          "Thornmail",
          "Jak'Sho, The Protean"
        ]
      },
      {
        "role": "Jungle",
        "id": "Ivern",
        "name": "Ivern",
        "rune": "Summon Aery",
        "items": [
          "Redemption",
          "Moonstone Renewer",
          "Ardent Censer"
        ]
      },
      {
        "role": "Mid",
        "id": "Galio",
        "name": "Galio",
        "rune": "Stormraider's Surge",
        "items": [
          "Hollow Radiance",
          "Imperial Mandate",
          "Zhonya's Hourglass"
        ]
      },
      {
        "role": "ADC",
        "id": "KogMaw",
        "name": "Kog'Maw",
        "rune": "Lethal Tempo",
        "items": [
          "Guinsoo's Rageblade",
          "Navori Flickerblade",
          "Terminus",
          "Jak'Sho, The Protean"
        ]
      },
      {
        "role": "Support",
        "id": "Lulu",
        "name": "Lulu",
        "rune": "Summon Aery",
        "items": [
          "Ardent Censer",
          "Mikael's Blessing",
          "Moonstone Renewer"
        ]
      }
    ],
    "synergy": "يمتلك Kog'Maw ضررًا ضخمًا من مسافة بعيدة لكنه هش ويفتقر إلى وسائل الهروب. لذا يتولى الأربعة الباقون مهمة إبقائه على قيد الحياة: تحميه Lulu بالدرع وتضخّم حجمه بقدرتها القصوى، ويمنحه Ivern دروعًا ويرسل Daisy للوقوف أمامه، وينزل عليه Galio بقدرته القصوى إذا اقترب منه خصم، بينما يقف Ornn في الخط الأمامي ويطوّر أدوات الفريق في أواخر المباراة. وطالما بقي Kog'Maw حيًا يهاجم، يفوز الفريق.",
    "winCondition": "تمكين Kog'Maw من إكمال ثلاث أدوات بأمان، ثم يصبح أي قتال جماعي في صالحك طالما بقي في الخلف يهاجم بحرية.",
    "plan": {
      "early": "أهم أولوية هي ألا يسقط Kog'Maw وألا يخسر الكثير من الذهب. يركز Ivern على زيارة المسار السفلي للحماية أكثر من الهجوم.",
      "mid": "تجمعوا حول Kog'Maw في كل تحرك. لا تتركوه يتحرك بمفرده أبدًا، حتى لو كان ذاهبًا لجمع موجة قريبة.",
      "late": "يطوّر Ornn أدوات Kog'Maw أولًا. وفي القتال، يقف الأربعة حوله بينما يضرب Kog'Maw أقرب هدف أمامه دون التقدم."
    },
    "weakness": "تضعف أمام الأبطال الذين يصلون إلى الصف الخلفي بسرعة ويقضون على Kog'Maw قبل تدخل الحماية، وأمام الهجوم البعيد الذي يستنزف صحته في موضعه. وإذا سقط Kog'Maw مبكرًا في القتال، تفقد التشكيلة معظم ضررها لأنه مرتكز فيه."
  },
  {
    "id": "lol-comp-5",
    "titleAr": "دفع خط جانبي",
    "styleEn": "Split Push",
    "difficulty": "صعب",
    "members": [
      {
        "role": "Top",
        "id": "Fiora",
        "name": "Fiora",
        "rune": "Conqueror",
        "items": [
          "Ravenous Hydra",
          "Trinity Force",
          "Death's Dance",
          "Endless Hunger"
        ]
      },
      {
        "role": "Jungle",
        "id": "Nocturne",
        "name": "Nocturne",
        "rune": "Hail of Blades",
        "items": [
          "Profane Hydra",
          "Axiom Arc",
          "Voltaic Cyclosword"
        ]
      },
      {
        "role": "Mid",
        "id": "TwistedFate",
        "name": "Twisted Fate",
        "rune": "Arcane Comet",
        "items": [
          "Rod of Ages",
          "Lich Bane",
          "Rapid Firecannon",
          "Zhonya's Hourglass"
        ]
      },
      {
        "role": "ADC",
        "id": "Jinx",
        "name": "Jinx",
        "rune": "Lethal Tempo",
        "items": [
          "Hexoptics C44",
          "Runaan's Hurricane",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Janna",
        "name": "Janna",
        "rune": "Summon Aery",
        "items": [
          "Moonstone Renewer",
          "Redemption",
          "Dawncore"
        ]
      }
    ],
    "synergy": "تعد Fiora من أقوى الأبطال في القتال الفردي على المسار الجانبي، لذلك تدفع بمفردها وتهدد البرج. إذا أرسل الخصم ضدها بطلًا واحدًا فستتغلب عليه غالبًا، وإذا أرسل اثنين يستطيع Twisted Fate وNocturne الظهور فجأة في جانب آخر من الخريطة لمعاقبته، أو الانتقال إلى Fiora نفسها وقلب القتال. وتتولى Jinx وJanna مع بقية الفريق تنظيف الموجات بسرعة والتراجع بأمان إذا حاول الخصم الهجوم عليهم.",
    "winCondition": "وضع الخصم أمام معادلة صعبة: إما أن يترك Fiora تسقط الأبراج بمفردها، وإما أن يرسل إليها عددًا كبيرًا من لاعبيه فيخسر أهدافًا في الجانب الآخر.",
    "plan": {
      "early": "تلعب Fiora في مسارها وتجمع الذهب، ويركز Nocturne على الوصول إلى المستوى السادس لأن قدرته القصوى هي مفتاح الخطة.",
      "mid": "تدفع Fiora المسار المقابل لمكان التنين أو البارون. وبمجرد تحرك الخصم نحوها، يبدأ بقية الفريق بالهدف أو يضغط على أحد الأبراج.",
      "late": "كرروا الخطة نفسها ضد أبراج القاعدة. ولا تدخلوا قتال خمسة ضد خمسة إلا إذا وصلت Fiora من خلف الخصم في التوقيت الصحيح."
    },
    "weakness": "تضعف أمام الدخول الإجباري السريع على الأربعة المجتمعين قبل أن تتمكن Fiora من تحقيق أي مكسب، وأمام بطل يستطيع الصمود ضدها بمفرده وإيقاف دفعها. وتحتاج هذه التشكيلة إلى تنسيق وتوقيت دقيقين، لذا تصعب على فريق غير متفاهم."
  },
  {
    "id": "lol-comp-6",
    "titleAr": "بداية نارية وكرة ثلج",
    "styleEn": "Early Snowball",
    "difficulty": "سهل",
    "members": [
      {
        "role": "Top",
        "id": "Olaf",
        "name": "Olaf",
        "rune": "Conqueror",
        "items": [
          "Stridebreaker",
          "Experimental Hexplate",
          "Death's Dance"
        ]
      },
      {
        "role": "Jungle",
        "id": "XinZhao",
        "name": "Xin Zhao",
        "rune": "Conqueror",
        "items": [
          "Titanic Hydra",
          "Black Cleaver",
          "Death's Dance"
        ]
      },
      {
        "role": "Mid",
        "id": "Annie",
        "name": "Annie",
        "rune": "Electrocute",
        "items": [
          "Malignance",
          "Hextech Rocketbelt",
          "Shadowflame"
        ]
      },
      {
        "role": "ADC",
        "id": "Draven",
        "name": "Draven",
        "rune": "Lethal Tempo",
        "items": [
          "Bloodthirster",
          "Hexoptics C44",
          "Infinity Edge"
        ]
      },
      {
        "role": "Support",
        "id": "Alistar",
        "name": "Alistar",
        "rune": "Aftershock",
        "items": [
          "Locket of the Iron Solari",
          "Zeke's Convergence",
          "Knight's Vow"
        ]
      }
    ],
    "synergy": "يتمتع الأبطال الخمسة بقوة كبيرة منذ الدقائق الأولى من المباراة. يستطيع Draven وAlistar تحقيق الإقصاءات في المسار السفلي مبكرًا، وتدخلات Xin Zhao قوية منذ البداية، وتقدر Annie عند الوصول إلى المستوى السادس على القضاء على خصمها بضربة واحدة مع دبها، بينما يندفع Olaf نحو الخصوم وتمنع قدرته القصوى إيقافه. تقوم الفكرة على التفوق المبكر وأخذ الذهب والأبراج والتنانين لتكبير الفارق بسرعة.",
    "winCondition": "إنهاء المباراة مبكرًا عبر بناء تقدم كبير في أول ربع ساعة وخنق الخصم قبل أن يبلغ أبطاله ذروة قوتهم.",
    "plan": {
      "early": "اضغطوا في جميع المسارات وادخلوا قتالات صغيرة بثقة. يزور Xin Zhao المسار الذي يضمن فيه إقصاءً فعليًا لا أي مسار عشوائيًا.",
      "mid": "حوّلوا الإقصاءات إلى أبراج وتنانين فورًا ولا تهدروا الوقت في التجول داخل الغابة دون تقدم. تجمعوا وحاصروا الخصم في قاعدته.",
      "late": "إذا طالت المباراة دون تقدم واضح، فأنتم في مأزق. اعتمدوا على اصطياد هدف واحد بمفرده وحسم الموقف بسرعة، وتجنبوا القتالات الطويلة المتعادلة."
    },
    "weakness": "تضعف أمام الفرق التي تلعب بهدوء في البداية وتنتظر حتى تزداد قوتها، وأمام من يجيدون إبعادكم وإفشال اندفاعاتكم. وإذا مضت البداية دون إقصاءات، تفقد التشكيلة ميزتها وتضعف مع مرور الوقت."
  },
  {
    "id": "lol-comp-7",
    "titleAr": "قوة تنمو مع الوقت",
    "styleEn": "Scaling",
    "difficulty": "متوسط",
    "members": [
      {
        "role": "Top",
        "id": "Kayle",
        "name": "Kayle",
        "rune": "Press the Attack",
        "items": [
          "Nashor's Tooth",
          "Dusk and Dawn",
          "Rabadon's Deathcap",
          "Shadowflame"
        ]
      },
      {
        "role": "Jungle",
        "id": "Chogath",
        "name": "Cho'Gath",
        "rune": "Hail of Blades",
        "items": [
          "Heartsteel",
          "Dead Man's Plate",
          "Force of Nature",
          "Jak'Sho, The Protean"
        ]
      },
      {
        "role": "Mid",
        "id": "Vladimir",
        "name": "Vladimir",
        "rune": "Stormraider's Surge",
        "items": [
          "Stormsurge",
          "Rabadon's Deathcap",
          "Shadowflame"
        ]
      },
      {
        "role": "ADC",
        "id": "Jinx",
        "name": "Jinx",
        "rune": "Lethal Tempo",
        "items": [
          "Hexoptics C44",
          "Runaan's Hurricane",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Senna",
        "name": "Senna",
        "rune": "Deathfire Touch",
        "items": [
          "Black Cleaver",
          "Statikk Shiv",
          "Rapid Firecannon",
          "Infinity Edge"
        ]
      }
    ],
    "synergy": "يزداد كل بطل في هذه التشكيلة خطورة كلما طالت المباراة. تتطور Kayle مع المستويات حتى تتحول إلى بطلة تضرب من بعيد بسرعة عالية، ويزيد Cho'Gath حجمه وصحته في كل مرة يلتهم فيها بقدرته القصوى، بينما يصبح Vladimir وJinx قوة هائلة في القتال الجماعي بأواخر المباراة، ويزداد مدى Senna وضررها مع كل روح تجمعها. لا تسعى هذه التشكيلة إلى الفوز مبكرًا، بل إلى تجاوز البداية بأمان ثم الهيمنة.",
    "winCondition": "الوصول إلى أواخر المباراة دون خسارة فادحة؛ فبعد ثلاث أدوات لكل بطل يميل القتال الجماعي بوضوح لصالحكم.",
    "plan": {
      "early": "العبوا بأسلوب دفاعي وتجنبوا الموت. التضحية بقليل من الذهب في المسار مقبولة، لكن الأهم عدم منح إقصاءات مجانية. يلتهم Cho'Gath الوحوش الكبيرة لزيادة قوته.",
      "mid": "نظفوا الموجات من تحت البرج ولا تدخلوا قتالًا على تنين قد تخسرونه بشدة. اتركوا الهدف مقابل جمع الذهب في مكان آخر.",
      "late": "تجمعوا وتحركوا معًا. تحمي Kayle أهم حليف بقدرتها القصوى، وتضرب Jinx من الخلف، ويقف Cho'Gath في الأمام."
    },
    "weakness": "تضعف أمام تشكيلات البداية النارية التي تحسم المباراة قبل نموكم، مثل تشكيلة رقم 6 تحديدًا. وإذا استحوذ الخصم على أبراج وتنانين كثيرة مبكرًا، فقد لا تصلون أصلًا إلى مرحلة قوتكم."
  },
  {
    "id": "lol-comp-8",
    "titleAr": "دخول إجباري",
    "styleEn": "Hard Engage",
    "difficulty": "سهل",
    "members": [
      {
        "role": "Top",
        "id": "Malphite",
        "name": "Malphite",
        "rune": "Arcane Comet",
        "items": [
          "Sunfire Aegis",
          "Thornmail",
          "Frozen Heart"
        ]
      },
      {
        "role": "Jungle",
        "id": "Sion",
        "name": "Sion",
        "rune": "Grasp of the Undying",
        "items": [
          "Sunfire Aegis",
          "Unending Despair",
          "Abyssal Mask"
        ]
      },
      {
        "role": "Mid",
        "id": "Katarina",
        "name": "Katarina",
        "rune": "Electrocute",
        "items": [
          "Lich Bane",
          "Shadowflame",
          "Zhonya's Hourglass"
        ]
      },
      {
        "role": "ADC",
        "id": "MissFortune",
        "name": "Miss Fortune",
        "rune": "First Strike",
        "items": [
          "Bloodthirster",
          "The Collector",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Rell",
        "name": "Rell",
        "rune": "Aftershock",
        "items": [
          "Zeke's Convergence",
          "Knight's Vow",
          "Locket of the Iron Solari"
        ]
      }
    ],
    "synergy": "لا تنتظر هذه التشكيلة إذن الخصم لبدء القتال. يقفز Malphite بقدرته القصوى إلى وسط الفريق المنافس، ويندفع Sion نحوهم بقوة، وتدخل Rell لتجميعهم معًا. وبمجرد أن يتجمع الخصوم ويتثبتوا، تطلق Miss Fortune قدرتها القصوى عليهم جميعًا، وتندفع Katarina وسطهم حيث يعيد كل إقصاء تجديد قدراتها لمواصلة القضاء على البقية.",
    "winCondition": "اغتنام لحظة تجمع الخصم، والاندفاع بكل القدرات دفعة واحدة لحسم القتال في ثوانٍ.",
    "plan": {
      "early": "ركزوا على الوصول إلى المستوى السادس بأمان؛ فقبل ذلك تكون قدرات الدخول ناقصة فلا تجبروا قتالًا كبيرًا.",
      "mid": "تحركوا متجمعين حول التنين والممرات الضيقة. وبمجرد رؤية ثلاثة من الخصم قريبين من بعضهم، اندفعوا فورًا دون تردد.",
      "late": "طبقوا الفكرة نفسها لكن بحساب أدق، لأن خطأً واحدًا في الدخول قد يكلفكم المباراة. انتظروا تجمع الخصم حول البارون أو أحد الأبراج."
    },
    "weakness": "تضعف أمام قدرات فك الاشتباك القوية التي تبعدكم بعد الدخول، وأمام الفرق المتفرقة التي تتجنب التجمع في بقعة واحدة. كما ينخفض ضرر التشكيلة بشدة إذا أُوقفت Katarina وMiss Fortune في بداية القتال."
  },
  {
    "id": "lol-comp-9",
    "titleAr": "فك الاشتباك والرجوع المنظم",
    "styleEn": "Disengage",
    "difficulty": "متوسط",
    "members": [
      {
        "role": "Top",
        "id": "Poppy",
        "name": "Poppy",
        "rune": "Grasp of the Undying",
        "items": [
          "Sundered Sky",
          "Winter's Approach",
          "Thornmail"
        ]
      },
      {
        "role": "Jungle",
        "id": "Kindred",
        "name": "Kindred",
        "rune": "Press the Attack",
        "items": [
          "Kraken Slayer",
          "The Collector",
          "Lord Dominik's Regards",
          "Infinity Edge"
        ]
      },
      {
        "role": "Mid",
        "id": "Vex",
        "name": "Vex",
        "rune": "Electrocute",
        "items": [
          "Luden's Echo",
          "Shadowflame",
          "Zhonya's Hourglass"
        ]
      },
      {
        "role": "ADC",
        "id": "Xayah",
        "name": "Xayah",
        "rune": "Lethal Tempo",
        "items": [
          "Yun Tal Wildarrows",
          "Navori Flickerblade",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Nami",
        "name": "Nami",
        "rune": "Summon Aery",
        "items": [
          "Echoes of Helia",
          "Moonstone Renewer",
          "Ardent Censer"
        ]
      }
    ],
    "synergy": "صُممت هذه التشكيلة لمعاقبة من يندفع عليها. توقف Poppy كل من يقفز أو يندفع بسرعة نحو فريقها، وتبعد قدرتها القصوى الخصوم لمسافة شاسعة. وتعاقب Vex أصحاب الحركة السريعة وتصيبهم بالخوف، وتصبح Xayah غير قابلة للاستهداف لحظةً بقدرتها القصوى ثم تثبّت من يقترب منها، وتبطئ Nami الخصوم وتعالج حلفاءها وترفعهم بموجة كبيرة، بينما تمنع دائرة Kindred القصوى الموت داخلها. وهكذا يندفع الخصم بكل قوته فيجد نفسه عالقًا يتلقى الضرر.",
    "winCondition": "دفع الخصم إلى إهدار مهارات الدخول وقدراته القصوى دون نتيجة، ثم الهجوم المضاد وكسب القتال بينما قدراته غير جاهزة.",
    "plan": {
      "early": "العبوا بهدوء ودعوا Kindred تجمع علاماتها من الوحوش. لا تبادروا ببدء القتالات، فأنتم أقوى في رد الفعل.",
      "mid": "تمركزوا متقاربين حول الأهداف مع وجود Poppy وNami في الوسط. وإذا اندفع الخصم، فكوا الاشتباك أولًا ثم ردوا الهجوم.",
      "late": "احموا Xayah وKindred ولا تدعوا الفريق يتفرق؛ فالمعركة تبدأ بقرار الخصم وتنتهي لصالحكم."
    },
    "weakness": "تضعف أمام الهجوم البعيد الذي لا يحتاج إلى الاقتراب منكم، وأمام الدفع الجانبي الذي يجبركم على التفرق. فإذا رفض الخصم الاندفاع عليكم، تتراجع قيمة أدواتكم الدفاعية."
  },
  {
    "id": "lol-comp-10",
    "titleAr": "سلسلة ضربات جماعية في لحظة واحدة",
    "styleEn": "Wombo Combo",
    "difficulty": "صعب",
    "members": [
      {
        "role": "Top",
        "id": "Kennen",
        "name": "Kennen",
        "rune": "Electrocute",
        "items": [
          "Hextech Rocketbelt",
          "Shadowflame",
          "Zhonya's Hourglass"
        ]
      },
      {
        "role": "Jungle",
        "id": "MonkeyKing",
        "name": "Wukong",
        "rune": "Conqueror",
        "items": [
          "Trinity Force",
          "Black Cleaver",
          "Death's Dance"
        ]
      },
      {
        "role": "Mid",
        "id": "Yone",
        "name": "Yone",
        "rune": "Lethal Tempo",
        "items": [
          "Immortal Shieldbow",
          "Infinity Edge",
          "Death's Dance"
        ]
      },
      {
        "role": "ADC",
        "id": "Yunara",
        "name": "Yunara",
        "rune": "Lethal Tempo",
        "items": [
          "Yun Tal Wildarrows",
          "Runaan's Hurricane",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Neeko",
        "name": "Neeko",
        "rune": "Arcane Comet",
        "items": [
          "Hextech Rocketbelt",
          "Zhonya's Hourglass",
          "Morellonomicon"
        ]
      }
    ],
    "synergy": "يمتلك كل بطل في هذه التشكيلة قدرة قصوى تصيب منطقة واسعة وتثبّت الخصوم أو ترفعهم في الهواء. تستطيع Neeko الدخول متنكرةً لمفاجأتهم، ويدور Wukong وسطهم ويرفعهم في الهواء، ويعبر Yone صفوفهم ويرفع من يعترض طريقه، ويجري Kennen بينهم بعاصفة تصعق الجميع، بينما تضرب Yunara المنطقة بأكملها من الخلف. وإذا تتابعت قدرتان أو ثلاث على الخصوم أنفسهم، ينتهي القتال قبل أن يتمكنوا من الحركة.",
    "winCondition": "انتظار لحظة واحدة مثالية يتجمع فيها الخصم، ثم إطلاق القدرات القصوى بالتتابع والترتيب الصحيح للقضاء على الفريق المنافس.",
    "plan": {
      "early": "ركزوا على الوصول إلى المستوى السادس، لأن التشكيلة تفتقر إلى كامل قوتها دون القدرات القصوى. كما تعززت قوة Kennen وNeeko في هذا التحديث مما يجعل مساراتهما أسهل قليلًا.",
      "mid": "تجمعوا حول التنين وانتظروا تكتل الخصم في ممر ضيق. يبدأ Wukong أو Neeko ثم يتابع البقية فورًا دون تأخير.",
      "late": "لا تهدروا القدرات القصوى على هدف واحد بمفرده. وإذا تفرق الخصم، اصبروا وادفعوا الموجات حتى يضطر إلى التجمع حول أحد الأهداف."
    },
    "weakness": "تضعف أمام الفرق المتفرقة التي لا تقف متقاربة، وأمام قدرات فك الاشتباك التي تفسد اللحظة الحاسمة، وأمام من يوقفونكم قبل الوصول إلى الوسط. وإذا ضاعت أول قدرة قصوى، تنهار بقية السلسلة."
  }
];

export const WR_TEAM_COMPS: TeamCompEntry[] = [
  {
    "id": "wr-comp-1",
    "titleAr": "الضربة الجماعية الكبيرة",
    "styleEn": "Wombo Combo",
    "difficulty": "سهلة إلى متوسطة. تحتاج توقيتًا واحدًا صحيحًا أكثر من مهارة فردية كبيرة",
    "members": [
      {
        "role": "Baron",
        "id": "Malphite",
        "name": "Malphite",
        "rune": "Grasp of the Undying",
        "items": [
          "Iceborn Gauntlet",
          "Thornmail",
          "Frozen Heart",
          "Amaranth's Twinguard"
        ]
      },
      {
        "role": "Jungle",
        "id": "Amumu",
        "name": "Amumu",
        "rune": "Ice Overlord",
        "items": [
          "Hollow Radiance",
          "Thornmail",
          "Randuin's Omen",
          "Amaranth's Twinguard"
        ]
      },
      {
        "role": "Mid",
        "id": "Orianna",
        "name": "Orianna",
        "rune": "Conqueror",
        "items": [
          "Archangel's Staff ثم Seraph's Embrace",
          "Blackfire Torch",
          "Rabadon's Deathcap",
          "Void Staff"
        ]
      },
      {
        "role": "Dragon",
        "id": "MissFortune",
        "name": "Miss Fortune",
        "rune": "Empowerment",
        "items": [
          "Bloodthirster",
          "The Collector",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Leona",
        "name": "Leona",
        "rune": "Ice Overlord",
        "items": [
          "Bulwark of the Mountain",
          "Zeke's Convergence",
          "Locket of the Iron Solari",
          "Knight's Vow"
        ]
      }
    ],
    "synergy": "أوريانا تضع كرتها على مالفايت أو أمومو قبل الدخول. مالفايت يدخل بالقدرة القصوى ويرفع الأعداء، أمومو يثبتهم بالقدرة القصوى، أوريانا تسحبهم بالقدرة القصوى إلى نقطة واحدة، ومس فورتشن تضربهم كلهم بالقدرة القصوى وهم لا يستطيعون الخروج. ليونا توقف أول عدو أو تحمي مس فورتشن. الفكرة كلها: تجميع العدو في مكان واحد ثم ضرب المنطقة كلها.",
    "winCondition": "قتال فريق واحد كبير حول التنين أو البارون، ثم أخذ الهدف والبرج بعده.",
    "plan": {
      "early": "العب بهدوء حتى مستوى 5، لأن القدرة القصوى هي بداية القوة.",
      "mid": "اجمع الفريق قبل الهدف الكبير، وضع الرؤية أولًا، وانتظر تجمع العدو.",
      "late": "لا تدخل وحدك، وانتظر لحظة يكون فيها ثلاثة أعداء أو أكثر قريبين من بعضهم."
    },
    "weakness": "إذا تفرق العدو ولم يتجمع، أو أوقف مس فورتشن أثناء القدرة القصوى، أو أبعد الفريق عنه، تضعف التشكيلة. الأبطال سريعو الحركة والذين يبعدون العدو عنهم خطر عليها. مس فورتشن ليست الأقوى في كل قائمة قوة، لكنها قوية هنا لأن فريقها يثبت العدو لها."
  },
  {
    "id": "wr-comp-2",
    "titleAr": "قتال الفريق وضرر المنطقة",
    "styleEn": "Teamfight / AoE",
    "difficulty": "متوسطة. الدخول في الوقت الخاطئ يخسر القتال كله",
    "members": [
      {
        "role": "Baron",
        "id": "Mordekaiser",
        "name": "Mordekaiser",
        "rune": "Conqueror — **غير مؤكد** كترتيب نهائي في 7.3i",
        "items": [
          "Riftmaker",
          "Liandry's Torment",
          "Zhonya's Hourglass",
          "Rabadon's Deathcap"
        ]
      },
      {
        "role": "Jungle",
        "id": "Diana",
        "name": "Diana",
        "rune": "Electrocute",
        "items": [
          "Dusk and Dawn",
          "Riftmaker",
          "Zhonya's Hourglass",
          "Infinity Orb"
        ]
      },
      {
        "role": "Mid",
        "id": "Lissandra",
        "name": "Lissandra",
        "rune": "Electrocute",
        "items": [
          "Malignance",
          "Infinity Orb",
          "Zhonya's Hourglass",
          "Rabadon's Deathcap"
        ]
      },
      {
        "role": "Dragon",
        "id": "Samira",
        "name": "Samira",
        "rune": "Conqueror",
        "items": [
          "The Collector",
          "Bloodthirster",
          "Infinity Edge",
          "Mortal Reminder"
        ]
      },
      {
        "role": "Support",
        "id": "Rell",
        "name": "Rell",
        "rune": "Ice Overlord — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Bulwark of the Mountain",
          "Zeke's Convergence",
          "Locket of the Iron Solari",
          "Knight's Vow"
        ]
      }
    ],
    "synergy": "ريل وليساندرا وديانا يدخلون ويوقفون أكثر من عدو. سميرة تدخل بعد الإيقاف وتضرب حولها بالقدرة القصوى. موردكايزر يأخذ أخطر عدو وحده بالقدرة القصوى بعيدًا عن القتال، أو يضغط في المسار الجانبي. درع ديانا الأكبر في 7.3i يساعدها على البقاء حية بعد الدخول.",
    "winCondition": "دخول سريع على فريق مجمع، قتل بطل الضرر أولًا، ثم أخذ التنين أو البارون.",
    "plan": {
      "early": "ديانا تجمع الذهب والمستوى ولا تدخل قتالًا خاسرًا قبل مستوى 5.",
      "mid": "تحرك مع ريل وليساندرا، وابدأ القتال عندما تكون سميرة قريبة.",
      "late": "لا تبدأ بسميرة، ابدأ بالإيقاف أولًا ثم ادخل بها."
    },
    "weakness": "إذا أبعد العدو الفريق عنه، أو قتل سميرة قبل أن تكمل القدرة القصوى، أو لعب من بعيد ولم يتجمع، تصبح التشكيلة ضعيفة. تحتاج أن تصل إلى العدو، فإذا لم تصل لا تفعل شيئًا."
  },
  {
    "id": "wr-comp-3",
    "titleAr": "الاصطياد",
    "styleEn": "Pick",
    "difficulty": "صعبة. تحتاج إصابة مهارات كثيرة وحسن اختيار الهدف",
    "members": [
      {
        "role": "Baron",
        "id": "Ambessa",
        "name": "Ambessa",
        "rune": "Conqueror",
        "items": [
          "Eclipse",
          "Black Cleaver",
          "Death's Dance",
          "Serylda's Grudge"
        ]
      },
      {
        "role": "Jungle",
        "id": "Nidalee",
        "name": "Nidalee",
        "rune": "Dark Harvest",
        "items": [
          "Luden's Echo",
          "Lich Bane",
          "Hextech Rocketbelt",
          "Infinity Orb"
        ]
      },
      {
        "role": "Mid",
        "id": "Ahri",
        "name": "Ahri",
        "rune": "Electrocute",
        "items": [
          "Luden's Echo",
          "Infinity Orb",
          "Rabadon's Deathcap",
          "Void Staff"
        ]
      },
      {
        "role": "Dragon",
        "id": "Kaisa",
        "name": "Kai'Sa",
        "rune": "Lethal Tempo — **غير مؤكد** كترتيب نهائي في 7.3i",
        "items": [
          "Kraken Slayer",
          "Guinsoo's Rageblade",
          "Blade of the Ruined King",
          "Terminus"
        ]
      },
      {
        "role": "Support",
        "id": "Thresh",
        "name": "Thresh",
        "rune": "Ice Overlord",
        "items": [
          "Bulwark of the Mountain",
          "Locket of the Iron Solari",
          "Zeke's Convergence",
          "Randuin's Omen"
        ]
      }
    ],
    "synergy": "ثريش يمسك عدوًا واحدًا، آري تسحره، نيدالي تضربه بالرمح من بعيد ثم تدخل عليه، كايسا تدخل بالقدرة القصوى على العدو المصاب، وأمبيسا تلحق بمن يحاول الهرب. كل بطل هنا يساعد في قتل عدو واحد بسرعة قبل أن يصل فريقه.",
    "winCondition": "قتل عدو واحد في الغابة أو عند الرؤية، ثم أخذ هدف كبير لأن العدو ناقص واحد.",
    "plan": {
      "early": "نيدالي تضغط بالرمح وآري تتحرك بعد دفع المسار الأوسط.",
      "mid": "ضع الرؤية في غابة العدو وانتظر من يمشي وحده.",
      "late": "لا تدخل قتال خمسة ضد خمسة إذا كنت تستطيع قتل واحد أولًا."
    },
    "weakness": "الصف الأمامي القوي الذي لا يموت بسرعة، والفريق الذي يمشي مجمعًا ولا يمشي وحده. إذا أخطأ ثريش وآري ونيدالي مهاراتهم، لا توجد بداية قتال قوية."
  },
  {
    "id": "wr-comp-4",
    "titleAr": "الضرب من بعيد والحصار",
    "styleEn": "Poke / Siege",
    "difficulty": "متوسطة إلى صعبة. تحتاج صبرًا وإصابة مهارات من بعيد",
    "members": [
      {
        "role": "Baron",
        "id": "Jayce",
        "name": "Jayce",
        "rune": "Conqueror",
        "items": [
          "Manamune ثم Muramana",
          "Eclipse",
          "Serylda's Grudge",
          "Mortal Reminder"
        ]
      },
      {
        "role": "Jungle",
        "id": "Nidalee",
        "name": "Nidalee",
        "rune": "Dark Harvest",
        "items": [
          "Luden's Echo",
          "Lich Bane",
          "Hextech Rocketbelt",
          "Infinity Orb"
        ]
      },
      {
        "role": "Mid",
        "id": "Ziggs",
        "name": "Ziggs",
        "rune": "Arcane Comet",
        "items": [
          "Luden's Echo",
          "Infinity Orb",
          "Rabadon's Deathcap",
          "Void Staff"
        ]
      },
      {
        "role": "Dragon",
        "id": "Ezreal",
        "name": "Ezreal",
        "rune": "Conqueror",
        "items": [
          "Manamune ثم Muramana",
          "Trinity Force",
          "Serylda's Grudge",
          "Spear of Shojin"
        ]
      },
      {
        "role": "Support",
        "id": "Seraphine",
        "name": "Seraphine",
        "rune": "Summon Aery — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Harmonic Echo",
          "Ardent Censer",
          "Mikael's Blessing",
          "Rabadon's Deathcap"
        ]
      }
    ],
    "synergy": "كلهم يضربون من بعيد قبل القتال. زيجز يضرب البرج بسرعة ويدفع المسار، إزريال يضرب بالمهارة 1 والمهارة 2، جيس ونيدالي ينقصان صحة العدو، وسيرافين تبطئ العدو وتعالج فريقها وتوقفهم بالقدرة القصوى إذا اقتربوا. بعد 7.3i صارت المهارة 2 عند إزريال أهم، وصارت المهارة 1 عند سيرافين أقوى وإبطاؤها أطول، ودفاع زيجز أكبر قليلًا مع المستوى.",
    "winCondition": "إنقاص صحة العدو من بعيد، ثم أخذ البرج أو التنين دون قتال قريب.",
    "plan": {
      "early": "ادفع المسارات واضرب من بعيد ولا تدخل قريبًا.",
      "mid": "قف أمام البرج مع موجة الجنود الصغار واضرب البرج والعدو.",
      "late": "قبل البارون، أنقص صحة العدو أولًا حتى لا يستطيع الدخول."
    },
    "weakness": "الدخول القوي السريع عليهم، لأنهم ضعفاء إذا وصل العدو إليهم. إذا لم تصب المهارات البعيدة، لا توجد خطة ثانية قوية."
  },
  {
    "id": "wr-comp-5",
    "titleAr": "حماية بطل الضرر",
    "styleEn": "Protect the Carry",
    "difficulty": "سهلة إلى متوسطة للفريق، لكن جينكس تحتاج مكانًا آمنًا دائمًا",
    "members": [
      {
        "role": "Baron",
        "id": "Shen",
        "name": "Shen",
        "rune": "Grasp of the Undying",
        "items": [
          "Heartsteel",
          "Sunfire Aegis",
          "Thornmail",
          "Amaranth's Twinguard"
        ]
      },
      {
        "role": "Jungle",
        "id": "Skarner",
        "name": "Skarner",
        "rune": "Grasp of the Undying — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Sunfire Aegis",
          "Thornmail",
          "Amaranth's Twinguard",
          "Force of Nature"
        ]
      },
      {
        "role": "Mid",
        "id": "Hwei",
        "name": "Hwei",
        "rune": "Summon Aery",
        "items": [
          "Blackfire Torch",
          "Liandry's Torment",
          "Void Staff",
          "Rabadon's Deathcap"
        ]
      },
      {
        "role": "Dragon",
        "id": "Jinx",
        "name": "Jinx",
        "rune": "Lethal Tempo",
        "items": [
          "Hexoptics C44",
          "Runaan's Hurricane",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Lulu",
        "name": "Lulu",
        "rune": "Summon Aery",
        "items": [
          "Black Mist Scythe",
          "Ardent Censer",
          "Mikael's Blessing",
          "Harmonic Echo"
        ]
      }
    ],
    "synergy": "جينكس تضرب بسرعة كبيرة في آخر المباراة لكنها ضعيفة إذا وصل إليها العدو. لولو تعطيها درعًا وسرعة وتحول العدو القريب إلى شكل ضعيف لا يضرب، وشين يأتي إليها بالقدرة القصوى من أي مكان ويعطيها درعًا، وسكارنر يقف أمامها ويمسك من يقترب، وهوي يوقف العدو ويبعد المنطقة أمامها. كل الفريق يعمل حتى تبقى جينكس حية وتضرب.",
    "winCondition": "بقاء جينكس حية في قتال الفريق حتى تقتل الجميع وتأخذ الأبراج.",
    "plan": {
      "early": "جينكس تجمع الذهب بهدوء ولا تخاطر.",
      "mid": "الفريق يمشي حول جينكس ولا يتركها وحدها.",
      "late": "قف خلف الصف الأمامي واضرب أقرب عدو آمن، ولا تجرِ خلف عدو بعيد."
    },
    "weakness": "قتل جينكس أولًا، أو الدخول عليها من أكثر من جهة، أو إنهاء المباراة قبل أن تكبر أدواتها. إذا ماتت جينكس، ضرر الفريق ينقص كثيرًا."
  },
  {
    "id": "wr-comp-6",
    "titleAr": "الدفع الجانبي",
    "styleEn": "Split Push",
    "difficulty": "متوسطة إلى صعبة. تحتاج معرفة متى تدفع ومتى ترجع",
    "members": [
      {
        "role": "Baron",
        "id": "Jax",
        "name": "Jax",
        "rune": "Grasp of the Undying",
        "items": [
          "Dusk and Dawn",
          "Blade of the Ruined King",
          "Hullbreaker",
          "Trinity Force"
        ]
      },
      {
        "role": "Jungle",
        "id": "RekSai",
        "name": "Rek'Sai",
        "rune": "Conqueror",
        "items": [
          "The Collector",
          "Lord Dominik's Regards",
          "Infinity Edge",
          "Stridebreaker"
        ]
      },
      {
        "role": "Mid",
        "id": "Viktor",
        "name": "Viktor",
        "rune": "Arcane Comet — **غير مؤكد** كرون نهائي",
        "items": [
          "Blackfire Torch",
          "Lich Bane",
          "Zhonya's Hourglass",
          "Infinity Orb"
        ]
      },
      {
        "role": "Dragon",
        "id": "Ashe",
        "name": "Ashe",
        "rune": "Lethal Tempo",
        "items": [
          "Hexoptics C44",
          "Phantom Dancer",
          "Infinity Edge",
          "Mortal Reminder"
        ]
      },
      {
        "role": "Support",
        "id": "Braum",
        "name": "Braum",
        "rune": "Ice Overlord — **غير مؤكد** كرون نهائي، وKnight's Vow أضعف قليلًا في 7.3i",
        "items": [
          "Bulwark of the Mountain",
          "Locket of the Iron Solari",
          "Zeke's Convergence",
          "Knight's Vow"
        ]
      }
    ],
    "synergy": "جاكس يدفع مسارًا جانبيًا وحده ويضرب البرج بسرعة، وإذا جاءه عدو واحد يستطيع قتاله. باقي الفريق لا يدخل قتالًا خاسرًا، بل يوقف العدو من بعيد: آش تبطئ وتوقف بالقدرة القصوى من بعيد، فيكتور يضرب منطقة كبيرة، براوم يحمي آش ويوقف من يقترب، وريكساي تمسك من يمشي وحده. العدو مضطر إلى إرسال واحد أو اثنين إلى جاكس، فيأخذ باقي الفريق التنين أو البرج.",
    "winCondition": "ضغط من جهتين في وقت واحد، وأخذ أبراج دون قتال فريق كامل.",
    "plan": {
      "early": "جاكس يجمع الذهب والمستوى ولا يموت.",
      "mid": "جاكس يدفع الجهة البعيدة عن التنين، وباقي الفريق يقف عند التنين.",
      "late": "إذا جاء اثنان إلى جاكس، يهرب أو يرجع، وباقي الفريق يأخذ البارون أو البرج."
    },
    "weakness": "إذا خسر جاكس قتاله الفردي، أو دخل العدو بقوة على باقي الفريق وقتلهم قبل أن يأخذ جاكس شيئا. تحتاج رؤية جيدة حتى لا يموت جاكس وحده."
  },
  {
    "id": "wr-comp-7",
    "titleAr": "البداية القوية وكرة الثلج",
    "styleEn": "Early Snowball",
    "difficulty": "متوسطة. تحتاج شجاعة مبكرة، لكن الدخول الخاطئ يضيع التقدم",
    "members": [
      {
        "role": "Baron",
        "id": "Aatrox",
        "name": "Aatrox",
        "rune": "Conqueror",
        "items": [
          "Eclipse",
          "Sundered Sky",
          "Death's Dance",
          "Sterak's Gage"
        ]
      },
      {
        "role": "Jungle",
        "id": "LeeSin",
        "name": "Lee Sin",
        "rune": "Conqueror — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Youmuu's Ghostblade",
          "Sundered Sky",
          "Death's Dance",
          "Sterak's Gage"
        ]
      },
      {
        "role": "Mid",
        "id": "Annie",
        "name": "Annie",
        "rune": "Electrocute — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Luden's Echo",
          "Infinity Orb",
          "Rabadon's Deathcap",
          "Zhonya's Hourglass"
        ]
      },
      {
        "role": "Dragon",
        "id": "Lucian",
        "name": "Lucian",
        "rune": "Empowerment",
        "items": [
          "Essence Reaver",
          "Galeforce",
          "Lord Dominik's Regards",
          "Infinity Edge"
        ]
      },
      {
        "role": "Support",
        "id": "Alistar",
        "name": "Alistar",
        "rune": "Ice Overlord",
        "items": [
          "Bulwark of the Mountain",
          "Locket of the Iron Solari",
          "Zeke's Convergence",
          "Radiant Virtue"
        ]
      }
    ],
    "synergy": "كلهم أقوياء في أول المباراة. أليستار يدخل ويوقف، لوشيان يضرب بسرعة، آني توقف أكثر من عدو بالقدرة القصوى، لي سين يتحرك في الغابة ويساعد المسارات، وأتروكس يكسب قتالات طويلة في بارون. أليستار صار أسرع وعلاجه لنفسه أكبر في 7.3i، فيدخل ويبقى حيًا أكثر.",
    "winCondition": "قتل مبكر، أخذ أول تنين وأول أبراج، وإنهاء المباراة قبل أن يكبر فريق العدو.",
    "plan": {
      "early": "اضغط كل مسار، ولي سين يساعد المسار الأقرب للإقصاء.",
      "mid": "حول القتل إلى تنين وبرج، ولا تضيع الوقت.",
      "late": "إذا لم تتقدم، العب حول آني وأليستار لاصطياد عدو واحد، لأن قوتك تنقص مع طول المباراة."
    },
    "weakness": "إذا نجا العدو من أول المباراة ولم يمت، يصبح أقوى منك في النهاية. الخطأ المبكر هنا مؤلم لأن الخطة كلها على التقدم."
  },
  {
    "id": "wr-comp-8",
    "titleAr": "القوة المتأخرة",
    "styleEn": "Scaling",
    "difficulty": "متوسطة. الصبر أول المباراة هو أصعب جزء",
    "members": [
      {
        "role": "Baron",
        "id": "Kayle",
        "name": "Kayle",
        "rune": "Lethal Tempo",
        "items": [
          "Nashor's Tooth",
          "Dusk and Dawn",
          "Rabadon's Deathcap",
          "Guinsoo's Rageblade"
        ]
      },
      {
        "role": "Jungle",
        "id": "Shyvana",
        "name": "Shyvana",
        "rune": "Conqueror — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Trinity Force",
          "Wit's End",
          "Death's Dance",
          "Amaranth's Twinguard"
        ]
      },
      {
        "role": "Mid",
        "id": "Syndra",
        "name": "Syndra",
        "rune": "Electrocute — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Luden's Echo",
          "Infinity Orb",
          "Rabadon's Deathcap",
          "Void Staff"
        ]
      },
      {
        "role": "Dragon",
        "id": "Smolder",
        "name": "Smolder",
        "rune": "Fleet Footwork",
        "items": [
          "Manamune ثم Muramana",
          "Trinity Force",
          "Serylda's Grudge",
          "Spear of Shojin"
        ]
      },
      {
        "role": "Support",
        "id": "Milio",
        "name": "Milio",
        "rune": "Summon Aery",
        "items": [
          "Echoes of Helia",
          "Ardent Censer",
          "Mikael's Blessing",
          "Harmonic Echo"
        ]
      }
    ],
    "synergy": "كيل وسمولدر ضعيفان أولًا وقويان جدًا في النهاية. كيل صار مدى ضربها أبعد في 7.3i، وسمولدر يكبر كلما ضرب الأعداء والجنود الصغار بمهاراته. ميليو يحميهما بالدرع والعلاج، ودرعه صار أكبر مع قوة المهارة في 7.3i، وقدرته القصوى تنقي الإيقاف عن فريقه. شيفانا تقف في الأمام وتضرب منطقة كبيرة، وسيندرا تقتل عدوًا واحدًا بسرعة إذا اقترب.",
    "winCondition": "النجاة أول المباراة، ثم قتال فريق في النهاية وكل الأبطال كبار الأدوات والمستوى.",
    "plan": {
      "early": "العب بأمان واجمع الذهب، ولا تقاتل من أجل كل هدف.",
      "mid": "أعط الأهداف الصغيرة إذا كان القتال خاسرا، واحم كيل وسمولدر.",
      "late": "قف خلف شيفانا، ودع ميليو يحمي أقوى بطل ضرر، واضرب من أبعد مدى."
    },
    "weakness": "البداية القوية عند العدو. إذا تقدم العدو كثيرا وأخذ الأبراج مبكرا، قد تنتهي المباراة قبل أن تكبر. كيل ما زالت ضعيفة قبل مستوى 5 رغم زيادة المدى بعد ذلك."
  },
  {
    "id": "wr-comp-9",
    "titleAr": "الدخول القوي",
    "styleEn": "Hard Engage",
    "difficulty": "سهلة إلى متوسطة في الفكرة، لكن تحتاج دخول الفريق كله في وقت واحد",
    "members": [
      {
        "role": "Baron",
        "id": "Darius",
        "name": "Darius",
        "rune": "Conqueror — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Trinity Force",
          "Sterak's Gage",
          "Death's Dance",
          "Sundered Sky"
        ]
      },
      {
        "role": "Jungle",
        "id": "Nunu",
        "name": "Nunu & Willump",
        "rune": "Ice Overlord — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Hollow Radiance",
          "Thornmail",
          "Spirit Visage",
          "Amaranth's Twinguard"
        ]
      },
      {
        "role": "Mid",
        "id": "Galio",
        "name": "Galio",
        "rune": "Ice Overlord",
        "items": [
          "Imperial Mandate",
          "Hollow Radiance",
          "Unending Despair",
          "Abyssal Mask"
        ]
      },
      {
        "role": "Dragon",
        "id": "Corki",
        "name": "Corki",
        "rune": "Fleet Footwork — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Manamune ثم Muramana",
          "Trinity Force",
          "Infinity Edge",
          "Mortal Reminder"
        ]
      },
      {
        "role": "Support",
        "id": "Rakan",
        "name": "Rakan",
        "rune": "Summon Aery — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Harmonic Echo",
          "Ardent Censer",
          "Mikael's Blessing",
          "Zeke's Convergence"
        ]
      }
    ],
    "synergy": "نونو يأتي بسرعة ويدخل على العدو، راكان يدخل ويوقف أكثر من عدو بالقدرة القصوى، جاليو ينزل بالقدرة القصوى على حليف داخل القتال ويوقف من حوله، داريوس يسحب من بقي ويقتله، وكوركي يضرب من بعيد ثم يدخل بحزمة الصواريخ القوية إذا وجدت. الفكرة: لا تنتظر العدو، ادخل أنت أولًا وبقوة.",
    "winCondition": "بدء القتال فجأة على بطل الضرر، ثم أخذ الهدف الكبير.",
    "plan": {
      "early": "نونو يساعد مسارًا واحدًا بسرعة ويأخذ أول هدف.",
      "mid": "اختبئ عن رؤية العدو ثم ادخلوا مرة واحدة معًا.",
      "late": "لا تدخل على الصف الأمامي وحده، ادخل عندما يكون بطل ضرر العدو قريبًا."
    },
    "weakness": "إبعاد الفريق عنهم، واللعب من بعيد، وقتل كوركي قبل القتال. إذا دخل واحد وحده ومات، يخسر الفريق القتال."
  },
  {
    "id": "wr-comp-10",
    "titleAr": "إبعاد العدو والقتال من الخلف للأمام",
    "styleEn": "Disengage / Front to Back",
    "difficulty": "سهلة إلى متوسطة. تحتاج صبرًا وعدم ترك بطل الضرر وحده",
    "members": [
      {
        "role": "Baron",
        "id": "KSante",
        "name": "K'Sante",
        "rune": "Grasp of the Undying",
        "items": [
          "Amaranth's Twinguard",
          "Unending Despair",
          "Thornmail",
          "Zeke's Convergence"
        ]
      },
      {
        "role": "Jungle",
        "id": "Rammus",
        "name": "Rammus",
        "rune": "Ice Overlord — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Thornmail",
          "Randuin's Omen",
          "Amaranth's Twinguard",
          "Force of Nature"
        ]
      },
      {
        "role": "Mid",
        "id": "Orianna",
        "name": "Orianna",
        "rune": "Conqueror",
        "items": [
          "Archangel's Staff ثم Seraph's Embrace",
          "Blackfire Torch",
          "Rabadon's Deathcap",
          "Void Staff"
        ]
      },
      {
        "role": "Dragon",
        "id": "Xayah",
        "name": "Xayah",
        "rune": "Conqueror",
        "items": [
          "Essence Reaver",
          "Navori Quickblades",
          "Infinity Edge",
          "Lord Dominik's Regards"
        ]
      },
      {
        "role": "Support",
        "id": "Janna",
        "name": "Janna",
        "rune": "Summon Aery — **غير مؤكد** كترتيب نهائي",
        "items": [
          "Harmonic Echo",
          "Ardent Censer",
          "Mikael's Blessing",
          "Imperial Mandate"
        ]
      }
    ],
    "synergy": "هذا فريق لا يريد أن يدخل العدو عليه. كسانتي وراموس يقفان في الأمام، جانا تبعد من يقترب وتعطي درعًا وسرعة، زايا تترك ريشًا على الأرض وتوقف من يجري خلفها، وقدرتها القصوى تجعلها لا تُستهدف وقتًا قصيرًا. أوريانا تبطئ منطقة كاملة وتسحب العدو بالقدرة القصوى إذا دخل كله. الفريق يقتل أقرب عدو أولًا ثم يتقدم خطوة خطوة.",
    "winCondition": "إيقاف دخول العدو، قتل الصف الأمامي، ثم التقدم إلى بطل الضرر.",
    "plan": {
      "early": "العب بأمان واجمع الذهب.",
      "mid": "قف حول التنين ولا تبتعد عن جانا وزايا.",
      "late": "احتفظ بالقدرة القصوى لجانا وزايا للحظة دخول العدو، ولا تستخدمهما مبكرًا دون سبب."
    },
    "weakness": "الضرب من بعيد والحصار، لأن هذا الفريق لا يدخل بسرعة. إذا أخذ العدو الأبراج من بعيد ولم يقاتل، يصعب على هذا الفريق بدء القتال."
  }
];
