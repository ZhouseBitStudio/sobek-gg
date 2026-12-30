import { EXTRA_CHAMPION_TRICKS } from './championTricksExtra';
import { EXTRA_CHAMPION_TRICKS_2 } from './championTricksExtra2';
import { VERIFIED_LOL_CHAMPS, VERIFIED_WR_CHAMPS } from './verifiedChampionData';

export interface ChampionProTrick {
  titleAr: string;
  titleEn: string;
  level: 'أساسي' | 'متوسط' | 'احترافي';
  levelEn: 'Basic' | 'Intermediate' | 'Pro';
  tipsAr: string[];
  tipsEn: string[];
  summaryAr: string;
  summaryEn: string;
}

export const CURATED_CHAMPION_TRICKS: Record<string, { lol?: ChampionProTrick; wr?: ChampionProTrick }> = {
  Norra: {
    wr: {
      titleAr: 'الخيط الأول وبعدين الصاعقة المشحونة',
      titleEn: 'Thread First, Then the Charged Bolt',
      level: 'متوسط', levelEn: 'Intermediate',
      tipsAr: ['ابدأ بالمهارة 3 عشان تكبر حجم العدو وتبطأه، وبعدها صاعقة المهارة 1 المشحونة هتصيب أسهل وتعمل ضرر إضافي على الموسومين.', 'احفظ المهارة 2 للي بيقفز عليك: نفيه لعالم تاني بيوقف هجومه ويدي فريقك فرصة.', 'في القتال الجماعي اقف ورا فريقك واضرب مقذوفات القدرة الخارقة الأربعة على التجمع، والرابع ضرره أعلى.'],
      tipsEn: ['Open with Skill 3 to enlarge and slow the target, then the charged Skill 1 bolt lands easier and hits marked enemies harder.', 'Save Skill 2 for divers: banishing them stops their engage and buys your team time.', 'In teamfights stay behind your frontline and fire all four ultimate bolts into the grouped enemies; the fourth hits hardest.'],
      summaryAr: 'نورا ساحرة مدى طويل: كبّر الهدف بالخيط الأول وبعدين اضرب من بعيد.',
      summaryEn: 'Norra is a long-range artillery mage: enlarge the target with Thread first, then strike from afar.'
    }
  },
  Ahri: {
  "lol": {
    "titleAr": "القبلة أولا ثم الكرة بضربتيها",
    "titleEn": "Charm First, Then Both Orb Passes",
    "level": "متوسط",
    "levelEn": "Intermediate",
    "tipsAr": [
      "القبلة الساحرة ثم الوميض فورا: تخرج القبلة من مكان وصول الوميض لأن زمن تجهيزها قصير، فتصطاد من مسافة وزاوية لا يتوقعهما الخصم، ولا تصرف الوميض هكذا إلا لقتلة تفتح هدفا كبيرا.",
      "ارم كرة الخداع ثم تحرك جانبا أو اندفع باندفاع الروح أثناء عودتها، فخط العودة يتبع مكانك الحالي ويصيب الضرر الحقيقي من تفادى الذهاب.",
      "احفظ آخر اندفاعة من اندفاع الروح للخروج أو لملاحقة وميض الخصم، فكل قتلة أو مساعدة أثناءها تضيف اندفاعة وتمدد النافذة."
    ],
    "tipsEn": [
      "Charm then Flash immediately: the kiss fires from your Flash destination because its cast time is short, catching from a distance and angle the enemy does not expect; spend Flash this way only for a kill that opens a major objective.",
      "Throw Orb of Deception, then sidestep or dash with Spirit Rush during its return; the return line follows your current position and lands true damage on whoever dodged the way out.",
      "Keep the last Spirit Rush dash to escape or chase the enemy Flash; every takedown during it adds a dash and extends the window."
    ],
    "summaryAr": "قبلة تصيب، وكرة بضربتيها، واندفاعة أخيرة للخروج.",
    "summaryEn": "Charm lands, both Orb passes hit, and the last dash gets you out."
  },
  "wr": {
    "titleAr": "القبلة أولا ثم الكرة بضربتيها",
    "titleEn": "Charm First, Then Both Orb Passes",
    "level": "متوسط",
    "levelEn": "Intermediate",
    "tipsAr": [
      "المهارة الثالثة ثم الوميض فورا: في وايلد ريفت تخرج القبلة من مكان وصول الوميض من دون تأخير، فتصطاد من زاوية مفاجئة، ولا تصرف الوميض هكذا إلا لقتلة تفتح هدفا كبيرا.",
      "ارم المهارة الأولى ثم تحرك جانبا أو اندفع بالمهارة الخارقة أثناء عودتها فينحني خط العودة ويصيب الضرر الحقيقي من تفادى الذهاب.",
      "احفظ آخر اندفاعة من المهارة الخارقة للخروج أو لملاحقة وميض الخصم، خاصة قبل قتال التنين."
    ],
    "tipsEn": [
      "Skill 3 then Flash immediately: in Wild Rift the kiss fires from your Flash destination with no delay, catching from a surprise angle; spend Flash this way only for a kill that opens a major objective.",
      "Throw Skill 1, then sidestep or dash with your ultimate during its return so the return line bends and lands true damage on whoever dodged the way out.",
      "Keep the last ultimate dash to escape or chase the enemy Flash, especially before a dragon fight."
    ],
    "summaryAr": "قبلة تصيب، وكرة بضربتيها، واندفاعة أخيرة للخروج.",
    "summaryEn": "Charm lands, both orb passes hit, and the last dash gets you out."
  }
},
  Akali: {
  "lol": {
    "titleAr": "الضربة المشحونة بين كل مهارتين",
    "titleEn": "Empowered Attack Between Every Two Abilities",
    "level": "متوسط",
    "levelEn": "Intermediate",
    "tipsAr": [
      "بادل بضربة النقاط الخمس ثم اخرج من الحلقة واضرب الضربة المشحونة ثم ضربة النقاط الخمس ثانية، فالضربة الثالثة تفعل الصعق الكهربائي.",
      "ارم قلبة الشوريكن أثناء اندفاعة التنفيذ الكامل الأولى وأنت تمر بالهدف، فيعلمه الشوريكن وتعود إليه بإعادة الإلقاء من دون أن يبتعد.",
      "علم دخان حجاب الشفق بقلبة الشوريكن قبل الدخول العميق، فيبقى لك مخرج آمن خلال 3 ثوان إن انقلب القتال."
    ],
    "tipsEn": [
      "Trade with Five Point Strike, step out of the ring for the empowered attack, then Five Point Strike again; the third hit triggers Electrocute.",
      "Throw Shuriken Flip during the first Perfect Execution dash as you pass the target, so the shuriken marks them and you dash back before they escape.",
      "Mark your Twilight Shroud smoke with Shuriken Flip before diving deep, keeping a safe exit for 3 seconds if the fight turns."
    ],
    "summaryAr": "حلقة تخرج منها، وضربة مشحونة، ودخان معلم يرجعك.",
    "summaryEn": "Leave the ring, land the empowered attack, and keep marked smoke to return to."
  },
  "wr": {
    "titleAr": "الضربة المشحونة بين كل مهارتين",
    "titleEn": "Empowered Attack Between Every Two Abilities",
    "level": "متوسط",
    "levelEn": "Intermediate",
    "tipsAr": [
      "بادل بالمهارة الأولى عند أقصى مدى ثم اخرج من الحلقة واضرب الضربة المشحونة، ثم ضع حجاب الشفق فورا لاستعادة الطاقة والخروج مختفيا.",
      "ضع ضربة النقاط الخمس لحظة وصول طيران إعادة قلبة الشوريكن فيصيبان معا وتختصر زمن الاغتيال.",
      "علم دخان حجاب الشفق بقلبة الشوريكن قبل الدخول العميق، فيبقى لك مخرج آمن خلال 3 ثوان إن انقلب القتال."
    ],
    "tipsEn": [
      "Trade with the first ability at maximum range, step out of the ring for the empowered attack, then drop Twilight Shroud at once to restore energy and leave unseen.",
      "Cast Five Point Strike the moment the Shuriken Flip recast dash arrives so both land together and shorten the assassination.",
      "Mark your Twilight Shroud smoke with Shuriken Flip before diving deep, keeping a safe exit for 3 seconds if the fight turns."
    ],
    "summaryAr": "حلقة تخرج منها، وضربة مشحونة، ودخان معلم يرجعك.",
    "summaryEn": "Leave the ring, land the empowered attack, and keep marked smoke to return to."
  }
},
  Akshan: {
    "lol": {
      "titleAr": "شحنتان بالقذيفة وضربة تفجر الدرع",
      "titleEn": "Two Stacks With the Boomerang, One Attack for the Shield",
      "level": "متوسط",
      "levelEn": "Intermediate",
      "tipsAr": [
        "مرر قذيفة الانتقام عبر التوابع ذهابا وعودة على البطل لتحصل على شحنتين من القتال القذر، ثم ضربة أساسية واحدة تفجر الضرر وتمنحك الدرع.",
        "ألغ الطلقة الثانية بالحركة بعد ضربة واحدة لتكسب سرعة الحركة وتبتعد، أو أكملها حين تريد الشحنة الثانية.",
        "اشحن الجزاء أثناء التأرجح البطولي لتصل إلى زاوية آمنة، ولا تطلقه خلف توابع أو برج يحجب الطلقات."
      ],
      "tipsEn": [
        "Pass Avengerang through minions out and back onto the champion for two Dirty Fighting stacks, then one basic attack triggers the damage and shield.",
        "Cancel the second shot by moving after one attack to gain movement speed and leave, or let it land when you want the second stack.",
        "Charge Comeuppance during Heroic Swing to reach a safe angle, and never fire it behind minions or a turret that blocks the bullets."
      ],
      "summaryAr": "قذيفة عبر التوابع، وضربة تفجر الدرع، وتأرجح محفوظ للخروج.",
      "summaryEn": "Boomerang through minions, one attack for the shield, and keep the swing to leave."
    },
    "wr": {
      "titleAr": "شحنتان بالمهارة الأولى وضربة تفجر الدرع",
      "titleEn": "Two Stacks With the First Ability, One Attack for the Shield",
      "level": "متوسط",
      "levelEn": "Intermediate",
      "tipsAr": [
        "مرر المهارة الأولى عبر التوابع ذهابا وعودة على البطل لتحصل على شحنتين من القتال القذر، ثم ضربة أساسية واحدة تفجر الضرر وتمنحك الدرع.",
        "أسقط بطلا فيعود انتظار المهارة الثالثة فورا، فتأرجح للهدف التالي أو اخرج بها.",
        "اشحن المهارة الخارقة وأطلقها أثناء التأرجح بالمهارة الثالثة لتطلق من زاوية آمنة فوق جدار."
      ],
      "tipsEn": [
        "Pass the first ability through minions out and back onto the champion for two Dirty Fighting stacks, then one basic attack triggers the damage and shield.",
        "Score a takedown and the third ability resets at once, so swing to the next target or out.",
        "Charge and fire the ultimate during Heroic Swing to shoot from a safe angle over a wall."
      ],
      "summaryAr": "مهارة أولى عبر التوابع، وضربة تفجر الدرع، وتأرجح يعود بالإسقاط.",
      "summaryEn": "First ability through minions, one attack for the shield, and a swing reset by takedowns."
    }
  },
  Ambessa: {
    "lol": {
          "titleAr": "حافة الاكتساح واندفاع قطري وضربة مشحونة",
          "titleEn": "Sweep Edge, Diagonal Dash, Empowered Attack",
          "level": "متوسط",
          "levelEn": "Intermediate",
          "tipsAr": [
                "أعط أمر الحركة أثناء إلقاء المهارة لا بعدها، واندفع قطريا إلى جنب الخصم، فتتفادى رده وتضرب ضربتك المشحونة من زاوية لا يتوقعها.",
                "تراجع خطوة صغيرة قبل الاكتساح الأول لتصيب الخصم بحافة النصل لا بوسطه، فالحافة ضعف الضرر وهي التي تفتح الضربة الثانية.",
                "إذا أخطأ الاكتساح الأول فلا تكمل بالتمزيق والرفض انتقاما، اخرج وانتظر عودته، فالدخول بلا حافة وبلا ضربات مشحونة يفرغ طاقتك."
          ],
          "tipsEn": [
                "Input the move command during the cast, not after it, and dash diagonally to the enemy's side so you dodge their answer and land the empowered attack from an unexpected angle.",
                "Step back slightly before the first sweep so the blade edge, not the center, connects; the edge deals double damage and unlocks the second strike.",
                "If the first sweep misses, do not spend Lacerate and Repudiation out of spite; back out and wait, because going in with no edge and no empowered attacks just drains your energy."
          ],
          "summaryAr": "حافة الاكتساح تفتح الضربة الثانية، وكل مهارة اندفاع قطري وضربة مشحونة تعيد الطاقة.",
          "summaryEn": "The sweep edge unlocks the second strike, and every ability becomes a diagonal dash and an energy-refunding empowered attack."
    },
    "wr": {
          "titleAr": "حافة المهارة الأولى ورفض يلغي التحكم",
          "titleEn": "Skill 1 Edge and a Repudiation That Cancels Crowd Control",
          "level": "متوسط",
          "levelEn": "Intermediate",
          "tipsAr": [
                "حرك العصا أثناء إلقاء المهارة واندفع قطريا إلى جنب الخصم، فتتفادى رده وتضرب ضربتك المشحونة من زاوية آمنة.",
                "تراجع خطوة قبل الاكتساح الأول لتصيب بحافة النصل لا بوسطه، فالحافة ضعف الضرر وتفتح الضربة الثانية.",
                "إذا أخطأ الاكتساح الأول فاخرج بالتمزيق ولا تكمل، فلا ضربة ثانية عندك والمطاردة تفرغ طاقتك."
          ],
          "tipsEn": [
                "Move the stick during the cast and dash diagonally to the enemy's side, dodging their answer and landing the empowered attack from a safe angle.",
                "Step back before the first sweep so the blade edge, not the center, connects; the edge deals double damage and unlocks the second strike.",
                "If the first sweep misses, leave with Lacerate instead of continuing, because you have no second strike and chasing only drains your energy."
          ],
          "summaryAr": "حافة المهارة الأولى تفتح الضربة الثانية، والمهارة الثانية محفوظة لتحكم الخصم نفسه.",
          "summaryEn": "Skill 1 edge unlocks the second strike, and Skill 2 is saved for the enemy crowd control itself."
    }
  },
  Amumu: {
    "lol": {
      "titleAr": "شحنتا اللفافة واللعنة والدموع",
      "titleEn": "Two Bandages, Curse and Despair",
      "level": "أساسي",
      "levelEn": "Basic",
      "tipsAr": [
        "ادخل باللفافة الأولى إلى تابع أو وحش لتقريب المسافة، ثم ارم الثانية على حامل الضرر خلفهم بعد 3 ثوان حين ينفتح الخط.",
        "شغّل اليأس أثناء اندفاع اللفافة لا بعد الوصول، فيبدأ ضررها النسبي وتجديد اللعنة من أول لحظة التصاق.",
        "المس حامل الضرر بضربة أساسية بعد الوصول قبل نوبة الغضب، فترفع اللعنة ضررك وضرر فريقك السحري عليه."
      ],
      "tipsEn": [
        "Bandage a minion or monster first to close distance, then throw the second charge at the carry behind them after 3 seconds when the line opens.",
        "Turn Despair on during the Bandage dash, not after arrival, so its percent damage and Curse refresh start at first contact.",
        "Basic attack the carry after arriving, before Tantrum, so the Curse raises your and your team's magic damage on them."
      ],
      "summaryAr": "احفظ الشحنة الثانية، وشغّل اليأس أثناء الاندفاع، والمس حامل الضرر للعنة.",
      "summaryEn": "Save the second charge, start Despair during the dash, and touch the carry for the Curse."
    },
    "wr": {
      "titleAr": "شحنتا المهارة الأولى واللعنة والدموع",
      "titleEn": "Two Bandages, Curse and Despair",
      "level": "أساسي",
      "levelEn": "Basic",
      "tipsAr": [
        "ادخل بالمهارة الأولى إلى تابع أو وحش لتقريب المسافة، ثم ارم الثانية على حامل الضرر خلفهم بعد 3 ثوان حين ينفتح الخط.",
        "شغّل المهارة الثانية قبل الوصول، فيبدأ ضررها النسبي وتجديد اللعنة من أول لحظة التصاق.",
        "المس حامل الضرر بضربة أساسية بعد الوصول قبل المهارة الثالثة، فترفع اللعنة ضررك وضرر فريقك السحري عليه."
      ],
      "tipsEn": [
        "Bandage a minion or monster first to close distance, then throw the second charge at the carry behind them after 3 seconds when the line opens.",
        "Turn your second ability on before arrival so its percent damage and Curse refresh start at first contact.",
        "Basic attack the carry after arriving, before your third ability, so the Curse raises your and your team's magic damage."
      ],
      "summaryAr": "احفظ الشحنة الثانية، وشغّل المهارة الثانية قبل الوصول، والمس حامل الضرر للعنة.",
      "summaryEn": "Save the second charge, start your second ability before arrival, and touch the carry for the Curse."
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
  Alistar: {
    "lol": {
      "titleAr": "نطحة وسحق في المكان ودهس يثبت",
      "titleEn": "Headbutt and Pulverize in Place, Trample to Stun",
      "level": "متوسط",
      "levelEn": "Intermediate",
      "tipsAr": [
        "اضغط السحق أثناء طيران النطحة وقبل الوصول بقليل، فيتحول الدفع إلى رفع في المكان بدل إبعاد الهدف عن فريقك.",
        "فعل الدهس قبل الدخول إن أمكن، فتبدأ الشحنات بالتجمع وأنت ترفع الهدف وتكملها بضربة مثبتة.",
        "بالوميض ثم السحق ترفع مجموعة مجتمعة فجأة، ثم امش خلف أهم هدف وادفعه بالنطحة نحو فريقك."
      ],
      "tipsEn": [
        "Press Pulverize during Headbutt flight just before arrival, so the knockback becomes a knockup in place instead of pushing the target away from your team.",
        "Activate Trample before engaging when you can, so stacks build while you knock the target up and finish with the stunning attack.",
        "Flash into Pulverize to knock up a grouped team by surprise, then walk behind the key target and Headbutt them into your team."
      ],
      "summaryAr": "نطحة وسحق في المكان، ودهس يكمل التثبيت، ووميض للرفع الجماعي.",
      "summaryEn": "Headbutt and Pulverize in place, Trample to finish the lockdown, Flash for the multi knockup."
    },
    "wr": {
      "titleAr": "مهارة ثانية وأولى في المكان وثالثة تثبت",
      "titleEn": "Second and First in Place, Third to Stun",
      "level": "متوسط",
      "levelEn": "Intermediate",
      "tipsAr": [
        "اضغط المهارة الأولى أثناء طيران الثانية وقبل الوصول بقليل، أو اضغط الثانية مرتين فيفعل الاختصار الأولى عند الوصول.",
        "فعل المهارة الثالثة قبل الدخول إن أمكن، فتبدأ الشحنات بالتجمع وأنت ترفع الهدف وتكملها بضربة مثبتة.",
        "بالوميض ثم المهارة الأولى ترفع مجموعة مجتمعة فجأة، ثم امش خلف أهم هدف وادفعه بالثانية نحو فريقك."
      ],
      "tipsEn": [
        "Press the first ability during the second ability flight just before arrival, or double-tap the second ability so the shortcut casts the first on arrival.",
        "Activate the third ability before engaging when you can, so stacks build while you knock the target up and finish with the stunning attack.",
        "Flash into the first ability to knock up a grouped team by surprise, then walk behind the key target and knock them into your team with the second ability."
      ],
      "summaryAr": "مهارة ثانية وأولى في المكان، وثالثة تكمل التثبيت، ووميض للرفع الجماعي.",
      "summaryEn": "Second and first in place, third to finish the lockdown, Flash for the multi knockup."
    }
  },
  Aatrox: {
    lol: {
      titleAr: 'اضرب الحافة واندفع أثناء الضربة',
      titleEn: 'Hit the Edge, Dash During the Cast',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'اندفع باندفاع الظل أثناء حركة نصل داركين لتنقل الحافة على الخصم وهو يتحرك، ولا تصرف الاندفاع قبل الضربة بلا سبب.',
        'ارم السلاسل الحارقة بعد رفع الحافة أو والخصم قرب جدار، حتى لا يخرج من منطقة السحب فيرجع إلى مركزها.',
        'فعل نهاية العالم قبل الاشتباك لا عند الموت، فكل قتلة أو مساعدة تمدها 5 ثوان وتجدد سرعتها.'
      ],
      tipsEn: [
        'Dash with Umbral Dash during The Darkin Blade to move the edge onto a moving enemy; do not spend the dash before the cast for no reason.',
        'Throw Infernal Chains after an edge knock-up or with the enemy near a wall, so they cannot leave the pull area.',
        'Activate World Ender before the clash, not while dying; each takedown extends it by 5 seconds and refreshes its speed.'
      ],
      summaryAr: 'حافة تصيب، وسلسلة تثبت، ونهاية عالم تبدأ قبل الاشتباك.',
      summaryEn: 'Edge hits, chains that hold, and World Ender started before the clash.'
    },
    wr: {
      titleAr: 'حافة المهارة الأولى واندفاع أثناء الضربة',
      titleEn: 'Skill 1 Edge, Dash During the Cast',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ابدأ ضربة المهارة الأولى ثم اندفع بالمهارة الثالثة أثناء تجهيزها لتزحزح مكان الحافة قبل نزولها.',
        'المهارة الثانية تجبر الخصم على الخروج في اتجاه متوقع، فوجه الضربة التالية لمكان خروجه أو لمركز السحب.',
        'فعل المهارة الخارقة قبل الاشتباك لا عند الموت، فكل قتلة أو مساعدة تمدها 5 ثوان.'
      ],
      tipsEn: [
        'Start Skill 1, then dash with Skill 3 during its wind-up to shift the edge before it lands.',
        'Skill 2 forces a predictable exit direction, so aim the next cast at the exit point or the pull centre.',
        'Activate the ultimate before the clash, not while dying; each takedown extends it by 5 seconds.'
      ],
      summaryAr: 'حافة تصيب، ومهارة ثانية تثبت، ومهارة خارقة تبدأ قبل الاشتباك.',
      summaryEn: 'Edge hits, Skill 2 that holds, and an ultimate started before the clash.'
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
  Garen: {
    lol: {
      titleAr: 'توقيت W لصد الـ CC والـ Silencing قبل الألتميت',
      titleEn: 'W Tenacity Timing & Q Silence Execute',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضغط W قبل وصول الـ Stun أو الـ Burst بـ 0.2 ثانية لتحصل على درع و60% Tenacity تقلل مدة الـ CC.',
        'اضرب Q للصمت (Silence) قبل R مباشرةً حتى لا يستخدم الخصم Flash أو Zhonya\'s أو دروعاً للنجاة.',
        'مهارة E تكسر 25% من دروع الخصم بعد 6 ضربات — افتح بها القتال ضد التانكات.'
      ],
      tipsEn: [
        'Press W right before incoming CC to gain a Shield and 60% Tenacity.',
        'Silence with Q right before R so enemies cannot Flash, Barrier, or Zhonya\'s.',
        'E shreds 25% Armor after 6 spins — great into tanky bruisers.'
      ],
      summaryAr: 'الصمت بـ Q قبل R يمنع الخصم من أي رد فعل دفاعي.',
      summaryEn: 'Q Silence guarantees your R execute lands without shields or Stasis.'
    }
  },
  Irelia: {
    lol: {
      titleAr: 'شحن 4 علامات Passive وإخفاء أول نصل E',
      titleEn: '4-Stack Passive & Hidden E1 Placement',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اقتل 3 مينيونز ضعاف بـ Q ثم ادخل على الخصم بعلامة E/Q الرابعة لتصل إلى 4 Passive Stacks فتفوز بأي 1v1.',
        'أخفِ E1 داخل الأدغال أو تحت موجة المينيونز أو أثناء Q1 على مينيون حتى لا يتوقع الخصم اتجاه الـ Stun.',
        'اضغط W لامتصاص أكبر ضربة Burst من الخصم وتجهيز المينيونز للداش بـ Q.'
      ],
      tipsEn: [
        'Prep 3 low-HP minions with Q before engaging so you hit 4 Passive stacks instantly.',
        'Hide E1 inside Q animations or brush so the stun line is unpredictable.',
        'Hold W through enemy burst while softening caster minions for Q resets.'
      ],
      summaryAr: 'لا تقاتل أبداً بدون 4 Passive Stacks — الفارق في سرعة الهجوم والضرر السحري هائل.',
      summaryEn: 'Never take extended trades without 4 Passive stacks active.'
    }
  },
  Katarina: {
    lol: {
      titleAr: 'استخدام الـ E على الخناجر والـ Reset في التيم فايت',
      titleEn: 'Dagger Edge E-Shunpo & Reset Patience',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'تستطيع القفز بـ E على أي طرف من حافة الخنجر الساقط على الأرض وليس وسطه فقط، مما يعطيك مدى أبعد.',
        'لا تدخل أول واحد في التيم فايت — انتظر صرف مهارات الـ CC من الخصم ثم ادخل لتأخذ الـ Resets.',
        'الضرر السحري وAD/On-Hit يعملان مع R — التقط الخناجر باستمرار لتقليص كولداون E فوراً.'
      ],
      tipsEn: [
        'Shunpo (E) to the far edge of a dropped dagger to hit enemies safely from further away.',
        'Wait out hard enemy CC before committing in teamfights so your resets flow.',
        'Pick up daggers immediately to refund E cooldown.'
      ],
      summaryAr: 'الصبر 2 ثانية حتى تُصرف مهارات التثبيت يصنع الفارق بين الموت والـ Pentakill.',
      summaryEn: 'Waiting 2 seconds for enemy CC cooldowns is the difference between dying and a Pentakill.'
    }
  },
  MasterYi: {
    lol: {
      titleAr: 'حفظ Q لتفادي الـ CC وإلغاء الضربة بـ W',
      titleEn: 'Hold Q to Dodge CC & W Auto-Reset',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'أكبر خطأ هو الدخول على الخصم بـ Q فوراً — اركض بالـ R واضرب، واحفظ Q لتتفادى به مهارة الـ Stun أو Root أو Flash الخصم!',
        'اضغط W لثانية واحدة بعد ضربة عادية لإلغاء الأنيميشن (Auto-Reset) وامتصاص ضربة قاتلة بتقليص الضرر.',
        'فعّل E أثناء الضرب المستمر لإضافة True Damage على كل ضربة عادية.'
      ],
      tipsEn: [
        'Never open ganks with Alpha Strike (Q) — run in with R and hold Q to dodge CC or follow Flash.',
        'Tap W briefly between autos as an auto-attack reset and burst damage reduction.',
        'Activate E while sticking to targets for pure True Damage.'
      ],
      summaryAr: 'حفظ Q لتفادي مهارة واحدة قاتلة يفوزك بالقتال بالكامل.',
      summaryEn: 'Holding Q to dodge one key CC ability wins entire teamfights.'
    },
    wr: {
      titleAr: 'حفظ المهارة 1 لتفادي الـ CC وإلغاء الضربة بالمهارة 2',
      titleEn: 'Hold Skill 1 to Dodge CC & Skill 2 Auto-Reset',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'لا تبدأ الاشتباك بالمهارة 1 فوراً — ادخل بالألتميت (Ult) واحفظ المهارة 1 لتتفادى بها الـ Stun أو تلحق بـ Flash الخصم!',
        'اضغط المهارة 2 للحظة بعد ضربة عادية لتقليص الضرر وتنفيذ ضربة فورية ثانية.',
        'فعّل المهارة 3 لإضافة True Damage على كل ضربة.'
      ],
      tipsEn: [
        'Run in with Ult and hold Skill 1 to dodge hard CC or follow enemy Flash.',
        'Tap Skill 2 briefly after an auto-attack to tank burst and reset your swing.',
        'Activate Skill 3 during all-ins for True Damage.'
      ],
      summaryAr: 'حفظ المهارة 1 لتفادي الـ CC هو الفارق بين لاعب محترف ومبتدئ.',
      summaryEn: 'Saving Skill 1 to dodge CC separates great Yi players from beginners.'
    }
  },
  Sett: {
    lol: {
      titleAr: 'تحويل درع وضرر W بعد امتلاء الشريط والـ E على المينيونز',
      titleEn: 'Max-Grit W True Damage & E Stun Angles',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'اضرب E فقط عندما يكون هناك خصم أو مينيون على *كلا* جانبي Sett ليتحول السحب إلى Stun مضمون.',
        'لا تضغط W إلا عندما يمتلئ شريط الغضب (Grit) باللون الذهبي/الأبيض لتحصل على أكبر درع وأقصى True Damage.',
        'اركل التانك صاحب الصحة العالية بالـ R داخل باقي فريقه لأن ضرر السقوط يعتمد على صحة الهدف المرفوع!'
      ],
      tipsEn: [
        'Angle E so there is a target on both sides of Sett to trigger the guaranteed Stun.',
        'Hold W until your Grit bar is full so the center line deals massive True Damage.',
        'R the enemy tank into their backline — slam damage scales with the grabbed target\'s bonus HP.'
      ],
      summaryAr: 'رمي التانك بـ R على رماة الخصم يفجر نصف صحتهم دفعة واحدة.',
      summaryEn: 'Ulting a high-HP tank onto the enemy backline chunks the entire team.'
    }
  },
  Sylas: {
    lol: {
      titleAr: 'استغلال شحنات الـ Passive وسرقة الألتميت الأنسب',
      titleEn: 'Passive Auto Weaving & Optimal Ult Stealing',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'تحصل على شحنة Passive بعد كل مهارة (حتى 3 شحنات) — اضرب ضربة عادية بين كل مهارتين ولا تهدر الشحنات.',
        'احفظ W عندما ينخفض دمك تحت 40% لتستفيد من مضاعفة الشفاء وتفاجئ الخصم.',
        'اختر الألتميتات التي تغير التيم فايت مثل Malphite وAmumu وAlistar وLissandra.'
      ],
      tipsEn: [
        'Weave a Passive-empowered auto between abilities to maximize burst and waveclear.',
        'Hold W (Kingslayer) until below 40% HP for maximum unexpected healing.',
        'Prioritize game-changing ultimates like Malphite, Alistar, Amumu, or Lissandra.'
      ],
      summaryAr: 'W عند انخفاض الصحة تقلب القتالات الفردية رأساً على عقب.',
      summaryEn: 'Low-HP W healing turns losing 1v1s into guaranteed kills.'
    }
  },
  Viego: {
    lol: {
      titleAr: 'الصبر قبل الاستحواذ واستخدام E على الجدران الطويلة',
      titleEn: 'Possession Timing & Long-Wall Mist Placement',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'الاستحواذ على روح بطل مقتول يعطيك شفاءً ومناعة لحظية + تجديد R مجاناً — استخدمه لتفادي المهارات القاتلة.',
        'عند ضرب E على جدار، يمتد الضباب على طول الجدار بالكامل ليموّه الخصم حول اتجاه دخولك.',
        'اشحن W داخل الأدغال أو الضباب ثم اضغط W+Flash للمباغتة بـ Stun فوري.'
      ],
      tipsEn: [
        'Possessing a soul grants brief untargetability, healing, and a free R reset — time it to dodge burst.',
        'Cast E into long jungle walls to disguise your exact gank angle.',
        'Charge W out of vision and buffer Flash for instant gank stuns.'
      ],
      summaryAr: 'كل استحواذ يعيد شحن R ويمنحك مناعة لحظية — لا تضغط على الروح قبل أن تحتاجها أو تفقد قتلة.',
      summaryEn: 'Each soul possession resets R and grants untargetability frames.'
    }
  },
  Yone: {
    lol: {
      titleAr: 'استغلال E كـ Unstoppable للعودة وتخزين Q3',
      titleEn: 'E2 Unstoppable Cleanse & Q3 Engage',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'الرجوع بـ E2 لا يمكن إيقافه بأي CC إذا ضغطت E2 في نفس اللحظة التي يضربك فيها Sleep أو Stun (مثل Zoe E أو Lillia R)!',
        'اشحن Q3 على المينيونز ثم ادخل بـ E + Q3 + W لتضرب تريد مجاني وترجع بأمان.',
        'يمكنك توجيه R للخلف أو للأمام بعد Q3 لضمان إصابة أهداف بلا Flash.'
      ],
      tipsEn: [
        'Recasting E2 makes Yone unstoppable during the snap-back, cleansing sleep/CC if timed properly.',
        'Stack Q3 on minions, E forward for a free Q3+W trade, then snap back safely.',
        'Follow Q3 knockup immediately into R for an undodgeable chain.'
      ],
      summaryAr: 'E تمنحك أماناً غير طبيعي للقتال والعودة لبر الأمان — استغلها كلما توفرت.',
      summaryEn: 'E lets you take aggressive trades and snap back before enemies can retaliate.'
    }
  },
  RekSai: {
    lol: {
      titleAr: 'إلغاء أنيميشن الـ Unburrow وكمين الأنفاق (Tunnel Angles)',
      titleEn: 'Flash-W Knockup & Burrowed Q Vision Scout',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'تحت الأرض Flash لتحت الخصم وبعدها الخروج بـ(W) فورًا لرفع ثانية واحدة قبل ما يلحق يستخدم هروبه، بشرط حلفاءك قريبين.',
        'استخدم (Q) تحت الأرض لكشف الأدغال والبارون والتنين من بعيد وتجهيز (R) على أي هدف مصاب من مسافة بعيدة.',
        'فوق الأرض اضرب AA ثم (Q) فورًا لإعادة الضربة، وكمل ضربات Q عشان الـFury تكمل وبعدين (E) لضرر حقيقي 120%.'
      ],
      tipsEn: [
        'While burrowed, Flash beneath the target then unburrow with (W) for a 1 second knock-up before they can escape, with allies close.',
        'Use Burrowed (Q) to scout bushes and tag fleeing targets so you can snap onto them with (R).',
        'Reset your basic attack with unburrowed (Q), finish its attacks to fill Fury, then (E) for 120% true damage.'
      ],
      summaryAr: 'كومبو الخروج: AA + (Q) + AA + (E) بأقصى Fury ثم (R) لتفادي ضربة الخصم القاضية.',
      summaryEn: 'Always dump 100-Fury (E) after your (Q) auto-reset, then use (R) to dodge key enemy cooldowns.'
    },
    wr: {
      titleAr: 'كمين الأنفاق وإلغاء أنيميشن الخروج على الخصم',
      titleEn: 'Burrowed (2) Flash Knockup & True Damage (3)',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'ادخل تحت الأرض بـ(2) واقترب بنفق (3)، وبعدين Flash لتحت الخصم والخروج بـ(2) لرفع ثانية واحدة قبل ما يهرب.',
        'استخدم (1) تحت الأرض لكشف الأدغال وتحديد مكان الجنجلر أو الرامي قبل تفعيل (Ult) للقفز عليه.',
        'فوق الأرض اضرب هجمة عادية ثم (1) وكمل ضرباتها عشان الـFury تكمل، وبعدين (3) لضرر حقيقي 150%.'
      ],
      tipsEn: [
        'Tunnel in with (3) while burrowed, then Flash + unburrow (2) for an instant knockup.',
        'Scout fog with burrowed (1): the reveal marks a champion so (Ult) can reach them while you are untargetable.',
        'Basic attack into unburrowed (1), finish its attacks to fill Fury, then cast (3) at max Fury for 150% true damage.'
      ],
      summaryAr: 'استخدم (Ult) في اللحظة التي يرمي فيها الخصم مهارة التثبيت أو الدمج العالي لأنك تصبح لا تُستهدف.',
      summaryEn: 'Time (Ult) to dodge enemy CC or burst since you become untargetable during the leap.'
    }
  },
  Riven: {
    lol: {
      titleAr: 'إلغاء أنيميشن Fast Q Combo و Doublecast',
      titleEn: 'Fast Q Combo & E-W-Q Doublecast Burst',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'في Fast Q Combo: اضرب AA ثم (Q) ثم انقر حركة على الأرض لإلغاء أنيميشن (Q) ثم AA فوراً — هذا يضاعف سرعة الضرر.',
        'الـ Doublecast: اضغط (E) ثم انتظر 0.3 ثانية واضغط (W)+(Q) معاً لتنفيذ المهارتين في نفس اللحظة.',
        'اضغط (E)+(R) معاً لإخفاء أنيميشن فتح السيف، وألقِ (R2) ثم (Q) معاً لدمج الضرر.'
      ],
      tipsEn: [
        'Cancel (Q) recovery with a move click before each AA for the Fast Q Combo.',
        'Use (E) -> brief pause -> (W)+(Q) to doublecast stun and damage simultaneously.',
        'Mask (R1) animation inside (E), and fire (R2)+(Q) together.'
      ],
      summaryAr: 'إلغاء الأنيميشن بـ (E) يختصر كومبو القتل لأقل من ثانية واحدة.',
      summaryEn: 'Animation cancelling with (E) turns Riven into an instant burst assassin.'
    }
  },
  Fiora: {
    lol: {
      titleAr: 'ضرب الـ 4 نقاط ضعف في ثانية (Fast Vital Combo) وصد الـ CC بـ W',
      titleEn: 'W Riposte CC Parry & 1-Second R Vital Proc',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'عند تفعيل (R) على الخصم: اضرب النقطة الأولى بـ AA، الثانية بـ (E1)، الثالثة بـ (Q) للجهة المقابلة، والرابعة بـ Flash أو التمركز.',
        'تستطيع ضرب (Q) ثم (W) معاً (Slide Parry) لتمر فوق فخاخ مثل Caitlyn (W) أو Veigar (E) وتعكسها Stun للخصم!',
        'إذا ظهرت علامة (P) في زاوية صعبة، ابتعد خطوة خارج مدى الرؤية فتتجدد في مكان أقرب لك.'
      ],
      tipsEn: [
        'Slide-parry by casting (Q)+(W) together into traps like Caitlyn or Veigar cages for a free stun.',
        'Reset awkward (P) vital spawns by walking just out of range and back in.',
        'Use (E) slow and Flash to finish all 4 (R) vitals in under 1.5 seconds.'
      ],
      summaryAr: 'توجيه (W) بعد صد أي CC يحول المواجهة لصالحك فوراً بنسبة 100%.',
      summaryEn: 'Landing a parried (W) stun wins almost any 1v1 duel instantly.'
    }
  },
  Syndra: {
    lol: {
      titleAr: 'جهز الكرات واصعق بالكرة المدفوعة',
      titleEn: 'Prepare Spheres, Stun With the Launched Sphere',
      level: 'متوسط', levelEn: 'Intermediate',
      tipsAr: ['ضع الكرة المظلمة خلف العدو قليلا ثم ادفعها ببعثرة الضعفاء في خطه، فتصيبه وهي عائدة وتصعقه من مدى أبعد من مدى الموجة نفسها.', 'جهز الكرات قبل القوة المطلقة: كرة، ثم التقط كرة قديمة بقوة الإرادة وارمها لتجديد عمرها، ثم كرة ثانية، ولا تعد بست كرات أو سبع في كل مرة.', 'بعد القوة المطلقة تبقى الكرات قرب الهدف، فادفعها ببعثرة الضعفاء لصعق جماعي إذا وصلت زاويتك إلى فريق العدو.'],
      tipsEn: ['Place Dark Sphere slightly behind the enemy, then Scatter it through them; it hits on the way back and stuns from farther than the wave itself.', 'Prepare spheres before Unleashed Power: sphere, grab and throw an older sphere to refresh it, then a second sphere; six or seven spheres are never guaranteed.', 'After Unleashed Power the spheres remain by the target, so Scatter them for an area stun if your angle reaches the incoming team.'],
      summaryAr: 'كرة خلف العدو للصعق، وكرات مجهزة قبل القوة المطلقة، وبعثرة أخيرة بالكرات الباقية.',
      summaryEn: 'Sphere behind them for the stun, prepared spheres before the ultimate, and a final Scatter of the leftovers.'
    },
    wr: {
      titleAr: 'كرتان مجهزتان ثم صعق وإعدام',
      titleEn: 'Two Prepared Spheres, Stun, Execute',
      level: 'متوسط', levelEn: 'Intermediate',
      tipsAr: ['ضع الكرة بالمهارة الأولى خلف العدو قليلا ثم ادفعها بالمهارة الثالثة نحوه ليصعق، فالصعق يأتي من الكرة المدفوعة لا من الموجة وحدها.', 'المهارة الثانية بضغطة واحدة ترمي أقرب كرة أو تخلق واحدة بضرر أقل، فلا تنتظر التقاطا كما في الحاسوب، وارمها بعد الصعق للإبطاء.', 'جهز كرة أو كرتين قبل المهارة الخارقة وراع اختفاء الكرة بعد 6 ثوان، وبعد إعدام هدف انتقل فورا إلى هدف ثان منخفض الصحة.'],
      tipsEn: ['Place the sphere with Skill 1 slightly behind the enemy, then shove it with Skill 3 to stun; the stun comes from the launched sphere, not only the wave.', 'Skill 2 is one tap throwing the nearest sphere or creating a weaker one, with no grab and hold as on PC, so throw it after the stun for the slow.', 'Prepare one or two spheres before the ultimate, remembering the 6 second expiry, and after an execute snap onto a second low target.'],
      summaryAr: 'صعق بالكرة المدفوعة، ورمي فوري بضغطة واحدة، وكرات مجهزة قبل الإعدام.',
      summaryEn: 'Launched-sphere stun, instant one-tap throw, and prepared spheres before the execute.'
    }
  },
  Viktor: {
    lol: {
      titleAr: 'إلغاء أنيميشن Q2 بالتحرك السريع وقطع القنوات بـ R',
      titleEn: 'Fast Q-AA Animation Cancel & R Channel Interrupt',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'بعد (Q) مباشرة اضغط حركة على الأرض ثم انقر على الخصم لإلغاء أنيميشن القفاز وضرب ضربة (Q2) المعززة فوراً.',
        'أول لحظة لتفعيل (R) تقطع أي قناة مهارة للخصم (مثل Katarina (R) أو Malzahar (R)).',
        'ضع (W) فوق نفسك عند هجوم القتلة، وابدأ (E) من خلفك باتجاه المينيونز لتنظيف الموجة بضربة واحدة بعد الترقية.'
      ],
      tipsEn: [
        'Issue a move command right after (Q) to snap the empowered auto instantly.',
        '(R) initial cast interrupts enemy channels immediately.',
        'Drop (W) directly on your own feet when assassins dive you.'
      ],
      summaryAr: 'ترقية (E) أولاً تمنحك تفوقاً كاملاً في دفع الموجة والتجول.',
      summaryEn: 'Augmenting (E) first unlocks instant waveclear and lane priority.'
    }
  },
  Orianna: {
    lol: {
      titleAr: 'إخفاء الكرة داخل الحلفاء و R-Flash المفاجئ',
      titleEn: 'R-Flash Shockwave & Hidden Ally Ball Delivery',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'ضع الكرة على بطل دخول من فريقك بـ (E) (مثل Malphite أو Jarvan) وانتظر دخوله وسط الأعداء لتفجير (R) بأمان.',
        'تستطيع إخفاء الكرة داخل الجدران أو الأبراج بحيث لا يراها الخصم قبل سحبه بـ (R).',
        'للمفاجأة الفردية: اضغط (R) والكرة عليك ثم Flash وسط الأعداء قبل اكتمال الدوران (R-Flash)!'
      ],
      tipsEn: [
        'Attach the Ball with (E) onto an engaging ally to deliver a safe (R) Shockwave.',
        'Hide the Ball inside towers or terrain edges to conceal your (R) threat.',
        'Buffer (R) on yourself then Flash into enemies for an instant R-Flash.'
      ],
      summaryAr: 'تثبيت الكرة خلف موجة المينيونز يحرم خصمك من الفارم بدون أي مخاطرة.',
      summaryEn: 'Parking the Ball between the wave and enemy mage zones them off CS.'
    }
  },
  Leblanc: {
    lol: {
      titleAr: 'خطف الأهداف بـ W-Q-R-E والعودة التلقائية لنسخة الـ Passive',
      titleEn: 'W Gap-Close Q-R-E & Double Chain Lockdown',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'إذا كان الخصم بعيداً: اندفع بـ (W) فقط للاقتراب ثم اضرب (Q) + (R) + (E) وارجع بـ (W2) بأمان.',
        'في الاشتباك القريب استخدم (E) ثم (R) لتطبيق سلسلتين متتاليتين تثبتان الخصم 3 ثوانٍ كاملة!',
        'عند انخفاض صحتك وظهور النسخة (P)، اضغط Alt أو اسحبها في الاتجاه المعاكس لتضليل الخصم.'
      ],
      tipsEn: [
        'Use (W) purely as a gap-closer so (Q)+(R)+(E) lands safely, then snap back with (W2).',
        'Chain (E) into (R) mimic-chain for 3 seconds of root against bruisers.',
        'Micro-control your (P) clone in the opposite direction to bait enemy ultimates.'
      ],
      summaryAr: 'تنوع ترتيب (R) بين نسخ (Q) للدمج ونسخ (W) للهروب ونسخ (E) للتثبيت هو سر احتراف LeBlanc.',
      summaryEn: 'Adapting (R) between (Q) burst, (W) mobility, and (E) lockdown defines great LeBlanc play.'
    }
  },
  Khazix: {
    lol: {
      titleAr: 'القفز المزدوج (Double Jump E-Q) واستغلال عزلة الهدف',
      titleEn: 'Mid-Air Q Reset & E Double-Jump',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'بعد تطوير (E): اقفز على هدف منخفض الصحة واضغط (Q) وأنت في الهواء — إذا مات في الهواء يتجدد (E) فتقفز مرة ثانية فوراً!',
        'دخولك في أي عش أو تفعيل (R) يعيد شحن ضربة (P) البطيئة والدامجة؛ اضرب AA بعد كل اختفاء.',
        'راقب علامة العزلة (Isolation) أسفل الخصم؛ إذا ابتعد عن المينيونز بخطوة واحدة تضاعف ضرر (Q) بشكل مرعب.'
      ],
      tipsEn: [
        'With evolved (E), cast (Q) mid-leap to kill low targets and immediately leap again.',
        'Re-trigger (P) bonus damage and slow every time you exit (R) stealth or brush.',
        'Wait for the Isolation ring before committing (Q) for massive bonus damage.'
      ],
      summaryAr: 'استخدام (R) لشحن (P) بين الضربات يمنحك تفوقاً كاسحاً في الـ 1v1.',
      summaryEn: 'Weaving (R) stealth between autos maximizes (P) procs in every duel.'
    }
  },
  Rengar: {
    lol: {
      titleAr: 'كومبو القفزة الواحدة (One-Shot Leap Combo) وتنقية الـ CC بـ W',
      titleEn: 'Mid-Air Q-E-W Combo & Empowered W Cleanse',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'قبل القفز من العش أو بـ (R): فعّل (Q) قبل القفز، وأثناء الطيران ألقِ (E) و(W) فتصل للأرض بـ 4 شحنات Ferocity جاهزة!',
        'اضغط (W) المعززة فور تلقي أي Stun أو Root لتنقّي نفسك وتستعيد 50% من الضرر المتلقى.',
        'عند 0 Ferocity، القفز من العش يمنحك شحنة إضافية (P) — استفد من العش في التوب أو الجنجل باستمرار.'
      ],
      tipsEn: [
        'Pre-cast (Q) before leaping, then throw (E) and (W) mid-air to hit 4 Ferocity on landing.',
        'Save Empowered (W) to cleanse crowd control and heal burst damage.',
        'Jumping from brush at 0 Ferocity grants a bonus stack from (P).'
      ],
      summaryAr: 'إلقاء (E) في منتصف القفزة يضمن إصابة الهدف بالإبطاء أو التثبيت لحظة الهبوط.',
      summaryEn: 'Mid-air (E) removes all reaction time for your snare or burst combo.'
    }
  },
  Kayn: {
    lol: {
      titleAr: 'اختراق الجدران بـ E ومضاعفة الضرر من داخل الحائط',
      titleEn: 'Wall-Glide W Cast & R Cooldown Reset',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'تستطيع إلقاء (W) وأنت تمشي داخل الجدران بـ (E) في شكل الـ Shadow Assassin دون أن يتوقف تحركك!',
        'في شكل Rhaast (الأحمر): احتفظ بـ (R) للحظة انخفاض صحتك تحت 25% لتمتص شفاءً ضخماً من التانك وتنتظر كولداون (Q) و(W).',
        'اضرب (Q) باتجاه جدار رفيع فتخترق الضربتان في نفس اللحظة بدون أنيميشن الاندفاع الطويل.'
      ],
      tipsEn: [
        'Blue Kayn can cast (W) smoothly while moving inside walls with (E).',
        'Hold (R) on Rhaast until low HP to heal massively off high-HP tanks.',
        'Dash (Q) into a wall to shorten the animation and deal both damage ticks instantly.'
      ],
      summaryAr: 'ضرب (Q) في الجدار يسرّع الفارم والقتال الفردي بنسبة كبيرة.',
      summaryEn: 'Wall-cancelling (Q) speeds up both jungle clears and 1v1 DPS.'
    }
  },
  Lucian: {
    lol: {
      titleAr: 'تصفير كولداون E عبر ضربات الـ Passive (AA-E-AA-W-AA-Q)',
      titleEn: 'E Cooldown Reset & R Culling While Dashing',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'كل طلقة من (P) تقلص كولداون (E)؛ ابدأ بـ (W)+AA+(E)+AA+(Q)+AA لتجد أن (E) رجعت جاهزة للهروب أو المطاردة!',
        'اضرب (E) مسافة قصيرة جداً قريباً من قدمك ليخرج أنيميشن الاندفاع بأسرع وقت وتضرب طلقات (P) فوراً.',
        'تستطيع استخدام (E) أثناء إطلاق (R) لإعادة ضبط زاوية الطلقات وتفادي مهارات الخصم دون إيقاف الألتميت.'
      ],
      tipsEn: [
        'Short-dash (E) right next to your feet to reset autos and trigger (P) faster.',
        'Weave (P) double-shots between every skill to reset (E) twice in one trade.',
        'Dash with (E) while channeling (R) to keep your bullets locked onto moving targets.'
      ],
      summaryAr: 'قِصَر مسافة (E) عند القتال يضاعف سرعة الـ DPS بشكل هائل.',
      summaryEn: 'Short-dashing (E) minimizes animation downtime between (P) procs.'
    }
  },
  Kaisa: {
    lol: {
      titleAr: 'إطلاق W-Flash وقذائف Q المنفردة (Isolated Q)',
      titleEn: 'Isolated Q Burst & W-R Long-Range Snipe',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'تتحول قذائف (Q) لضرر هائل إذا كان الخصم وحيداً بعيداً عن المينيونز — اصبر لحظة حتى يبتعد عن الموجة ثم اضغط (Q).',
        'اضغط (W) ثم Flash فوراً لإخفاء أنيميشن الإطلاق وإصابة هدف بعيد بـ 2 Plasma Stacks.',
        'عند القفز بـ (R)، تستطيع ضرب (Q) و(E) أثناء الطيران فتصل للأرض مختفياً أو وسط انفجار كامل.'
      ],
      tipsEn: [
        'Wait until enemies step away from minions so all (Q) missiles hit one target.',
        'Cast (W) then Flash to launch a surprise Plasma mark.',
        'Use (R) to reposition behind carries and fire (Q) mid-dash.'
      ],
      summaryAr: 'انتظر تفعيل 4 Stacks من (P) ثم اضغط (W) لتفجير النسبة المفقودة من الصحة.',
      summaryEn: 'Procing 5th (P) stack with (W) deals massive missing-health burst.'
    }
  },
  Blitzcrank: {
    lol: {
      titleAr: 'تدمير الدروع بـ R قبل القتل و Hook مفاجئ بالـ Flash',
      titleEn: 'R Shield-Break & E-Buffered Hook',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ألتميت (R) تدمر كل الدروع البيضاء (Shields) قبل حساب الضرر — اضغطها فوراً ضد Sett أو Shieldbow أو Barrier!',
        'اضغط (E) أثناء طيران سحبة (Q) أو قبلها فتضرب الخصم Knockup تلقائياً فور وصوله إليك بدون فرصة للـ Flash.',
        'ارمِ (Q) من الزوايا غير المتوقعة أو في نفس لحظة موت آخر مينيون أمام الخصم!'
      ],
      tipsEn: [
        '(R) destroys all shields before dealing damage—save it for Sterak\'s, Shieldbow, or Barrier.',
        'Activate (E) before or during (Q) flight for an instant guaranteed knockup.',
        'Hook through dying minions right as your ADC clears them.'
      ],
      summaryAr: 'أحياناً مجرد الجري بـ (W) نحو الخصم يجعله يضيع الـ Flash خوفاً من (Q) قبل أن ترميها أصلاً.',
      summaryEn: 'Running at enemies with (W) often forces their Flash before you even throw (Q).'
    }
  },
  Pyke: {
    lol: {
      titleAr: 'تغيير خط شبح E بـFlash أو R',
      titleEn: 'Bend the E Phantom Line with Flash or R',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'ادش بـE وبعدين Flash أو R قبل ما الشبح يرجع بعد ثانية؛ الشبح بيرجع لمركزك الجديد فخط التثبيت بيعدي على خط كامل.',
        'لو R أصابت بطل ونجا بعلاج، انت بتنتقل لمركز الـX برضه فجهّز E للخروج؛ الخيبة الكاملة ما بتنقلكش.',
        'بعد التريد اخرج من رؤية الأعداء في عشب أو بـW عشان الصحة الرمادية تتعالج وانت مش متشاف.'
      ],
      tipsEn: [
        'Dash with E, then Flash or R before the phantom returns after 1 second; it homes to your new position, so the stun line crosses a whole line.',
        'If R hits a champion who survives with healing, you still blink to the X center, so keep E ready to leave; a total miss does not blink you.',
        'After a trade, break enemy vision in brush or with W so grey health heals while you are unseen.'
      ],
      summaryAr: 'خط رجوع الشبح بيتبع مركزك، فغيّر مركزك قبل الرجوع وحوّل تثبيت واحد لخط كامل.',
      summaryEn: 'The phantom return follows your position, so move before it returns and turn one stun into a whole line.'
    }
  },
  Nautilus: {
    lol: {
      titleAr: 'تقليل كولداون Q عبر الجدران وإلغاء أنيميشن AA بـ W',
      titleEn: 'W Auto-Reset & Q Wall Escape',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'سحب (Q) في الجدار يعيد 50% من الكولداون والمانا — استخدمها دائماً للهروب أو التنقل السريع في الخريطة.',
        'اضرب AA لتثبيت الخصم بالـ (P) ثم اضغط (W) فوراً كـ Auto-Attack Reset، ثم (E) لتبطئ هروبه.',
        'اضغط (R) على الرامي أو الساحر الخلفي لتمر الموجة وتضرب كل الخط الأمامي في الهواء في طريقها!'
      ],
      tipsEn: [
        'Hooking terrain with (Q) refunds 50% cooldown and mana for fast roams and escapes.',
        'Trigger (P) root AA then immediately press (W) for a clean auto-attack reset.',
        'Aim (R) at the backline carry so the shockwave knocks up the entire enemy frontline on the way.'
      ],
      summaryAr: 'توجيه (R) على أبعد هدف يضاعف عدد الأعداء المرفوعين في الهواء.',
      summaryEn: 'Targeting the furthest enemy with (R) maximizes AoE knockups.'
    }
  },
  Morgana: {
    lol: {
      titleAr: 'تريكات التشالينجر: رد فعل Black Shield (E) وربط R مع Zhonya',
      titleEn: 'Challenger Morgana: Reactive E Black Shield & R-Zhonya Lockdown',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'لا تضع (E) (Black Shield) قبل القتال عشوائياً؛ احتفظ بها لرد الفعل الفوري في جزء من الثانية لحظة خروج هوك Blitzcrank أو Thresh أو ألت Leona لإلغاء الـ CC بالكامل.',
        'في التيم فايت: ادخل بـ Flash وسط الأعداء واضغط (R) ثم Zhonya\'s Hourglass فوراً — تستمر سلاسل (R) في الشد والـ Stun حتى وأنت متجمد!',
        'كل ضرر تسببه بـ (Q) و(W) و(R) يقلص كولداون (W) ويعالجك عبر (P)؛ ضع (W) تحت المينيون الكانون أو وحوش الأدغال للشفاء أثناء اللين.'
      ],
      tipsEn: [
        'Hold (E) Black Shield reactively for enemy engage hooks/CC rather than pre-shielding.',
        'Flash into the enemy team, cast (R), then immediately trigger Zhonya\'s—(R) chains still complete while in stasis.',
        '(P) heals off (W) damage on champions and large monsters; drop (W) on cannon waves for sustain.'
      ],
      summaryAr: 'رد فعل سريع بـ (E) يلغي أقوى مهارات فتح القتال عند الخصم ويحمي الكاري مجاناً.',
      summaryEn: 'Reactive (E) Black Shield single-handedly shuts down engage supports and picks.'
    },
    wr: {
      titleAr: 'تريكات التشالينجر: درع (3) التفاعلي وربط (Ult) مع التجميد',
      titleEn: 'Challenger Morgana: Reactive (3) Black Shield & (Ult) Stasis',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'احتفظ بالمهارة (3) (Black Shield) لوضعها في نفس لحظة خروج خطاف Blitzcrank أو Thresh على الرامي لإبطال الـ CC تماماً.',
        'في التيم فايت: اضغط Flash + (Ult) وسط الفريق المعادي ثم فعّل ترقية التجميد (Stasis) فوراً لتكمل السلاسل وتضرب Stun جماعي بأمان.',
        'ارمِ (2) تحت الوحوش الكبيرة أو الأعداء المثبتين بـ (1) لتقليص كولداون (2) وأخذ شفاء إضافي من (Passive).'
      ],
      tipsEn: [
        'Save (3) Black Shield to reactively block hooks and hard CC onto your carry.',
        'Flash + (Ult) into the enemy team and activate Stasis immediately so the chains finish safely.',
        'Cast (2) under targets rooted by (1) to maximize damage and (Passive) healing.'
      ],
      summaryAr: 'التجميد (Stasis) أثناء (Ult) يجبر الأعداء إما على صرف Flash أو تلقي Stun جماعي.',
      summaryEn: '(Ult) + Stasis forces enemies to burn mobility or eat a teamwide stun.'
    }
  },
  Yasuo: {
    lol: {
      titleAr: 'تريكات المحترفين: Beyblade و Airblade وتنويع E',
      titleEn: 'Beyblade (E+Q+Flash), Airblade & Wall Dashes',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'Beyblade: اضغط E على منيون أو خصم ثم Q3 وفوراً Flash فوق الهدف ليضرب الإعصار الدائري في الموقع الجديد بلا فرصة للتفادي.',
        'Airblade: عند رفع خصم بالهواء (Q3)، اضغط E+Q سريعاً على منيون أو هدف قريب ثم R فوراً لتدخل الـ R بشحنة Q جاهزة وتضاعف الضرر.',
        'يمكنك اختراق الجدران نحو وحوش الجنجل (مثل Raptors و Krugs) باستخدام W للكشف ثم E عبر الجدار.'
      ],
      tipsEn: [
        'Beyblade: Cast E+Q3 then immediately Flash onto your target to relocate the circular knockup.',
        'Airblade: After landing a knockup, E+Q a nearby target right before pressing R to carry extra damage and a Q stack.',
        'Use Wind Wall (W) for jungle camp vision and dash over walls with E to escape or flank.'
      ],
      summaryAr: 'دمج Airblade مع R يمنحك شحنة Q مجانية فور هبوطك من الألتميت.',
      summaryEn: 'Weaving an Airblade (E+Q) before R deals extra burst and grants an instant Q stack on landing.'
    },
    wr: {
      titleAr: 'تريكات المحترفين: 3+1+Flash ومراوغة المينيونز',
      titleEn: 'Beyblade (3+1+Flash), Airblade & Wave Dashing',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'تستطيع تنفيذ (3) + (1 بالإعصار) ثم Flash فوراً فوق العدو لتغيير مكان الضربة الدائرية وإسقاطه بالهواء فجأة.',
        'قبل ضغط (Ult) على خصم مرفوع، يمكنك ضرب (3)+(1) على منيون قريب لإضافة ضرر إضافي وشحنة جاهزة.',
        'احتفظ بمينيون خلفي غير مضروب بـ (3) ليكون مسار هروبك بعد التريد في اللين.'
      ],
      tipsEn: [
        'Buffer Skill 3 + Skill 1 (tornado) into Flash to surprise enemies with an instant circular knockup.',
        'Cast Skill 3 + Skill 1 on a nearby target right before Ult for bonus Airblade damage.',
        'Always leave one backline minion unmarked by Skill 3 as your retreat dash.'
      ],
      summaryAr: 'إتقان الاندفاع بالمهارة (3) عبر المينيونز يجعل الإمساك بك مستحيلاً.',
      summaryEn: 'Disciplined Skill 3 wave pathing gives you safe trades and an immediate exit.'
    }
  },
  Zed: {
    lol: {
      titleAr: 'تريكات الظلال: مثلث WEQ وتبديل الظل الآمن',
      titleEn: 'WEQ Triangle Combo & Instant R Snap-Back',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اضرب W للأمام ثم E فوراً (تبطئ الخصم في نفس اللحظة) ثم Q من الزاويتين ليصعب تفادي النجمتين.',
        'عند الدخول بـ R، ضع W في اتجاه الهروب قبل أن تضغط R أو فور الظهور ليكون لديك ظل آمن ترجع له بضغطة W.',
        'إذا ضربت نفس الهدف بـ E من ظلّين مختلفين تقلل كولداون W بشكل كبير وتستمر في القتال.'
      ],
      tipsEn: [
        'Cast W -> E -> Q rapidly: E slows immediately from the shadow, guaranteeing double Shuriken hits.',
        'Drop W in a safe angle before or right after R so you always have an instant escape swap.',
        'Hitting enemies with E reduces W cooldown, letting you chain multiple shadow rotations.'
      ],
      summaryAr: 'إصابة نجمتين أو ثلاث من Q بعد R هي ما يفصل بين قتل مضمون وهروب الخصم.',
      summaryEn: 'Landing multi-Shuriken Qs during the Death Mark window is the key to guaranteed kills.'
    },
    wr: {
      titleAr: 'تريكات الظلال: بوك (2)+(3)+(1) وتبديل الظل',
      titleEn: 'Shadow Poke (2+3+1) & Safe Ult Swaps',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'في اللين: ارمِ الظل (2) ثم فعّل (3) للتبطيء الفوري واضرب النجمتين بـ (1) لضمان تفعيل Electrocute.',
        'عند تفعيل (Ult)، اترك ظل (2) في الخلف أو بزاوية جانبية لتعود إليه فوراً بعد وضع علامة الموت.',
        'اضرب خصماً دمه أقل من 50% بضربة عادية واحدة لتفعيل ضرر الـ Passive السحري وإنهاء القتل.'
      ],
      tipsEn: [
        'Poke with Skill 2 -> Skill 3 (instant slow) -> double Skill 1 to proc Electrocute cleanly.',
        'Place Skill 2 safely before/during Ult so you can swap out immediately after stacking mark damage.',
        'Always weave one auto attack below 50% HP to trigger your Passive magic execute.'
      ],
      summaryAr: 'ضربة عادية واحدة مع علامة الـ Passive تنهي الخصم بعد انفجار Ult.',
      summaryEn: 'One Passive-empowered auto attack secures kills right as Death Mark pops.'
    }
  },
  Lux: {
    lol: {
      titleAr: 'تريكات التثبيت: E قبل Q وتفعيل الـ Passive بالـ R',
      titleEn: 'E Slow into Q Root & Ult Passive Detonation',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'ارمِ E أولاً ولا تفجرها فوراً؛ التبطيء يجبر الخصم على المشي ببطء فيسهل إصابة Q بعدها مباشرة.',
        'ألتميت R يفجر علامة الـ Passive ويجددها تلقائياً — فجّر الـ Passive بضربة عادية إذا كان الخصم قريباً لرفع الضرر.',
        'في الدرع W، تحرك نحو حليفك أثناء عودة العصا لتمنحه الدرع مرتين بسرعة.'
      ],
      tipsEn: [
        'Hold E on the ground to slow enemies first, making Q root nearly impossible to dodge.',
        'Final Spark (R) automatically detonates and reapplies your Passive mark for massive burst.',
        'Move toward teammates as your W wand returns to double-shield them faster.'
      ],
      summaryAr: 'تبطيء E أولاً يضاعف نسبة نجاح Q في اللين والتيم فايت.',
      summaryEn: 'Using E’s slow zone before throwing Q dramatically increases your root accuracy.'
    },
    wr: {
      titleAr: 'تريكات التثبيت: اختراق المينيونز بـ (1) والألتميت العالمي',
      titleEn: 'Minion-Bypass Skill 1 & Global Ult Snipes',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'في وايلد ريفت، المهارة (1) تمر عبر المينيونز وتثبت الأبطال مباشرة — استغل ذلك لمفاجأة الخصم خلف الموجه.',
        'استخدم (3) للتبطيء والكشف داخل الأعشاب قبل التقدم، ثم أطلق (1) + (Ult) فوراً عند التثبيت.',
        'تستطيع قنص الأهداف (Dragon/Baron) أو خطف القتلات في اللينات البعيدة بمدى (Ult) العالمي.'
      ],
      tipsEn: [
        'In Wild Rift, Skill 1 passes through minions to snare champions — catch enemies hiding behind waves.',
        'Scout bushes with Skill 3’s vision and slow before chaining Skill 1 into Ult.',
        'Watch side lanes and objectives to snipe low-HP targets with your global Ult.'
      ],
      summaryAr: 'المهارة (1) تخترق المينيونز في وايلد ريفت فلا تمنح خصمك أي أمان خلف الموجة.',
      summaryEn: 'Skill 1 passes straight through minions in Wild Rift, punishing careless positioning.'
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
  LeeSin: {
    lol: {
      titleAr: 'تريكات الجنجل: Insec Kick (Q2+Ward+W+R) و R+Flash',
      titleEn: 'Insec Kick, R+Flash Angle Redirect & Passive Weaving',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'R+Flash: اضغط R على الخصم ثم اضغط Flash فوراً خلفه أثناء الأنيميشن لتوجيه الركلة نحو فريقك بدون أي وقت رد فعل.',
        'اضرب ضربتين عاديتين بين كل مهارتين لتستفيد من سرعة الضرب واسترجاع الطاقة من الـ Passive.',
        'الركلة R تسبب ضرراً إضافياً لكل الأعداء الذين يمر بهم الهدف المركول — اركل التانك في خط الفريق الخلفي.'
      ],
      tipsEn: [
        'R+Flash: Press R then immediately Flash behind the target to redirect the kick angle with zero reaction window.',
        'Weave two autos between ability casts to maximize Passive attack speed and Energy return.',
        'Kick high-HP frontliners straight through enemy carries for massive bonus AoE knockup damage.'
      ],
      summaryAr: 'تنفيذ R ثم Flash أسرع وأضمن من وضع Warda في اللحظات الحرجة.',
      summaryEn: 'R-into-Flash is faster and harder to dodge than a ward-hop Insec in clutch fights.'
    },
    wr: {
      titleAr: 'تريكات الجنجل: اندفاع (2) الحر وركلة (Ult)+Flash',
      titleEn: 'Free Dash (2) Insec & Ult+Flash Redirect',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'في وايلد ريفت المهارة (2) تندفع مباشرة بدون الحاجة لـ Ward — استغلها للدخول خلف الخصم وركله بـ (Ult) نحو فريقك.',
        'اضغط (Ult) ثم Flash فوراً خلف الخصم لتغيير زاوية الركلة قبل أن يلمس الأرض.',
        'ارمِ (1) الثانية فقط بعد أن تصيب ضربتين عاديتين للاستفادة من الـ Execute (الضرر يزيد كلما قل دم الخصم).'
      ],
      tipsEn: [
        'Skill 2 dashes freely without wards in Wild Rift — hop behind targets to kick them into your team.',
        'Buffer Ult into Flash to instantly redirect your kick angle mid-animation.',
        'Hold the second cast of Skill 1 until you weave autos so its missing-HP execute hits harder.'
      ],
      summaryAr: 'ركلة (Ult) + Flash تحسم التيم فايت بسحب الكاري المعادي لوسط فريقك.',
      summaryEn: 'Ult-into-Flash wins teamfights by delivering the enemy carry straight to your team.'
    }
  },
  Jinx: {
    lol: {
      titleAr: 'تريكات الرامي: التبديل بين Minigun و Rockets والفخاخ E',
      titleEn: 'Q Weapon Swapping, Chompers Follow-up & Reset Snowball',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'استعمل Minigun (3 ضربات) لبناء سرعة الضرب أو تدمير هدف واحد قريب، ثم بدّل لـ Rockets لضرب التيم فايت من مدى آمن.',
        'لا ترمِ فخاخ E عشوائياً؛ ضعها مباشرة تحت الخصم المثبت بـ CC من السبورت لإطالة الـ CC وقتله.',
        'فور أخذ أول Kill أو تدمير برج، فعّل سرعة الـ Passive (Get Excited!) للانقضاض أو إعادة التموضع فوراً.'
      ],
      tipsEn: [
        'Stack Minigun attack speed on frontliners or towers, then swap to Rockets for safe AoE range.',
        'Chain Flame Chompers (E) directly underneath teammate CC to lock enemies in place.',
        'Use Get Excited! takedown speed to either kite away or chase the entire fight.'
      ],
      summaryAr: 'التبديل الذكي بين الصواريخ والرشاش مع فخاخ المتابعة يصنع الفارق في كل فايت.',
      summaryEn: 'Smart Q swapping paired with CC-chained Chompers maximizes both safety and DPS.'
    },
    wr: {
      titleAr: 'تريكات الرامي: التبديل بـ (1) وقنص (Ult) العالمي',
      titleEn: 'Skill 1 Swap Discipline & Global Execute Ult',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'استعمل الرشاش في (1) لتسريع تدمير الأبراج وقتال 1v1، وبدّل للبازوكا في التيم فايت لضرب عدة خصوم بمدى طويل.',
        'ضع فخاخ (3) على مداخل الجنجل أو تحت قدم العدو بعد مهارة السبورت لمنع هروبه.',
        'صاروخ (Ult) يزداد ضرره كلما سافر لمسافة أبعد — استعمله لقنص الأعداء الهاربين بدم قليل.'
      ],
      tipsEn: [
        'Use Minigun for towers and 1v1 DPS, then switch to Rockets for safe long-range teamfight splash.',
        'Drop Skill 3 chompers directly onto CC’d targets or choke points to block escapes.',
        'Ult gains damage over travel distance — snipe low-HP recalls or contested objectives.'
      ],
      summaryAr: 'الـ Passive بعد أول Kill أو برج يحول Jinx لأسرع رامي في الجيم.',
      summaryEn: 'One takedown or tower resets your tempo via Get Excited! movement and attack speed.'
    }
  },
  Thresh: {
    lol: {
      titleAr: 'تريكات ثريش: E قبل Q وقطع الداشات والفانوس',
      titleEn: 'E Before Q, Dash Interrupts & Lantern Plays',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'امشِ واضرب E للخلف الأول عشان تبطئ الخصم وتقربه، وبعدين Q أسهل بكتير من خطاف بعيد على هدف صاحي.',
        'E بالاتجاه المعاكس بتقطع داشات وقفزات كتير زي Tristana W وLeona E لو توقيتها في لحظة الداش، بس مش كل حركة.',
        'ارمِ الفانوس W لحليفك وبعدين اتحرك أو Flash لمكان آمن قبل ما يدوس، فيطير لمكانك الجديد.'
      ],
      tipsEn: [
        'Walk up and Flay (E) backward first to slow and pull the enemy closer; Q is far easier than a blind long-range hook.',
        'Backward E interrupts many dashes and jumps like Tristana W and Leona E when timed mid-dash, though not every movement spell.',
        'Throw W to an ally, then move or Flash to safety before they click so they fly to your new position.'
      ],
      summaryAr: 'E قبل Q وقطع الداشات والفانوس الصح هي قلب ثريش، مش الخطاف البعيد العشوائي.',
      summaryEn: 'E before Q, dash interrupts and a well-timed lantern are the heart of Thresh, not blind max-range hooks.'
    },
    wr: {
      titleAr: 'تريكات ثريش: المهارة 3 قبل 1 وقطع الداشات والفانوس',
      titleEn: 'Skill 3 Before 1, Dash Interrupts & Lantern Plays',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'اقرب واضرب المهارة 3 للخلف الأول عشان تبطئ الخصم وتقربه، وبعدين المهارة 1 أسهل بكتير.',
        'المهارة 3 بالاتجاه المعاكس بتقطع داشات الدخول زي Leona وRakan لو توقيتها في لحظة الداش.',
        'ارمِ الفانوس 2 خلف الكاري أو في بوش آمن قبل الخناقة، أو لحليف يدخل معاك بعد الخطاف.'
      ],
      tipsEn: [
        'Walk up and use Skill 3 backward first to slow and pull the enemy closer; Skill 1 is far easier after it.',
        'Skill 3 in the opposite direction interrupts engage dashes like Leona and Rakan when timed mid-dash.',
        'Drop the Skill 2 lantern behind your carry or in safe brush before the fight, or out to a teammate after a hook.'
      ],
      summaryAr: 'المهارة 3 قبل الخطاف وقطع الداشات والفانوس الصح هي قلب ثريش في Wild Rift.',
      summaryEn: 'Skill 3 before the hook, dash interrupts and a well-timed lantern are the heart of Thresh in Wild Rift.'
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
  Ezreal: {
    lol: {
      titleAr: 'تريكات الرامي: الضرب العادي بين المهارات و E لتفادي الـ CC',
      titleEn: 'Passive Auto Weaving & E Buffer Against CC',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'لا تكتفِ برمي Q من بعيد؛ ادخل بضربات عادية بين كل Q وW لتستغل سرعة الضرب الـ 50% من الـ Passive.',
        'إذا بدأت قفزة E في نفس لحظة إصابة خطاف Blitzcrank أو Thresh، سيكمل E الانتقال ويلغي السحب!',
        'اضغط W على البرج ثم Q أو ضربة عادية لتفجيرها وأخذ ذهب وسرعة تدمير عالية.'
      ],
      tipsEn: [
        'Always weave basic attacks between Q and W casts to maximize your 50% Passive attack speed.',
        'Buffer Arcane Shift (E) as hooks connect — the blink finishes after the cast time and breaks the pull.',
        'Attach W to towers and detonate it with an auto or Q for rapid siege damage.'
      ],
      summaryAr: 'استخدام E في لحظة تلقي الخطاف ينجيك من الموت المحقق.',
      summaryEn: 'Buffering E against hooks lets you blink out even after the hook lands.'
    },
    wr: {
      titleAr: 'تريكات الرامي: تفجير (2)+(1) وتقليل الكولداون',
      titleEn: 'Skill 2+1 Detonation & Skill 3 Hook Buffering',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        'ارمِ (2) على البطل أو البرج ثم فجرها بـ (1) أو ضربة عادية لاسترجاع المانا ومضاعفة الضرر.',
        'كل إصابة بـ (1) تقلل كولداون جميع مهاراتك بما فيها (3) و(Ult) — استمر في رميها على المينيونز والوحوش أثناء الهروب.',
        'تستطيع تفعيل (3) لحظة وصول خطاف الخصم لتخرج من السحب بأمان.'
      ],
      tipsEn: [
        'Stick Skill 2 onto champions or towers and pop it with Skill 1 or an auto for burst and Mana refund.',
        'Keep hitting Skill 1 on minions or monsters while retreating to refresh Skill 3 and Ult faster.',
        'Buffer Skill 3 right before enemy hooks hit to blink out cleanly.'
      ],
      summaryAr: 'إصابة (1) باستمرار تمنحك هروباً أسرع بتقليل كولداون (3).',
      summaryEn: 'Consistent Skill 1 hits dramatically cut Skill 3 cooldown in skirmishes.'
    }
  },
  Vayne: {
    lol: {
      titleAr: 'تريكات المبارزة: الـ Condemn+Flash والاختفاء بـ R+Q',
      titleEn: 'E+Flash Wall Pin & R+Q Stealth Juking',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'E+Flash: اضغط E على الخصم ثم Flash فوراً للزاوية التي تجعله يرتطم بالجدار — هذا يغير زاوية الدفع بلا رد فعل.',
        'أثناء R، استخدم Q للتحرك بالعرض أو للخلف (وليس للأمام دائماً) واستفد من الاختفاء لثانية كاملة لإرباك الخصم.',
        'ضربة عادية -> Q (إعادة ضبط أنيميشن) -> E تفجر الـ 3 شحنات True Damage بسرعة هائلة في اللين.'
      ],
      tipsEn: [
        'E+Flash: Cast Condemn (E) then immediately Flash to change the knockback angle into a wall.',
        'During Final Hour (R), use Q stealth sideways or backward to break enemy target lock.',
        'Auto -> Q auto-reset -> E procs all 3 Silver Bolts stacks almost instantly for lane trades.'
      ],
      summaryAr: 'التحرك في غير المتوقع أثناء اختفاء R+Q هو سر نجاة Vayne في التيم فايت.',
      summaryEn: 'Unpredictable sideways R+Q stealth tumbles keep Vayne alive against divers.'
    },
    wr: {
      titleAr: 'تريكات المبارزة: تثبيت الجدار بـ (3)+Flash والاختفاء بـ (Ult)+(1)',
      titleEn: 'Skill 3+Flash Wall Stun & Ult Stealth Spacing',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        'تستطيع ضغط (3) ثم Flash فوراً لتغيير زاوية الدفع وإلصاق الخصم بأقرب جدار وإعطائه Stun مفاجئ.',
        'فعّل (2) النشطة في وايلد ريفت لرفع سرعة الضرب وأخذ شفاء إضافي أثناء المبارزات.',
        'مع (Ult)، تحرك بالعرض عند كل شقلبة (1) لتستغل ثانية الاختفاء في تفادي المهارات الموجهة.'
      ],
      tipsEn: [
        'Buffer Skill 3 into Flash to redirect the knockback into a surprise wall stun.',
        'Activate Skill 2 during duels for bonus attack speed and Silver Bolts sustain.',
        'Tumble sideways during Ult to maximize stealth evasion against skillshots.'
      ],
      summaryAr: 'تنفيذ (3) ثم Flash يصنع Stun مضموناً من زوايا لا يتوقعها الخصم.',
      summaryEn: 'Skill 3 into Flash creates guaranteed wall-stun angles out of nowhere.'
    }
  },
  Malphite: {
    lol: {
      titleAr: 'تريكات التانك: التحكم في درع الـ Passive و R على الـ Carries',
      titleEn: 'Passive Shield Trades & Patient Unstoppable Force (R)',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'لا تأخذ ضرراً مجانياً في آخر ثانية قبل تجدد درع الـ Passive؛ انتظر الدرع ثم ادخل التريد.',
        'لا تضغط R على التانك الأمامي — انتظر تجمّع الرامي والساحر معاً، أو استعمل الرؤية من الجنب (Flank).',
        'اضرب E فوراً بعد R لتقليل سرعة ضرب الرامي المعادي بنسبة ضخمة وتحييد ضرره.'
      ],
      tipsEn: [
        'Wait for your Passive Granite Shield to refresh before stepping up for lane trades.',
        'Hold R for enemy carries rather than solo-ulting the enemy tank.',
        'Cast E immediately after landing R to cripple enemy ADC attack speed.'
      ],
      summaryAr: 'وجود R معك يرهب الخصم — مجرد التهديد به يمنح فريقك مساحة مجانية.',
      summaryEn: 'Holding your R threat forces enemy carries to play far back, giving your team free space.'
    },
    wr: {
      titleAr: 'تريكات التانك: انتظار درع الـ Passive و Ult+Flash',
      titleEn: 'Passive Shield Pacing & Patient Ult Engages',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'تأكد من تجدد درعك الحجري (Passive) قبل أن تدخل في تبادل ضربات في اللين.',
        'استخدم (1) لسرقة سرعة حركة الخصم والهروب أو اللحاق به قبل أن تضغط (Ult).',
        'عند الهبوط بـ (Ult)، اضغط (3) فوراً لتقليل سرعة ضرب الرماة وتشتيت ضررهم.'
      ],
      tipsEn: [
        'Time lane trades around your Passive shield refresh for free HP advantages.',
        'Steal movement speed with Skill 1 to close distance or kite before committing Ult.',
        'Follow every Ult immediately with Skill 3 to cripple enemy attack speed.'
      ],
      summaryAr: 'ضرب (3) بعد (Ult) يقلل سرعة هجوم الرامي المعادي ويحسم القتال.',
      summaryEn: 'Casting Skill 3 right after Ult shuts down enemy Marksman DPS.'
    }
  }
};

const ALL_CURATED_MAP: Record<string, { lol?: ChampionProTrick; wr?: ChampionProTrick }> = {
  ...CURATED_CHAMPION_TRICKS,
  ...EXTRA_CHAMPION_TRICKS,
  ...EXTRA_CHAMPION_TRICKS_2,
};

const ALL_CURATED_BY_LOWER = new Map<string, { lol?: ChampionProTrick; wr?: ChampionProTrick }>(
  Object.entries(ALL_CURATED_MAP).map(([k, v]) => [k.toLowerCase(), v])
);

export function findCuratedChampionTrick(champId: string): { lol?: ChampionProTrick; wr?: ChampionProTrick } | undefined {
  const cleanId = champId.replace(/[^a-zA-Z0-9]/g, '');
  return ALL_CURATED_MAP[cleanId] || ALL_CURATED_BY_LOWER.get(cleanId.toLowerCase());
}

export function getVerifiedChampCombos(champId: string, game: 'lol-pc' | 'wild-rift'): string[][] | null {
  const cleanId = champId.replace(/[^a-zA-Z0-9]/g, '');
  const map = game === 'wild-rift' ? VERIFIED_WR_CHAMPS : VERIFIED_LOL_CHAMPS;
  const key = Object.keys(map).find((k) => k.toLowerCase() === cleanId.toLowerCase());
  const entry = map[cleanId] || (key ? map[key] : undefined);
  return entry && entry.c.length > 0 ? entry.c : null;
}

export function getChampionTricks(
  champId: string,
  tags: string[],
  passiveName: string | undefined,
  spellNames: string[],
  game: 'lol-pc' | 'wild-rift',
  lang: 'ar' | 'en' | 'eg',
): ChampionProTrick[] {
  const cleanId = champId.replace(/[^a-zA-Z0-9]/g, '');
  const curated = findCuratedChampionTrick(champId);
  const verifiedMap = game === 'wild-rift' ? VERIFIED_WR_CHAMPS : VERIFIED_LOL_CHAMPS;
  const verifiedKey = Object.keys(verifiedMap).find((k) => k.toLowerCase() === cleanId.toLowerCase());
  const verified = verifiedMap[cleanId] || (verifiedKey ? verifiedMap[verifiedKey] : undefined);

  if (game !== 'wild-rift') {
    if (lang === 'en') {
      if (curated?.lol) return [curated.lol];
    } else if (verified && verified.a.length > 0) {
      const base = curated?.lol;
      return [{
        titleAr: verified.t,
        titleEn: base?.titleEn || `${champId} Core Tricks`,
        level: base?.level || 'متوسط',
        levelEn: base?.levelEn || 'Intermediate',
        tipsAr: verified.a,
        tipsEn: base?.tipsEn || [],
        summaryAr: verified.s || base?.summaryAr || '',
        summaryEn: base?.summaryEn || '',
      }];
    } else if (curated?.lol) {
      return [curated.lol];
    }
  } else {
    if (lang === 'en') {
      if (curated?.wr) return [curated.wr];
    } else if (verified && verified.a.length > 0) {
      const base = curated?.wr;
      return [{
        titleAr: verified.t,
        titleEn: base?.titleEn || `${champId} Wild Rift Tricks`,
        level: base?.level || 'متوسط',
        levelEn: base?.levelEn || 'Intermediate',
        tipsAr: verified.a,
        tipsEn: base?.tipsEn || [],
        summaryAr: verified.s || base?.summaryAr || '',
        summaryEn: base?.summaryEn || '',
      }];
    } else if (curated?.wr) {
      return [curated.wr];
    }
  }

  const primaryTag = tags[0] || 'Fighter';
  const s1 = spellNames[0] || (game === 'wild-rift' ? (lang !== 'en' ? 'المهارة 1' : 'Skill 1') : 'Q');
  const s2 = spellNames[1] || (game === 'wild-rift' ? (lang !== 'en' ? 'المهارة 2' : 'Skill 2') : 'W');
  const s3 = spellNames[2] || (game === 'wild-rift' ? (lang !== 'en' ? 'المهارة 3' : 'Skill 3') : 'E');
  const ult = spellNames[3] || (game === 'wild-rift' ? '4' : 'R');
  const pass = passiveName || (lang !== 'en' ? 'الـ Passive' : 'Passive');

  if (primaryTag === 'Marksman') {
    return [{
      titleAr: `تريكات ${champId} — استغلال (${pass}) والتموضع`,
      titleEn: `${champId} Spacing, (${pass}) Uptime & Target Focus`,
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        `اربط (${s1}) مع (${s2}) لتفعيل (${pass}) بأعلى كفاءة مع ضرب أقرب هدف آمن لك.`,
        'بين كل ضربة وأخرى تحرك خطوة للخلف أو بالعرض (Orb Walking) للحفاظ على أقصى مدى.',
        `احتفظ بـ (${s3}) أو (${ult}) للحظة اندفاع قتلة الخصم نحوك وليس كبداية عشوائية.`
      ],
      tipsEn: [
        `Pair (${s1}) and (${s2}) to maximize (${pass}) uptime while focusing the closest safe target.`,
        'Move between every auto-attack (Orb Walking) to maintain max spacing.',
        `Hold (${s3}) or (${ult}) defensively for incoming divers unless a kill is guaranteed.`
      ],
      summaryAr: `إبقاء ${champId} حياً 5 ثوانٍ إضافية بالـ (${s3}) يضاعف ضرر التيم فايت.`,
      summaryEn: `Staying alive 5 extra seconds with (${s3}) doubles ${champId}’s teamfight DPS.`
    }];
  }

  if (primaryTag === 'Mage') {
    return [{
      titleAr: 'تريكات المهارات والسيطرة على المسافة (Poke & Tether)',
      titleEn: 'Spell Spacing, Cooldown Discipline & Tether',
      level: 'متوسط',
      levelEn: 'Intermediate',
      tipsAr: [
        `ارمِ (${s1}) لحظة وقوف الخصم لضرب المينيون (Trading Stance) لتضمن الإصابة بدون خسارة مانا.`,
        `لا تصرف مهارة الحماية والـ CC (${s3}) وأنت غير متأكد من مكان جنجلر الخصم — احتفظ بها لإيقاف الـ Dive.`,
        `ادفع موجة الميد أولاً قبل التحرك لأي هدف أو استخدام (${ult}) من الضباب (Fog of War).`
      ],
      tipsEn: [
        `Cast (${s1}) right as enemies lock into last-hit animations for guaranteed poke.`,
        `Never waste your defensive CC (${s3}) when the enemy jungler is missing on the map.`,
        `Push wave first before roaming or casting (${ult}) from Fog of War.`
      ],
      summaryAr: 'الساحر بدون مهارة الـ CC يصبح هدفاً سهلاً — احتفظ بها لردع الدخول عليك.',
      summaryEn: 'Hold your primary CC cooldown until an enemy actually commits onto you.'
    }];
  }

  if (primaryTag === 'Assassin') {
    return [{
      titleAr: 'تريكات الدخول من الضباب وصيد الأهداف المنعزلة',
      titleEn: 'Flank Angles, Fog Pressure & Target Selection',
      level: 'احترافي',
      levelEn: 'Pro',
      tipsAr: [
        `استغل (${pass}) وتفوّقك الحركي للدخول من الجوانب (Flank) عبر الضباب بدل السير أمام التانكات مباشرةً.`,
        `انتظر صرف مهارات التثبيت والدروع لدى الخصم ثم نفّذ انفجار (${ult}) على الرامي أو الساحر.`,
        `احفظ مهارة الهروب (${s3}) أو خطوة تراجع للخروج فور قتل الهدف الرئيسي.`
      ],
      tipsEn: [
        `Pair (${pass}) with Fog of War flank angles instead of walking straight through frontline tanks.`,
        `Wait for enemy CC and shields to be spent before committing (${ult}) onto carries.`,
        `Keep (${s3}) or an escape route ready immediately after bursting your target.`
      ],
      summaryAr: 'الصبر في الضباب لثانيتين قبل الدخول يحولك من مجرد مقاتل لمفجر التيم فايت.',
      summaryEn: 'Waiting 2 seconds in Fog of War turns risky dives into clean assassinations.'
    }];
  }

  if (primaryTag === 'Support') {
    return [{
      titleAr: 'تريكات الحماية والرؤية والتموضع المتوازي',
      titleEn: 'Parallel Positioning, Vision Control & Peel',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        'تحرك في خط متوازٍ مع الرامي (Parallel Positioning) لكي تصنعا تهديداً مشتركاً ولا ينفرد بكما الخصم.',
        `استخدم (${s1}) و(${s3}) إما لبدء قتال مضمون أو لحماية راميك (Peel) فور دخول القتلة.`,
        'ضع الوردات في النهر وممرات الجنجل قبل ظهور التنين والبارون بـ 40 ثانية.'
      ],
      tipsEn: [
        'Maintain parallel positioning with your carry so every trade is a 2v1 or 2v2.',
        `Use (${s1}) and (${s3}) decisively to lock targets or peel divers off your carry.`,
        'Establish river and jungle vision 40 seconds prior to major objectives.'
      ],
      summaryAr: 'حماية اللاعب الأقوى في فريقك في منتصف ونهاية الجيم أهم من مطاردة الخصوم.',
      summaryEn: 'Peeling your strongest carry wins more late-game fights than chasing low-HP enemies.'
    }];
  }

  if (primaryTag === 'Tank') {
    return [{
      titleAr: 'تريكات فتح القتال وامتصاص المهارات (Frontline Control)',
      titleEn: 'Frontline Spacing, Engage Timing & Peel',
      level: 'أساسي',
      levelEn: 'Basic',
      tipsAr: [
        `قف أمام فريقك لتعطيه المساحة وتجذب مهارات الخصم مع تفعيل (${pass}) دون أن تنفصل عن مدى فريقك.`,
        `عند فتح القتال بـ (${ult}) أو (${s3}) تأكد أولاً أن فريقك جاهز وقريب لمتابعة الضرر.`,
        'إذا كان لدى الخصم قتلة يطاردون راميك، ارجع لحمايته بالـ CC بدل اللحاق بتانك الخصم.'
      ],
      tipsEn: [
        `Anchor the frontline with (${pass}) while staying within your carries\' follow-up range.`,
        `Check teammate positions before committing (${ult}) or (${s3}) so you never engage alone.`,
        'Pivot back to peel divers off your carry whenever enemy assassins flank.'
      ],
      summaryAr: 'المبادرة الذكية تتحقق عندما يكون فريقك في مدى الضرب، وليس عندما تكون بعيداً عنهم.',
      summaryEn: 'A great engage only works when your damage dealers are actually in range to follow up.'
    }];
  }

  // Fighter default
  return [{
    titleAr: 'تريكات الاشتباك وإدارة الـ Cooldown في اللين',
    titleEn: 'Duel Discipline, Wave Control & Skirmish Windows',
    level: 'متوسط',
    levelEn: 'Intermediate',
    tipsAr: [
      `ادمج ضرباتك العادية بين (${s1}) و(${s3}) لتعظيم الاستفادة من (${pass}) والفوز في القتالات الفردية.`,
      'لا تلاحق الخصم في الضباب بدون رؤية، بل استغل قوتك في دفع السايد لين وسحب خصمين نحوك (Split Push).',
      `تأكد من جاهزية (${ult}) قبل أي قتال 1v1 أو اشتباك حول الأهداف الكبيرة.`
    ],
    tipsEn: [
      `Weave basic attacks between (${s1}) and (${s3}) to maximize (${pass}) value in duels.`,
      'Apply side-lane Split Push pressure whenever Teleport or team vision is available.',
      `Track your (${ult}) cooldown before forcing 1v1s or objective skirmishes.`
    ],
    summaryAr: 'الضغط الذكي على السايد لين يجبر الخصم على التشتت ويمنح فريقك أهدافاً مجانية.',
    summaryEn: 'Disciplined side-lane pressure forces enemies to split and opens free objectives.'
  }];
}
