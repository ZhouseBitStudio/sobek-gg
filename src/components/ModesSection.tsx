import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Coins,
  Layers,
  Loader2,
  Package,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  AugmentCard,
  RARITY_STYLE,
  type AugmentCardData,
  type AugmentModeKey,
  type AugmentRarity,
  type AugmentsDataset,
} from './AugmentCard';
import { getItemIcon } from '../data/cdn';
import { LOL_ITEMS_AR } from '../data/itemDescriptionsAr';
import { getSimpleItemGuide } from '../data/simpleItemsGuide';
import { lolItemUrlSegment } from '../data/lolItemSlugs';
import { navigateRoute } from '../utils/navigation';
import type { DDragonItemInfo } from '../services/riotApi';
import type { Lang } from '../types';

export type ModeId = 'arena' | 'aram';
export type ModePart = 'guide' | 'cards' | 'items';

// Exact canonical LoL PC mode-exclusive item sets (matching ItemsEncyclopediaTab.tsx)
const ARAM_ONLY_LOL_IDS = new Set(['2051', '3112', '3177', '3184', '4003', '4004']);
const ARAM_AND_ARENA_LOL_IDS = new Set(['2141', '3039', '123430', '124011']);
const ARENA_ONLY_LOL_IDS = new Set([
  '2142', '2143', '2144', '4015', '4016', '4017',
  '223005', '223172', '223185', '224403', '443060',
]);
const RIFT_AND_ARAM_LOL_IDS = new Set(['1086', '1120']);

let cachedDataset: AugmentsDataset | null = null;
let pendingPromise: Promise<AugmentsDataset> | null = null;

function loadAugmentsDataset(): Promise<AugmentsDataset> {
  if (cachedDataset) return Promise.resolve(cachedDataset);
  if (!pendingPromise) {
    pendingPromise = fetch('/data/augments-data.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load augments');
        return res.json() as Promise<AugmentsDataset>;
      })
      .then((data) => {
        cachedDataset = data;
        return data;
      })
      .catch((err) => {
        pendingPromise = null;
        throw err;
      });
  }
  return pendingPromise;
}

interface ModesSectionProps {
  game: 'lol-pc' | 'wild-rift';
  lang: Lang;
  accent: string;
  accentText: string;
  liveVersion: string;
  allItems: Record<string, DDragonItemInfo>;
  initialMode?: ModeId;
  initialPart?: ModePart;
  initialCardSlug?: string;
  onRouteChange?: (mode: ModeId, part: ModePart, cardSlug?: string) => void;
}

const MODE_GUIDES: Record<
  'lol-pc' | 'wild-rift',
  Record<ModeId, { titleAr: string; titleEn: string; summaryAr: string; summaryEn: string; bulletsAr: string[]; bulletsEn: string[] }>
> = {
  'lol-pc': {
    arena: {
      titleAr: 'نمط Arena — LoL PC',
      titleEn: 'Arena Mode — LoL PC',
      summaryAr:
        'مباراة فرق من لاعبين اثنين ضد ثنائي آخر في جولات متتالية داخل حلبات متعددة. تبدأ كل جولة بمرحلة تجهيز تختار فيها أدواتك أو كروت التعزيزات، ثم جولة قتال مباشرة حتى يبقى فريق واحد.',
      summaryEn:
        'A 2v2 tournament mode across multiple arenas. Teams alternate between shopping/augment drafting phases and head-to-head combat rounds until one duo remains.',
      bulletsAr: [
        'تختار كروت التعزيزات من ثلاث فئات ندرة: فضي، ذهبي، وأعلى ندرة (Prismatic).',
        'لكل أداة خاصة بنمط Arena وسمها الواضح، وتُفصل تمامًا عن أدوات وادي الاستدعاء وعن أدوات Wild Rift.',
        'يُعرض ملحق البطاقات الخاصة أو المعطّلة أو غير مؤكدة الظهور منفصلًا عن القائمة الرئيسية.',
      ],
      bulletsEn: [
        'Augments come in three rarities: Silver, Gold, and Prismatic.',
        'Arena-exclusive items are labeled clearly and kept separate from Summoner’s Rift and Wild Rift items.',
        'Special, disabled, or uncertain cards are kept in a separate appendix outside the main list.',
      ],
    },
    aram: {
      titleAr: 'نمط ARAM (Mayhem) — LoL PC',
      titleEn: 'ARAM (Mayhem) — LoL PC',
      summaryAr:
        'قتال جماعي متواصل في ممر واحد يضيف كروت تعزيزات Mayhem فوق نمط ARAM المعتاد. تختار بطلك من الخيارات المتاحة، ثم تجمع تعزيزاتك وأدواتك أثناء التقدم في الممر الواحد.',
      summaryEn:
        'Single-lane teamfight chaos enhanced with Mayhem augment cards on top of classic ARAM.',
      bulletsAr: [
        'تتوزع كروت Mayhem على ثلاث ندرات: فضي، ذهبي، وأعلى ندرة (Prismatic)، مع وسوم واضحة مثل ضرر، صمود، منفعة، وسرعة.',
        'الكروت المعطّلة في التحديث الحالي (Snap Back وSneakerhead) مفصولة في قسم مستقل ومعلّمة صراحةً.',
        'أدوات ARAM وMayhem الخاصة مفصولة عن Arena وعن Wild Rift.',
      ],
      bulletsEn: [
        'Mayhem cards span Silver, Gold, and Prismatic rarities with clear role tags.',
        'Currently disabled cards (Snap Back and Sneakerhead) are separated and explicitly labeled.',
        'ARAM-exclusive items are kept separate from Arena and Wild Rift.',
      ],
    },
  },
  'wild-rift': {
    arena: {
      titleAr: 'نمط Arena — Wild Rift',
      titleEn: 'Arena Mode — Wild Rift',
      summaryAr:
        'نمط ثنائيات منفصل تمامًا عن Arena في الحاسوب وعن AAA ARAM في الهاتف. هيكل الخانة جاهز هنا، لكن قائمة الكروت الحالية تبقى فارغة معلّمة حتى تتوفر بيانات أرشيف النمط من داخل لعبة الهاتف.',
      summaryEn:
        'A Wild Rift 2v2 mode completely separate from LoL PC Arena and Wild Rift AAA ARAM. The section structure is ready and intentionally kept empty until verified in-game archive data is available.',
      bulletsAr: [
        'لا تُنقل إلى هنا كروت AAA ARAM ولا كروت Arena على الحاسوب.',
        'بمجرد توفر لقطات أو أرشيف النمط الموثّق من الهاتف، تُضاف الكروت هنا مباشرةً بنفس القالب.',
      ],
      bulletsEn: [
        'AAA ARAM cards and LoL PC Arena cards are never copied into this section.',
        'Verified cards from the mobile Arena archive will populate this section once available.',
      ],
    },
    aram: {
      titleAr: 'نمط ARAM (AAA) — Wild Rift',
      titleEn: 'ARAM (AAA) — Wild Rift',
      summaryAr:
        'نسخة Wild Rift من قتال الممر الواحد المعزّز بكروت AAA ARAM. تعتمد كروت هذا النمط على مجموعات وسلاسل مترابطة (مثل سلسلة K/DA، وسلسلة الأتباع، وسلاسل الصدى) بدلًا من ندرة فضي وذهبي وأعلى ندرة.',
      summaryEn:
        'Wild Rift’s augmented single-lane mode organized into 23 themed card series and echo groups rather than Silver/Gold/Prismatic rarities.',
      bulletsAr: [
        'يمكنك تصفية الكروت حسب المجموعات الـ 23 أو البحث بالاسم العربي والإنجليزي.',
        'الكروت التي تحمل قيمة غير مؤكدة من شاشة اللعبة معلّمة ومفصولة في قسم مستقل حتى لا تُعرض كحقيقة مؤكدة.',
        'شكل الكارت وتفاصيله منفصلة تمامًا عن كروت LoL PC.',
      ],
      bulletsEn: [
        'Filter cards by any of the 23 groups or search in Arabic and English.',
        'Cards with unconfirmed values are flagged and shown separately.',
        'Card layout and data are kept completely separate from LoL PC.',
      ],
    },
  },
};

export const ModesSection: React.FC<ModesSectionProps> = ({
  game,
  lang,
  accent,
  accentText,
  liveVersion,
  allItems,
  initialMode = 'arena',
  initialPart = 'cards',
  initialCardSlug,
  onRouteChange,
}) => {
  const [mode, setMode] = useState<ModeId>(initialMode);
  const [part, setPart] = useState<ModePart>(initialPart);
  const [selectedCardSlug, setSelectedCardSlug] = useState<string | undefined>(initialCardSlug);
  const [dataset, setDataset] = useState<AugmentsDataset | null>(cachedDataset);
  const [loading, setLoading] = useState<boolean>(!cachedDataset);
  const [error, setError] = useState<boolean>(false);

  const [searchQ, setSearchQ] = useState('');
  const [rarityFilter, setRarityFilter] = useState<'all' | 'silver' | 'gold' | 'prismatic'>('all');
  const [groupFilter, setGroupFilter] = useState<string>('all');

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setPart(initialPart);
  }, [initialPart]);

  useEffect(() => {
    setSelectedCardSlug(initialCardSlug);
  }, [initialCardSlug]);

  useEffect(() => {
    let alive = true;
    loadAugmentsDataset()
      .then((d) => {
        if (!alive) return;
        setDataset(d);
        setLoading(false);
      })
      .catch(() => {
        if (!alive) return;
        setError(true);
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const pushNav = (nextMode: ModeId, nextPart: ModePart, slug?: string) => {
    setMode(nextMode);
    setPart(nextPart);
    setSelectedCardSlug(slug);
    onRouteChange?.(nextMode, nextPart, slug);
  };

  const modeKey: AugmentModeKey | 'arena-wr' =
    game === 'lol-pc'
      ? mode === 'arena'
        ? 'arena-pc'
        : 'aram-pc'
      : mode === 'arena'
      ? 'arena-wr'
      : 'aram-wr';

  const { mainCards, extraCards, extraTitleAr, extraTitleEn, wrGroups } = useMemo(() => {
    if (!dataset) {
      return { mainCards: [], extraCards: [], extraTitleAr: '', extraTitleEn: '', wrGroups: [] };
    }
    if (modeKey === 'arena-pc') {
      return {
        mainCards: dataset.arenaPc.cards,
        extraCards: dataset.arenaPc.appendix,
        extraTitleAr: 'ملحق: بطاقات خاصة أو معطّلة أو غير مؤكدة الظهور',
        extraTitleEn: 'Appendix: Special, Disabled, or Uncertain Cards',
        wrGroups: [],
      };
    }
    if (modeKey === 'aram-pc') {
      const active = dataset.aramPc.cards.filter((c) => !c.disabled);
      const disabled = dataset.aramPc.cards.filter((c) => c.disabled);
      return {
        mainCards: active,
        extraCards: disabled,
        extraTitleAr: 'كروت معطّلة حاليًا (خارج الدوران الرئيسي)',
        extraTitleEn: 'Currently Disabled Cards',
        wrGroups: [],
      };
    }
    if (modeKey === 'aram-wr') {
      const confirmed = dataset.aramWr.cards.filter((c) => !c.uncertain);
      const uncertain = dataset.aramWr.cards.filter((c) => c.uncertain);
      return {
        mainCards: confirmed,
        extraCards: uncertain,
        extraTitleAr: 'كروت معلّمة بقيم غير مؤكدة أو إضافية مخفية',
        extraTitleEn: 'Flagged Cards (Unconfirmed Values or Hidden Extras)',
        wrGroups: dataset.aramWr.groups,
      };
    }
    return { mainCards: [], extraCards: [], extraTitleAr: '', extraTitleEn: '', wrGroups: [] };
  }, [dataset, modeKey]);

  const rarityCounts = useMemo(() => {
    const out = { all: mainCards.length, silver: 0, gold: 0, prismatic: 0 };
    for (const c of mainCards) {
      if (c.rarity === 'silver' || c.rarity === 'gold' || c.rarity === 'prismatic') {
        out[c.rarity] += 1;
      }
    }
    return out;
  }, [mainCards]);

  const filterCards = (list: AugmentCardData[]) => {
    const q = searchQ.trim().toLowerCase();
    return list.filter((c) => {
      if (modeKey !== 'aram-wr' && rarityFilter !== 'all' && c.rarity !== rarityFilter) return false;
      if (modeKey === 'aram-wr' && groupFilter !== 'all' && c.groupId !== groupFilter) return false;
      if (!q) return true;
      return (
        c.en.toLowerCase().includes(q) ||
        c.ar.toLowerCase().includes(q) ||
        (c.groupAr || '').toLowerCase().includes(q) ||
        (c.groupEn || '').toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q)
      );
    });
  };

  const filteredMain = useMemo(() => filterCards(mainCards), [mainCards, searchQ, rarityFilter, groupFilter, modeKey]);
  const filteredExtra = useMemo(() => filterCards(extraCards), [extraCards, searchQ, rarityFilter, groupFilter, modeKey]);

  // Mode-exclusive LoL PC items
  const modeItems = useMemo(() => {
    if (game !== 'lol-pc') return [];
    const ids = new Set<string>();
    if (mode === 'arena') {
      ARENA_ONLY_LOL_IDS.forEach((id) => ids.add(id));
      ARAM_AND_ARENA_LOL_IDS.forEach((id) => ids.add(id));
    } else {
      ARAM_ONLY_LOL_IDS.forEach((id) => ids.add(id));
      ARAM_AND_ARENA_LOL_IDS.forEach((id) => ids.add(id));
      RIFT_AND_ARAM_LOL_IDS.forEach((id) => ids.add(id));
    }
    const list = [...ids]
      .map((id) => {
        const raw = allItems[id];
        if (!raw) return null;
        const canonicalEn = raw.nameEn || raw.name;
        const guide = getSimpleItemGuide('lol-pc', canonicalEn, id);
        const arOverride = LOL_ITEMS_AR[id];
        const tag = ARENA_ONLY_LOL_IDS.has(id)
          ? lang !== 'en' ? 'Arena فقط' : 'Arena Only'
          : ARAM_ONLY_LOL_IDS.has(id)
          ? lang !== 'en' ? 'ARAM فقط' : 'ARAM Only'
          : RIFT_AND_ARAM_LOL_IDS.has(id)
          ? lang !== 'en' ? 'وادي الاستدعاء وARAM' : "Summoner's Rift & ARAM"
          : lang !== 'en' ? 'ARAM وArena' : 'ARAM & Arena';
        return {
          id,
          nameEn: canonicalEn,
          nameAr: guide?.nameAr || (raw.name !== canonicalEn ? raw.name : canonicalEn),
          gold: raw.gold?.total || 0,
          iconUrl: getItemIcon(id, liveVersion) || '',
          modeTag: tag,
          desc: arOverride?.descAr || guide?.oneLine?.replace(/<[^>]+>/g, '') || raw.plaintext || '',
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .sort((a, b) => b.gold - a.gold);
    return list;
  }, [game, mode, allItems, lang, liveVersion]);

  // Dedicated single card detail page
  const activeCard = useMemo(() => {
    if (!selectedCardSlug || modeKey === 'arena-wr') return null;
    const all = [...mainCards, ...extraCards];
    return all.find((c) => c.slug === selectedCardSlug) || null;
  }, [selectedCardSlug, mainCards, extraCards, modeKey]);

  const BackIcon = lang !== 'en' ? ArrowRight : ArrowLeft;
  const guideInfo = MODE_GUIDES[game][mode];

  if (selectedCardSlug && !loading) {
    if (!activeCard) {
      return (
        <div className="riot-card p-8 sm:p-12 text-center space-y-4">
          <div className="text-lg font-black">{lang !== 'en' ? 'لم يتم العثور على هذا الكارت' : 'Card not found'}</div>
          <button
            type="button"
            onClick={() => pushNav(mode, 'cards', undefined)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer"
            style={{ backgroundColor: accent, color: game === 'lol-pc' ? '#fff' : '#030406' }}
          >
            <BackIcon className="w-4 h-4" />
            <span>{lang !== 'en' ? 'العودة إلى كروت النمط' : 'Back to mode cards'}</span>
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-6 w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => pushNav(mode, 'cards', undefined)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-bold cursor-pointer hover:opacity-90"
            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
          >
            <BackIcon className="w-4 h-4" />
            <span>
              {lang !== 'en'
                ? `العودة إلى كروت ${mode === 'arena' ? 'Arena' : 'ARAM'}`
                : `Back to ${mode === 'arena' ? 'Arena' : 'ARAM'} cards`}
            </span>
          </button>
          <span className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
            {game === 'lol-pc' ? 'LoL PC' : 'Wild Rift'} · {mode === 'arena' ? 'Arena' : game === 'lol-pc' ? 'ARAM (Mayhem)' : 'ARAM (AAA)'}
          </span>
        </div>

        {(activeCard.appendix || activeCard.disabled || activeCard.uncertain) && (
          <div
            className="max-w-md mx-auto flex items-start gap-2.5 p-3.5 rounded-xl border text-xs font-semibold leading-relaxed"
            style={{
              borderColor: 'rgba(255, 209, 102, 0.45)',
              backgroundColor: 'rgba(255, 209, 102, 0.1)',
              color: 'var(--amber-text)',
            }}
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {activeCard.disabled || activeCard.status === 'disabled'
                ? lang !== 'en'
                  ? 'هذا الكارت معطّل حاليًا في اللعبة ولا يظهر في الدوران الرئيسي.'
                  : 'This card is currently disabled in game.'
                : activeCard.status === 'removed'
                ? lang !== 'en'
                  ? 'هذا الكارت محذوف من الدوران الحالي ومعروض للأرشيف فقط.'
                  : 'This card was removed from active rotation.'
                : lang !== 'en'
                ? 'هذا الكارت معلّم ببيانات غير مؤكدة بالكامل من شاشة اللعبة الحالية.'
                : 'This card has unconfirmed values flagged for verification.'}
            </span>
          </div>
        )}

        <AugmentCard card={activeCard} modeKey={modeKey as AugmentModeKey} lang={lang} variant="detail" />
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full">
      {/* Mode Switcher: Arena first, then ARAM (stays inside same game) */}
      <div className="flex flex-wrap items-center gap-2.5">
        {(
          [
            {
              id: 'arena' as const,
              ar: 'Arena',
              en: 'Arena',
              subAr: game === 'lol-pc' ? '253 كارتًا' : 'قريبًا (أرشيف الهاتف)',
              subEn: game === 'lol-pc' ? '253 cards' : 'Pending archive',
            },
            {
              id: 'aram' as const,
              ar: game === 'lol-pc' ? 'ARAM (Mayhem)' : 'ARAM (AAA)',
              en: game === 'lol-pc' ? 'ARAM (Mayhem)' : 'ARAM (AAA)',
              subAr: game === 'lol-pc' ? '241 مفعّلًا' : '209 كروت · 23 مجموعة',
              subEn: game === 'lol-pc' ? '241 active' : '209 cards · 23 groups',
            },
          ] as const
        ).map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setSearchQ('');
                setRarityFilter('all');
                setGroupFilter('all');
                pushNav(m.id, part, undefined);
              }}
              className="px-4 py-2.5 rounded-xl border text-start cursor-pointer transition-all flex items-center gap-2.5"
              style={{
                backgroundColor: active ? `${accent}1c` : 'var(--bg-surface)',
                borderColor: active ? accent : 'var(--border-subtle)',
                color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              <Sparkles className="w-4 h-4 shrink-0" style={{ color: active ? accentText : 'var(--text-secondary)' }} />
              <div className="leading-tight">
                <div className="text-xs sm:text-sm font-black">{lang !== 'en' ? m.ar : m.en}</div>
                <div className="text-[10.5px] font-semibold opacity-80">{lang !== 'en' ? m.subAr : m.subEn}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* 3 Ordered Sub-parts per spec: Guide -> Cards -> Items */}
      <div className="flex items-center gap-4 sm:gap-6 border-b overflow-x-auto" style={{ borderColor: 'var(--border-subtle)' }}>
        {(
          [
            { id: 'guide' as const, ar: 'شرح النمط', en: 'Mode Guide', icon: <BookOpen className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'cards' as const, ar: 'كروت النمط', en: 'Augment Cards', icon: <Layers className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'items' as const, ar: 'أدوات النمط', en: 'Mode Items', icon: <Package className="w-3.5 h-3.5 shrink-0" /> },
          ] as const
        ).map((tab) => {
          const active = part === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => pushNav(mode, tab.id, undefined)}
              className="pb-2.5 text-xs font-extrabold whitespace-nowrap flex items-center gap-1.5 border-b-2 cursor-pointer transition-colors"
              style={{
                borderColor: active ? accent : 'transparent',
                color: active ? accentText : 'var(--text-secondary)',
              }}
            >
              {tab.icon}
              <span>{lang !== 'en' ? tab.ar : tab.en}</span>
            </button>
          );
        })}
      </div>

      {/* PART 1: MODE GUIDE */}
      {part === 'guide' && (
        <div className="riot-card p-5 sm:p-7 space-y-4 w-full" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <h2 className="text-lg sm:text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            {lang !== 'en' ? guideInfo.titleAr : guideInfo.titleEn}
          </h2>
          <p className="text-sm sm:text-[15px] leading-8" style={{ color: 'var(--text-primary)' }}>
            {lang !== 'en' ? guideInfo.summaryAr : guideInfo.summaryEn}
          </p>
          <ul className="space-y-2.5 pt-2">
            {(lang !== 'en' ? guideInfo.bulletsAr : guideInfo.bulletsEn).map((b, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[13.5px] leading-7" style={{ color: 'var(--text-secondary)' }}>
                <span className="w-1.5 h-1.5 rounded-full mt-3 shrink-0" style={{ backgroundColor: accent }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => pushNav(mode, 'cards', undefined)}
              className="px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer"
              style={{ backgroundColor: accent, color: game === 'lol-pc' ? '#fff' : '#030406' }}
            >
              {lang !== 'en' ? 'تصفّح كروت النمط' : 'Browse mode cards'}
            </button>
            <button
              type="button"
              onClick={() => pushNav(mode, 'items', undefined)}
              className="px-4 py-2 rounded-lg border text-xs font-extrabold cursor-pointer"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            >
              {lang !== 'en' ? 'تصفّح أدوات النمط' : 'Browse mode items'}
            </button>
          </div>
        </div>
      )}

      {/* PART 2: AUGMENT CARDS */}
      {part === 'cards' && (
        <div className="space-y-5 w-full">
          {loading ? (
            <div className="py-16 flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{lang !== 'en' ? 'جاري تحميل كروت النمط...' : 'Loading augment cards...'}</span>
            </div>
          ) : error ? (
            <div className="riot-card p-8 text-center text-sm font-bold" style={{ color: 'var(--amber-text)' }}>
              {lang !== 'en' ? 'تعذّر تحميل بيانات الكروت حاليًا.' : 'Could not load augment card data.'}
            </div>
          ) : modeKey === 'arena-wr' ? (
            <div
              className="rounded-2xl border p-8 sm:p-12 text-center space-y-3"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <AlertTriangle className="w-8 h-8 mx-auto" style={{ color: 'var(--amber-text)' }} />
              <h2 className="text-lg font-black" style={{ color: 'var(--text-primary)' }}>
                {lang !== 'en' ? 'كروت Arena في Wild Rift — صفر موثّق حاليًا' : 'Wild Rift Arena Cards — 0 Verified'}
              </h2>
              <p className="text-sm leading-7 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                {lang !== 'en'
                  ? 'هذه الخانة مخصّصة لكروت Arena في Wild Rift وحدها، وهي فارغة عن قصد لأن قائمة الكروت الحالية غير متوفرة خارج أرشيف اللعبة داخل الهاتف. لا نضع هنا كروت AAA ARAM ولا كروت الحاسوب منعًا للخلط.'
                  : 'This slot is dedicated strictly to Wild Rift Arena and is intentionally kept empty until the verified in-game mobile archive is available. No AAA ARAM or LoL PC cards are copied here.'}
              </p>
            </div>
          ) : (
            <>
              {/* Search + Filters */}
              <div className="ui-panel flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div className="relative flex-1 max-w-md">
                    <Search
                      className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                      style={{ color: 'var(--text-secondary)' }}
                    />
                    <input
                      type="text"
                      value={searchQ}
                      onChange={(e) => setSearchQ(e.target.value)}
                      placeholder={lang !== 'en' ? 'ابحث باسم الكارت بالعربية أو الإنجليزية...' : 'Search card in Arabic or English...'}
                      className="w-full h-9 ps-10 pe-3 rounded-lg border text-[13px] outline-none"
                      style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div className="text-xs font-bold shrink-0" style={{ color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--text-primary)' }}>{filteredMain.length}</span>{' '}
                    {lang !== 'en' ? 'كارت رئيسي' : 'main cards'}
                  </div>
                </div>

                {/* LoL PC Rarity Filter Buttons with counts */}
                {modeKey !== 'aram-wr' ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {(
                      [
                        { id: 'all', ar: 'الكل', en: 'All', count: rarityCounts.all, border: 'var(--border-subtle)', text: 'var(--text-primary)' },
                        { id: 'silver', ar: 'فضي', en: 'Silver', count: rarityCounts.silver, border: RARITY_STYLE.silver.badgeBorder, text: RARITY_STYLE.silver.badgeText },
                        { id: 'gold', ar: 'ذهبي', en: 'Gold', count: rarityCounts.gold, border: RARITY_STYLE.gold.badgeBorder, text: RARITY_STYLE.gold.badgeText },
                        { id: 'prismatic', ar: 'أعلى ندرة', en: 'Prismatic', sub: 'Prismatic', count: rarityCounts.prismatic, border: RARITY_STYLE.prismatic.badgeBorder, text: RARITY_STYLE.prismatic.badgeText },
                      ] as Array<{ id: 'all' | AugmentRarity; ar: string; en: string; sub?: string; count: number; border: string; text: string }>
                    ).map((btn) => {
                      const active = rarityFilter === btn.id;
                      return (
                        <button
                          key={btn.id}
                          type="button"
                          onClick={() => setRarityFilter(btn.id as 'all' | 'silver' | 'gold' | 'prismatic')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-extrabold cursor-pointer transition-all"
                          style={{
                            borderColor: active ? btn.border : 'var(--border-subtle)',
                            backgroundColor: active ? (btn.id === 'prismatic' ? 'rgba(196,181,253,0.18)' : btn.id === 'gold' ? 'rgba(205,174,110,0.16)' : 'rgba(226,232,240,0.14)') : 'var(--bg-base)',
                            color: active ? btn.text : 'var(--text-secondary)',
                          }}
                        >
                          <span>{lang !== 'en' ? btn.ar : btn.en}</span>
                          {lang !== 'en' && btn.sub && (
                            <span dir="ltr" className="text-[10px] opacity-80">
                              {btn.sub}
                            </span>
                          )}
                          <span dir="ltr" className="text-[10.5px] opacity-75 tabular-nums">
                            ({btn.count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  /* Wild Rift 23-Group Filter */
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setGroupFilter('all')}
                      className="px-3 py-1.5 rounded-lg border text-xs font-extrabold cursor-pointer"
                      style={{
                        borderColor: groupFilter === 'all' ? accent : 'var(--border-subtle)',
                        backgroundColor: groupFilter === 'all' ? `${accent}20` : 'var(--bg-base)',
                        color: groupFilter === 'all' ? accentText : 'var(--text-secondary)',
                      }}
                    >
                      {lang !== 'en' ? `كل المجموعات (${wrGroups.length})` : `All Groups (${wrGroups.length})`}
                    </button>
                    <select
                      value={groupFilter}
                      onChange={(e) => setGroupFilter(e.target.value)}
                      aria-label={lang !== 'en' ? 'تصفية حسب المجموعة' : 'Filter by group'}
                      className="h-8 px-3 rounded-lg border text-xs font-bold outline-none cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-base)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <option value="all">{lang !== 'en' ? 'اختر مجموعة...' : 'Select a group...'}</option>
                      {wrGroups.map((g) => (
                        <option key={g.id} value={g.id}>
                          {lang !== 'en' ? `${g.ar} (${g.en})` : g.en}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Main Card Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredMain.map((card) => (
                  <AugmentCard
                    key={card.slug}
                    card={card}
                    modeKey={modeKey}
                    lang={lang}
                    onClick={() => pushNav(mode, 'cards', card.slug)}
                  />
                ))}
              </div>

              {filteredMain.length === 0 && (
                <div className="py-10 text-center text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {lang !== 'en' ? 'لا توجد كروت مطابقة للبحث الحالي.' : 'No matching cards found.'}
                </div>
              )}

              {/* Separate Appendix / Disabled / Uncertain Section */}
              {filteredExtra.length > 0 && (
                <section className="pt-6 border-t space-y-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--amber-text)' }} />
                    <div>
                      <h3 className="text-sm sm:text-base font-black" style={{ color: 'var(--amber-text)' }}>
                        {lang !== 'en' ? extraTitleAr : extraTitleEn} ({filteredExtra.length})
                      </h3>
                      <p className="text-xs leading-6" style={{ color: 'var(--text-secondary)' }}>
                        {lang !== 'en'
                          ? 'مفصولة عن القائمة الرئيسية حتى لا تُعرض القيم غير المؤكدة أو المعطّلة على أنها فعّالة حاليًا.'
                          : 'Kept separate from the main rotation so disabled or unconfirmed cards are never presented as active.'}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredExtra.map((card) => (
                      <AugmentCard
                        key={card.slug}
                        card={card}
                        modeKey={modeKey}
                        lang={lang}
                        onClick={() => pushNav(mode, 'cards', card.slug)}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {/* PART 3: MODE-EXCLUSIVE ITEMS */}
      {part === 'items' && (
        <div className="space-y-4 w-full">
          {game !== 'lol-pc' ? (
            <div
              className="rounded-2xl border p-8 text-center space-y-2"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <Package className="w-7 h-7 mx-auto" style={{ color: 'var(--text-secondary)' }} />
              <div className="text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                {lang !== 'en'
                  ? `لا توجد أدوات حصرية موثّقة منفصلًا لنمط ${mode === 'arena' ? 'Arena' : 'AAA ARAM'} في Wild Rift`
                  : `No separately documented mode-exclusive items for Wild Rift ${mode === 'arena' ? 'Arena' : 'AAA ARAM'}`}
              </div>
              <p className="text-xs leading-6 max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                {lang !== 'en'
                  ? 'يمكنك تصفّح أدوات Wild Rift القياسية من تبويب الأدوات، ولا ننسخ أدوات الحاسوب إلى هنا.'
                  : 'Standard Wild Rift items remain under the Items tab; LoL PC items are never copied here.'}
              </p>
            </div>
          ) : modeItems.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
              {lang !== 'en' ? 'جاري تحميل أدوات النمط...' : 'Loading mode items...'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {modeItems.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => navigateRoute(`/items/lol-pc/${encodeURIComponent(lolItemUrlSegment(it.id))}`)}
                  className="ui-card p-3.5 text-start flex items-start gap-3 cursor-pointer transition-colors hover:opacity-95"
                >
                  {it.iconUrl && (
                    <img
                      src={it.iconUrl}
                      alt={it.nameEn}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-lg shrink-0 object-cover border"
                      style={{ borderColor: 'rgba(205, 174, 110, 0.45)' }}
                    />
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="px-1.5 py-0.5 rounded text-[9.5px] font-extrabold border"
                        style={{
                          borderColor: 'rgba(205,174,110,0.4)',
                          backgroundColor: 'rgba(205,174,110,0.1)',
                          color: 'var(--brand-gold)',
                        }}
                      >
                        LoL PC · {it.modeTag}
                      </span>
                      <span
                        dir="auto"
                        className="inline-flex items-center gap-1 text-[10.5px] font-bold tabular-nums"
                        style={{ color: 'var(--amber-text)' }}
                      >
                        <Coins className="w-3 h-3" />
                        <span>{lang !== 'en' ? `${it.gold} قطعة ذهب` : `${it.gold}g`}</span>
                      </span>
                    </div>
                    <div className="text-sm font-black leading-snug truncate" style={{ color: 'var(--text-primary)' }}>
                      {lang !== 'en' ? it.nameAr : it.nameEn}
                    </div>
                    {lang !== 'en' && it.nameAr !== it.nameEn && (
                      <div dir="ltr" className="text-[10.5px] font-semibold truncate" style={{ color: 'var(--text-secondary)' }}>
                        {it.nameEn}
                      </div>
                    )}
                    {it.desc && (
                      <p className="text-[11.5px] leading-5 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                        {it.desc}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
