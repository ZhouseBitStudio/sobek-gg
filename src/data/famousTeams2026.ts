// Auto-generated from الفرق-المشهورة-وصور-اللاعبين-الرسمية-SOBEK-GG-2026-12-30.md
// Verified late-2026 / 2027 rosters, official player portraits, lineup photos, trophies, socials & tournament schedules.

export interface FamousRosterPlayer {
  ign: string;
  role: string;
  realName?: string;
  photo?: string;
}

export interface FamousTeamSocials {
  website?: string;
  x?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
  tiktok?: string;
  twitch?: string;
}

export interface FamousLolTrophies {
  league: string;
  worlds: string;
  international: string;
  domestic: string;
  highlight: string;
}

export interface FamousTeamEntry {
  game: 'lol-pc' | 'wild-rift' | 'valorant';
  slug: string;
  name: string;
  aliases: string[];
  region: string;
  noteAr: string;
  roster: FamousRosterPlayer[];
  lineupPhoto?: string;
  trophies?: FamousLolTrophies | null;
  achievements?: string[];
  socials: FamousTeamSocials;
}

export interface Tournament2027Meta {
  game: 'lol-pc' | 'wild-rift' | 'valorant';
  matchKeys: string[];
  nextDateAr: string;
  nextDateEn: string;
  lastChampion: string;
  lastYear: string;
  lastScore: string;
  teamsKind: 'next' | 'last' | 'none';
  teams: string[];
}

export const FAMOUS_TEAMS_2026: FamousTeamEntry[] = [
  {
    "game": "lol-pc",
    "slug": "t1",
    "name": "T1",
    "aliases": [
      "T1",
      "SKT T1",
      "SK Telecom T1"
    ],
    "region": "LCK (كوريا)",
    "noteAr": "Zeus رجع من HLE في نوفمبر 2026 بدل Doran.",
    "roster": [
      {
        "ign": "Zeus",
        "role": "Top",
        "photo": "/esports-players/lol-pc/t1/zeus.webp"
      },
      {
        "ign": "Oner",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/t1/oner.webp"
      },
      {
        "ign": "Faker",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/t1/faker.webp"
      },
      {
        "ign": "Peyz",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/t1/peyz.webp"
      },
      {
        "ign": "Keria",
        "role": "Support",
        "photo": "/esports-players/lol-pc/t1/keria.webp"
      }
    ],
    "trophies": {
      "league": "LCK الكوري",
      "worlds": "6 ألقاب: 2013، 2015، 2016، 2023، 2024، 2025",
      "international": "MSI مرتين: 2016، 2017",
      "domestic": "10 ألقاب: صيف 2013، شتاء 2013-2014، ربيع وصيف 2015، ربيع 2016، ربيع 2017، ربيع وصيف 2019، ربيع 2020، ربيع 2022",
      "highlight": "وصيف Worlds في 2017 و2022، ووصيف MSI في 2015 و2022 و2025"
    },
    "socials": {
      "website": "https://t1.gg",
      "x": "https://x.com/T1LoL",
      "instagram": "https://www.instagram.com/t1lol",
      "facebook": "https://www.facebook.com/t1lol",
      "youtube": "https://www.youtube.com/@sktt1",
      "tiktok": "https://www.tiktok.com/@t1"
    }
  },
  {
    "game": "lol-pc",
    "slug": "gen-g",
    "name": "Gen.G",
    "aliases": [
      "Gen.G",
      "Gen.G Esports",
      "GENG"
    ],
    "region": "LCK (كوريا)",
    "noteAr": "Kiin وCanyon راحوا HLE وDuro راح Kiwoom DRX بعد موسم 2026.",
    "roster": [
      {
        "ign": "Siwoo",
        "role": "Top",
        "photo": "/esports-players/lol-pc/gen-g/siwoo.webp"
      },
      {
        "ign": "Sharvel",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/gen-g/sharvel.webp"
      },
      {
        "ign": "Chovy",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/gen-g/chovy.webp"
      },
      {
        "ign": "Ruler",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/gen-g/ruler.webp"
      },
      {
        "ign": "Cloud",
        "role": "Support",
        "photo": "/esports-players/lol-pc/gen-g/cloud.webp"
      }
    ],
    "trophies": {
      "league": "LCK الكوري",
      "worlds": "لقبان باسم Samsung قبل قيام Gen.G: 2014 باسم Samsung White، و2017 باسم Samsung Galaxy",
      "international": "MSI مرتين: 2024، 2025",
      "domestic": "6 ألقاب باسم Gen.G: صيف 2022، ربيع وصيف 2023، ربيع 2024، موسم 2025، موسم 2026",
      "highlight": "فاز بكأس LCK Cup في 2026، وكان وصيف Worlds 2026. بعض الجداول تضيف لقب Samsung Blue في ربيع 2014 فيصبح المجموع 7"
    },
    "socials": {
      "website": "https://www.geng.gg",
      "x": "https://x.com/GenG_KR",
      "instagram": "https://www.instagram.com/gengesports",
      "facebook": "https://www.facebook.com/GenGesports",
      "youtube": "https://www.youtube.com/channel/UCDmmbxGg8g-EBkC_ku6vybg",
      "tiktok": "https://www.tiktok.com/@geng_kr",
      "twitch": "https://www.twitch.tv/geng"
    }
  },
  {
    "game": "lol-pc",
    "slug": "kt-rolster",
    "name": "KT Rolster",
    "aliases": [
      "KT Rolster",
      "KT"
    ],
    "region": "LCK (كوريا)",
    "noteAr": "تشكيلة نهاية 2026 بعد انتقالات نوفمبر.",
    "roster": [
      {
        "ign": "PerfecT",
        "role": "Top",
        "photo": "/esports-players/lol-pc/kt-rolster/perfect.webp"
      },
      {
        "ign": "Raptor",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/kt-rolster/raptor.webp"
      },
      {
        "ign": "Bdd",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/kt-rolster/bdd.webp"
      },
      {
        "ign": "Taeyoon",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/kt-rolster/taeyoon.webp"
      },
      {
        "ign": "Kellin",
        "role": "Support",
        "photo": "/esports-players/lol-pc/kt-rolster/kellin.webp"
      }
    ],
    "trophies": {
      "league": "LCK الكوري",
      "worlds": "لا لقب",
      "international": "لا لقب",
      "domestic": "لقبان: صيف 2014، صيف 2018",
      "highlight": "وصيف Worlds 2025 بعد الخسارة 2-3 أمام T1، وهو أفضل إنجاز عالمي في تاريخه"
    },
    "socials": {
      "x": "https://x.com/ktrolster_tw",
      "instagram": "https://www.instagram.com/ktrolstagram",
      "facebook": "https://www.facebook.com/ktesports",
      "youtube": "https://www.youtube.com/channel/UC8FErYSi74YwGUAoTpjvgzQ"
    }
  },
  {
    "game": "lol-pc",
    "slug": "hanwha-life-esports",
    "name": "Hanwha Life Esports",
    "aliases": [
      "Hanwha Life Esports",
      "Hanwha Life",
      "HLE"
    ],
    "region": "LCK (كوريا)",
    "noteAr": "Kiin وCanyon من Gen.G وCareer من Dplus KIA.",
    "roster": [
      {
        "ign": "Kiin",
        "role": "Top",
        "photo": "/esports-players/lol-pc/hanwha-life-esports/kiin.webp"
      },
      {
        "ign": "Canyon",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/hanwha-life-esports/canyon.webp"
      },
      {
        "ign": "Zeka",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/hanwha-life-esports/zeka.webp"
      },
      {
        "ign": "Gumayusi",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/hanwha-life-esports/gumayusi.webp"
      },
      {
        "ign": "Career",
        "role": "Support",
        "photo": "/esports-players/lol-pc/hanwha-life-esports/career.webp"
      }
    ],
    "trophies": {
      "league": "LCK الكوري",
      "worlds": "لا لقب",
      "international": "First Stand في 2025، وMSI في 2026",
      "domestic": "لقب واحد باسم Hanwha Life: صيف 2024",
      "highlight": "فاز بكأس LCK Cup في 2025، وكان وصيف LCK في 2025 و2026. بعض جداول LCK تضيف لقب ROX Tigers في صيف 2016 إلى سجل النادي"
    },
    "socials": {
      "website": "https://hle.kr/",
      "x": "https://x.com/HLEofficial",
      "instagram": "https://www.instagram.com/hle.official",
      "facebook": "https://www.facebook.com/hle.lol",
      "youtube": "https://www.youtube.com/@hanwhalifeesports"
    }
  },
  {
    "game": "lol-pc",
    "slug": "bilibili-gaming",
    "name": "Bilibili Gaming",
    "aliases": [
      "Bilibili Gaming",
      "BLG"
    ],
    "region": "LPL (الصين)",
    "noteAr": "بطل Worlds 2026؛ Diable بدل Viper. بدلاء: Keshi وSanling وlingyo.",
    "roster": [
      {
        "ign": "Bin",
        "role": "Top",
        "photo": "/esports-players/lol-pc/bilibili-gaming/bin.webp"
      },
      {
        "ign": "Xun",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/bilibili-gaming/xun.webp"
      },
      {
        "ign": "Knight",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/bilibili-gaming/knight.webp"
      },
      {
        "ign": "Diable",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/bilibili-gaming/diable.webp"
      },
      {
        "ign": "ON",
        "role": "Support",
        "photo": "/esports-players/lol-pc/bilibili-gaming/on.webp"
      }
    ],
    "trophies": {
      "league": "LPL الصيني",
      "worlds": "لقب واحد: 2026",
      "international": "First Stand في 2026، ولا لقب MSI",
      "domestic": "5 ألقاب: ربيع وصيف 2024، المرحلة الثالثة 2025، المرحلتان الأولى والثانية 2026",
      "highlight": "وصيف Worlds 2024، ووصيف MSI في 2023 و2024 و2026"
    },
    "socials": {
      "x": "https://x.com/BilibiliGaming"
    }
  },
  {
    "game": "lol-pc",
    "slug": "top-esports",
    "name": "Top Esports",
    "aliases": [
      "Top Esports",
      "TES"
    ],
    "region": "LPL (الصين)",
    "noteAr": "إعادة بناء كاملة في ديسمبر 2026؛ XBY بديل Jungle.",
    "roster": [
      {
        "ign": "ZUIAN",
        "role": "Top",
        "photo": "/esports-players/lol-pc/top-esports/zuian.webp"
      },
      {
        "ign": "Junhao",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/top-esports/junhao.webp"
      },
      {
        "ign": "HongQ",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/top-esports/hongq.webp"
      },
      {
        "ign": "JiaQi",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/top-esports/jiaqi.webp"
      },
      {
        "ign": "fengyue",
        "role": "Support",
        "photo": "/esports-players/lol-pc/top-esports/fengyue.webp"
      }
    ],
    "trophies": {
      "league": "LPL الصيني",
      "worlds": "لا لقب",
      "international": "لا لقب MSI",
      "domestic": "لقبان: صيف 2020، المرحلة الأولى 2025",
      "highlight": "فاز بكأس Mid-Season Cup في 2020، وهي بطولة منفصلة عن MSI، ووصل إلى نصف نهائي Worlds في 2020 و2025"
    },
    "socials": {
      "x": "https://x.com/TOP_Esports_",
      "instagram": "https://www.instagram.com/topesports_official"
    }
  },
  {
    "game": "lol-pc",
    "slug": "jd-gaming",
    "name": "JD Gaming",
    "aliases": [
      "JD Gaming",
      "JDG"
    ],
    "region": "LPL (الصين)",
    "noteAr": "YiNova بديل Top إضافي في الروستر.",
    "roster": [
      {
        "ign": "Xiaoxu",
        "role": "Top",
        "photo": "/esports-players/lol-pc/jd-gaming/xiaoxu.webp"
      },
      {
        "ign": "Tarzan",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/jd-gaming/tarzan.webp"
      },
      {
        "ign": "Creme",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/jd-gaming/creme.webp"
      },
      {
        "ign": "About",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/jd-gaming/about.webp"
      },
      {
        "ign": "Vampire",
        "role": "Support",
        "photo": "/esports-players/lol-pc/jd-gaming/vampire.webp"
      },
      {
        "ign": "YiNova",
        "role": "Top (بديل)",
        "photo": "/esports-players/lol-pc/jd-gaming/yinova.webp"
      }
    ],
    "trophies": {
      "league": "LPL الصيني",
      "worlds": "لا لقب",
      "international": "MSI في 2023",
      "domestic": "4 ألقاب: ربيع 2020، صيف 2022، ربيع وصيف 2023",
      "highlight": "وصل إلى نصف نهائي Worlds في 2022 و2023"
    },
    "socials": {
      "website": "https://jdgaming.com",
      "x": "https://x.com/JDGaming",
      "instagram": "https://www.instagram.com/jdg.esports"
    }
  },
  {
    "game": "lol-pc",
    "slug": "g2-esports",
    "name": "G2 Esports",
    "aliases": [
      "G2 Esports",
      "G2"
    ],
    "region": "LEC (EMEA)",
    "noteAr": "رسمي لشتاء 2027.",
    "roster": [
      {
        "ign": "Rooster",
        "role": "Top",
        "photo": "/esports-players/lol-pc/g2-esports/rooster.webp"
      },
      {
        "ign": "Lyncas",
        "role": "Jungle"
      },
      {
        "ign": "Caps",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/g2-esports/caps.webp"
      },
      {
        "ign": "Hans Sama",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/g2-esports/hans-sama.webp"
      },
      {
        "ign": "Mikyx",
        "role": "Support",
        "photo": "/esports-players/lol-pc/g2-esports/mikyx.webp"
      }
    ],
    "trophies": {
      "league": "LEC الأوروبي",
      "worlds": "لا لقب",
      "international": "MSI في 2019، وهو لقب MSI الوحيد لفريق أوروبي حتى نهاية 2026",
      "domestic": "20 لقبًا أوروبيًا، منها ربيع وصيف 2016 و2017 و2019 و2020، وربيع 2022، وثلاثة ألقاب في 2023، وأربعة في 2024، وصيف 2025، وثلاثة في 2026",
      "highlight": "وصيف Worlds 2019، ووصيف First Stand 2026"
    },
    "socials": {
      "website": "https://g2esports.com",
      "x": "https://x.com/G2esports",
      "instagram": "https://instagram.com/G2esports",
      "facebook": "https://www.facebook.com/G2esports",
      "tiktok": "https://www.tiktok.com/@g2esports",
      "twitch": "https://www.twitch.tv/g2esports"
    }
  },
  {
    "game": "lol-pc",
    "slug": "fnatic",
    "name": "Fnatic",
    "aliases": [
      "Fnatic",
      "FNC"
    ],
    "region": "LEC (EMEA)",
    "noteAr": "غير معلن رسميًا من النادي حتى 29 ديسمبر 2026؛ معروف من مصادر/تسريبات.",
    "roster": [
      {
        "ign": "Soboro",
        "role": "Top",
        "photo": "/esports-players/lol-pc/fnatic/soboro.webp"
      },
      {
        "ign": "Yike",
        "role": "Jungle"
      },
      {
        "ign": "Vladi",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/fnatic/vladi.webp"
      },
      {
        "ign": "Doggo",
        "role": "Bot (ADC)"
      },
      {
        "ign": "Labrov",
        "role": "Support"
      }
    ],
    "trophies": {
      "league": "LEC الأوروبي",
      "worlds": "لقب واحد: أول بطولة عالم في 2011",
      "international": "لا لقب",
      "domestic": "7 ألقاب أوروبية: ربيع وصيف 2013، ربيع 2014، ربيع وصيف 2015، ربيع وصيف 2018",
      "highlight": "وصيف Worlds 2018"
    },
    "socials": {
      "website": "https://fnatic.com",
      "x": "https://x.com/FNATIC",
      "instagram": "https://www.instagram.com/fnatic",
      "facebook": "https://www.facebook.com/fnatic",
      "youtube": "https://www.youtube.com/c/fnatic",
      "tiktok": "https://www.tiktok.com/@fnatic",
      "twitch": "https://www.twitch.tv/fnatic"
    }
  },
  {
    "game": "lol-pc",
    "slug": "movistar-koi",
    "name": "Movistar KOI",
    "aliases": [
      "Movistar KOI",
      "MKOI",
      "MAD Lions KOI",
      "KOI"
    ],
    "region": "LEC (EMEA)",
    "noteAr": "رسمي لشتاء 2027.",
    "roster": [
      {
        "ign": "BrokenBlade",
        "role": "Top",
        "photo": "/esports-players/lol-pc/movistar-koi/brokenblade.webp"
      },
      {
        "ign": "Elyoya",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/movistar-koi/elyoya.webp"
      },
      {
        "ign": "Jojopyun",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/movistar-koi/jojopyun.webp"
      },
      {
        "ign": "Carzzy",
        "role": "Bot (ADC)"
      },
      {
        "ign": "Alvaro",
        "role": "Support",
        "photo": "/esports-players/lol-pc/movistar-koi/alvaro.webp"
      }
    ],
    "trophies": {
      "league": "LEC الأوروبي",
      "worlds": "لا لقب",
      "international": "لا لقب",
      "domestic": "4 ألقاب في سجل النادي: ربيع وصيف 2021 وربيع 2023 باسم MAD Lions، وربيع 2025 باسم Movistar KOI",
      "highlight": "وصيف LEC في صيف 2025 وصيف 2026"
    },
    "socials": {
      "website": "https://movistarkoi.gg",
      "x": "https://x.com/MovistarKOI",
      "instagram": "https://www.instagram.com/movistarkoi",
      "youtube": "https://www.youtube.com/channel/UC30f1UTFNXfcGcrsojwOpSw",
      "tiktok": "https://www.tiktok.com/@movistarkoi",
      "twitch": "https://www.twitch.tv/koi"
    }
  },
  {
    "game": "lol-pc",
    "slug": "flyquest",
    "name": "FlyQuest",
    "aliases": [
      "FlyQuest",
      "FLY"
    ],
    "region": "LCS (أمريكا الشمالية)",
    "noteAr": "مسجل في GCD ديسمبر 2026 ولم يعلن النادي التشكيلة كاملة وقتها.",
    "roster": [
      {
        "ign": "Zamudo",
        "role": "Top",
        "photo": "/esports-players/lol-pc/flyquest/zamudo.webp"
      },
      {
        "ign": "Yukino",
        "role": "Jungle"
      },
      {
        "ign": "Hwichan",
        "role": "Mid"
      },
      {
        "ign": "Tactical",
        "role": "Bot (ADC)"
      },
      {
        "ign": "Cryogen",
        "role": "Support",
        "photo": "/esports-players/lol-pc/flyquest/cryogen.webp"
      }
    ],
    "trophies": {
      "league": "LCS الأمريكي",
      "worlds": "لا لقب",
      "international": "لا لقب",
      "domestic": "4 ألقاب كبرى في أمريكا الشمالية والأمريكتين: LCS صيف 2024، وLTA North في المرحلتين الثانية والثالثة 2025، وبطولة LTA Championship في 2025",
      "highlight": "وصل إلى ربع نهائي Worlds 2024"
    },
    "socials": {
      "website": "https://flyquest.gg",
      "x": "https://x.com/FlyQuest",
      "instagram": "https://instagram.com/flyquest",
      "facebook": "https://facebook.com/flyquestsports",
      "tiktok": "https://www.tiktok.com/@flyquest",
      "twitch": "https://twitch.tv/flyquest"
    }
  },
  {
    "game": "lol-pc",
    "slug": "team-liquid",
    "name": "Team Liquid",
    "aliases": [
      "Team Liquid",
      "TL"
    ],
    "region": "LCS (أمريكا الشمالية)",
    "noteAr": "Yeon وCoreJJ راحوا Cloud9.",
    "roster": [
      {
        "ign": "Morgan",
        "role": "Top",
        "photo": "/esports-players/lol-pc/team-liquid/morgan.webp"
      },
      {
        "ign": "Josedeodo",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/team-liquid/josedeodo.webp"
      },
      {
        "ign": "Quid",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/team-liquid/quid.webp"
      },
      {
        "ign": "FBI",
        "role": "Bot (ADC)"
      },
      {
        "ign": "Ackerman",
        "role": "Support"
      }
    ],
    "trophies": {
      "league": "LCS الأمريكي",
      "worlds": "لا لقب",
      "international": "لا لقب MSI، لكنه وصيف MSI 2019",
      "domestic": "7 ألقاب: LCS في ربيع وصيف 2018 و2019، وربيع 2024، وصيف 2026، إضافة إلى LTA في المرحلة الأولى 2025",
      "highlight": "فاز أيضًا ببطولة Lock-In الافتتاحية في 2021 و2022، وهي غير محسوبة في العدد"
    },
    "socials": {
      "website": "https://www.teamliquid.com",
      "x": "https://x.com/TeamLiquid",
      "instagram": "https://www.instagram.com/teamliquid",
      "facebook": "https://www.facebook.com/teamliquid",
      "youtube": "https://www.youtube.com/TeamLiquid",
      "twitch": "https://www.twitch.tv/teamliquid"
    }
  },
  {
    "game": "lol-pc",
    "slug": "cloud9",
    "name": "Cloud9",
    "aliases": [
      "Cloud9",
      "C9"
    ],
    "region": "LCS (أمريكا الشمالية)",
    "noteAr": "Frog بدل Thanatos.",
    "roster": [
      {
        "ign": "Frog",
        "role": "Top",
        "photo": "/esports-players/lol-pc/cloud9/frog.webp"
      },
      {
        "ign": "Blaber",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/cloud9/blaber.webp"
      },
      {
        "ign": "Loki",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/cloud9/loki.webp"
      },
      {
        "ign": "Yeon",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/cloud9/yeon.webp"
      },
      {
        "ign": "CoreJJ",
        "role": "Support",
        "photo": "/esports-players/lol-pc/cloud9/corejj.webp"
      }
    ],
    "trophies": {
      "league": "LCS الأمريكي",
      "worlds": "لا لقب",
      "international": "لا لقب",
      "domestic": "6 ألقاب: صيف 2013، ربيع 2014، ربيع 2020، Mid-Season Showdown في 2021، بطولة LCS في 2022، ربيع 2023",
      "highlight": "وصل إلى نصف نهائي Worlds 2018"
    },
    "socials": {
      "website": "https://c9.gg/",
      "x": "https://c9.gg/twitter",
      "instagram": "https://c9.gg/instagram",
      "facebook": "https://c9.gg/facebook",
      "youtube": "https://c9.gg/youtube",
      "tiktok": "https://c9.gg/tiktok",
      "twitch": "https://c9.gg/twitchtv"
    }
  },
  {
    "game": "lol-pc",
    "slug": "gam-esports",
    "name": "GAM Esports",
    "aliases": [
      "GAM Esports",
      "GAM"
    ],
    "region": "VCS (فيتنام) مؤهلًا لـ LCP",
    "noteAr": "Sylvie وCallme أول أجانب في تاريخ الفريق.",
    "roster": [
      {
        "ign": "Kiaya",
        "role": "Top",
        "photo": "/esports-players/lol-pc/gam-esports/kiaya.webp"
      },
      {
        "ign": "Sylvie",
        "role": "Jungle",
        "photo": "/esports-players/lol-pc/gam-esports/sylvie.webp"
      },
      {
        "ign": "Callme",
        "role": "Mid",
        "photo": "/esports-players/lol-pc/gam-esports/callme.webp"
      },
      {
        "ign": "Artemis",
        "role": "Bot (ADC)",
        "photo": "/esports-players/lol-pc/gam-esports/artemis.webp"
      },
      {
        "ign": "Taki",
        "role": "Support",
        "photo": "/esports-players/lol-pc/gam-esports/taki.webp"
      }
    ],
    "trophies": {
      "league": "LCP، ويمثل فيتنام",
      "worlds": "لا لقب",
      "international": "لا لقب",
      "domestic": "11 لقبًا فيتناميًا بحسب النادي، منها ألقاب VCS في صيف 2019، وربيع 2021، وربيع وصيف 2022 و2023 و2024",
      "highlight": "أفضل نتيجة في Worlds هي المركز 9-11 في 2017. تختلف بعض قواعد البيانات في العدّ لأنها لا تحسب كل ألقاب ما قبل 2019 بالطريقة نفسها"
    },
    "socials": {
      "website": "http://gam.gg",
      "x": "https://twitter.com/gamesportsvn",
      "instagram": "https://www.instagram.com/gamesportsvn/",
      "facebook": "https://www.facebook.com/GAMeSportsVN",
      "tiktok": "https://www.tiktok.com/@gamesportsvn"
    }
  },
  {
    "game": "lol-pc",
    "slug": "anubis-gaming",
    "name": "Anubis Gaming",
    "aliases": [
      "Anubis Gaming",
      "Anubis",
      "ANB"
    ],
    "region": "Arabian League (MENA) — فريق مصري",
    "noteAr": "بطل Arabian League ربيع وصيف 2026؛ آخر تشكيلة أساسية موثقة نهاية 2026.",
    "roster": [
      {
        "ign": "Maged",
        "role": "Top",
        "photo": "/esports-players/lol-pc/anubis-gaming/maged.webp"
      },
      {
        "ign": "Theocacs",
        "role": "Jungle"
      },
      {
        "ign": "Giyuu",
        "role": "Mid"
      },
      {
        "ign": "Shy Carry",
        "role": "Bot (ADC)"
      },
      {
        "ign": "B Butcher",
        "role": "Support",
        "photo": "/esports-players/lol-pc/anubis-gaming/b-butcher.webp"
      }
    ],
    "trophies": {
      "league": "Arabian League",
      "worlds": "لا لقب عالمي",
      "international": "لا لقب عالمي",
      "domestic": "3 ألقاب في الدوري العربي: صيف 2023، وربيع 2026، وصيف 2026",
      "highlight": "وصيف الدوري العربي في شتاء 2025"
    },
    "socials": {
      "website": "http://anubisgaming.com",
      "x": "https://x.com/Anubis_eSports",
      "instagram": "https://www.instagram.com/anubis_esports",
      "facebook": "https://www.facebook.com/AnubisGamingEG"
    }
  },
  {
    "game": "wild-rift",
    "slug": "thundertalk-gaming",
    "name": "ThunderTalk Gaming",
    "aliases": [
      "ThunderTalk Gaming",
      "TT",
      "ThunderTalk"
    ],
    "region": "الصين / WSL 2026 Winter",
    "noteAr": "",
    "roster": [
      {
        "ign": "Xin",
        "role": "Baron",
        "photo": "/esports-players/wild-rift/thundertalk-gaming/xin.webp"
      },
      {
        "ign": "XiaoBai",
        "role": "Jungle"
      },
      {
        "ign": "niuniu",
        "role": "Jungle"
      },
      {
        "ign": "Z",
        "role": "Mid"
      },
      {
        "ign": "KK",
        "role": "Dragon",
        "photo": "/esports-players/wild-rift/thundertalk-gaming/kk.webp"
      },
      {
        "ign": "Geqian",
        "role": "Support"
      }
    ],
    "achievements": [
      "بطل تصفيات Wild Rift League 2022 الخاصة بفرق LPL في عام 2021، وفاز في النهائي على Oh My God بنتيجة 4-0.",
      "وصيف Horizon Cup في عام 2021.",
      "المركز الثالث في Demacia Cup في عام 2022، مع اختلاف بين المصادر؛ فبعضها يذكر المركز الثاني. غير مؤكد: المركز الدقيق.",
      "المركز الثاني في Ionia Cup في عام 2023، مع اختلاف في وصف المركز بين المصادر. غير مؤكد: هل كان الثاني وحده أم مشاركًا في المركز الأول والثاني."
    ],
    "socials": {
      "instagram": "https://www.instagram.com/ttesports_global"
    }
  },
  {
    "game": "wild-rift",
    "slug": "fivepower",
    "name": "FIVEPOWER",
    "aliases": [
      "FIVEPOWER",
      "FP"
    ],
    "region": "الصين / WSL 2026 Winter (8–3 في المرحلة حسب المصدر)",
    "noteAr": "",
    "roster": [
      {
        "ign": "Y1ze",
        "role": "Baron",
        "photo": "/esports-players/wild-rift/fivepower/y1ze.webp"
      },
      {
        "ign": "Xiaomai",
        "role": "Baron"
      },
      {
        "ign": "Xhao",
        "role": "Jungle"
      },
      {
        "ign": "Jiangzhi",
        "role": "Jungle"
      },
      {
        "ign": "Soldier",
        "role": "Mid",
        "photo": "/esports-players/wild-rift/fivepower/soldier.webp"
      },
      {
        "ign": "JT.lin11",
        "role": "Dragon"
      },
      {
        "ign": "DY",
        "role": "Support"
      }
    ],
    "achievements": [
      "لم يثبت له لقب كبير حتى نهاية 2026 في المصادر المتاحة.",
      "أنهى الموسم المنتظم لمرحلة الخريف من Wild Rift Super League في عام 2026 بسجل 12 انتصارًا وخسارتين.",
      "وصل إلى نهائي مرحلة الخريف 2026 أمام ThunderTalk Gaming. غير مؤكد: اسم البطل والنتيجة النهائية.",
      "في مرحلة الشتاء 2026 الجارية في نهاية ديسمبر، كان سجله 8 انتصارات و3 خسائر في الموسم المنتظم. هذا ليس لقبًا بعد."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "radiant-virtue",
    "name": "Radiant Virtue",
    "aliases": [
      "Radiant Virtue",
      "RV"
    ],
    "region": "الصين / WSL 2026 Winter (7–4)",
    "noteAr": "",
    "roster": [
      {
        "ign": "ajie",
        "role": "Baron"
      },
      {
        "ign": "Goddog",
        "role": "Baron"
      },
      {
        "ign": "Xzhang",
        "role": "Baron"
      },
      {
        "ign": "Huiba",
        "role": "Jungle"
      },
      {
        "ign": "ziyu",
        "role": "Mid",
        "photo": "/esports-players/wild-rift/radiant-virtue/ziyu.webp"
      },
      {
        "ign": "Berry",
        "role": "Dragon"
      },
      {
        "ign": "Tak",
        "role": "Support"
      }
    ],
    "achievements": [
      "لم يثبت له لقب كبير حتى نهاية 2026.",
      "شارك في مرحلة الصيف من Wild Rift Super League في عام 2024، وأنهى مرحلة المجموعات بسجل انتصارين و12 خسارة.",
      "في مرحلة الشتاء 2024، فاز على KeepBest Gaming بنتيجة 3-2 في مرحلة التأهل، ثم خرج أمام Fish Gaming في يناير 2025.",
      "المركز الثالث في المرحلة الأولى من Wild Rift Super League في عام 2025، خلف J Team وThunderTalk Gaming."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "keep-best-gaming",
    "name": "Keep Best Gaming",
    "aliases": [
      "Keep Best Gaming",
      "KeepBest Gaming",
      "KBG"
    ],
    "region": "الصين / WSL 2026 Winter (7–4) — من أشهر منظمات Wild Rift الصينية تاريخيًا",
    "noteAr": "",
    "roster": [
      {
        "ign": "Cloud",
        "role": "Player"
      },
      {
        "ign": "sunflower",
        "role": "Player"
      },
      {
        "ign": "Nan",
        "role": "Player"
      },
      {
        "ign": "DaT",
        "role": "Player"
      },
      {
        "ign": "Anran9",
        "role": "Player"
      }
    ],
    "achievements": [
      "بطل Wild Rift League، الموسم الثاني 2022، وحسم اللقب في يناير 2023.",
      "بطل Wild Rift League Asia، الموسم الأول، في عام 2023، وفاز في النهائي على Nigma Galaxy بنتيجة 4-0.",
      "بطل Wild Rift League Asia، الموسم الثاني، في موسم 2023-2024، وفاز في النهائي على G2 Blacklist بنتيجة 4-3 في فبراير 2024.",
      "وصيف مرحلة الصيف من Wild Rift Super League في عام 2024، خلف ThunderTalk Gaming."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "weibo-gaming",
    "name": "Weibo Gaming",
    "aliases": [
      "Weibo Gaming",
      "WBG",
      "Team Weibo"
    ],
    "region": "الصين / WSL 2026 Winter (5–6)",
    "noteAr": "",
    "roster": [
      {
        "ign": "Yuntu",
        "role": "Baron"
      },
      {
        "ign": "ZiHan7",
        "role": "Baron"
      },
      {
        "ign": "XiaoG",
        "role": "Jungle"
      },
      {
        "ign": "SkyFL",
        "role": "Mid"
      },
      {
        "ign": "7yun",
        "role": "Dragon"
      },
      {
        "ign": "Awei",
        "role": "Support"
      }
    ],
    "achievements": [
      "وصيف Demacia Cup في عام 2022.",
      "وصيف Wild Rift League، الموسم الثاني 2022، خلف Keep Best Gaming، وحسمت النتيجة في يناير 2023.",
      "مركز متقدم في Huya The Legend Cup، الموسم الثالث، في عام 2023. غير مؤكد: المركز الدقيق، لأن المصادر تختلف بين الثاني والثالث.",
      "شارك في Wild Rift League Asia في عامي 2023 و2024، وفي Wild Rift Super League في عام 2024، من دون لقب مثبت."
    ],
    "socials": {
      "x": "https://x.com/WBGEsports",
      "instagram": "https://www.instagram.com/wbgesports"
    }
  },
  {
    "game": "wild-rift",
    "slug": "pursuit-of-primacy",
    "name": "Pursuit Of Primacy",
    "aliases": [
      "Pursuit Of Primacy",
      "POP"
    ],
    "region": "الصين / Wild Rounds: SMASH 2026 — وصيف بطولة المجتمع العالمية",
    "noteAr": "",
    "roster": [
      {
        "ign": "Chenfeng",
        "role": "Player",
        "photo": "/esports-players/wild-rift/pursuit-of-primacy/chenfeng.webp"
      },
      {
        "ign": "Remake",
        "role": "Player",
        "photo": "/esports-players/wild-rift/pursuit-of-primacy/remake.webp"
      },
      {
        "ign": "Chenyi",
        "role": "Player",
        "photo": "/esports-players/wild-rift/pursuit-of-primacy/chenyi.webp"
      },
      {
        "ign": "Changsheng",
        "role": "Player",
        "photo": "/esports-players/wild-rift/pursuit-of-primacy/changsheng.webp"
      },
      {
        "ign": "xiaodu",
        "role": "Player",
        "photo": "/esports-players/wild-rift/pursuit-of-primacy/xiaodu.webp"
      }
    ],
    "achievements": [
      "ممثل الصين في بطولة المجتمع ضمن Wild Rounds: SMASH في عام 2026.",
      "تصدر مجموعته في SMASH 2026، وفاز على Peekaboo بنتيجة 2-0 في نصف النهائي.",
      "وصيف Wild Rounds: SMASH 2026، بعد خسارته النهائي أمام Neko Gaming بنتيجة 1-2 في 22 نوفمبر 2026 في سيول.",
      "لم يثبت له لقب آخر كبير في المصادر المتاحة حتى نهاية 2026. تأهله من التصفيات الإقليمية لا يُحسب لقبًا هنا لأن اسم بطولة التأهل ونتيجتها النهائية غير مؤكدين."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "king-esports",
    "name": "King Esports",
    "aliases": [
      "King Esports",
      "KNES",
      "King Esport"
    ],
    "region": "فيتنام / SMASH 2026 — نصف النهائي",
    "noteAr": "",
    "roster": [
      {
        "ign": "Black Sun",
        "role": "Player",
        "photo": "/esports-players/wild-rift/king-esports/black-sun.webp"
      },
      {
        "ign": "Koozy",
        "role": "Player",
        "photo": "/esports-players/wild-rift/king-esports/koozy.webp"
      },
      {
        "ign": "XB04",
        "role": "Player",
        "photo": "/esports-players/wild-rift/king-esports/xb04.webp"
      },
      {
        "ign": "Akeno",
        "role": "Player",
        "photo": "/esports-players/wild-rift/king-esports/akeno.webp"
      },
      {
        "ign": "D2C",
        "role": "Player",
        "photo": "/esports-players/wild-rift/king-esports/d2c.webp"
      },
      {
        "ign": "TG Scor",
        "role": "Player",
        "photo": "/esports-players/wild-rift/king-esports/tg-scor.webp"
      }
    ],
    "achievements": [
      "ممثل فيتنام في بطولة المجتمع ضمن Wild Rounds: SMASH في عام 2026.",
      "تصدر مجموعته بسجل 4 انتصارات من دون خسارة، بحسب نتائج اليوم الأول المنشورة.",
      "وصل إلى نصف النهائي، وخسر أمام Neko Gaming، فأنهى البطولة في المركز الثالث أو الرابع.",
      "لم يثبت له لقب آخر كبير في المصادر المتاحة حتى نهاية 2026."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "peekaboo",
    "name": "Peekaboo",
    "aliases": [
      "Peekaboo",
      "Peakaboo"
    ],
    "region": "الفلبين / SMASH 2026 — نصف النهائي",
    "noteAr": "تم ربط صورتي Speltz (Jay Tabarangao) وTaymlaps (Gerald Bermundo) بشكل مؤكد؛ باقي صور التشكيلة (Arisen وKuro وMavis وMirai) محفوظة لحين تأكيد ربطها بالأسماء الحقيقية.",
    "roster": [
      {
        "ign": "Jay Tabarangao",
        "role": "Player",
        "photo": "/esports-players/wild-rift/peekaboo/speltz.webp"
      },
      {
        "ign": "Gerald Bermundo",
        "role": "Player",
        "photo": "/esports-players/wild-rift/peekaboo/taymlaps.webp"
      },
      {
        "ign": "Jave Conwi",
        "role": "Player"
      },
      {
        "ign": "Aerius Almendral",
        "role": "Player"
      },
      {
        "ign": "Miguel Vincent Pison",
        "role": "Player"
      },
      {
        "ign": "Earl Feliciano",
        "role": "Player"
      }
    ],
    "achievements": [
      "بطل Wild Rounds Pilipinas Open في عام 2026، وبهذا تأهل لتمثيل الفلبين في SMASH 2026. أُعلن اللقب في 20 سبتمبر 2026.",
      "في Wild Rounds: SMASH 2026، احتل المركز الثاني في مجموعته، ثم خسر نصف النهائي أمام Pursuit Of Primacy بنتيجة 0-2.",
      "أنهى SMASH 2026 في المركز الثالث أو الرابع."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "wild-capivaras-blue",
    "name": "Wild Capivaras Blue",
    "aliases": [
      "Wild Capivaras Blue"
    ],
    "region": "البرازيل / SMASH 2026 Community Championship",
    "noteAr": "",
    "roster": [
      {
        "ign": "YKRAD",
        "role": "Player",
        "photo": "/esports-players/wild-rift/wild-capivaras-blue/ykrad.webp"
      },
      {
        "ign": "Gun",
        "role": "Player",
        "photo": "/esports-players/wild-rift/wild-capivaras-blue/gun.webp"
      },
      {
        "ign": "Shumas",
        "role": "Player",
        "photo": "/esports-players/wild-rift/wild-capivaras-blue/shumas.webp"
      },
      {
        "ign": "Vitinrlq",
        "role": "Player",
        "photo": "/esports-players/wild-rift/wild-capivaras-blue/vitinrlq.webp"
      },
      {
        "ign": "Leite",
        "role": "Player",
        "photo": "/esports-players/wild-rift/wild-capivaras-blue/leite.webp"
      },
      {
        "ign": "Pedro",
        "role": "Player",
        "photo": "/esports-players/wild-rift/wild-capivaras-blue/pedro.webp"
      }
    ],
    "achievements": [
      "ممثل البرازيل في بطولة المجتمع ضمن Wild Rounds: SMASH في عام 2026.",
      "خرج من مرحلة المجموعات، بعدما تأهل King Esports وPeekaboo من مجموعته.",
      "لم يثبت له لقب كبير في المصادر المتاحة حتى نهاية 2026.",
      "تنبيه عن الاسم: بعض التقارير كتبت Wild Capivaras Green، بينما قائمة الفرق المنشورة عن Riot كتبت Wild Capivaras Blue. غير مؤكد: سبب اختلاف اللون في الاسم، ويجب اعتماد الاسم الرسمي عند النشر."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "backdoor",
    "name": "Backdoor",
    "aliases": [
      "Backdoor"
    ],
    "region": "تركيا / Rift Legends EMEA — بطل Fall 2026",
    "noteAr": "",
    "roster": [
      {
        "ign": "Carlos",
        "role": "Top"
      },
      {
        "ign": "Snorlax",
        "role": "Jungle"
      },
      {
        "ign": "Fakerapo",
        "role": "Mid"
      },
      {
        "ign": "invily",
        "role": "ADC"
      },
      {
        "ign": "Pikapyy",
        "role": "Support"
      },
      {
        "ign": "Wexik",
        "role": "Sub"
      }
    ],
    "lineupPhoto": "/esports-players/wild-rift/backdoor/lineup.webp",
    "achievements": [
      "بطل مرحلة الخريف من Rift Legends في أوروبا والشرق الأوسط وأفريقيا في عام 2026.",
      "فاز في النهائي على Baguette & Bryndza في سلسلة وصلت إلى المباراة الخامسة، وأُعلن البطل في 14 ديسمبر 2026.",
      "لم يثبت له لقب آخر كبير في المصادر المتاحة حتى نهاية 2026."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "baguette-bryndza",
    "name": "Baguette & Bryndza",
    "aliases": [
      "Baguette & Bryndza"
    ],
    "region": "فرنسا / Rift Legends EMEA — وصيف Fall 2026",
    "noteAr": "",
    "roster": [
      {
        "ign": "Random",
        "role": "Matthieu Hanny"
      },
      {
        "ign": "Shio",
        "role": "Player"
      },
      {
        "ign": "Finalwax",
        "role": "Player"
      },
      {
        "ign": "Mumu",
        "role": "Player"
      },
      {
        "ign": "Ui",
        "role": "Player"
      }
    ],
    "achievements": [
      "وصيف مرحلة الخريف من Rift Legends في عام 2026، بعد خسارته النهائي أمام Backdoor في سلسلة وصلت إلى المباراة الخامسة.",
      "لم يثبت له لقب آخر كبير في المصادر المتاحة حتى نهاية 2026."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "subsidiary",
    "name": "Subsidiary",
    "aliases": [
      "Subsidiary",
      "SUB"
    ],
    "region": "تركيا / Rift Legends EMEA (المركز 3 Fall 2026) + SMASH 2026",
    "noteAr": "",
    "roster": [
      {
        "ign": "BloodStain",
        "role": "Player"
      },
      {
        "ign": "Cangıl",
        "role": "Player"
      },
      {
        "ign": "Madness",
        "role": "Player"
      },
      {
        "ign": "Nakamura",
        "role": "Player"
      },
      {
        "ign": "Nut",
        "role": "Player"
      },
      {
        "ign": "Undyne",
        "role": "Player"
      }
    ],
    "achievements": [
      "ممثل تركيا في بطولة المجتمع ضمن Wild Rounds: SMASH في عام 2026، وخرج من مرحلة المجموعات.",
      "المركز الثالث في مرحلة الخريف من Rift Legends في عام 2026، بعد فوزه على Manifest بنتيجة 3-2 في مباراة تحديد المركز الثالث في ديسمبر 2026.",
      "لم يثبت له لقب كبير حتى نهاية 2026."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "neko-gaming",
    "name": "Neko Gaming",
    "aliases": [
      "Neko Gaming",
      "NEKO"
    ],
    "region": "كوريا الجنوبية / SMASH 2026 — البطل (فاز 2-1 على Pursuit Of Primacy)",
    "noteAr": "في صور التشكيلة الرسمية وجائزة FMVP لبطولة Wild Rounds: SMASH 2026 ظهر اللاعب Rius بدل NEKO_DK.",
    "roster": [
      {
        "ign": "NEKO_GhonTube",
        "role": "Player",
        "photo": "/esports-players/wild-rift/neko-gaming/ghontube.webp"
      },
      {
        "ign": "NEKO_Xeno",
        "role": "Player",
        "photo": "/esports-players/wild-rift/neko-gaming/xeno.webp"
      },
      {
        "ign": "NEKO_DK",
        "role": "Player"
      },
      {
        "ign": "NEKO_Luna",
        "role": "Player",
        "photo": "/esports-players/wild-rift/neko-gaming/luna.webp"
      },
      {
        "ign": "NEKO_Dal",
        "role": "Player",
        "photo": "/esports-players/wild-rift/neko-gaming/dal.webp"
      },
      {
        "ign": "NEKO_Rius",
        "role": "SMASH 2026 FMVP",
        "photo": "/esports-players/wild-rift/neko-gaming/rius.webp"
      }
    ],
    "achievements": [
      "ممثل كوريا في بطولة المجتمع ضمن Wild Rounds: SMASH في عام 2026.",
      "فاز على King Esports في نصف النهائي.",
      "بطل Wild Rounds: SMASH 2026، بعد فوزه على Pursuit Of Primacy بنتيجة 2-1 في النهائي في سيول في 22 نوفمبر 2026.",
      "لم يثبت له لقب آخر كبير في المصادر المتاحة حتى نهاية 2026."
    ],
    "socials": {}
  },
  {
    "game": "wild-rift",
    "slug": "jsk-esports",
    "name": "JSK Esports",
    "aliases": [
      "JSK Esports",
      "JSK"
    ],
    "region": "تونس/العرب (MENA) / Pyramids Cup 8 — البطل (فاز 3-2 على SBO3A)، تأهل لمجموعات Rift Legends الإقليمية",
    "noteAr": "",
    "roster": [
      {
        "ign": "Ramez (Baron",
        "role": "Player"
      },
      {
        "ign": "مصر)",
        "role": "Player"
      },
      {
        "ign": "mahdiest (Jungle",
        "role": "Player"
      },
      {
        "ign": "تونس)",
        "role": "Player"
      },
      {
        "ign": "TheZone (Mid",
        "role": "Player"
      },
      {
        "ign": "ألمانيا)",
        "role": "Player"
      },
      {
        "ign": "Mahdi (Dragon",
        "role": "Player"
      },
      {
        "ign": "لبنان)",
        "role": "Player"
      },
      {
        "ign": "Yash (Support",
        "role": "Player"
      },
      {
        "ign": "مصر)",
        "role": "Player"
      }
    ],
    "lineupPhoto": "/esports-players/wild-rift/jsk-esports/lineup.webp",
    "achievements": [
      "المركز الثالث في Pyramids Cup 7، وهي بطولة منطقة الشرق الأوسط وشمال أفريقيا. غير مؤكد: سنة إقامة النسخة السابعة من المصدر المتاح.",
      "بطل Pyramids Cup 8 في عام 2026، بعد فوزه على SBO3A بنتيجة 3-2 في النهائي في 23 أكتوبر 2026.",
      "تأهل مع SBO3A إلى مجموعات Rift Legends الإقليمية في عام 2026.",
      "غير مؤكد: مركزه النهائي الكامل في Rift Legends خريف 2026، لأن المصادر المتاحة لم تعط ترتيبًا كاملًا لكل الفرق."
    ],
    "socials": {
      "instagram": "https://www.instagram.com/jsk.esport"
    }
  },
  {
    "game": "wild-rift",
    "slug": "sbo3a",
    "name": "SBO3A",
    "aliases": [
      "SBO3A",
      "Sbo3a"
    ],
    "region": "مصر/المغرب (MENA) / Pyramids Cup 8 — الوصيف، وبطل Pyramids Cup 7 و5",
    "noteAr": "",
    "roster": [
      {
        "ign": "YAMI (Top",
        "role": "Player"
      },
      {
        "ign": "المغرب)",
        "role": "Player"
      },
      {
        "ign": "anas (Jungle",
        "role": "Player"
      },
      {
        "ign": "المغرب)",
        "role": "Player"
      },
      {
        "ign": "Heaven (Mid",
        "role": "Player"
      },
      {
        "ign": "مصر)",
        "role": "Player"
      },
      {
        "ign": "midday",
        "role": "ADC"
      },
      {
        "ign": "BaSil (Support",
        "role": "Player"
      },
      {
        "ign": "مصر)",
        "role": "Player"
      }
    ],
    "achievements": [
      "وصيف Pyramids Cup 3.",
      "وصيف Pyramids Cup 4.",
      "بطل Pyramids Cup 5.",
      "المركز الثالث في Pyramids Cup 6."
    ],
    "socials": {}
  },
  {
    "game": "valorant",
    "slug": "sentinels",
    "name": "Sentinels",
    "aliases": [
      "Sentinels",
      "SEN"
    ],
    "region": "VCT Americas (شريك 2027–2028).",
    "noteAr": "",
    "roster": [
      {
        "ign": "johnqt",
        "realName": "Mohamed Amine Ouarid، المغرب",
        "role": "Player",
        "photo": "/esports-players/valorant/sentinels/johnqt.webp"
      },
      {
        "ign": "OXY",
        "realName": "Francis Hoang",
        "role": "Player",
        "photo": "/esports-players/valorant/sentinels/oxy.webp"
      },
      {
        "ign": "brawk",
        "realName": "Brock Somerhalder",
        "role": "Player",
        "photo": "/esports-players/valorant/sentinels/brawk.webp"
      },
      {
        "ign": "canezerra",
        "realName": "Alex Banyasz",
        "role": "Player",
        "photo": "/esports-players/valorant/sentinels/canezerra.webp"
      },
      {
        "ign": "keiko",
        "realName": "Georgio Sanassy",
        "role": "Player",
        "photo": "/esports-players/valorant/sentinels/keiko.webp"
      }
    ],
    "lineupPhoto": "/esports-players/valorant/sentinels/lineup.webp",
    "achievements": [
      "Masters Reykjavík 2021: فاز على Fnatic بنتيجة 3-0، وكان هذا أول لقب دولي كبير في تاريخ اللعبة.",
      "VCT Americas Kickoff 2024: فاز على LOUD بنتيجة 3-2.",
      "Masters Madrid 2024: فاز على Gen.G بنتيجة 3-2.",
      "المجموع: 3 ألقاب كبرى، منها لقبان في Masters. لم يفز الفريق ببطولة Champions حتى نهاية 2026."
    ],
    "socials": {
      "website": "https://sentinels.gg",
      "x": "https://x.com/Sentinels",
      "instagram": "https://www.instagram.com/sentinels",
      "facebook": "https://www.facebook.com/SentinelsGG",
      "youtube": "https://www.youtube.com/@Sentinels",
      "tiktok": "https://www.tiktok.com/@sentinels",
      "twitch": "https://www.twitch.tv/sentinels"
    }
  },
  {
    "game": "valorant",
    "slug": "fnatic",
    "name": "Fnatic",
    "aliases": [
      "Fnatic",
      "FNC"
    ],
    "region": "VCT EMEA (شريك 2027–2028).",
    "noteAr": "",
    "roster": [
      {
        "ign": "kaajak",
        "realName": "Kajetan Haremski",
        "role": "Player",
        "photo": "/esports-players/valorant/fnatic/kaajak.webp"
      },
      {
        "ign": "Cloud",
        "realName": "Kirill Nehozhin",
        "role": "Player",
        "photo": "/esports-players/valorant/fnatic/cloud.webp"
      },
      {
        "ign": "marteen",
        "realName": "Martin Pátek",
        "role": "Player",
        "photo": "/esports-players/valorant/fnatic/marteen.webp"
      },
      {
        "ign": "valyn",
        "realName": "Jacob Batio",
        "role": "Player",
        "photo": "/esports-players/valorant/fnatic/valyn.webp"
      },
      {
        "ign": "Minny",
        "realName": "Patrik Hušek",
        "role": "Player",
        "photo": "/esports-players/valorant/fnatic/minny.webp"
      }
    ],
    "lineupPhoto": "/esports-players/valorant/fnatic/lineup.webp",
    "achievements": [
      "LOCK//IN São Paulo 2023: فاز على LOUD بنتيجة 3-2.",
      "Masters Tokyo 2023: فاز على Evil Geniuses بنتيجة 3-0.",
      "VCT EMEA Stage 1 2024: فاز على Team Heretics بنتيجة 3-2.",
      "VCT EMEA Stage 2 2024: فاز على Team Vitality بنتيجة 3-1.",
      "VCT EMEA Stage 1 2025: فاز على Team Heretics بنتيجة 3-0.",
      "المجموع: 5 ألقاب كبرى. وصل أيضًا إلى نهائي Masters Toronto 2025 ونهائي Champions Paris 2025 وخسرهما، ولم يفز ببطولة Champions حتى نهاية 2026."
    ],
    "socials": {
      "website": "https://fnatic.com",
      "x": "https://x.com/FNATIC",
      "instagram": "https://www.instagram.com/fnatic",
      "facebook": "https://www.facebook.com/fnatic",
      "youtube": "https://www.youtube.com/@fnatic",
      "tiktok": "https://www.tiktok.com/@fnatic",
      "twitch": "https://www.twitch.tv/fnatic"
    }
  },
  {
    "game": "valorant",
    "slug": "paper-rex",
    "name": "Paper Rex",
    "aliases": [
      "Paper Rex",
      "PRX"
    ],
    "region": "VCT Pacific (شريك 2027–2028)، سنغافورة.",
    "noteAr": "",
    "roster": [
      {
        "ign": "f0rsakeN",
        "realName": "Jason Susanto",
        "role": "Player",
        "photo": "/esports-players/valorant/paper-rex/f0rsaken.webp"
      },
      {
        "ign": "something",
        "realName": "Ilya Petrov",
        "role": "Player",
        "photo": "/esports-players/valorant/paper-rex/something.webp"
      },
      {
        "ign": "invy",
        "realName": "Adrian Jiggs Reyes",
        "role": "Player",
        "photo": "/esports-players/valorant/paper-rex/invy.webp"
      },
      {
        "ign": "primmie",
        "realName": "Papaphat Sriprapha",
        "role": "Player"
      },
      {
        "ign": "PatMen",
        "realName": "Patrick Mendoza",
        "role": "Player",
        "photo": "/esports-players/valorant/paper-rex/patmen.webp"
      }
    ],
    "achievements": [
      "VCT Pacific League 2023: فاز على DRX بنتيجة 3-2.",
      "VCT Pacific Stage 1 2024: فاز على Gen.G بنتيجة 3-2.",
      "Masters Toronto 2025: فاز على Fnatic بنتيجة 3-1، وحقق أول لقب دولي كبير له.",
      "VCT Pacific Stage 2 2025: فاز على Rex Regum Qeon بنتيجة 3-1.",
      "VCT Pacific Stage 1 2026: فاز على FULL SENSE بنتيجة 3-0.",
      "المجموع: 5 ألقاب كبرى. خسر نهائي Champions Los Angeles 2023، وخسر نهائيي Masters في 2026 في سانتياغو ولندن."
    ],
    "socials": {
      "website": "https://www.pprx.team",
      "x": "https://x.com/pprxteam",
      "instagram": "https://www.instagram.com/pprxteam",
      "facebook": "https://www.facebook.com/pprxteam",
      "youtube": "https://www.youtube.com/@paperrex",
      "tiktok": "https://www.tiktok.com/@pprxteam",
      "twitch": "https://www.twitch.tv/pprxteam"
    }
  },
  {
    "game": "valorant",
    "slug": "edward-gaming",
    "name": "EDward Gaming",
    "aliases": [
      "EDward Gaming",
      "EDG"
    ],
    "region": "VCT CN (الصين).",
    "noteAr": "",
    "roster": [
      {
        "ign": "Rossy",
        "realName": "Daniel Abedrabbo، IGL",
        "role": "Player",
        "photo": "/esports-players/valorant/edward-gaming/rossy.webp"
      },
      {
        "ign": "iamgrq",
        "realName": "Gao Ruiqi",
        "role": "Player",
        "photo": "/esports-players/valorant/edward-gaming/iamgrq.webp"
      },
      {
        "ign": "yosemite",
        "realName": "Wang Lei",
        "role": "Player",
        "photo": "/esports-players/valorant/edward-gaming/yosemite.webp"
      },
      {
        "ign": "Jieni7",
        "realName": "Zhang Juntai",
        "role": "Player",
        "photo": "/esports-players/valorant/edward-gaming/jieni7.webp"
      },
      {
        "ign": "stew",
        "realName": "Park Young-chan",
        "role": "Player",
        "photo": "/esports-players/valorant/edward-gaming/stew.webp"
      }
    ],
    "socials": {
      "website": "https://www.edgteam.cn",
      "x": "https://x.com/EDG_Edward",
      "instagram": "https://www.instagram.com/edg_official",
      "facebook": "https://www.facebook.com/EDGedwardgaming",
      "youtube": "https://www.youtube.com/channel/UCk3CnidZdYE_b67RL2Uq1cA"
    }
  },
  {
    "game": "valorant",
    "slug": "kiwoom-drx",
    "name": "KIWOOM DRX",
    "aliases": [
      "KIWOOM DRX",
      "DRX"
    ],
    "region": "كان VCT Pacific، لكنه خسر شراكة VCT لدورة 2027–2028 (أكتوبر 2026)، وفشل في التأهل لـ Pacific Kickoff 2027 من التصفيات المفتوحة؛ طريقه الآن التصفيات/Challengers.",
    "noteAr": "",
    "roster": [
      {
        "ign": "oonzmlp",
        "realName": "Shin Sang-beom",
        "role": "Player"
      },
      {
        "ign": "BeYN",
        "realName": "Kang Ha-bin",
        "role": "Player",
        "photo": "/esports-players/valorant/kiwoom-drx/beyn.webp"
      },
      {
        "ign": "winter",
        "realName": "Jeon Hyeon-wu",
        "role": "Player",
        "photo": "/esports-players/valorant/kiwoom-drx/winter.webp"
      },
      {
        "ign": "Yong",
        "realName": "Kim Ho-yong",
        "role": "Player",
        "photo": "/esports-players/valorant/kiwoom-drx/yong.webp"
      },
      {
        "ign": "Flashback",
        "realName": "Cho Min-hyuk، عودة من الاعتزال",
        "role": "Player",
        "photo": "/esports-players/valorant/kiwoom-drx/flashback.webp"
      }
    ],
    "achievements": [
      "VCT Pacific Kickoff 2025: فاز على T1 بنتيجة 3-2.",
      "المجموع: لقب إقليمي كبير واحد. لم يفز الفريق ببطولة Champions أو Masters حتى نهاية 2026، ولم يتأهل إلى Pacific Kickoff 2027 بعد خروجه من تصفيات كوريا في ديسمبر 2026."
    ],
    "socials": {
      "website": "https://www.drx.gg",
      "x": "https://x.com/DRX_VALORANT",
      "instagram": "https://www.instagram.com/drx.vlrt",
      "facebook": "https://www.facebook.com/drxglobal",
      "youtube": "https://www.youtube.com/@DRXGlobal",
      "tiktok": "https://www.tiktok.com/@drx_vlrt"
    }
  },
  {
    "game": "valorant",
    "slug": "gen-g",
    "name": "Gen.G",
    "aliases": [
      "Gen.G",
      "Gen.G Esports",
      "GENG"
    ],
    "region": "VCT Pacific (كوريا الجنوبية).",
    "noteAr": "",
    "roster": [
      {
        "ign": "t3xture",
        "realName": "Kim Na-ra",
        "role": "Player",
        "photo": "/esports-players/valorant/gen-g/t3xture.webp"
      },
      {
        "ign": "Karon",
        "realName": "Kim Won-tae",
        "role": "Player",
        "photo": "/esports-players/valorant/gen-g/karon.webp"
      },
      {
        "ign": "MaKo",
        "realName": "Kim Myeong-kwan، من DRX",
        "role": "Player",
        "photo": "/esports-players/valorant/gen-g/mako.webp"
      },
      {
        "ign": "Dambi",
        "realName": "Lee Hyuk-kyu",
        "role": "Player",
        "photo": "/esports-players/valorant/gen-g/dambi.webp"
      },
      {
        "ign": "Ray",
        "realName": "Oh Eun-hyuk",
        "role": "Player",
        "photo": "/esports-players/valorant/gen-g/ray.webp"
      }
    ],
    "achievements": [
      "VCT Pacific Kickoff 2024: فاز على Paper Rex بنتيجة 3-1.",
      "Masters Shanghai 2024: فاز على Team Heretics بنتيجة 3-2.",
      "VCT Pacific Stage 2 2024: فاز على DRX بنتيجة 3-1.",
      "المجموع: 3 ألقاب كبرى، منها لقب واحد في Masters."
    ],
    "socials": {
      "website": "https://geng.gg",
      "x": "https://x.com/GenG",
      "instagram": "https://www.instagram.com/gengesports",
      "facebook": "https://www.facebook.com/GenGesports",
      "youtube": "https://www.youtube.com/c/gengesports",
      "tiktok": "https://www.tiktok.com/@geng_kr",
      "twitch": "https://www.twitch.tv/geng"
    }
  },
  {
    "game": "valorant",
    "slug": "team-heretics",
    "name": "Team Heretics",
    "aliases": [
      "Team Heretics",
      "TH"
    ],
    "region": "VCT EMEA (شريك)، إسبانيا.",
    "noteAr": "",
    "roster": [
      {
        "ign": "benjyfishy",
        "realName": "Benjamin David Fish",
        "role": "Player",
        "photo": "/esports-players/valorant/team-heretics/benjyfishy.webp"
      },
      {
        "ign": "RieNs",
        "realName": "Enes Ecirli",
        "role": "Player",
        "photo": "/esports-players/valorant/team-heretics/riens.webp"
      },
      {
        "ign": "chloric",
        "realName": "Caide Heaton، IGL",
        "role": "Player"
      },
      {
        "ign": "hiro",
        "realName": "Emirhan Kat",
        "role": "Player"
      },
      {
        "ign": "Jamelinho213",
        "realName": "Ryad Bentot، 17 سنة",
        "role": "Player"
      }
    ],
    "achievements": [
      "Esports World Cup 2025 في الرياض: فاز على Fnatic بنتيجة 3-2 بعد التأخر 0-2، وحقق أول لقب Valorant في تاريخ البطولة.",
      "VCT EMEA Stage 1 2026: فاز على Team Vitality بنتيجة 3-2، وحقق أول لقب له في الدوري الإقليمي.",
      "المجموع: لقبان كبيران. خسر نهائي Masters Shanghai 2024 ونهائي Champions Seoul 2024، وكلاهما بنتيجة 2-3."
    ],
    "socials": {
      "website": "https://teamheretics.com",
      "x": "https://x.com/HereticsVal",
      "instagram": "https://www.instagram.com/hereticsvalorant",
      "facebook": "https://www.facebook.com/followheretics",
      "youtube": "https://www.youtube.com/@HereticsValorant",
      "tiktok": "https://www.tiktok.com/@hereticsvalorant",
      "twitch": "https://www.twitch.tv/teamheretics"
    }
  },
  {
    "game": "valorant",
    "slug": "loud",
    "name": "LOUD",
    "aliases": [
      "LOUD"
    ],
    "region": "VCT Americas (البرازيل)، بطل Champions 2026.",
    "noteAr": "",
    "roster": [
      {
        "ign": "tkzin",
        "realName": "Enzo Zimiani",
        "role": "Player",
        "photo": "/esports-players/valorant/loud/tkzin.webp"
      },
      {
        "ign": "DaviH",
        "realName": "David Cruz",
        "role": "Player",
        "photo": "/esports-players/valorant/loud/davih.webp"
      },
      {
        "ign": "cortezia",
        "realName": "Gabriel Cortez",
        "role": "Player",
        "photo": "/esports-players/valorant/loud/cortezia.webp"
      },
      {
        "ign": "artzin",
        "realName": "Arthur Araujo، IGL",
        "role": "Player",
        "photo": "/esports-players/valorant/loud/artzin.webp"
      },
      {
        "ign": "basic",
        "realName": "Luis Henrique Ferlin Tessaro",
        "role": "Player",
        "photo": "/esports-players/valorant/loud/basic.webp"
      }
    ],
    "achievements": [
      "Champions Istanbul 2022: فاز على OpTic Gaming بنتيجة 3-1.",
      "VCT Americas League 2023: فاز بلقب الدوري الإقليمي في أول موسم للشراكة.",
      "Champions Shanghai 2026: فاز على Team Vitality بنتيجة 3-1 في 18 أكتوبر 2026.",
      "المجموع: 3 ألقاب كبرى. وهو أول فريق يفوز ببطولة Champions مرتين."
    ],
    "socials": {
      "website": "https://loud.gg",
      "x": "https://x.com/loudgg",
      "instagram": "https://www.instagram.com/loudgg",
      "facebook": "https://www.facebook.com/loud",
      "youtube": "https://www.youtube.com/@LOUDgg",
      "tiktok": "https://www.tiktok.com/@loudgg"
    }
  },
  {
    "game": "valorant",
    "slug": "nrg",
    "name": "NRG",
    "aliases": [
      "NRG",
      "NRG Esports"
    ],
    "region": "VCT Americas.",
    "noteAr": "",
    "roster": [
      {
        "ign": "Ethan",
        "realName": "Ethan Arnold، IGL",
        "role": "Player",
        "photo": "/esports-players/valorant/nrg/ethan.webp"
      },
      {
        "ign": "mada",
        "realName": "Adam Pampuch",
        "role": "Player",
        "photo": "/esports-players/valorant/nrg/mada.webp"
      },
      {
        "ign": "skuba",
        "realName": "Logan Jenkins",
        "role": "Player",
        "photo": "/esports-players/valorant/nrg/skuba.webp"
      },
      {
        "ign": "eeiu",
        "realName": "Daniel Vucenovic",
        "role": "Player"
      },
      {
        "ign": "zekken",
        "realName": "Zachary Patrone، اكتملت به التشكيلة 4 ديسمبر 2026",
        "role": "Player",
        "photo": "/esports-players/valorant/nrg/zekken.webp"
      }
    ],
    "achievements": [
      "Champions Paris 2025: فاز على Fnatic بنتيجة 3-2.",
      "المجموع: لقب عالمي واحد. لم يفز الفريق بلقب في دوري الأمريكتين في مواسم الشراكة من 2023 إلى 2026، وخسر نهائي Esports World Cup 2026 أمام 100 Thieves."
    ],
    "socials": {
      "website": "https://nrg.gg",
      "x": "https://x.com/NRGgg",
      "instagram": "https://www.instagram.com/nrggram",
      "facebook": "https://www.facebook.com/NRGwin",
      "youtube": "https://www.youtube.com/@nrgesports",
      "tiktok": "https://www.tiktok.com/@nrg",
      "twitch": "https://www.twitch.tv/NRGgg"
    }
  },
  {
    "game": "valorant",
    "slug": "g2-esports",
    "name": "G2 Esports",
    "aliases": [
      "G2 Esports",
      "G2"
    ],
    "region": "VCT Americas.",
    "noteAr": "",
    "roster": [
      {
        "ign": "trent",
        "realName": "Trent Cairns",
        "role": "Player",
        "photo": "/esports-players/valorant/g2-esports/trent.webp"
      },
      {
        "ign": "leaf",
        "realName": "Nathan Orf",
        "role": "Player",
        "photo": "/esports-players/valorant/g2-esports/leaf.webp"
      },
      {
        "ign": "kiNgg",
        "realName": "Francisco Aravena، IGL",
        "role": "Player",
        "photo": "/esports-players/valorant/g2-esports/kingg.webp"
      },
      {
        "ign": "Sato",
        "realName": "Eduardo Nagahama",
        "role": "Player",
        "photo": "/esports-players/valorant/g2-esports/sato.webp"
      },
      {
        "ign": "HYUNMIN",
        "realName": "Song Hyun-min، من DRX",
        "role": "Player",
        "photo": "/esports-players/valorant/g2-esports/hyunmin.webp"
      }
    ],
    "achievements": [
      "VCT Americas Kickoff 2025: فاز على Sentinels بنتيجة 3-2.",
      "VCT Americas Stage 1 2025: فاز على Sentinels بنتيجة 3-1.",
      "VCT Americas Stage 2 2025: فاز على NRG بنتيجة 3-0، وأكمل الفوز ببطولات الأمريكتين الثلاث في العام نفسه.",
      "VCT Americas Stage 1 2026: فاز على Leviatán بنتيجة 3-2.",
      "المجموع: 4 ألقاب إقليمية كبرى. خسر نهائي Masters Bangkok 2025 أمام T1 بنتيجة 2-3، ولم يفز بلقب دولي كبير حتى نهاية 2026."
    ],
    "socials": {
      "website": "https://g2esports.com",
      "x": "https://x.com/G2esports",
      "instagram": "https://www.instagram.com/g2esports",
      "facebook": "https://www.facebook.com/G2esports",
      "youtube": "https://www.youtube.com/@g2esports",
      "tiktok": "https://www.tiktok.com/@g2esports",
      "twitch": "https://www.twitch.tv/g2esports"
    }
  },
  {
    "game": "valorant",
    "slug": "t1",
    "name": "T1",
    "aliases": [
      "T1"
    ],
    "region": "VCT Pacific (كوريا الجنوبية).",
    "noteAr": "",
    "roster": [
      {
        "ign": "TenZ",
        "realName": "Tyson Ngo، عودة من اعتزال سنتين",
        "role": "Player",
        "photo": "/esports-players/valorant/t1/tenz.webp"
      },
      {
        "ign": "crashies",
        "realName": "Austin Roberts، من Fnatic",
        "role": "Player",
        "photo": "/esports-players/valorant/t1/crashies.webp"
      },
      {
        "ign": "stax",
        "realName": "Kim Gu-taek، IGL",
        "role": "Player",
        "photo": "/esports-players/valorant/t1/stax.webp"
      },
      {
        "ign": "BuZz",
        "realName": "Yu Byeong-cheol",
        "role": "Player",
        "photo": "/esports-players/valorant/t1/buzz.webp"
      },
      {
        "ign": "iZu",
        "realName": "Ham Woo-ju",
        "role": "Player",
        "photo": "/esports-players/valorant/t1/izu.webp"
      }
    ],
    "lineupPhoto": "/esports-players/valorant/t1/lineup.webp",
    "achievements": [
      "Masters Bangkok 2025: فاز على G2 Esports بنتيجة 3-2.",
      "المجموع: لقب دولي كبير واحد. لم يفز الفريق بلقب في دوري المحيط الهادئ في مواسم الشراكة من 2023 إلى 2026."
    ],
    "socials": {
      "website": "https://t1.gg",
      "x": "https://x.com/T1",
      "instagram": "https://www.instagram.com/t1.esports",
      "facebook": "https://www.facebook.com/t1lol",
      "youtube": "https://www.youtube.com/@t1valorant",
      "tiktok": "https://www.tiktok.com/@t1"
    }
  },
  {
    "game": "valorant",
    "slug": "mix-my-miks",
    "name": "Mix My Miks",
    "aliases": [
      "Mix My Miks"
    ],
    "region": "فاز بتصفيات MENA المؤهلة لـ VCT EMEA Kickoff 2027 (6 ديسمبر 2026، فاز 3-2 على No Org No Problem) — أول فريق من MENA يصل Kickoff. بلا منظمة حتى نهاية 2026.",
    "noteAr": "",
    "roster": [
      {
        "ign": "ip0TT",
        "realName": "Yiğit Karadeniz",
        "role": "Player"
      },
      {
        "ign": "Yuta",
        "realName": "Damien Perosa",
        "role": "Player"
      },
      {
        "ign": "nysHAA",
        "realName": "Erwann Gougam، مثّل الجزائر",
        "role": "Player"
      },
      {
        "ign": "Tr0mA",
        "realName": "Adam Hamzaoui، المغرب",
        "role": "Player"
      },
      {
        "ign": "Neptunee",
        "realName": "Antonin Hicham، مثّل تونس",
        "role": "Player"
      }
    ],
    "achievements": [
      "تصفيات شمال أفريقيا الأولى 2026: فاز على BAAM Esports بنتيجة 2-1.",
      "نصف نهائي تصفيات MENA: فاز على Gamax Esports المصري بنتيجة 2-1.",
      "نهائي تصفيات MENA في 6 ديسمبر 2026: فاز على No Org No Problem بنتيجة 3-2، وحجز مقعد MENA في Kickoff ببرلين.",
      "المجموع: لقب تصفيات رئيسي واحد، وهو أول فريق من MENA يصل إلى منافسات VCT بهذا الطريق. لا يملك الفريق لقبًا عالميًا أو إقليميًا في الدوري الأعلى حتى نهاية 2026."
    ],
    "socials": {}
  },
  {
    "game": "valorant",
    "slug": "stallions-esports",
    "name": "Stallions Esports",
    "aliases": [
      "Stallions Esports",
      "Stallions"
    ],
    "region": "VCL MENA: Resilience (Challengers) — من أقوى فرق MENA في 2026 (بطل Kickoff الشرق الأوسط، وصيف Pulse Stage).",
    "noteAr": "",
    "roster": [
      {
        "ign": "AL7B",
        "realName": "Othman Khalid Al-Amoudi",
        "role": "Player"
      },
      {
        "ign": "Avvix",
        "realName": "Abdulaziz Alghanmi",
        "role": "Player"
      },
      {
        "ign": "Koji",
        "realName": "Omar Hraiz",
        "role": "Player"
      },
      {
        "ign": "Susano",
        "role": "Player"
      },
      {
        "ign": "saud",
        "role": "Player"
      }
    ],
    "achievements": [
      "Saudi eLeague Major 3 2025: فاز باللقب، ثم حل وصيفًا في بطولة Saudi eLeague Championship 2025.",
      "تصفيات الصعود والهبوط في VCL MENA 2025: حل أولًا في مجموعة الخليج والعراق.",
      "VCL MENA Resilience ـ Kickoff الشرق الأوسط 2026: فاز على Fraggerz بنتيجة 3-1 في النهائي في 6 مارس 2026.",
      "المجموع: 3 ألقاب مهمة على المستوى العربي. حل ثالثًا في مرحلة Pulse للشرق الأوسط 2026، وخسر نصف نهائي تصفيات MENA المؤهلة إلى Kickoff 2027 أمام No Org No Problem بنتيجة 1-2."
    ],
    "socials": {
      "x": "https://x.com/TeamStallionsgg",
      "instagram": "https://www.instagram.com/teamstallionsgg",
      "facebook": "https://www.facebook.com/profile.php?id=61578697990162",
      "youtube": "https://www.youtube.com/@teamstallionsgg",
      "tiktok": "https://www.tiktok.com/@teamstallionsgg"
    }
  },
  {
    "game": "valorant",
    "slug": "twisted-minds-orchid",
    "name": "Twisted Minds Orchid",
    "aliases": [
      "Twisted Minds Orchid",
      "Twisted Minds GC"
    ],
    "region": "VCT Game Changers EMEA 2026 (فريق نسائي لمنظمة Twisted Minds السعودية).",
    "noteAr": "",
    "roster": [
      {
        "ign": "Leen",
        "realName": "Leen Alanazi",
        "role": "Player"
      },
      {
        "ign": "grahams",
        "realName": "Leanne Ti-in",
        "role": "Player"
      },
      {
        "ign": "sarah",
        "realName": "Sarah Ahmed",
        "role": "Player"
      },
      {
        "ign": "ness",
        "realName": "Neslişah Demir",
        "role": "Player"
      },
      {
        "ign": "Lateu",
        "role": "Player"
      }
    ],
    "lineupPhoto": "/esports-players/valorant/twisted-minds-orchid/lineup.webp",
    "achievements": [
      "وصيف Game Changers EMEA Stage 3 2025: خسر النهائي أمام G2 Gozen بنتيجة 0-3 في 2 نوفمبر 2025.",
      "المجموع: لا لقب كبير موثق حتى نهاية 2026، وأفضل إنجاز له هو وصافة مرحلة EMEA في 2025."
    ],
    "socials": {
      "x": "https://x.com/TwisMinds",
      "instagram": "https://www.instagram.com/twisminds",
      "tiktok": "https://www.tiktok.com/@twisminds"
    }
  }
];

export const TOURNAMENT_2027_META: Tournament2027Meta[] = [
  {
    "game": "lol-pc",
    "matchKeys": [
      "worlds",
      "world championship"
    ],
    "nextDateAr": "الموعد القادم غير معلن رسميًا بعد (ناغويا / سوون / سيول في 2027)",
    "nextDateEn": "Exact 2027 dates not officially announced yet (Nagoya / Suwon / Seoul)",
    "lastChampion": "Bilibili Gaming",
    "lastYear": "2026",
    "lastScore": "3-1 vs Gen.G",
    "teamsKind": "last",
    "teams": [
      "Bilibili Gaming",
      "Gen.G"
    ]
  },
  {
    "game": "lol-pc",
    "matchKeys": [
      "msi",
      "mid-season invitational"
    ],
    "nextDateAr": "الموعد القادم غير معلن رسميًا بعد (فالنسيا، إسبانيا — منتصف 2027)",
    "nextDateEn": "Exact 2027 dates not officially announced yet (Valencia, Spain)",
    "lastChampion": "Hanwha Life Esports",
    "lastYear": "2026",
    "lastScore": "3-2 vs Bilibili Gaming",
    "teamsKind": "last",
    "teams": [
      "Hanwha Life Esports",
      "Bilibili Gaming"
    ]
  },
  {
    "game": "lol-pc",
    "matchKeys": [
      "first stand"
    ],
    "nextDateAr": "الموعد القادم غير معلن رسميًا بعد (الصين — 2027)",
    "nextDateEn": "Exact 2027 dates not officially announced yet (China)",
    "lastChampion": "Bilibili Gaming",
    "lastYear": "2026",
    "lastScore": "3-1 vs G2 Esports",
    "teamsKind": "last",
    "teams": [
      "Bilibili Gaming",
      "G2 Esports"
    ]
  },
  {
    "game": "lol-pc",
    "matchKeys": [
      "lck"
    ],
    "nextDateAr": "كأس LCK Cup بين يناير ومارس 2027 (اليوم الدقيق غير معلن رسميًا بعد)",
    "nextDateEn": "LCK Cup Jan–Mar 2027 (exact start date TBC)",
    "lastChampion": "Gen.G",
    "lastYear": "2026",
    "lastScore": "3-1 vs Hanwha Life Esports",
    "teamsKind": "next",
    "teams": [
      "T1",
      "Gen.G",
      "Hanwha Life Esports",
      "KT Rolster",
      "Dplus KIA",
      "BNK FEARX",
      "Nongshim RedForce",
      "HANJIN BRION",
      "KIWOOM DRX",
      "DN SOOPers"
    ]
  },
  {
    "game": "lol-pc",
    "matchKeys": [
      "lpl"
    ],
    "nextDateAr": "LPL League Cup تبدأ في يناير 2027 (اليوم الدقيق غير معلن رسميًا بعد)",
    "nextDateEn": "LPL League Cup starts Jan 2027 (exact day TBC)",
    "lastChampion": "Bilibili Gaming / Anyone's Legend",
    "lastYear": "2026",
    "lastScore": "Split 1 & 2 BLG · Split 3 AL",
    "teamsKind": "next",
    "teams": [
      "JD Gaming",
      "LGD Gaming",
      "Weibo Gaming",
      "Invictus Gaming",
      "Top Esports",
      "Ultra Prime",
      "Bilibili Gaming",
      "LNG Esports",
      "ThunderTalk Gaming",
      "Anyone's Legend",
      "EDward Gaming",
      "Team WE"
    ]
  },
  {
    "game": "lol-pc",
    "matchKeys": [
      "lec"
    ],
    "nextDateAr": "15 يناير – 14 مارس 2027 (مرحلة الشتاء)",
    "nextDateEn": "Jan 15 – Mar 14, 2027 (Winter Split)",
    "lastChampion": "G2 Esports",
    "lastYear": "2026",
    "lastScore": "ألقاب Versus والربيع والصيف",
    "teamsKind": "next",
    "teams": [
      "G2 Esports",
      "Fnatic",
      "Movistar KOI",
      "Karmine Corp",
      "GIANTX",
      "Natus Vincere",
      "Shifters",
      "SK Gaming",
      "Team Heretics",
      "Team Vitality"
    ]
  },
  {
    "game": "lol-pc",
    "matchKeys": [
      "lcs",
      "lta"
    ],
    "nextDateAr": "23 يناير – 14 مارس 2027 (Lock-In — النهائيات 13 و14 مارس)",
    "nextDateEn": "Jan 23 – Mar 14, 2027 (Lock-In)",
    "lastChampion": "Team Liquid",
    "lastYear": "2026",
    "lastScore": "بطل الصيف (LYON بطل Lock-In والربيع)",
    "teamsKind": "next",
    "teams": [
      "Cloud9",
      "Team Liquid",
      "FlyQuest",
      "LYON",
      "Shopify Rebellion",
      "Sentinels",
      "OpTic Gaming",
      "Disguised"
    ]
  },
  {
    "game": "lol-pc",
    "matchKeys": [
      "lcp"
    ],
    "nextDateAr": "19 فبراير – 14 مارس 2027 (المرحلة الأولى؛ المحلية من 11 يناير)",
    "nextDateEn": "Feb 19 – Mar 14, 2027 (Split 1)",
    "lastChampion": "Team Secret Whales",
    "lastYear": "2026",
    "lastScore": "المراحل الثلاث",
    "teamsKind": "next",
    "teams": [
      "GAM Esports",
      "MVK Esports",
      "Team Secret Whales",
      "Saigon Warriors",
      "CTBC Flying Oyster",
      "Deep Cross Gaming",
      "Ground Zero Gaming",
      "Fukuoka SoftBank HAWKS gaming"
    ]
  },
  {
    "game": "lol-pc",
    "matchKeys": [
      "arabian league",
      "الدوري العربي"
    ],
    "nextDateAr": "الموعد القادم غير معلن رسميًا بعد (شتاء 2027)",
    "nextDateEn": "Winter 2027 dates not officially announced yet",
    "lastChampion": "Anubis Gaming",
    "lastYear": "2026",
    "lastScore": "ربيع وصيف 2026 (FN Esports الشتاء)",
    "teamsKind": "next",
    "teams": [
      "Anubis Gaming",
      "JSK Esports",
      "Baam Esports",
      "GnG Amazigh",
      "Disruptors",
      "Pyramid IV Esports",
      "3BL Esports",
      "One More Esports"
    ]
  },
  {
    "game": "wild-rift",
    "matchKeys": [
      "wsl",
      "super league"
    ],
    "nextDateAr": "شتاء 2026 جارٍ منذ 3 ديسمبر 2026 (موعد المرحلة التالية في 2027 غير معلن رسميًا بعد)",
    "nextDateEn": "Winter 2026 ongoing since Dec 3, 2026 (2027 dates TBC)",
    "lastChampion": "غير مؤكد (نهائي خريف 2026: TT أمام FIVEPOWER)",
    "lastYear": "2026",
    "lastScore": "",
    "teamsKind": "next",
    "teams": [
      "ThunderTalk Gaming",
      "FIVEPOWER",
      "Keep Best Gaming",
      "Radiant Virtue",
      "Weibo Gaming",
      "Arrogant Conquer Esports",
      "SSONE",
      "WHG"
    ]
  },
  {
    "game": "wild-rift",
    "matchKeys": [
      "smash",
      "wild rounds"
    ],
    "nextDateAr": "الموعد القادم غير معلن رسميًا بعد (نسخة 2026: 21–22 نوفمبر في سيول)",
    "nextDateEn": "2027 dates not officially announced yet",
    "lastChampion": "Neko Gaming",
    "lastYear": "2026",
    "lastScore": "2-1 vs Pursuit Of Primacy",
    "teamsKind": "last",
    "teams": [
      "Neko Gaming",
      "Pursuit Of Primacy",
      "King Esports",
      "Peekaboo",
      "Wild Capivaras Blue",
      "Subsidiary"
    ]
  },
  {
    "game": "wild-rift",
    "matchKeys": [
      "rift legends"
    ],
    "nextDateAr": "الموعد القادم غير معلن رسميًا بعد (موسم 2027)",
    "nextDateEn": "2027 dates not officially announced yet",
    "lastChampion": "Backdoor",
    "lastYear": "2026",
    "lastScore": "فاز في خريف 2026 أمام Baguette & Bryndza",
    "teamsKind": "last",
    "teams": [
      "Backdoor",
      "Baguette & Bryndza",
      "Subsidiary",
      "Manifest",
      "JSK Esports",
      "SBO3A"
    ]
  },
  {
    "game": "wild-rift",
    "matchKeys": [
      "pyramids"
    ],
    "nextDateAr": "الموعد القادم غير معلن رسميًا بعد (Pyramids Cup 9)",
    "nextDateEn": "Pyramids Cup 9 dates not officially announced yet",
    "lastChampion": "JSK Esports",
    "lastYear": "2026",
    "lastScore": "3-2 vs SBO3A",
    "teamsKind": "last",
    "teams": [
      "JSK Esports",
      "SBO3A",
      "coming for you",
      "4Cats1Dog"
    ]
  },
  {
    "game": "valorant",
    "matchKeys": [
      "champions"
    ],
    "nextDateAr": "16 سبتمبر – 10 أكتوبر 2027 (أوستن، الولايات المتحدة)",
    "nextDateEn": "Sep 16 – Oct 10, 2027 (Austin, USA)",
    "lastChampion": "LOUD",
    "lastYear": "2026",
    "lastScore": "3-1 vs Team Vitality",
    "teamsKind": "last",
    "teams": [
      "LOUD",
      "Team Vitality"
    ]
  },
  {
    "game": "valorant",
    "matchKeys": [
      "masters"
    ],
    "nextDateAr": "Masters Seoul: 20 فبراير – 7 مارس 2027 · Masters Valencia: 5 – 20 يونيو 2027",
    "nextDateEn": "Masters Seoul: Feb 20 – Mar 7, 2027 · Masters Valencia: Jun 5 – 20, 2027",
    "lastChampion": "Paper Rex (تورونتو 2025)",
    "lastYear": "2025",
    "lastScore": "3-1 vs Fnatic",
    "teamsKind": "none",
    "teams": []
  },
  {
    "game": "valorant",
    "matchKeys": [
      "vct pacific"
    ],
    "nextDateAr": "11 – 31 يناير 2027 (Kickoff — بانكوك)",
    "nextDateEn": "Jan 11 – 31, 2027 (Kickoff — Bangkok)",
    "lastChampion": "Paper Rex",
    "lastYear": "2026",
    "lastScore": "Stage 1: 3-0 vs FULL SENSE",
    "teamsKind": "next",
    "teams": [
      "Paper Rex",
      "T1",
      "Gen.G",
      "Rex Regum Qeon",
      "FULL SENSE",
      "GAM Esports",
      "Crazy Raccoon",
      "ZETA DIVISION",
      "VARREL",
      "QT DIG∞",
      "Xipto Esports",
      "Sharper Esports"
    ]
  },
  {
    "game": "valorant",
    "matchKeys": [
      "vct americas"
    ],
    "nextDateAr": "14 يناير – 7 فبراير 2027 (Kickoff — ساو باولو)",
    "nextDateEn": "Jan 14 – Feb 7, 2027 (Kickoff — São Paulo)",
    "lastChampion": "G2 Esports",
    "lastYear": "2026",
    "lastScore": "Stage 1: 3-2 vs Leviatán",
    "teamsKind": "next",
    "teams": [
      "LOUD",
      "G2 Esports",
      "Sentinels",
      "Leviatán",
      "KRÜ Esports",
      "NRG",
      "MIBR",
      "100 Thieves",
      "Shopify Rebellion Black",
      "2GAME",
      "9z Globant",
      "YFP"
    ]
  },
  {
    "game": "valorant",
    "matchKeys": [
      "vct emea"
    ],
    "nextDateAr": "14 يناير – 7 فبراير 2027 (Kickoff — برلين)",
    "nextDateEn": "Jan 14 – Feb 7, 2027 (Kickoff — Berlin)",
    "lastChampion": "Team Heretics",
    "lastYear": "2026",
    "lastScore": "Stage 1: 3-2 vs Team Vitality",
    "teamsKind": "next",
    "teams": [
      "Fnatic",
      "Karmine Corp",
      "Team Vitality",
      "Team Liquid",
      "FUT Esports",
      "BBL Esports",
      "Team Heretics",
      "Gentle Mates",
      "Galatasaray Esports",
      "Barça eSports",
      "Mandatory",
      "Mix My Miks"
    ]
  },
  {
    "game": "valorant",
    "matchKeys": [
      "vct china",
      "vct cn"
    ],
    "nextDateAr": "14 – 31 يناير 2027 (Kickoff — هانغتشو)",
    "nextDateEn": "Jan 14 – 31, 2027 (Kickoff — Hangzhou)",
    "lastChampion": "EDward Gaming",
    "lastYear": "2026",
    "lastScore": "Stage 1: 3-2 vs Xi Lai Gaming",
    "teamsKind": "next",
    "teams": [
      "All Gamers",
      "Bilibili Gaming",
      "EDward Gaming",
      "JD Gaming",
      "Trace Esports",
      "TYLOO",
      "Weibo Gaming",
      "Xi Lai Gaming",
      "Dragon Ranger Gaming",
      "NOVA Esports",
      "Any Questions Gaming",
      "A Team"
    ]
  },
  {
    "game": "valorant",
    "matchKeys": [
      "esports world cup",
      "ewc"
    ],
    "nextDateAr": "يوليو – أغسطس 2027 (اليوم الدقيق غير معلن رسميًا بعد — الرياض)",
    "nextDateEn": "Jul – Aug 2027 (exact dates TBC — Riyadh)",
    "lastChampion": "Team Heretics",
    "lastYear": "2025",
    "lastScore": "3-2 vs Fnatic (100T بطل 2026 أمام NRG)",
    "teamsKind": "none",
    "teams": []
  },
  {
    "game": "valorant",
    "matchKeys": [
      "game changers"
    ],
    "nextDateAr": "18 يناير – 2 فبراير 2027 (Kickoff EMEA) · Stage 1: 22 فبراير – 2 مايو",
    "nextDateEn": "Jan 18 – Feb 2, 2027 (EMEA Kickoff)",
    "lastChampion": "غير معلن",
    "lastYear": "2026",
    "lastScore": "",
    "teamsKind": "next",
    "teams": [
      "G2 Gozen",
      "SK Nebula",
      "Gentle Mates GC"
    ]
  }
];

const normTeamKey = (s: string): string =>
  s.toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^a-z0-9]+/g, '').trim();

export function findFamousTeam(
  game: string,
  name?: string
): FamousTeamEntry | null {
  if (!name) return null;
  const target = normTeamKey(name);
  if (!target) return null;
  const pool = game === 'all' ? FAMOUS_TEAMS_2026 : FAMOUS_TEAMS_2026.filter((t) => t.game === game);
  for (const t of pool) {
    const cands = [t.name, ...t.aliases].map(normTeamKey);
    if (cands.includes(target)) return t;
  }
  for (const t of pool) {
    const cands = [t.name, ...t.aliases].map(normTeamKey).filter((c) => c.length >= 3);
    if (cands.some((c) => target === c || target.startsWith(c) || c.startsWith(target))) return t;
  }
  return null;
}

export function findTournament2027Meta(
  game: 'lol-pc' | 'wild-rift' | 'valorant',
  nameOrId: string
): Tournament2027Meta | null {
  const low = (nameOrId || '').toLowerCase();
  return (
    TOURNAMENT_2027_META.find(
      (m) => m.game === game && m.matchKeys.some((k) => low.includes(k))
    ) || null
  );
}
