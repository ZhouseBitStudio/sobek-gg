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
      "reason": "بتكسب المواجهة الفردية وبتضغط على الخط الجانبي طول الماتش."
    },
    {
      "id": "Zaahen",
      "name": "Zaahen",
      "tier": "S+",
      "winRate": "52.98%",
      "games": "60,151",
      "reason": "قوي في القتال الطويل وبيفضل عايش وبيضرب في نفس الوقت."
    },
    {
      "id": "Olaf",
      "name": "Olaf",
      "tier": "S",
      "winRate": "52.24%",
      "games": "51,703",
      "reason": "بيجري على الهدف ومحدش بيقدر يوقفه بالتحكم."
    },
    {
      "id": "Camille",
      "name": "Camille",
      "tier": "S",
      "winRate": "51.97%",
      "games": "73,732",
      "reason": "بتمسك هدف واحد وتخلص عليه، وبتتحرك بسرعة في الخريطة."
    },
    {
      "id": "Kayle",
      "name": "Kayle",
      "tier": "S-",
      "winRate": "53.71%",
      "games": "38,969",
      "reason": "ضعيفة في الأول، بس لو وصلت لآخر الماتش بتبقى خطيرة جدًا."
    }
  ],
  "Jungle": [
    {
      "id": "Chogath",
      "name": "Cho'Gath",
      "tier": "S+",
      "winRate": "53.22%",
      "games": "70,334",
      "reason": "بيكبر مع كل قتلة وبيأمّن التنين والبارون بضربة واحدة قوية."
    },
    {
      "id": "Sion",
      "name": "Sion",
      "tier": "S+",
      "winRate": "57.22%",
      "games": "87,036",
      "reason": "أعلى نسبة فوز في القايمة، بس خد بالك إن أغلب ماتشاته قبل تعديل 15 ديسمبر."
    },
    {
      "id": "Lillia",
      "name": "Lillia",
      "tier": "S",
      "winRate": "53.43%",
      "games": "74,114",
      "reason": "سريعة وصعب تتمسك، وبتنيّم الفريق اللي قدامها في القتال الكبير."
    },
    {
      "id": "JarvanIV",
      "name": "Jarvan IV",
      "tier": "S",
      "winRate": "51.72%",
      "games": "127,074",
      "reason": "بيبدأ القتال بنفسه وبيحبس الأعداء في مكان واحد."
    },
    {
      "id": "RekSai",
      "name": "Rek'Sai",
      "tier": "S-",
      "winRate": "53.21%",
      "games": "22,325",
      "reason": "قوية بدري وبتضغط على الخطوط قبل ما الفريق التاني يكبر."
    }
  ],
  "Mid": [
    {
      "id": "Ekko",
      "name": "Ekko",
      "tier": "S+",
      "winRate": "53.35%",
      "games": "81,077",
      "reason": "فضل في القمة رغم إضعاف الباتش، وبيرجع بالزمن لو غلط."
    },
    {
      "id": "Vladimir",
      "name": "Vladimir",
      "tier": "S+",
      "winRate": "53.01%",
      "games": "65,777",
      "reason": "بيعالج نفسه وبيضرب الفريق كله في آخر الماتش."
    },
    {
      "id": "Ahri",
      "name": "Ahri",
      "tier": "S",
      "winRate": "52.95%",
      "games": "165,307",
      "reason": "أكتر ميد بيتلعب، آمنة وسريعة وبتمسك الهدف بمهارة واحدة."
    },
    {
      "id": "Katarina",
      "name": "Katarina",
      "tier": "S",
      "winRate": "52.46%",
      "games": "97,262",
      "reason": "لو دخلت في الوقت الصح بتخلص على الفريق كله ورا بعضه."
    },
    {
      "id": "Galio",
      "name": "Galio",
      "tier": "S",
      "winRate": "52.34%",
      "games": "72,447",
      "reason": "صلب ضد السحرة وبيطير يساعد زمايله في أي مكان."
    }
  ],
  "ADC": [
    {
      "id": "Zeri",
      "name": "Zeri",
      "tier": "S+",
      "winRate": "52.77%",
      "games": "87,669",
      "reason": "سريعة جدًا وصعب تتمسك، وضررها بيزيد مع طول القتال."
    },
    {
      "id": "Jinx",
      "name": "Jinx",
      "tier": "S",
      "winRate": "52.58%",
      "games": "153,924",
      "reason": "لو قتلت واحد بتجري وتضرب أسرع وبتكمل على الباقيين."
    },
    {
      "id": "KogMaw",
      "name": "Kog'Maw",
      "tier": "S-",
      "winRate": "54.06%",
      "games": "38,697",
      "reason": "أعلى نسبة فوز بين الرماة، بيدوّب الدبابات من بعيد."
    },
    {
      "id": "Twitch",
      "name": "Twitch",
      "tier": "A+",
      "winRate": "52.79%",
      "games": "91,334",
      "reason": "بيظهر من التخفي وبيضرب الفريق كله مرة واحدة."
    },
    {
      "id": "Jhin",
      "name": "Jhin",
      "tier": "A",
      "winRate": "51.93%",
      "games": "305,600",
      "reason": "أكتر رامي بيتلعب في الباتش، ضربته تقيلة ومداه طويل."
    }
  ],
  "Support": [
    {
      "id": "Thresh",
      "name": "Thresh",
      "tier": "S+",
      "winRate": "52.77%",
      "games": "202,221",
      "reason": "أكتر سابورت بيتلعب، بيمسك الهدف وبيحمي زميله في نفس الوقت."
    },
    {
      "id": "Senna",
      "name": "Senna",
      "tier": "S",
      "winRate": "53.53%",
      "games": "91,062",
      "reason": "أعلى نسبة فوز في القايمة، وضررها بيكبر كل ما الماتش يطول."
    },
    {
      "id": "Rell",
      "name": "Rell",
      "tier": "S",
      "winRate": "52.95%",
      "games": "59,718",
      "reason": "بتدخل في وسط الفريق اللي قدامها وتجمعهم في مكان واحد."
    },
    {
      "id": "Nami",
      "name": "Nami",
      "tier": "S",
      "winRate": "52.38%",
      "games": "189,686",
      "reason": "بتعالج وتسرّع زميلها وبتوقف الأعداء بموجة كبيرة."
    },
    {
      "id": "Blitzcrank",
      "name": "Blitzcrank",
      "tier": "S-",
      "winRate": "52.93%",
      "games": "123,421",
      "reason": "خطفة واحدة منه ممكن تقلب الماتش كله."
    }
  ]
};

export const WR_TOP5_META: Record<'Baron' | 'Jungle' | 'Mid' | 'Dragon' | 'Support', MetaChampCard[]> = {
  "Baron": [
    {
      "id": "Mordekaiser",
      "name": "Mordekaiser",
      "tier": "S+",
      "reason": "الألتميت بتاعه بياخد عدو واحد ويقاتله لوحده بعيد عن فريقه."
    },
    {
      "id": "Ambessa",
      "name": "Ambessa",
      "tier": "S+",
      "reason": "بتتحرك كتير وصعب تتمسك، والألتميت بتاعها بيمسك الهدف ومبيتوقفش."
    },
    {
      "id": "Shen",
      "name": "Shen",
      "tier": "S+",
      "reason": "بيحمي زميله في أي مكان في الخريطة وبيوصل عنده على طول."
    },
    {
      "id": "Aatrox",
      "name": "Aatrox",
      "tier": "S",
      "reason": "بيعالج نفسه وهو بيقاتل، فبيكسب القتال الطويل في الخط."
    },
    {
      "id": "KSante",
      "name": "K'Sante",
      "tier": "S+",
      "reason": "صلب جدًا ولسه يقدر يخلص على هدف ضعيف لوحده."
    }
  ],
  "Jungle": [
    {
      "id": "Shyvana",
      "name": "Shyvana",
      "tier": "S+",
      "reason": "بتجمع بسرعة، ولما تتحول بتبقى قوية جدًا في القتال الكبير."
    },
    {
      "id": "LeeSin",
      "name": "Lee Sin",
      "tier": "S+",
      "reason": "سريع وبيضغط بدري، وبيعرف يطلع الهدف من مكانه بركلة واحدة."
    },
    {
      "id": "Nidalee",
      "name": "Nidalee",
      "tier": "S+",
      "reason": "لو الرمح بتاعها وصل، بتخلص على الهدف بسرعة كبيرة."
    },
    {
      "id": "Amumu",
      "name": "Amumu",
      "tier": "S+",
      "reason": "بيدخل في وسط الأعداء والألتميت بتاعه بيوقفهم كلهم."
    },
    {
      "id": "Viego",
      "name": "Viego",
      "tier": "S",
      "reason": "كل ما يخلص على عدو بياخد مكانه وبيكمل القتال."
    }
  ],
  "Mid": [
    {
      "id": "Hwei",
      "name": "Hwei",
      "tier": "S+",
      "reason": "مداه طويل وعنده حل لكل موقف في القتال."
    },
    {
      "id": "Orianna",
      "name": "Orianna",
      "tier": "S+",
      "reason": "الألتميت بتاعها لو وصل صح بيكسب القتال الكبير لوحده."
    },
    {
      "id": "Lissandra",
      "name": "Lissandra",
      "tier": "S+",
      "reason": "بتوقف أي بطل سريع مكانه، فهي آمنة ضد اللي بيدخلوا عليها."
    },
    {
      "id": "Galio",
      "name": "Galio",
      "tier": "S+",
      "reason": "صلب ضد السحرة وبيطير يساعد زمايله بسرعة."
    },
    {
      "id": "Viktor",
      "name": "Viktor",
      "tier": "S+",
      "reason": "بينضف الموجة بسرعة وضرره في آخر الماتش كبير."
    }
  ],
  "Dragon": [
    {
      "id": "Ezreal",
      "name": "Ezreal",
      "tier": "S+",
      "reason": "مداه طويل وبيعرف يهرب، ولسه قوي بعد تعديل 7.3i."
    },
    {
      "id": "Smolder",
      "name": "Smolder",
      "tier": "S+",
      "reason": "ضعيف في الأول، بس كل ما يجمع بيبقى خطير في آخر الماتش."
    },
    {
      "id": "Corki",
      "name": "Corki",
      "tier": "S+",
      "reason": "ضرره مخلوط فصعب يتبني ضده دفاع واحد."
    },
    {
      "id": "Xayah",
      "name": "Xayah",
      "tier": "S",
      "reason": "بتحمي نفسها بالريش والألتميت، فصعب حد يوصلها."
    },
    {
      "id": "Sivir",
      "name": "Sivir",
      "tier": "S",
      "reason": "بتنضف الموجة في ثواني وبتسرّع فريقها كله."
    }
  ],
  "Support": [
    {
      "id": "Braum",
      "name": "Braum",
      "tier": "S",
      "reason": "بيصد الضربات عن فريقه وبيوقف اللي يقرب منه."
    },
    {
      "id": "Thresh",
      "name": "Thresh",
      "tier": "S",
      "reason": "بيمسك الهدف من بعيد وبيسحب زميله لبر الأمان."
    },
    {
      "id": "Sona",
      "name": "Sona",
      "tier": "S",
      "reason": "بتعالج وتقوي فريقها طول القتال من غير ما تقف."
    },
    {
      "id": "Leona",
      "name": "Leona",
      "tier": "S",
      "reason": "بتدخل على الهدف وبتوقفه مكانه لحد ما فريقها يخلص عليه."
    },
    {
      "id": "Milio",
      "name": "Milio",
      "tier": "S",
      "reason": "الدرع بتاعه بقى أقوى في 7.3i، وبيحمي الرامي بتاعه كويس."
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
    "synergy": "الفكرة إن الخمسة بيحبوا القتال الطويل وهم واقفين قريب من بعض. Rell بتجمع الخصوم في حتة واحدة، وLillia بتنيمهم بقدرتها الكبيرة، وبعدها Vladimir وZeri وZaahen يفضلوا يضربوا في المنطقة كلها من غير ما يقفوا. كل ما القتال طول، التشكيلة دي بتقوى أكتر لأن ضررها مستمر مش ضربة واحدة وخلاص.",
    "winCondition": "تجبر الخصم على قتال جماعي حوالين هدف مهم زي التنين أو البارون، وتخلي القتال يطول وانت واقف في مكان ضيق الخصم مضطر يعدي منه.",
    "plan": {
      "early": "العب هادي واجمع دهب. Lillia محتاجة تلف على الوحوش وتكبر، وVladimir ضعيف بدري فمتدخلش قتالات كبيرة على الفاضي.",
      "mid": "ابدأ اتجمع حوالين التنين. أول ما Rell أو Lillia يلاقوا دخلة على اتنين أو تلاتة مع بعض، ادخل كلكم مرة واحدة.",
      "late": "انت الأقوى في القتال الجماعي الكامل. امشوا مع بعض دايمًا، ومتسيبش حد يمشي لوحده في حتة مكشوفة."
    },
    "weakness": "قدام تشكيلات الـpoke اللي بتضرب من بعيد وتنقص دمك قبل القتال، وقدام اللي بيفرقوا الفريق ويمسكوا واحد لوحده. لو الخصم رفض يقاتلك جماعي وفضل يدفع خطوط جانبية، هتتعب."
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
    "synergy": "كل واحد فيهم عنده طريقة يمسك بيها هدف واحد ويوقفه مكانه. Camille بقدرتها الكبيرة بتحبس الهدف في دايرة مبيعرفش يخرج منها، وJarvan بيقفله الطريق، وAhri بتجذبه بالـCharm، وThresh بيشدّه بالخطاف، وJhin بيكمل من بعيد. لو واحدة من دول مسكت، الباقي بيكملوا وراها والهدف بيموت قبل ما فريقه يوصل.",
    "winCondition": "تمسك واحد مهم من الخصم وهو ماشي لوحده أو بيحط رؤية، تموته، وبعدها تاخد هدف كبير وانتوا خمسة ضد أربعة.",
    "plan": {
      "early": "Jarvan يزور الخطوط بدري لأن دخلاته قوية من أول الجيم. Thresh وJhin يضغطوا في الخط التحتاني ويحاولوا يمسكوا حد بالخطاف.",
      "mid": "امشوا في الغابة مع بعض وحطوا رؤية عميقة عند الخصم. أي حد يظهر لوحده على الخريطة هو هدفكم.",
      "late": "متدخلش قتال خمسة ضد خمسة وانتوا متعادلين. استنى غلطة، امسك واحد، وبعدها خد البارون أو برج."
    },
    "weakness": "قدام الفرق اللي بتمشي متجمعة دايمًا ومبتسيبش حد لوحده، وقدام الأبطال التقال اللي مبيتموتوش بسرعة حتى لو اتمسكوا. لو فشلت أول مسكة، التشكيلة بتفقد أهم سلاح عندها."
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
    "synergy": "الخمسة بيضربوا من مسافة بعيدة. Hwei وZiggs وZyra وSenna بينقصوا دم الخصم وهو واقف تحت برجه، وGangplank بيضغط ببراميله وقدرته الكبيرة من أي حتة في الخريطة. الخصم بيبقى قدامه اختيارين وحشين: يا يفضل واقف ودمه ينقص لحد ما يضطر يرجع، يا يدخل عليك وانت جاهز له.",
    "winCondition": "تنقص دم الخصم من بعيد قبل أي قتال، وبعدها تحاصر البرج وتاخده وهو مش قادر يدافع، وتكرر ده برج ورا برج.",
    "plan": {
      "early": "العب على الخطوط بهدوء واجمع دهب. Zyra تقدر تضغط بدري بنباتاتها، بس متخاطرش بقتالات قريبة.",
      "mid": "اتجمعوا قدام برج واحد واضربوا من بعيد. لو دم الخصم نقص للنص، البرج هيقع لوحده تقريبًا.",
      "late": "حاصر أبراج القاعدة من بعيد ومتدخلش جوه. لو الخصم دخل عليك فجأة، ارجع وانت بتضرب، متقفش تقاتل وجهًا لوجه."
    },
    "weakness": "قدام الدخول الإجباري السريع اللي بيوصلك قبل ما تلحق تنقص دمهم، زي Malphite وRell. التشكيلة دي مفيهاش حد تقيل يقف قدام، فلو الخصم وصل لوشك، هتقع بسرعة."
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
    "synergy": "Kog'Maw ضرره ضخم من بعيد بس جسمه ضعيف ومبيعرفش يهرب. فالأربعة التانيين شغلهم الأساسي يخلوه عايش: Lulu بتحميه بالدرع وبتكبره بقدرتها الكبيرة، وIvern بيديله دروع وبيبعت Daisy تقف قدامه، وGalio بينزل عليه من السما بقدرته الكبيرة لو حد قرب منه، وOrnn واقف قدام خالص وبيطور أغراض الفريق آخر الجيم. طول ما Kog'Maw عايش وبيضرب، الفريق بيكسب.",
    "winCondition": "تخلي Kog'Maw يوصل لتلات أغراض وهو مرتاح، وبعدها أي قتال جماعي يبقى في صالحك طول ما هو واقف ورا وبيضرب بحرية.",
    "plan": {
      "early": "أهم حاجة Kog'Maw ميتموتش وميخسرش دهب كتير. Ivern يزور الخط التحتاني للحماية أكتر من الهجوم.",
      "mid": "اتجمعوا حوالين Kog'Maw في أي تحرك. متسيبوهوش يمشي لوحده أبدًا، حتى لو رايح ياخد موجة قريبة.",
      "late": "Ornn يطور أغراض Kog'Maw الأول. في القتال، الأربعة يقفوا حواليه وKog'Maw يضرب أقرب هدف قدامه من غير ما يتقدم."
    },
    "weakness": "قدام اللي بيوصلوا للصف الخلفي بسرعة ويموتوا Kog'Maw قبل ما الحماية تلحق، وقدام الضرب البعيد اللي بينقص دمه وهو واقف. لو Kog'Maw وقع ورا بدري في الجيم، التشكيلة كلها بتضعف لأن الضرر متركز فيه."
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
    "synergy": "Fiora من أقوى الأبطال في القتال الفردي على الخط الجانبي، فهي بتدفع لوحدها وتهدد البرج. لو الخصم بعت لها واحد، هي بتكسبه غالبًا. ولو بعت لها اتنين، Twisted Fate وNocturne يقدروا يظهروا فجأة في حتة تانية من الخريطة ويعاقبوه، أو ينزلوا على Fiora نفسها ويقلبوا القتال. وباقي الفريق مع Jinx وJanna شغلهم ينضفوا الموجات بسرعة ويرجعوا بأمان لو الخصم حاول يدخل عليهم.",
    "winCondition": "تحط الخصم قدام معادلة مستحيلة: يا يسيب Fiora تاخد أبراج لوحدها، يا يبعت لها ناس كتير فتخسر أهداف في الحتة التانية.",
    "plan": {
      "early": "Fiora تلعب على خطها وتجمع دهب، وNocturne يركز على الوصول للمستوى السادس عشان قدرته الكبيرة هي مفتاح الخطة.",
      "mid": "Fiora تدفع الخط اللي عكس التنين أو البارون. أول ما الخصم يتحرك ناحيتها، باقي الفريق يبدأ الهدف أو يضغط برج.",
      "late": "كرر نفس الفكرة مع أبراج القاعدة. متدخلش قتال خمسة ضد خمسة إلا لو Fiora وصلت من ورا الخصم في توقيت صح."
    },
    "weakness": "قدام الدخول الإجباري السريع على الأربعة اللي واقفين مع بعض قبل ما Fiora تلحق تاخد حاجة، وقدام بطل يقدر يقف قدام Fiora لوحده ويوقف دفعها. التشكيلة محتاجة تنسيق وتوقيت، فهي صعبة على فريق مش متفاهم."
  },
  {
    "id": "lol-comp-6",
    "titleAr": "بداية نارية وكرة تلج",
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
    "synergy": "الخمسة أقوياء من أول دقايق الجيم. Draven وAlistar يقدروا يقتلوا في الخط التحتاني بدري، وXin Zhao زياراته للخطوط قوية من الأول، وAnnie أول ما توصل للمستوى السادس تقدر تموت خصمها بضربة واحدة مع الدب بتاعها، وOlaf بيجري على الخصوم وقدرته الكبيرة بتخليه ميتوقفش. الفكرة إنك تكسب بدري، وتاخد الدهب والبرج والتنين، والتقدم الصغير يكبر بسرعة.",
    "winCondition": "تخلص الجيم بدري. تبني تقدم كبير في أول ربع ساعة وتخنق الخصم قبل ما أبطاله يكبروا.",
    "plan": {
      "early": "اضغط في كل الخطوط وادخل قتالات صغيرة وانت واثق. Xin Zhao يزور الخط اللي يقدر يقتل فيه فعلًا، مش أي خط وخلاص.",
      "mid": "حول القتلات لأبراج وتنانين على طول، متفضلش تلف في الغابة والدهب واقف. اتجمع واخنق الخصم في قاعدته.",
      "late": "لو الجيم طول وانت مش متقدم تقدم واضح، انت في مشكلة. العب على مسك واحد لوحده وخلص بسرعة، ومتدخلش قتال طويل متعادل."
    },
    "weakness": "قدام الفرق اللي بتلعب هادي بدري وبتستنى تكبر، وقدام اللي بيبعدوك ويفكوا دخلاتك. لو البداية عدت من غير قتلات، التشكيلة بتفقد ميزتها وبتضعف مع الوقت."
  },
  {
    "id": "lol-comp-7",
    "titleAr": "قوة بتكبر مع الوقت",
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
    "synergy": "كل واحد فيهم بيبقى أخطر كل ما الجيم طول. Kayle بتتطور مع المستوى وبتتحول لبطل بيضرب من بعيد بسرعة عالية، وCho'Gath بيكبر جسمه ودمه مع كل مرة ياكل بقدرته الكبيرة، وVladimir وJinx وحوش في القتال الجماعي آخر الجيم، وSenna مداها وضررها بيزيدوا مع كل روح تجمعها. التشكيلة دي مش عايزة تكسب بدري، عايزة تعدي البداية بسلام وبعدين تفرم.",
    "winCondition": "توصل لآخر الجيم وانت مش خسران خسارة كبيرة. بعد تلات أغراض لكل واحد، القتال الجماعي بيبقى في صالحك.",
    "plan": {
      "early": "العب دفاعي ومتتموتش. خسر شوية دهب في الخط عادي، المهم متديش قتلات مجانية. Cho'Gath ياكل الوحوش الكبيرة ويكبر.",
      "mid": "نضف الموجات من تحت البرج ومتدخلش قتال على تنين لو هتخسره جامد. سيب هدف وخد دهب في حتة تانية.",
      "late": "اتجمعوا وامشوا مع بعض. Kayle تحمي أهم واحد بقدرتها الكبيرة، وJinx تضرب من ورا، وCho'Gath واقف قدام."
    },
    "weakness": "قدام البداية النارية اللي بتخلص الجيم قبل ما تكبر، زي تشكيلة رقم 6 بالظبط. لو الخصم خد أبراج وتنانين كتير بدري، ممكن متلحقش توصل لمرحلة قوتك أصلًا."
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
    "synergy": "التشكيلة دي مش بتستأذن الخصم عشان تقاتل. Malphite بينط بقدرته الكبيرة في نص الفريق التاني، وSion بيجري عليهم زي القطر، وRell بتدخل وتجمعهم. أول ما الخصوم يتجمعوا ويتثبتوا، Miss Fortune بتضرب قدرتها الكبيرة فيهم كلهم، وKatarina بتدخل تلف وسطهم وكل قتلة بتجدد قدراتها فتكمل على اللي بعده.",
    "winCondition": "تلاقي لحظة الخصم متجمع فيها، تدخل بكل حاجة مرة واحدة، وتمسح القتال في ثواني.",
    "plan": {
      "early": "العب على الوصول للمستوى السادس بأمان. قبل كده دخلاتك ناقصة، فمتجبرش قتال كبير.",
      "mid": "امشوا متجمعين حوالين التنين والممرات الضيقة. أول ما تشوف تلاتة من الخصم قريبين من بعض، ادخل فورًا ومتترددش.",
      "late": "نفس الفكرة بس بحساب أكتر، لأن غلطة واحدة في الدخلة ممكن تخسرك الجيم. استنى الخصم يتجمع حوالين البارون أو برج."
    },
    "weakness": "قدام فك الاشتباك القوي اللي بيبعدك بعد ما تدخل، وقدام الفرق المنتشرة اللي مبتتجمعش في حتة واحدة أبدًا. ولو Katarina وMiss Fortune اتوقفوا في أول القتال، الضرر بيقع جامد."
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
    "synergy": "التشكيلة دي معمولة عشان تعاقب اللي يدخل عليها. Poppy بتوقف أي حد بينط أو بيجري بسرعة ناحية فريقها، وقدرتها الكبيرة بتطير الخصوم بعيد خالص. Vex بتعاقب اللي بيتحرك بسرعة ناحيتها وبتخوفهم، وXayah بتختفي لحظة بقدرتها الكبيرة وبترجع تثبت اللي قربوا منها، وNami بتبطئ وبتعالج وبتعمل موجة كبيرة تبعد الكل، وKindred قدرتها الكبيرة بتمنع الموت جوه دايرتها. الخصم يدخل بكل قوته، يلاقي نفسه واقف مكانه وبيتضرب.",
    "winCondition": "تخلي الخصم يضيع دخلاته وقدراته الكبيرة على الفاضي، وبعدها تقلب عليه وتكسب القتال وهو فاضي.",
    "plan": {
      "early": "العب هادي وخلي Kindred تجمع علاماتها من الوحوش. متدخلش قتالات انت اللي بادئها، انت أقوى وانت بترد.",
      "mid": "اقفوا قريب من بعض حوالين الأهداف وخلوا Poppy وNami في النص. لو الخصم دخل، فكوا الاشتباك الأول وبعدين اضربوا.",
      "late": "احموا Xayah وKindred ومتخلوهمش يتفرقوا. القتال بيبدأ عند الخصم وبيخلص عندكم."
    },
    "weakness": "قدام الضرب البعيد اللي مش محتاج يقرب منك أصلًا، وقدام الدفع الجانبي اللي بيجبرك تتفرق. لو الخصم رفض يدخل عليك، أدواتك الدفاعية قيمتها بتقل."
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
    "synergy": "كل واحد فيهم عنده قدرة كبيرة بتضرب منطقة وبتثبت أو بترفع الخصوم في الهوا. Neeko تقدر تدخل متنكرة في شكل حد تاني وتفاجئهم، وWukong بيلف وسطهم ويرفعهم، وYone بيعدي فيهم ويرفع اللي في طريقه، وKennen بيجري وسطهم بعاصفة بتثبت الكل، وYunara بتضرب في المنطقة كلها من ورا. لو اتنين أو تلاتة من دول نزلوا ورا بعض على نفس الناس، القتال بيخلص قبل ما الخصم يتحرك.",
    "winCondition": "لحظة واحدة مظبوطة: الخصم متجمع، وانتوا تنزلوا بالقدرات الكبيرة ورا بعض بترتيب صح، وتمسحوا الفريق.",
    "plan": {
      "early": "العب على الوصول للمستوى السادس، لأن من غير القدرات الكبيرة التشكيلة ناقصة. Kennen وNeeko اتقووا في الباتش ده فخطوطهم أريح شوية.",
      "mid": "اتجمعوا حوالين التنين واستنوا الخصم يتكوم في ممر ضيق. Neeko أو Wukong يبدأوا، والباقي يكمل فورًا من غير تأخير.",
      "late": "متضيعوش القدرات الكبيرة على واحد لوحده. لو الخصم منتشر، اصبر وادفع موجات لحد ما يتجمع غصب عنه حوالين هدف."
    },
    "weakness": "قدام الفرق المنتشرة اللي مبتقفش جنب بعض، وقدام فك الاشتباك اللي بيبوظ اللحظة، وقدام اللي بيوقفوك قبل ما توصل لوسطهم. لو أول قدرة كبيرة ضاعت، باقي السلسلة بتقع."
  }
];

export const WR_TEAM_COMPS: TeamCompEntry[] = [
  {
    "id": "wr-comp-1",
    "titleAr": "الضربة الجماعية الكبيرة",
    "styleEn": "Wombo Combo",
    "difficulty": "سهلة إلى متوسطة. تحتاج توقيتا واحدا صحيحا أكثر من مهارة فردية كبيرة",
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
    "synergy": "أوريانا تضع كرتها على مالفايت أو أمومو قبل الدخول. مالفايت يدخل بالألت ويرفع الأعداء، أمومو يثبتهم بالألت، أوريانا تسحبهم بالألت إلى نقطة واحدة، ومس فورتشن تضربهم كلهم بالألت وهم لا يستطيعون الخروج. ليونا توقف أول عدو أو تحمي مس فورتشن. الفكرة كلها: تجميع العدو في مكان واحد ثم ضرب المنطقة كلها.",
    "winCondition": "قتال فريق واحد كبير حول التنين أو البارون، ثم أخذ الهدف والبرج بعده.",
    "plan": {
      "early": "العب بهدوء حتى مستوى 5، لأن الألت هو بداية القوة.",
      "mid": "اجمع الفريق قبل الهدف الكبير، وضع الرؤية أولا، وانتظر تجمع العدو.",
      "late": "لا تدخل وحدك، وانتظر لحظة يكون فيها ثلاثة أعداء أو أكثر قريبين من بعضهم."
    },
    "weakness": "إذا تفرق العدو ولم يتجمع، أو أوقف مس فورتشن أثناء الألت، أو أبعد الفريق عنه، تضعف التشكيلة. الأبطال سريعو الحركة والذين يبعدون العدو عنهم خطر عليها. مس فورتشن ليست الأقوى في كل قائمة قوة، لكنها قوية هنا لأن فريقها يثبت العدو لها."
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
    "synergy": "ريل وليساندرا وديانا يدخلون ويوقفون أكثر من عدو. سميرة تدخل بعد الإيقاف وتضرب حولها بالألت. موردكايزر يأخذ أخطر عدو وحده بالألت بعيدا عن القتال، أو يضغط في الخط الجانبي. درع ديانا الأكبر في 7.3i يساعدها أن تبقى حية بعد الدخول.",
    "winCondition": "دخول سريع على فريق مجمع، قتل بطل الضرر أولا، ثم أخذ التنين أو البارون.",
    "plan": {
      "early": "ديانا تجمع الذهب والمستوى ولا تدخل قتالا خاسرا قبل مستوى 5.",
      "mid": "تحرك مع ريل وليساندرا، وابدأ القتال عندما تكون سميرة قريبة.",
      "late": "لا تبدأ بسميرة، ابدأ بالإيقاف أولا ثم ادخل بها."
    },
    "weakness": "إذا أبعد العدو الفريق عنه، أو قتل سميرة قبل أن تكمل الألت، أو لعب من بعيد ولم يتجمع، تصبح التشكيلة ضعيفة. تحتاج أن تصل إلى العدو، فإذا لم تصل لا تفعل شيئا."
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
    "synergy": "ثريش يمسك عدوا واحدا، آري تسحره، نيدالي تضربه بالرمح من بعيد ثم تدخل عليه، كايسا تدخل بالألت على العدو المصاب، وأمبيسا تلحق بمن يحاول الهرب. كل بطل هنا يساعد في قتل عدو واحد بسرعة قبل أن يصل فريقه.",
    "winCondition": "قتل عدو واحد في الغابة أو عند الرؤية، ثم أخذ هدف كبير لأن العدو ناقص واحد.",
    "plan": {
      "early": "نيدالي تضغط بالرمح وآري تتحرك بعد دفع خط الميد.",
      "mid": "ضع الرؤية في غابة العدو وانتظر من يمشي وحده.",
      "late": "لا تدخل قتال خمسة ضد خمسة إذا تستطيع قتل واحد أولا."
    },
    "weakness": "الصف الأمامي القوي الذي لا يموت بسرعة، والفريق الذي يمشي مجمعا ولا يمشي وحده. إذا أخطأ ثريش وآري ونيدالي مهاراتهم، لا توجد بداية قتال قوية."
  },
  {
    "id": "wr-comp-4",
    "titleAr": "الضرب من بعيد والحصار",
    "styleEn": "Poke / Siege",
    "difficulty": "متوسطة إلى صعبة. تحتاج صبرا وإصابة مهارات من بعيد",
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
    "synergy": "كلهم يضربون من بعيد قبل القتال. زيجز يضرب البرج بسرعة ويدفع الخط، إزريال يضرب بالمهارة 1 والمهارة 2، جيس ونيدالي ينقصان صحة العدو، وسيرافين تبطئ العدو وتعالج فريقها وتوقفهم بالألت إذا اقتربوا. بعد 7.3i صارت المهارة 2 عند إزريال أهم، وصارت المهارة 1 عند سيرافين أقوى وإبطاؤها أطول، ودفاع زيجز أكبر قليلا مع المستوى.",
    "winCondition": "إنقاص صحة العدو من بعيد، ثم أخذ البرج أو التنين دون قتال قريب.",
    "plan": {
      "early": "ادفع الخطوط واضرب من بعيد ولا تدخل قريبا.",
      "mid": "قف أمام البرج مع موجة الجنود الصغار واضرب البرج والعدو.",
      "late": "قبل البارون، أنقص صحة العدو أولا حتى لا يستطيع الدخول."
    },
    "weakness": "الدخول القوي السريع عليهم، لأنهم ضعفاء إذا وصل العدو إليهم. إذا لم تصب المهارات البعيدة، لا توجد خطة ثانية قوية."
  },
  {
    "id": "wr-comp-5",
    "titleAr": "حماية بطل الضرر",
    "styleEn": "Protect the Carry",
    "difficulty": "سهلة إلى متوسطة للفريق، لكن جينكس تحتاج مكانا آمنا دائما",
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
    "synergy": "جينكس تضرب بسرعة كبيرة في آخر المباراة لكنها ضعيفة إذا وصل إليها العدو. لولو تعطيها درعا وسرعة وتحول العدو القريب إلى شكل ضعيف لا يضرب، وشين يأتي إليها بالألت من أي مكان ويعطيها درعا، وسكارنر يقف أمامها ويمسك من يقترب، وهوي يوقف العدو ويبعد المنطقة أمامها. كل الفريق يعمل حتى تبقى جينكس حية وتضرب.",
    "winCondition": "بقاء جينكس حية في قتال الفريق حتى تقتل الجميع وتأخذ الأبراج.",
    "plan": {
      "early": "جينكس تجمع الذهب بهدوء ولا تخاطر.",
      "mid": "الفريق يمشي حول جينكس ولا يتركها وحدها.",
      "late": "قف خلف الصف الأمامي واضرب أقرب عدو آمن، ولا تجر خلف عدو بعيد."
    },
    "weakness": "قتل جينكس أولا، أو الدخول عليها من أكثر من جهة، أو إنهاء المباراة قبل أن تكبر أدواتها. إذا ماتت جينكس، ضرر الفريق ينقص كثيرا."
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
        "rune": "Ice Overlord — **غير مؤكد** كرون نهائي، ونايتس فاو أضعف قليلا في 7.3i",
        "items": [
          "Bulwark of the Mountain",
          "Locket of the Iron Solari",
          "Zeke's Convergence",
          "Knight's Vow"
        ]
      }
    ],
    "synergy": "جاكس يدفع خطا جانبيا وحده ويضرب البرج بسرعة، وإذا جاءه عدو واحد يستطيع قتاله. باقي الفريق لا يدخل قتالا خاسرا، بل يوقف العدو من بعيد: آش تبطئ وتوقف بالألت من بعيد، فيكتور يضرب منطقة كبيرة، براوم يحمي آش ويوقف من يقترب، وريكساي تمسك من يمشي وحده. العدو مضطر أن يرسل واحدا أو اثنين إلى جاكس، فيأخذ باقي الفريق التنين أو البرج.",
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
    "synergy": "كلهم أقوياء في أول المباراة. أليستار يدخل ويوقف، لوشيان يضرب بسرعة، آني توقف أكثر من عدو بالألت، لي سين يتحرك في الغابة ويساعد الخطوط، وأتروكس يكسب قتالات طويلة في بارون. أليستار صار أسرع وعلاجه لنفسه أكبر في 7.3i، فيدخل ويبقى حيا أكثر.",
    "winCondition": "قتل مبكر، أخذ أول تنين وأول أبراج، وإنهاء المباراة قبل أن يكبر فريق العدو.",
    "plan": {
      "early": "اضغط كل خط، ولي سين يساعد الخط الأقرب للقتل.",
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
    "synergy": "كيل وسمولدر ضعيفان أولا وقويان جدا آخرا. كيل صار مدى ضربها أبعد في 7.3i، وسمولدر يكبر كلما ضرب الأعداء والجنود الصغار بمهاراته. ميليو يحميهما بالدرع والعلاج، ودرعه صار أكبر مع قوة المهارة في 7.3i، وألته ينظف الإيقاف عن فريقه. شيفانا تقف في الأمام وتضرب منطقة كبيرة، وسيندرا تقتل عدوا واحدا بسرعة إذا اقترب.",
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
    "synergy": "نونو يأتي بسرعة ويدخل على العدو، راكان يدخل ويوقف أكثر من عدو بالألت، جاليو ينزل بالألت على حليف داخل القتال ويوقف من حوله، داريوس يسحب من بقي ويقتله، وكوركي يضرب من بعيد ثم يدخل بحزمة الصواريخ القوية إذا وجدت. الفكرة: لا تنتظر العدو، ادخل أنت أولا وبقوة.",
    "winCondition": "بدء القتال فجأة على بطل الضرر، ثم أخذ الهدف الكبير.",
    "plan": {
      "early": "نونو يساعد خطا واحدا بسرعة ويأخذ أول هدف.",
      "mid": "اختبئ عن رؤية العدو ثم ادخل مرة واحدة معا.",
      "late": "لا تدخل على الصف الأمامي وحده، ادخل عندما يكون بطل ضرر العدو قريبا."
    },
    "weakness": "إبعاد الفريق عنهم، واللعب من بعيد، وقتل كوركي قبل القتال. إذا دخل واحد وحده ومات، يخسر الفريق القتال."
  },
  {
    "id": "wr-comp-10",
    "titleAr": "إبعاد العدو والقتال من الخلف للأمام",
    "styleEn": "Disengage / Front to Back",
    "difficulty": "سهلة إلى متوسطة. تحتاج صبرا وعدم ترك بطل الضرر وحده",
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
    "synergy": "هذا فريق لا يريد أن يدخل العدو عليه. كسانتي وراموس يقفان في الأمام، جانا تبعد من يقترب وتعطي درعا وسرعة، زايا تترك ريشا على الأرض وتوقف من يجر خلفها، وألت زايا يجعلها لا تُضرب وقتا قصيرا. أوريانا تبطئ منطقة كاملة وتسحب العدو بالألت إذا دخل كله. الفريق يقتل أقرب عدو أولا ثم يتقدم خطوة خطوة.",
    "winCondition": "إيقاف دخول العدو، قتل الصف الأمامي، ثم التقدم إلى بطل الضرر.",
    "plan": {
      "early": "العب بأمان واجمع الذهب.",
      "mid": "قف حول التنين ولا تبتعد عن جانا وزايا.",
      "late": "احتفظ بألت جانا وألت زايا للحظة دخول العدو، ولا تستخدمهما مبكرا دون سبب."
    },
    "weakness": "الضرب من بعيد والحصار، لأن هذا الفريق لا يدخل بسرعة. إذا أخذ العدو الأبراج من بعيد ولم يقاتل، يصعب على هذا الفريق بدء القتال."
  }
];
