export interface SummonerSpellInfo {
  key: string;
  nameEn: string;
  nameAr: string;
  descAr: string;
  descEn: string;
}

export const SUMMONER_SPELLS_INFO: Record<string, SummonerSpellInfo> = {
  SummonerFlash: {
    key: 'SummonerFlash',
    nameEn: 'Flash',
    nameAr: 'وميض (Flash)',
    descAr: 'ينقلك فورًا مسافة قصيرة نحو المؤشر، وهو أهم وسيلة للهروب أو للهجوم المفاجئ.',
    descEn: 'Teleports your champion a short distance toward your cursor.',
  },
  SummonerDot: {
    key: 'SummonerDot',
    nameEn: 'Ignite',
    nameAr: 'الإشعال (Ignite)',
    descAr: 'يحرق الخصم بضرر حقيقي على مدار 5 ثوانٍ، ويقلل العلاج الذي يصله بنسبة 40%.',
    descEn: 'Deals True Damage over 5s and applies Grievous Wounds (anti-heal).',
  },
  SummonerHeal: {
    key: 'SummonerHeal',
    nameEn: 'Heal',
    nameAr: 'الشفاء (Heal)',
    descAr: 'يعيد الصحة إليك وإلى أقرب حليف معك، ويمنحكما سرعة حركة مؤقتة.',
    descEn: 'Restores Health and grants brief Move Speed to you and an ally.',
  },
  SummonerBarrier: {
    key: 'SummonerBarrier',
    nameEn: 'Barrier',
    nameAr: 'الحاجز (Barrier)',
    descAr: 'يمنحك درعًا فوريًا يحميك من الضرر المفاجئ لمدة 2.5 ثانية.',
    descEn: 'Shields your champion from incoming burst damage.',
  },
  SummonerTeleport: {
    key: 'SummonerTeleport',
    nameEn: 'Teleport',
    nameAr: 'الانتقال الآني (Teleport)',
    descAr: 'ينقلك إلى أي برج أو وحدة صغيرة أو كاشف حليف على الخريطة، لدعم الفريق أو للعودة إلى المسار.',
    descEn: 'Channels to teleport to an allied turret, minion, or ward.',
  },
  SummonerSmite: {
    key: 'SummonerSmite',
    nameEn: 'Smite',
    nameAr: 'السحق (Smite)',
    descAr: 'ضرر حقيقي فوري على وحوش الغابة والتنين والبارون، وهو أساسي للاعب الغابة.',
    descEn: 'Deals heavy True Damage to jungle monsters and epic objectives.',
  },
  SummonerHaste: {
    key: 'SummonerHaste',
    nameEn: 'Ghost',
    nameAr: 'الشبح (Ghost)',
    descAr: 'يمنحك سرعة حركة عالية للهروب أو لاختراق دفاعات الخصم.',
    descEn: 'Grants high Move Speed to chase or escape.',
  },
  SummonerExhaust: {
    key: 'SummonerExhaust',
    nameEn: 'Exhaust',
    nameAr: 'الإرهاق (Exhaust)',
    descAr: 'يبطئ الخصم ويقلل ضرره بنسبة 35%، وهو ممتاز ضد القتلة.',
    descEn: 'Slows an enemy champion and reduces their damage output.',
  },
  SummonerBoost: {
    key: 'SummonerBoost',
    nameEn: 'Cleanse',
    nameAr: 'التطهير (Cleanse)',
    descAr: 'يزيل فورًا معظم تأثيرات التحكم، مثل الذهول والتثبيت، ويزيل الإشعال أيضًا.',
    descEn: 'Removes most crowd control and summoner debuffs.',
  },
};
