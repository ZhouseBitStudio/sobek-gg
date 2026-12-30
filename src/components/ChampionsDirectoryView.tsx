import { getRouteParts, getRouteQueryParam, navigateRoute } from '../utils/navigation';
import { matchesSearch } from '../utils/searchMatch';
import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { lazyWithRetry } from '../utils/lazyWithRetry';
import { MetaAndCompsSection } from './MetaAndCompsSection';
import { SortDropdown } from './SortDropdown';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ExternalLink,
  Gem,
  History,
  Lightbulb,
  Loader2,
  Package,
  Play,
  Search,
  ShieldAlert,
  Sparkles,
  Swords,
  X,
  Zap,
} from 'lucide-react';
import { getChampIcon, getItemIcon, getSpellIcon } from '../data/cdn';
import { WR_CHAMPION_STATS, type ChampionLiveStat, getChampionMatchups, getLiveChampionData } from '../data/championStatsData';
import { findWildRiftBaseStats, getWildRiftBaseStats, type WildRiftChampionBaseStats } from '../data/wildRiftBaseStats';
import {
  CHAMPION_HISTORY_META,
  PATCH_TIMELINE,
  getChampionBuildsList,
  getLolCombos,
  getWildRiftOfficialImage,
  isChampionInWildRift,
} from '../data/patchHistoryData';
import { WILD_RIFT_PROFILES } from '../data/wildRiftAbilities';
import { WILD_RIFT_ITEMS_DB, getWildRiftBuildsList, getWildRiftCombos } from '../data/wildRiftItems';
import { getRuneDesc, getRuneIcon, getRuneNameAr, getRuneTreeInfo, getSubRuneCountLabel } from '../data/runeIcons';
import {
  WILD_RIFT_RUNE_PATHS,
  getWrRuneDesc,
  getWrRuneIcon,
  getWrRuneNameAr,
  wrRuneMatchKey,
} from '../data/wildRiftRunesData';
import { SUMMONER_SPELLS_INFO } from '../data/spellsData';
import { getWildRiftAbilityVideo } from '../data/wildRiftAbilityVideos';
import { CHAMPION_VIDEOS } from '../data/videoGuidesData';
import { getChampionTricks, getVerifiedChampCombos } from '../data/championTricksData';
import { loadAltBuild, loadChampionGuide, loadDetailedCombos, loadVerifiedBuild, type AltBuildEntry, type ChampionGuideEntry, type DetailedComboEntry, type VerifiedBuildOverride } from '../utils/verifiedBuildsLoader';
import { lolItemUrlSegment } from '../data/lolItemSlugs';
import { fetchBootstrapSlice } from '../utils/cachedFetch';
const ChampionLoreTab = lazyWithRetry(() =>
  import('./ChampionLoreTab').then((m) => ({ default: m.ChampionLoreTab }))
);
import { getChampionLoreProfile } from '../data/championLoreData';
import { CHAMPION_VS_TIPS } from '../data/championVsTips';
import {
  type DDragonChampionDetail,
  type DDragonChampionSummary,
  type DDragonItemInfo,
  type DDragonSummonerSpell,
  fetchChampionDetail,
  getDDragonChampSquare,
  getDDragonLoadingPortrait,
  getDDragonLoadingPortraitRemote,
  getDDragonPassiveIcon,
  getDDragonSpellIcon,
  getDDragonSplash,
} from '../services/riotApi';
import type { Lang, MobaBuild, TrickEntry } from '../types';
import { ItemTooltip } from './ItemTooltip';
const ItemsEncyclopediaTab = lazyWithRetry(() =>
  import('./ItemsEncyclopediaTab').then((m) => ({ default: m.ItemsEncyclopediaTab }))
);
const ModesSection = lazyWithRetry(() =>
  import('./ModesSection').then((m) => ({ default: m.ModesSection }))
);
import { LazyYouTubePlayer } from './LazyYouTubePlayer';
import { BrandMark } from './GameBrandIcon';
import { HorusCreatorsIcon, HorusTournamentsIcon } from './HorusNavIcons';
import { DragScrollRow } from './DragScrollRow';
import { patchDateLabel, patchLabel, t3 } from '../utils/i18n';
import { RuneTreeBrowser } from './RuneTreeBrowser';
import {
  SKILL_STAT_CLASSES,
  abilityHints,
  abilityTags,
  abilityTermExplain,
  abilityTermLabel,
  colorizeSkillText,
  detectAbilityTerms,
  splitSkillGuide,
  splitAbilitySentences,
} from '../utils/abilityExplainer';

interface AbilityMeta {
  key: string;
  name: string;
  desc: string;
  icon: string;
  fallbackIcon: string;
  cd?: string;
  cost?: string;
  /** Official Riot ability preview video (LoL PC), when one exists. */
  videoUrl?: string;
}

// Riot publishes an ability preview clip per champion ability on its CDN, the
// same clips the official champion page plays. We only link/stream them (never
// download). This is the CDN the current official champion pages use; it also
// carries the newest champions (e.g. Locke).
const ABILITY_VIDEO_BASE = 'https://lol.dyn.riotcdn.net/x/videos/champion-abilities';

function officialAbilityVideo(championKey: string, slot: string): string | undefined {
  const key = String(championKey || '').trim();
  if (!/^\d+$/.test(key)) return undefined;
  // Ezreal's passive has no official mp4 on d28xe8vt774jo5.cloudfront.net (404).
  if (key === '81' && slot === 'P') return undefined;
  const padded = key.padStart(4, '0');
  return `${ABILITY_VIDEO_BASE}/${padded}/ability_${padded}_${slot}1.mp4`;
}

// Stream Riot's clip directly in the native player. A separate metadata probe
// can time out or be throttled even when the actual video URL is healthy, which
// used to hide clips such as Morgana's ultimate altogether.
const AbilityVideo: React.FC<{ url: string; abilityKey: string; lang: Lang; color: string }> = ({
  url,
  abilityKey,
  lang,
  color,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hiddenFor, setHiddenFor] = useState('');
  const [failedUrl, setFailedUrl] = useState('');
  const [loadedUrl, setLoadedUrl] = useState('');
  const [deferredUrl, setDeferredUrl] = useState('');
  const [releasedUrl, setReleasedUrl] = useState('');
  const open = hiddenFor !== abilityKey;
  const ready = loadedUrl === url;
  const failed = failedUrl === url;
  const released = releasedUrl === url;
  const releasedRef = useRef(released);
  releasedRef.current = released;
  const activeSrc = open && !released && deferredUrl === url ? url : undefined;

  const releaseVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      v.pause();
      v.removeAttribute('src');
      v.load();
    } catch {
      // ignore media teardown errors
    }
  };

  // Let the champion hero, text, and combos paint first on mobile before
  // starting the single active ability video (Passive on initial open).
  useEffect(() => {
    if (!open || !url || released) return;
    const t = window.setTimeout(() => setDeferredUrl(url), 250);
    return () => window.clearTimeout(t);
  }, [open, url, released]);

  // Immediately abort & free the previous ability's video stream when
  // switching abilities or unmounting so decoders never pile up.
  useEffect(() => {
    return () => {
      releaseVideo();
    };
  }, [url, abilityKey]);

  // Smart viewport pause & release: pause immediately when scrolled off-screen,
  // release the MP4 buffer after 1.8s off-screen, and silently resume when back in view.
  useEffect(() => {
    const node = containerRef.current;
    if (!node || !open || !url || typeof IntersectionObserver === 'undefined') return;
    let releaseTimer: number | undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible) {
          if (releaseTimer) {
            window.clearTimeout(releaseTimer);
            releaseTimer = undefined;
          }
          if (releasedRef.current) {
            setReleasedUrl('');
            setDeferredUrl(url);
          } else {
            videoRef.current?.play().catch(() => {});
          }
        } else if (!releasedRef.current) {
          videoRef.current?.pause();
          if (!releaseTimer) {
            releaseTimer = window.setTimeout(() => {
              releaseVideo();
              setLoadedUrl((prev) => (prev === url ? '' : prev));
              setReleasedUrl(url);
            }, 1800);
          }
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(node);
    return () => {
      if (releaseTimer) window.clearTimeout(releaseTimer);
      obs.disconnect();
    };
  }, [open, url]);

  // Pause automatically when switching away to another browser tab.
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) videoRef.current?.pause();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return (
    <div ref={containerRef} className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (open) {
              releaseVideo();
              setHiddenFor(abilityKey);
            } else {
              setHiddenFor('');
              setReleasedUrl('');
              setFailedUrl('');
              setDeferredUrl(url);
            }
          }}
          aria-expanded={open}
          className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-bold transition-opacity hover:opacity-85 cursor-pointer"
          style={{ borderColor: color, color }}
        >
          <Play className="w-3 h-3" />
          {open
            ? lang !== 'en'
              ? 'إخفاء الفيديو'
              : 'Hide video'
            : lang !== 'en'
            ? 'فيديو رسمي'
            : 'Official video'}
        </button>
      </div>
      {open && (
        <div
          className="relative w-full aspect-video rounded-xl border overflow-hidden"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: '#000' }}
        >
          {released ? (
            <button
              type="button"
              aria-label={lang !== 'en' ? 'تشغيل الفيديو' : 'Play video'}
              onClick={() => {
                setReleasedUrl('');
                setDeferredUrl(url);
              }}
              className="w-full h-full flex items-center justify-center cursor-pointer transition-opacity hover:opacity-90"
              style={{ color: 'var(--text-primary)', backgroundColor: 'var(--bg-elevated)' }}
            >
              <span
                className="w-12 h-12 rounded-full border flex items-center justify-center"
                style={{ borderColor: color, color }}
              >
                <Play className="w-5 h-5" />
              </span>
            </button>
          ) : (
            <>
              {!ready && !failed && (
                <div
                  className="absolute inset-0 flex items-center justify-center text-[11px] pointer-events-none"
                  role="status"
                  style={{ color: '#cbd5e1' }}
                >
                  {lang !== 'en' ? 'جاري تحميل فيديو المهارة…' : 'Loading skill video…'}
                </div>
              )}
              {failed && (
                <div
                  className="absolute inset-0 flex items-center justify-center text-[11px] px-3 text-center"
                  role="status"
                  style={{ color: '#cbd5e1' }}
                >
                  {lang !== 'en' ? 'الفيديو غير متاح حاليًا.' : 'This clip is not available right now.'}
                </div>
              )}
              <video
                ref={videoRef}
                key={url}
                src={activeSrc}
                controls
                autoPlay
                playsInline
                preload="metadata"
                dir="ltr"
                muted
                onLoadedMetadata={(event) => {
                  if (!url || event.currentTarget.currentSrc !== new URL(url, window.location.href).href) return;
                  setLoadedUrl(url);
                  event.currentTarget.play().catch(() => {});
                }}
                onError={(event) => {
                  if (url && event.currentTarget.currentSrc === new URL(url, window.location.href).href) setFailedUrl(url);
                }}
                className={`w-full h-full object-contain ${failed ? 'hidden' : 'block'}`}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};

// Shared "terms explained" block for ability text and champion tips: detects
// the jargon that actually appears and explains it in plain Arabic.
const TermExplanations: React.FC<{ text: string; lang: Lang; accentText: string }> = ({
  text,
  lang,
  accentText,
}) => {
  const terms = detectAbilityTerms(text);
  if (!terms.length) return null;
  return (
    <div className="rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="text-[11px] font-extrabold mb-1" style={{ color: accentText }}>
        {lang === 'en' ? `Terms explained (${terms.length})` : `مصطلحات مشروحة (${terms.length})`}
      </div>
      <ul className="text-[11px] leading-relaxed space-y-0.5" style={{ color: 'var(--text-secondary)' }}>
        {terms.map((term) => (
          <li key={term.id}>
            <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
              {abilityTermLabel(term, lang)}:
            </span>{' '}
            {abilityTermExplain(term, lang)}
          </li>
        ))}
      </ul>
    </div>
  );
};

const formatBuildTabLabel = (raw: string, champId: string, idx: number, lang: Lang): string => {
  let clean = raw
    .replace(new RegExp(`^${champId}\\s*[—\\-–:]\\s*`, 'i'), '')
    .replace(/^(?:أو\s*بديل|بديل|Alt|Alternative)\s*[:—\-–]\s*/i, '')
    .replace(/^(?:TOP|JUNGLE|MID|ADC|BOT|SUPPORT)\s*[—\-–]\s*/i, '')
    .trim();
  if (!clean || /^البيلد\s*الأساسي$/i.test(clean) || /^Core\s*Meta$/i.test(clean)) {
    return idx === 0 ? (lang !== 'en' ? 'الأساسي' : 'Core') : clean;
  }
  return clean;
};

const stripHtmlText = (html: string) => html.replace(/<[^>]+>/g, '');

const CHAMPION_ID_DISPLAY: Record<string, string> = {
  RekSai: "Rek'Sai",
  MissFortune: 'Miss Fortune',
  TwistedFate: 'Twisted Fate',
  DrMundo: 'Dr. Mundo',
  XinZhao: 'Xin Zhao',
  JarvanIV: 'Jarvan IV',
  LeeSin: 'Lee Sin',
  MasterYi: 'Master Yi',
  TahmKench: 'Tahm Kench',
  KogMaw: 'Kog’Maw',
  VelKoz: 'Vel’Koz',
  ChoGath: 'Cho’Gath',
  KaiSa: 'Kai’Sa',
  LeBlanc: 'LeBlanc',
  MonkeyKing: 'Wukong',
};

/** DDragon ids like "RekSai"/"MissFortune" -> readable champion names. */
function formatChampionId(id: string): string {
  if (!id) return '';
  if (CHAMPION_ID_DISPLAY[id]) return CHAMPION_ID_DISPLAY[id];
  return id.replace(/([a-z])([A-Z])/g, '$1 $2');
}

// Live stats may key these champions as "K'Sante" / "Kog'Maw" / "Rek'Sai"
// (or lower-case) while the directory looks them up by DDragon id
// (KSante / KogMaw / RekSai). Normalize those keys so the lookup hits.
const CHAMPION_STAT_KEY_ALIASES: Record<string, string> = {
  ksante: 'KSante',
  kogmaw: 'KogMaw',
  reksai: 'RekSai',
};

function normalizeChampionStatKeys(
  stats: Record<string, ChampionLiveStat>
): Record<string, ChampionLiveStat> {
  const normalized: Record<string, ChampionLiveStat> = {};
  for (const [key, value] of Object.entries(stats)) {
    const alias = CHAMPION_STAT_KEY_ALIASES[key.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()];
    normalized[alias || key] = value;
  }
  return normalized;
}

/** Arabic labels for MobaLane ids (used on build cards / modals). */
function laneArLabel(lane: string): string {
  switch (lane.toLowerCase()) {
    case 'top':
      return 'المسار العلوي';
    case 'jungle':
      return 'الغابة (الجانجل)';
    case 'mid':
      return 'المسار الأوسط';
    case 'adc':
      return 'المسار السفلي (ADC)';
    case 'support':
      return 'الدعم';
    default:
      return lane;
  }
}

// Riot's champion tips use the LoL PC keys (Q/W/E/R/Ult). On Wild Rift pages
// the same advice must speak Wild Rift (1/2/3/4).
const toWildRiftTerms = (text: string, lang: Lang) =>
  text
    .replace(/\bQ\b/g, lang === 'en' ? 'Skill 1' : 'المهارة 1')
    .replace(/\bW\b/g, lang === 'en' ? 'Skill 2' : 'المهارة 2')
    .replace(/\bE\b/g, lang === 'en' ? 'Skill 3' : 'المهارة 3')
    .replace(/\bR\b/gi, lang === 'en' ? 'Ult' : 'المهارة الخارقة')
    .replace(/\bUlt(?:imate)?\b/gi, lang === 'en' ? 'Ult' : 'المهارة الخارقة');

function buildAbilitiesForChamp(
  detail: DDragonChampionDetail | null,
  champId: string,
  version: string,
  game: 'wild-rift' | 'lol-pc',
  lang: Lang
): AbilityMeta[] {
  const wrProfile = game === 'wild-rift' ? WILD_RIFT_PROFILES[champId] : undefined;
  const wrSkillBySlot = new Map((wrProfile?.skills || []).map((s) => [s.slot === 'Passive' ? 'P' : s.slot, s]));

  // Wild Rift-exclusive champions (e.g. Norra) have no LoL PC Data Dragon entry,
  // so build their abilities directly from WILD_RIFT_PROFILES + wildRiftAbilityVideos.
  if (!detail) {
    if (!wrProfile?.skills?.length) return [];
    const slots: Array<'P' | '1' | '2' | '3' | '4'> = ['P', '1', '2', '3', '4'];
    return slots
      .map((slotKey): AbilityMeta | null => {
        const wrSk = wrSkillBySlot.get(slotKey);
        if (!wrSk) return null;
        return {
          key: slotKey,
          name: lang !== 'en' ? `${wrSk.nameAr} (${wrSk.nameEn})` : wrSk.nameEn,
          desc: lang !== 'en' ? wrSk.descAr : wrSk.descEn,
          icon: wrSk.icon || '',
          fallbackIcon: wrSk.icon || '',
          cd: slotKey === 'P' ? 'Passive' : '',
          cost: '',
          videoUrl: getWildRiftAbilityVideo(champId, slotKey),
        };
      })
      .filter((x): x is AbilityMeta => x !== null);
  }

  return [
    {
      key: 'P',
      name: wrSkillBySlot.get('P')
        ? lang !== 'en'
          ? `${wrSkillBySlot.get('P')!.nameAr} (${wrSkillBySlot.get('P')!.nameEn})`
          : wrSkillBySlot.get('P')!.nameEn
        : detail.passive.name,
      desc: wrSkillBySlot.get('P')
        ? lang !== 'en'
          ? wrSkillBySlot.get('P')!.descAr
          : wrSkillBySlot.get('P')!.descEn
        : stripHtmlText(detail.passive.description),
      icon: wrSkillBySlot.get('P')?.icon || getDDragonPassiveIcon(version, detail.passive.image.full),
      fallbackIcon: getDDragonPassiveIcon(version, detail.passive.image.full),
      cd: 'Passive',
      cost: '',
      videoUrl:
        game === 'lol-pc' ? officialAbilityVideo(detail.key, 'P') : getWildRiftAbilityVideo(champId, 'P'),
    },
    ...detail.spells.map((sp, i) => {
      // Wild Rift uses 1 / 2 / 3 / 4 as keybinds; show the fourth skill as Ult (4) in Arabic.
      const slotKey = game === 'wild-rift' ? ['1', '2', '3', '4'][i] : ['Q', 'W', 'E', 'R'][i];
      const wrSk = wrSkillBySlot.get(slotKey);
      return {
        key: slotKey,
        name: wrSk
          ? lang !== 'en'
            ? `${wrSk.nameAr} (${wrSk.nameEn})`
            : wrSk.nameEn
          : sp.name,
        desc: wrSk ? (lang !== 'en' ? wrSk.descAr : wrSk.descEn) : stripHtmlText(sp.description),
        icon: wrSk?.icon || getDDragonSpellIcon(version, sp.image.full),
        fallbackIcon: getDDragonSpellIcon(version, sp.image.full),
        // Cooldowns and costs on this page come from the LoL PC data file;
        // never present them as Wild Rift numbers.
        cd: wrSk ? '' : `${sp.cooldownBurn}s`,
        cost: wrSk || sp.costBurn === '0' ? '' : sp.costBurn,
        // Wild Rift has its own kit and its own preview clips, so each game uses
        // its own source.
        videoUrl:
          game === 'lol-pc'
            ? officialAbilityVideo(detail.key, ['Q', 'W', 'E', 'R'][i])
            : getWildRiftAbilityVideo(champId, slotKey),
      };
    }),
  ];
}

function resolveAbilityFromToken(token: string, abilities: AbilityMeta[]): AbilityMeta | undefined {
  if (!abilities || abilities.length === 0) return undefined;
  const raw = token.trim();
  const stripped = raw.replace(/[()]/g, '').trim();
  const low = stripped.toLowerCase();

  // Exact or contained ability name match (e.g. "Decisive Strike")
  if (low.length >= 3) {
    const byName = abilities.find((ab) => {
      const abLow = ab.name.toLowerCase();
      return abLow === low || abLow.includes(`(${low})`) || abLow.startsWith(`${low} (`);
    });
    if (byName) return byName;
  }

  if (
    low === 'p' ||
    low === 'passive' ||
    low === 'الـ passive' ||
    low === 'الباسيف' ||
    low === 'الpassive' ||
    stripped === 'المهارة الكامنة'
  ) {
    return abilities[0];
  }
  if (/^(q[123]?|1|skill\s*1|المهارة\s*1)$/i.test(stripped)) return abilities[1];
  if (/^(w[123]?|2|skill\s*2|المهارة\s*2)$/i.test(stripped)) return abilities[2];
  if (/^(e[123]?|3|skill\s*3|المهارة\s*3)$/i.test(stripped)) return abilities[3];
  if (
    /^(r[123]?|4|ult|ultimate|ألت(?:\s*\(4\))?|الألتميت(?:\s*\(ult\))?)$/i.test(stripped) ||
    /^المهارة الخارقة(?:\s*\(ult\))?$/i.test(stripped)
  )
    return abilities[4];
  return undefined;
}

interface ChampionsDirectoryViewProps {
  game: 'wild-rift' | 'lol-pc';
  lang: Lang;
  liveVersion: string;
  allChampions: DDragonChampionSummary[];
  allItems: Record<string, DDragonItemInfo>;
  allSpells: DDragonSummonerSpell[];
  loadingChampions: boolean;
  curatedBuilds: MobaBuild[];
  tricks: TrickEntry[];
  searchQuery: string;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  navResetNonce: number;
}

const ARABIC_CHAMP_ALIASES: Record<string, string> = {
  اهري: 'ahri',
  ياسو: 'yasuo',
  يون: 'yone',
  زيد: 'zed',
  جيكس: 'jax',
  جينكس: 'jinx',
  لوكس: 'lux',
  ليسين: 'leesin',
  'لي سين': 'leesin',
  داريوس: 'darius',
  جارين: 'garen',
  غارين: 'garen',
  تيمو: 'teemo',
  براوم: 'braum',
  ثريش: 'thresh',
  مورجانا: 'morgana',
  مورغانا: 'morgana',
  كايسا: 'kaisa',
  ازريال: 'ezreal',
  فاروس: 'varus',
  اكالي: 'akali',
  ايريليا: 'irelia',
  يومي: 'yuumi',
  ميليو: 'milio',
  اش: 'ashe',
  فاين: 'vayne',
  كاتارينا: 'katarina',
  فيز: 'fizz',
  ايكو: 'ekko',
  سيلس: 'sylas',
  سايلس: 'sylas',
  جين: 'jhin',
  درايفن: 'draven',
  لوسيان: 'lucian',
  سينا: 'senna',
  سيرافين: 'seraphine',
  سيت: 'sett',
  مورديكايزر: 'mordekaiser',
  فيجو: 'viego',
  بايك: 'pyke',
};

function normalizeArQuery(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

function parseReleaseTs(dateStr?: string): number {
  if (!dateStr) return 0;
  const parsed = Date.parse(dateStr);
  return Number.isNaN(parsed) ? 0 : parsed;
}

const CHAMPION_CUSTOM_TIPS: Record<string, { allyAr: string[]; allyEn: string[]; enemyAr: string[]; enemyEn: string[] }> = {
  mel: {
    allyAr: [
      'استخدمي مهارة W (Rebuttal) في اللحظة المناسبة لعكس المقذوفات والقدرات الخطيرة على أصحابها.',
      'راكمي علامات التأثير الكامن (Searing Brilliance) على الهدف بالقدرات والضربات الأساسية قبل تفجيرها بـ R.',
      'اضبطي مسافة Q وE للسيطرة على موجة الجنود والضغط على الخصم من بعيد بأمان.',
    ],
    allyEn: [
      'Time W (Rebuttal) carefully to reflect key enemy projectiles and crowd control back at them.',
      'Stack your passive marks with abilities and auto-attacks before executing with R.',
      'Use Q and E at max range to poke safely and control minion waves.',
    ],
    enemyAr: [
      'لا تستخدم قدراتك الأساسية (مثل الصعق أو السحب) بينما ما زالت W جاهزة لديها، بل انتظر استهلاكها أولًا.',
      'تحرّك بزاوية لتفادي Q وE، وحاول تقليص المسافة معها عندما تكون قدراتها الدفاعية في مدة الانتظار.',
      'احذر البقاء بصحة منخفضة عند تراكم علامات تأثيرها الكامن عليك لأن قدرتها القصوى تنفجر من أي مسافة.',
    ],
    enemyEn: [
      'Bait out Mel’s W (Rebuttal) before committing key projectiles or crowd control.',
      'Sidestep her Q and E and punish her when her defensive cooldowns are down.',
      'Watch your passive stacks at low HP—her ultimate can execute from anywhere.',
    ],
  },
  lux: {
    allyAr: [
      'استغلي التأثير الكامن (Illumination) واضربي ضربةً أساسيةً بعد كل قدرة لتحقيق أعلى ضرر في المسار.',
      'احتفظي بـ Q (Light Binding) للدفاع ضد المباغتات أو عند التأكد من إصابة الخصم.',
      'يمكنك استخدام E للإبطاء وكشف المناطق المظلمة قبل الدخول إليها.',
    ],
    allyEn: [
      'Weave auto-attacks between abilities to proc your Illumination passive for maximum burst.',
      'Save Q (Light Binding) to peel divers or guarantee a full combo.',
      'Use E to scout brush and zone enemies off waves.',
    ],
    enemyAr: [
      'تحرّك يمينًا ويسارًا باستمرار لتفادي Q، وإذا أخطأتها يمكنك الهجوم عليها فورًا.',
      'ابقَ خلف الجنود لصد Q، واشترِ مقاومة التثبيت أو أداة التطهير إذا كان ضررها المفاجئ مرتفعًا.',
      'قلّص المسافة إليها سريعًا لأنها ضعيفة في القتال القريب دون Q.',
    ],
    enemyEn: [
      'Stay behind minions and sidestep her Q; punish her aggressively whenever it is on cooldown.',
      'Build early Magic Resist or Tenacity to survive her full-combo burst.',
      'Close the gap quickly—Lux is immobile and vulnerable once her snare misses.',
    ],
  },
  ambessa: {
    allyAr: [
      'استخدمي الاندفاع من التأثير الكامن بعد كل قدرة للتحرك بين الضربات واستعادة الطاقة.',
      'احتفظي بـ W لصد الضربات القوية في التبادلات، وادخلي بـ R على حامل الضرر المعزول.',
    ],
    allyEn: [
      'Chain passive dashes between abilities to stick to targets and refund energy.',
      'Save W to absorb burst trades and look for R angles onto isolated carries.',
    ],
    enemyAr: [
      'اشترِ أداة تقليل العلاج مبكرًا وحاول تثبيتها لأن حركتها السريعة تعتمد على استخدام القدرات.',
      'تفرّقوا في القتال الجماعي حتى لا تصيب أكثر من لاعب بقدرتها القصوى وتكسب حاجزًا وصحةً.',
    ],
    enemyEn: [
      'Lock her down with hard CC and build early Anti-Heal to curb her sustain.',
      'Avoid lining up so she cannot catch multiple targets with her R.',
    ],
  },
  aurora: {
    allyAr: [
      'فعّلي التأثير الكامن بثلاث ضربات أو قدرات لاكتساب سرعة حركة وعلاج والفوز بالتبادلات.',
      'استخدمي W للاختفاء وإعادة التمركز، وR لعزل الأعداء في القتال الجماعي.',
    ],
    allyEn: [
      'Trigger your 3-hit passive for bonus movement speed and healing in trades.',
      'Use W to reposition safely and R to trap priority targets in teamfights.',
    ],
    enemyAr: [
      'ابتعد عن حواف قدرتها القصوى وانتظر انتهاء W قبل استخدام قدراتك الأساسية.',
    ],
    enemyEn: [
      'Respect her R boundary and wait out her W invisibility before committing key spells.',
    ],
  },
};

function getFallbackTips(champ: { id: string; name: string; role?: string }, lang: Lang): { allytips: string[]; enemytips: string[] } {
  const key = champ.id.toLowerCase();
  const custom = CHAMPION_CUSTOM_TIPS[key];
  if (custom) {
    return {
      allytips: lang !== 'en' ? custom.allyAr : custom.allyEn,
      enemytips: lang !== 'en' ? custom.enemyAr : custom.enemyEn,
    };
  }
  const role = (champ.role || '').toLowerCase();
  const isSupport = role.includes('support');
  const isMage = role.includes('mage');
  const isMarksman = role.includes('marksman') || role.includes('adc');
  const isAssassin = role.includes('assassin');
  const isTank = role.includes('tank');

  if (lang !== 'en') {
    const allytips = isSupport
      ? [
          `ركّز على حماية حامل الضرر وتوفير الرؤية حول الأهداف المهمة باستخدام ${champ.name}.`,
          'احتفظ بقدرات التحكم أو الحماية لصد هجمات أبطال الاغتيال أثناء القتال.',
        ]
      : isMarksman
      ? [
          `حافظ على مسافتك في القتال الجماعي واضرب أقرب هدف آمن باستخدام ${champ.name}.`,
          'اهتم بجمع الجنود في بداية المباراة واستغل تفوقك بعد أول أو ثاني أداة أساسية.',
        ]
      : isAssassin
      ? [
          `انتظر انتهاء قدرات التحكم لدى الخصم قبل الدخول بـ ${champ.name} على حامل الضرر.`,
          'استغل التجوال والالتفاف من المناطق المظلمة لاقتناص الأهداف المعزولة.',
        ]
      : isTank
      ? [
          `ابدأ القتالات لصالح فريقك بـ ${champ.name} وامتص الضرر عن حاملي الضرر.`,
          'راقب تمركز فريقك قبل الاندفاع حتى يتمكنوا من متابعة الهجوم معك.',
        ]
      : isMage
      ? [
          `اضغط على الخصم من مسافة آمنة واحتفظ بقدرات التحكم لوقت الحاجة.`,
          'ادفع موجة الجنود سريعًا قبل التحرك لمساعدة الغابة أو المسارات الأخرى.',
        ]
      : [
          `استغل قوة ${champ.name} في التبادلات القصيرة وادخل عندما تكون قدرات الخصم في مدة الانتظار.`,
          'راقب الخريطة باستمرار واستفد من تفوقك في المسارات الجانبية أو القتالات الجماعية.',
        ];
    const enemytips = [
      `راقب مدد انتظار مهارات ${champ.name} الأساسية واستغلها للدخول في تبادل ضربات.`,
      'حافظ على تمركزك في القتال الجماعي واشترِ أدوات دفاعية مناسبة (درع / مقاومة سحر / تقليل الشفاء) حسب نوع ضرره.',
    ];
    return { allytips, enemytips };
  }

  const allytips = isSupport
    ? [
        `Focus on peeling your carries and controlling vision around objectives with ${champ.name}.`,
        'Hold your key crowd control or utility spells for enemy divers.',
      ]
    : isMarksman
    ? [
        `Maintain safe positioning in teamfights and hit the closest priority target with ${champ.name}.`,
        'Focus on consistent farming early to hit your core item spikes.',
      ]
    : isAssassin
    ? [
        `Wait for key enemy crowd control to be used before diving the backline with ${champ.name}.`,
        'Look for flanks from fog of war to catch isolated targets.',
      ]
    : isTank
    ? [
        `Engage when your team is in range to follow up and absorb frontline damage with ${champ.name}.`,
        'Peel for your carries if enemy divers threaten your backline.',
      ]
    : [
        `Trade around ${champ.name}'s key ability cooldowns and manage wave control.`,
        'Track the enemy jungler before committing to extended trades.',
      ];
  const enemytips = [
    `Track ${champ.name}'s key cooldowns and punish aggressively when they are down.`,
    'Position carefully in teamfights and itemize defensively against their primary damage type.',
  ];
  return { allytips, enemytips };
}

function simplifyChampionTip(tip: string, lang: Lang): string {
  if (lang === 'en') return tip;
  // The explanation standard is simple, correct fusha: dialect words and
  // English terms buried mid-sentence become plain Arabic, never the reverse.
  return tip
    .replace(/الباسيف/g, 'المهارة الكامنة')
    .replace(/الألتميت|الألت(?![\u0600-\u06FF])/g, 'المهارة الخارقة')
    .replace(/الـ\s*Cooldown|الكولداون/g, 'زمن الانتظار')
    .replace(/الـ\s*CC|\bCC\b/g, 'تأثيرات التحكم')
    .replace(/الدم \(HP\)|\bHP\b/g, 'الصحة')
    .replace(/الضرر \(AD\)|\bAD\b/g, 'ضرر الهجوم')
    .replace(/السحر \(AP\)|\bAP\b/g, 'قوة المهارات')
    .replace(/الهيل/g, 'العلاج')
    .replace(/تيمك/g, 'فريقك')
    .replace(/يعمل ضرر/g, 'يلحق ضررًا')
    .replace(/%(\d+(?:\.\d+)?)/g, '$1%')
    .replace(/([.!?])(?=[\u0600-\u06FF])/g, '$1 ')
    .replace(/[ \t]{2,}/g, ' ');
}

export const ChampionsDirectoryView: React.FC<ChampionsDirectoryViewProps> = ({
  game,
  lang,
  liveVersion,
  allChampions,
  allItems,
  allSpells,
  loadingChampions,
  curatedBuilds,
  tricks,
  searchQuery,
  savedIds,
  onToggleSave: _onToggleSave,
  navResetNonce,
}) => {
  const [subTab, setSubTab] = useState<'all' | 'builds' | 'runes' | 'items' | 'spells' | 'tricks' | 'patches' | 'modes'>(() => {
    const parts = getRouteParts();
    const tab = parts[1];
    if (tab === 'builds' || tab === 'runes' || tab === 'items' || tab === 'spells' || tab === 'tricks' || tab === 'patches' || tab === 'modes' || tab === 'all') {
      return tab;
    }
    return 'all';
  });
  const [modeRoute, setModeRoute] = useState<{ mode: 'arena' | 'aram'; part: 'guide' | 'cards' | 'items'; cardSlug?: string }>(() => {
    const parts = getRouteParts();
    const m = parts[2] === 'aram' ? 'aram' : 'arena';
    const p = parts[3] === 'guide' || parts[3] === 'items' || parts[3] === 'cards' ? parts[3] : 'cards';
    const slug = parts[3] === 'cards' && parts[4] ? decodeURIComponent(parts[4]) : undefined;
    return { mode: m, part: p, cardSlug: slug };
  });
  const [tricksFilter, setTricksFilter] = useState<'all' | 'mechanics' | 'macro' | 'pc' | 'champions'>('all');
  const [patchKindFilter, setPatchKindFilter] = useState<'all' | 'buff' | 'nerf' | 'adjust'>('all');
  const [tricksDiffFilter, setTricksDiffFilter] = useState<'all' | 'basic' | 'intermediate' | 'pro'>('all');
  const [roleFilter, setRoleFilter] = useState<string>(() => {
    const r = getRouteQueryParam('role').trim();
    const valid = ['all', 'new', 'Fighter', 'Mage', 'Assassin', 'Marksman', 'Tank', 'Support'];
    const match = valid.find((v) => v.toLowerCase() === r.toLowerCase());
    return match || 'all';
  });
  const [localChampSearch, setLocalChampSearch] = useState<string>('');
  const [champSort, setChampSort] = useState<'newest' | 'winrate' | 'az' | 'za' | 'difficulty' | 'attack'>('newest');
  const [liveStatsMap, setLiveStatsMap] = useState<Record<string, ChampionLiveStat>>(() => normalizeChampionStatKeys(WR_CHAMPION_STATS));
  const [wildRiftBaseStats, setWildRiftBaseStats] = useState<Record<string, WildRiftChampionBaseStats>>({});
  const [activeChamp, setActiveChamp] = useState<DDragonChampionSummary | null>(() => {
    const parts = getRouteParts();
    if (parts[1] === 'modes') return null;
    const champSlug = parts[2];
    if (champSlug && allChampions.length > 0) {
      return allChampions.find((c) => c.id.toLowerCase() === champSlug.toLowerCase()) || null;
    }
    return null;
  });
  const [champReturnTab, setChampReturnTab] = useState<'all' | 'builds'>('all');
  // Every champion page opens on the passive, like the official client page.
  // Without this, the previous champion's selected slot carried over.
  useEffect(() => {
    setSelectedAbilityIdx(0);
  }, [activeChamp?.id]);
  const scrollBeforeChampRef = useRef<number>(0);
  const prevActiveChampRef = useRef<DDragonChampionSummary | null>(activeChamp);

  const openChampion = (champ: DDragonChampionSummary, fromTab: 'all' | 'builds' = 'all') => {
    scrollBeforeChampRef.current = window.scrollY;
    setChampReturnTab(fromTab);
    setActiveChamp(champ);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const closeChampion = () => {
    setActiveChamp(null);
    setSubTab(champReturnTab);
  };

  React.useLayoutEffect(() => {
    const prev = prevActiveChampRef.current;
    prevActiveChampRef.current = activeChamp;
    if (prev && !activeChamp && scrollBeforeChampRef.current > 0) {
      const targetY = scrollBeforeChampRef.current;
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      });
    }
  }, [activeChamp]);

  useEffect(() => {
    if (game !== 'wild-rift') return;
    let mounted = true;
    fetchBootstrapSlice<{ ok?: boolean; stats?: typeof liveStatsMap }>(
      'championStats',
      '/api/champion-stats',
      15 * 60 * 1000,
      5000
    ).then((d) => {
      if (mounted && d?.ok && d?.stats && Object.keys(d.stats).length > 0) {
        // Merge live stats over the bundled ones: champions missing from
        // the live payload keep their static numbers instead of losing them.
        setLiveStatsMap((prev) => ({ ...prev, ...normalizeChampionStatKeys(d.stats!) }));
      }
    });
    return () => {
      mounted = false;
    };
  }, [game]);

  useEffect(() => {
    if (game !== 'wild-rift') return;
    let mounted = true;
    getWildRiftBaseStats()
      .then((stats) => { if (mounted) setWildRiftBaseStats(stats); })
      .catch(() => { if (mounted) setWildRiftBaseStats({}); });
    return () => { mounted = false; };
  }, [game]);
  const openItemInItemsPage = (itemName: string, itemId?: string) => {
    const slug = game === 'lol-pc' && itemId ? lolItemUrlSegment(itemId) : itemName;
    navigateRoute(`/items/${game}/${encodeURIComponent(slug)}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };
  const [selectedBuildIdx, setSelectedBuildIdx] = useState<number>(0);
  const [selectedBuildCard, setSelectedBuildCard] = useState<MobaBuild | null>(null);
  const [selectedBuildDetail, setSelectedBuildDetail] = useState<DDragonChampionDetail | null>(null);
  useEffect(() => {
    let active = true;
    if (!selectedBuildCard?.championKey) {
      setSelectedBuildDetail(null);
      return;
    }
    fetchChampionDetail(liveVersion, selectedBuildCard.championKey, lang)
      .then((d) => {
        if (active) setSelectedBuildDetail(d);
      })
      .catch(() => {
        if (active) setSelectedBuildDetail(null);
      });
    return () => {
      active = false;
    };
  }, [selectedBuildCard?.championKey, liveVersion, lang]);
  const [buildLaneFilter, setBuildLaneFilter] = useState<string>('all');
  const [selectedSkinNum, setSelectedSkinNum] = useState<number>(0);

  useEffect(() => {
    if (activeChamp) {
      window.dispatchEvent(
        new CustomEvent('horus-backdrop-change', {
          detail: {
            img: getDDragonSplash(activeChamp.id, selectedSkinNum),
            glow:
              game === 'wild-rift'
                ? 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(59, 130, 246, 0.24), transparent 68%)'
                : 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139, 92, 246, 0.24), transparent 68%)',
          },
        })
      );
    } else {
      window.dispatchEvent(new CustomEvent('horus-backdrop-change', { detail: { img: null } }));
    }
    return () => {
      window.dispatchEvent(new CustomEvent('horus-backdrop-change', { detail: { img: null } }));
    };
  }, [activeChamp, selectedSkinNum, game]);
  const [selectedAbilityIdx, setSelectedAbilityIdx] = useState<number>(0);
  const [openSkillDetail, setOpenSkillDetail] = useState<number | null>(null);
  const [expandedPrimaryRunes, setExpandedPrimaryRunes] = useState<boolean>(false);
  const [expandedSecondaryRunes, setExpandedSecondaryRunes] = useState<boolean>(false);
  const [expandedWildRiftPrimary, setExpandedWildRiftPrimary] = useState<boolean>(false);
  const [expandedWildRiftSecondary, setExpandedWildRiftSecondary] = useState<boolean>(false);
  const [champViewTab, setChampViewTab] = useState<'kit' | 'lore'>('kit');
  const [champDetail, setChampDetail] = useState<DDragonChampionDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [verifiedBuild, setVerifiedBuild] = useState<VerifiedBuildOverride | null>(null);
  const [detailedCombos, setDetailedCombos] = useState<DetailedComboEntry[] | null>(null);
  const [championGuide, setChampionGuide] = useState<ChampionGuideEntry | null>(null);
  const [altBuild, setAltBuild] = useState<AltBuildEntry | null>(null);
  const [showAltBuild, setShowAltBuild] = useState(false);
  const [expandedComboIdx, setExpandedComboIdx] = useState<number | null>(null);

  useEffect(() => {
    setExpandedPrimaryRunes(false);
    setExpandedSecondaryRunes(false);
    setExpandedWildRiftPrimary(false);
    setExpandedWildRiftSecondary(false);
    setExpandedComboIdx(null);
    setShowAltBuild(false);
  }, [activeChamp?.id, game, selectedBuildIdx]);

  useEffect(() => {
    if (!activeChamp?.id) {
      setVerifiedBuild(null);
      setDetailedCombos(null);
      setChampionGuide(null);
      setAltBuild(null);
      return;
    }
    let alive = true;
    loadVerifiedBuild(game, activeChamp.id).then((vb) => {
      if (alive) setVerifiedBuild(vb);
    });
    loadDetailedCombos(game, activeChamp.id, lang).then((dc) => {
      if (alive) setDetailedCombos(dc);
    });
    loadChampionGuide(game, activeChamp.id, lang).then((cg) => {
      if (alive) setChampionGuide(cg);
    });
    loadAltBuild(game, activeChamp.id, lang).then((ab) => {
      if (alive) setAltBuild(ab);
    });
    return () => {
      alive = false;
    };
  }, [activeChamp?.id, game, lang]);

  const accent = game === 'lol-pc' ? '#8c661c' : '#0284c7';
  // Readable text tone for headings/labels (accent itself is tuned for fills).
  const accentText = game === 'lol-pc' ? 'var(--game-lol-text)' : 'var(--game-wr-text)';
  const BackIcon = lang !== 'en' ? ArrowRight : ArrowLeft;
  const activeChampionLoreProfile = activeChamp
    ? getChampionLoreProfile(activeChamp.id, activeChamp.tags || [], activeChamp.name)
    : null;

  // Restore and keep activeChamp localized whenever allChampions updates (e.g. on language switch)
  useEffect(() => {
    if (allChampions.length === 0) return;
    const parts = getRouteParts();
    const champSlug = parts[1] === 'modes' ? undefined : parts[2];
    const targetId = activeChamp?.id || champSlug;
    if (!targetId) return;
    const found = allChampions.find((c) => c.id.toLowerCase() === targetId.toLowerCase());
    if (
      found &&
      (!activeChamp ||
        activeChamp.id !== found.id ||
        activeChamp.name !== found.name ||
        activeChamp.title !== found.title ||
        activeChamp.nameEn !== found.nameEn)
    ) {
      setActiveChamp(found);
    }
  }, [allChampions]);

  // Keep URL hash synced with current game, subTab, and activeChamp
  useEffect(() => {
    const parts = getRouteParts();
    // Avoid clobbering a deep champion URL while allChampions is still loading
    if (parts[0] === game && parts[2] && !activeChamp && allChampions.length === 0) return;
    if (parts[0] && parts[0] !== game) return;
    const baseRoute = activeChamp
      ? `/${game}/${champReturnTab}/${activeChamp.id}`
      : subTab === 'modes'
      ? `/${game}/modes/${modeRoute.mode}/${modeRoute.part}${modeRoute.part === 'cards' && modeRoute.cardSlug ? `/${encodeURIComponent(modeRoute.cardSlug)}` : ''}`
      : `/${game}/${subTab}`;
    const nextHash = lang === 'en' ? `/en${baseRoute}` : baseRoute;
    if (window.location.pathname !== nextHash) {
      // Normalize bare #/lol-pc or #/wild-rift without adding a duplicate history entry
      if (parts.length <= 1 && !activeChamp) {
        window.history.replaceState(null, '', nextHash);
      } else {
        window.history.pushState(null, '', nextHash);
      }
    }
  }, [game, subTab, activeChamp, champReturnTab, allChampions.length, modeRoute, lang]);

  // Support browser/phone back button cleanly
  useEffect(() => {
    const handlePopState = () => {
      const parts = getRouteParts();
      if (parts[0] !== game) return;
      const tab = parts[1];
      const champSlug = parts[2];
      if (tab === 'all' || tab === 'builds' || tab === 'runes' || tab === 'items' || tab === 'spells' || tab === 'tricks' || tab === 'patches' || tab === 'modes') {
        setSubTab(tab);
      }
      if (tab === 'modes') {
        const m = parts[2] === 'aram' ? 'aram' : 'arena';
        const p = parts[3] === 'guide' || parts[3] === 'items' || parts[3] === 'cards' ? parts[3] : 'cards';
        const slug = parts[3] === 'cards' && parts[4] ? decodeURIComponent(parts[4]) : undefined;
        setModeRoute({ mode: m, part: p, cardSlug: slug });
        setActiveChamp(null);
        return;
      }
      const r = getRouteQueryParam('role').trim();
      if (r) {
        const valid = ['all', 'new', 'Fighter', 'Mage', 'Assassin', 'Marksman', 'Tank', 'Support'];
        const match = valid.find((v) => v.toLowerCase() === r.toLowerCase());
        if (match) setRoleFilter(match);
      }
      if (!champSlug) {
        setActiveChamp(null);
      } else if (allChampions.length > 0) {
        const found = allChampions.find((c) => c.id.toLowerCase() === champSlug.toLowerCase());
        if (found) setActiveChamp(found);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [allChampions, game]);

  const prevNavResetNonceRef = React.useRef(navResetNonce);
  useEffect(() => {
    if (navResetNonce !== prevNavResetNonceRef.current) {
      prevNavResetNonceRef.current = navResetNonce;
      setActiveChamp(null);
    }
  }, [navResetNonce]);

  useEffect(() => {
    setSelectedBuildIdx(0);
    setSelectedSkinNum(0);
    setSelectedAbilityIdx(0);
    setChampViewTab('kit');
    if (!activeChamp) {
      setChampDetail(null);
      return;
    }
    let cancelled = false;
    setLoadingDetail(true);
    fetchChampionDetail(liveVersion, activeChamp.id, lang).then((detail) => {
      if (!cancelled) {
        setChampDetail(detail);
        setLoadingDetail(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeChamp, liveVersion, lang]);

  const roleLabelMap: Record<string, string> = {
    Fighter: 'مقاتل',
    Mage: 'ساحر',
    Assassin: 'قاتل',
    Marksman: 'رامي',
    Tank: 'مدافع',
    Support: 'داعم',
  };

  const ROLE_CLASS_ICON_MAP: Record<string, string> = {
    Fighter: '/roles/fighter.png',
    Mage: '/roles/mage.png',
    Assassin: '/roles/assassin.png',
    Marksman: '/roles/marksman.png',
    Tank: '/roles/tank.png',
    Support: '/roles/support.png',
  };

  // One-line explanation of the champion's main role, so "ساحر • قاتل" means
  // something to a beginner instead of being two labels.
  const roleExplainMap: Record<string, { ar: string; en: string }> = {
    Fighter: {
      ar: 'مقاتل: يبرع في القتال القريب ويمزج الضربات الأساسية بالمهارات.',
      en: 'Fighter: thrives in close combat, mixing attacks with abilities.',
    },
    Mage: {
      ar: 'ساحر: ضرره الأساسي سحري ويعتمد على مهاراته وقوة المهارات.',
      en: 'Mage: primary magic damage built around abilities and AP.',
    },
    Assassin: {
      ar: 'قاتل: يدخل بسرعة ليقضي على الهدف الضعيف ثم ينسحب.',
      en: 'Assassin: dives in, kills a squishy target, and gets out.',
    },
    Marksman: {
      ar: 'رامٍ: ضرر مستمر من مسافة بعيدة بالضربات الأساسية (AD).',
      en: 'Marksman: sustained ranged damage with basic attacks (AD).',
    },
    Tank: {
      ar: 'مدافع: يتحمل الضرر ويبدأ القتال الجماعي لصالح فريقه.',
      en: 'Tank: soaks damage and starts fights for the team.',
    },
    Support: {
      ar: 'داعم: يحمي فريقه ويهيئ فرص القتل بدل الاستئثار بها.',
      en: 'Support: protects the team and sets up kills.',
    },
  };

  const roles = [
    { id: 'all', labelAr: 'الكل', labelEn: 'ALL' },
    { id: 'new', labelAr: 'أحدث الأبطال', labelEn: 'NEW & REWORKED' },
    { id: 'Fighter', labelAr: 'مقاتل', labelEn: 'FIGHTER' },
    { id: 'Mage', labelAr: 'ساحر', labelEn: 'MAGE' },
    { id: 'Assassin', labelAr: 'قاتل', labelEn: 'ASSASSIN' },
    { id: 'Marksman', labelAr: 'رامي', labelEn: 'MARKSMAN' },
    { id: 'Tank', labelAr: 'مدافع', labelEn: 'TANK' },
    { id: 'Support', labelAr: 'داعم', labelEn: 'SUPPORT' },
  ];

  const q = (localChampSearch || searchQuery).trim().toLowerCase();

  const filteredChampions = useMemo(() => {
    const list = allChampions.filter((c) => {
      if (game === 'lol-pc' && c.id === 'Norra') return false;
      if (game === 'wild-rift' && !isChampionInWildRift(c.id)) {
        return false;
      }
      if (q) {
        const normQ = normalizeArQuery(q);
        const mappedId = ARABIC_CHAMP_ALIASES[normQ];
        const matchesDirect =
          [c.name, c.nameEn, c.id, c.title].filter(Boolean).some((value) => matchesSearch(String(value), q)) ||
          normalizeArQuery(c.name).includes(normQ);
        const matchesAlias = mappedId ? c.id.toLowerCase().includes(mappedId) : false;
        if (!matchesDirect && !matchesAlias) {
          return false;
        }
      }
      if (roleFilter === 'new') {
        const meta = CHAMPION_HISTORY_META[c.id];
        return meta?.recentPatchStatus === 'NEW' || meta?.recentPatchStatus === 'REWORK' || Number(c.key) > 880;
      }
      if (roleFilter !== 'all') {
        return c.tags.includes(roleFilter);
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const favA = savedIds.includes(`champ:${game}:${a.id}`);
      const favB = savedIds.includes(`champ:${game}:${b.id}`);
      if (favA !== favB) return Number(favB) - Number(favA);
      if (champSort === 'winrate') {
        const wrA = liveStatsMap[a.id]?.winRate || 0;
        const wrB = liveStatsMap[b.id]?.winRate || 0;
        return wrB - wrA;
      }
      if (champSort === 'az') return a.name.localeCompare(b.name);
      if (champSort === 'za') return b.name.localeCompare(a.name);
      if (champSort === 'difficulty') return b.info.difficulty - a.info.difficulty;
      if (champSort === 'attack') return b.info.attack - a.info.attack;
      // Sort by actual release date for the selected game (Wild Rift vs LoL PC), fallback to key
      const metaA = CHAMPION_HISTORY_META[a.id];
      const metaB = CHAMPION_HISTORY_META[b.id];
      const tsA = parseReleaseTs(game === 'wild-rift' ? metaA?.wrReleaseDate : metaA?.lolReleaseDate);
      const tsB = parseReleaseTs(game === 'wild-rift' ? metaB?.wrReleaseDate : metaB?.lolReleaseDate);
      if (tsA !== tsB) return tsB - tsA;
      return Number(b.key) - Number(a.key);
    });
  }, [allChampions, game, q, roleFilter, champSort, liveStatsMap, savedIds]);

  const gamePatches = PATCH_TIMELINE.filter((p) => p.game === game);
  const isComboTrick = (t: TrickEntry) =>
    !t.categoryEn.startsWith('PC ') &&
    (t.categoryEn === 'Champion Combos' ||
      t.categoryEn === 'Flash Buffers' ||
      /combo|كومبو/i.test(`${t.id} ${t.titleEn} ${t.titleAr} ${t.categoryAr}`));

  const gameTricks = tricks.filter((t) => !isComboTrick(t) && t.game === game);

  const MULTI_WORD_CHAMPS = [
    'Aurelion Sol',
    'Dr. Mundo',
    'Jarvan IV',
    "Kha'Zix",
    "Kog'Maw",
    'Lee Sin',
    'Master Yi',
    'Miss Fortune',
    'Renata Glasc',
    'Tahm Kench',
    'Twisted Fate',
    "Vel'Koz",
    'Xin Zhao',
  ];

  const champByToken = useMemo(() => {
    const map = new Map<string, DDragonChampionSummary>();
    for (const c of allChampions) {
      map.set(c.id.toLowerCase(), c);
      map.set(c.name.toLowerCase(), c);
      map.set(c.id.toLowerCase().replace(/[^a-z]/g, ''), c);
    }
    return map;
  }, [allChampions]);

  // Visual guide chips: every item, summoner spell, ability or champion named
  // in tricks/tips text renders as its picture with its name beside it, and
  // the chip tooltip explains it in simple Arabic (or English). A known name
  // is never left as a bare word inside a sentence.
  interface GuideChipItem {
    id: string;
    name: string;
    nameAr?: string;
    wr?: (typeof WILD_RIFT_ITEMS_DB)[string];
  }
  const guideItemByLabel = useMemo(() => {
    const map = new Map<string, GuideChipItem>();
    const bannedAr = /ملاك|إله|آلهة/;
    const arBase = (s?: string) =>
      (s || '').replace(/\s*\(.*$/, '').replace(/\s*—.*$/, '').trim();
    if (game === 'wild-rift') {
      for (const meta of Object.values(WILD_RIFT_ITEMS_DB)) {
        const entry: GuideChipItem = {
          id: meta.id,
          name: meta.name,
          nameAr: meta.nameAr && !bannedAr.test(meta.nameAr) ? meta.nameAr : undefined,
          wr: meta,
        };
        if (!map.has(meta.name)) map.set(meta.name, entry);
        const base = arBase(meta.nameAr);
        if (base && /[\u0600-\u06FF]/.test(base) && !bannedAr.test(base) && !map.has(base)) {
          map.set(base, entry);
        }
      }
    } else {
      for (const [id, info] of Object.entries(allItems)) {
        if (info?.name && !map.has(info.name)) map.set(info.name, { id, name: info.name });
      }
    }
    // Short forms guides actually write, resolved to the real item.
    const aliasTargets: Record<string, string> = {
      BotRK: 'Blade of the Ruined King',
      "Lord Dominik's": "Lord Dominik's Regards",
      "Zhonya's": "Zhonya's Hourglass",
      "Youmuu's": "Youmuu's Ghostblade",
      "Randuin's": "Randuin's Omen",
      'Doran Blade': "Doran's Blade",
      'Doran Ring': "Doran's Ring",
      'Doran Shield': "Doran's Shield",
    };
    const aliasFallbackIds: Record<string, string> = {
      BotRK: '3153',
      "Lord Dominik's": '3036',
      "Zhonya's": '3157',
      "Youmuu's": '3142',
      "Randuin's": '3143',
      'Doran Blade': '1055',
      'Doran Ring': '1056',
      'Doran Shield': '1054',
      'Long Sword': '1036',
      'Health Potion': '2003',
    };
    for (const [alias, target] of Object.entries(aliasTargets)) {
      const hit = map.get(target);
      if (hit && !map.has(alias)) map.set(alias, hit);
    }
    if (game !== 'wild-rift') {
      for (const [alias, id] of Object.entries(aliasFallbackIds)) {
        if (!map.has(alias)) map.set(alias, { id, name: aliasTargets[alias] || alias });
      }
    }
    return map;
  }, [game, allItems]);

  const guideSpellByLabel = useMemo(() => {
    const map = new Map<string, (typeof SUMMONER_SPELLS_INFO)[string]>();
    for (const info of Object.values(SUMMONER_SPELLS_INFO)) {
      map.set(info.nameEn, info);
      const base = info.nameAr.replace(/\s*\(.*$/, '').trim();
      if (base) map.set(base, info);
    }
    return map;
  }, []);

  const guideLabelPattern = useMemo(() => {
    const labels = [...guideItemByLabel.keys(), ...guideSpellByLabel.keys()]
      .filter((s) => s.length >= 3)
      .sort((a, b) => b.length - a.length)
      .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return labels.join('|');
  }, [guideItemByLabel, guideSpellByLabel]);

  const renderSkillPriorityIcons = (priority: string | string[], abilities: AbilityMeta[]) => {
    const steps = Array.isArray(priority)
      ? priority
      : String(priority)
          .split(/\s*(?:>|→|,|\/)\s*/)
          .map((s) => s.trim())
          .filter(Boolean);

    const resolved = steps
      .map((st) => ({ raw: st, ab: resolveAbilityFromToken(st, abilities) }))
      .filter((x) => Boolean(x.ab));

    if (resolved.length === 0) {
      return (
        <span
          className="text-[12px] font-bold tabular-nums px-2 py-0.5 rounded border"
          dir="ltr"
          style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)', color: accentText }}
        >
          {Array.isArray(priority) ? priority.join(' > ') : priority}
        </span>
      );
    }

    return (
      <div className="flex flex-wrap items-center gap-1.5" dir="ltr">
        {resolved.map((entry, idx) => {
          const ab = entry.ab!;
          return (
            <React.Fragment key={`${ab.key}-${idx}`}>
              <ItemTooltip
                game={game}
                name={ab.name}
                nameAr={ab.name}
                categoryLabel={lang !== 'en' ? (ab.key === 'P' ? 'المهارة الكامنة' : ab.key === '4' || ab.key === 'R' ? 'المهارة الخارقة' : `المهارة ${ab.key}`) : `Ability (${ab.key === '4' ? 'Ult' : ab.key})`}
                customIconSrc={ab.icon}
                customNoteAr={ab.desc}
                customNoteEn={ab.desc}
                lang={lang}
              >
                <span
                  className="inline-flex items-center gap-1.5 rounded-lg border ps-1 pe-2 py-0.5 cursor-help transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}
                >
                  <span className="relative inline-flex w-7 h-7 horus-icon-bevel overflow-hidden shrink-0">
                    <img
                      src={ab.icon}
                      alt={ab.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <span
                      className="absolute bottom-0 inset-x-0 text-[8px] font-black text-center leading-tight py-[0.5px]"
                      style={{ backgroundColor: 'rgba(10,13,18,0.85)', color: '#fff' }}
                      dir="ltr"
                    >
                      {ab.key === '4' ? 'Ult' : ab.key}
                    </span>
                  </span>
                  <bdi dir="auto" className="text-[12px] font-bold leading-tight">
                    {lang !== 'en' && /[\u0600-\u06FF]/.test(ab.name.replace(/\s*\(.*$/, ''))
                      ? ab.name.replace(/\s*\(.*$/, '').trim()
                      : ab.name}
                  </bdi>
                </span>
              </ItemTooltip>
              {idx < resolved.length - 1 && (
                <span className="text-xs font-black opacity-55" style={{ color: accentText }}>
                  ›
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  const renderTextWithChampLinks = (text: string, trick?: TrickEntry, activeAbilities?: AbilityMeta[]) => {
    const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const abilityNamePatterns =
      activeAbilities && activeAbilities.length > 0
        ? activeAbilities
            .flatMap((ab) => {
              const parts = [ab.name];
              const paren = ab.name.match(/\(([^)]+)\)/);
              if (paren && paren[1]) parts.push(paren[1]);
              const arBase = ab.name.replace(/\s*\(.*$/, '').trim();
              if (arBase && arBase !== ab.name) parts.push(arBase);
              for (const p of [...parts]) {
                if (p.includes('/')) p.split('/').forEach((sub) => parts.push(sub.trim()));
              }
              return parts;
            })
            .map((s) => s.trim())
            .filter((s) => s.length >= 3)
            .sort((a, b) => b.length - a.length)
            .map(escapeRe)
        : [];
    const skillTokenPatterns =
      activeAbilities && activeAbilities.length > 0
        ? [
            'المهارة\\s*الخارقة(?:\\s*\\(Ult\\))?',
            'المهارة\\s*الكامنة',
            'المهارة\\s*[123]',
            'الألتميت(?:\\s*\\(Ult\\))?',
            'Skill\\s*[123]',
            '\\((?:Q[123]?|W[123]?|E[123]?|R[123]?|Ult|Passive|P|[123])\\)',
            '\\bUlt(?:imate)?\\b',
            '\\bPassive\\b',
            '\\b[QWER]\\b',
          ]
        : [];
    const multiChampPattern = MULTI_WORD_CHAMPS.map(escapeRe).join('|');
    const regex = new RegExp(
      `(${[...abilityNamePatterns, ...skillTokenPatterns, guideLabelPattern, multiChampPattern, "\\b[A-Z][A-Za-z'.]{2,15}\\b"].filter(Boolean).join('|')})`,
      'g'
    );
    const chipShell = (icon: string, label: string, badge?: string, round = false) => (
      <span
        className="inline-flex items-center gap-1.5 align-middle rounded-lg border ps-1 pe-2 py-0.5 mx-0.5 my-0.5 cursor-help transition-transform hover:scale-[1.03]"
        style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}
      >
        <span className="relative inline-flex w-6 h-6 shrink-0 overflow-hidden rounded-md">
          <img src={icon} alt={label} loading="lazy" decoding="async" className={`w-full h-full object-cover ${round ? 'rounded-full' : ''}`} />
          {badge && (
            <span
              className="absolute bottom-0 inset-x-0 text-[8px] font-black text-center leading-none py-[1px]"
              style={{ backgroundColor: 'rgba(10,13,18,0.85)', color: '#fff' }}
              dir="ltr"
            >
              {badge}
            </span>
          )}
        </span>
        <bdi dir="auto" className="text-[12px] font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
          {label}
        </bdi>
      </span>
    );
    const plainColored = (part: string, key: number) => (
      <React.Fragment key={key}>
        {colorizeSkillText(part).map((seg, i) =>
          seg.cls ? (
            <bdi key={i} dir="auto" className={seg.cls} style={{ unicodeBidi: 'isolate' }}>
              {seg.text}
            </bdi>
          ) : (
            <span key={i}>{seg.text}</span>
          )
        )}
      </React.Fragment>
    );
    const tokens = text.split(regex);
    return tokens.map((part, idx) => {
      if (!part) return null;
      if (activeAbilities && activeAbilities.length > 0) {
        const abMatch = resolveAbilityFromToken(part, activeAbilities);
        if (abMatch) {
          const paren = abMatch.name.match(/\(([^)]+)\)/);
          const arBase = abMatch.name.replace(/\s*\(.*$/, '').trim();
          const label =
            lang !== 'en'
              ? /[\u0600-\u06FF]/.test(arBase)
                ? arBase
                : abMatch.name
              : paren && paren[1] && !/[\u0600-\u06FF]/.test(paren[1])
                ? paren[1]
                : arBase;
          const badge = abMatch.key === '4' ? 'Ult' : abMatch.key;
          const category =
            lang !== 'en'
              ? abMatch.key === 'P'
                ? 'المهارة الكامنة'
                : abMatch.key === '4' || abMatch.key === 'R'
                  ? 'المهارة الخارقة'
                  : `المهارة ${abMatch.key}`
              : `Ability (${badge})`;
          return (
            <ItemTooltip
              key={idx}
              game={game}
              name={abMatch.name}
              nameAr={abMatch.name}
              categoryLabel={category}
              customIconSrc={abMatch.icon}
              customNoteAr={abMatch.desc}
              customNoteEn={abMatch.desc}
              lang={lang}
            >
              {chipShell(abMatch.icon, label, badge)}
            </ItemTooltip>
          );
        }
      }
      const prevTok = idx > 0 ? tokens[idx - 1] || '' : '';
      const nextTok = idx < tokens.length - 1 ? tokens[idx + 1] || '' : '';
      const insideHyphenWord = /-$/.test(prevTok) || /^-/.test(nextTok);
      const spellHit = !insideHyphenWord ? guideSpellByLabel.get(part) : undefined;
      if (spellHit) {
        const arBase = spellHit.nameAr.replace(/\s*\(.*$/, '').trim();
        const label = lang !== 'en' ? arBase : spellHit.nameEn;
        const icon = getSpellIcon(spellHit.key, liveVersion, game);
        return (
          <ItemTooltip
            key={idx}
            game={game}
            name={spellHit.nameEn}
            nameAr={spellHit.nameAr}
            categoryLabel={lang !== 'en' ? 'تعويذة استدعاء' : 'Summoner spell'}
            customIconSrc={icon}
            customNoteAr={spellHit.descAr}
            customNoteEn={spellHit.descEn}
            lang={lang}
          >
            {chipShell(icon, label)}
          </ItemTooltip>
        );
      }
      const itemHit = guideItemByLabel.get(part);
      if (itemHit) {
        const iconUrl = getItemIcon(itemHit.id, liveVersion) || '';
        const arBase = (itemHit.nameAr || '').replace(/\s*\(.*$/, '').replace(/\s*—.*$/, '').trim();
        const label = lang !== 'en' && arBase && /[\u0600-\u06FF]/.test(arBase) ? arBase : itemHit.name;
        return (
          <ItemTooltip
            key={idx}
            game={game}
            itemId={itemHit.id}
            name={itemHit.name}
            nameAr={itemHit.nameAr}
            itemData={game === 'lol-pc' ? allItems[itemHit.id] : undefined}
            wrItemData={itemHit.wr}
            lang={lang}
          >
            {chipShell(iconUrl, label)}
          </ItemTooltip>
        );
      }
      const cleaned = part.toLowerCase().replace(/[^a-z]/g, '');
      const match = champByToken.get(part.toLowerCase()) || champByToken.get(cleaned);
      if (!match) return plainColored(part, idx);
      const contextNote = trick?.champNotes?.[match.id];
      return (
        <ItemTooltip
          key={idx}
          game={game}
          name={match.name}
          nameAr={match.name}
          categoryLabel={lang !== 'en' ? 'بطل' : 'Champion'}
          customIconSrc={getChampIcon(match.id)}
          customNoteAr={contextNote?.ar || match.title}
          customNoteEn={contextNote?.en || match.title}
          lang={lang}
        >
          <button
            type="button"
            onClick={() => openChampion(match, 'all')}
            aria-label={match.name}
            className="inline-flex cursor-pointer"
          >
            {chipShell(getChampIcon(match.id), match.name, undefined, true)}
          </button>
        </ItemTooltip>
      );
    });
  };

  const matchedCuratedBuild = activeChamp && game === 'lol-pc'
    ? curatedBuilds.find((b) => b.game === 'lol-pc' && b.championKey.toLowerCase() === activeChamp.id.toLowerCase())
    : undefined;

  const stripHtml = (html: string) => html.replace(/<[^>]+>/g, '');

  // FULL-PAGE CHAMPION SHOWCASE (Riot Universe / LeagueOfLegends.com style)
  const pendingRouteChampSlug = getRouteParts()[2];
  if (!activeChamp && pendingRouteChampSlug && loadingChampions) {
    return (
      <div className="pb-16 min-h-[100vh]" style={{ backgroundColor: 'var(--bg-base)' }}>
        <div className="relative min-h-[380px] sm:min-h-[440px] border-b flex items-end" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
          <div className="page-wrap pb-7 pt-10 flex items-center gap-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl animate-pulse" style={{ backgroundColor: 'var(--bg-elevated)' }} />
            <div className="space-y-2.5">
              <div className="h-7 w-40 rounded animate-pulse" style={{ backgroundColor: 'var(--bg-elevated)' }} />
              <div className="h-4 w-56 rounded animate-pulse" style={{ backgroundColor: 'var(--bg-elevated)' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (activeChamp) {
    const multiBuilds =
      game === 'wild-rift'
        ? getWildRiftBuildsList(activeChamp.tags, activeChamp.id)
        : getChampionBuildsList(activeChamp.tags, activeChamp.id);
    const allBuildOptions = matchedCuratedBuild
      ? [
          {
            id: matchedCuratedBuild.id,
            labelAr: `${matchedCuratedBuild.lane.toUpperCase()} — ميتا البطل`,
            labelEn: `${matchedCuratedBuild.lane.toUpperCase()} — Signature Meta`,
            summaryAr: matchedCuratedBuild.tipsAr[0] || matchedCuratedBuild.titleAr,
            summaryEn: matchedCuratedBuild.tipsEn[0] || matchedCuratedBuild.titleEn,
            keystone: matchedCuratedBuild.runes.keystone,
            runes: [...matchedCuratedBuild.runes.primaryRunes, ...matchedCuratedBuild.runes.secondaryRunes],
            shards: matchedCuratedBuild.runes.shards,
            items: matchedCuratedBuild.coreItems.map((it) => ({
              id: it.itemId || '',
              name: it.name,
              nameAr: it.nameAr,
              noteAr: `أداة أساسية (${it.tag || 'Core'})`,
              noteEn: `Core slot (${it.tag || 'Core'})`,
            })),
            boots: matchedCuratedBuild.boots
              ? { id: matchedCuratedBuild.boots.itemId || '', name: matchedCuratedBuild.boots.name, nameAr: matchedCuratedBuild.boots.nameAr }
              : undefined,
            skillPriority: matchedCuratedBuild.skillPriority.join(' > '),
            startingItems: matchedCuratedBuild.startingItems.map((it) => ({
              id: it.itemId || '',
              name: it.name,
              nameAr: it.nameAr,
            })),
            spells: matchedCuratedBuild.spells.map((s) => s.spellKey),
          },
          ...multiBuilds,
        ]
      : multiBuilds;
    const baseBuild = allBuildOptions[selectedBuildIdx] || allBuildOptions[0];
    // Apply verified Patch 26.24 (PC) / 7.3i (WR) item & boots icons to the primary build slot
    // so the displayed build images always reflect the latest verified build.
    const currentBuild =
      selectedBuildIdx === 0 && verifiedBuild
        ? {
            ...baseBuild,
            items:
              verifiedBuild.items && verifiedBuild.items.length >= 2
                ? verifiedBuild.items.map((it) => ({
                    id: it.id,
                    name: it.name,
                    nameAr: it.nameAr,
                    noteAr: 'أداة أساسية',
                    noteEn: 'Core item',
                  }))
                : baseBuild.items,
            boots: verifiedBuild.boots
              ? {
                  id: verifiedBuild.boots.id,
                  name: verifiedBuild.boots.name,
                  nameAr: verifiedBuild.boots.nameAr,
                }
              : 'boots' in baseBuild
              ? baseBuild.boots
              : undefined,
          }
        : baseBuild;
    const noBootsNeeded = game === 'lol-pc' && (activeChamp.id === 'Yuumi');
    const currentBoots =
      'boots' in currentBuild && currentBuild.boots
        ? currentBuild.boots
        : noBootsNeeded
        ? null
        : activeChamp.tags.includes('Mage') ||
          ['Lulu', 'Nami', 'Janna', 'Soraka', 'Sona', 'Yuumi', 'Milio', 'Karma', 'Seraphine', 'Renata', 'Zilean', 'Bard', 'Ivern'].includes(activeChamp.id)
        ? { id: game === 'wild-rift' ? 'boots-of-mana' : '3158', name: 'Ionian Boots of Lucidity', nameAr: 'أحذية إيونيا للصفاء' }
        : activeChamp.tags.includes('Marksman')
        ? { id: game === 'wild-rift' ? 'berserkers-greaves' : '3006', name: game === 'wild-rift' ? 'Gluttonous Greaves' : "Berserker's Greaves", nameAr: game === 'wild-rift' ? 'أحذية الشره' : 'أحذية الغضب' }
        : activeChamp.tags.includes('Tank')
        ? { id: game === 'wild-rift' ? 'plated-steelcaps' : '3047', name: 'Plated Steelcaps', nameAr: 'أحذية الدروع الفولاذية' }
        : { id: game === 'wild-rift' ? 'mercurys-treads' : '3111', name: "Mercury's Treads", nameAr: 'أحذية مقاومة السحر' };

    const currentBootEnchant =
      'bootEnchant' in currentBuild && currentBuild.bootEnchant ? currentBuild.bootEnchant : undefined;
    const currentRunes: string[] =
      'runes' in currentBuild && Array.isArray(currentBuild.runes) ? currentBuild.runes : [];

    const itemGold = (itemId: string) =>
      game === 'lol-pc' ? allItems[itemId]?.gold?.total || 0 : WILD_RIFT_ITEMS_DB[itemId]?.gold || 0;
    const verifiedCombos = getVerifiedChampCombos(activeChamp.id, game);
    const rawCombos =
      verifiedCombos ||
      (game === 'wild-rift' ? getWildRiftCombos(activeChamp.id) : getLolCombos(activeChamp.id));
    // Unified single source of truth: when detailedCombos are loaded for this champion,
    // BOTH the icon tiles (`steps` from dc.k) AND the expandable step-by-step text (`dc.s`)
    // come from the exact same combo object — so icons and steps ALWAYS match 1-to-1!
    const useDetailed = Boolean(detailedCombos && detailedCombos.length > 0);
    const liveCombos = useDetailed
      ? detailedCombos!.map((dc, index) => ({
          id: `${activeChamp.id}-${game}-dc-${index}`,
          titleAr: dc.t,
          titleEn: dc.t,
          steps: dc.k,
          detailIdx: index as number | null,
        }))
      : rawCombos.map((steps, index) => ({
          id: `${activeChamp.id}-${game}-combo-${index}`,
          titleAr: index === 0 ? 'الكومبو الأساسي' : index === 1 ? 'الكومبو الكامل' : `كومبو ${index + 1}`,
          titleEn: index === 0 ? 'Core Combo' : index === 1 ? 'Full Combo' : `Combo ${index + 1}`,
          steps,
          detailIdx: null as number | null,
        }));
    const trickCombos =
      useDetailed || verifiedCombos
        ? []
        : tricks
            .filter(
              (trick) =>
                (trick.game === game || !trick.game) &&
                (trick.subject.toLowerCase() === activeChamp.name.toLowerCase() ||
                  trick.subject.toLowerCase() === activeChamp.id.toLowerCase())
            )
            .map((trick) => ({
              id: trick.id,
              titleAr: trick.titleAr,
              titleEn: trick.titleEn,
              steps: lang !== 'en' ? trick.stepsAr : trick.stepsEn,
              detailIdx: null as number | null,
            }));
    const championCombos = [...liveCombos, ...trickCombos];

    const abilitiesList: AbilityMeta[] = buildAbilitiesForChamp(
      champDetail,
      activeChamp.id,
      liveVersion,
      game,
      lang
    );


    type PoppySeg = [string, string?];
    const C_PHYS = 'text-orange-400 font-bold';
    const C_MAGIC = 'text-purple-400 font-bold';
    const C_HP = 'text-green-400 font-bold';
    const C_ARMOR = 'text-yellow-500 font-bold';
    const C_MR = 'text-pink-400 font-bold';
    const C_MS = 'text-cyan-300 font-bold';
    const C_MANA = 'text-blue-400 font-bold';
    const C_CD = 'text-slate-300 font-bold';
    const C_LETH = 'text-red-400 font-bold';
    const C_CRIT = SKILL_STAT_CLASSES.crit;
    const C_TRUE = SKILL_STAT_CLASSES.trueDamage;
    const C_SHIELD = SKILL_STAT_CLASSES.shield;
    const C_GOLD = SKILL_STAT_CLASSES.gold;
    const C_HASTE = SKILL_STAT_CLASSES.haste;
    void C_CRIT; void C_TRUE; void C_SHIELD; void C_GOLD; void C_HASTE;
    const champSkills: { stats: PoppySeg[][]; short: string }[] | null =
      activeChamp.id.toLowerCase() === 'poppy'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["+350",C_MS], [" bonus range • bonus magic damage "], ["20–180",C_MAGIC], [" by level • shield "], ["11–20%",C_HP], [" of max health for "], ["3s",C_HP], [" • cooldown "], ["16/12/8s",C_CD]]], short: "Your next attack throws the buckler from range. Pick it up for the shield; an enemy can step on it and destroy it." },
              { stats: [[["Physical damage per hit "], ["30/55/80/105/130",C_PHYS], [" +75% bonus AD",C_PHYS], [" and "], ["7–9%",C_PHYS], [" of target max health • slow "], ["20–32%",C_MS], [" • mana "], ["35–55",C_MANA], [" • cooldown "], ["8–4s",C_CD]]], short: "A slam in front of you that leaves a zone erupting after 1 second for the same damage. Hold the target first so both hits land." },
              { stats: [[["Passive "], ["Armor",C_ARMOR], [" and "], ["Magic Resist",C_MR], [" "], ["+16%",C_ARMOR], [", "], ["+32%",C_ARMOR], [" below "], ["40%",C_HP], [" health • active "], ["40%",C_MS], [" move speed for 2s, magic damage "], ["70/110/150/190/230",C_MAGIC], [" +70% AP",C_MAGIC], [" to a stopped dasher • mana "], ["50",C_MANA], [" • cooldown "], ["20–12s",C_CD]]], short: "An aura around you that stops enemy dashes, knocks them up, grounds and slows them. It does not stop blinks." },
              { stats: [[["Physical damage "], ["40/60/80/100/120",C_PHYS], [" +60% bonus AD",C_PHYS], [", same again into terrain with a "], ["1.6–2s",C_CD], [" stun • mana "], ["70",C_MANA], [" • cooldown "], ["14–10s",C_CD]]], short: "Dash to the target and carry them forward. Its value is all in the wall angle." },
              { stats: [[["Tap: physical damage "], ["100/150/200",C_PHYS], [" +45% bonus AD",C_PHYS], [" and a 1s knockup • charged: "], ["200/300/400",C_PHYS], [" +90% bonus AD",C_PHYS], [" toward their fountain • charge up to "], ["4s",C_CD], [" at "], ["15%",C_MS], [" self-slow • mana "], ["100",C_MANA], [" • cooldown "], ["140/120/100s",C_CD]]], short: "Tap to knock up enemies around you in place. Charge to launch the first champion hit and nearby enemies out of the fight." }
            ]
          : [
              { stats: [[["مدى زيادة "], ["350",C_MS], [" • ضرر سحري إضافي "], ["20–180",C_MAGIC], [" حسب المستوى • درع "], ["11–20%",C_HP], [" من صحتك القصوى لمدة "], ["3",C_HP], [" ثوانٍ • انتظار "], ["16/12/8",C_CD]]], short: "ضربتك التالية ترمي الترس من بعيد. التقطه لتحصل على الدرع، ويمكن للعدو أن يدوس عليه ويكسره." },
              { stats: [[["ضرر جسدي كل ضربة "], ["30/55/80/105/130",C_PHYS], [" +75% bonus AD",C_PHYS], [" و"], ["7–9%",C_PHYS], [" من صحة الهدف القصوى • بطء "], ["20–32%",C_MS], [" • مانا "], ["35–55",C_MANA], [" • انتظار "], ["8–4",C_CD], [" ثوانٍ"]]], short: "ضربة أمامك تترك منطقة تنفجر بعد ثانية بالضرر نفسه. ثبّت الهدف أولًا ليُصاب بالضربتين." },
              { stats: [[["سلبية "], ["Armor",C_ARMOR], [" و"], ["Magic Resist",C_MR], [" الكليين "], ["+16%",C_ARMOR], ["، و"], ["+32%",C_ARMOR], [" تحت "], ["40%",C_HP], [" صحة • تفعيل سرعة "], ["40%",C_MS], [" ثانيتين وضرر سحري "], ["70/110/150/190/230",C_MAGIC], [" +70% AP",C_MAGIC], [" لمن تتوقف اندفاعته • مانا "], ["50",C_MANA], [" • انتظار "], ["20–12",C_CD]]], short: "هالة حولك توقف اندفاعات الأعداء وترفعهم وتثبّتهم بالأرض وتبطئهم. لا توقف الانتقال الفوري." },
              { stats: [[["ضرر جسدي "], ["40/60/80/100/120",C_PHYS], [" +60% bonus AD",C_PHYS], ["، والضرر نفسه مجددًا إذا اصطدم بجدار مع تثبيت "], ["1.6–2",C_CD], [" ثانية • مانا "], ["70",C_MANA], [" • انتظار "], ["14–10",C_CD]]], short: "تندفع نحو الهدف وتدفعه أمامك. قيمتها كلها في زاوية الجدار." },
              { stats: [[["ضغطة: ضرر جسدي "], ["100/150/200",C_PHYS], [" +45% bonus AD",C_PHYS], [" ورفع ثانية • مشحونة: "], ["200/300/400",C_PHYS], [" +90% bonus AD",C_PHYS], [" وقذف باتجاه القاعدة • شحن حتى "], ["4",C_CD], [" ثوانٍ وأنت أبطأ "], ["15%",C_MS], [" • مانا "], ["100",C_MANA], [" • انتظار "], ["140/120/100",C_CD]]], short: "الضغطة ترفع من حولك في أماكنهم. الشحنة تقذف أول بطل تصيبه ومن بجانبه بعيدًا عن القتال." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Every "], ["12s",C_CD], [", less at higher levels • "], ["+350",C_MS], [" bonus range • bonus magic damage from "], ["20",C_MAGIC], [" scaling with level • shield "], ["13%",C_HP], [" of max health for "], ["3s",C_HP]]], short: "Your next attack throws the buckler from range. Pick it up for the shield; enemies cannot destroy it." },
              { stats: [[["Physical damage per hit "], ["50/70/90/110",C_PHYS], [" +90% bonus AD",C_PHYS], [" and "], ["9%",C_PHYS], [" of target max health • slow "], ["25–40%",C_MS], [" • mana "], ["30–45",C_MANA], [" • cooldown "], ["7–4s",C_CD]]], short: "A slam that leaves a zone erupting after 1 second for the same damage. Hold the target first so both hits land." },
              { stats: [[["Passive "], ["Armor",C_ARMOR], [" and "], ["Magic Resist",C_MR], [" "], ["+12%",C_ARMOR], [", "], ["+24%",C_ARMOR], [" below "], ["40%",C_HP], [" health • active "], ["40%",C_MS], [" move speed for 2s, magic damage "], ["95/140/185/230",C_MAGIC], [" +70% AP",C_MAGIC], [" to a stopped dasher • mana "], ["40",C_MANA], [" • cooldown "], ["19/16/14/11s",C_CD]]], short: "An aura around you that stops enemy dashes, grounds and slows them. It does not stop blinks." },
              { stats: [[["Physical damage "], ["75/100/125/150",C_PHYS], [" +50% bonus AD",C_PHYS], [", same again into terrain with a "], ["1.7–2s",C_CD], [" stun • mana "], ["60",C_MANA], [" • cooldown "], ["13–10s",C_CD]]], short: "Dash to the target and push them forward. Its value is all in the wall angle." },
              { stats: [[["Tap: physical damage "], ["100/150/200",C_PHYS], [" and a 1s knockup • charged: "], ["200/300/400",C_PHYS], [" +90% bonus AD",C_PHYS], [" toward their base • charge up to "], ["4s",C_CD], [" at "], ["15%",C_MS], [" self-slow • mana "], ["100",C_MANA], [" • cooldown "], ["90/80/70s",C_CD]]], short: "Tap to knock up enemies around you in place. Charge to launch the first champion hit and nearby enemies out of the fight." }
            ]
          : [
              { stats: [[["كل "], ["12",C_CD], [" ثانية وأقل مع المستوى • مدى زيادة "], ["350",C_MS], [" • ضرر سحري إضافي يبدأ "], ["20",C_MAGIC], [" ويزداد مع المستوى • درع "], ["13%",C_HP], [" من صحتك القصوى لمدة "], ["3",C_HP], [" ثوانٍ"]]], short: "ضربتك التالية ترمي الترس من بعيد. التقطه لتحصل على الدرع، ولا يستطيع العدو كسره." },
              { stats: [[["ضرر جسدي كل ضربة "], ["50/70/90/110",C_PHYS], [" +90% bonus AD",C_PHYS], [" و"], ["9%",C_PHYS], [" من صحة الهدف القصوى • بطء "], ["25–40%",C_MS], [" • مانا "], ["30–45",C_MANA], [" • انتظار "], ["7–4",C_CD], [" ثوانٍ"]]], short: "ضربة تترك منطقة تنفجر بعد ثانية بالضرر نفسه. ثبّت الهدف أولًا ليُصاب بالضربتين." },
              { stats: [[["سلبية "], ["Armor",C_ARMOR], [" و"], ["Magic Resist",C_MR], [" "], ["+12%",C_ARMOR], ["، و"], ["+24%",C_ARMOR], [" تحت "], ["40%",C_HP], [" صحة • تفعيل سرعة "], ["40%",C_MS], [" ثانيتين وضرر سحري "], ["95/140/185/230",C_MAGIC], [" +70% AP",C_MAGIC], [" لمن تتوقف اندفاعته • مانا "], ["40",C_MANA], [" • انتظار "], ["19/16/14/11",C_CD]]], short: "هالة حولك توقف اندفاعات الأعداء وتثبّتهم بالأرض وتبطئهم. لا توقف الانتقال الفوري." },
              { stats: [[["ضرر جسدي "], ["75/100/125/150",C_PHYS], [" +50% bonus AD",C_PHYS], ["، والضرر نفسه مجددًا إذا اصطدم بجدار مع تثبيت "], ["1.7–2",C_CD], [" ثانية • مانا "], ["60",C_MANA], [" • انتظار "], ["13–10",C_CD]]], short: "تندفع نحو الهدف وتدفعه أمامك. قيمتها كلها في زاوية الجدار." },
              { stats: [[["ضغطة: ضرر جسدي "], ["100/150/200",C_PHYS], [" ورفع ثانية • مشحونة: "], ["200/300/400",C_PHYS], [" +90% bonus AD",C_PHYS], [" وقذف باتجاه القاعدة • شحن حتى "], ["4",C_CD], [" ثوانٍ وأنت أبطأ "], ["15%",C_MS], [" • مانا "], ["100",C_MANA], [" • انتظار "], ["90/80/70",C_CD]]], short: "الضغطة ترفع من حولك في أماكنهم. الشحنة تقذف أول بطل تصيبه ومن بجانبه بعيدًا عن القتال." }
            ]
          )
        : activeChamp.id.toLowerCase() === 'pyke'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Grey health "], ["9%",C_HP], [" of champion damage taken, "], ["40%",C_HP], [" with 2+ visible enemies nearby, cap "], ["80 + 800% bonus AD",C_PHYS], [" • bonus health becomes AD: "], ["14 health = 1 AD",C_PHYS]]], short: "Heals the grey health back while unseen. Items cannot grow your health; they give AD instead." },
              { stats: [[["Physical damage "], ["100/150/200/250/300",C_PHYS], [" +75% bonus AD",C_PHYS], [" • pull and "], ["90%",C_MS], [" slow for "], ["1s",C_CD], [" • mana "], ["70–90",C_MANA], [" • cooldown "], ["10–8s",C_CD]]], short: "Tap for a melee stab. Hold to throw the hook and pull the first enemy hit; hitting a champion refunds the mana." },
              { stats: [[["Camouflage "], ["5s",C_CD], [" • move speed "], ["45%",C_MS], [" +2% per Lethality",C_LETH], [" decaying • detection radius "], ["600",C_CD], [" • mana "], ["65",C_MANA], [" • cooldown "], ["14–10s",C_CD]]], short: "Fast camouflaged approach and roam. Nearby enemies are alerted, and attacking or casting ends it." },
              { stats: [[["Physical damage "], ["100/150/200/250/300",C_PHYS], [" +100% bonus AD",C_PHYS], [" • stun "], ["1.25s",C_CD], [" +0.1s per 10 Lethality",C_LETH], [" • dash "], ["550",C_CD], [" • mana "], ["40",C_MANA], [" • cooldown "], ["15–11s",C_CD]]], short: "Dash through the target; the phantom returns to you after 1 second and stuns everyone on its line." },
              { stats: [[["Execute below "], ["250–550 health",C_HP], [" by level "], ["+80% bonus AD",C_PHYS], [" +1.5 per Lethality",C_LETH], [" • above it, half as physical damage • recast "], ["20s",C_CD], [" • mana "], ["100",C_MANA], [" • cooldown "], ["100/85/70s",C_CD]]], short: "Blink to the X and execute. A kill inside opens the recast and grants an assisting ally Your Cut." }
            ]
          : [
              { stats: [[["صحة رمادية "], ["9%",C_HP], [" من ضرر الأبطال، و"], ["40%",C_HP], [" مع عدوين ظاهرين قريبين، بحد "], ["80 + 800% bonus AD",C_PHYS], [" • الصحة الإضافية تتحول إلى AD: كل "], ["14",C_PHYS], [" صحة = "], ["1 AD",C_PHYS]]], short: "يعالج الصحة الرمادية وأنت غير مرئي. العناصر لا تزيد صحتك، بل تمنحك AD بدلًا منها." },
              { stats: [[["ضرر جسدي "], ["100/150/200/250/300",C_PHYS], [" +75% bonus AD",C_PHYS], [" • سحب وبطء "], ["90%",C_MS], [" لمدة "], ["1",C_CD], [" ثانية • مانا "], ["70–90",C_MANA], [" • انتظار "], ["10–8",C_CD], [" ثوانٍ"]]], short: "ضغطة سريعة لطعنة قريبة. اشحنها لترمي الخطاف وتسحب أول عدو يُصاب، وإصابة بطل تستعيد المانا." },
              { stats: [[["تمويه "], ["5",C_CD], [" ثوانٍ • سرعة حركة "], ["45%",C_MS], [" +2% لكل Lethality",C_LETH], [" وبتقل مع الوقت • نطاق الكشف "], ["600",C_CD], [" • مانا "], ["65",C_MANA], [" • انتظار "], ["14–10",C_CD], [" ثوانٍ"]]], short: "اقتراب وتجوّل سريع وأنت مموّه. الأعداء القريبون يتنبهون، والهجوم أو استخدام مهارة ينهيها." },
              { stats: [[["ضرر جسدي "], ["100/150/200/250/300",C_PHYS], [" +100% bonus AD",C_PHYS], [" • تثبيت "], ["1.25",C_CD], [" ثانية "], ["+0.1 لكل 10 Lethality",C_LETH], [" • اندفاعة "], ["550",C_CD], [" • مانا "], ["40",C_MANA], [" • انتظار "], ["15–11",C_CD], [" ثانية"]]], short: "اندفع عبر الهدف؛ يعود الشبح إليك بعد ثانية ويثبّت كل من في خطه." },
              { stats: [[["إعدام تحت "], ["250–550",C_HP], [" صحة حسب المستوى "], ["+80% bonus AD",C_PHYS], [" +1.5 لكل Lethality",C_LETH], [" • فوق الحد نصف ضرر جسدي • إعادة خلال "], ["20",C_CD], [" ثانية • مانا "], ["100",C_MANA], [" • انتظار "], ["100/85/70",C_CD]]], short: "ينقلك إلى مركز الـX ويعدم. القتل داخلها يفتح الإعادة ويمنح حليفًا مساعدًا Your Cut." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Grey health "], ["10%",C_HP], [" of champion damage taken, "], ["50%",C_HP], [" with 2+ visible enemies nearby • bonus health becomes AD: "], ["14 health = 1 AD",C_PHYS]]], short: "Heals the grey health back while unseen. Items cannot grow your health; they give AD instead." },
              { stats: [[["Physical damage "], ["130/195/260/325",C_PHYS], [" +60% bonus AD",C_PHYS], [" • pull and "], ["90%",C_MS], [" slow for "], ["1s",C_CD], [" • half damage to minions and monsters • mana "], ["35–50",C_MANA], [" • cooldown "], ["10–7s",C_CD]]], short: "Tap for a melee stab. Hold to throw the hook and pull the first enemy hit; letting the charge expire refunds half the cooldown and mana." },
              { stats: [[["Camouflage "], ["5s",C_CD], [" • move speed "], ["40%",C_MS], [" +2% per Armor Pen",C_LETH], [" decaying • mana "], ["50",C_MANA], [" • cooldown "], ["10.5–9s",C_CD]]], short: "Fast camouflaged approach and roam. Nearby enemies are alerted, and attacking or casting ends it." },
              { stats: [[["Physical damage "], ["120/175/230/285",C_PHYS], [" +100% bonus AD",C_PHYS], [" • stun "], ["1.5s",C_CD], [" +0.1s per 10 Armor Pen",C_LETH], [" • half damage to minions and monsters • mana "], ["40",C_MANA], [" • cooldown "], ["11–9.5s",C_CD]]], short: "Dash through the target; the phantom returns to you after 1 second and stuns everyone on its line." },
              { stats: [[["Execute below "], ["250/400/550 health",C_HP], [" "], ["+80% bonus AD",C_PHYS], [" +2.5 per Armor Pen",C_LETH], [" • above it, half as physical damage • recast "], ["15s",C_CD], [" • mana "], ["100",C_MANA], [" • cooldown "], ["80/70/60s",C_CD]]], short: "Blink to the X and execute. A kill inside opens the recast and shares gold with an assisting ally." }
            ]
          : [
              { stats: [[["صحة رمادية "], ["10%",C_HP], [" من ضرر الأبطال، و"], ["50%",C_HP], [" مع عدوين ظاهرين قريبين • الصحة الإضافية تتحول إلى AD: كل "], ["14",C_PHYS], [" صحة = "], ["1 AD",C_PHYS]]], short: "يعالج الصحة الرمادية وأنت غير مرئي. العناصر لا تزيد صحتك، بل تمنحك AD بدلًا منها." },
              { stats: [[["ضرر جسدي "], ["130/195/260/325",C_PHYS], [" +60% bonus AD",C_PHYS], [" • سحب وبطء "], ["90%",C_MS], [" لمدة "], ["1",C_CD], [" ثانية • النص على المينيونز والوحوش • مانا "], ["35–50",C_MANA], [" • انتظار "], ["10–7",C_CD], [" ثوانٍ"]]], short: "ضغطة سريعة لطعنة قريبة. اشحنها لترمي الخطاف وتسحب أول عدو يُصاب، وترك الشحن ينتهي يستعيد نصف الانتظار والمانا." },
              { stats: [[["تمويه "], ["5",C_CD], [" ثوانٍ • سرعة حركة "], ["40%",C_MS], [" +2% لكل Armor Pen",C_LETH], [" وبتقل مع الوقت • مانا "], ["50",C_MANA], [" • انتظار "], ["10.5–9",C_CD], [" ثوانٍ"]]], short: "اقتراب وتجوّل سريع وأنت مموّه. الأعداء القريبون يتنبهون، والهجوم أو استخدام مهارة ينهيها." },
              { stats: [[["ضرر جسدي "], ["120/175/230/285",C_PHYS], [" +100% bonus AD",C_PHYS], [" • صعق "], ["1.5",C_CD], [" ثانية "], ["+0.1 لكل 10 Armor Pen",C_LETH], [" • النص على المينيونز والوحوش • مانا "], ["40",C_MANA], [" • انتظار "], ["11–9.5",C_CD], [" ثانية"]]], short: "اندفع عبر الهدف؛ يعود الشبح إليك بعد ثانية ويصعق كل من في خطه." },
              { stats: [[["إعدام تحت "], ["250/400/550",C_HP], [" صحة "], ["+80% bonus AD",C_PHYS], [" +2.5 لكل Armor Pen",C_LETH], [" • فوق الحد نصف ضرر جسدي • إعادة خلال "], ["15",C_CD], [" ثانية • مانا "], ["100",C_MANA], [" • انتظار "], ["80/70/60",C_CD]]], short: "ينقلك إلى مركز الـX ويعدم. القتل داخلها يفتح الإعادة ويقسم الذهب مع حليف مساعد." }
            ]
          )
        : activeChamp.id.toLowerCase() === 'qiyana' && game === 'lol-pc'
        ? (
      lang === 'en'
          ? [
              { stats: [[["Bonus physical damage "], ["15–83",C_PHYS], [" by level "], ["+25% bonus AD",C_PHYS], [" "], ["+30% AP",C_MAGIC], [" • cooldown "], ["25s",C_CD], [" per target • gathering a different element resets it"]]], short: "Your first attack or basic ability on each enemy deals bonus damage. Swap to a different element to trigger it again on the same target." },
              { stats: [[["Physical damage "], ["70/100/130/160/190",C_PHYS], [" +90% bonus AD",C_PHYS], [" • reduced to "], ["75%",C_PHYS], [" beyond the first target • river roots "], ["0.5s",C_CD], [" then slows "], ["20%",C_MS], [" for 1s • brush stealth up to "], ["3s",C_CD], [" with "], ["20%",C_MS], [" move speed • terrain deals "], ["60%",C_PHYS], [" more below "], ["50%",C_HP], [" health • mana "], ["35",C_MANA], [" • cooldown "], ["7s",C_CD]]], short: "Without an element a short slash; with one, a longer throw carrying that element effect. Gathering an element with W resets it." },
              { stats: [[["While enchanted: attack speed "], ["15/20/25/30/35%",C_MS], [" • bonus magic damage "], ["8/16/24/32/40",C_MAGIC], [" +20% bonus AD",C_PHYS], [" +45% AP",C_MAGIC], [" • "], ["+25",C_MS], [" attack range • out-of-combat move speed near the element "], ["3/5/7/9/11%",C_MS], [" • dash up to "], ["300",C_CD], [" toward the element • mana "], ["25/30/35/40/45",C_MANA], [" • cooldown "], ["7s",C_CD]]], short: "Dash toward a nearby river, brush or terrain element to enchant your weapon. It needs a target element; it is not a free escape." },
              { stats: [[["Physical damage "], ["50/90/130/170/210",C_PHYS], [" +50% bonus AD",C_PHYS], [" • fixed-distance dash toward an enemy, range "], ["650",C_CD], [" • mana "], ["40/45/50/55/60",C_MANA], [" • cooldown "], ["11/10/9/8/7s",C_CD]]], short: "Dash through the target enemy. Cast Q during it and Q only auto-aims if the target is very close at the end of the dash." },
              { stats: [[["Physical damage "], ["100/200/300",C_PHYS], [" +125% bonus AD",C_PHYS], [" +10% of target max health",C_PHYS], [" • knockback "], ["375",C_CD], [" • stun "], ["0.5–1s",C_CD], [" by proximity along river, brush and wall edges • mana "], ["100",C_MANA], [" • cooldown "], ["120s",C_CD]]], short: "A wave that knocks enemies back and stops at terrain, exploding along river, brush and wall edges to stun. In the open it is far weaker." }
            ]
          : [
              { stats: [[["ضرر جسدي إضافي "], ["15–83",C_PHYS], [" حسب المستوى "], ["+25% bonus AD",C_PHYS], [" "], ["+30% AP",C_MAGIC], [" • انتظار "], ["25",C_CD], [" ثانية على كل هدف • جمع عنصر مختلف يجدّدها"]]], short: "أول ضربة أو مهارة أساسية على كل عدو تُلحق ضررًا إضافيًا. بدّل إلى عنصر مختلف لتفعّلها مجددًا على الهدف نفسه." },
              { stats: [[["ضرر جسدي "], ["70/100/130/160/190",C_PHYS], [" +90% bonus AD",C_PHYS], [" • بيقل لـ"], ["75%",C_PHYS], [" بعد أول هدف • نهر تثبيت "], ["0.5",C_CD], [" ثانية وبعدين بطء "], ["20%",C_MS], [" لثانية • عشب: اختفاء حتى "], ["3",C_CD], [" ثوانٍ وسرعة "], ["20%",C_MS], [" • صخر ضرر أكبر بـ"], ["60%",C_PHYS], [" تحت "], ["50%",C_HP], [" صحة • مانا "], ["35",C_MANA], [" • انتظار "], ["7",C_CD], [" ثوانٍ"]]], short: "دون عنصر تكون ضربة قصيرة، ومع العنصر رمية أبعد بتأثيره. جمع عنصر بـW يجدّدها." },
              { stats: [[["طالما السلاح مشحون: سرعة هجوم "], ["15/20/25/30/35%",C_MS], [" • ضرر سحري إضافي "], ["8/16/24/32/40",C_MAGIC], [" +20% bonus AD",C_PHYS], [" +45% AP",C_MAGIC], [" • مدى ضربة زيادة "], ["25",C_MS], [" • سرعة حركة خارج القتال بجانب العنصر "], ["3/5/7/9/11%",C_MS], [" • اندفاعة حتى "], ["300",C_CD], [" ناحية العنصر • مانا "], ["25/30/35/40/45",C_MANA], [" • انتظار "], ["7",C_CD], [" ثوانٍ"]]], short: "اندفاعة باتجاه عنصر نهر أو عشب أو تضاريس قريبة لشحن سلاحك. لا بد من عنصر مستهدف، وليست اندفاعة هروب حر." },
              { stats: [[["ضرر جسدي "], ["50/90/130/170/210",C_PHYS], [" +50% bonus AD",C_PHYS], [" • اندفاعة بمسافة ثابتة باتجاه عدو بمدى "], ["650",C_CD], [" • مانا "], ["40/45/50/55/60",C_MANA], [" • انتظار "], ["11/10/9/8/7",C_CD], [" ثوانٍ"]]], short: "اندفاعة عبر العدو المستهدف. استخدم Q أثناءها فتُصوَّب تلقائيًا فقط إذا كان الهدف قريبًا جدًا عند نهاية الاندفاعة." },
              { stats: [[["ضرر جسدي "], ["100/200/300",C_PHYS], [" +125% bonus AD",C_PHYS], [" +10% من صحة الهدف القصوى",C_PHYS], [" • دفع للخلف "], ["375",C_CD], [" • تثبيت "], ["0.5–1",C_CD], [" ثانية حسب القرب على النهر والعشب وحدود الجدران • مانا "], ["100",C_MANA], [" • انتظار "], ["120",C_CD], [" ثانية"]]], short: "موجة تدفع الأعداء وتتوقف عند التضاريس، وتنفجر على النهر والعشب وحدود الجدران وتثبّت. تكون أضعف بكثير في المساحات المفتوحة." }
            ]
          )
        : activeChamp.id.toLowerCase() === 'quinn' && game === 'lol-pc'
        ? (
      lang === 'en'
          ? [
              { stats: [[["Bonus physical damage "], ["15–120",C_PHYS], [" by level "], ["+40% bonus AD",C_PHYS], [" • mark lasts "], ["4s",C_CD], [" and reveals • "], ["+75",C_PHYS], [" bonus damage to monsters • cooldown "], ["7–2.56s",C_CD], [" by critical strike chance"]]], short: "Valor marks a nearby enemy, and Q on the primary target, E and Skystrike mark too. Attack the mark to consume it. It switches off while you fly with R." },
              { stats: [[["Physical damage "], ["65/100/135/170/205",C_PHYS], [" +80/85/90/95/100% bonus AD",C_PHYS], [" "], ["+50% AP",C_MAGIC], [" • "], ["200%",C_PHYS], [" damage to monsters • primary champion nearsighted "], ["1.75s",C_CD], [", sight radius "], ["350",C_CD], ["; non-champions disarmed instead • mana "], ["50/55/60/65/70",C_MANA], [" • cooldown "], ["11/10.5/10/9.5/9s",C_CD]]], short: "Valor stops at the first enemy, damages around them and marks the primary target. Nearsight hides what is far away; it does not stop attacks up close." },
              { stats: [[["Attacking a Harrier target grants for "], ["2s",C_CD], [": attack speed "], ["28/41/54/67/80%",C_MS], [" • move speed "], ["20/25/30/35/40%",C_MS], [" • active reveals radius "], ["2100",C_CD], [" for "], ["2s",C_CD], [", champions included • cooldown "], ["50/45/40/35/30s",C_CD]]], short: "Max this first: speed after every mark is your kiting. The active scouts a huge area for free, but its cooldown is long." },
              { stats: [[["Physical damage "], ["40/65/90/115/140",C_PHYS], [" +20% bonus AD",C_PHYS], [" • short knockback interrupt • slow "], ["50%",C_MS], [" decaying over "], ["1.5s",C_CD], [" • leap back "], ["525",C_CD], [" • marks Harrier and resets your attack timer • mana "], ["50",C_MANA], [" • cooldown "], ["12/11/10/9/8s",C_CD]]], short: "Dash in, interrupt, slow and vault back to maximum attack range, then attack the fresh mark. It is your only escape, so do not waste it." },
              { stats: [[["Channel "], ["2s",C_CD], [" • total move speed "], ["+70/100/130%",C_MS], [" and ghosted • Skystrike physical damage "], ["60/90/120",C_PHYS], [" +35% bonus AD",C_PHYS], [" in radius "], ["700",C_CD], [", marking Harrier • non-minion damage removes the speed for "], ["3s",C_CD], [" • immobilize, ground or silence ends it without Skystrike • mana "], ["50/25/0",C_MANA], [" • cooldown "], ["3s",C_CD]]], short: "A roaming tool, not a fighting ultimate. Attacking, Q or E while flying triggers Skystrike around you." }
            ]
          : [
              { stats: [[["ضرر جسدي إضافي "], ["15–120",C_PHYS], [" حسب المستوى "], ["+40% bonus AD",C_PHYS], [" • العلامة "], ["4",C_CD], [" ثوانٍ وتكشف الهدف • "], ["+75",C_PHYS], [" ضرر إضافي على الوحوش • انتظار "], ["7–2.56",C_CD], [" ثانية حسب فرصة الكريت"]]], short: "يعلّم Valor عدوًا قريبًا، كما تعلّم Q على الهدف الأساسي وE وSkystrike الأعداء أيضًا. اضرب العلامة لاستهلاكها، وهي تتعطل وأنت محلّق بـR." },
              { stats: [[["ضرر جسدي "], ["65/100/135/170/205",C_PHYS], [" +80/85/90/95/100% bonus AD",C_PHYS], [" "], ["+50% AP",C_MAGIC], [" • ضرر "], ["200%",C_PHYS], [" على الوحوش • الهدف الأساسي إذا كان بطلًا تضيق رؤيته "], ["1.75",C_CD], [" ثانية لمدى "], ["350",C_CD], ["، وغير الأبطال بيتمنعوا من الضرب بدلها • مانا "], ["50/55/60/65/70",C_MANA], [" • انتظار "], ["11/10.5/10/9.5/9",C_CD], [" ثوانٍ"]]], short: "يتوقف Valor عند أول عدو ويلحق الضرر بمن حوله ويعلّم الهدف الأساسي. تضييق الرؤية يخفي البعيد، ولا يمنع الضرب عن قرب." },
              { stats: [[["ضرب هدف Harrier يمنح لمدة "], ["2",C_CD], [" ثانية: سرعة هجوم "], ["28/41/54/67/80%",C_MS], [" • سرعة حركة "], ["20/25/30/35/40%",C_MS], [" • التفعيل يكشف مدى "], ["2100",C_CD], [" لمدة "], ["2",C_CD], [" ثانية والأبطال منهم • انتظار "], ["50/45/40/35/30",C_CD], [" ثانية"]]], short: "طوّرها أولًا: السرعة بعد كل علامة هي أساس تحكمك بالمسافة. التفعيل يكشف منطقة ضخمة دون مانا، لكن انتظاره طويل." },
              { stats: [[["ضرر جسدي "], ["40/65/90/115/140",C_PHYS], [" +20% bonus AD",C_PHYS], [" • دفع قصير بيقطع الحركة • بطء "], ["50%",C_MS], [" بيقل على "], ["1.5",C_CD], [" ثانية • نطة راجعة "], ["525",C_CD], [" • تعلّم Harrier وتجدّد مؤقت الضربة • مانا "], ["50",C_MANA], [" • انتظار "], ["12/11/10/9/8",C_CD], [" ثوانٍ"]]], short: "اقترب واقطع وأبطئ وعد إلى أقصى مدى ضربتك، ثم اضرب العلامة الجديدة. هذه وسيلة هروبك الوحيدة فلا تضيّعها." },
              { stats: [[["قناة "], ["2",C_CD], [" ثانية • سرعة حركة كلية "], ["+70/100/130%",C_MS], [" ومرور عبر الوحدات • Skystrike ضرر جسدي "], ["60/90/120",C_PHYS], [" +35% bonus AD",C_PHYS], [" في مدى "], ["700",C_CD], [" ويعلّم Harrier • الضرر من مصادر غير الأتباع يضيّع السرعة "], ["3",C_CD], [" ثوانٍ • التثبيت والتأريض والصمت تنهيها دون Skystrike • مانا "], ["50/25/0",C_MANA], [" • انتظار "], ["3",C_CD], [" ثوانٍ"]]], short: "أداة تجوّل وليست قدرة مطلقة للقتال. الضرب أو استخدام Q أو E أثناء التحليق يفعّل Skystrike حولك." }
            ]
          )
        : activeChamp.id.toLowerCase() === 'rakan'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[[ "Shield "], ["30–225",C_HP], [" by level "], ["+95% AP",C_MAGIC], [" • lasts until broken, refills after "], ["5s",C_CD], [" out of combat • hitting a champion cuts cooldown by "], ["1s",C_CD], [" • cooldown "], ["40–14.5s",C_CD], [" by level"]]], short: "Trade while the shield is up. Once it breaks you are fragile, so leave with E instead of extending the trade." },
              { stats: [[[ "Magic damage "], ["70/115/160/205/250",C_MAGIC], [" +70% AP",C_MAGIC], [" • range "], ["900",C_CD], [" • heal on champion or epic monster hit "], ["40–210",C_HP], [" by level "], ["+55% AP",C_MAGIC], [" after "], ["3s",C_CD], [" or on ally touch • mana "], ["45",C_MANA], [" • cooldown "], ["11/10/9/8/7s",C_CD]]], short: "Aim beside the minions, not through them. After a hit, move to the ally who needs the heal so it triggers at once." },
              { stats: [[[ "Magic damage "], ["70/120/170/220/270",C_MAGIC], [" +80% AP",C_MAGIC], [" • dash range "], ["650",C_CD], [" • knock-up "], ["1s",C_CD], [" after a "], ["0.35s",C_CD], [" delay • mana "], ["50/60/70/80/90",C_MANA], [" • cooldown "], ["14/13/12/11/10s",C_CD]]], short: "Max this first and aim where the target will be. Do not go in if E is not ready to leave or your team cannot follow." },
              { stats: [[[ "Shield "], ["50/75/100/125/150",C_HP], [" +70% AP",C_MAGIC], [" for "], ["3s",C_CD], [" • range "], ["700",C_CD], [", to Xayah "], ["1000",C_CD], [" • free recast within "], ["5s",C_CD], [" • mana "], ["40/45/50/55/60",C_MANA], [" • cooldown "], ["20/18/16/14/12s",C_CD]]], short: "Entry, exit and protection in one spell. Plan which ally you return to before engaging; on Xayah only the range grows, not the shield." },
              { stats: [[[ "Move speed "], ["75%",C_MS], [" and ghosting for "], ["4s",C_CD], [" • magic damage on touch "], ["100/200/300",C_MAGIC], [" +50% AP",C_MAGIC], [" • charm "], ["1/1.25/1.5s",C_CD], [" with "], ["75%",C_MS], [" slow • each champion touched extends it by "], ["0.25s",C_CD], [" • mana "], ["100",C_MANA], [" • cooldown "], ["130/110/90s",C_CD]]], short: "Cast it before W so the charm holds them in the circle. Flash is locked during the cast, so let it finish before Flashing in." }
            ]
          : [
              { stats: [[[ "درع "], ["30–225",C_HP], [" حسب المستوى "], ["+95% AP",C_MAGIC], [" • يبقى حتى يُكسر ويعود كاملًا بعد "], ["5",C_CD], [" ثوانٍ خارج القتال • إصابة بطل تقلّل الانتظار "], ["1",C_CD], [" ثانية • انتظار "], ["40–14.5",C_CD], [" ثانية حسب المستوى"]]], short: "أجرِ تبادلًا بينما الدرع جاهز. إذا انكسر تصبح هشًّا، فاخرج بـE بدلًا من إطالة التبادل." },
              { stats: [[[ "ضرر سحري "], ["70/115/160/205/250",C_MAGIC], [" +70% AP",C_MAGIC], [" • مدى "], ["900",C_CD], [" • علاج عند إصابة بطل أو وحش ملحمي "], ["40–210",C_HP], [" حسب المستوى "], ["+55% AP",C_MAGIC], [" بعد "], ["3",C_CD], [" ثوانٍ أو عند لمس حليف • مانا "], ["45",C_MANA], [" • انتظار "], ["11/10/9/8/7",C_CD], [" ثوانٍ"]]], short: "صوّب من جانب الأتباع لا من خلفهم. وبعد الإصابة اقترب من الحليف المحتاج ليبدأ العلاج فورًا." },
              { stats: [[[ "ضرر سحري "], ["70/120/170/220/270",C_MAGIC], [" +80% AP",C_MAGIC], [" • مدى اندفاعة "], ["650",C_CD], [" • رفع "], ["1",C_CD], [" ثانية بعد تأخير "], ["0.35",C_CD], [" ثانية • مانا "], ["50/60/70/80/90",C_MANA], [" • انتظار "], ["14/13/12/11/10",C_CD], [" ثوانٍ"]]], short: "طوّرها أولًا وصوّب نحو المكان الذي سيكون فيه الهدف. لا تدخل إذا لم تكن E جاهزة للخروج أو لم يكن فريقك سيتابع." },
              { stats: [[[ "درع "], ["50/75/100/125/150",C_HP], [" +70% AP",C_MAGIC], [" لمدة "], ["3",C_CD], [" ثوانٍ • مدى "], ["700",C_CD], ["، وإلى Xayah "], ["1000",C_CD], [" • إعادة مجانية خلال "], ["5",C_CD], [" ثوانٍ • مانا "], ["40/45/50/55/60",C_MANA], [" • انتظار "], ["20/18/16/14/12",C_CD], [" ثانية"]]], short: "دخول وخروج وحماية في مهارة واحدة. احسب موقع الحليف الذي ستعود إليه قبل الدخول؛ على Xayah يزداد المدى فقط لا الدرع." },
              { stats: [[[ "سرعة حركة "], ["75%",C_MS], [" ومرور من الوحدات لمدة "], ["4",C_CD], [" ثوانٍ • ضرر سحري عند اللمس "], ["100/200/300",C_MAGIC], [" +50% AP",C_MAGIC], [" • سحر "], ["1/1.25/1.5",C_CD], [" ثانية مع بطء "], ["75%",C_MS], [" • كل بطل تلمسه يزيد المدة "], ["0.25",C_CD], [" ثانية • مانا "], ["100",C_MANA], [" • انتظار "], ["130/110/90",C_CD], [" ثانية"]]], short: "فعّلها قبل W ليمسك السحر بهم داخل الدائرة. مهارة Flash مقفولة أثناء التفعيل، فانتظر حتى ينتهي قبل الدخول بها." }
            ]
        : lang === 'en'
          ? [
              { stats: [[[ "Shield "], ["31–255",C_HP], [" by level "], ["+80% AP",C_MAGIC], [" • lasts until broken, refills after "], ["5s",C_CD], [" out of combat • hitting a champion cuts cooldown by "], ["1s",C_CD], [" • cooldown "], ["35–14s",C_CD], [" by level"]]], short: "Trade while the shield is up. Once it breaks you are fragile, so leave with Skill 3 instead of extending the trade." },
              { stats: [[[ "CD "], ["10/9/8/7s",C_CD], [" • Cost "], ["60",C_MANA], [" • magic damage "], ["90/150/210/270",C_MAGIC], [" +60% AP",C_MAGIC], [" • range "], ["900",C_CD], [" • heal on champion or epic monster hit "], ["56–140",C_HP], [" by level "], ["+70% AP",C_MAGIC], [" after "], ["3s",C_CD], [" or on ally touch"]]], short: "Aim beside the minions, not through them. After a hit, move to the ally who needs the heal so it triggers at once." },
              { stats: [[[ "CD "], ["16/14/12/10s",C_CD], [" • Cost "], ["50/60/70/80",C_MANA], [" • magic damage "], ["70/135/200/265",C_MAGIC], [" +45% AP",C_MAGIC], [" • dash range "], ["600",C_CD], [" • knock-up "], ["1s",C_CD], [" after a "], ["0.35s",C_CD], [" delay"]]], short: "Max this first and aim where the target will be. Do not go in if Skill 3 is not ready to leave or your team cannot follow." },
              { stats: [[[ "CD "], ["18/16/14/12s",C_CD], [" • Cost "], ["60/70/80/90",C_MANA], [" • shield "], ["50/80/110/140",C_HP], [" +65% AP",C_MAGIC], [" for "], ["3s",C_CD], [" • on Xayah shield "], ["62.5/100/137.5/175",C_HP], [" +81.25% AP",C_MAGIC], [" on a shorter cooldown • free recast within "], ["5s",C_CD]]], short: "Entry, exit and protection in one spell. On Xayah the shield is 25% larger, making her the safest return target." },
              { stats: [[[ "CD "], ["80/70/60s",C_CD], [" • Cost "], ["100",C_MANA], [" • move speed "], ["60%",C_MS], [" for "], ["4s",C_CD], [" • magic damage on touch "], ["100/200/300",C_MAGIC], [" +50% AP",C_MAGIC], [" • charm "], ["1/1.25/1.5s",C_CD], [" with "], ["75%",C_MS], [" slow • each champion touched extends it by "], ["0.25s",C_CD]]], short: "Unlocks at level 5. Cast it before Skill 2 so the charm holds them in the circle, and come from fog or a flank when you can." }
            ]
          : [
              { stats: [[[ "درع "], ["31–255",C_HP], [" حسب المستوى "], ["+80% AP",C_MAGIC], [" • يبقى حتى يُكسر ويعود كاملًا بعد "], ["5",C_CD], [" ثوانٍ خارج القتال • إصابة بطل تقلّل الانتظار "], ["1",C_CD], [" ثانية • انتظار "], ["35–14",C_CD], [" ثانية حسب المستوى"]]], short: "أجرِ تبادلًا بينما الدرع جاهز. إذا انكسر تصبح هشًّا، فاخرج بالمهارة 3 بدلًا من إطالة التبادل." },
              { stats: [[[ "التبريد "], ["10/9/8/7",C_CD], [" ثوانٍ • التكلفة "], ["60",C_MANA], [" • ضرر سحري "], ["90/150/210/270",C_MAGIC], [" +60% AP",C_MAGIC], [" • مدى "], ["900",C_CD], [" • علاج عند إصابة بطل أو وحش كبير "], ["56–140",C_HP], [" حسب المستوى "], ["+70% AP",C_MAGIC], [" بعد "], ["3",C_CD], [" ثوانٍ أو عند لمس حليف"]]], short: "صوّب من جانب الأتباع لا من خلفهم. وبعد الإصابة اقترب من الحليف المحتاج ليبدأ العلاج فورًا." },
              { stats: [[[ "التبريد "], ["16/14/12/10",C_CD], [" ثوانٍ • التكلفة "], ["50/60/70/80",C_MANA], [" • ضرر سحري "], ["70/135/200/265",C_MAGIC], [" +45% AP",C_MAGIC], [" • مدى اندفاعة "], ["600",C_CD], [" • رفع "], ["1",C_CD], [" ثانية بعد تأخير "], ["0.35",C_CD], [" ثانية"]]], short: "طوّرها أولًا وصوّب نحو المكان الذي سيكون فيه الهدف. لا تدخل إذا لم تكن المهارة 3 جاهزة للخروج أو لم يكن فريقك سيتابع." },
              { stats: [[[ "التبريد "], ["18/16/14/12",C_CD], [" ثانية • التكلفة "], ["60/70/80/90",C_MANA], [" • درع "], ["50/80/110/140",C_HP], [" +65% AP",C_MAGIC], [" لمدة "], ["3",C_CD], [" ثوانٍ • على Xayah درع "], ["62.5/100/137.5/175",C_HP], [" +81.25% AP",C_MAGIC], [" وانتظار أقل • إعادة مجانية خلال "], ["5",C_CD], [" ثوانٍ"]]], short: "دخول وخروج وحماية في مهارة واحدة. على Xayah الدرع أكبر بـ25% فهي أأمن هدف ترجع له." },
              { stats: [[[ "التبريد "], ["80/70/60",C_CD], [" ثانية • التكلفة "], ["100",C_MANA], [" • سرعة حركة "], ["60%",C_MS], [" لمدة "], ["4",C_CD], [" ثوانٍ • ضرر سحري عند اللمس "], ["100/200/300",C_MAGIC], [" +50% AP",C_MAGIC], [" • سحر "], ["1/1.25/1.5",C_CD], [" ثانية مع بطء "], ["75%",C_MS], [" • كل بطل تلمسه يزيد المدة "], ["0.25",C_CD], [" ثانية"]]], short: "تُفتح في المستوى 5. فعّلها قبل المهارة 2 ليمسك السحر بهم داخل الدائرة، وادخل من الضباب أو بالتفاف متى استطعت." }
            ]
          )

        : activeChamp.id.toLowerCase() === 'rammus'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[[ "Bonus AD "], ["15%",C_PHYS], [" of total "], ["Armor",C_ARMOR], [" • Bonus AD "], ["15%",C_PHYS], [" of total "], ["Magic Resist",C_MR], [" • Defensive items also raise your basic attacks"]]], short: "Every Armor and Magic Resist item is also attack damage. W raising your resistances raises your AD with it." },
              { stats: [[[ "Magic damage "], ["80/120/160/200/240",C_MAGIC], [" +100% AP",C_MAGIC], [" • Slow "], ["40/50/60/70/80%",C_MS], [" for "], ["1s",C_CD], [" • Stun "], ["0.4s",C_CD], [" and knockback on collision • Move speed up to "], ["150–235%",C_MS], [" by level over "], ["6s",C_CD], [" • mana "], ["60",C_MANA], [" • cooldown "], ["12/10.5/9/7.5/6s",C_CD]]], short: "Max this first and enter from a clean angle; minions and monsters stop the roll. E cannot be cast while rolling and W ends it." },
              { stats: [[[ "Bonus Armor "], ["25/30/35/40/45",C_ARMOR], [" +30/35/40/45/50% total Armor",C_ARMOR], [" • Bonus Magic Resist "], ["20/25/30/35/40",C_MR], [" +30/35/40/45/50% total Magic Resist",C_MR], [" • Reflect magic damage "], ["15",C_MAGIC], [" +10% total Armor",C_ARMOR], [" +10% total Magic Resist",C_MR], [" • Duration "], ["7s",C_CD], [" with no self-slow • mana "], ["40",C_MANA], [" • cooldown "], ["7s",C_CD]]], short: "Activate it right after the taunt so forced attacks land in the curl. Ending it early grants no speed, and Q or R ends it." },
              { stats: [[[ "Taunt "], ["1.2/1.4/1.6/1.8/2s",C_CD], [" • Range "], ["325",C_CD], [" • Monster magic damage "], ["80/100/120/140/160",C_MAGIC], [" +70% AP",C_MAGIC], [" • No bonus attack speed • mana "], ["50",C_MANA], [" • cooldown "], ["12s",C_CD]]], short: "Max this second and taunt the highest basic-attack threat, not the nearest tank." },
              { stats: [[[ "Magic damage "], ["150/250/350",C_MAGIC], [" +60% AP",C_MAGIC], [" • Slow "], ["30/40/50%",C_MS], [" for "], ["1.5s",C_CD], [" • Aftershocks "], ["3",C_CD], [" over "], ["3.5s",C_CD], [" refresh the slow • Center knock-up "], ["0.75s",C_CD], [" plus Powerball damage when cast during Q • Range "], ["800",C_CD], [" or "], ["150%",C_MS], [" of move speed • mana "], ["100",C_MANA], [" • cooldown "], ["120/105/90s",C_CD]]], short: "Build Q speed first so the leap travels farther, over a wall or onto the backline, and lands on the group center." }
            ]
          : [
              { stats: [[[ "AD إضافي "], ["15%",C_PHYS], [" من "], ["Armor",C_ARMOR], [" الكلي • AD إضافي "], ["15%",C_PHYS], [" من "], ["مقاومة السحر",C_MR], [" الكلية • العناصر الدفاعية تزيد ضرباتك العادية أيضًا"]]], short: "كل عنصر Armor ومقاومة السحر يزيد ضرر ضرباتك أيضًا، وعندما ترفع W دفاعاتك فإنها ترفع AD معها." },
              { stats: [[[ "ضرر سحري "], ["80/120/160/200/240",C_MAGIC], [" +100% AP",C_MAGIC], [" • بطء "], ["40/50/60/70/80%",C_MS], [" لمدة "], ["1",C_CD], [" ثانية • صعق "], ["0.4",C_CD], [" ثانية ودفع عند الاصطدام • سرعة حركة حتى "], ["150–235%",C_MS], [" حسب المستوى على "], ["6",C_CD], [" ثوانٍ • مانا "], ["60",C_MANA], [" • انتظار "], ["12/10.5/9/7.5/6",C_CD], [" ثوانٍ"]]], short: "طوّرها أولًا وادخل من زاوية نظيفة؛ الأتباع والوحوش يوقفون التدحرج، وE غير متاحة أثناءه وW تنهيه." },
              { stats: [[[ "Armor إضافي "], ["25/30/35/40/45",C_ARMOR], [" +30/35/40/45/50% من Armor الكلي",C_ARMOR], [" • مقاومة سحر إضافية "], ["20/25/30/35/40",C_MR], [" +30/35/40/45/50% من مقاومة السحر الكلية",C_MR], [" • رد ضرر سحري "], ["15",C_MAGIC], [" +10% من Armor الكلي",C_ARMOR], [" +10% من مقاومة السحر الكلية",C_MR], [" • المدة "], ["7",C_CD], [" ثوانٍ دون بطء حركة • مانا "], ["40",C_MANA], [" • انتظار "], ["7",C_CD], [" ثوانٍ"]]], short: "فعّلها بعد الاستفزاز مباشرةً لتُوجَّه الضربات الإجبارية إلى الدرع. إنهاؤها مبكرًا لا يمنحك سرعة، وQ أو R تنهيها." },
              { stats: [[[ "استفزاز "], ["1.2/1.4/1.6/1.8/2",C_CD], [" ثانية • مدى "], ["325",C_CD], [" • ضرر سحري على الوحوش "], ["80/100/120/140/160",C_MAGIC], [" +70% AP",C_MAGIC], [" • لا توجد سرعة هجوم إضافية • مانا "], ["50",C_MANA], [" • انتظار "], ["12",C_CD], [" ثانية"]]], short: "طوّرها ثانيًا واستفز صاحب أعلى ضرر هجوم، لا أقرب بطل دفاعي." },
              { stats: [[[ "ضرر سحري "], ["150/250/350",C_MAGIC], [" +60% AP",C_MAGIC], [" • بطء "], ["30/40/50%",C_MS], [" لمدة "], ["1.5",C_CD], [" ثانية • هزات "], ["3",C_CD], [" على "], ["3.5",C_CD], [" ثانية تجدّد البطء • رفع المركز "], ["0.75",C_CD], [" ثانية وضرر Q إذا قفزت أثناءها • مدى "], ["800",C_CD], [" أو "], ["150%",C_MS], [" من سرعة الحركة • مانا "], ["100",C_MANA], [" • انتظار "], ["120/105/90",C_CD], [" ثانية"]]], short: "ابنِ سرعة Q أولًا لتطول القفزة، فوق جدار أو نحو الخط الخلفي، وتهبط في مركز التجمع." }
            ]
        : lang === 'en'
          ? [
              { stats: [[[ "Out-of-combat move speed "], ["32–60",C_MS], [" by level • During Skill 1 "], ["61–75",C_MS], [" by level • Starts after "], ["5s",C_CD], [" without damage or abilities"]]], short: "Plan the gank path out of combat so you arrive at full speed; taking damage or casting stops it." },
              { stats: [[[ "Cooldown "], ["12/10/8/6s",C_CD], [" • Cost "], ["65",C_MANA], [" • Magic damage "], ["80/110/140/170",C_MAGIC], [" +100% AP",C_MAGIC], [" • Slow "], ["40/50/60/70%",C_MS], [" for "], ["1s",C_CD], [" • Stun and reveal "], ["0.5s",C_CD], [" and knockback on collision • Move speed up to "], ["120–190%",C_MS], [" by level over "], ["6s",C_CD]]], short: "Max this first and enter from a clean angle; minions stop the roll and Skill 2 ends it." },
              { stats: [[[ "Cooldown "], ["7s",C_CD], [" • Cost "], ["40",C_MANA], [" • Spike magic damage "], ["12/14/16/18",C_MAGIC], [" +10% total Armor",C_ARMOR], [" • Against monsters "], ["175%",C_MAGIC], [" of it • Bonus Armor "], ["30",C_ARMOR], [" +30/40/50/60% total Armor",C_ARMOR], [" • Bonus Magic Resist "], ["10",C_MR], [" +35/40/45/50% total Magic Resist",C_MR], [" • Spike damage up "], ["40%",C_MAGIC], [" and returned to attackers • Duration "], ["6s",C_CD], [" with no self-slow"]]], short: "Activate it with the taunt so forced attacks come back at them. Skill 1 or Ult ends it automatically." },
              { stats: [[[ "Cooldown "], ["13.5/13/12.5/12s",C_CD], [" • Cost "], ["50",C_MANA], [" • Taunt "], ["1.25/1.5/1.75/2s",C_CD], [" • Attack speed "], ["35/45/55/65%",C_MS], [" decaying over "], ["5s",C_CD]]], short: "Max this second and taunt the highest basic-attack threat, not the nearest tank." },
              { stats: [[[ "Cooldown "], ["70/60/50s",C_CD], [" • Cost "], ["100",C_MANA], [" • Magic damage "], ["75/150/225",C_MAGIC], [" +50% AP",C_MAGIC], [" • Slow "], ["12.5/15/17.5%",C_MS], [" stacking to "], ["50/60/70%",C_MS], [" • Aftershock magic damage "], ["30/45/60",C_MAGIC], [" +20% AP",C_MAGIC], [" each second over "], ["4s",C_CD], [" • Center knock-up "], ["1s",C_CD], [" plus Skill 1 damage when cast during Skill 1"]]], short: "Unlocks at level 5. Build Skill 1 speed first so the leap travels farther and lands on the group center." }
            ]
          : [
              { stats: [[[ "سرعة حركة خارج القتال "], ["32–60",C_MS], [" حسب المستوى • أثناء المهارة 1 "], ["61–75",C_MS], [" حسب المستوى • تبدأ بعد "], ["5",C_CD], [" ثوانٍ دون ضرر ولا مهارات"]]], short: "خطّط مسار الكمين وأنت خارج القتال لتصل بأقصى سرعة؛ الضرر أو استخدام مهارة يوقفها." },
              { stats: [[[ "التبريد "], ["12/10/8/6",C_CD], [" ثوانٍ • التكلفة "], ["65",C_MANA], [" • ضرر سحري "], ["80/110/140/170",C_MAGIC], [" +100% AP",C_MAGIC], [" • بطء "], ["40/50/60/70%",C_MS], [" لمدة "], ["1",C_CD], [" ثانية • صعق وكشف "], ["0.5",C_CD], [" ثانية ودفع عند الاصطدام • سرعة حركة حتى "], ["120–190%",C_MS], [" حسب المستوى على "], ["6",C_CD], [" ثوانٍ"]]], short: "طوّرها أولًا وادخل من زاوية نظيفة؛ الأتباع يوقفون التدحرج والمهارة 2 تنهيه." },
              { stats: [[[ "التبريد "], ["7",C_CD], [" ثوانٍ • التكلفة "], ["40",C_MANA], [" • ضرر شوكات سحري "], ["12/14/16/18",C_MAGIC], [" +10% من Armor الكلي",C_ARMOR], [" • على الوحوش "], ["175%",C_MAGIC], [" منه • Armor إضافي "], ["30",C_ARMOR], [" +30/40/50/60% من Armor الكلي",C_ARMOR], [" • مقاومة سحر إضافية "], ["10",C_MR], [" +35/40/45/50% من مقاومة السحر الكلية",C_MR], [" • ضرر الشوكات يزداد "], ["40%",C_MAGIC], [" وبيرد على المهاجمين • المدة "], ["6",C_CD], [" ثوانٍ دون بطء حركة"]]], short: "فعّلها مع الاستفزاز لترتد الضربات الإجبارية على صاحبها. المهارة 1 أو القدرة المطلقة تنهيها تلقائيًا." },
              { stats: [[[ "التبريد "], ["13.5/13/12.5/12",C_CD], [" ثانية • التكلفة "], ["50",C_MANA], [" • استفزاز "], ["1.25/1.5/1.75/2",C_CD], [" ثانية • سرعة هجوم "], ["35/45/55/65%",C_MS], [" بتقل على "], ["5",C_CD], [" ثوانٍ"]]], short: "طوّرها ثانيًا واستفز صاحب أعلى ضرر هجوم، لا أقرب بطل دفاعي." },
              { stats: [[[ "التبريد "], ["70/60/50",C_CD], [" ثانية • التكلفة "], ["100",C_MANA], [" • ضرر سحري "], ["75/150/225",C_MAGIC], [" +50% AP",C_MAGIC], [" • بطء "], ["12.5/15/17.5%",C_MS], [" يتراكم حتى "], ["50/60/70%",C_MS], [" • ضرر هزات سحري "], ["30/45/60",C_MAGIC], [" +20% AP",C_MAGIC], [" كل ثانية على "], ["4",C_CD], [" ثوانٍ • رفع المركز "], ["1",C_CD], [" ثانية وضرر المهارة 1 إذا قفزت أثناءها"]]], short: "تُفتح في المستوى 5. ابنِ سرعة المهارة 1 أولًا لتطول القفزة وتهبط في مركز التجمع." }
            ]
          )
        : activeChamp.id.toLowerCase() === 'reksai'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[[ "Fury on champion or monster hit "], ["25",C_PHYS], [" • Fury on minion "], ["4",C_PHYS], [" • Fury on ward or plant "], ["5",C_PHYS], [" • Ability hit Fury "], ["25",C_PHYS], [" except Queen's Wrath • Heal while burrowed up to "], ["9–20%",C_HP], [" of maximum health by level over "], ["3s",C_CD], [" • Fury decay after "], ["8s",C_CD], [" out of combat, "], ["20",C_PHYS], [" per second"]]], short: "Fill Fury above ground for the true-damage bite, or burrow with it to heal between camps." },
              { stats: [[[ "Cooldown "], ["4/3.5/3/2.5/2s",C_CD], [" • Cost none • Bonus attack speed "], ["35%",C_MS], [" for "], ["3s",C_CD], [" • Empowered attacks "], ["3",C_CD], [" • Bonus physical damage "], ["30/35/40/45/50% AD",C_PHYS], [" to target and nearby enemies • Prey Seeker cooldown "], ["10s",C_CD], [" • Prey Seeker magic damage "], ["50/80/110/140/170",C_MAGIC], [" +25% bonus AD",C_PHYS], [" +70% AP",C_MAGIC], [" • Reveal "], ["5s",C_CD], [" and mark for R • Prey Seeker range "], ["1500",C_CD]]], short: "Max this first. Basic attack before it for the reset above ground; fire Prey Seeker underground to scout and mark." },
              { stats: [[[ "Cooldown "], ["4s",C_CD], [" • Cost none • Bonus move speed "], ["5/10/15/20/25",C_MS], [" • Vision radius "], ["385",C_CD], [" while burrowed • Tremor Sense range "], ["1500",C_CD], [" once per second • Unburrow magic damage "], ["30/55/80/105/130",C_MAGIC], [" +80% AP",C_MAGIC], [" • Knock-up "], ["1s",C_CD], [" • Same target displaced again after "], ["10/9/8/7/6s",C_CD]]], short: "Surface directly under the target. Stationary enemies do not pulse, so do not trust your eyes underground." },
              { stats: [[[ "Cooldown "], ["6s",C_CD], [" • Cost none • Bite physical damage "], ["80/95/120/145/170",C_PHYS], [" +60% bonus AD",C_PHYS], [" • Full Fury true damage "], ["84/114/144/174/204",C_LETH], [" +72% bonus AD",C_PHYS], [" at "], ["120%",C_LETH], [" damage • Bite range "], ["225",C_CD], [" • Tunnel cooldown "], ["18/17/16/15/14s",C_CD], [" • Tunnel range "], ["850",C_CD], [" • Tunnels active "], ["8",C_CD], [" lasting up to "], ["10",C_CD], [" minutes • Tunnel reuse "], ["6/5/4/3/2s",C_CD]]], short: "Max this second. Hold the bite until Fury is full when the kill needs true damage; build tunnels before fights." },
              { stats: [[[ "Cooldown "], ["120/100/80s",C_CD], [" • Cost none • Mark duration "], ["5s",C_CD], [" • Range "], ["1500",C_CD], [" • Untargetable "], ["0.9s",C_CD], [" • Physical damage "], ["150/250/350",C_PHYS], [" +100% bonus AD",C_PHYS], [" +15/20/25% target maximum health",C_PHYS], [" • Burrowed cast ends unburrowed with no knock-up"]]], short: "Unlocks at level 6. It only casts on a marked target; save it to finish or dodge a lethal ability." }
            ]
          : [
              { stats: [[[ "Fury على بطل أو وحش "], ["25",C_PHYS], [" • Fury على مينيون "], ["4",C_PHYS], [" • Fury على كاشف رؤية أو نبات "], ["5",C_PHYS], [" • Fury من إصابة مهارة "], ["25",C_PHYS], [" عدا Q فوق الأرض • علاج تحت الأرض حتى "], ["9–20%",C_HP], [" من الصحة القصوى حسب المستوى على "], ["3",C_CD], [" ثوانٍ • تقلّ الـFury بعد "], ["8",C_CD], [" ثوانٍ خارج القتال بمعدل "], ["20",C_PHYS], [" كل ثانية"]]], short: "املأ الـFury فوق الأرض للعضة ذات الضرر الحقيقي، أو انزل بها تحت الأرض للعلاج بين المعسكرات." },
              { stats: [[[ "التبريد "], ["4/3.5/3/2.5/2",C_CD], [" ثانية • التكلفة بدون تكلفة • سرعة هجوم إضافية "], ["35%",C_MS], [" لمدة "], ["3",C_CD], [" ثوانٍ • ضربات مقوّاة "], ["3",C_CD], [" • ضرر جسدي إضافي "], ["30/35/40/45/50% AD",C_PHYS], [" للهدف ومن حوله • تبريد Prey Seeker "], ["10",C_CD], [" ثوانٍ • ضرر Prey Seeker السحري "], ["50/80/110/140/170",C_MAGIC], [" +25% AD إضافي",C_PHYS], [" +70% AP",C_MAGIC], [" • كشف "], ["5",C_CD], [" ثوانٍ وتعليم لـR • مدى Prey Seeker "], ["1500",C_CD]]], short: "طوّرها أولًا. وجّه AA قبلها فوق الأرض لإعادة الضربة، وأطلق Prey Seeker تحت الأرض للكشف والتعليم." },
              { stats: [[[ "التبريد "], ["4",C_CD], [" ثوانٍ • التكلفة: بلا تكلفة • سرعة حركة إضافية "], ["5/10/15/20/25",C_MS], [" • مدى الرؤية "], ["385",C_CD], [" وأنت تحت الأرض • مدى Tremor Sense "], ["1500",C_CD], [" مرة كل ثانية • ضرر الخروج السحري "], ["30/55/80/105/130",C_MAGIC], [" +80% AP",C_MAGIC], [" • رفع "], ["1",C_CD], [" ثانية • يُرفع الهدف نفسه مجددًا بعد "], ["10/9/8/7/6",C_CD], [" ثوانٍ"]]], short: "اصعد تحت الهدف نفسه. الثابت لا يظهر في الاهتزاز، فلا تعتمد على نظرك وأنت تحت الأرض." },
              { stats: [[[ "التبريد "], ["6",C_CD], [" ثوانٍ • التكلفة: بلا تكلفة • ضرر العضة الجسدي "], ["80/95/120/145/170",C_PHYS], [" +60% AD إضافي",C_PHYS], [" • ضرر حقيقي عند Fury كاملة "], ["84/114/144/174/204",C_LETH], [" +72% AD إضافي",C_PHYS], [" بنسبة "], ["120%",C_LETH], [" من الضرر • مدى العضة "], ["225",C_CD], [" • تبريد النفق "], ["18/17/16/15/14",C_CD], [" ثانية • مدى النفق "], ["850",C_CD], [" • أنفاق نشطة "], ["8",C_CD], [" تدوم حتى "], ["10",C_CD], [" دقائق • إعادة استخدام النفق "], ["6/5/4/3/2",C_CD], [" ثانية"]]], short: "طوّرها ثانيًا. احتفظ بالعضة حتى تكتمل الـFury إذا كان القتل يحتاج إلى ضرر حقيقي، وابنِ الأنفاق قبل القتال." },
              { stats: [[[ "التبريد "], ["120/100/80",C_CD], [" ثانية • التكلفة بدون تكلفة • مدة التعليم "], ["5",C_CD], [" ثوانٍ • المدى "], ["1500",C_CD], [" • غير قابل للاستهداف "], ["0.9",C_CD], [" ثانية • ضرر جسدي "], ["150/250/350",C_PHYS], [" +100% AD إضافي",C_PHYS], [" +15/20/25% من صحة الهدف القصوى",C_PHYS], [" • التفعيل تحت الأرض يخرجك فوق الأرض دون رفع"]]], short: "تُفتح في المستوى 6. تعمل على هدف معلّم فقط، فاحتفظ بها للإنهاء أو تفادي مهارة قاتلة." }
            ]
        : lang === 'en'
          ? [
              { stats: [[[ "Fury on champion or monster hit "], ["25",C_PHYS], [" • Fury on minion or ward "], ["4",C_PHYS], [" • Ability hit Fury "], ["25",C_PHYS], [" except Skill 1 above ground • Heal while burrowed up to "], ["10–21%",C_HP], [" of maximum health by level over "], ["3s",C_CD], [" • Fury decay after "], ["10s",C_CD], [" out of combat, "], ["20",C_PHYS], [" per second"]]], short: "Fill Fury above ground for the true-damage bite, or burrow with it to heal between camps." },
              { stats: [[[ "Cooldown "], ["3.5/3/2.5/2s",C_CD], [" • Cost none • Bonus attack speed "], ["40%",C_MS], [" for "], ["3s",C_CD], [" • Empowered attacks "], ["3",C_CD], [" • Bonus physical damage "], ["40/45/50/55% AD",C_PHYS], [" to target and nearby enemies • Prey Seeker cooldown "], ["3s",C_CD], [" • Prey Seeker magic damage "], ["55/95/135/175",C_MAGIC], [" +30% bonus AD",C_PHYS], [" • Reveal "], ["5s",C_CD], [" and mark for Ult"]]], short: "Max this first. Fire Prey Seeker underground to scout and mark before tunneling in." },
              { stats: [[[ "Cooldown "], ["4s",C_CD], [" • Cost none • Bonus move speed "], ["25/30/35/40",C_MS], [" • Reduced vision and no basic attacks while burrowed • Tremor Sense once per second • Unburrow magic damage and knock-up "], ["1s",C_CD], [" • Same enemy knocked up again after a few seconds"]]], short: "Max this last. Surface directly under the target; stationary enemies do not show underground." },
              { stats: [[[ "Cooldown "], ["6s",C_CD], [" • Cost none • Bite physical damage "], ["80/110/140/170",C_PHYS], [" +80% bonus AD",C_PHYS], [" • Full Fury true damage "], ["120/165/210/255",C_LETH], [" +120% bonus AD",C_PHYS], [" at "], ["150%",C_LETH], [" damage • Tunnel lasts "], ["5",C_CD], [" minutes • Tunnels active "], ["8",C_CD], [" • Enemy destroys a tunnel by standing on an entrance "], ["1.5s",C_CD]]], short: "Max this second. Hold the bite until Fury is full for true damage; build tunnels before fights." },
              { stats: [[[ "Cooldown "], ["70/60/50s",C_CD], [" • Cost none • Mark duration "], ["5s",C_CD], [" • Untargetable "], ["0.9s",C_CD], [" • Target revealed "], ["1.5s",C_CD], [" • Physical damage "], ["175/275/375",C_PHYS], [" +110% bonus AD",C_PHYS], [" +15/20/25% target maximum health",C_PHYS], [" • Burrowed cast ends above ground with no knock-up"]]], short: "Unlocks at level 5. Surface with Skill 2 first if you need the knock-up." }
            ]
          : [
              { stats: [[[ "Fury على بطل أو وحش "], ["25",C_PHYS], [" • Fury على تابع أو كاشف رؤية "], ["4",C_PHYS], [" • Fury من إصابة مهارة "], ["25",C_PHYS], [" عدا المهارة 1 فوق الأرض • علاج تحت الأرض حتى "], ["10–21%",C_HP], [" من الصحة القصوى حسب المستوى على "], ["3",C_CD], [" ثوانٍ • تقلّ الـFury بعد "], ["10",C_CD], [" ثوانٍ خارج القتال بمعدل "], ["20",C_PHYS], [" كل ثانية"]]], short: "املأ الـFury فوق الأرض للعضة ذات الضرر الحقيقي، أو انزل بها تحت الأرض للعلاج بين المعسكرات." },
              { stats: [[[ "التبريد "], ["3.5/3/2.5/2",C_CD], [" ثانية • التكلفة بدون تكلفة • سرعة هجوم إضافية "], ["40%",C_MS], [" لمدة "], ["3",C_CD], [" ثوانٍ • ضربات مقوّاة "], ["3",C_CD], [" • ضرر جسدي إضافي "], ["40/45/50/55% AD",C_PHYS], [" للهدف ومن حوله • تبريد Prey Seeker "], ["3",C_CD], [" ثوانٍ • ضرر Prey Seeker السحري "], ["55/95/135/175",C_MAGIC], [" +30% AD إضافي",C_PHYS], [" • كشف "], ["5",C_CD], [" ثوانٍ وتعليم للقدرة المطلقة"]]], short: "طوّرها أولًا. أطلق Prey Seeker تحت الأرض للكشف والتعليم قبل الدخول عبر النفق." },
              { stats: [[[ "التبريد "], ["4",C_CD], [" ثوانٍ • التكلفة: بلا تكلفة • سرعة حركة إضافية "], ["25/30/35/40",C_MS], [" • رؤية أقل ودون ضربات عادية وأنت تحت الأرض • حاسة اهتزاز مرة كل ثانية • ضرر خروج سحري ورفع "], ["1",C_CD], [" ثانية • يُرفع العدو نفسه مجددًا بعد ثوانٍ"]]], short: "طوّرها أخيرًا. اصعد تحت الهدف نفسه، فالثابت لا يظهر وأنت تحت الأرض." },
              { stats: [[[ "التبريد "], ["6",C_CD], [" ثانية • التكلفة: بلا تكلفة • ضرر العضة الجسدي "], ["80/110/140/170",C_PHYS], [" +80% AD إضافي",C_PHYS], [" • ضرر حقيقي عند Fury كاملة "], ["120/165/210/255",C_LETH], [" +120% AD إضافي",C_PHYS], [" بنسبة "], ["150%",C_LETH], [" من الضرر • يدوم النفق "], ["5",C_CD], [" دقائق • أنفاق نشطة "], ["8",C_CD], [" • يدمّر العدو النفق إذا وقف على مدخل "], ["1.5",C_CD], [" ثانية"]]], short: "طوّرها ثانيًا. احتفظ بالعضة حتى تكتمل الـFury للضرر الحقيقي، وابنِ الأنفاق قبل القتال." },
              { stats: [[[ "التبريد "], ["70/60/50",C_CD], [" ثانية • التكلفة بدون تكلفة • مدة التعليم "], ["5",C_CD], [" ثوانٍ • غير قابل للاستهداف "], ["0.9",C_CD], [" ثانية • كشف الهدف "], ["1.5",C_CD], [" ثانية • ضرر جسدي "], ["175/275/375",C_PHYS], [" +110% AD إضافي",C_PHYS], [" +15/20/25% من صحة الهدف القصوى",C_PHYS], [" • التفعيل تحت الأرض يخرجك فوق الأرض دون رفع"]]], short: "تُفتح في المستوى 5. اصعد بالمهارة 2 أولًا إذا كنت تحتاج إلى الرفع." }
            ]
          )

        : activeChamp.id.toLowerCase() === 'rell'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[[ "Bonus magic damage on basic attacks "], ["5%",C_MAGIC], [" of total "], ["Armor",C_ARMOR], [" + "], ["5%",C_MAGIC], [" of total "], ["Magic Resist",C_MR], [" • Resistance steal per stack "], ["3%",C_ARMOR], [" Armor and Magic Resist • Max stacks "], ["5",C_CD], [" for "], ["15%",C_ARMOR], [" total • Stack duration "], ["5s",C_CD], [" refreshing on hit • Minimum steal "], ["1.5–3",C_ARMOR], [" by level • You gain the total reduced from all afflicted enemies"]]], short: "Keep hitting the same target: they get softer while you get tankier." },
              { stats: [[[ "Cooldown "], ["11/10.5/10/9.5/9s",C_CD], [" • Cost "], ["50",C_MANA], [" Mana • Magic damage "], ["60/100/140/180/220",C_MAGIC], [" +60% AP",C_MAGIC], [" • Stun "], ["0.65s",C_CD], [" • Destroys damage shields before the damage • Short lunge forward • Spell shields block it"]]], short: "Max last. Hold it for a big damage shield or to stun the group after R." },
              { stats: [[[ "Cooldown "], ["10s",C_CD], [" • Cost "], ["40",C_MANA], [" Mana • Mounted bonus Move Speed "], ["20/25/30/35/40",C_MS], [" • Crash Down magic damage "], ["60/90/120/150/180",C_MAGIC], [" +60% AP",C_MAGIC], [" • Shield "], ["20/40/60/80/100",C_HP], [" +11% maximum Health",C_HP], [" until destroyed or Mount Up • Landing stun "], ["0.8s",C_CD], [" and knock-up "], ["0.4s",C_CD], [" with a forward slide • Dismounted "], ["+15%",C_ARMOR], [" bonus Armor and Magic Resist, "], ["+20%",C_MS], [" Attack Speed, "], ["+75",C_CD], [" attack range • Mount Up Move Speed "], ["30%",C_MS], [" decaying over "], ["2s",C_CD], [" • Charged attack within "], ["3.5s",C_CD], [" bonus magic damage "], ["10/25/40/55/70",C_MAGIC], [" +40% AP",C_MAGIC], [" • Charged attack stun "], ["0.6s",C_CD], [" and fling over you"]]], short: "Max first. Flash before the leap, not during it; dismounted you are tankier but lose mounted speed." },
              { stats: [[[ "Cooldown "], ["14/13/12/11/10s",C_CD], [" • Cost "], ["40",C_MANA], [" Mana • Move Speed for you and an ally "], ["15%",C_MS], [" for "], ["3s",C_CD], [" • Move Speed toward each other or a visible enemy "], ["30%",C_MS], [" • Next basic attack or Q explosion within "], ["5s",C_CD], [" • Explosion magic damage "], ["5/5.5/6/6.5/7%",C_MAGIC], [" of target maximum Health",C_HP], [" +3% per 100 AP",C_MAGIC]]], short: "Max second. Cast before engaging or escaping together; no valid target picks the closest ally." },
              { stats: [[[ "Cooldown "], ["120/100/80s",C_CD], [" • Cost "], ["100",C_MANA], [" Mana • Pull nearby enemies inward, then drag field "], ["2s",C_CD], [" • Total magic damage "], ["150/250/350",C_MAGIC], [" +110% AP",C_MAGIC], [" • Can be cast during W leap • Drag does not disable actions or stop dashes and Flash"]]], short: "Unlocks at level 6. Cast mid-W leap onto a group your team can follow up." }
            ]
          : [
              { stats: [[[ "ضرر سحري إضافي على الضربات العادية "], ["5%",C_MAGIC], [" من "], ["Armor",C_ARMOR], [" الكلي + "], ["5%",C_MAGIC], [" من مقاومة السحر الكلية • سرقة مقاومة لكل ستاك "], ["3%",C_ARMOR], [" Armor ومقاومة سحر • أقصى ستاكات "], ["5",C_CD], [" بإجمالي "], ["15%",C_ARMOR], [" • مدة الستاك "], ["5",C_CD], [" ثوانٍ وتتجدد مع الإصابة • أقل سرقة "], ["1.5–3",C_ARMOR], [" حسب المستوى • تكسبين مجموع ما نقص من كل الأعداء المصابين"]]], short: "واصلي على الهدف نفسه: هو يضعف وأنتِ تصبحين أكثر صلابة." },
              { stats: [[[ "الانتظار "], ["11/10.5/10/9.5/9",C_CD], [" ثانية • التكلفة "], ["50",C_MANA], [" مانا • ضرر سحري "], ["60/100/140/180/220",C_MAGIC], [" +60% AP",C_MAGIC], [" • صعق "], ["0.65",C_CD], [" ثانية • تكسر دروع الحماية قبل الضرر • اندفاع قصير للأمام • دروع التعاويذ تصدّها"]]], short: "طوّريها أخيرًا. احتفظي بها لدرع حماية كبير أو لصعق المتجمعين بعد R." },
              { stats: [[[ "الانتظار "], ["10",C_CD], [" ثوانٍ • التكلفة "], ["40",C_MANA], [" مانا • سرعة حركة وأنتِ ممتطية "], ["20/25/30/35/40",C_MS], [" • ضرر الهبوط السحري "], ["60/90/120/150/180",C_MAGIC], [" +60% AP",C_MAGIC], [" • درع "], ["20/40/60/80/100",C_HP], [" +11% من الصحة القصوى",C_HP], [" حتى يُكسر أو تمتطي مجددًا • صعق الهبوط "], ["0.8",C_CD], [" ثانية ورفع "], ["0.4",C_CD], [" ثانية مع انزلاق للأمام • وأنتِ مترجلة "], ["+15%",C_ARMOR], [" Armor ومقاومة سحر إضافية و"], ["+20%",C_MS], [" سرعة هجوم و"], ["+75",C_CD], [" مدى هجوم • سرعة الامتطاء "], ["30%",C_MS], [" بتقل على "], ["2",C_CD], [" ثانية • ضربة مشحونة خلال "], ["3.5",C_CD], [" ثانية ضررها السحري الإضافي "], ["10/25/40/55/70",C_MAGIC], [" +40% AP",C_MAGIC], [" • صعق الضربة المشحونة "], ["0.6",C_CD], [" ثانية وقلب الهدف فوقك"]]], short: "طوّريها أولًا. استخدمي Flash قبل القفزة لا أثناءها، وأنتِ مترجلة تكونين أكثر صلابة لكن سرعة الحصان تزول." },
              { stats: [[[ "الانتظار "], ["14/13/12/11/10",C_CD], [" ثانية • التكلفة "], ["40",C_MANA], [" مانا • سرعة حركة ليك ولحليف "], ["15%",C_MS], [" لمدة "], ["3",C_CD], [" ثوانٍ • سرعة باتجاه بعضكما أو نحو عدو ظاهر "], ["30%",C_MS], [" • انفجار الضربة العادية أو Q التالية خلال "], ["5",C_CD], [" ثوانٍ • ضرر الانفجار السحري "], ["5/5.5/6/6.5/7%",C_MAGIC], [" من صحة الهدف القصوى",C_HP], [" +3% لكل 100 AP",C_MAGIC]]], short: "طوّريها ثانيًا. فعّليها قبل الدخول أو الهروب معًا، وإذا لم يوجد هدف تذهب إلى أقرب حليف." },
              { stats: [[[ "الانتظار "], ["120/100/80",C_CD], [" ثانية • التكلفة "], ["100",C_MANA], [" مانا • سحب الأعداء القريبين ناحيتك وبعدين مجال جر "], ["2",C_CD], [" ثانية • ضرر سحري إجمالي "], ["150/250/350",C_MAGIC], [" +110% AP",C_MAGIC], [" • تتفعّل وأنتِ في قفزة W • السحب لا يوقف الأفعال ولا يمنع الاندفاعة وFlash"]]], short: "تُفتح في المستوى 6. فعّليها في قفزة W على تجمع يستطيع فريقك متابعته." }
            ]
        : lang === 'en'
          ? [
              { stats: [[[ "Resistance steal per stack "], ["2.5%",C_ARMOR], [" Armor and Magic Resist • Max stacks "], ["5",C_CD], [" for "], ["12.5%",C_ARMOR], [" total • Stack duration "], ["5s",C_CD], [" refreshing on hit • Bonus magic damage on basic attacks "], ["5%",C_MAGIC], [" of total "], ["Armor",C_ARMOR], [" + "], ["5%",C_MAGIC], [" of total "], ["Magic Resist",C_MR]]], short: "Keep hitting the same target: they get softer while you get tankier." },
              { stats: [[[ "Cooldown "], ["11/10/9/8s",C_CD], [" • Cost "], ["50",C_MANA], [" Mana • Magic damage "], ["70/130/190/250",C_MAGIC], [" +50% AP",C_MAGIC], [" • Stun "], ["0.65s",C_CD], [" • Breaks damage shields before the damage"]]], short: "Max last. Hold it for a big damage shield or to stun the group after Ult." },
              { stats: [[[ "Cooldown "], ["9s",C_CD], [" • Cost "], ["40",C_MANA], [" Mana • Mounted bonus Move Speed "], ["20/25/30/35",C_MS], [" • Crash Down magic damage "], ["70/100/130/160",C_MAGIC], [" +50% AP",C_MAGIC], [" • Shield "], ["30/60/90/120",C_HP], [" until you mount up again • Landing knock-up in your path • Dismounted Armor, Magic Resist, Attack Speed and attack range up • Mount Up Move Speed "], ["30%",C_MS], [" decaying over "], ["2s",C_CD], [" • Charged attack within "], ["3.5s",C_CD], [" knocks up and throws the target behind you"]]], short: "Max first. Flash before the leap, not during it; dismounted you lose mounted speed." },
              { stats: [[[ "Cooldown "], ["13s",C_CD], [" • Cost "], ["40",C_MANA], [" Mana • Move Speed for you and an ally "], ["10%",C_MS], [" for "], ["3s",C_CD], [" • Move Speed toward enemies or each other "], ["25%",C_MS], [" • Next basic attack or Skill 1 explosion magic damage "], ["5.5/6/6.5/7%",C_MAGIC], [" of target maximum Health",C_HP]]], short: "Max second. Cast before engaging or escaping together; no target picks the nearest ally." },
              { stats: [[[ "Cooldown "], ["75/70/65s",C_CD], [" • Cost "], ["100",C_MANA], [" Mana • Pull nearby enemies in, then drag for "], ["2s",C_CD], [" • Total magic damage "], ["120/200/280",C_MAGIC], [" +100% AP",C_MAGIC], [" • Can be cast during Skill 2 leap • Drag stops neither dashes nor Flash"]]], short: "Unlocks at level 5. Cast mid-Skill 2 leap onto a group your team can follow up." }
            ]
          : [
              { stats: [[[ "سرقة مقاومة لكل ستاك "], ["2.5%",C_ARMOR], [" Armor ومقاومة سحر • أقصى ستاكات "], ["5",C_CD], [" بإجمالي "], ["12.5%",C_ARMOR], [" • مدة الستاك "], ["5",C_CD], [" ثوانٍ وتتجدد مع الإصابة • ضرر سحري إضافي على الضربات العادية "], ["5%",C_MAGIC], [" من "], ["Armor",C_ARMOR], [" الكلي + "], ["5%",C_MAGIC], [" من مقاومة السحر الكلية"]]], short: "واصلي على الهدف نفسه: هو يضعف وأنتِ تصبحين أكثر صلابة." },
              { stats: [[[ "الانتظار "], ["11/10/9/8",C_CD], [" ثوانٍ • التكلفة "], ["50",C_MANA], [" مانا • ضرر سحري "], ["70/130/190/250",C_MAGIC], [" +50% AP",C_MAGIC], [" • صعق "], ["0.65",C_CD], [" ثانية • تكسر دروع الحماية قبل الضرر"]]], short: "طوّريها أخيرًا. احتفظي بها لدرع حماية كبير أو لصعق المتجمعين بعد الـ Ult." },
              { stats: [[[ "الانتظار "], ["9",C_CD], [" ثوانٍ • التكلفة "], ["40",C_MANA], [" مانا • سرعة حركة وأنتِ راكبة "], ["20/25/30/35",C_MS], [" • ضرر النزول السحري "], ["70/100/130/160",C_MAGIC], [" +50% AP",C_MAGIC], [" • درع "], ["30/60/90/120",C_HP], [" حتى تركبي مجددًا • رفع من في طريق الهبوط • وأنتِ نازلة تزداد Armor ومقاومة السحر وسرعة الهجوم ومدى الهجوم • سرعة الركوب "], ["30%",C_MS], [" بتقل على "], ["2",C_CD], [" ثانية • ضربة مشحونة خلال "], ["3.5",C_CD], [" ثانية بترفع الهدف وترميه وراكي"]]], short: "طوّريها أولًا. استخدمي Flash قبل القفزة لا أثناءها، وأنتِ نازلة تزول سرعة الحصان." },
              { stats: [[[ "الانتظار "], ["13",C_CD], [" ثانية • التكلفة "], ["40",C_MANA], [" مانا • سرعة حركة ليك ولحليف "], ["10%",C_MS], [" لمدة "], ["3",C_CD], [" ثوانٍ • سرعة باتجاه الأعداء أو باتجاه بعضكما "], ["25%",C_MS], [" • ضرر انفجار الضربة العادية أو المهارة 1 التالية السحري "], ["5.5/6/6.5/7%",C_MAGIC], [" من صحة الهدف القصوى",C_HP]]], short: "طوّريها ثانيًا. فعّليها قبل الدخول أو الهروب معًا، وإذا لم يوجد هدف تذهب إلى أقرب حليف." },
              { stats: [[[ "الانتظار "], ["75/70/65",C_CD], [" ثانية • التكلفة "], ["100",C_MANA], [" مانا • سحب الأعداء القريبين ناحيتك وبعدين جر "], ["2",C_CD], [" ثانية • ضرر سحري إجمالي "], ["120/200/280",C_MAGIC], [" +100% AP",C_MAGIC], [" • تتفعّل وأنتِ في قفزة المهارة 2 • السحب لا يمنع الاندفاعة ولا Flash"]]], short: "تُفتح في المستوى 5. فعّليها في قفزة المهارة 2 على تجمع يستطيع فريقك متابعته." }
            ]
          )

        : activeChamp.id.toLowerCase() === 'riven'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Charges up to "], ["3",C_PHYS], [" for "], ["6s",C_CD], [" • Refreshes on each cast"], [" • "], ["Bonus physical damage "], ["30–45% AD",C_PHYS], [" by level"], [" • "], ["Bonus damage to monsters "], ["50",C_PHYS], [" • Reduced against structures • Crit and life steal apply"]]], short: "Ability, attack, ability, attack. The stacks are most of your damage." },
              { stats: [[["Cooldown "], ["13s",C_CD], [" • Cost none"], [" • "], ["Three casts, recast within "], ["4s",C_CD], [" • Dash "], ["225",C_CD], [" • "], ["Physical damage per cast "], ["45/75/105/135/165",C_PHYS], [" +60/65/70/75/80% bonus AD",C_PHYS], [" • Total "], ["135/225/315/405/495",C_PHYS], [" • "], ["Third cast knocks back "], ["75",C_CD], [" over "], ["0.5s",C_CD], [" and crosses thin walls • Attack reset"]]], short: "Max first. Move-click between casts for the Fast Q weave." },
              { stats: [[["Cooldown "], ["11/10/9/8/7s",C_CD], [" • Cost none • Radius "], ["300",C_CD], [" • "], ["Physical damage "], ["65/95/125/155/185",C_PHYS], [" +100% bonus AD",C_PHYS], [" • "], ["Stun "], ["0.75s",C_CD], [" • Cast time "], ["0.25s",C_CD]]], short: "Max last. Hold it to lock the target inside the combo." },
              { stats: [[["Cooldown "], ["10/9/8/7/6s",C_CD], [" • Cost none • Dash "], ["250",C_CD], [" • Cannot cross terrain"], [" • "], ["Shield "], ["70/95/120/145/170",C_HP], [" +110% bonus AD",C_PHYS], [" for "], ["1.5s",C_CD], [" • "], ["Cast abilities during the dash"]]], short: "Max second. It hides R, W and Q casts; keep it to leave too." },
              { stats: [[["Cooldown "], ["120/90/60s",C_CD], [" • Cost none • Duration "], ["15s",C_CD], [" • "], ["Bonus AD "], ["20%",C_PHYS], [" • Bonus attack range "], ["75",C_CD], [" • Q and W range up"], [" • "], ["Wind Slash after "], ["0.5s",C_CD], [" • Range "], ["1100",C_CD], [" • "], ["Wind Slash physical damage "], ["100/150/200",C_PHYS], [" +55% bonus AD",C_PHYS], [" up to "], ["300/450/600",C_PHYS], [" +165% bonus AD",C_PHYS], [" by missing health"]]], short: "Unlocks at level 6. Hide it in E, save Wind Slash to finish." }
            ]
          : [
              { stats: [[["شحنات حتى "], ["3",C_PHYS], [" لمدة "], ["6",C_CD], [" ثوانٍ • تتجدد مع كل إلقاء"], [" • "], ["ضرر مادي إضافي "], ["30–45% AD",C_PHYS], [" حسب المستوى"], [" • "], ["ضرر زيادة على الوحوش "], ["50",C_PHYS], [" • بيقل على المباني • الضربة الحرجة وسرقة الحياة بيطبقوا"]]], short: "مهارة، ضربة، مهارة، ضربة. الشحنات هي أغلب ضررك." },
              { stats: [[["الانتظار "], ["13",C_CD], [" ثانية • التكلفة بدون تكلفة"], [" • "], ["3 ضربات، كمل خلال "], ["4",C_CD], [" ثوانٍ • اندفاعة "], ["225",C_CD], [" • "], ["ضرر مادي كل ضربة "], ["45/75/105/135/165",C_PHYS], [" +60/65/70/75/80% AD إضافي",C_PHYS], [" • المجموع "], ["135/225/315/405/495",C_PHYS], [" • "], ["الثالثة تدفع "], ["75",C_CD], [" على "], ["0.5",C_CD], [" ثانية وتعبر جدرانًا رفيعة • إعادة ضبط الضربة"]]], short: "طوّرها أولًا. نقرة حركة بين الضربات لتنفيذ الـ Fast Q." },
              { stats: [[["الانتظار "], ["11/10/9/8/7",C_CD], [" ثوانٍ • التكلفة: بلا تكلفة • النطاق "], ["300",C_CD], [" • "], ["ضرر مادي "], ["65/95/125/155/185",C_PHYS], [" +100% AD إضافي",C_PHYS], [" • "], ["صعق "], ["0.75",C_CD], [" ثانية • زمن الإلقاء "], ["0.25",C_CD], [" ثانية"]]], short: "طوّرها أخيرًا. احتفظ بها لتثبيت الهدف داخل التسلسل القتالي." },
              { stats: [[["الانتظار "], ["10/9/8/7/6",C_CD], [" ثوانٍ • التكلفة: بلا تكلفة • اندفاعة "], ["250",C_CD], [" • لا تعبر الجدران"], [" • "], ["درع "], ["70/95/120/145/170",C_HP], [" +110% AD إضافي",C_PHYS], [" لمدة "], ["1.5",C_CD], [" ثانية"], [" • "], ["تستطيع إلقاء مهاراتك أثناء الاندفاع"]]], short: "طوّرها ثانيًا. تخفي R وW وQ، واحتفظ بها للخروج أيضًا." },
              { stats: [[["الانتظار "], ["120/90/60",C_CD], [" ثانية • التكلفة بدون تكلفة • المدة "], ["15",C_CD], [" ثانية"], [" • "], ["AD إضافي "], ["20%",C_PHYS], [" • مدى هجوم زيادة "], ["75",C_CD], [" • مدى Q وW أكبر"], [" • "], ["Wind Slash بعد "], ["0.5",C_CD], [" ثانية • مداها "], ["1100",C_CD], [" • "], ["ضرر Wind Slash المادي "], ["100/150/200",C_PHYS], [" +55% AD إضافي",C_PHYS], [" حتى "], ["300/450/600",C_PHYS], [" +165% AD إضافي",C_PHYS], [" مع الصحة الناقصة"]]], short: "تُفتح في المستوى 6. أخفِها في E واحتفظ بـWind Slash للإنهاء." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Charges up to "], ["3",C_PHYS], [" for "], ["6s",C_CD], [" • Refreshes on generate or consume"], [" • "], ["Bonus physical damage "], ["22–50% AD",C_PHYS], [" by level"], [" • "], ["Against monsters and structures "], ["65%",C_PHYS], [" • Crit applies"]]], short: "Ability, attack, ability, attack. The stacks are your real damage." },
              { stats: [[["Cooldown "], ["12s",C_CD], [" • Cost none"], [" • "], ["Three casts, recast within "], ["4s",C_CD], [" • Dash up to "], ["225",C_CD], [" • "], ["Physical damage per cast "], ["30/55/80/105",C_PHYS], [" +55/60/65/70% AD",C_PHYS], [" • Monsters take "], ["70%",C_PHYS], [" • "], ["Third cast knocks back "], ["75",C_CD], [" over "], ["0.5s",C_CD], [" and crosses thin walls • Attack reset"]]], short: "Max first. Attack between every cast, space the first two out." },
              { stats: [[["Cooldown "], ["8.5/8/7.5/7s",C_CD], [" • Cost none • Radius "], ["300",C_CD], [" • "], ["Physical damage "], ["55/95/135/175",C_PHYS], [" +100% bonus AD",C_PHYS], [" • "], ["Stun "], ["0.75s",C_CD]]], short: "Max last. Chain it with Skill 1 after Skill 3." },
              { stats: [[["Cooldown "], ["9/8/7/6s",C_CD], [" • Cost none • Dash "], ["250",C_CD], [" • Cannot cross terrain"], [" • "], ["Shield "], ["85/120/155/190",C_HP], [" +90% bonus AD",C_PHYS], [" for "], ["2s",C_CD], [" • "], ["Cast abilities during the dash"]]], short: "Max second. It hides Ult and Skill 2; keep it to leave too." },
              { stats: [[["Cooldown "], ["75/60/45s",C_CD], [" • Cost none • Duration "], ["12s",C_CD], [" • "], ["Bonus AD "], ["25%",C_PHYS], [" • Bonus attack range "], ["75",C_CD], [" • Skill 1 and 2 range up"], [" • "], ["Wind Slash after "], ["0.5s",C_CD], [" • Range "], ["1100",C_CD], [" • "], ["Wind Slash physical damage "], ["100/150/200",C_PHYS], [" +60% bonus AD",C_PHYS], [" up to "], ["300/450/600",C_PHYS], [" +180% bonus AD",C_PHYS], [" • "], ["Takedown resets Wind Slash and extends "], ["3s",C_CD], [" up to "], ["12s",C_CD]]], short: "Unlocks at level 5. Hide it in Skill 3, save Wind Slash to finish." }
            ]
          : [
              { stats: [[["شحنات حتى "], ["3",C_PHYS], [" لمدة "], ["6",C_CD], [" ثوانٍ • تتجدد مع الشحن أو الاستهلاك"], [" • "], ["ضرر مادي إضافي "], ["22–50% AD",C_PHYS], [" حسب المستوى"], [" • "], ["على الوحوش والمباني "], ["65%",C_PHYS], [" • الضربة الحرجة بتطبق"]]], short: "مهارة، ضربة، مهارة، ضربة. الشحنات هي ضررك الحقيقي." },
              { stats: [[["الانتظار "], ["12",C_CD], [" ثانية • التكلفة بدون تكلفة"], [" • "], ["3 ضربات، كمل خلال "], ["4",C_CD], [" ثوانٍ • اندفاعة حتى "], ["225",C_CD], [" • "], ["ضرر مادي كل ضربة "], ["30/55/80/105",C_PHYS], [" +55/60/65/70% AD",C_PHYS], [" • الوحوش تتلقى "], ["70%",C_PHYS], [" • "], ["الثالثة تدفع "], ["75",C_CD], [" على "], ["0.5",C_CD], [" ثانية وتعبر جدرانًا رفيعة • إعادة ضبط الضربة"]]], short: "طوّرها أولًا. ضربة بين كل ضربة، وجهّز الأولى والثانية ببطء." },
              { stats: [[["الانتظار "], ["8.5/8/7.5/7",C_CD], [" ثوانٍ • التكلفة: بلا تكلفة • النطاق "], ["300",C_CD], [" • "], ["ضرر مادي "], ["55/95/135/175",C_PHYS], [" +100% AD إضافي",C_PHYS], [" • "], ["صعق "], ["0.75",C_CD], [" ثانية"]]], short: "طوّرها أخيرًا. استخدمها مع المهارة 1 بعد المهارة 3." },
              { stats: [[["الانتظار "], ["9/8/7/6",C_CD], [" ثوانٍ • التكلفة: بلا تكلفة • اندفاعة "], ["250",C_CD], [" • لا تعبر الجدران"], [" • "], ["درع "], ["85/120/155/190",C_HP], [" +90% AD إضافي",C_PHYS], [" لمدة ثانيتين"], [" • "], ["تستطيع إلقاء مهاراتك أثناء الاندفاع"]]], short: "طوّرها ثانيًا. تخفي الـ Ult والمهارة 2، واحتفظ بها للخروج." },
              { stats: [[["الانتظار "], ["75/60/45",C_CD], [" ثانية • التكلفة بدون تكلفة • المدة "], ["12",C_CD], [" ثانية"], [" • "], ["AD إضافي "], ["25%",C_PHYS], [" • مدى هجوم زيادة "], ["75",C_CD], [" • مدى المهارة 1 و2 أكبر"], [" • "], ["تمزيق الرياح بعد "], ["0.5",C_CD], [" ثانية • مداه "], ["1100",C_CD], [" • "], ["ضرر تمزيق الرياح المادي "], ["100/150/200",C_PHYS], [" +60% AD إضافي",C_PHYS], [" حتى "], ["300/450/600",C_PHYS], [" +180% AD إضافي",C_PHYS], [" • "], ["الإطاحة تجدّد تمزيق الرياح وتمدّد "], ["3",C_CD], [" ثوانٍ حتى "], ["12",C_CD], [" ثانية"]]], short: "يُفتح في المستوى 5. أخفِهِ في المهارة 3 واحتفظ بتمزيق الرياح للإنهاء." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'ryze'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Maximum mana "], ["+10%",C_MANA], [" per 100 AP"], [" • "], ["Spell bonus damage from "], ["bonus mana",C_MANA], [" at each ability ratio"]]], short: "Mana items are damage items, and AP grows the mana pool, so both scale twice." },
              { stats: [[["Cooldown "], ["5s",C_CD], [" • "], ["Cost "], ["40/38/36/34/32",C_MANA], [" mana"], [" • "], ["Range "], ["1000",C_CD], [" • "], ["Magic damage "], ["75/95/115/135/155",C_MAGIC], [" +60% AP +2% bonus mana"], [" • "], ["Flux bonus "], ["+10%",C_MAGIC], [", rising to 40/70/100% with R rank, spreads to Fluxed enemies"], [" • "], ["Two-Rune move speed "], ["30/35/40/45/50%",C_MS], [" for 2s"], [" • "], ["W and E reset it and charge a Rune for "], ["4s",C_CD], [", up to 2"]]], short: "Max first. Weave it between every E and W; do not waste it into a minion without Flux." },
              { stats: [[["Cooldown "], ["11/10.5/10/9.5/9s",C_CD], [" • "], ["Cost "], ["50/60/70/80/90",C_MANA], [" mana"], [" • "], ["Range "], ["615",C_CD], [" • "], ["Magic damage "], ["60/90/120/150/180",C_MAGIC], [" +70% AP +3% bonus mana"], [" • "], ["Slow "], ["50%",C_MS], [" for 1.5s"], [" • "], ["On Flux: root "], ["1.5s",C_CD], [" instead of the slow"]]], short: "Max last. E before it for the root; hold it for divers and dashes." },
              { stats: [[["Cooldown "], ["3.5/3.25/3/2.75/2.5s",C_CD], [" • "], ["Cost "], ["40/50/60/70/80",C_MANA], [" mana"], [" • "], ["Range "], ["615",C_CD], [" • "], ["Magic damage "], ["60/90/120/150/180",C_MAGIC], [" +60% AP +2% bonus mana"], [" • "], ["Flux for "], ["4s",C_CD], [" on target and nearby enemies, spreading further into Fluxed targets"]]], short: "Max second. Open with it on the wave or grouped team to set up Q and W." },
              { stats: [[["Cooldown "], ["180/160/140s",C_CD], [" • "], ["Cost "], ["100",C_MANA], [" mana"], [" • "], ["Unlocks at "], ["6/11/16",C_CD], [" • "], ["Range up to "], ["3000",C_CD], [" • "], ["Portal after "], ["2s",C_CD], [", allies inside warp to the target spot"], [" • "], ["Passive Q Flux bonus "], ["40/70/100%",C_MAGIC], [" • "], ["Immobilising crowd control cancels it"]]], short: "Move the team onto an objective or behind the enemy; the destination is visible, so place it away from ready crowd control." }
            ]
          : [
              { stats: [[["أقصى مانا "], ["+10%",C_MANA], [" لكل 100 AP"], [" • "], ["ضرر مهارات إضافي من "], ["المانا الإضافية",C_MANA], [" بنسب كل مهارة"]]], short: "عناصر المانا هي عناصر ضرر، والـ AP يزيد المانا، فيزداد الاثنان مرتين." },
              { stats: [[["الانتظار "], ["5",C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["40/38/36/34/32",C_MANA], [" مانا"], [" • "], ["المدى "], ["1000",C_CD], [" • "], ["ضرر سحري "], ["75/95/115/135/155",C_MAGIC], [" +60% AP +2% مانا إضافية"], [" • "], ["على Flux ضرر إضافي "], ["+10%",C_MAGIC], [" وتصل إلى 40/70/100% مع رتبة R وتنتشر إلى من عليهم Flux"], [" • "], ["سرعة حركة الرونين "], ["30/35/40/45/50%",C_MS], [" لمدة ثانيتين"], [" • "], ["W وE تصفّرانه وتشحنان Rune لمدة "], ["4",C_CD], [" ثوانٍ حتى رونتين"]]], short: "طوّره أولًا وبدّل بين كل E وW، ولا تضيّعه على تابع دون Flux." },
              { stats: [[["الانتظار "], ["11/10.5/10/9.5/9",C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50/60/70/80/90",C_MANA], [" مانا"], [" • "], ["المدى "], ["615",C_CD], [" • "], ["ضرر سحري "], ["60/90/120/150/180",C_MAGIC], [" +70% AP +3% مانا إضافية"], [" • "], ["إبطاء "], ["50%",C_MS], [" لمدة 1.5 ثانية"], [" • "], ["على Flux: تثبيت "], ["1.5",C_CD], [" ثانية بدل الإبطاء"]]], short: "طوّره أخيرًا. استخدم E قبله للتثبيت، واحتفظ به لمن يقفز عليك وصاحب الاندفاعة." },
              { stats: [[["الانتظار "], ["3.5/3.25/3/2.75/2.5",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["40/50/60/70/80",C_MANA], [" مانا"], [" • "], ["المدى "], ["615",C_CD], [" • "], ["ضرر سحري "], ["60/90/120/150/180",C_MAGIC], [" +60% AP +2% مانا إضافية"], [" • "], ["Flux لمدة "], ["4",C_CD], [" ثوانٍ على الهدف والقريبين، وتمتد أكثر إلى من عليهم Flux"]]], short: "طوّرها ثانيًا وابدأ بها على الموجة أو الفريق المتجمع لتجهيز Q وW." },
              { stats: [[["الانتظار "], ["180/160/140",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100",C_MANA], [" مانا"], [" • "], ["يُفتح في "], ["6/11/16",C_CD], [" • "], ["المدى حتى "], ["3000",C_CD], [" • "], ["البوابة بعد "], ["2",C_CD], [" ثانية والحلفاء داخلها يُنقلون إلى المكان المختار"], [" • "], ["سلبيًا ضرر Q على Flux "], ["40/70/100%",C_MAGIC], [" • "], ["التحكم الذي يوقفك يقطعها"]]], short: "انقل الفريق إلى هدف أو خلف الخصم، ومكان الوصول ظاهر فاختره بعيدًا عن تحكمهم الجاهز." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Maximum mana "], ["+10%",C_MANA], [" per 100 AP"], [" • "], ["Spell bonus damage from "], ["bonus mana",C_MANA], [" at each ability ratio"]]], short: "Mana items are damage items, and AP grows the mana pool, so both scale twice." },
              { stats: [[["Cooldown "], ["5s",C_CD], [" • "], ["Cost "], ["35/33/31/29",C_MANA], [" mana"], [" • "], ["Magic damage "], ["70/95/120/145",C_MAGIC], [" +45% AP +2% bonus mana"], [" • "], ["Flux bonus "], ["+25%",C_MAGIC], [", rising with Ult rank, bounces to Fluxed enemies"], [" • "], ["Two-Rune move speed "], ["20/27.5/35/42.5%",C_MS], [" for 2s"], [" • "], ["Skills 2 and 3 reset it and charge a Rune for "], ["4s",C_CD], [", up to 2"]]], short: "Max first. Weave it between every spell; do not waste it into a minion without Flux." },
              { stats: [[["Cooldown "], ["10/9/8/7s",C_CD], [" • "], ["Cost "], ["35/50/65/80",C_MANA], [" mana"], [" • "], ["Magic damage "], ["50/90/130/170",C_MAGIC], [" +55% AP +3% bonus mana"], [" • "], ["Slow "], ["50%",C_MS], [" for 1.5s"], [" • "], ["On Flux: root "], ["1.5s",C_CD], [" instead of the slow"]]], short: "Max last. Skill 3 before it for the root; hold it for divers and dashes." },
              { stats: [[["Cooldown "], ["3/3/2/2s",C_CD], [" • "], ["Cost "], ["30/40/50/60",C_MANA], [" mana"], [" • "], ["Magic damage "], ["80/110/140/170",C_MAGIC], [" +40% AP +2% bonus mana"], [" • "], ["Flux for "], ["4s",C_CD], [" on target and nearby enemies, spreading further into Fluxed targets"]]], short: "Max second. Open with it on the wave or grouped team to set up Skills 1 and 2." },
              { stats: [[["Cooldown "], ["110/95/80s",C_CD], [" • "], ["Cost "], ["90",C_MANA], [" mana"], [" • "], ["Unlocks at "], ["5/9/13",C_CD], [" • "], ["Portal after "], ["2s",C_CD], [", allied champions and minions inside warp with 35% move speed for 2s"], [" • "], ["Basic cooldowns reset"], [" • "], ["Passive Skill 1 Flux bonus "], ["50/75/100%",C_MAGIC], [" • "], ["Immobilising crowd control cancels it"]]], short: "Move the team onto an objective or behind the enemy; the destination is visible, so never open it inside ready crowd control." }
            ]
          : [
              { stats: [[["أقصى مانا "], ["+10%",C_MANA], [" لكل 100 AP"], [" • "], ["ضرر مهارات إضافي من "], ["المانا الإضافية",C_MANA], [" بنسب كل مهارة"]]], short: "عناصر المانا هي عناصر ضرر، والـ AP يزيد المانا، فيزداد الاثنان مرتين." },
              { stats: [[["الانتظار "], ["5",C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["35/33/31/29",C_MANA], [" مانا"], [" • "], ["ضرر سحري "], ["70/95/120/145",C_MAGIC], [" +45% AP +2% مانا إضافية"], [" • "], ["على التدفق ضرر إضافي "], ["+25%",C_MAGIC], [" ويزداد مع رتبة الـ Ult ويرتد على من عليهم تدفق"], [" • "], ["سرعة حركة الرونين "], ["20/27.5/35/42.5%",C_MS], [" لمدة ثانيتين"], [" • "], ["المهارة 2 و3 تصفّرانه وتشحنان رونة لمدة "], ["4",C_CD], [" ثوانٍ حتى رونتين"]]], short: "طوّره أولًا وبدّل بين كل مهارة وأخرى، ولا تضيّعه على تابع دون تدفق." },
              { stats: [[["الانتظار "], ["10/9/8/7",C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["35/50/65/80",C_MANA], [" مانا"], [" • "], ["ضرر سحري "], ["50/90/130/170",C_MAGIC], [" +55% AP +3% مانا إضافية"], [" • "], ["إبطاء "], ["50%",C_MS], [" لمدة 1.5 ثانية"], [" • "], ["على التدفق: تثبيت "], ["1.5",C_CD], [" ثانية بدل الإبطاء"]]], short: "طوّره أخيرًا. استخدم المهارة 3 قبله للتثبيت، واحتفظ به لمن يقفز عليك وصاحب الاندفاعة." },
              { stats: [[["الانتظار "], ["3/3/2/2",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["30/40/50/60",C_MANA], [" مانا"], [" • "], ["ضرر سحري "], ["80/110/140/170",C_MAGIC], [" +40% AP +2% مانا إضافية"], [" • "], ["تدفق لمدة "], ["4",C_CD], [" ثوانٍ على الهدف والقريبين، وتمتد أكثر إلى من عليهم تدفق"]]], short: "طوّرها ثانيًا وابدأ بها على الموجة أو الفريق المتجمع لتجهيز المهارة 1 و2." },
              { stats: [[["الانتظار "], ["110/95/80",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["90",C_MANA], [" مانا"], [" • "], ["يُفتح في "], ["5/9/13",C_CD], [" • "], ["البوابة بعد "], ["2",C_CD], [" ثانية والحلفاء والأتباع داخلها يُنقلون بسرعة حركة 35% لثانيتين"], [" • "], ["انتظار المهارات الأساسية بيتصفر"], [" • "], ["سلبيًا ضرر المهارة 1 على التدفق "], ["50/75/100%",C_MAGIC], [" • "], ["التحكم الذي يثبّتك يقطعها"]]], short: "انقل الفريق إلى هدف أو خلف الخصم، ومكان الوصول ظاهر فلا تفتحها ضمن مدى تحكم جاهز." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'samira'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Style grades "], ["6",C_PHYS], [" different hits on champions"], [" • "], ["Each grade lasts "], ["6s",C_CD], [" • "], ["Move speed per grade "], ["2.75–3.5%",C_MS], [" by level"], [" • "], ["Melee bonus magic damage "], ["2–19 +3.5–10.5% AD",C_MAGIC], [", up to double by missing health"], [" • "], ["Attacking an immobilised enemy dashes in with "], ["6 bolts at 17% AD",C_PHYS], [" and extends knockups by "], ["0.5s",C_CD]]], short: "Alternate every hit and count to six; repeating the same source twice in a row adds no grade." },
              { stats: [[["Cooldown "], ["6/5/4/3/2s",C_CD], [" • "], ["Cost "], ["30",C_MANA], [" mana"], [" • "], ["Range "], ["950",C_CD], [" shot / "], ["400",C_CD], [" slash"], [" • "], ["Physical damage "], ["0/5/10/15/20 +110% AD",C_PHYS], [" • "], ["Can crit, life steal at "], ["100%",C_HP], [" • "], ["During E: explosives along the dash"]]], short: "Max first. Shot from range, slash up close, and cast it during E for two grades in one motion." },
              { stats: [[["Cooldown "], ["30/28/26/24/22s",C_CD], [" • "], ["Cost "], ["60",C_MANA], [" mana"], [" • "], ["Radius "], ["325",C_CD], [" for "], ["0.75s",C_CD], [" • "], ["Physical damage per slash "], ["20/35/50/65/80 +50% bonus AD",C_PHYS], [" • "], ["Destroys non-turret enemy projectiles"], [" • "], ["No basic attacks or Q during it, R ends it early"]]], short: "Max last. Hold it for the hook or projectile that would stop you, not for wave clear." },
              { stats: [[["Cooldown "], ["20/18/16/14/12s",C_CD], [" • "], ["Cost "], ["40",C_MANA], [" mana"], [" • "], ["Dash "], ["650",C_CD], [" through an enemy or structure"], [" • "], ["Magic damage "], ["50/60/70/80/90 +20% bonus AD",C_MAGIC], [" • "], ["Attack speed "], ["20/25/30/35/40%",C_MS], [" for "], ["5s",C_CD], [" • "], ["Takedown within "], ["3s",C_CD], [" resets it"], [" • "], ["Q and R can be cast during the dash"]]], short: "Max second. Your entry and only escape; plan the exit target before you go in." },
              { stats: [[["Cooldown "], ["5s",C_CD], [" static"], [" • "], ["Cost "], ["6 Style",C_PHYS], [" at S rank, no mana"], [" • "], ["Radius "], ["600",C_CD], [", up to "], ["10 shots",C_PHYS], [" per enemy over "], ["2s",C_CD], [" • "], ["Physical damage per shot "], ["20/40/60 +30% AD",C_PHYS], [", total "], ["200/400/600 +300% AD",C_PHYS], [" • "], ["Can crit, life steal at "], ["100%",C_HP], [", minions take "], ["25%",C_PHYS], [" • "], ["You are slowed "], ["30%",C_MS], [", hard crowd control or disarm ends it"]]], short: "Only at S rank and only after their key crowd control is spent; one stun wastes the grade." }
            ]
          : [
              { stats: [[["درجات Style "], ["6",C_PHYS], [" ضربات مختلفة على أبطال"], [" • "], ["كل درجة تدوم "], ["6",C_CD], [" ثوانٍ"], [" • "], ["سرعة حركة كل درجة "], ["2.75–3.5%",C_MS], [" حسب المستوى"], [" • "], ["ضرر سحري إضافي قريب "], ["2–19 +3.5–10.5% AD",C_MAGIC], [" وبيتضاعف مع الصحة الناقصة"], [" • "], ["ضرب عدو مثبّت يجعلك تندفع نحوه مع "], ["6 طلقات 17% AD",C_PHYS], [" وبيطول الرفع "], ["0.5",C_CD], [" ثانية"]]], short: "بدّل كل ضربة وعدّ حتى ستة، فتكرار الضربة نفسها مرتين متتاليتين لا يزيد درجة." },
              { stats: [[["الانتظار "], ["6/5/4/3/2",C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["30",C_MANA], [" مانا"], [" • "], ["المدى "], ["950",C_CD], [" طلقة / "], ["400",C_CD], [" ضربة سيف"], [" • "], ["ضرر مادي "], ["0/5/10/15/20 +110% AD",C_PHYS], [" • "], ["تُلحق ضربات حرجة وسرقة حياة "], ["100%",C_HP], [" • "], ["أثناء E: متفجرات في طريق الاندفاعة"]]], short: "كبّرها الأول. طلقة من بعيد وسيف من قريب، والعبها أثناء E لدرجتين في حركة واحدة." },
              { stats: [[["الانتظار "], ["30/28/26/24/22",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["60",C_MANA], [" مانا"], [" • "], ["النطاق "], ["325",C_CD], [" لمدة "], ["0.75",C_CD], [" ثانية"], [" • "], ["ضرر مادي كل ضربة "], ["20/35/50/65/80 +50% AD إضافي",C_PHYS], [" • "], ["بتدمر مقذوفات العدو غير البرجية"], [" • "], ["لا توجد ضربات عادية ولا Q أثناءها وR يقطعها مبكرًا"]]], short: "طوّرها أخيرًا. احتفظ بها للخطاف أو المقذوف الذي سيوقفك، لا لتنظيف الموجة." },
              { stats: [[["الانتظار "], ["20/18/16/14/12",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["40",C_MANA], [" مانا"], [" • "], ["اندفاعة "], ["650",C_CD], [" عبر عدو أو مبنى"], [" • "], ["ضرر سحري "], ["50/60/70/80/90 +20% AD إضافي",C_MAGIC], [" • "], ["سرعة هجوم "], ["20/25/30/35/40%",C_MS], [" لمدة "], ["5",C_CD], [" ثوانٍ"], [" • "], ["إطاحة خلال "], ["3",C_CD], [" ثوانٍ تجدّدها"], [" • "], ["Q وR بيتلعبوا أثناء الاندفاعة"]]], short: "طوّرها ثانيًا. وسيلة دخولك وهروبك الوحيدة، فخطّط لهدف الخروج قبل الدخول." },
              { stats: [[["الانتظار "], ["5",C_CD], [" ثوانٍ ثابتة"], [" • "], ["التكلفة "], ["6 Style",C_PHYS], [" عند S ودون مانا"], [" • "], ["النطاق "], ["600",C_CD], [" حتى "], ["10 طلقات",C_PHYS], [" على كل عدو خلال "], ["2",C_CD], [" ثانية"], [" • "], ["ضرر مادي كل طلقة "], ["20/40/60 +30% AD",C_PHYS], [" والمجموع "], ["200/400/600 +300% AD",C_PHYS], [" • "], ["ضربات حرجة وسرقة حياة "], ["100%",C_HP], [" والمينيونز "], ["25%",C_PHYS], [" • "], ["سرعتك بتقل "], ["30%",C_MS], [" والتحكم الصلب أو نزع السلاح يقطعه"]]], short: "عند S فقط وبعد خروج تحكمهم الرئيسي، فصعقة واحدة تضيّع الدرجة." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Style grades "], ["6",C_PHYS], [" different hits on champions"], [" • "], ["Each grade lasts "], ["6s",C_CD], [" • "], ["Move speed per grade "], ["3–4%",C_MS], [" by level"], [" • "], ["Melee bonus magic damage "], ["5.8–17% AD",C_MAGIC], [", up to "], ["11.6–34% AD",C_MAGIC], [" by missing health"], [" • "], ["Attacking an immobilised enemy dashes in and extends knockups by "], ["0.5s",C_CD]]], short: "Alternate every hit and count to six; repeating the same source twice in a row adds no grade." },
              { stats: [[["Cooldown "], ["6/5/3/2s",C_CD], [" • "], ["Cost "], ["30",C_MANA], [" mana"], [" • "], ["Physical damage "], ["15/20/25/30 +115% AD",C_PHYS], [" • "], ["Can crit for "], ["150–165%",C_PHYS], [" • "], ["During Skill 3: hits everyone along the dash path"]]], short: "Max first. Shot from range, slash up close, and cast it during Skill 3 for two grades in one motion." },
              { stats: [[["Cooldown "], ["22/20/18/16s",C_CD], [" • "], ["Cost "], ["60",C_MANA], [" mana"], [" • "], ["Duration "], ["0.75s",C_CD], [" with two slashes"], [" • "], ["Physical damage per slash "], ["20/40/60/80 +50% bonus AD",C_PHYS], [", total "], ["40/80/120/160 +100% bonus AD",C_PHYS], [" • "], ["Destroys non-turret enemy projectiles"], [" • "], ["No basic attacks or Skill 1 during it, the Ult ends it early"]]], short: "Max last. Your only defense against ranged crowd control; hold it for the projectile that would stop you." },
              { stats: [[["Cooldown "], ["20/17/14/11s",C_CD], [" • "], ["Cost "], ["40",C_MANA], [" mana"], [" • "], ["Dash through an enemy or structure"], [" • "], ["Magic damage "], ["45/60/75/90 +20% bonus AD",C_MAGIC], [" • "], ["Attack speed "], ["25/30/35/40%",C_MS], [" for "], ["3s",C_CD], [" • "], ["Takedown within "], ["3s",C_CD], [" resets it"], [" • "], ["Skill 1 and the Ult can be cast during the dash"]]], short: "Max second. Your entry and only escape; plan the exit target before you go in." },
              { stats: [[["Cooldown "], ["6s",C_CD], [" static"], [" • "], ["Cost "], ["6 Style",C_PHYS], [" at S rank, no mana"], [" • "], ["Unlocks at "], ["5/9/13",C_CD], [", up to "], ["10 shots",C_PHYS], [" per enemy"], [" • "], ["Physical damage per shot "], ["20/40/60 +45% AD",C_PHYS], [", total "], ["200/400/600 +450% AD",C_PHYS], [" • "], ["Can crit, life steal at "], ["66.7%",C_HP], [", minions take "], ["25%",C_PHYS], [" • "], ["You are slowed "], ["30%",C_MS], [", hard crowd control ends it and resets the grade"]]], short: "Only at S rank and only after their key crowd control is spent; one stun resets the grade." }
            ]
          : [
              { stats: [[["درجات Style "], ["6",C_PHYS], [" ضربات مختلفة على أبطال"], [" • "], ["كل درجة تدوم "], ["6",C_CD], [" ثوانٍ"], [" • "], ["سرعة حركة كل درجة "], ["3–4%",C_MS], [" حسب المستوى"], [" • "], ["ضرر سحري إضافي قريب "], ["5.8–17% AD",C_MAGIC], [" حتى "], ["11.6–34% AD",C_MAGIC], [" مع الصحة الناقصة"], [" • "], ["ضرب عدو مثبّت يجعلك تندفع نحوه ويطيل الرفع "], ["0.5",C_CD], [" ثانية"]]], short: "بدّل كل ضربة وعدّ حتى ستة، فتكرار الضربة نفسها مرتين متتاليتين لا يزيد درجة." },
              { stats: [[["الانتظار "], ["6/5/3/2",C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["30",C_MANA], [" مانا"], [" • "], ["ضرر مادي "], ["15/20/25/30 +115% AD",C_PHYS], [" • "], ["ضربات حرجة "], ["150–165%",C_PHYS], [" • "], ["أثناء المهارة 3: تصيب كل من في طريق الاندفاعة"]]], short: "كبّرها الأول. طلقة من بعيد وسيف من قريب، والعبها أثناء المهارة 3 لدرجتين في حركة واحدة." },
              { stats: [[["الانتظار "], ["22/20/18/16",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["60",C_MANA], [" مانا"], [" • "], ["المدة "], ["0.75",C_CD], [" ثانية بضربتين"], [" • "], ["ضرر مادي كل ضربة "], ["20/40/60/80 +50% AD إضافي",C_PHYS], [" والمجموع "], ["40/80/120/160 +100% AD إضافي",C_PHYS], [" • "], ["بتدمر مقذوفات العدو غير البرجية"], [" • "], ["لا توجد ضربات عادية ولا مهارة 1 أثناءها والـ Ult يقطعها مبكرًا"]]], short: "طوّرها أخيرًا. دفاعك الوحيد ضد التحكم البعيد، احتفظ بها للمقذوف الذي سيوقفك." },
              { stats: [[["الانتظار "], ["20/17/14/11",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["40",C_MANA], [" مانا"], [" • "], ["اندفاعة عبر عدو أو مبنى"], [" • "], ["ضرر سحري "], ["45/60/75/90 +20% AD إضافي",C_MAGIC], [" • "], ["سرعة هجوم "], ["25/30/35/40%",C_MS], [" لمدة "], ["3",C_CD], [" ثوانٍ"], [" • "], ["إطاحة خلال "], ["3",C_CD], [" ثوانٍ تجدّدها"], [" • "], ["المهارة 1 والـ Ult بيتلعبوا أثناء الاندفاعة"]]], short: "طوّرها ثانيًا. وسيلة دخولك وهروبك الوحيدة، فخطّط لهدف الخروج قبل الدخول." },
              { stats: [[["الانتظار "], ["6",C_CD], [" ثوانٍ ثابتة"], [" • "], ["التكلفة "], ["6 Style",C_PHYS], [" عند S ودون مانا"], [" • "], ["يُفتح في "], ["5/9/13",C_CD], [" حتى "], ["10 طلقات",C_PHYS], [" على كل عدو"], [" • "], ["ضرر مادي كل طلقة "], ["20/40/60 +45% AD",C_PHYS], [" والمجموع "], ["200/400/600 +450% AD",C_PHYS], [" • "], ["ضربات حرجة وسرقة حياة "], ["66.7%",C_HP], [" والمينيونز "], ["25%",C_PHYS], [" • "], ["سرعتك بتقل "], ["30%",C_MS], [" والتحكم الصلب بيقطعه وبيصفر الدرجة"]]], short: "عند S بس وبعد خروج تحكمهم الرئيسي، صعقة واحدة بتصفر الدرجة." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'senna'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Mark lasts "], ["4s",C_CD], [" • "], ["Second hit pulls Mist: "], ["1–10% current health",C_PHYS], [" bonus physical damage by level"], [" • "], ["Each Mist "], ["+0.75 AD",C_PHYS], [" • "], ["Every "], ["20 Mist",C_PHYS], [": "], ["+20 range",C_CD], [" and "], ["+10% crit",C_PHYS], [" • "], ["Excess crit converts to life steal"], [" • "], ["Attacks deal "], ["+20% AD",C_PHYS], [" bonus and steal "], ["10/15/20%",C_MS], [" of target move speed for "], ["0.5s",C_CD]]], short: "Pull Mist from champions with two hits and collect wraiths, but never die for one stack." },
              { stats: [[["Cooldown "], ["15s",C_CD], [" • "], ["Cost "], ["70/80/90/100/110",C_MANA], [" mana"], [" • "], ["Cast range matches attack range, beam to "], ["1300",C_CD], [" • "], ["Physical damage "], ["30/55/80/105/130 +60% bonus AD",C_PHYS], [" • "], ["Slow "], ["15%",C_MS], [" for "], ["1/1.25/1.5/1.75/2s",C_CD], [" • "], ["Healing "], ["40/60/80/100/120 +40% bonus AD +35% AP",C_HP], [" • "], ["Applies on-hit, attacks cut cooldown by "], ["1s",C_CD]]], short: "Max first. Fire through an ally, minion or ward to damage and heal in one line." },
              { stats: [[["Cooldown "], ["11s",C_CD], [" • "], ["Cost "], ["50/55/60/65/70",C_MANA], [" mana"], [" • "], ["Range "], ["1300",C_CD], [" • "], ["Physical damage "], ["70/110/150/190/230 +90% bonus AD",C_PHYS], [" • "], ["Roots after "], ["1s",C_CD], [" or on target death for "], ["1.25/1.5/1.75/2/2.25s",C_CD], [" • "], ["Root radius "], ["280",C_CD]]], short: "Max second. Throw it at a dying minion beside a champion for an instant root, and hold it against divers." },
              { stats: [[["Cooldown "], ["26/24.5/23/21.5/20s",C_CD], [" • "], ["Cost "], ["70",C_MANA], [" mana"], [" • "], ["Duration "], ["6/6.5/7/7.5/8s",C_CD], [" • "], ["Move speed "], ["+20%",C_MS], [" • "], ["Camouflage for you and allies in the mist, no direct targeting"], [" • "], ["Re-camouflage after "], ["1.75s",C_CD], [" • "], ["Area damage still hits, nearby enemies see you"]]], short: "Max last. Hidden rotations and team retreats, not a personal escape through their team." },
              { stats: [[["Cooldown "], ["140/120/100s",C_CD], [" • "], ["Cost "], ["100",C_MANA], [" mana"], [" • "], ["Global beam"], [" • "], ["Center physical damage "], ["250/400/550 +115% bonus AD +70% AP",C_PHYS], [" and reveals for "], ["3s",C_CD], [" • "], ["Wide shield "], ["120/160/200 +50% AP",C_HP], [" growing with Mist, for "], ["3s",C_CD]]], short: "Fire across your team; the wide shield usually wins more than the center damage." }
            ]
          : [
              { stats: [[["العلامة تدوم "], ["4",C_CD], [" ثوانٍ"], [" • "], ["الضربة الثانية تسحب Mist: ضرر مادي إضافي "], ["1–10% من الصحة الحالية",C_PHYS], [" حسب المستوى"], [" • "], ["كل شحنة "], ["+0.75 AD",C_PHYS], [" • "], ["كل "], ["20 شحنة",C_PHYS], [": "], ["+20 مدى",C_CD], [" و"], ["+10% ضربة حرجة",C_PHYS], [" • "], ["نسبة الضربة الحرجة الزائدة تتحوّل إلى سرقة حياة"], [" • "], ["الضربات ضرر إضافي "], ["+20% AD",C_PHYS], [" وبتسرق "], ["10/15/20%",C_MS], [" من سرعة الهدف لمدة "], ["0.5",C_CD], [" ثانية"]]], short: "اسحب Mist من الأبطال بضربتين واجمع الأرواح، لكن لا تمُت من أجل شحنة واحدة." },
              { stats: [[["الانتظار "], ["15",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["70/80/90/100/110",C_MANA], [" مانا"], [" • "], ["مدى الإلقاء يساوي مدى الهجوم والشعاع حتى "], ["1300",C_CD], [" • "], ["ضرر مادي "], ["30/55/80/105/130 +60% AD إضافي",C_PHYS], [" • "], ["إبطاء "], ["15%",C_MS], [" لمدة "], ["1/1.25/1.5/1.75/2",C_CD], [" ثانية"], [" • "], ["علاج "], ["40/60/80/100/120 +40% AD إضافي +35% AP",C_HP], [" • "], ["تطبّق تأثيرات الضرب والضربات تقلّل الانتظار "], ["1",C_CD], [" ثانية"]]], short: "طوّرها أولًا. استخدمها عبر حليف أو تابع أو كاشف رؤية لإلحاق ضرر وعلاج في خط واحد." },
              { stats: [[["الانتظار "], ["11",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["50/55/60/65/70",C_MANA], [" مانا"], [" • "], ["المدى "], ["1300",C_CD], [" • "], ["ضرر مادي "], ["70/110/150/190/230 +90% AD إضافي",C_PHYS], [" • "], ["تثبيت بعد "], ["1",C_CD], [" ثانية أو عند موت الهدف لمدة "], ["1.25/1.5/1.75/2/2.25",C_CD], [" ثانية"], [" • "], ["نطاق التثبيت "], ["280",C_CD]]], short: "طوّرها ثانيًا. ألقِها على تابع يحتضر بجانب بطل لتثبيت فوري، واحتفظ بها ضد الاندفاع." },
              { stats: [[["الانتظار "], ["26/24.5/23/21.5/20",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["70",C_MANA], [" مانا"], [" • "], ["المدة "], ["6/6.5/7/7.5/8",C_CD], [" ثوانٍ"], [" • "], ["سرعة حركة "], ["+20%",C_MS], [" • "], ["تخفي ليك وللحلفاء في الضباب ومنع اختيار مباشر"], [" • "], ["رجوع التخفي بعد "], ["1.75",C_CD], [" ثانية"], [" • "], ["ضرر المنطقة لا يزال يصيب والعدو القريب يراك"]]], short: "طوّرها أخيرًا. عبور مخفي وانسحاب جماعي، لا هروب شخصي من قلب فريقهم." },
              { stats: [[["الانتظار "], ["140/120/100",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100",C_MANA], [" مانا"], [" • "], ["شعاع عالمي"], [" • "], ["ضرر مادي في المركز "], ["250/400/550 +115% AD إضافي +70% AP",C_PHYS], [" وكشف "], ["3",C_CD], [" ثوانٍ"], [" • "], ["درع واسع "], ["120/160/200 +50% AP",C_HP], [" يزداد مع Mist لمدة "], ["3",C_CD], [" ثوانٍ"]]], short: "أطلقه عبر فريقك، فالدرع الواسع غالبًا يحقق قيمة أكبر من ضرر المركز." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Two hits within "], ["4s",C_CD], [" pull Mist, once per target every "], ["6s",C_CD], [" • "], ["Bonus physical damage "], ["1–10% current health",C_PHYS], [" by level"], [" • "], ["Each Mist "], ["+0.9 AD",C_PHYS], [" • "], ["Every "], ["20 Mist",C_PHYS], [": attack range and "], ["+10% crit",C_PHYS], [" • "], ["Crits deal "], ["80%",C_PHYS], [" of normal critical damage"], [" • "], ["Attacks steal move speed briefly"]]], short: "Pull Mist from champions with two hits and collect souls, but never die for one stack." },
              { stats: [[["Cooldown "], ["15s",C_CD], [" • "], ["Cost "], ["70/80/90/100",C_MANA], [" mana"], [" • "], ["Cast range matches attack range"], [" • "], ["Physical damage "], ["30/60/90/120 +60% bonus AD",C_PHYS], [" • "], ["Slow "], ["15%",C_MS], [" for "], ["0.75/1/1.25/1.5s",C_CD], [" • "], ["Healing "], ["40/70/100/130 +40% bonus AD +25% AP",C_HP], [" • "], ["Applies on-hit, attacks cut cooldown by "], ["1s",C_CD]]], short: "Max first. Fire through an ally, minion or ward to damage and heal in one line." },
              { stats: [[["Cooldown "], ["11s",C_CD], [" • "], ["Cost "], ["55/60/65/70",C_MANA], [" mana"], [" • "], ["Physical damage "], ["90/155/220/285 +70% bonus AD",C_PHYS], [" • "], ["Roots after "], ["1s",C_CD], [" or on target death for "], ["1.3/1.6/1.9/2.2s",C_CD]]], short: "Max second. Throw it at a dying minion beside a champion for an instant root, and hold it against divers." },
              { stats: [[["Cooldown "], ["22/20/18/16s",C_CD], [" • "], ["Cost "], ["70",C_MANA], [" mana"], [" • "], ["Duration "], ["6/6.5/7/7.5s",C_CD], [" • "], ["Move speed "], ["+20%",C_MS], [" • "], ["Camouflage for you and allies in the mist, no direct targeting"], [" • "], ["Area damage still hits, nearby enemies see you"]]], short: "Max last. Hidden rotations and team retreats, not a personal escape through their team." },
              { stats: [[["Cooldown "], ["85/80/75s",C_CD], [" • "], ["Cost "], ["100",C_MANA], [" mana"], [" • "], ["Unlocks at "], ["5/9/13",C_CD], [" • "], ["Global beam"], [" • "], ["Center physical damage "], ["250/400/550 +120% bonus AD +70% AP",C_PHYS], [" • "], ["Wide shield "], ["120/160/200 +50% AP",C_HP], [" growing with Mist, for "], ["3s",C_CD]]], short: "Fire across your team; the wide shield usually wins more than the center damage." }
            ]
          : [
              { stats: [[["ضربتين خلال "], ["4",C_CD], [" ثوانٍ يسحبون Mist، مرة لكل هدف كل "], ["6",C_CD], [" ثوانٍ"], [" • "], ["ضرر مادي إضافي "], ["1–10% من الصحة الحالية",C_PHYS], [" حسب المستوى"], [" • "], ["كل شحنة "], ["+0.9 AD",C_PHYS], [" • "], ["كل "], ["20 شحنة",C_PHYS], [": مدى هجوم و"], ["+10% ضربة حرجة",C_PHYS], [" • "], ["الضربات الحرجة "], ["80%",C_PHYS], [" من الضرر الحرج العادي"], [" • "], ["الضربات بتسرق سرعة حركة لفترة قصيرة"]]], short: "اسحب Mist من الأبطال بضربتين واجمع الأرواح، لكن لا تمُت من أجل شحنة واحدة." },
              { stats: [[["الانتظار "], ["15",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["70/80/90/100",C_MANA], [" مانا"], [" • "], ["مدى الإلقاء قد مدى الهجوم"], [" • "], ["ضرر مادي "], ["30/60/90/120 +60% AD إضافي",C_PHYS], [" • "], ["إبطاء "], ["15%",C_MS], [" لمدة "], ["0.75/1/1.25/1.5",C_CD], [" ثانية"], [" • "], ["علاج "], ["40/70/100/130 +40% AD إضافي +25% AP",C_HP], [" • "], ["تطبّق تأثيرات الضرب والضربات تقلّل الانتظار "], ["1",C_CD], [" ثانية"]]], short: "طوّرها أولًا. استخدمها عبر حليف أو تابع أو كاشف رؤية لإلحاق ضرر وعلاج في خط واحد." },
              { stats: [[["الانتظار "], ["11",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["55/60/65/70",C_MANA], [" مانا"], [" • "], ["ضرر مادي "], ["90/155/220/285 +70% AD إضافي",C_PHYS], [" • "], ["تثبيت بعد "], ["1",C_CD], [" ثانية أو عند موت الهدف لمدة "], ["1.3/1.6/1.9/2.2",C_CD], [" ثانية"]]], short: "طوّرها ثانيًا. ألقِها على تابع يحتضر بجانب بطل لتثبيت فوري، واحتفظ بها ضد الاندفاع." },
              { stats: [[["الانتظار "], ["22/20/18/16",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["70",C_MANA], [" مانا"], [" • "], ["المدة "], ["6/6.5/7/7.5",C_CD], [" ثوانٍ"], [" • "], ["سرعة حركة "], ["+20%",C_MS], [" • "], ["تخفي ليك وللحلفاء في الضباب ومنع اختيار مباشر"], [" • "], ["ضرر المنطقة لا يزال يصيب والعدو القريب يراك"]]], short: "طوّرها أخيرًا. عبور مخفي وانسحاب جماعي، لا هروب شخصي من قلب فريقهم." },
              { stats: [[["الانتظار "], ["85/80/75",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100",C_MANA], [" مانا"], [" • "], ["يُفتح في "], ["5/9/13",C_CD], [" • "], ["شعاع عالمي"], [" • "], ["ضرر مادي في المركز "], ["250/400/550 +120% AD إضافي +70% AP",C_PHYS], [" • "], ["درع واسع "], ["120/160/200 +50% AP",C_HP], [" يزداد مع Mist لمدة "], ["3",C_CD], [" ثوانٍ"]]], short: "أطلقه عبر فريقك، فالدرع الواسع غالبًا يحقق قيمة أكبر من ضرر المركز." }
            ]
        )


        : activeChamp.id.toLowerCase() === 'seraphine'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Echo: every "], ["basic ability"], [" grants a stack, at "], ["2 stacks",C_CD], [" the next casts "], ["twice free",C_CD], [" • "], ["Starts and respawns with Echo ready"], [" • "], ["Notes up to "], ["4",C_CD], [" for "], ["6s",C_CD], [" on you and nearby allies • "], ["Next attack "], ["+25 range per Note",C_CD], [" and fires them: "], ["4–25 +4% AP",C_MAGIC], [" magic damage each, ally Notes "], ["75% reduced",C_MAGIC]]], short: "Set Echo on E to root, W to heal or Q for damage; do not waste it." },
              { stats: [[["Cooldown "], ["8/7.5/7/6.5/6s",C_CD], [" • "], ["Cost "], ["60/70/80/90/100",C_MANA], [" mana • "], ["Range "], ["900",C_CD], [" • "], ["Magic damage "], ["60/85/110/135/160 +40% AP",C_MAGIC], [" • "], ["Up to "], ["+75%",C_MAGIC], [" vs champions and monsters by missing health, max "], ["105/148.75/192.5/236.25/280 +70% AP",C_MAGIC]]], short: "Max first. Poke and execute; throw it at slowed or rooted targets." },
              { stats: [[["Cooldown "], ["22s",C_CD], [" • "], ["Cost "], ["70/75/80/85/90",C_MANA], [" mana • "], ["Shield "], ["60/80/100/120/140 +20% AP",C_HP], [" for "], ["2.5s",C_CD], [" • "], ["Move speed "], ["+20%",C_MS], [" you, "], ["+8%",C_MS], [" allies • "], ["If already shielded, heals "], ["8/10/12/14/16% missing health",C_HP], [" after the shield"]]], short: "Max second. Echo it or cast while shielded, or nobody gets healed." },
              { stats: [[["Cooldown "], ["11s",C_CD], [" • "], ["Cost "], ["60",C_MANA], [" mana • "], ["Range "], ["1300",C_CD], [" • "], ["Magic damage "], ["70/100/130/160/190 +50% AP",C_MAGIC], [" • "], ["Slow "], ["99%",C_MS], [" for "], ["1.1/1.2/1.3/1.4/1.5s",C_CD], [" • "], ["Slowed targets rooted, immobilized or grounded stunned, same duration"]]], short: "Max last. Echo it to root by itself; Q alone never sets it up." },
              { stats: [[["Cooldown "], ["160/140/120s",C_CD], [" • "], ["Cost "], ["100",C_MANA], [" mana • "], ["Range "], ["1300",C_CD], [" • "], ["Magic damage "], ["150/200/250 +40% AP",C_MAGIC], [" • "], ["Charm "], ["1.25/1.5/1.75s",C_CD], [" and slow ramping "], ["40% to 99%",C_MS], [" • "], ["Travel distance resets on every champion touched"]]], short: "Cast through your frontline so it reaches the backline." }
            ]
          : [
              { stats: [[["Echo: كل مهارة أساسية شحنة، وعند "], ["شحنتين",C_CD], [" التي تليها تُلعب "], ["مرتين مجانًا",C_CD], [" • "], ["تبدأ وبعد البعث مع Echo جاهز"], [" • "], ["Notes حتى "], ["4",C_CD], [" لمدة "], ["6",C_CD], [" ثوانٍ لك وللحلفاء القريبين • "], ["الضربة التالية "], ["+25 مدى لكل Note",C_CD], [" وتطلقها: ضرر سحري "], ["4–25 +4% AP",C_MAGIC], [" لكل واحدة، وNotes الحلفاء "], ["أقل 75%",C_MAGIC]]], short: "جهّز Echo على E للتثبيت أو W للعلاج أو Q للضرر، ولا تضيّعه." },
              { stats: [[["الانتظار "], ["8/7.5/7/6.5/6",C_CD], [" ثانية • "], ["التكلفة "], ["60/70/80/90/100",C_MANA], [" مانا • "], ["المدى "], ["900",C_CD], [" • "], ["ضرر سحري "], ["60/85/110/135/160 +40% AP",C_MAGIC], [" • "], ["حتى "], ["+75%",C_MAGIC], [" على الأبطال والوحوش حسب الصحة الناقصة، أقصاه "], ["105/148.75/192.5/236.25/280 +70% AP",C_MAGIC]]], short: "طوّرها أولًا. للمضايقة والإنهاء، وألقِها على هدف مبطَّأ أو مثبَّت." },
              { stats: [[["الانتظار "], ["22",C_CD], [" ثانية • "], ["التكلفة "], ["70/75/80/85/90",C_MANA], [" مانا • "], ["درع "], ["60/80/100/120/140 +20% AP",C_HP], [" لمدة "], ["2.5",C_CD], [" ثانية • "], ["سرعة حركة "], ["+20%",C_MS], [" ليك و"], ["+8%",C_MS], [" للحلفاء • "], ["إذا كانت محمية بدرع مسبقًا فإنها تعالج "], ["8/10/12/14/16% من الصحة الناقصة",C_HP], [" بعد الدرع"]]], short: "طوّرها ثانيًا. استخدمها مع Echo أو بينما تكون محميًا بدرع، وإلا فلا علاج." },
              { stats: [[["الانتظار "], ["11",C_CD], [" ثانية • "], ["التكلفة "], ["60",C_MANA], [" مانا • "], ["المدى "], ["1300",C_CD], [" • "], ["ضرر سحري "], ["70/100/130/160/190 +50% AP",C_MAGIC], [" • "], ["إبطاء "], ["99%",C_MS], [" لمدة "], ["1.1/1.2/1.3/1.4/1.5",C_CD], [" ثانية • "], ["المبطَّأ يُثبَّت والمثبَّت أو المؤرَّض يُصعق للمدة نفسها"]]], short: "طوّرها أخيرًا. Echo عليها يثبّت بمفرده، وQ وحدها لا تهيئها." },
              { stats: [[["الانتظار "], ["160/140/120",C_CD], [" ثانية • "], ["التكلفة "], ["100",C_MANA], [" مانا • "], ["المدى "], ["1300",C_CD], [" • "], ["ضرر سحري "], ["150/200/250 +40% AP",C_MAGIC], [" • "], ["سحر "], ["1.25/1.5/1.75",C_CD], [" ثانية وإبطاء يزداد من "], ["40% حتى 99%",C_MS], [" • "], ["مسافة السفر بتتجدّد مع كل بطل تلمسه"]]], short: "استخدمها عبر الخط الأمامي لتصل إلى الصف الخلفي." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Echo: every "], ["basic ability"], [" grants a stack, at "], ["2 stacks",C_CD], [" the next casts "], ["twice",C_CD], [" • "], ["Starts and respawns with Echo ready"], [" • "], ["Notes up to "], ["3",C_CD], [" for "], ["5s",C_CD], [" on you and nearby allies • "], ["Next attack "], ["+25 range per Note",C_CD], [" and fires them: "], ["4–25 +4% AP",C_MAGIC], [" magic damage each"]]], short: "Set Echo on Skill 3 to root or Skill 2 to heal before fights." },
              { stats: [[["Cooldown "], ["9/8/7/6s",C_CD], [" • "], ["Cost "], ["60",C_MANA], [" mana • "], ["Magic damage "], ["60/85/110/135 +45% AP",C_MAGIC], [" • "], ["Up to "], ["+50%",C_MAGIC], [" by missing health, max "], ["90/127.5/165/202.5 +67.5% AP",C_MAGIC]]], short: "Max first after the 7.3i buff. Poke and execute on slowed targets." },
              { stats: [[["Cooldown "], ["23/22/21/20s",C_CD], [" • "], ["Cost "], ["40/60/80/100",C_MANA], [" mana • "], ["Shield "], ["50/75/100/125 +30% AP",C_HP], [" for "], ["2.5s",C_CD], [" • "], ["Move speed "], ["20/22.5/25/27.5%",C_MS], [" • "], ["If already shielded, heals "], ["6% missing health",C_HP], [" plus "], ["50%",C_HP], [" per extra ally"]]], short: "Max second. Echo it or cast while shielded, or nobody gets healed." },
              { stats: [[["Cooldown "], ["12/11/10/9s",C_CD], [" • "], ["Cost "], ["60/70/80/90",C_MANA], [" mana • "], ["Magic damage "], ["60/95/130/165 +40% AP",C_MAGIC], [" • "], ["Slow "], ["99%",C_MS], [" for "], ["1.2s",C_CD], [" • "], ["Slowed targets rooted, rooted targets stunned, same duration"]]], short: "Max last. Echo it to root by itself; hold it against dashes." },
              { stats: [[["Cooldown "], ["105/90/75s",C_CD], [" • "], ["Cost "], ["100",C_MANA], [" mana • "], ["Unlocks at "], ["5/9/13",C_CD], [" • "], ["Magic damage "], ["150/250/350 +70% AP",C_MAGIC], [" • "], ["Charm "], ["1.25/1.5/1.75s",C_CD], [" and "], ["40% slow",C_MS], [" • "], ["Range extends on every champion touched"]]], short: "Cast through your frontline so it reaches the backline." }
            ]
          : [
              { stats: [[["الصدى: كل مهارة أساسية شحنة، وعند "], ["شحنتين",C_CD], [" التي تليها تُلعب "], ["مرتين",C_CD], [" • "], ["تبدأ وبعد البعث مع الصدى جاهز"], [" • "], ["نغمات حتى "], ["3",C_CD], [" لمدة "], ["5",C_CD], [" ثوانٍ لك وللحلفاء القريبين • "], ["الضربة التالية "], ["+25 مدى لكل نغمة",C_CD], [" وتطلقها: ضرر سحري "], ["4–25 +4% AP",C_MAGIC], [" لكل واحدة"]]], short: "جهّز الصدى على المهارة 3 للتثبيت أو المهارة 2 للعلاج قبل القتال." },
              { stats: [[["الانتظار "], ["9/8/7/6",C_CD], [" ثوانٍ • "], ["التكلفة "], ["60",C_MANA], [" مانا • "], ["ضرر سحري "], ["60/85/110/135 +45% AP",C_MAGIC], [" • "], ["حتى "], ["+50%",C_MAGIC], [" حسب الصحة الناقصة، أقصاه "], ["90/127.5/165/202.5 +67.5% AP",C_MAGIC]]], short: "كبّرها الأول بعد تقوية 7.3i. بوك وإنهاء على المبطّئين." },
              { stats: [[["الانتظار "], ["23/22/21/20",C_CD], [" ثانية • "], ["التكلفة "], ["40/60/80/100",C_MANA], [" مانا • "], ["درع "], ["50/75/100/125 +30% AP",C_HP], [" لمدة "], ["2.5",C_CD], [" ثانية • "], ["سرعة حركة "], ["20/22.5/25/27.5%",C_MS], [" • "], ["إذا كانت محمية بدرع مسبقًا فإنها تعالج "], ["6% من الصحة الناقصة",C_HP], [" و"], ["+50%",C_HP], [" مع كل حليف إضافي"]]], short: "طوّرها ثانيًا. استخدمها مع الصدى أو بينما تكون محميًا بدرع، وإلا فلا علاج." },
              { stats: [[["الانتظار "], ["12/11/10/9",C_CD], [" ثانية • "], ["التكلفة "], ["60/70/80/90",C_MANA], [" مانا • "], ["ضرر سحري "], ["60/95/130/165 +40% AP",C_MAGIC], [" • "], ["إبطاء "], ["99%",C_MS], [" لمدة "], ["1.2",C_CD], [" ثانية • "], ["المبطّأ بيتثبّت والمثبّت بيتصعق بنفس المدة"]]], short: "طوّرها أخيرًا. الصدى عليها يثبّت بمفرده، واحتفظ بها ضد الاندفاعات." },
              { stats: [[["الانتظار "], ["105/90/75",C_CD], [" ثانية • "], ["التكلفة "], ["100",C_MANA], [" مانا • "], ["يُفتح في "], ["5/9/13",C_CD], [" • "], ["ضرر سحري "], ["150/250/350 +70% AP",C_MAGIC], [" • "], ["سحر "], ["1.25/1.5/1.75",C_CD], [" ثانية وإبطاء "], ["40%",C_MS], [" • "], ["المدى بيطول مع كل بطل تلمسه"]]], short: "استخدمها عبر الخط الأمامي لتصل إلى الصف الخلفي." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'shaco' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
            { stats: [[["Attacks from behind: bonus physical damage "], ["20–35 +20% bonus AD",C_PHYS]], [["E from behind: bonus magic damage "], ["15–30 +10% AP +10% bonus AD",C_MAGIC]]], short: "Always circle behind before striking; front hits lose your best damage." },
            { stats: [[["Cooldown "], ["13/12.5/12/11.5/11s",C_CD], [" \u2022 "], ["Cost "], ["40 mana",C_MANA]], [["Blink "], ["400",C_CD], [", invisible "], ["2.5/2.75/3/3.25/3.5s",C_CD]], [["First attack bonus physical damage "], ["25/35/45/55/65 +60% bonus AD",C_PHYS]], [["From behind it critically strikes \u2022 W and R do not break invisibility"]]], short: "Max last. Engage and escape in one; do not burn it with no way out." },
            { stats: [[["Cooldown "], ["15s",C_CD], [" \u2022 "], ["Cost "], ["70/65/60/55/50 mana",C_MANA]], [["Range "], ["425",C_CD], [", stealths after "], ["2s",C_CD], [", lasts up to "], ["40s +10% AP",C_CD]], [["Fear "], ["0.5/0.75/1/1.25/1.5s",C_CD], [" with a brief root on champions"]], [["Magic damage per shot "], ["10/15/20/25/30 +10% AP",C_MAGIC]], [["Single target "], ["25/40/55/70/85 +15% AP",C_MAGIC], [", bonus vs monsters "], ["20/35/50/65/80",C_MAGIC]]], short: "Max first. Place it on the escape path before the fight starts." },
            { stats: [[["Cooldown "], ["8s",C_CD], [" \u2022 "], ["Cost "], ["75 mana",C_MANA]], [["Range "], ["625",C_CD], [", magic damage "], ["70/95/120/145/170 +80% bonus AD +60% AP",C_MAGIC]], [["Slow "], ["20/22.5/25/27.5/30%",C_MS], [" for "], ["3s",C_CD], [", and on attacks while ready for "], ["2s",C_CD]], [["Below "], ["30% health",C_HP], [" damage rises by "], ["50%",C_MAGIC]]], short: "Max second. Save it to finish from behind; ready E slows your attacks." },
            { stats: [[["Cooldown "], ["100/90/80s",C_CD], [" \u2022 "], ["Cost "], ["100 mana",C_MANA]], [["Vanish "], ["0.5s",C_CD], [", clone up to "], ["18s",C_CD], [" at "], ["60% attack damage",C_PHYS], [", "], ["30% vs structures",C_PHYS]], [["Explosion magic damage "], ["150/225/300 +70% AP",C_MAGIC]], [["Three mini-boxes activate instantly and fear nearby enemies"]]], short: "Move the clone with the recast; save the vanish for a lethal spell." }
          ]
        : [
            { stats: [[["الضرب من الخلف: ضرر مادي إضافي "], ["20–35 +20% bonus AD",C_PHYS]], [["وE من ورا: ضرر سحري إضافي "], ["15–30 +10% AP +10% bonus AD",C_MAGIC]]], short: "التفّ خلف الهدف قبل أن تضرب، فالضرب من الأمام يضيّع أهم ضرر لديك." },
            { stats: [[["الانتظار "], ["13/12.5/12/11.5/11",C_CD], [" ثانية \u2022 "], ["التكلفة "], ["40 مانا",C_MANA]], [["تنقل "], ["400",C_CD], [" واختفاء "], ["2.5/2.75/3/3.25/3.5",C_CD], [" ثانية"]], [["أول ضربة ضررها المادي الإضافي "], ["25/35/45/55/65 +60% bonus AD",C_PHYS]], [["ومن الخلف تصبح Crit \u2022 إلقاء W وR لا يكسر الاختفاء"]]], short: "طوّرها أخيرًا. دخول وهروب في مهارة واحدة، لا تحرقها بلا مخرج." },
            { stats: [[["الانتظار "], ["15",C_CD], [" ثانية \u2022 "], ["التكلفة "], ["70/65/60/55/50 مانا",C_MANA]], [["المدى "], ["425",C_CD], [" ويختفي بعد "], ["ثانيتين",C_CD], [" ويبقى حتى "], ["40 ثانية +10% AP",C_CD]], [["خوف "], ["0.5/0.75/1/1.25/1.5",C_CD], [" ثانية مع تثبيت لحظي للأبطال"]], [["ضرر سحري كل طلقة "], ["10/15/20/25/30 +10% AP",C_MAGIC]], [["على هدف واحد "], ["25/40/55/70/85 +15% AP",C_MAGIC], [" وإضافي ضد الوحوش "], ["20/35/50/65/80",C_MAGIC]]], short: "كبّرها الأول. حطه في طريق الهروب قبل ما القتال يبدأ." },
            { stats: [[["الانتظار "], ["8",C_CD], [" ثوانٍ \u2022 "], ["التكلفة "], ["75 مانا",C_MANA]], [["المدى "], ["625",C_CD], [" وضرر سحري "], ["70/95/120/145/170 +80% bonus AD +60% AP",C_MAGIC]], [["إبطاء "], ["20/22.5/25/27.5/30%",C_MS], [" لمدة "], ["3",C_CD], [" ثوانٍ، وعلى ضرباتك طالما هي جاهزة لمدة "], ["ثانيتين",C_CD]], [["تحت "], ["30% صحة",C_HP], [" الضرر يزداد "], ["50%",C_MAGIC]]], short: "طوّرها ثانيًا. احتفظ بها للإنهاء من الخلف، وطالما هي جاهزة تبطئ ضرباتك." },
            { stats: [[["الانتظار "], ["100/90/80",C_CD], [" ثانية \u2022 "], ["التكلفة "], ["100 مانا",C_MANA]], [["اختفاء "], ["0.5",C_CD], [" ثانية وكل نسخة حتى "], ["18",C_CD], [" ثانية بضرر "], ["60% من ضرباتك",C_PHYS], [" و"], ["30% ضد المباني",C_PHYS]], [["ضرر الانفجار السحري "], ["150/225/300 +70% AP",C_MAGIC]], [["3 صناديق صغيرة تتفعّل فورًا وتُخيف من حولها"]]], short: "حرّك الكلون بإعادة الإلقاء، واحفظ الاختفاء لمهارة قاتلة." }
          ]
        )

        : activeChamp.id.toLowerCase() === 'shyvana'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Takedown on a champion or epic monster "], ["3 stacks", C_CD], [", large monster or large minion "], ["1 stack", C_CD]], [["Per stack "], ["+0.3 Armor", C_PHYS], [" and "], ["+0.3 Magic Resist", C_MAGIC], [" permanently"]]], short: "Clean farming hardens you all game; do not throw camps away." },
              { stats: [[["Cooldown "], ["10/9/8/7/6s", C_CD], [" • no cost"]], [["Passive: attacks deal "], ["1% max health +1.1% per 100 bonus AD", C_MAGIC], [" magic damage and cut cooldown by "], ["0.5s", C_CD]], [["Cone, then blast around the target: "], ["10/15/20/25/30 +110% AD +30% AP", C_PHYS], [" physical damage"]], [["Dragon third cast bite: "], ["15/22.5/30/37.5/45 +165% AD +45% AP", C_LETH], [" true damage"]]], short: "Max first. AA between every cast; the Dragon bite is the finisher." },
              { stats: [[["Cooldown "], ["13/12.25/11.5/10.75/10s", C_CD], [" • no cost"]], [["Shield "], ["60/80/100/120/140 +12% bonus health", C_HP], [" for "], ["2.5s", C_CD], [", "], ["+30%", C_HP], [" per nearby enemy champion"]], [["Move speed "], ["25%", C_MS], [", up to "], ["43.75%", C_MS], [" toward enemy champions"]], [["Recast after "], ["1s", C_CD], [" or on expiry/break: "], ["80/100/120/140/160 +65% AP", C_MAGIC], [" magic damage"]], [["Dragon: hitting a champion heals "], ["60–100 +4–8% missing health", C_HP]]], short: "Max second. Cast it surrounded; recasting consumes the shield." },
              { stats: [[["Cooldown "], ["12/11/10/9/8s", C_CD], [" • no cost • range "], ["800", C_CD]], [["Magic damage "], ["50/65/80/95/110 +60/65/70/75/80% AP +5% max health", C_MAGIC]], [["Slow "], ["30%", C_MS], [" for "], ["2s", C_CD], ["; explodes on first enemy or max range"]], [["Dragon: pierces, "], ["+25% damage", C_MAGIC], [", explodes on champion/large monster and scorches ground for "], ["2s", C_CD]]], short: "Max last. The slow is your stick; Dragon E goes through the team." },
              { stats: [[["Requires "], ["100 Fury", C_CD], [" • no cooldown • range "], ["1050", C_CD]], [["Magic damage "], ["150/250/350 +100% AP", C_MAGIC], [" and fear "], ["0.75s", C_CD], [" while Unstoppable"]], [["Dragon: bonus health "], ["150/250/350", C_HP], [", attack range "], ["+25/50/75", C_CD], [", empowered abilities"]], [["Fury builds "], ["0.5/0.75/1 per second", C_CD], [" and from hits, drains in Dragon form"]]], short: "Enter objectives with Fury full; an empty bar means no engage." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["إقصاء بطل أو وحش ملحمي "], ["3 ستاكات", C_CD], ["، وحش كبير أو تابع كبير "], ["ستاك واحد", C_CD]], [["كل ستاك "], ["+0.3 Armor", C_PHYS], [" و"], ["+0.3 Magic Resist", C_MAGIC], [" دائمًا"]]], short: "التجميع المنتظم يمنحك صلابة طوال المباراة، لا تضيّع معسكراتك." },
              { stats: [[["الانتظار "], ["10/9/8/7/6", C_CD], [" ثوانٍ • دون تكلفة"]], [["باسيف: ضرباتك "], ["1% من الصحة القصوى +1.1% لكل 100 AD إضافي", C_MAGIC], [" ضرر سحري وتقلّل الانتظار "], ["0.5", C_CD], [" ثانية"]], [["مخروط وبعدين ضربة حوالين الهدف: "], ["10/15/20/25/30 +110% AD +30% AP", C_PHYS], [" ضرر مادي"]], [["عضّة التنين الثالثة: "], ["15/22.5/30/37.5/45 +165% AD +45% AP", C_LETH], [" ضرر حقيقي"]]], short: "كبّرها الأول. AA بين كل كاست، وعضّة التنين هي الإنهاء." },
              { stats: [[["الانتظار "], ["13/12.25/11.5/10.75/10", C_CD], [" ثوانٍ • دون تكلفة"]], [["درع "], ["60/80/100/120/140 +12% صحة إضافية", C_HP], [" لمدة "], ["2.5", C_CD], [" ثانية، "], ["+30%", C_HP], [" مع كل بطل عدو قريب"]], [["سرعة حركة "], ["25%", C_MS], [" حتى "], ["43.75%", C_MS], [" ناحية أبطال الأعداء"]], [["إعادة كاست بعد "], ["ثانية", C_CD], [" أو عند انتهاء الدرع أو كسره: "], ["80/100/120/140/160 +65% AP", C_MAGIC], [" ضرر سحري"]], [["في هيئة التنين: إصابة بطل تعالجك "], ["60–100 +4–8% من صحتك الناقصة", C_HP]]], short: "طوّرها ثانيًا. استخدمها وأنت محاط، وإعادة الإلقاء تستهلك الدرع." },
              { stats: [[["الانتظار "], ["12/11/10/9/8", C_CD], [" ثوانٍ • دون تكلفة • المدى "], ["800", C_CD]], [["ضرر سحري "], ["50/65/80/95/110 +60/65/70/75/80% AP +5% من الصحة القصوى", C_MAGIC]], [["إبطاء "], ["30%", C_MS], [" لمدة "], ["ثانيتين", C_CD], ["؛ تنفجر عند أول عدو أو نهاية المدى"]], [["في التنين: بتخترق، "], ["+25% ضرر", C_MAGIC], ["، وتنفجر عند بطل أو وحش كبير وتحرق الأرض "], ["ثانيتين", C_CD]]], short: "طوّرها أخيرًا. البطء هو ما يبقيك ملاصقًا، وE التنين تخترق الفريق." },
              { stats: [[["تحتاج إلى "], ["100 Fury", C_CD], [" • دون انتظار • المدى "], ["1050", C_CD]], [["ضرر سحري "], ["150/250/350 +100% AP", C_MAGIC], [" وخوف "], ["0.75", C_CD], [" ثانية وأنت Unstoppable"]], [["في التنين: صحة إضافية "], ["150/250/350", C_HP], [" ومدى هجوم "], ["+25/50/75", C_CD], [" ومهارات معزّزة"]], [["يتراكم الغضب (Fury) "], ["0.5/0.75/1 في الثانية", C_CD], [" ومن ضرباتك، وينخفض في شكل التنين"]]], short: "ادخل على الأهداف والـFury ممتلئ، فالشريط الفارغ يعني عدم القدرة على الدخول." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Large monster "], ["8 stacks", C_CD], [", champion/Herald/Baron "], ["15", C_CD], [", Dragon "], ["35", C_CD]], [["100: Skill 1 Dragon slow "], ["30%", C_MS]], [["200: Skill 2 extra move speed "], ["15%", C_MS]], [["300: Skill 3 mark damage becomes "], ["true damage", C_LETH]], [["400: Dragon form "], ["10% Omnivamp", C_HP]]], short: "Dragons are permanent upgrades; path to arrive before they spawn." },
              { stats: [[["Cooldown "], ["7/6.5/6/5.5s", C_CD], [" • no cost"]], [["Next attack strikes twice, second hit "], ["20/40/60/80% AD", C_PHYS]], [["Attacks cut cooldown by "], ["0.5s", C_CD]], [["Dragon: cleaves in front, on-hit on every enemy; at 100 stacks slows "], ["30%", C_MS]]], short: "Max last. AA first, then reset with it on the marked target." },
              { stats: [[["Cooldown "], ["12/11/10/9s", C_CD], [" • no cost"]], [["Magic damage per second "], ["35/50/65/80 +30% bonus AD", C_MAGIC], [" for "], ["3s", C_CD]], [["Move speed "], ["30/35/40/45%", C_MS], [" decaying; attacks extend up to "], ["+4s", C_CD]], [["Dragon: wider ring; at 200 stacks extra move speed "], ["15%", C_MS]]], short: "Max second. Cast it close; its speed decays while you walk." },
              { stats: [[["Cooldown "], ["10/9/8/7s", C_CD], [" • no cost"]], [["Magic damage "], ["60/110/160/210 +50% AD +80% AP", C_MAGIC]], [["Mark "], ["5s", C_CD], [": attacks deal "], ["3% max health", C_MAGIC], [" bonus magic damage"]], [["Dragon: explosion "], ["100% AD +100% AP", C_MAGIC], [" and scorched earth "], ["4s", C_CD], ["; at 300 stacks mark is "], ["true damage", C_LETH]]], short: "Max first. No mark means no kill threat; do not chase without it." },
              { stats: [[["Cost "], ["100 Fury", C_CD], [" • unlocks at "], ["5/9/13", C_CD]], [["Magic damage "], ["150/250/350 +80% AP", C_MAGIC], [", carries enemies toward your landing"]], [["Bonus health "], ["350/475/600", C_HP], [" until Fury runs out"]], [["Fury builds "], ["1/1.5/2 per second", C_CD], [" and "], ["2 per attack", C_CD], ["; at 400 stacks "], ["10% Omnivamp", C_HP]]], short: "Save full Fury for objectives; without Dragon form you cannot engage." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["وحش كبير "], ["8 ستاكات", C_CD], ["، بطل أو Herald أو Baron "], ["15", C_CD], ["، تنين "], ["35", C_CD]], [["100: إبطاء المهارة 1 في التنين "], ["30%", C_MS]], [["200: سرعة حركة إضافية للمهارة 2 "], ["15%", C_MS]], [["300: ضرر علامة المهارة 3 يصبح "], ["ضرر حقيقي", C_LETH]], [["400: في شكل التنين "], ["10% Omnivamp", C_HP]]], short: "التنانين تطويرات دائمة، امشِ بحيث توصل قبل ما تظهر." },
              { stats: [[["الانتظار "], ["7/6.5/6/5.5", C_CD], [" ثوانٍ • دون تكلفة"]], [["الضربة التالية ضربتان، الثانية "], ["20/40/60/80% AD", C_PHYS]], [["ضرباتك تقلّل الانتظار "], ["0.5", C_CD], [" ثانية"]], [["في هيئة التنين: تضرب من أمامك وتطبّق تأثيرات الضرب على كل عدو؛ وعند 100 تراكم إبطاء "], ["30%", C_MS]]], short: "طوّرها أخيرًا. وجّه AA أولًا ثم أعد ضبطها على الهدف المعلّم." },
              { stats: [[["الانتظار "], ["12/11/10/9", C_CD], [" ثوانٍ • دون تكلفة"]], [["ضرر سحري كل ثانية "], ["35/50/65/80 +30% AD إضافي", C_MAGIC], [" لمدة "], ["3", C_CD], [" ثوانٍ"]], [["سرعة حركة "], ["30/35/40/45%", C_MS], [" تقل مع الوقت؛ وضرباتك تمددها حتى "], ["+4", C_CD], [" ثوانٍ"]], [["في التنين: حلقة أكبر؛ وعند 200 ستاك سرعة حركة إضافية "], ["15%", C_MS]]], short: "طوّرها ثانيًا. استخدمها وأنت قريب، فسرعتها تقل وأنت تمشي." },
              { stats: [[["الانتظار "], ["10/9/8/7", C_CD], [" ثوانٍ • دون تكلفة"]], [["ضرر سحري "], ["60/110/160/210 +50% AD +80% AP", C_MAGIC]], [["علامة "], ["5", C_CD], [" ثوانٍ: ضرباتك تُلحق "], ["3% من الصحة القصوى", C_MAGIC], [" ضرر سحري إضافي"]], [["في التنين: انفجار "], ["100% AD +100% AP", C_MAGIC], [" وأرض محروقة "], ["4", C_CD], [" ثوانٍ؛ وعند 300 تراكم العلامة "], ["ضرر حقيقي", C_LETH]]], short: "طوّرها أولًا. دون علامة لا يوجد تهديد قتل، لا تطارد دونها." },
              { stats: [[["التكلفة "], ["100 Fury", C_CD], [" • يُفتح في "], ["5/9/13", C_CD]], [["ضرر سحري "], ["150/250/350 +80% AP", C_MAGIC], [" وبيشيل الأعداء ناحية مكان نزولك"]], [["صحة إضافية "], ["350/475/600", C_HP], [" حتى ينفد الـFury"]], [["الـFury بيتبني "], ["1/1.5/2 في الثانية", C_CD], [" و"], ["2 مع كل ضربة", C_CD], ["؛ وعند 400 ستاك "], ["10% Omnivamp", C_HP]]], short: "احتفظ بالـFury الكامل للأهداف، فدون هيئة التنين لا يوجد دخول." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'singed'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" \u2022 "], ["Passing near a champion: "], ["+25% move speed", C_MS], [" for "], ["2s", C_CD], [" per stack, refreshing, up to "], ["25 stacks", C_CD], [" \u2022 "], ["Same champion can trigger it again after "], ["8s", C_CD], ["; radius "], ["225", C_CD]]], short: "Weave through champions instead of running straight; every body you pass makes you faster." },
              { stats: [[["Toggle, "], ["13 Mana per second", C_MANA], [" \u2022 "], ["Magic damage per second "], ["20/30/40/50/60 +42.5% AP", C_MAGIC], [" \u2022 "], ["Poison ticks every "], ["0.25s", C_CD], [" for "], ["2s", C_CD], ["; cloud lingers "], ["3.25s", C_CD], [" \u2022 "], ["Minimum magic damage "], ["40/60/80/100/120 +85% AP", C_MAGIC]]], short: "Max first. Pulse it while farming; leave it on only where enemies must walk." },
              { stats: [[["Cooldown "], ["17/16/15/14/13s", C_CD], [" \u2022 "], ["Cost "], ["60/70/80/90/100 Mana", C_MANA], [" \u2022 "], ["Range "], ["1000", C_CD], ["; field lasts "], ["3s", C_CD], [" \u2022 "], ["Slow "], ["50/55/60/65/70%", C_MS], [" and Grounds: no dash or Flash inside"]]], short: "Max last. Throw it behind you before Fling, or on an escape path to trap a dasher." },
              { stats: [[["Cooldown "], ["10/9.5/9/8.5/8s", C_CD], [" \u2022 "], ["Cost "], ["60/70/80/90/100 Mana", C_MANA], [" \u2022 "], ["Range "], ["125", C_CD], ["; flings the target "], ["550", C_CD], [" units over you"], [" \u2022 "], ["Magic damage "], ["50/60/70/80/90 +6/6.5/7/7.5/8% max health +55% AP", C_MAGIC], [" \u2022 "], ["Landing in Mega Adhesive roots for "], ["1/1.25/1.5/1.75/2s", C_CD]]], short: "Max second. Your facing decides the landing spot; attack while they are in the air." },
              { stats: [[["Cooldown "], ["100s", C_CD], [" \u2022 "], ["Cost "], ["100 Mana", C_MANA], [" \u2022 "], ["For "], ["25s", C_CD], [": "], ["+25/55/85", C_MAGIC], [" AP, Armor, Magic Resist and move speed"], [" \u2022 "], ["Restores "], ["125/275/425", C_HP], [" health and mana over the duration"], [" \u2022 "], ["Poison Trail applies "], ["40% Grievous Wounds", C_MAGIC], [" while active"]]], short: "Pop it before you run in, not after you are already low; without it, do not dive." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" \u2022 "], ["المرور جنب بطل: "], ["+25% سرعة حركة", C_MS], [" لمدة "], ["ثانيتين", C_CD], [" لكل تراكم وتتجدد، حتى "], ["25 ستاك", C_CD], [" \u2022 "], ["يفعّله البطل نفسه مجددًا بعد "], ["8 ثوانٍ", C_CD], ["؛ المدى "], ["225", C_CD]]], short: "تحرّك بين الأبطال بدلًا من الجري المستقيم، فكل جسم تمرّ بجانبه يسرّعك." },
              { stats: [[["مفتاح تشغيل، "], ["13 مانا في الثانية", C_MANA], [" \u2022 "], ["ضرر سحري كل ثانية "], ["20/30/40/50/60 +42.5% AP", C_MAGIC], [" \u2022 "], ["السم يصيب كل "], ["0.25 ثانية", C_CD], [" لمدة "], ["ثانيتين", C_CD], ["؛ السحابة تبقى "], ["3.25 ثانية", C_CD], [" \u2022 "], ["أقل ضرر سحري "], ["40/60/80/100/120 +85% AP", C_MAGIC]]], short: "طوّرها أولًا. فعّلها على دفعات أثناء جمع الذهب من الأتباع، واتركها مفعّلة فقط حيث يُضطر العدو للسير." },
              { stats: [[["الانتظار "], ["17/16/15/14/13", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["60/70/80/90/100 مانا", C_MANA], [" \u2022 "], ["المدى "], ["1000", C_CD], ["؛ المادة اللاصقة تدوم "], ["3 ثوانٍ", C_CD], [" \u2022 "], ["إبطاء "], ["50/55/60/65/70%", C_MS], [" وتأريض: لا اندفاعة ولا Flash داخلها"]]], short: "طوّرها أخيرًا. ألقِها خلفك قبل الرمي، أو في مسار هروب من لديه اندفاعة لحبسه." },
              { stats: [[["الانتظار "], ["10/9.5/9/8.5/8", C_CD], [" ثوانٍ"], [" \u2022 "], ["التكلفة "], ["60/70/80/90/100 مانا", C_MANA], [" \u2022 "], ["المدى "], ["125", C_CD], ["؛ يقذف الهدف "], ["550", C_CD], [" وحدة فوقك"], [" \u2022 "], ["ضرر سحري "], ["50/60/70/80/90 +6/6.5/7/7.5/8% من الصحة القصوى +55% AP", C_MAGIC], [" \u2022 "], ["النزول في اللاصق بيربط "], ["1/1.25/1.5/1.75/2 ثانية", C_CD]]], short: "طوّرها ثانيًا. اتجاهك يحدد مكان الهبوط، واضرب الهدف وهو في الهواء." },
              { stats: [[["الانتظار "], ["100", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["100 مانا", C_MANA], [" \u2022 "], ["لمدة "], ["25 ثانية", C_CD], [": "], ["+25/55/85", C_MAGIC], [" AP وArmor وMagic Resist وسرعة حركة"], [" \u2022 "], ["يجدّد "], ["125/275/425", C_HP], [" صحة ومانا طول المدة"], [" \u2022 "], ["السم بيطبق "], ["40% Grievous Wounds", C_MAGIC], [" طالما هي مفعّلة"]]], short: "اشربها قبل الدخول لا بعد انخفاض صحتك، ودونها لا تدخل إلى قلبهم." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" \u2022 "], ["Passing near a champion: "], ["+20% move speed", C_MS], [" for "], ["2s", C_CD], [" \u2022 "], ["Once per champion every "], ["10s", C_CD]]], short: "Pass allied and enemy champions alike; chained speed is your escape and your chase." },
              { stats: [[["Cooldown "], ["1s", C_CD], [" toggle"], [" \u2022 "], ["Cost "], ["12 Mana per second", C_MANA], [" \u2022 "], ["Magic damage per second "], ["20/28/36/44 +30% AP", C_MAGIC]]], short: "Max first. Toggle it on while crossing waves or escaping, then switch it off to save mana." },
              { stats: [[["Cooldown "], ["14/13/12/11s", C_CD], [" \u2022 "], ["Cost "], ["60/70/80/90 Mana", C_MANA], [" \u2022 "], ["Pool lasts "], ["3s", C_CD], ["; landing magic damage "], ["50/70/90/110 +25% AP", C_MAGIC], [" \u2022 "], ["Slow "], ["35/40/45/50%", C_MS], [" and Grounds: no movement abilities inside"], [" \u2022 "], ["An enemy flung into it is rooted"]]], short: "Max last. Put it where the target will land, or on a pit entrance to stop dashes." },
              { stats: [[["Cooldown "], ["13s", C_CD], [" \u2022 "], ["Cost "], ["80/95/110/125 Mana", C_MANA], [" \u2022 "], ["Dashes with your shield, knocking enemies in the path aside, then flings the target behind you"], [" \u2022 "], ["Magic damage "], ["40/60/80/100 +50% AP +5/6/7/8% max health", C_MAGIC], [" \u2022 "], ["Landing in Mega Adhesive roots for "], ["1.25/1.5/1.75/2s", C_CD]]], short: "Max second. Unlike PC, the dash helps you reach the target; your facing still decides the landing." },
              { stats: [[["Cooldown "], ["70/65/60s", C_CD], [" \u2022 "], ["Cost "], ["100 Mana", C_MANA], [" \u2022 "], ["For "], ["20s", C_CD], [": "], ["+30/55/80", C_MAGIC], [" AP, Armor, Magic Resist and move speed"], [" \u2022 "], ["Regenerates "], ["15/20/25", C_HP], [" health and mana per second"], [" \u2022 "], ["Nearest ally gets "], ["30%", C_HP], [" of the buff; your magic damage applies "], ["40% Grievous Wounds", C_MAGIC]]], short: "Pop it as the fight starts near your carry, so the shared buff is not wasted." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" \u2022 "], ["المرور جنب بطل: "], ["+20% سرعة حركة", C_MS], [" لمدة "], ["ثانيتين", C_CD], [" \u2022 "], ["مرة واحدة لكل بطل كل "], ["10 ثوانٍ", C_CD]]], short: "مرّ بجانب الحلفاء والأعداء، فالسرعة المتسلسلة هي وسيلة هروبك ومطاردتك." },
              { stats: [[["الانتظار "], ["ثانية", C_CD], [" مفتاح تشغيل"], [" \u2022 "], ["التكلفة "], ["12 مانا في الثانية", C_MANA], [" \u2022 "], ["ضرر سحري كل ثانية "], ["20/28/36/44 +30% AP", C_MAGIC]]], short: "طوّرها أولًا. فعّلها أثناء مرورك بالموجة أو هروبك، وأغلقها بعدها لتوفير المانا." },
              { stats: [[["الانتظار "], ["14/13/12/11", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["60/70/80/90 مانا", C_MANA], [" \u2022 "], ["البركة تدوم "], ["3 ثوانٍ", C_CD], ["؛ ضرر سحري عند النزول "], ["50/70/90/110 +25% AP", C_MAGIC], [" \u2022 "], ["إبطاء "], ["35/40/45/50%", C_MS], [" وتأريض: لا توجد مهارات حركة داخلها"], [" \u2022 "], ["من ترميه فيها يُثبَّت مكانه"]]], short: "طوّرها أخيرًا. ضعها في مكان هبوط الهدف، أو عند مدخل الحفرة لإيقاف الاندفاعات." },
              { stats: [[["الانتظار "], ["13", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["80/95/110/125 مانا", C_MANA], [" \u2022 "], ["يندفع بدرعه ويدفع الأعداء في طريقه جانبًا، ثم يقذف الهدف خلف ظهرك"], [" \u2022 "], ["ضرر سحري "], ["40/60/80/100 +50% AP +5/6/7/8% من الصحة القصوى", C_MAGIC], [" \u2022 "], ["النزول في اللاصق بيربط "], ["1.25/1.5/1.75/2 ثانية", C_CD]]], short: "طوّرها ثانيًا. على عكس PC يساعدك الاندفاع على الوصول إلى الهدف، ولا يزال اتجاهك يحدد مكان الهبوط." },
              { stats: [[["الانتظار "], ["70/65/60", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["100 مانا", C_MANA], [" \u2022 "], ["لمدة "], ["20 ثانية", C_CD], [": "], ["+30/55/80", C_MAGIC], [" AP وArmor وMagic Resist وسرعة حركة"], [" \u2022 "], ["يجدّد "], ["15/20/25", C_HP], [" صحة ومانا كل ثانية"], [" \u2022 "], ["أقرب حليف يحصل على "], ["30%", C_HP], [" من التأثير؛ وضررك السحري بيطبق "], ["40% Grievous Wounds", C_MAGIC]]], short: "اشربها فور بدء القتال وأنت قريب من المهاجم الأساسي، حتى لا يضيع التأثير المشترك." }
            ]
        )


        : activeChamp.id.toLowerCase() === 'sion'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["On death: stasis "], ["1.5s", C_CD], [", revive at "], ["100%", C_HP], [" max health decaying fast"], [" • "], ["Attack speed fixed "], ["1.75", C_MS], [", "], ["100% life steal", C_HP], [" • "], ["Bonus physical on-hit "], ["10% of target max health", C_PHYS], [", capped "], ["75", C_PHYS], [" vs non-champions"], [" • "], ["Death Surge "], ["+67% move speed", C_MS], [" decaying over "], ["2.376s", C_CD], [" • "], ["Damage to structures "], ["40%", C_PHYS]]], short: "Die next to enemies or the turret; a corpse chasing nobody wastes the second life." },
              { stats: [[["Cooldown "], ["10/9/8/7/6s", C_CD], [" • "], ["Cost "], ["45 Mana", C_MANA], [" • "], ["Charge up to "], ["2s", C_CD], [", range "], ["500-850", C_CD], [" • "], ["Minimum physical damage "], ["30/45/60/75/90 +40/50/60/70/80% AD", C_PHYS], [" • "], ["Maximum physical damage "], ["90/155/220/285/350 +120/150/180/210/240% AD", C_PHYS], [" • "], ["Under "], ["1s", C_CD], [" charge: slow "], ["50%", C_MS], [" for "], ["0.25s", C_CD], [" • "], ["1s+", C_CD], [" charge: knock-up "], ["0.5-1s", C_CD], [" and stun "], ["1.25-2.25s", C_CD], [" • "], ["125%", C_PHYS], [" damage to monsters, "], ["60%", C_PHYS], [" to minions; interrupted charge cooldown "], ["2s", C_CD]]], short: "Max first. Charge from brush or fog; a quick guaranteed slam beats a wasted full charge." },
              { stats: [[["Cooldown "], ["15/14/13/12/11s", C_CD], [" • "], ["Cost "], ["75/80/85/90/95 Mana", C_MANA], [" • "], ["Passive after learning: "], ["+4 max health", C_HP], [" per kill, "], ["+15", C_HP], [" for large units and takedowns"], [" • "], ["Shield "], ["60/75/90/105/120 +40% AP +8/10/12/14/16% max health", C_HP], [" for "], ["6s", C_CD], [" • "], ["Recast after "], ["3s", C_CD], [": magic damage "], ["40/65/90/115/140 +40% AP +14% target max health", C_MAGIC], [", capped "], ["400", C_MAGIC], [" vs minions and monsters"], [" • "], ["Both casts work during your other abilities"]]], short: "Max second. Last-hit for permanent health; cast before going in so the detonation is ready." },
              { stats: [[["Cooldown "], ["12/11/10/9/8s", C_CD], [" • "], ["Cost "], ["35/40/45/50/55 Mana", C_MANA], [" • "], ["Range "], ["800", C_CD], [" • "], ["Magic damage "], ["65/100/135/170/205 +55% AP", C_MAGIC], [" • "], ["Slow "], ["40/45/50/55/60%", C_MS], [" for "], ["2.5s", C_CD], [", armor shred "], ["25%", C_ARMOR], [" for "], ["4s", C_CD], [" • "], ["Minion or non-epic monster knocked back up to "], ["1350", C_CD], [", passing the effects through"]]], short: "Max last. Fire it through a minion in their line, then charge Q while they are slowed." },
              { stats: [[["Cooldown "], ["140/100/60s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Charge up to "], ["8s", C_CD], [", crowd-control immune, steer with cursor, recast after "], ["0.4s", C_CD], [" • "], ["Minimum physical damage "], ["150/300/450 +40% bonus AD", C_PHYS], [" • "], ["Maximum physical damage "], ["450/900/1350 +120% bonus AD", C_PHYS], [" after "], ["3s", C_CD], [" of charging"], [" • "], ["Slam slow "], ["40/45/50%", C_MS], [" for "], ["3s", C_CD], ["; close enemies pulled in and stunned "], ["0.25-1.75s", C_CD], [" • "], ["Crashing into terrain stuns you for "], ["0.5s", C_CD]]], short: "Start from fog with distance and cast W during the charge; do not land alone far from your team." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["عند الموت: ثبات "], ["1.5 ثانية", C_CD], [" ورجوع بـ"], ["100%", C_HP], [" من الصحة القصوى تتناقص بسرعة"], [" • "], ["سرعة هجوم ثابتة "], ["1.75", C_MS], [" وامتصاص صحة "], ["100%", C_HP], [" • "], ["ضرر مادي إضافي مع الضربة "], ["10% من صحة الهدف القصوى", C_PHYS], [" بسقف "], ["75", C_PHYS], [" ضد غير الأبطال"], [" • "], ["Death Surge سرعة حركة "], ["+67%", C_MS], [" بتقل على "], ["2.376 ثانية", C_CD], [" • "], ["الضرر على الأبراج "], ["40%", C_PHYS]]], short: "مُت بجانب الأعداء أو البرج؛ فجثة لا تطارد أحدًا تضيّع الحياة الثانية." },
              { stats: [[["الانتظار "], ["10/9/8/7/6", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["45 مانا", C_MANA], [" • "], ["شحن حتى "], ["ثانيتين", C_CD], [" والمدى "], ["500-850", C_CD], [" • "], ["أقل ضرر مادي "], ["30/45/60/75/90 +40/50/60/70/80% AD", C_PHYS], [" • "], ["أكبر ضرر مادي "], ["90/155/220/285/350 +120/150/180/210/240% AD", C_PHYS], [" • "], ["شحن أقل من "], ["ثانية", C_CD], [": بطء "], ["50%", C_MS], [" لمدة "], ["0.25 ثانية", C_CD], [" • "], ["شحن "], ["ثانية أو أكثر", C_CD], [": رفع "], ["0.5-1 ثانية", C_CD], [" وصعق "], ["1.25-2.25 ثانية", C_CD], [" • "], ["ضرر "], ["125%", C_PHYS], [" على الوحوش و"], ["60%", C_PHYS], [" على الأتباع؛ وإذا انقطع الشحن يكون الانتظار "], ["ثانيتين", C_CD]]], short: "طوّرها أولًا. اشحن من عشب أو ضباب؛ فضربة سريعة مضمونة أفضل من شحن كامل يضيع." },
              { stats: [[["الانتظار "], ["15/14/13/12/11", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["75/80/85/90/95 مانا", C_MANA], [" • "], ["باسيف بعد التعلم: "], ["+4 صحة قصوى", C_HP], [" لكل قتلة و"], ["+15", C_HP], [" للوحدات الكبيرة والإطاحات"], [" • "], ["درع "], ["60/75/90/105/120 +40% AP +8/10/12/14/16% من الصحة القصوى", C_HP], [" لمدة "], ["6 ثوانٍ", C_CD], [" • "], ["إعادة بعد "], ["3 ثوانٍ", C_CD], [": ضرر سحري "], ["40/65/90/115/140 +40% AP +14% من صحة الهدف القصوى", C_MAGIC], [" بسقف "], ["400", C_MAGIC], [" على المينيونز والوحوش"], [" • "], ["كلا التفعيلين يعملان أثناء مهاراتك الأخرى"]]], short: "طوّرها ثانيًا. وجّه الضربة الأخيرة لاكتساب صحة دائمة، وفعّلها قبل الدخول ليكون الانفجار جاهزًا." },
              { stats: [[["الانتظار "], ["12/11/10/9/8", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["35/40/45/50/55 مانا", C_MANA], [" • "], ["المدى "], ["800", C_CD], [" • "], ["ضرر سحري "], ["65/100/135/170/205 +55% AP", C_MAGIC], [" • "], ["بطء "], ["40/45/50/55/60%", C_MS], [" لمدة "], ["2.5 ثانية", C_CD], [" وتقليل Armor "], ["25%", C_ARMOR], [" لمدة "], ["4 ثوانٍ", C_CD], [" • "], ["التابع أو الوحش غير الملحمي يطير حتى "], ["1350", C_CD], [" وينقل التأثير لمن خلفه"]]], short: "طوّرها أخيرًا. اضربها على تابع في خطهم ثم اشحن Q وهم مبطَّؤون." },
              { stats: [[["الانتظار "], ["140/100/60", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["اندفاع حتى "], ["8 ثوانٍ", C_CD], [" محصّن ضد التحكم وبتوجّه بالماوس، وإعادة بعد "], ["0.4 ثانية", C_CD], [" • "], ["أقل ضرر مادي "], ["150/300/450 +40% AD إضافي", C_PHYS], [" • "], ["أكبر ضرر مادي "], ["450/900/1350 +120% AD إضافي", C_PHYS], [" بعد "], ["3 ثوانٍ", C_CD], [" اندفاع"], [" • "], ["بطء الاصطدام "], ["40/45/50%", C_MS], [" لمدة "], ["3 ثوانٍ", C_CD], ["؛ والقريبين بيتسحبوا وبيتصعقوا "], ["0.25-1.75 ثانية", C_CD], [" • "], ["الاصطدام بحيطة بيصعقك "], ["0.5 ثانية", C_CD]]], short: "ابدأ من ضباب وبمسافة وفعّل W أثناء الاندفاع؛ متوصلش لوحدك بعيد عن فريقك." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["+5 max health", C_HP], [" per kill, "], ["+20", C_HP], [" for large units and takedowns"], [" • "], ["On death: fear "], ["1s", C_CD], [" and slow "], ["90%", C_MS], [" around you, revive with decaying health"], [" • "], ["Attack speed fixed "], ["1.75", C_MS], [", "], ["100% life steal", C_HP], [" • "], ["Bonus magic on-hit "], ["10% of target max health", C_MAGIC], [", capped "], ["75", C_MAGIC], [" vs monsters; "], ["50%", C_MAGIC], [" damage to structures"], [" • "], ["Death Surge "], ["+67% move speed", C_MS], [" decaying over "], ["2.38s", C_CD]]], short: "Unlike PC the health stacking is the passive itself; die next to enemies or the turret." },
              { stats: [[["Cooldown "], ["9/8/7/6s", C_CD], [" • "], ["Cost "], ["45 Mana", C_MANA], [" • "], ["Charge up to "], ["1.75s", C_CD], [", cannot be cancelled"], [" • "], ["Minimum physical damage "], ["50/75/100/125 +45/55/65/75% AD", C_PHYS], [" • "], ["Maximum physical damage "], ["100/185/270/355 +135/165/195/225% AD", C_PHYS], [" • "], ["Under "], ["0.75s", C_CD], [" charge: slow "], ["50%", C_MS], [" for "], ["0.25s", C_CD], [" • "], ["0.75s+", C_CD], [" charge: knock-up "], ["0.5-1s", C_CD], [" and stun "], ["1-2s", C_CD], [" • "], ["120%", C_PHYS], [" damage to monsters, "], ["60%", C_PHYS], [" to minions; interrupted charge cooldown "], ["2s", C_CD]]], short: "Max first. 0.75 seconds is enough for the knock-up; charge from brush or fog, not in the open." },
              { stats: [[["Cooldown "], ["14/13/12/11s", C_CD], [" • "], ["Cost "], ["65/70/75/80 Mana", C_MANA], [" • "], ["Shield "], ["75/100/125/150 +40% AP +10/12/14/16% max health", C_HP], [" for "], ["6s", C_CD], [" • "], ["Recast after "], ["2s", C_CD], [": magic damage "], ["60/90/120/150 +40% AP +10/11/12/13% target max health", C_MAGIC], [", capped "], ["400", C_MAGIC], [" vs minions and monsters"], [" • "], ["Both casts work during your other abilities"]]], short: "Max second. Cast before the trade; the recast opens after 2 seconds here, not 3 like PC." },
              { stats: [[["Cooldown "], ["11/10/9/8s", C_CD], [" • "], ["Cost "], ["35/40/45/50 Mana", C_MANA], [" • "], ["Magic damage "], ["75/120/165/210 +55% AP", C_MAGIC], [" • "], ["Slow "], ["50/55/60/65%", C_MS], [" for "], ["2.5s", C_CD], [", armor shred "], ["20%", C_ARMOR], [" for "], ["4s", C_CD], [" • "], ["Non-champion knocked back, passing the damage and effects through"]]], short: "Max last. Fire it through a minion in their line, then charge Skill 1 while they are slowed." },
              { stats: [[["Cooldown "], ["90/70/50s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Unlocks at "], ["5/9/13", C_CD], [", crowd-control immune, steer while charging, recast after "], ["0.4s", C_CD], [" • "], ["Minimum physical damage "], ["150/300/450 +40% bonus AD", C_PHYS], [" • "], ["Maximum physical damage "], ["400/800/1200 +80% bonus AD", C_PHYS], [" • "], ["Slam slows for "], ["3s", C_CD], ["; close enemies knocked up and stunned "], ["0.5-1.5s", C_CD], [" by charge time"], [" • "], ["Crashing into terrain stuns you for "], ["0.5s", C_CD]]], short: "Unlocks at level 5. Start from fog with distance; do not land alone far from your team." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["+5 صحة قصوى", C_HP], [" لكل قتلة و"], ["+20", C_HP], [" للوحدات الكبيرة والإطاحات"], [" • "], ["عند الموت: خوف "], ["ثانية", C_CD], [" وبطء "], ["90%", C_MS], [" حولك وعودة بصحة متناقصة"], [" • "], ["سرعة هجوم ثابتة "], ["1.75", C_MS], [" وامتصاص صحة "], ["100%", C_HP], [" • "], ["ضرر سحري إضافي مع الضربة "], ["10% من صحة الهدف القصوى", C_MAGIC], [" بسقف "], ["75", C_MAGIC], [" على الوحوش؛ وضرر "], ["50%", C_MAGIC], [" على الأبراج"], [" • "], ["Death Surge سرعة حركة "], ["+67%", C_MS], [" بتقل على "], ["2.38 ثانية", C_CD]]], short: "على عكس PC توجد زيادة الصحة في القدرة الكامنة نفسها؛ مُت بجانب الأعداء أو البرج." },
              { stats: [[["الانتظار "], ["9/8/7/6", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["45 مانا", C_MANA], [" • "], ["شحن حتى "], ["1.75 ثانية", C_CD], [" ولا يُلغى"], [" • "], ["أقل ضرر مادي "], ["50/75/100/125 +45/55/65/75% AD", C_PHYS], [" • "], ["أكبر ضرر مادي "], ["100/185/270/355 +135/165/195/225% AD", C_PHYS], [" • "], ["شحن أقل من "], ["0.75 ثانية", C_CD], [": بطء "], ["50%", C_MS], [" لمدة "], ["0.25 ثانية", C_CD], [" • "], ["شحن "], ["0.75 ثانية أو أكثر", C_CD], [": رفع "], ["0.5-1 ثانية", C_CD], [" وصعق "], ["1-2 ثانية", C_CD], [" • "], ["ضرر "], ["120%", C_PHYS], [" على الوحوش و"], ["60%", C_PHYS], [" على الأتباع؛ وإذا انقطع الشحن يكون الانتظار "], ["ثانيتين", C_CD]]], short: "طوّرها أولًا. 0.75 ثانية كافية للرفع؛ اشحن من عشب أو ضباب لا في العراء." },
              { stats: [[["الانتظار "], ["14/13/12/11", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["65/70/75/80 مانا", C_MANA], [" • "], ["درع "], ["75/100/125/150 +40% AP +10/12/14/16% من الصحة القصوى", C_HP], [" لمدة "], ["6 ثوانٍ", C_CD], [" • "], ["إعادة بعد "], ["ثانيتين", C_CD], [": ضرر سحري "], ["60/90/120/150 +40% AP +10/11/12/13% من صحة الهدف القصوى", C_MAGIC], [" بسقف "], ["400", C_MAGIC], [" على المينيونز والوحوش"], [" • "], ["كلا التفعيلين يعملان أثناء مهاراتك الأخرى"]]], short: "طوّرها ثانيًا. فعّلها قبل التبادل؛ إعادة التفعيل هنا بعد ثانيتين لا 3 مثل PC." },
              { stats: [[["الانتظار "], ["11/10/9/8", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["35/40/45/50 مانا", C_MANA], [" • "], ["ضرر سحري "], ["75/120/165/210 +55% AP", C_MAGIC], [" • "], ["بطء "], ["50/55/60/65%", C_MS], [" لمدة "], ["2.5 ثانية", C_CD], [" وتقليل Armor "], ["20%", C_ARMOR], [" لمدة "], ["4 ثوانٍ", C_CD], [" • "], ["غير الأبطال يُقذفون للأمام وينقلون الضرر والتأثير لمن خلفهم"]]], short: "طوّرها أخيرًا. اضربها على تابع في خطهم ثم اشحن المهارة 1 وهم مبطَّؤون." },
              { stats: [[["الانتظار "], ["90/70/50", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["يُفتح في "], ["5/9/13", C_CD], [" محصّن ضد التحكم وتوجّه أثناء الاندفاع، وإعادة بعد "], ["0.4 ثانية", C_CD], [" • "], ["أقل ضرر مادي "], ["150/300/450 +40% AD إضافي", C_PHYS], [" • "], ["أكبر ضرر مادي "], ["400/800/1200 +80% AD إضافي", C_PHYS], [" • "], ["الاصطدام بيبطئ "], ["3 ثوانٍ", C_CD], ["؛ والقريبين بيترفعوا وبيتصعقوا "], ["0.5-1.5 ثانية", C_CD], [" حسب الاندفاع"], [" • "], ["الاصطدام بتضاريس بيصعقك "], ["0.5 ثانية", C_CD]]], short: "يُفتح في المستوى 5. ابدأ من الضباب وعن مسافة؛ لا تصل بمفردك بعيدًا عن فريقك." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'sivir'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" \u2022 "], ["Damaging a champion: "], ["55/60/65/70/75", C_MS], [" bonus move speed by level, decaying over "], ["1.5s", C_CD], [", refreshing on each hit"]], [["Attack and step between shots; standing still wastes the speed"]]], short: "Your kiting tool: every champion hit refreshes the speed burst." },
              { stats: [[["Cooldown "], ["10/9.5/9/8.5/8s", C_CD], [" \u2022 "], ["Cost "], ["55/60/65/70/75 Mana", C_MANA], [" \u2022 "], ["Range "], ["1250", C_CD]], [["Physical damage "], ["60/85/110/135/160 +70% bonus AD +60% AP", C_PHYS], [" each way, up to "], ["+40%", C_PHYS], [" with crit chance"]], [["Damage falls with non-champion hits to "], ["40%", C_PHYS], [" minimum, resetting on the return"]]], short: "Max first. Aim from beside the wave and step sideways so the return connects." },
              { stats: [[["Cooldown "], ["12s", C_CD], [" \u2022 "], ["Cost "], ["60 Mana", C_MANA], [" \u2022 "], ["Duration "], ["4s", C_CD]], [["Bonus attack speed "], ["20/25/30/35/40%", C_MS], [", bounces up to "], ["8 times", C_CD], [" within "], ["500", C_CD]], [["Bounce physical damage "], ["40/42.5/45/47.5/50% AD", C_PHYS], [", critting if the first attack crits; "], ["65%", C_PHYS], [" vs minions, executing below "], ["15 health", C_HP]], [["Casting resets your attack timer if the buff is not active"]]], short: "Max second. Cast right after an attack and hit the nearest target." },
              { stats: [[["Cooldown "], ["24/22.5/21/19.5/18s", C_CD], [" \u2022 "], ["No cost"], [" \u2022 "], ["Shield "], ["1.5s", C_CD], [", blocks one hostile effect"]], [["On block: heal "], ["60/65/70/75/80% AD +50% AP", C_HP], [" after "], ["0.25s", C_CD], [" and passive speed triggers"]]], short: "Max last. Save it for the hook, stun or burst, never minor poke." },
              { stats: [[["Cooldown "], ["120/100/80s", C_CD], [" \u2022 "], ["Cost "], ["100 Mana", C_MANA], [" \u2022 "], ["Radius "], ["1000", C_CD]], [["Move speed "], ["20/25/30%", C_MS], [" for you and nearby allies, "], ["8/10/12s", C_CD]], [["Your attacks cut basic cooldowns by "], ["0.5s", C_CD], [" each; takedowns refresh the duration"]]], short: "Press it with your team beside you to engage or disengage together." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" \u2022 "], ["ضرر بطل: سرعة حركة إضافية "], ["55/60/65/70/75", C_MS], [" حسب المستوى بتقل على "], ["1.5 ثانية", C_CD], [" وتتجدد مع كل ضربة"]], [["اضرب وتحرّك خطوة بين الضربات؛ الوقوف ثابتًا يضيّع السرعة"]]], short: "أداة المناورة والضرب أثناء التراجع: كل ضربة على بطل تجدّد دفعة السرعة." },
              { stats: [[["الانتظار "], ["10/9.5/9/8.5/8", C_CD], [" ثوانٍ"], [" \u2022 "], ["التكلفة "], ["55/60/65/70/75 مانا", C_MANA], [" \u2022 "], ["المدى "], ["1250", C_CD]], [["ضرر مادي "], ["60/85/110/135/160 +70% AD إضافي +60% AP", C_PHYS], [" في الذهاب والعودة، ويزداد حتى "], ["+40%", C_PHYS], [" مع فرصة الكريت"]], [["الضرر يقل مع الوحدات غير الأبطال حتى "], ["40%", C_PHYS], [" وبيتصفر النقص في الرجوع"]]], short: "طوّرها أولًا. صوّب من جانب الموجة وتحرك جانبًا حتى تصيب العودة." },
              { stats: [[["الانتظار "], ["12 ثانية", C_CD], [" \u2022 "], ["التكلفة "], ["60 مانا", C_MANA], [" \u2022 "], ["المدة "], ["4 ثوانٍ", C_CD]], [["سرعة هجوم إضافية "], ["20/25/30/35/40%", C_MS], [" وارتداد حتى "], ["8 مرات", C_CD], [" في مدى "], ["500", C_CD]], [["ضرر ارتداد مادي "], ["40/42.5/45/47.5/50% AD", C_PHYS], [" ويُلحق ضربة حرجة إذا فعلت الضربة الأولى ذلك؛ و"], ["65%", C_PHYS], [" على الأتباع ويُعدم من صحته تحت "], ["15 صحة", C_HP]], [["التفعيل يصفّر مؤقت ضربتك إذا لم يكن التعزيز مفعّلًا"]]], short: "طوّرها ثانيًا. فعّلها بعد ضربة مباشرةً واضرب أقرب هدف." },
              { stats: [[["الانتظار "], ["24/22.5/21/19.5/18", C_CD], [" ثانية"], [" \u2022 "], ["دون تكلفة"], [" \u2022 "], ["درع "], ["1.5 ثانية", C_CD], [" بيصد تأثير عدائي واحد"]], [["إذا صدّ: علاج "], ["60/65/70/75/80% AD +50% AP", C_HP], [" بعد "], ["0.25 ثانية", C_CD], [" وتعمل سرعة القدرة الكامنة"]]], short: "طوّرها أخيرًا. احتفظ بها للخطاف أو الصعق أو الضرر الانفجاري لا للمضايقة عن بُعد." },
              { stats: [[["الانتظار "], ["120/100/80", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["100 مانا", C_MANA], [" \u2022 "], ["المدى "], ["1000", C_CD]], [["سرعة حركة "], ["20/25/30%", C_MS], [" ليك وللحلفاء القريبين لمدة "], ["8/10/12 ثانية", C_CD]], [["ضرباتك تقلّل انتظار مهاراتك الأساسية "], ["0.5 ثانية", C_CD], [" لكل ضربة؛ والإطاحات تجدّد المدة"]]], short: "اضغطها وفريقك بجانبك حتى تدخلوا القتال أو تنسحبوا معًا." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" \u2022 "], ["Damaging a champion: "], ["55-70", C_MS], [" bonus move speed by level, decaying over "], ["1.5s", C_CD], [", refreshing on each hit"]], [["Unlike PC it caps at 70, not 75; attack and step between shots"]]], short: "Your kiting tool: every champion hit refreshes the speed burst." },
              { stats: [[["Cooldown "], ["9/9/8/8s", C_CD], [" \u2022 "], ["Cost "], ["55/60/65/70 Mana", C_MANA]], [["Physical damage "], ["70/100/130/160 +70% bonus AD +60% AP", C_PHYS], [" each way, scaling with crit chance and crit damage at "], ["40%", C_PHYS]], [["75%", C_PHYS], [" damage to non-champions; attack speed shortens the cast"]]], short: "Max first. Step sideways after throwing so the return connects." },
              { stats: [[["Cooldown "], ["12s", C_CD], [" \u2022 "], ["Cost "], ["60 Mana", C_MANA], [" \u2022 "], ["Duration "], ["4s", C_CD]], [["Bonus attack speed "], ["25%", C_MS], [" flat, bounces to nearby enemies"]], [["Bounce physical damage "], ["37.5/40/42.5/45% AD", C_PHYS], [", critting if the first attack crits; "], ["70%", C_PHYS], [" vs minions"], ["Casting resets your attack timer"]]], short: "Max second. Cast right after an attack and hit the nearest target." },
              { stats: [[["Cooldown "], ["22/20/18/16s", C_CD], [" \u2022 "], ["Shield "], ["2s", C_CD], [", blocks one enemy ability"]], [["On block: heal "], ["65/70/75/80% AD +50% AP", C_HP], [" and passive speed triggers"], ["Blocking nothing refunds "], ["50%", C_CD], [" of the cooldown, unlike PC"]]], short: "Max last. Save it for the hook, stun or burst, never minor poke." },
              { stats: [[["Cooldown "], ["80/70/60s", C_CD], [" \u2022 "], ["Cost "], ["100 Mana", C_MANA], [" \u2022 "], ["Unlocks at "], ["5/9/13", C_CD]], [["Move speed "], ["15/20/25%", C_MS], [" for nearby allies, "], ["8/10/12s", C_CD], ["; basic cooldowns drop "], ["20/25/30%", C_CD]], [["Morale per champion hit, takedowns add "], ["2", C_CD], ["; each stack "], ["+2/2.5/3 AD", C_PHYS], [", at "], ["8 stacks", C_CD], [" duration refreshes"]]], short: "Unlocks at level 5. Keep hitting champions to refresh it with Morale." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" \u2022 "], ["ضرر بطل: سرعة حركة إضافية "], ["55-70", C_MS], [" حسب المستوى بتقل على "], ["1.5 ثانية", C_CD], [" وتتجدد مع كل ضربة"]], [["على عكس نسخة PC، حدّها الأقصى 70 لا 75؛ اضرب وتحرّك خطوةً بين الضربات"]]], short: "أداة المناورة والضرب أثناء التراجع: كل ضربة على بطل تجدّد دفعة السرعة." },
              { stats: [[["الانتظار "], ["9/9/8/8", C_CD], [" ثوانٍ"], [" \u2022 "], ["التكلفة "], ["55/60/65/70 مانا", C_MANA]], [["ضرر مادي "], ["70/100/130/160 +70% AD إضافي +60% AP", C_PHYS], [" في الذهاب والعودة، ويزيد مع فرصة الضربة الحرجة وضررها بنسبة "], ["40%", C_PHYS]], [["ضرر "], ["75%", C_PHYS], [" على غير الأبطال؛ وسرعة هجومك تقصّر زمن الرمي"]]], short: "طوّرها أولًا. تحرّك جانبًا بعد الرمي حتى تصيب الضربة العائدة." },
              { stats: [[["الانتظار "], ["12 ثانية", C_CD], [" \u2022 "], ["التكلفة "], ["60 مانا", C_MANA], [" \u2022 "], ["المدة "], ["4 ثوانٍ", C_CD]], [["سرعة هجوم إضافية "], ["25%", C_MS], [" ثابتة وارتداد على أهداف قريبة"]], [["ضرر ارتداد مادي "], ["37.5/40/42.5/45% AD", C_PHYS], [" ويُلحق ضربة حرجة إذا فعلت الضربة الأولى ذلك؛ و"], ["70%", C_PHYS], [" على المينيونز"], ["التفعيل بيصفّر مؤقت ضربتك"]]], short: "طوّرها ثانيًا. فعّلها بعد ضربة مباشرةً واضرب أقرب هدف." },
              { stats: [[["الانتظار "], ["22/20/18/16", C_CD], [" ثانية"], [" \u2022 "], ["درع "], ["ثانيتين", C_CD], [" بيصد مهارة عدو واحدة"]], [["إذا صدّ: علاج "], ["65/70/75/80% AD +50% AP", C_HP], [" وتعمل سرعة القدرة الكامنة"], ["إذا لم يصدّ، يُعيد "], ["50%", C_CD], [" من الانتظار، عكس PC"]]], short: "طوّرها أخيرًا. احتفظ بها للخطاف أو الصعق أو الضرر الانفجاري لا للمضايقة عن بُعد." },
              { stats: [[["الانتظار "], ["80/70/60", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["100 مانا", C_MANA], [" \u2022 "], ["يُفتح في "], ["5/9/13", C_CD]], [["سرعة حركة "], ["15/20/25%", C_MS], [" للحلفاء القريبين لمدة "], ["8/10/12 ثانية", C_CD], ["؛ ويقلّ انتظار مهاراتك "], ["20/25/30%", C_CD]], [["حماس مع كل ضربة بطل والإطاحة بـ"], ["تكديسين", C_CD], ["؛ كل تكديس "], ["+2/2.5/3 AD", C_PHYS], [" وعند "], ["8 تكديسات", C_CD], [" تتجدّد المدة"]]], short: "يُفتح عند المستوى 5. واصل ضرب الأبطال حتى تجدّده بالحماس." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'smolder'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" \u2022 "], ["Stack on champion ability hits and Q kills"], [" \u2022 "], ["Tiers "], ["25 / 125 / 225 stacks", C_CD]], [["Bonus magic damage: Q "], ["25-60% of stacks", C_MAGIC], [" by crit chance, W explosion "], ["55% of stacks", C_MAGIC], [", each E bolt "], ["8-14% of stacks", C_MAGIC]]], short: "Every early stack matters all game; never lose a wave for a losing trade." },
              { stats: [[["Cooldown "], ["5.5/5/4.5/4/3.5s", C_CD], [" \u2022 "], ["Cost "], ["25 Mana", C_MANA], [" \u2022 "], ["Range "], ["550", C_CD]], [["Physical damage "], ["60/70/80/90/100 +130% bonus AD", C_PHYS], [", increased by crit chance; kill refunds "], ["15 Mana", C_MANA]], [["25 stacks: explosion around target; 125: bolts behind at "], ["50% damage", C_PHYS], ["; 225: burn "], ["3s", C_CD], [" true damage and execute below "], ["6.5% max health", C_MAGIC]]], short: "Max first. Last-hit minions with it all lane." },
              { stats: [[["Cooldown "], ["14/13/12/11/10s", C_CD], [" \u2022 "], ["Cost "], ["50/55/60/65/70 Mana", C_MANA], [" \u2022 "], ["Range "], ["1500", C_CD]], [["Physical damage "], ["60/70/80/90/100 +60% bonus AD", C_PHYS], [", slow "], ["35%", C_MS], [" for "], ["1.5s", C_CD]], [["Champion hit explosion "], ["25/50/75/100/125 +50% bonus AD +80% AP", C_PHYS], [" plus stack magic damage"]]], short: "Max second. Poke and stack from max range before fights." },
              { stats: [[["Cooldown "], ["24/22/20/18/16s", C_CD], [" \u2022 "], ["Cost "], ["65 Mana", C_MANA], [" \u2022 "], ["Flight "], ["1.25s", C_CD], [" over terrain"]], [["Move speed "], ["+75%", C_MS], ["; up to "], ["5 bolts", C_CD], [" (+1 per 100 stacks) at the most wounded enemy, champions first"]], [["Physical damage per bolt "], ["10/15/20/25/30 +30% AD", C_PHYS], ["; casting or immobilize ends flight"]]], short: "Max last. Save it to escape over walls, never to engage." },
              { stats: [[["Cooldown "], ["120/110/100s", C_CD], [" \u2022 "], ["Cost "], ["100 Mana", C_MANA]], [["Physical damage "], ["150/250/350 +100% bonus AD +100% AP", C_PHYS], ["; center "], ["+50% damage", C_PHYS], [" and "], ["40% slow", C_MS], [" for "], ["2s", C_CD]], [["Heal if fire touches you "], ["100/175/250 +75% bonus AD +75% AP", C_HP], ["; center standing not required"]]], short: "Cast across clumps or when low so the flames pass over you." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" \u2022 "], ["تكديسة مع كل ضربة مهارة على بطل وقتل بـ Q"], [" \u2022 "], ["العتبات "], ["25 / 125 / 225 تكديسة", C_CD]], [["ضرر سحري إضافي: Q بنسبة "], ["25-60% من التكديسات", C_MAGIC], [" حسب الكريت، وانفجار W بنسبة "], ["55% من التكديسات", C_MAGIC], ["، وكل قذيفة E بنسبة "], ["8-14% من التكديسات", C_MAGIC]]], short: "كل تكديسة مبكرة تصنع فارقًا طوال المباراة؛ لا تخسر موجةً من أجل تبادل خاسر." },
              { stats: [[["الانتظار "], ["5.5/5/4.5/4/3.5", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["25 مانا", C_MANA], [" \u2022 "], ["المدى "], ["550", C_CD]], [["ضرر مادي "], ["60/70/80/90/100 +130% AD إضافي", C_PHYS], [" ويزيد مع الضربة الحرجة؛ والقتل يُعيد "], ["15 مانا", C_MANA]], [["عند 25 تكديسة انفجار حوالين الهدف؛ 125 قذائف وراه بضرر "], ["50%", C_PHYS], ["؛ 225 حرق "], ["3 ثوانٍ", C_CD], [" بضرر حقيقي وإعدام تحت "], ["6.5% من الصحة القصوى", C_MAGIC]]], short: "طوّرها أولًا. أجهز بها على الأتباع طوال المسار." },
              { stats: [[["الانتظار "], ["14/13/12/11/10", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["50/55/60/65/70 مانا", C_MANA], [" \u2022 "], ["المدى "], ["1500", C_CD]], [["ضرر مادي "], ["60/70/80/90/100 +60% AD إضافي", C_PHYS], [" وتباطؤ "], ["35%", C_MS], [" لمدة "], ["1.5 ثانية", C_CD]], [["انفجار إصابة البطل "], ["25/50/75/100/125 +50% AD إضافي +80% AP", C_PHYS], [" زائد ضرر سحري من التكديسات"]]], short: "طوّرها ثانيًا. ناوش وكدّس من أقصى مدى قبل القتال." },
              { stats: [[["الانتظار "], ["24/22/20/18/16", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["65 مانا", C_MANA], [" \u2022 "], ["طيران "], ["1.25 ثانية", C_CD], [" فوق التضاريس"]], [["سرعة حركة "], ["+75%", C_MS], ["؛ حتى "], ["5 قذائف", C_CD], [" (+1 كل 100 تكديسة) على أقرب عدو مجروح والأبطال أولًا"]], [["ضرر مادي لكل قذيفة "], ["10/15/20/25/30 +30% AD", C_PHYS], ["؛ الإلقاء أو التثبيت يوقف الطيران"]]], short: "طوّرها أخيرًا. احفظها للهروب فوق الجدار لا للدخول." },
              { stats: [[["الانتظار "], ["120/110/100", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["100 مانا", C_MANA]], [["ضرر مادي "], ["150/250/350 +100% AD إضافي +100% AP", C_PHYS], ["؛ المركز ضرر زيادة "], ["50%", C_PHYS], [" وتباطؤ "], ["40%", C_MS], [" لمدة "], ["ثانيتين", C_CD]], [["علاج إذا لمستك النار "], ["100/175/250 +75% AD إضافي +75% AP", C_HP], ["؛ لا يلزم أن تقف في المركز"]]], short: "أطلقها على التجمع أو وأنت منخفض الصحة بحيث تمرّ النار عليك." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" \u2022 "], ["Stack on champion ability hits and Skill 1 kills"], [" \u2022 "], ["Tiers "], ["25 / 100 / 175 stacks", C_CD]], [["Bonus magic damage: Skill 1 "], ["0.3 per stack", C_MAGIC], [", Skill 2 explosion "], ["0.55 per stack", C_MAGIC], [", each Skill 3 bolt "], ["0.12 per stack", C_MAGIC], [" and an extra bolt every "], ["65 stacks", C_CD]]], short: "Every early stack matters; tiers finish sooner than PC." },
              { stats: [[["Cooldown "], ["5.5/5/4.5/4s", C_CD], [" \u2022 "], ["Cost "], ["30 Mana", C_MANA]], [["Physical damage "], ["45/80/115/150 +110% bonus AD", C_PHYS], [" plus stack magic damage, scaling with crit; kill refunds mana once per cast"]], [["25 stacks: spreads around target; 100: two explosions behind at "], ["50% damage", C_PHYS], ["; 175: burn "], ["3s", C_CD], [" true damage and execute below "], ["6.5% max health", C_MAGIC]]], short: "Max first. Last-hit minions with it all lane." },
              { stats: [[["Cooldown "], ["13/12/11/10s", C_CD], [" \u2022 "], ["Cost "], ["50/55/60/65 Mana", C_MANA]], [["Physical damage "], ["65/85/105/125 +60% bonus AD", C_PHYS], [", slow "], ["35%", C_MS], [" for "], ["1.5s", C_CD]], [["Champion hit explosion "], ["10/35/60/85 +55% bonus AD +80% AP", C_PHYS], [" plus stack magic damage; stack per champion hit"]]], short: "Max second. It passes through minions; poke the champion behind them." },
              { stats: [[["Cooldown "], ["22/19/16/13s", C_CD], [" \u2022 "], ["Cost "], ["65 Mana", C_MANA], [" \u2022 "], ["Flight "], ["1.25s", C_CD], [" over terrain"]], [["Move speed "], ["+75%", C_MS], [" and wider vision; "], ["5 bolts", C_CD], [" (+1 per 65 stacks) at the lowest-health enemy, champions first"]], [["Physical damage per bolt "], ["15/20/25/30 +30% AD", C_PHYS], [" plus stack magic damage"]]], short: "Max last. Save it to escape over walls, never to engage." },
              { stats: [[["Cooldown "], ["80/70/60s", C_CD], [" \u2022 "], ["Cost "], ["100 Mana", C_MANA], [" \u2022 "], ["Unlocks at "], ["5/9/13", C_CD]], [["Physical damage "], ["200/300/400 +110% bonus AD +100% AP", C_PHYS], ["; center "], ["300/450/600 +165% bonus AD +150% AP", C_PHYS], [" and "], ["40% slow", C_MS], [" for "], ["2s", C_CD]], [["Heal while inside the fire "], ["100/135/170 +50% bonus AD +75% AP", C_HP]]], short: "Unlocks at level 5. Cast on clumps and stand inside when low." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" \u2022 "], ["تكديسة مع كل ضربة مهارة على بطل وقتل بالمهارة 1"], [" \u2022 "], ["العتبات "], ["25 / 100 / 175 تكديسة", C_CD]], [["ضرر سحري إضافي: المهارة 1 بنسبة "], ["0.3 عن كل تكديسة", C_MAGIC], ["، وانفجار المهارة 2 بنسبة "], ["0.55 عن كل تكديسة", C_MAGIC], ["، وكل قذيفة مهارة 3 بنسبة "], ["0.12 عن كل تكديسة", C_MAGIC], [" وقذيفة إضافية كل "], ["65 تكديسة", C_CD]]], short: "كل تكديسة مبكرة تصنع فارقًا؛ وتكتمل العتبات أسرع من نسخة PC." },
              { stats: [[["الانتظار "], ["5.5/5/4.5/4", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["30 مانا", C_MANA]], [["ضرر مادي "], ["45/80/115/150 +110% AD إضافي", C_PHYS], [" إضافةً إلى ضرر سحري من التكديسات ويزيد مع الضربة الحرجة؛ والقتل يُعيد مانا مرةً واحدةً لكل إلقاء"]], [["عند 25 تكديسة الضرر بينتشر حوالين الهدف؛ 100 انفجارين وراه بضرر "], ["50%", C_PHYS], ["؛ 175 حرق "], ["3 ثوانٍ", C_CD], [" بضرر حقيقي وإعدام تحت "], ["6.5% من الصحة القصوى", C_MAGIC]]], short: "طوّرها أولًا. أجهز بها على الأتباع طوال المسار." },
              { stats: [[["الانتظار "], ["13/12/11/10", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["50/55/60/65 مانا", C_MANA]], [["ضرر مادي "], ["65/85/105/125 +60% AD إضافي", C_PHYS], [" وتباطؤ "], ["35%", C_MS], [" لمدة "], ["1.5 ثانية", C_CD]], [["انفجار إصابة البطل "], ["10/35/60/85 +55% AD إضافي +80% AP", C_PHYS], [" زائد ضرر سحري من التكديسات؛ تكديسة عن كل بطل تصيبه"]]], short: "طوّرها ثانيًا. تخترق الأتباع، فأصِب البطل الذي خلفهم." },
              { stats: [[["الانتظار "], ["22/19/16/13", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["65 مانا", C_MANA], [" \u2022 "], ["طيران "], ["1.25 ثانية", C_CD], [" فوق التضاريس"]], [["سرعة حركة "], ["+75%", C_MS], [" ورؤية أوسع؛ "], ["5 قذائف", C_CD], [" (+1 كل 65 تكديسة) على أقل عدو صحة والأبطال أولًا"]], [["ضرر مادي لكل قذيفة "], ["15/20/25/30 +30% AD", C_PHYS], [" زائد ضرر سحري من التكديسات"]]], short: "طوّرها أخيرًا. احفظها للهروب فوق الجدار لا للدخول." },
              { stats: [[["الانتظار "], ["80/70/60", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["100 مانا", C_MANA], [" \u2022 "], ["يُفتح في "], ["5/9/13", C_CD]], [["ضرر مادي "], ["200/300/400 +110% AD إضافي +100% AP", C_PHYS], ["؛ المركز "], ["300/450/600 +165% AD إضافي +150% AP", C_PHYS], [" وتباطؤ "], ["40%", C_MS], [" لمدة "], ["ثانيتين", C_CD]], [["علاج وأنت داخل النار "], ["100/135/170 +50% AD إضافي +75% AP", C_HP]]], short: "يُفتح عند المستوى 5. أطلقه على التجمع وقِف داخل النار إذا كانت صحتك منخفضة." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'soraka'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Move speed "], ["90%", C_MS], [" toward ally below "], ["40% health", C_HP], [" within "], ["2500", C_CD]]], short: "Run to the save, then stop behind your carry; speed is not a dash." },
              { stats: [[["Cooldown "], ["8 / 7 / 6 / 5 / 4s", C_CD], [" • "], ["Cost "], ["45 / 50 / 55 / 60 / 65 Mana", C_MANA], [" • "], ["Range "], ["810", C_CD]], [["Magic damage "], ["85 / 120 / 155 / 190 / 225 +35% AP", C_MAGIC], ["; slow "], ["30%", C_MS], [" for "], ["1.5s", C_CD]], [["Champion hit: Rejuvenation heal "], ["60 / 75 / 90 / 105 / 120 +30% AP", C_HP], [" over "], ["2.5s", C_CD], ["; move speed "], ["20 / 22.5 / 25 / 27.5 / 30%", C_MS]]], short: "Max second. Land it on a champion before every important heal." },
              { stats: [[["Cooldown "], ["6 / 5 / 4 / 3 / 2s", C_CD], [" • "], ["Cost "], ["40 / 45 / 50 / 55 / 60 Mana", C_MANA], [" + "], ["10% max health", C_HP], [" • "], ["Range "], ["550", C_CD]], [["Heal ally "], ["90 / 110 / 130 / 150 / 170 +50% AP", C_HP]], [["With Rejuvenation: health cost "], ["-80 / 85 / 90 / 95 / 100%", C_HP], [" and ally gains Rejuvenation; cannot cast below "], ["5% health", C_HP]]], short: "Max first. Never repeat it without Q unless the ally is dying." },
              { stats: [[["Cooldown "], ["20 / 19 / 18 / 17 / 16s", C_CD], [" • "], ["Cost "], ["70 / 75 / 80 / 85 / 90 Mana", C_MANA], [" • "], ["Range "], ["925", C_CD]], [["Silence "], ["1.5s", C_CD], ["; magic damage "], ["70 / 95 / 120 / 145 / 170 +40% AP", C_MAGIC], [" twice, total "], ["140 / 190 / 240 / 290 / 340 +80% AP", C_MAGIC]], [["Root if still inside "], ["1 / 1.25 / 1.5 / 1.75 / 2s", C_CD]]], short: "Max last. Hold it for the diver, channel or corridor." },
              { stats: [[["Cooldown "], ["150 / 135 / 120s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Global"], [" • "], ["Unlocks "], ["6 / 11 / 16", C_CD]], [["Heal all allies "], ["150 / 250 / 350 +50% AP", C_HP], ["; below "], ["40% health", C_HP], [" heal "], ["225 / 375 / 525 +75% AP", C_HP]]], short: "Watch the map and cast before the lethal hit lands." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["سرعة حركة "], ["90%", C_MS], [" باتجاه حليف تحت "], ["40% صحة", C_HP], [" في مدى "], ["2500", C_CD]]], short: "اركض للإنقاذ وقِف خلف الكاري؛ فهذه السرعة ليست اندفاعة." },
              { stats: [[["الانتظار "], ["8 / 7 / 6 / 5 / 4", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["45 / 50 / 55 / 60 / 65 مانا", C_MANA], [" • "], ["المدى "], ["810", C_CD]], [["ضرر سحري "], ["85 / 120 / 155 / 190 / 225 +35% AP", C_MAGIC], [" وتباطؤ "], ["30%", C_MS], [" لمدة "], ["1.5 ثانية", C_CD]], [["إصابة بطل: علاج Rejuvenation "], ["60 / 75 / 90 / 105 / 120 +30% AP", C_HP], [" على "], ["2.5 ثانية", C_CD], [" وسرعة حركة "], ["20 / 22.5 / 25 / 27.5 / 30%", C_MS]]], short: "طوّرها ثانيًا. أصِب بها بطلًا قبل كل علاج مهم." },
              { stats: [[["الانتظار "], ["6 / 5 / 4 / 3 / 2", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["40 / 45 / 50 / 55 / 60 مانا", C_MANA], [" + "], ["10% من الصحة القصوى", C_HP], [" • "], ["المدى "], ["550", C_CD]], [["علاج حليف "], ["90 / 110 / 130 / 150 / 170 +50% AP", C_HP]], [["مع Rejuvenation: تكلفة الصحة "], ["-80 / 85 / 90 / 95 / 100%", C_HP], [" ويحصل الحليف على Rejuvenation؛ ولا يمكن الإلقاء تحت "], ["5% صحة", C_HP]]], short: "طوّرها أولًا. لا تكررها دون Q إلا إذا كان الحليف سيموت." },
              { stats: [[["الانتظار "], ["20 / 19 / 18 / 17 / 16", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["70 / 75 / 80 / 85 / 90 مانا", C_MANA], [" • "], ["المدى "], ["925", C_CD]], [["صمت "], ["1.5 ثانية", C_CD], [" وضرر سحري "], ["70 / 95 / 120 / 145 / 170 +40% AP", C_MAGIC], [" مرتين، المجموع "], ["140 / 190 / 240 / 290 / 340 +80% AP", C_MAGIC]], [["روت للي يفضل جوه "], ["1 / 1.25 / 1.5 / 1.75 / 2 ثانية", C_CD]]], short: "طوّرها أخيرًا. احفظها للقاتل أو التوجيه أو الممر." },
              { stats: [[["الانتظار "], ["150 / 135 / 120", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["عالمي"], [" • "], ["يُفتح "], ["6 / 11 / 16", C_CD]], [["علاج كل الحلفاء "], ["150 / 250 / 350 +50% AP", C_HP], [" وتحت "], ["40% صحة", C_HP], [" العلاج "], ["225 / 375 / 525 +75% AP", C_HP]]], short: "راقب الخريطة واضربه قبل الضربة القاتلة." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Move speed "], ["100%", C_MS], [" toward ally below "], ["35% health", C_HP]]], short: "Run to the save, then stop behind your carry; speed is not a dash." },
              { stats: [[["Cooldown "], ["7 / 6 / 5 / 4s", C_CD], [" • "], ["Cost "], ["45 / 50 / 55 / 60 Mana", C_MANA]], [["Magic damage "], ["60 / 110 / 160 / 210 +40% AP", C_MAGIC], ["; slow "], ["30%", C_MS], [" for "], ["2s", C_CD]], [["Champion hit: Rejuvenation heal "], ["60 / 90 / 120 / 150 +45% AP", C_HP], [" over "], ["2.5s", C_CD], ["; Skill 2 cooldown "], ["-2s", C_CD], ["; after "], ["3 heals", C_CD], [" next star "], ["140% damage", C_MAGIC], [" and bigger"]]], short: "Max second. Land it on a champion before healing." },
              { stats: [[["Cooldown "], ["7 / 6 / 5 / 4s", C_CD], [" • "], ["Cost "], ["55 / 60 / 65 / 70 Mana", C_MANA], [" • "], ["No health cost", C_HP]], [["Heal ally "], ["50 / 80 / 110 / 140 +55% AP", C_HP], ["; excess becomes shield capped "], ["50 / 85 / 120 / 155", C_HP]], [["No Rejuvenation transfer, unlike PC"]]], short: "Max first. Full-health heal before a fight becomes a shield." },
              { stats: [[["Cooldown "], ["20 / 18 / 16 / 14s", C_CD], [" • "], ["Cost "], ["70 Mana", C_MANA]], [["Silence zone "], ["1.5s", C_CD], ["; magic damage "], ["70 / 120 / 170 / 220 +40% AP", C_MAGIC], [" twice"]], [["Root if still inside "], ["1.25 / 1.5 / 1.75 / 2s", C_CD]]], short: "Max last. Hold it for the diver, channel or corridor." },
              { stats: [[["Cooldown "], ["85 / 80 / 75s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Global"], [" • "], ["Unlocks "], ["5 / 9 / 13", C_CD]], [["Heal all allies "], ["130 / 200 / 270 +45% AP", C_HP], ["; "], ["50% more", C_HP], [" below "], ["35% health", C_HP]]], short: "Watch the map and cast before the lethal hit lands." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["سرعة حركة "], ["100%", C_MS], [" باتجاه حليف تحت "], ["35% صحة", C_HP]]], short: "اركض للإنقاذ وقِف خلف الكاري؛ فهذه السرعة ليست اندفاعة." },
              { stats: [[["الانتظار "], ["7 / 6 / 5 / 4", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["45 / 50 / 55 / 60 مانا", C_MANA]], [["ضرر سحري "], ["60 / 110 / 160 / 210 +40% AP", C_MAGIC], [" وتباطؤ "], ["30%", C_MS], [" لمدة "], ["ثانيتين", C_CD]], [["إصابة بطل: علاج Rejuvenation "], ["60 / 90 / 120 / 150 +45% AP", C_HP], [" على "], ["2.5 ثانية", C_CD], [" وانتظار المهارة 2 "], ["-2 ثانية", C_CD], [" وبعد "], ["3 علاجات", C_CD], [" النجمة التالية "], ["140% ضرر", C_MAGIC], [" وأكبر"]]], short: "طوّرها ثانيًا. أصِب بها بطلًا قبل العلاج." },
              { stats: [[["الانتظار "], ["7 / 6 / 5 / 4", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["55 / 60 / 65 / 70 مانا", C_MANA], [" • "], ["دون خصم من الصحة", C_HP]], [["علاج حليف "], ["50 / 80 / 110 / 140 +55% AP", C_HP], [" والزائد درع بسقف "], ["50 / 85 / 120 / 155", C_HP]], [["لا يوجد نقل لتأثير Rejuvenation، على عكس نسخة PC"]]], short: "طوّرها أولًا. علاج الحليف الممتلئ الصحة قبل الاشتباك يتحوّل إلى درع." },
              { stats: [[["الانتظار "], ["20 / 18 / 16 / 14", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["70 مانا", C_MANA]], [["منطقة صمت "], ["1.5 ثانية", C_CD], [" وضرر سحري "], ["70 / 120 / 170 / 220 +40% AP", C_MAGIC], [" مرتين"]], [["روت للي يفضل جوه "], ["1.25 / 1.5 / 1.75 / 2 ثانية", C_CD]]], short: "طوّرها أخيرًا. احفظها للقاتل أو التوجيه أو الممر." },
              { stats: [[["الانتظار "], ["85 / 80 / 75", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["عالمي"], [" • "], ["يُفتح "], ["5 / 9 / 13", C_CD]], [["علاج كل الحلفاء "], ["130 / 200 / 270 +45% AP", C_HP], [" وزيادة "], ["50%", C_HP], [" تحت "], ["35% صحة", C_HP]]], short: "راقب الخريطة واضربه قبل الضربة القاتلة." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'sylas'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["3 charges, "], ["4s", C_CD], [", attack speed "], ["+125%", C_MS]], [["Primary magic damage "], ["130% AD +30% AP", C_MAGIC], ["; around "], ["40% AD +20% AP", C_MAGIC]], [["Monsters "], ["115% damage", C_MAGIC], ["; attack between every ability"]]], short: "Spend each charge; never sit on 3 wasted charges." },
              { stats: [[["Cooldown "], ["10 / 9 / 8 / 7 / 6s", C_CD], [" • "], ["Cost "], ["55 Mana", C_MANA], [" • "], ["Range "], ["775", C_CD]], [["Magic damage "], ["40 / 60 / 80 / 100 / 120 +40% AP", C_MAGIC], ["; slow "], ["15 / 20 / 25 / 30 / 35%", C_MS], [" for "], ["1.5s", C_CD]], [["Explosion after "], ["0.6s", C_CD], [": "], ["60 / 115 / 170 / 225 / 280 +80% AP", C_MAGIC], ["; minions "], ["40%", C_MAGIC]]], short: "Max last. Aim the crossing where they will be." },
              { stats: [[["Cooldown "], ["12 / 10.5 / 9 / 7.5 / 6s", C_CD], [" • "], ["Cost "], ["50 / 60 / 70 / 80 / 90 Mana", C_MANA], [" • "], ["Range "], ["400", C_CD]], [["Magic damage "], ["75 / 110 / 145 / 180 / 215 +60% AP", C_MAGIC]], [["Champion heal "], ["20 / 40 / 60 / 80 / 100 +30% AP +5% bonus health", C_HP], [", up to double "], ["40 / 80 / 120 / 160 / 200 +60% AP +10% bonus health", C_HP]]], short: "Max first. Hold it low for the double heal." },
              { stats: [[["Cooldown "], ["13 / 12 / 11 / 10 / 9s", C_CD], [" • "], ["Cost "], ["65 Mana", C_MANA], [" • "], ["Dash "], ["400", C_CD], [" • "], ["Recast "], ["3.5s", C_CD]], [["Recast magic damage "], ["80 / 130 / 180 / 230 / 280 +80% AP", C_MAGIC], [" to first enemy hit"]], [["Stun "], ["0.5s", C_CD], [" then knock up "], ["0.5s", C_CD], [" on arrival"]]], short: "Max second. Open a minion-free line first." },
              { stats: [[["Cooldown "], ["80 / 55 / 30s", C_CD], [" • "], ["Cost "], ["75 Mana", C_MANA], [" • "], ["Range "], ["950", C_CD], [" • "], ["Unlocks "], ["6 / 11 / 16", C_CD]], [["Hold stolen ultimate "], ["90s", C_CD], ["; cast free at your rank and stats, AD ratios become AP"]], [["Same champion lockout "], ["200%", C_CD], [" of their cooldown, minimum "], ["40s", C_CD]]], short: "Steal before the fight what your team needs." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["3 شحنات لمدة "], ["4 ثوانٍ", C_CD], [" وسرعة هجوم "], ["+125%", C_MS]], [["ضرر الهدف السحري "], ["130% AD +30% AP", C_MAGIC], [" وحوله "], ["40% AD +20% AP", C_MAGIC]], [["الوحوش "], ["115% ضرر", C_MAGIC], ["؛ وجّه ضربةً بين كل مهارة وأخرى"]]], short: "اصرف كل شحنة ومتخزنش 3 على الفاضي." },
              { stats: [[["الانتظار "], ["10 / 9 / 8 / 7 / 6", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["55 مانا", C_MANA], [" • "], ["المدى "], ["775", C_CD]], [["ضرر سحري "], ["40 / 60 / 80 / 100 / 120 +40% AP", C_MAGIC], [" وتباطؤ "], ["15 / 20 / 25 / 30 / 35%", C_MS], [" لمدة "], ["1.5 ثانية", C_CD]], [["انفجار بعد "], ["0.6 ثانية", C_CD], [": "], ["60 / 115 / 170 / 225 / 280 +80% AP", C_MAGIC], [" والمينيونز "], ["40%", C_MAGIC]]], short: "طوّرها أخيرًا. صوّب نقطة التقاطع نحو موقعه التالي." },
              { stats: [[["الانتظار "], ["12 / 10.5 / 9 / 7.5 / 6", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 60 / 70 / 80 / 90 مانا", C_MANA], [" • "], ["المدى "], ["400", C_CD]], [["ضرر سحري "], ["75 / 110 / 145 / 180 / 215 +60% AP", C_MAGIC]], [["علاج ضد بطل "], ["20 / 40 / 60 / 80 / 100 +30% AP +5% صحة إضافية", C_HP], [" حتى الضعف "], ["40 / 80 / 120 / 160 / 200 +60% AP +10% صحة إضافية", C_HP]]], short: "طوّرها أولًا. احفظها وأنت منخفض الصحة للحصول على العلاج المضاعف." },
              { stats: [[["الانتظار "], ["13 / 12 / 11 / 10 / 9", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["65 مانا", C_MANA], [" • "], ["اندفاعة "], ["400", C_CD], [" • "], ["إعادة "], ["3.5 ثانية", C_CD]], [["ضرر إعادة الإلقاء السحري "], ["80 / 130 / 180 / 230 / 280 +80% AP", C_MAGIC], [" لأول عدو تصيبه"]], [["صعق "], ["0.5 ثانية", C_CD], [" ثم رفع "], ["0.5 ثانية", C_CD], [" عند الوصول"]]], short: "طوّرها ثانيًا. افتح خطًا خاليًا من الأتباع أولًا." },
              { stats: [[["الانتظار "], ["80 / 55 / 30", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["75 مانا", C_MANA], [" • "], ["المدى "], ["950", C_CD], [" • "], ["يُفتح "], ["6 / 11 / 16", C_CD]], [["الألتميت المسروقة تبقى "], ["90 ثانية", C_CD], [" وتنفّذها مجانًا برتبتك وقوتك، وتتحوّل نسب AD إلى AP"]], [["نفس البطل مقفول "], ["200%", C_CD], [" من انتظار ألتميته وبحد أدنى "], ["40 ثانية", C_CD]]], short: "اسرق قبل القتال ما يحتاج إليه فريقك." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["3 charges, attack speed "], ["+125%", C_MS]], [["Primary magic damage "], ["130% AD +30% AP", C_MAGIC], ["; around "], ["40% AD +20% AP", C_MAGIC]]], short: "Spend each charge; never sit on 3 wasted charges." },
              { stats: [[["Cooldown "], ["9 / 8 / 7 / 6s", C_CD], [" • "], ["Cost "], ["55 Mana", C_MANA]], [["Magic damage "], ["40 / 60 / 80 / 100 +40% AP", C_MAGIC], ["; slow "], ["20 / 25 / 30 / 35%", C_MS], [" for "], ["1.5s", C_CD]], [["Explosion after "], ["0.6s", C_CD], [": "], ["60 / 120 / 180 / 240 +80% AP", C_MAGIC], ["; minions "], ["35%", C_MAGIC]]], short: "Max last. Aim the crossing where they will be." },
              { stats: [[["Cooldown "], ["12 / 10 / 8 / 6s", C_CD], [" • "], ["Cost "], ["50 / 60 / 70 / 80 Mana", C_MANA]], [["Magic damage "], ["75 / 120 / 165 / 210 +60% AP", C_MAGIC]], [["Champion heal "], ["30 / 60 / 90 / 120 +30% AP +6.5% bonus health", C_HP], [", up to double "], ["60 / 120 / 180 / 240 +60% AP", C_HP]]], short: "Max first. Hold it low for the double heal." },
              { stats: [[["Cooldown "], ["12 / 11 / 10 / 9s", C_CD], [" • "], ["Cost "], ["65 Mana", C_MANA]], [["Recast magic damage "], ["80 / 140 / 200 / 260 +80% AP", C_MAGIC], [" to first enemy hit"]], [["Stun "], ["0.5s", C_CD], [" then knock up "], ["0.5s", C_CD], [" on arrival"]]], short: "Max second. Open a minion-free line first." },
              { stats: [[["Cooldown "], ["80 / 55 / 30s", C_CD], [" • "], ["Cost "], ["75 Mana", C_MANA], [" • "], ["Unlocks "], ["5 / 9 / 13", C_CD]], [["Stolen Ult held until cast at your rank and stats, AD ratios become AP"]], [["Same champion lockout "], ["200%", C_CD], [" of their cooldown, minimum "], ["40s", C_CD]]], short: "Unlocks at level 5. Steal before the fight." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["3 شحنات وسرعة هجوم "], ["+125%", C_MS]], [["ضرر الهدف السحري "], ["130% AD +30% AP", C_MAGIC], [" وحوله "], ["40% AD +20% AP", C_MAGIC]]], short: "اصرف كل شحنة ومتخزنش 3 على الفاضي." },
              { stats: [[["الانتظار "], ["9 / 8 / 7 / 6", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["55 مانا", C_MANA]], [["ضرر سحري "], ["40 / 60 / 80 / 100 +40% AP", C_MAGIC], [" وتباطؤ "], ["20 / 25 / 30 / 35%", C_MS], [" لمدة "], ["1.5 ثانية", C_CD]], [["انفجار بعد "], ["0.6 ثانية", C_CD], [": "], ["60 / 120 / 180 / 240 +80% AP", C_MAGIC], [" والمينيونز "], ["35%", C_MAGIC]]], short: "طوّرها أخيرًا. صوّب نقطة التقاطع نحو موقعه التالي." },
              { stats: [[["الانتظار "], ["12 / 10 / 8 / 6", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 60 / 70 / 80 مانا", C_MANA]], [["ضرر سحري "], ["75 / 120 / 165 / 210 +60% AP", C_MAGIC]], [["علاج ضد بطل "], ["30 / 60 / 90 / 120 +30% AP +6.5% صحة إضافية", C_HP], [" حتى الضعف "], ["60 / 120 / 180 / 240 +60% AP", C_HP]]], short: "طوّرها أولًا. احفظها وأنت منخفض الصحة للحصول على العلاج المضاعف." },
              { stats: [[["الانتظار "], ["12 / 11 / 10 / 9", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["65 مانا", C_MANA]], [["ضرر إعادة الإلقاء السحري "], ["80 / 140 / 200 / 260 +80% AP", C_MAGIC], [" لأول عدو تصيبه"]], [["صعق "], ["0.5 ثانية", C_CD], [" ثم رفع "], ["0.5 ثانية", C_CD], [" عند الوصول"]]], short: "طوّرها ثانيًا. افتح خطًا خاليًا من الأتباع أولًا." },
              { stats: [[["الانتظار "], ["80 / 55 / 30", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["75 مانا", C_MANA], [" • "], ["يُفتح "], ["5 / 9 / 13", C_CD]], [["تبقى مهارة Ult المسروقة معك حتى التنفيذ برتبتك وقوتك، وتتحوّل نسب AD إلى AP"]], [["نفس البطل مقفول "], ["200%", C_CD], [" من انتظار ألتميته وبحد أدنى "], ["40 ثانية", C_CD]]], short: "يُفتح عند المستوى 5. اسرق قبل القتال." }
            ]
        )


        : activeChamp.id.toLowerCase() === 'talon'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Wound stacks "], ["3", C_PHYS], [" for "], ["6s", C_CD]], [["Basic attack at 3 stacks bleeds "], ["80 – 280 +210% bonus AD", C_PHYS], [" over "], ["2s", C_CD]], [["Each W and R blade pass adds a stack"]]], short: "Land the basic attack at 3 stacks." },
              { stats: [[["Cooldown "], ["8 / 7.5 / 7 / 6.5 / 6s", C_CD], [" • "], ["Cost "], ["40 Mana", C_MANA], [" • "], ["Range "], ["575", C_CD]], [["Leap stab physical damage "], ["65 / 85 / 105 / 125 / 145 +100% bonus AD", C_PHYS]], [["Melee crit "], ["150%", C_PHYS], [", bonus range "], ["75", C_CD], ["; kill heals "], ["9 – 55", C_HP], [" and cuts cooldown "], ["50%", C_CD]]], short: "Max second. R can be cast mid-leap." },
              { stats: [[["Cooldown "], ["9 / 8.5 / 8 / 7.5 / 7s", C_CD], [" • "], ["Cost "], ["50 / 55 / 60 / 65 / 70 Mana", C_MANA]], [["Out physical damage "], ["50 / 60 / 70 / 80 / 90 +40% bonus AD", C_PHYS], [", pause "], ["0.7s", C_CD]], [["Return "], ["60 / 90 / 120 / 150 / 180 +90% bonus AD", C_PHYS], [", slow "], ["40 / 45 / 50 / 55 / 60%", C_MS], [" for "], ["1s", C_CD]]], short: "Max first. The return is the stronger half." },
              { stats: [[["No cost"], [" • "], ["Cooldown "], ["2s", C_CD], [" • "], ["Vault up to "], ["800 units", C_CD]], [["Same wall locks "], ["160 / 135 / 110 / 85 / 60s", C_CD]], [["Unobstructed vision crossing; revealed "], ["0.6s", C_CD], [" if seen landing"]]], short: "Max last. Plan a different exit wall." },
              { stats: [[["Cooldown "], ["100 / 80 / 60s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA]], [["Blade ring physical damage "], ["90 / 135 / 180 +100% bonus AD", C_PHYS], [" each pass"]], [["Invisible, move speed "], ["40 / 55 / 70%", C_MS], [" up to "], ["2.5s", C_CD], ["; break stealth on target to converge"]]], short: "Cast mid-Q leap for the Flower combo." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["ستاكات Wound "], ["3", C_PHYS], [" لمدة "], ["6 ثوانٍ", C_CD]], [["ضربة عادية عند 3 ستاكات نزيف "], ["80 – 280 +210% من AD الإضافي", C_PHYS], [" خلال "], ["ثانيتين", C_CD]], [["كل مرور لشفرات W وR بستاك"]]], short: "اوصل للضربة العادية عند 3 ستاكات." },
              { stats: [[["الانتظار "], ["8 / 7.5 / 7 / 6.5 / 6", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["40 مانا", C_MANA], [" • "], ["المدى "], ["575", C_CD]], [["نطة وضربة بضرر فيزيائي "], ["65 / 85 / 105 / 125 / 145 +100% من AD الإضافي", C_PHYS]], [["من قريب كريتيكال "], ["150%", C_PHYS], [" ومدى زيادة "], ["75", C_CD], ["؛ والقتل يعالج "], ["9 – 55", C_HP], [" ويقلّل الانتظار "], ["50%", C_CD]]], short: "طوّرها ثانيًا. يمكن إلقاء R في منتصف القفزة." },
              { stats: [[["الانتظار "], ["9 / 8.5 / 8 / 7.5 / 7", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 55 / 60 / 65 / 70 مانا", C_MANA]], [["الرايحة بضرر فيزيائي "], ["50 / 60 / 70 / 80 / 90 +40% من AD الإضافي", C_PHYS], [" ووقفة "], ["0.7 ثانية", C_CD]], [["الراجعة "], ["60 / 90 / 120 / 150 / 180 +90% من AD الإضافي", C_PHYS], [" وتباطؤ "], ["40 / 45 / 50 / 55 / 60%", C_MS], [" لمدة "], ["ثانية", C_CD]]], short: "كبّرها الأول. الراجعة هي الأقوى." },
              { stats: [[["دون تكلفة"], [" • "], ["الانتظار "], ["ثانيتين", C_CD], [" • "], ["قفزة حتى "], ["800 وحدة", C_CD]], [["الجدار نفسه يُغلق "], ["160 / 135 / 110 / 85 / 60 ثانية", C_CD]], [["رؤية دون حجب أثناء العبور؛ وتُكشف "], ["0.6 ثانية", C_CD], [" إذا شوهدت أثناء النزول"]]], short: "طوّرها أخيرًا. خطّط لجدار خروج آخر." },
              { stats: [[["الانتظار "], ["100 / 80 / 60", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA]], [["حلقة شفرات بضرر فيزيائي "], ["90 / 135 / 180 +100% من AD الإضافي", C_PHYS], [" كل مرور"]], [["اختفاء وسرعة حركة "], ["40 / 55 / 70%", C_MS], [" حتى "], ["2.5 ثانية", C_CD], ["؛ اكسر الاختفاء على الهدف للتجميع"]]], short: "اضربه في نص نطة Q لكومبو Flower." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Wound stacks "], ["3", C_PHYS], [" for "], ["6s", C_CD]], [["Basic attack at 3 stacks bleeds "], ["100 – 300 +210% bonus AD", C_PHYS], [" over "], ["2s", C_CD], [", monsters "], ["90%", C_PHYS]], [["Kill while bleeding: move speed "], ["50%", C_MS], [" decaying over "], ["2s", C_CD]]], short: "Land the basic attack at 3 stacks." },
              { stats: [[["Cooldown "], ["7 / 6.5 / 6 / 5.5s", C_CD], [" • "], ["Cost "], ["40 Mana", C_MANA]], [["Leap stab physical damage "], ["75 / 100 / 125 / 150 +100% bonus AD", C_PHYS]], [["Melee crit "], ["150%", C_PHYS], [" at "], ["113 / 150 / 188 / 225", C_PHYS], ["; kill heals "], ["35 – 70", C_HP], [" and cuts cooldown "], ["65%", C_CD]]], short: "Max first. Dash speeds up with armor penetration." },
              { stats: [[["Cooldown "], ["8 / 7.5 / 7 / 6.5s", C_CD], [" • "], ["Cost "], ["50 / 55 / 60 / 65 Mana", C_MANA]], [["Out physical damage "], ["40 / 50 / 60 / 70 +45% bonus AD", C_PHYS], [", pause "], ["0.75s", C_CD], [", monsters "], ["80%", C_PHYS]], [["Return "], ["60 / 100 / 140 / 180 +100% bonus AD", C_PHYS], [", slow "], ["40 / 45 / 50 / 55%", C_MS], [" for "], ["1s", C_CD]]], short: "Max second. The return is the stronger half." },
              { stats: [[["No cost"], [" • "], ["Cooldown "], ["1s", C_CD], [" • "], ["Vault up to "], ["800 units", C_CD]], [["Same wall locks "], ["135 / 110 / 85 / 60s", C_CD]], [["Unobstructed vision crossing; Ult can be cast mid-vault"]]], short: "Max last. Plan a different exit wall." },
              { stats: [[["Cooldown "], ["65 / 55 / 45s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Unlocks "], ["5 / 9 / 13", C_CD]], [["Blade ring physical damage "], ["90 / 135 / 180 +110% bonus AD", C_PHYS], [" each pass"]], [["Invisible, move speed "], ["40 / 55 / 70%", C_MS], [" up to "], ["2.5s", C_CD], ["; recast after "], ["1s", C_CD], [" to converge"]]], short: "Unlocks at level 5. Break stealth on the target." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["ستاكات Wound "], ["3", C_PHYS], [" لمدة "], ["6 ثوانٍ", C_CD]], [["ضربة عادية عند 3 ستاكات نزيف "], ["100 – 300 +210% من AD الإضافي", C_PHYS], [" خلال "], ["ثانيتين", C_CD], [" والوحوش "], ["90%", C_PHYS]], [["قتلة أثناء النزيف: سرعة حركة "], ["50%", C_MS], [" بتقل خلال "], ["ثانيتين", C_CD]]], short: "اوصل للضربة العادية عند 3 ستاكات." },
              { stats: [[["الانتظار "], ["7 / 6.5 / 6 / 5.5", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["40 مانا", C_MANA]], [["نطة وضربة بضرر فيزيائي "], ["75 / 100 / 125 / 150 +100% من AD الإضافي", C_PHYS]], [["من قريب كريتيكال "], ["150%", C_PHYS], [" بضرر "], ["113 / 150 / 188 / 225", C_PHYS], ["؛ والقتل يعالج "], ["35 – 70", C_HP], [" ويقلّل الانتظار "], ["65%", C_CD]]], short: "طوّرها أولًا. تزيد سرعة القفزة مع اختراق الدروع." },
              { stats: [[["الانتظار "], ["8 / 7.5 / 7 / 6.5", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 55 / 60 / 65 مانا", C_MANA]], [["الرايحة بضرر فيزيائي "], ["40 / 50 / 60 / 70 +45% من AD الإضافي", C_PHYS], [" ووقفة "], ["0.75 ثانية", C_CD], [" والوحوش "], ["80%", C_PHYS]], [["الراجعة "], ["60 / 100 / 140 / 180 +100% من AD الإضافي", C_PHYS], [" وتباطؤ "], ["40 / 45 / 50 / 55%", C_MS], [" لمدة "], ["ثانية", C_CD]]], short: "طوّرها ثانيًا. الضربة العائدة هي الأقوى." },
              { stats: [[["دون تكلفة"], [" • "], ["الانتظار "], ["ثانية", C_CD], [" • "], ["قفزة حتى "], ["800 وحدة", C_CD]], [["الجدار نفسه يُغلق "], ["135 / 110 / 85 / 60 ثانية", C_CD]], [["رؤية دون حجب أثناء العبور؛ ويمكن إلقاء Ult في منتصف القفزة"]]], short: "طوّرها أخيرًا. خطّط لجدار خروج آخر." },
              { stats: [[["الانتظار "], ["65 / 55 / 45", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["يُفتح "], ["5 / 9 / 13", C_CD]], [["حلقة شفرات بضرر فيزيائي "], ["90 / 135 / 180 +110% من AD الإضافي", C_PHYS], [" كل مرور"]], [["اختفاء وسرعة حركة "], ["40 / 55 / 70%", C_MS], [" حتى "], ["2.5 ثانية", C_CD], ["؛ إعادة بعد "], ["ثانية", C_CD], [" للتجميع"]]], short: "يُفتح عند المستوى 5. اكسر الاختفاء على الهدف." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'taliyah'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Move speed near terrain "], ["10 / 15 / 25 / 40%", C_MS], [" at levels "], ["1 / 9 / 12 / 15", C_CD]], [["Builds over "], ["1s", C_CD], [", decays after "], ["3s", C_CD], [" away from walls"]], [["Combat or casting pauses it; hug walls to rotate"]]], short: "Path along walls and arrive first." },
              { stats: [[["Cooldown "], ["7 / 6 / 5 / 4 / 3s", C_CD], [" • "], ["Cost "], ["55 / 60 / 65 / 70 / 75 Mana", C_MANA], [" • "], ["Range "], ["1000", C_CD]], [["Five rocks, first magic damage "], ["55 / 72.5 / 90 / 107.5 / 125 +50% AP", C_MAGIC], ["; later hits "], ["40%", C_MAGIC]], [["Worked Ground boulder "], ["99 / 130.5 / 162 / 193.5 / 225 +90% AP", C_MAGIC], [", slow "], ["20 / 25 / 30 / 35 / 40%", C_MS], [" for "], ["1.5s", C_CD], [", cost "], ["10 Mana", C_MANA]]], short: "Max first. Step off Worked Ground for the full volley." },
              { stats: [[["Cooldown "], ["14 / 12.5 / 11 / 9.5 / 8s", C_CD], [" • "], ["Cost "], ["40 / 30 / 20 / 10 / 0 Mana", C_MANA], [" • "], ["Range "], ["900", C_CD]], [["After "], ["0.792s", C_CD], [" knocks enemies "], ["400 units", C_CD], [" your way over "], ["1s", C_CD]], [["No damage itself; landing spot is the value"]]], short: "Max last. Shove into E or toward your team." },
              { stats: [[["Cooldown "], ["14s", C_CD], [" • "], ["Cost "], ["90 Mana", C_MANA]], [["Magic damage "], ["70 / 115 / 160 / 205 / 250 +70% AP", C_MAGIC], [", slow "], ["20%", C_MS], [", field "], ["4s", C_CD]], [["Detonation "], ["30 / 45 / 60 / 75 / 90 +30% AP", C_MAGIC], [", stun remaining movement + "], ["0.75s", C_CD], [", monsters "], ["225%", C_MAGIC]]], short: "Max second. Lay it in chokes before objectives." },
              { stats: [[["Cooldown "], ["180 / 150 / 120s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Range "], ["2500 / 4500 / 6500", C_CD]], [["Wall lasts "], ["4s", C_CD], [" once complete; recast to ride, recast after to collapse"]], [["Cannot cast within "], ["3s", C_CD], [" of champion or turret damage"]]], short: "Cast before the fight, not while fleeing." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["سرعة حركة جنب التضاريس "], ["10 / 15 / 25 / 40%", C_MS], [" عند مستويات "], ["1 / 9 / 12 / 15", C_CD]], [["بتتبني خلال "], ["ثانية", C_CD], [" وبتقل بعد "], ["3 ثوانٍ", C_CD], [" بعيد عن الحيطان"]], [["القتال أو الإلقاء يوقفها؛ سِر ملاصقًا للجدران"]]], short: "امشِ جنب الحيطان واوصل الأول." },
              { stats: [[["الانتظار "], ["7 / 6 / 5 / 4 / 3", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["55 / 60 / 65 / 70 / 75 مانا", C_MANA], [" • "], ["المدى "], ["1000", C_CD]], [["خمس صخور، أول ضرر سحري "], ["55 / 72.5 / 90 / 107.5 / 125 +50% AP", C_MAGIC], [" وما بعدها "], ["40%", C_MAGIC]], [["صخرة الأرض المشغولة "], ["99 / 130.5 / 162 / 193.5 / 225 +90% AP", C_MAGIC], [" وتباطؤ "], ["20 / 25 / 30 / 35 / 40%", C_MS], [" لمدة "], ["1.5 ثانية", C_CD], [" بتكلفة "], ["10 مانا", C_MANA]]], short: "كبّرها الأول. اخرج من الأرض المشغولة للوابل الكامل." },
              { stats: [[["الانتظار "], ["14 / 12.5 / 11 / 9.5 / 8", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["40 / 30 / 20 / 10 / 0 مانا", C_MANA], [" • "], ["المدى "], ["900", C_CD]], [["بعد "], ["0.792 ثانية", C_CD], [" تقذف الأعداء "], ["400 وحدة", C_CD], [" في اتجاهك خلال "], ["ثانية", C_CD]], [["دون ضرر بذاتها؛ وتكمن قيمتها في موضع السقوط"]]], short: "طوّرها أخيرًا. ارمِ داخل E أو باتجاه فريقك." },
              { stats: [[["الانتظار "], ["14 ثانية", C_CD], [" • "], ["التكلفة "], ["90 مانا", C_MANA]], [["ضرر سحري "], ["70 / 115 / 160 / 205 / 250 +70% AP", C_MAGIC], [" وتباطؤ "], ["20%", C_MS], [" والحقل "], ["4 ثوانٍ", C_CD]], [["انفجار "], ["30 / 45 / 60 / 75 / 90 +30% AP", C_MAGIC], [" وصعق باقي الحركة + "], ["0.75 ثانية", C_CD], [" والوحوش "], ["225%", C_MAGIC]]], short: "طوّرها ثانيًا. ضعها في الممرات قبل الأهداف." },
              { stats: [[["الانتظار "], ["180 / 150 / 120", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["المدى "], ["2500 / 4500 / 6500", C_CD]], [["يبقى الجدار "], ["4 ثوانٍ", C_CD], [" بعد اكتمالها؛ إعادة للركوب وإعادة بعدها للهدم"]], [["لا يُلقى خلال "], ["3 ثوانٍ", C_CD], [" من ضرر بطل أو برج"]]], short: "فعّله قبل القتال لا أثناء الهروب." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Move speed near walls out of combat "], ["5 / 10 / 20 / 35%", C_MS]], [["Hug walls to rotate and arrive first"]]], short: "Path along walls and arrive first." },
              { stats: [[["Cooldown "], ["6 / 5 / 4 / 3s", C_CD], [" • "], ["Cost "], ["60 / 65 / 70 / 75 Mana", C_MANA]], [["Five rocks, first magic damage "], ["40 / 60 / 80 / 100", C_MAGIC], ["; later hits reduced "], ["60%", C_MAGIC]], [["Worked Ground boulder "], ["100 / 140 / 180 / 220", C_MAGIC], [", slow "], ["25 / 30 / 35 / 40%", C_MS], [" for "], ["1.5s", C_CD], [", cost "], ["10 Mana", C_MANA]]], short: "Max first. Step off Worked Ground for the full volley." },
              { stats: [[["Cooldown "], ["14 / 12 / 10 / 8s", C_CD], [" • "], ["Cost "], ["30 / 20 / 10 / 0 Mana", C_MANA]], [["After a short delay throws enemies your chosen way"]], [["No damage itself; landing spot is the value"]]], short: "Max last. Shove across Skill 3 or toward your team." },
              { stats: [[["Cooldown "], ["13s", C_CD], [" • "], ["Cost "], ["90 Mana", C_MANA]], [["Magic damage "], ["65 / 120 / 175 / 230", C_MAGIC], [", slow "], ["20%", C_MS], [" for "], ["0.5s", C_CD]], [["Detonation stun remaining movement + "], ["0.75s", C_CD], [", up to "], ["5 blasts", C_MAGIC], [", one stun per cast"]]], short: "Max second. Lay it in chokes before objectives." },
              { stats: [[["Cooldown "], ["100 / 90 / 80s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Unlocks "], ["5 / 9 / 13", C_CD]], [["Wall lasts "], ["4s", C_CD], ["; recast at once to ride, recast after to collapse"]], [["Cannot cast within "], ["3s", C_CD], [" of champion or turret damage"]]], short: "Unlocks at level 5. Cast before the fight." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["سرعة حركة بجانب الجدران خارج القتال "], ["5 / 10 / 20 / 35%", C_MS]], [["امشِ لازق في الحيطان واوصل الأول"]]], short: "امشِ جنب الحيطان واوصل الأول." },
              { stats: [[["الانتظار "], ["6 / 5 / 4 / 3", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["60 / 65 / 70 / 75 مانا", C_MANA]], [["خمس صخور، أول ضرر سحري "], ["40 / 60 / 80 / 100", C_MAGIC], [" وما بعدها أقل "], ["60%", C_MAGIC]], [["صخرة الأرض المشغولة "], ["100 / 140 / 180 / 220", C_MAGIC], [" وتباطؤ "], ["25 / 30 / 35 / 40%", C_MS], [" لمدة "], ["1.5 ثانية", C_CD], [" بتكلفة "], ["10 مانا", C_MANA]]], short: "كبّرها الأول. اخرج من الأرض المشغولة للوابل الكامل." },
              { stats: [[["الانتظار "], ["14 / 12 / 10 / 8", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["30 / 20 / 10 / 0 مانا", C_MANA]], [["بعد تأخير قصير تقذف الأعداء في اتجاهك"]], [["دون ضرر بذاتها؛ وتكمن قيمتها في موضع السقوط"]]], short: "طوّرها أخيرًا. ارمِ عبر المهارة 3 أو باتجاه فريقك." },
              { stats: [[["الانتظار "], ["13 ثانية", C_CD], [" • "], ["التكلفة "], ["90 مانا", C_MANA]], [["ضرر سحري "], ["65 / 120 / 175 / 230", C_MAGIC], [" وتباطؤ "], ["20%", C_MS], [" لمدة "], ["0.5 ثانية", C_CD]], [["صعق الانفجار باقي الحركة + "], ["0.75 ثانية", C_CD], [" حتى "], ["5 انفجارات", C_MAGIC], [" وصعقة واحدة في الإلقاء"]]], short: "طوّرها ثانيًا. ضعها في الممرات قبل الأهداف." },
              { stats: [[["الانتظار "], ["100 / 90 / 80", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["يُفتح "], ["5 / 9 / 13", C_CD]], [["يبقى الجدار "], ["4 ثوانٍ", C_CD], ["؛ إعادة فورًا للركوب وإعادة بعدها للهدم"]], [["لا يُلقى خلال "], ["3 ثوانٍ", C_CD], [" من ضرر بطل أو برج"]]], short: "يُفتح عند المستوى 5. فعّله قبل القتال." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'teemo' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Invisible after "], ["1.5s", C_CD], [" still; move invisible in brush"]], [["Breaking stealth: attack speed "], ["20 / 40 / 60 / 80%", C_MS], [" for "], ["5s", C_CD]]], short: "Set up in brush, open with attacks." },
              { stats: [[["Cooldown "], ["7s", C_CD], [" • "], ["Cost "], ["70 / 75 / 80 / 85 / 90 Mana", C_MANA], [" • "], ["Range "], ["680", C_CD]], [["Magic damage "], ["80 / 125 / 170 / 215 / 260 +70% AP", C_MAGIC]], [["Blind "], ["2 / 2.25 / 2.5 / 2.75 / 3s", C_CD], ["; basic attacks miss, abilities still hit"]]], short: "Max second. Blind the commit, not the poke." },
              { stats: [[["Cooldown "], ["14s", C_CD], [" • "], ["Cost "], ["40 Mana", C_MANA]], [["Passive move speed "], ["12 / 16 / 20 / 24 / 28%", C_MS], [" after "], ["5s", C_CD], [" without champion or turret damage"]], [["Active "], ["24 / 32 / 40 / 48 / 56%", C_MS], [" for "], ["3s", C_CD], [", not removed by damage"]]], short: "Max last. Hold it for the gank." },
              { stats: [[["No cost"], [" • "], ["Every basic attack poisons"]], [["On-hit magic damage "], ["9 / 23 / 37 / 51 / 65 +30% AP +5% bonus AD", C_MAGIC]], [["Poison "], ["6 / 12 / 18 / 24 / 30 +10% AP +2.5% bonus AD", C_MAGIC], [" per second for "], ["4s", C_CD], [", refreshed by attacks"]]], short: "Max first. Attack, step back, repeat." },
              { stats: [[["Cost "], ["75 / 55 / 35 Mana", C_MANA], [" • "], ["Range "], ["600 / 750 / 900", C_CD], [" • "], ["Unlocks "], ["6 / 11 / 16", C_CD]], [["Magic damage "], ["200 / 325 / 450 +50% AP", C_MAGIC], [" over "], ["4s", C_CD], [", slow "], ["30 / 40 / 50%", C_MS]], [["Charges "], ["3 / 4 / 5", C_CD], [", one every "], ["35 / 30 / 25s", C_CD], ["; lasts "], ["5 minutes", C_CD], [", bounces "], ["300 / 400 / 500", C_CD]]], short: "Mine entrances before objectives." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["اختفاء بعد وقوف ثابت "], ["1.5 ثانية", C_CD], [" وتتحرك مختفي في البوش"]], [["الخروج من الاختفاء سرعة هجوم "], ["20 / 40 / 60 / 80%", C_MS], [" لمدة "], ["5 ثوانٍ", C_CD]]], short: "اتجهز في البوش وافتح بضربات." },
              { stats: [[["الانتظار "], ["7 ثوانٍ", C_CD], [" • "], ["التكلفة "], ["70 / 75 / 80 / 85 / 90 مانا", C_MANA], [" • "], ["المدى "], ["680", C_CD]], [["ضرر سحري "], ["80 / 125 / 170 / 215 / 260 +70% AP", C_MAGIC]], [["عمى "], ["2 / 2.25 / 2.5 / 2.75 / 3 ثوانٍ", C_CD], [" وتخطئ الضربات العادية، بينما لا تزال المهارات تلحق ضررًا"]]], short: "طوّرها ثانيًا. اعمِ الالتزام لا المناوشة." },
              { stats: [[["الانتظار "], ["14 ثانية", C_CD], [" • "], ["التكلفة "], ["40 مانا", C_MANA]], [["سرعة حركة كامنة "], ["12 / 16 / 20 / 24 / 28%", C_MS], [" بعد "], ["5 ثوانٍ", C_CD], [" دون ضرر بطل أو برج"]], [["التفعيل "], ["24 / 32 / 40 / 48 / 56%", C_MS], [" لمدة "], ["3 ثوانٍ", C_CD], [" ولا ينقطع بالضرب"]]], short: "طوّرها أخيرًا. احفظها للكمين." },
              { stats: [[["دون تكلفة"], [" • "], ["كل ضربة عادية سم"]], [["ضرر سحري لحظة الضربة "], ["9 / 23 / 37 / 51 / 65 +30% AP +5% من AD الإضافي", C_MAGIC]], [["سم "], ["6 / 12 / 18 / 24 / 30 +10% AP +2.5% من AD الإضافي", C_MAGIC], [" كل ثانية لمدة "], ["4 ثوانٍ", C_CD], [" ويتجدّد بالضرب"]]], short: "كبّرها الأول. اضرب وارجع وكرر." },
              { stats: [[["التكلفة "], ["75 / 55 / 35 مانا", C_MANA], [" • "], ["المدى "], ["600 / 750 / 900", C_CD], [" • "], ["يُفتح "], ["6 / 11 / 16", C_CD]], [["ضرر سحري "], ["200 / 325 / 450 +50% AP", C_MAGIC], [" خلال "], ["4 ثوانٍ", C_CD], [" وبطء "], ["30 / 40 / 50%", C_MS]], [["شحنات "], ["3 / 4 / 5", C_CD], [" واحدة كل "], ["35 / 30 / 25 ثانية", C_CD], [" ويبقى "], ["5 دقائق", C_CD], [" وبيتنطط "], ["300 / 400 / 500", C_CD]]], short: "ازرع المداخل قبل الأهداف." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'teemo' && game === 'wild-rift'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Every basic attack poisons"]], [["On-hit magic damage "], ["8 – 36 by level +20% AP", C_MAGIC]], [["Poison "], ["44 – 212 by level +36% AP", C_MAGIC], [" over "], ["4s", C_CD], [", refreshed by attacks"]]], short: "Attack, step back, let poison work." },
              { stats: [[["Cooldown "], ["8s", C_CD], [" • "], ["Cost "], ["75 / 80 / 85 / 90 Mana", C_MANA], [" • "], ["Range "], ["550", C_CD]], [["Magic damage "], ["50 / 95 / 140 / 185 +50% AP", C_MAGIC]], [["Blind "], ["1.25 / 1.5 / 1.75 / 2s", C_CD], ["; basic attacks miss, abilities still hit"]]], short: "Max first. Blind the commit." },
              { stats: [[["Cooldown "], ["17 / 16 / 15 / 14s", C_CD], [" • "], ["Cost "], ["40 Mana", C_MANA]], [["Passive move speed "], ["15 / 20 / 25 / 30%", C_MS], [" after "], ["5s", C_CD], [" without champion or turret damage"]], [["Active roll and "], ["30 / 40 / 50 / 60%", C_MS], [" for "], ["3s", C_CD], [", not removed by damage"]]], short: "Max last. Roll dodges hooks." },
              { stats: [[["Cooldown "], ["25 / 23 / 21 / 19s", C_CD], [" • "], ["Delay "], ["0.5s", C_CD]], [["Camouflage "], ["3 / 3.5 / 4 / 4.5s", C_CD], [" moving outside brush; indefinite idle or in brush"]], [["Breaking it: attack speed "], ["30 / 40 / 50 / 60%", C_MS], [" for "], ["3 / 4 / 5 / 6s", C_CD]]], short: "Max second. Ambush from brush or fog." },
              { stats: [[["Cost "], ["75 Mana", C_MANA], [" • "], ["Range "], ["600 / 750 / 900", C_CD], [" • "], ["Unlocks "], ["5 / 9 / 13", C_CD]], [["Magic damage "], ["225 / 350 / 475 +50% AP", C_MAGIC], [" over "], ["3s", C_CD], [", slow "], ["30 / 40 / 50%", C_MS]], [["Charges "], ["3 / 4 / 5", C_CD], ["; lasts "], ["2 minutes", C_CD], [", bounces up to "], ["300 / 400 / 500", C_CD]]], short: "Mine entrances before objectives." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["كل ضربة عادية سم"]], [["ضرر سحري لحظة الضربة "], ["8 – 36 حسب المستوى +20% AP", C_MAGIC]], [["سم "], ["44 – 212 حسب المستوى +36% AP", C_MAGIC], [" خلال "], ["4 ثوانٍ", C_CD], [" ويتجدّد بالضرب"]]], short: "اضرب وارجع وسيب السم يشتغل." },
              { stats: [[["الانتظار "], ["8 ثوانٍ", C_CD], [" • "], ["التكلفة "], ["75 / 80 / 85 / 90 مانا", C_MANA], [" • "], ["المدى "], ["550", C_CD]], [["ضرر سحري "], ["50 / 95 / 140 / 185 +50% AP", C_MAGIC]], [["عمى "], ["1.25 / 1.5 / 1.75 / 2 ثانية", C_CD], [" وتخطئ الضربات العادية، بينما لا تزال المهارات تلحق ضررًا"]]], short: "كبّرها الأول. اعمي الالتزام." },
              { stats: [[["الانتظار "], ["17 / 16 / 15 / 14", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["40 مانا", C_MANA]], [["سرعة حركة كامنة "], ["15 / 20 / 25 / 30%", C_MS], [" بعد "], ["5 ثوانٍ", C_CD], [" دون ضرر بطل أو برج"]], [["التفعيل تدحرج وسرعة "], ["30 / 40 / 50 / 60%", C_MS], [" لمدة "], ["3 ثوانٍ", C_CD], [" ولا تنقطع بالضرب"]]], short: "طوّرها أخيرًا. يتيح التدحرج الهروب من الخطاف." },
              { stats: [[["الانتظار "], ["25 / 23 / 21 / 19", C_CD], [" ثانية"], [" • "], ["تأخير "], ["0.5 ثانية", C_CD]], [["تمويه "], ["3 / 3.5 / 4 / 4.5 ثانية", C_CD], [" أثناء التحرّك خارج العشب، ومباشرةً أثناء الثبات أو داخل العشب"]], [["الخروج سرعة هجوم "], ["30 / 40 / 50 / 60%", C_MS], [" لمدة "], ["3 / 4 / 5 / 6 ثوانٍ", C_CD]]], short: "طوّرها ثانيًا. كمين من العشب أو الضباب." },
              { stats: [[["التكلفة "], ["75 مانا", C_MANA], [" • "], ["المدى "], ["600 / 750 / 900", C_CD], [" • "], ["يُفتح "], ["5 / 9 / 13", C_CD]], [["ضرر سحري "], ["225 / 350 / 475 +50% AP", C_MAGIC], [" خلال "], ["3 ثوانٍ", C_CD], [" وبطء "], ["30 / 40 / 50%", C_MS]], [["شحنات "], ["3 / 4 / 5", C_CD], [" ويبقى "], ["دقيقتين", C_CD], [" ويرتدّ حتى "], ["300 / 400 / 500", C_CD]]], short: "ازرع المداخل قبل الأهداف." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'tristana' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Bonus range "], ["0 – 150 by level", C_CD]], [["Attack range "], ["550 – 700", C_CD], ["; E and R range grows too"]], [["Weak and short early, long range late"]]], short: "Farm safe early. Range is your power." },
              { stats: [[["Cooldown "], ["20 / 19 / 18 / 17 / 16s", C_CD], [" • "], ["Cost "], ["15 / 20 / 25 / 30 / 35 Mana", C_MANA]], [["Attack speed "], ["+40 / 60 / 80 / 100 / 120%", C_MS], [" for "], ["7s", C_CD]], [["Use after the bomb to land 4 stacks"]]], short: "Max second. Bomb first, then Q." },
              { stats: [[["Cooldown "], ["22 / 20 / 18 / 16 / 14s", C_CD], [" • "], ["Cost "], ["30 / 35 / 40 / 45 / 50 Mana", C_MANA], [" • "], ["Range "], ["900", C_CD]], [["Magic damage "], ["70 / 105 / 140 / 175 / 210 +100% bonus AD +50% AP", C_MAGIC], [", slow "], ["40%", C_MS], [" for "], ["2s", C_CD]], [["Resets on takedown or full-stack bomb; cast mid-jump"]]], short: "Max last. Count stacks before jumping in." },
              { stats: [[["Cooldown "], ["16 / 15.5 / 15 / 14.5 / 14s", C_CD], [" • "], ["Cost "], ["50 / 55 / 60 / 65 / 70 Mana", C_MANA], [" • "], ["Range "], ["550 – 700", C_CD]], [["Bomb physical damage "], ["60 / 85 / 110 / 135 / 160 +80% bonus AD +50% AP", C_PHYS]], [["Each hit "], ["+25% damage", C_PHYS], [" up to "], ["4 stacks", C_CD], ["; explodes after "], ["4s", C_CD], ["; passive kill blast "], ["45 / 60 / 75 / 90 / 105 +25% AP", C_MAGIC]]], short: "Max first. Four hits, full explosion." },
              { stats: [[["Cooldown "], ["100s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Range "], ["550 – 700", C_CD]], [["Magic damage "], ["225 / 275 / 325 +70% bonus AD +100% AP", C_MAGIC]], [["Knockback "], ["600", C_CD], [", stun "], ["0.4 / 0.55 / 0.7s", C_CD], ["; unlocks "], ["6 / 11 / 16", C_CD]]], short: "Peel the diver or finish the runner." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["مدى إضافي "], ["0 – 150 مع المستوى", C_CD]], [["مدى الضربة "], ["550 – 700", C_CD], [" ويزيد مدى E وR معه"]], [["ضعيفة وقصيرة بدري وطويلة المدى آخر الجيم"]]], short: "فارم بأمان بدري، مداك هو قوتك." },
              { stats: [[["الانتظار "], ["20 / 19 / 18 / 17 / 16", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["15 / 20 / 25 / 30 / 35 مانا", C_MANA]], [["سرعة هجوم "], ["+40 / 60 / 80 / 100 / 120%", C_MS], [" لمدة "], ["7 ثوانٍ", C_CD]], [["فعّلها بعد القنبلة حتى تكمل 4 تكديسات"]]], short: "طوّرها ثانيًا. القنبلة أولًا ثم Q." },
              { stats: [[["الانتظار "], ["22 / 20 / 18 / 16 / 14", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["30 / 35 / 40 / 45 / 50 مانا", C_MANA], [" • "], ["المدى "], ["900", C_CD]], [["ضرر سحري "], ["70 / 105 / 140 / 175 / 210 +100% AD إضافي +50% AP", C_MAGIC], [" وبطء "], ["40%", C_MS], [" لمدة "], ["ثانيتين", C_CD]], [["يُصفَّر انتظارها عند الإطاحة أو تفجير قنبلة كاملة، ويمكنك الإلقاء وأنت في الهواء"]]], short: "طوّرها أخيرًا. احسب التكديسات قبل القفز." },
              { stats: [[["الانتظار "], ["16 / 15.5 / 15 / 14.5 / 14", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["50 / 55 / 60 / 65 / 70 مانا", C_MANA], [" • "], ["المدى "], ["550 – 700", C_CD]], [["ضرر القنبلة فيزيائي "], ["60 / 85 / 110 / 135 / 160 +80% AD إضافي +50% AP", C_PHYS]], [["كل إصابة "], ["+25% ضرر", C_PHYS], [" حتى "], ["4 ستاكات", C_CD], [" وتنفجر بعد "], ["4 ثوانٍ", C_CD], [" وانفجار القتل السلبي "], ["45 / 60 / 75 / 90 / 105 +25% AP", C_MAGIC]]], short: "كبّرها الأول. أربع إصابات وانفجار كامل." },
              { stats: [[["الانتظار "], ["100", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["المدى "], ["550 – 700", C_CD]], [["ضرر سحري "], ["225 / 275 / 325 +70% AD إضافي +100% AP", C_MAGIC]], [["زقة "], ["600", C_CD], [" وصعق "], ["0.4 / 0.55 / 0.7 ثانية", C_CD], [" وتُفتح "], ["6 / 11 / 16", C_CD]]], short: "ادفع المقتحم أو أجهز على الهارب." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'tristana' && game === 'wild-rift'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Base range "], ["575", C_CD], [" + "], ["10 per level", C_CD]], [["Attack, Skill 3 and Ult range grows"]], [["Weak early, long range late"]]], short: "Farm safe early. Range is your power." },
              { stats: [[["Cooldown "], ["17 / 16 / 15 / 14s", C_CD], [" • "], ["No mana cost"]], [["Attack speed "], ["+60 / 80 / 100 / 120%", C_MS], [" for "], ["7s", C_CD]], [["Use after the bomb to land 4 stacks"]]], short: "Max second. Bomb first, then Skill 1." },
              { stats: [[["Cooldown "], ["20 / 18 / 16 / 14s", C_CD], [" • "], ["Cost "], ["60 Mana", C_MANA]], [["Magic damage "], ["80 / 120 / 160 / 200 +80% bonus AD +50% AP", C_MAGIC], [", slow "], ["50%", C_MS], [" for "], ["2s", C_CD]], [["Resets on takedown or full-stack bomb"]]], short: "Max last. Count stacks before jumping in." },
              { stats: [[["Cooldown "], ["16 / 15 / 14 / 13s", C_CD], [" • "], ["Cost "], ["55 / 60 / 65 / 70 Mana", C_MANA]], [["Bomb physical damage "], ["80 / 110 / 140 / 170 +120% bonus AD +50% AP", C_PHYS]], [["Each hit "], ["+25% damage", C_PHYS], [" up to "], ["4 stacks", C_CD], ["; explodes after "], ["4s", C_CD], ["; passive kill blast "], ["60 / 90 / 120 / 150 +25% AP", C_MAGIC]]], short: "Max first. Four hits, full explosion." },
              { stats: [[["Cooldown "], ["70 / 65 / 60s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA]], [["Magic damage "], ["300 / 350 / 400 +70% bonus AD +100% AP", C_MAGIC]], [["Knockback and stun "], ["0.4s", C_CD], ["; unlocks "], ["5 / 9 / 13", C_CD], ["; hit adds a bomb stack"]]], short: "Peel the diver or finish the runner." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["مدى أساسي "], ["575", C_CD], [" ويزيد "], ["10 كل ليفل", C_CD]], [["يزيد مدى الضربة والمهارة 3 وUlt"]], [["ضعيفة بدري وطويلة المدى آخر الجيم"]]], short: "فارم بأمان بدري، مداك هو قوتك." },
              { stats: [[["الانتظار "], ["17 / 16 / 15 / 14", C_CD], [" ثانية"], [" • "], ["دون مانا"]], [["سرعة هجوم "], ["+60 / 80 / 100 / 120%", C_MS], [" لمدة "], ["7 ثوانٍ", C_CD]], [["فعّلها بعد القنبلة حتى تكمل 4 تكديسات"]]], short: "طوّرها ثانيًا. القنبلة أولًا ثم المهارة 1." },
              { stats: [[["الانتظار "], ["20 / 18 / 16 / 14", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["60 مانا", C_MANA]], [["ضرر سحري "], ["80 / 120 / 160 / 200 +80% AD إضافي +50% AP", C_MAGIC], [" وبطء "], ["50%", C_MS], [" لمدة "], ["ثانيتين", C_CD]], [["يُصفَّر انتظارها عند الإطاحة أو تفجير قنبلة كاملة"]]], short: "طوّرها أخيرًا. احسب التكديسات قبل القفز." },
              { stats: [[["الانتظار "], ["16 / 15 / 14 / 13", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["55 / 60 / 65 / 70 مانا", C_MANA]], [["ضرر القنبلة فيزيائي "], ["80 / 110 / 140 / 170 +120% AD إضافي +50% AP", C_PHYS]], [["كل إصابة "], ["+25% ضرر", C_PHYS], [" حتى "], ["4 ستاكات", C_CD], [" وتنفجر بعد "], ["4 ثوانٍ", C_CD], [" وانفجار القتل السلبي "], ["60 / 90 / 120 / 150 +25% AP", C_MAGIC]]], short: "كبّرها الأول. أربع إصابات وانفجار كامل." },
              { stats: [[["الانتظار "], ["70 / 65 / 60", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA]], [["ضرر سحري "], ["300 / 350 / 400 +70% AD إضافي +100% AP", C_MAGIC]], [["دفع وصعق "], ["0.4 ثانية", C_CD], [" وتُفتح "], ["5 / 9 / 13", C_CD], [" وإصابتها تُحتسب طبقة قنبلة"]]], short: "ادفع المقتحم أو أجهز على الهارب." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'trundle' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Range "], ["1400", C_CD], [" • "], ["Enemy death near you heals "], ["1.8 – 5.5% of its max health", C_HP], [" • "], ["Big dying waves are free healing"]]], short: "Stand near dying waves. Free healing." },
              { stats: [[["Cooldown "], ["3.5s", C_CD], [" • "], ["Cost "], ["20 Mana", C_MANA], [" • "], ["Bonus physical damage "], ["10 / 30 / 50 / 70 / 90 +15 / 25 / 35 / 45 / 55% AD", C_PHYS], [", slow "], ["75%", C_MS], [" for "], ["0.1s", C_CD], [" • "], ["Gain AD "], ["20 / 25 / 30 / 35 / 40", C_PHYS], [" for "], ["5s", C_CD], [", target loses half; resets attack, "], ["+25 range", C_CD]]], short: "Max first. AA then Q, repeat on turrets." },
              { stats: [[["Cooldown "], ["18 / 17 / 16 / 15 / 14s", C_CD], [" • "], ["Cost "], ["40 Mana", C_MANA], [" • "], ["Range "], ["750", C_CD], [" • "], ["Attack speed "], ["+30 / 50 / 70 / 90 / 110%", C_MS], [", move speed "], ["+20 / 28 / 36 / 44 / 52%", C_MS], [" • "], ["Healing "], ["+25%", C_HP], [" inside for "], ["8s", C_CD], ["; place it ahead when chasing"]]], short: "Max second. Fight inside your domain." },
              { stats: [[["Cooldown "], ["21 / 19.5 / 18 / 16.5 / 15s", C_CD], [" • "], ["Cost "], ["75 Mana", C_MANA], [" • "], ["Range "], ["1000", C_CD], [" • "], ["Pillar terrain "], ["6s", C_CD], [", knockback up to "], ["225", C_CD], [" • "], ["Slow nearby "], ["34 / 38 / 42 / 46 / 50%", C_MS], ["; grants no vision"]]], short: "Max last. Block the escape path." },
              { stats: [[["Cooldown "], ["120 / 100 / 80s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Range "], ["650", C_CD], [" • "], ["Magic damage and heal "], ["20 / 25 / 30% max health +2% per 100 AP", C_MAGIC], [" • "], ["Steal "], ["40% Armor and MR", C_ARMOR], [", half now, half over "], ["4s", C_CD], ["; unlocks "], ["6 / 11 / 16", C_CD]]], short: "Ult the tank after their steroid." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["المدى "], ["1400", C_CD], [" • "], ["موت عدو بجانبك يعالجك "], ["1.8 – 5.5% من صحته القصوى", C_HP], [" • "], ["الموجة الكبيرة التي تموت تمنح علاجًا مجانيًا"]]], short: "قِف بجانب موجة تموت للحصول على علاج مجاني." },
              { stats: [[["الانتظار "], ["3.5", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["20 مانا", C_MANA], [" • "], ["ضرر فيزيائي إضافي "], ["10 / 30 / 50 / 70 / 90 +15 / 25 / 35 / 45 / 55% AD", C_PHYS], [" وبطء "], ["75%", C_MS], [" لمدة "], ["0.1 ثانية", C_CD], [" • "], ["تكسب AD "], ["20 / 25 / 30 / 35 / 40", C_PHYS], [" لمدة "], ["5 ثوانٍ", C_CD], [" ويخسر الهدف نصفها؛ مع إعادة ضبط ومدى "], ["+25", C_CD]]], short: "كبّرها الأول. AA وبعدها Q، وكرر على البرج." },
              { stats: [[["الانتظار "], ["18 / 17 / 16 / 15 / 14", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["40 مانا", C_MANA], [" • "], ["المدى "], ["750", C_CD], [" • "], ["سرعة هجوم "], ["+30 / 50 / 70 / 90 / 110%", C_MS], [" وسرعة حركة "], ["+20 / 28 / 36 / 44 / 52%", C_MS], [" • "], ["علاج "], ["+25%", C_HP], [" جواها لمدة "], ["8 ثوانٍ", C_CD], ["؛ ضعها أمامك أثناء المطاردة"]]], short: "طوّرها ثانيًا. قاتِل داخل منطقتك." },
              { stats: [[["الانتظار "], ["21 / 19.5 / 18 / 16.5 / 15", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["75 مانا", C_MANA], [" • "], ["المدى "], ["1000", C_CD], [" • "], ["عمود حيطة "], ["6 ثوانٍ", C_CD], [" ودفعة حتى "], ["225", C_CD], [" • "], ["إبطاء مَن حوله "], ["34 / 38 / 42 / 46 / 50%", C_MS], ["؛ ولا يمنح رؤية"]]], short: "طوّرها أخيرًا. أغلق طريق الهروب." },
              { stats: [[["الانتظار "], ["120 / 100 / 80", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["المدى "], ["650", C_CD], [" • "], ["ضرر سحري وعلاج "], ["20 / 25 / 30% من الصحة القصوى +2% لكل 100 AP", C_MAGIC], [" • "], ["سرقة "], ["40% Armor وMR", C_ARMOR], [" نصها فورًا ونصها على "], ["4 ثوانٍ", C_CD], [" ويُفتح "], ["6 / 11 / 16", C_CD]]], short: "اضرب R على التانك بعد مهارة دروعه." }
            ]
        )


        : activeChamp.id.toLowerCase() === 'tryndamere' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Fury "], ["5", C_PHYS], [" per attack, "], ["10", C_PHYS], [" per crit or kill, max "], ["100", C_PHYS], [" • "], ["Crit chance "], ["0.5% per Fury", C_PHYS], [", up to "], ["+50%", C_PHYS], [" • "], ["Decays after "], ["8s", C_CD], [" out of combat"]]], short: "Charge Fury on the wave before fighting." },
              { stats: [[["Cooldown "], ["12s", C_CD], [" • "], ["Cost all Fury"], [" • "], ["Bonus AD up to "], ["20 / 35 / 50 / 65 / 80", C_PHYS], [" at 90% missing health • "], ["Heal "], ["30 / 40 / 50 / 60 / 70", C_HP], [" + "], ["0.5 / 0.95 / 1.4 / 1.85 / 2.3 per Fury", C_HP], [", max "], ["80 / 135 / 190 / 245 / 300", C_HP]]], short: "Max first. Heal as you leave, not while swinging." },
              { stats: [[["Cooldown "], ["14s", C_CD], [" • "], ["No cost"], [" • "], ["Range "], ["850", C_CD], [" • "], ["Bonus AD cut "], ["20 / 35 / 50 / 65 / 80", C_PHYS], [" for "], ["4s", C_CD], [" • "], ["Slow facing away "], ["30 / 35 / 40 / 45 / 50%", C_MS], [" for "], ["3.25s", C_CD]]], short: "Max last. Hold it for the back-turn." },
              { stats: [[["Cooldown "], ["12 / 11 / 10 / 9 / 8s", C_CD], [" • "], ["No cost"], [" • "], ["Range "], ["660", C_CD], [" • "], ["Physical damage "], ["80 / 120 / 160 / 200 / 240 +100% bonus AD +80% AP", C_PHYS], [" • "], ["Fury "], ["2", C_PHYS], [" per enemy, "], ["5", C_PHYS], [" per champion • crit cuts cooldown "], ["0.75s", C_CD], [", "], ["1.5s", C_CD], [" on champions"]]], short: "Max second. Crits bring the spin back." },
              { stats: [[["Cooldown "], ["120 / 100 / 80s", C_CD], [" • "], ["No cost"], [" • "], ["Duration "], ["5s", C_CD], [" • "], ["Health cannot drop below "], ["30 / 50 / 70", C_HP], [" • "], ["Fury at once "], ["50 / 75 / 100", C_PHYS], ["; castable while locked down, unlocks "], ["6 / 11 / 16", C_CD]]], short: "Press it late, heal with Q before it ends." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["Fury "], ["5", C_PHYS], [" على الضربة و"], ["10", C_PHYS], [" عند الضربة الحرجة أو القتل حتى "], ["100", C_PHYS], [" • "], ["فرصة كريت "], ["0.5% لكل Fury", C_PHYS], [" حتى "], ["+50%", C_PHYS], [" • "], ["بيقل بعد "], ["8", C_CD], [" ثوانٍ خارج القتال"]]], short: "اشحن Fury على الموجة قبل الخناقة." },
              { stats: [[["الانتظار "], ["12", C_CD], [" ثانية"], [" • "], ["التكلفة كل الـ Fury"], [" • "], ["AD إضافي حتى "], ["20 / 35 / 50 / 65 / 80", C_PHYS], [" عند 90% صحة ناقصة • "], ["علاج "], ["30 / 40 / 50 / 60 / 70", C_HP], [" زائد "], ["0.5 / 0.95 / 1.4 / 1.85 / 2.3 لكل Fury", C_HP], [" حتى "], ["80 / 135 / 190 / 245 / 300", C_HP]]], short: "طوّرها أولًا. عالج وأنت منسحب لا وأنت تضرب." },
              { stats: [[["الانتظار "], ["14", C_CD], [" ثانية"], [" • "], ["دون تكلفة"], [" • "], ["المدى "], ["850", C_CD], [" • "], ["خفض Bonus AD "], ["20 / 35 / 50 / 65 / 80", C_PHYS], [" لمدة "], ["4", C_CD], [" ثوانٍ • "], ["إبطاء مَن يدير ظهره "], ["30 / 35 / 40 / 45 / 50%", C_MS], [" لمدة "], ["3.25", C_CD], [" ثانية"]]], short: "طوّرها أخيرًا. احفظها لحظة التفاف الظهر." },
              { stats: [[["الانتظار "], ["12 / 11 / 10 / 9 / 8", C_CD], [" ثوانٍ"], [" • "], ["دون تكلفة"], [" • "], ["المدى "], ["660", C_CD], [" • "], ["ضرر فيزيائي "], ["80 / 120 / 160 / 200 / 240 +100% AD إضافي +80% AP", C_PHYS], [" • "], ["Fury "], ["2", C_PHYS], [" عن كل عدو و"], ["5", C_PHYS], [" عن البطل • الضربة الحرجة تقلّل الانتظار "], ["0.75", C_CD], [" ثانية و"], ["1.5", C_CD], [" على الأبطال"]]], short: "طوّرها ثانيًا. الضربة الحرجة تُعيد الاندفاعة." },
              { stats: [[["الانتظار "], ["120 / 100 / 80", C_CD], [" ثانية"], [" • "], ["دون تكلفة"], [" • "], ["المدة "], ["5", C_CD], [" ثوانٍ • "], ["لا تنزل الصحة تحت "], ["30 / 50 / 70", C_HP], [" • "], ["Fury فورًا "], ["50 / 75 / 100", C_PHYS], [" وتُفعَّل وأنت مثبّت وتُفتح "], ["6 / 11 / 16", C_CD]]], short: "اضغطها متأخر وعالج بـ Q قبل ما تخلص." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'tryndamere' && game === 'wild-rift'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Crit chance "], ["0.5% per Fury", C_PHYS], [", up to "], ["+50%", C_PHYS], [" at "], ["100 Fury", C_PHYS], [" • "], ["Crit above "], ["100%", C_PHYS], [" converts to AD, "], ["1 per 1%", C_PHYS], [" • "], ["Fury from attacks, crits and kills"]]], short: "Charge Fury before fighting; excess crit becomes AD." },
              { stats: [[["Cooldown "], ["10.5s", C_CD], [" • "], ["Cost all Fury"], [" • "], ["Bonus AD "], ["0.3 / 0.5 / 0.7 / 0.9", C_PHYS], [" per 1% health missing • "], ["Heal "], ["55 / 65 / 75 / 85 +30% AP", C_HP], [" + "], ["1.5 / 2.1 / 2.7 / 3.3 per Fury", C_HP], [", max "], ["205 / 275 / 345 / 415", C_HP]]], short: "Max first. Heal as you leave, not while swinging." },
              { stats: [[["Cooldown "], ["12s", C_CD], [" • "], ["No cost"], [" • "], ["AD cut "], ["20 / 40 / 60 / 80", C_PHYS], [" for "], ["3s", C_CD], [" • "], ["Slow moving away "], ["25 / 30 / 35 / 40%", C_MS]]], short: "Max last. Hold it for the back-turn." },
              { stats: [[["Cooldown "], ["11 / 10 / 9 / 8s", C_CD], [" • "], ["No cost"], [" • "], ["Physical damage "], ["80 / 130 / 180 / 230 +110% bonus AD +80% AP", C_PHYS], [" • "], ["Fury "], ["4", C_PHYS], [" per enemy hit • crit cuts cooldown "], ["1s", C_CD], [", "], ["2s", C_CD], [" on champions; crosses terrain"]]], short: "Max second. Spin through waves to charge Fury." },
              { stats: [[["Cooldown "], ["90 / 80 / 70s", C_CD], [" • "], ["No cost"], [" • "], ["Cannot die for "], ["5s", C_CD], [" • "], ["Fury at once "], ["50 / 75 / 100", C_PHYS], ["; castable while crowd controlled, unlocks "], ["5 / 9 / 13", C_CD]]], short: "Press it late, heal with Skill 1 before it ends." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["فرصة كريت "], ["0.5% لكل Fury", C_PHYS], [" حتى "], ["+50%", C_PHYS], [" عند "], ["100 Fury", C_PHYS], [" • "], ["الضربة الحرجة فوق "], ["100%", C_PHYS], [" تتحوّل إلى AD بمعدل "], ["1 لكل 1%", C_PHYS], [" • "], ["Fury من الضربات والكريت والقتل"]]], short: "اشحن Fury قبل القتال، وتتحوّل الضربة الحرجة الزائدة إلى AD." },
              { stats: [[["الانتظار "], ["10.5", C_CD], [" ثانية"], [" • "], ["التكلفة كل الـ Fury"], [" • "], ["AD إضافي "], ["0.3 / 0.5 / 0.7 / 0.9", C_PHYS], [" عن كل 1% صحة ناقصة • "], ["علاج "], ["55 / 65 / 75 / 85 +30% AP", C_HP], [" زائد "], ["1.5 / 2.1 / 2.7 / 3.3 لكل Fury", C_HP], [" حتى "], ["205 / 275 / 345 / 415", C_HP]]], short: "طوّرها أولًا. عالج وأنت منسحب لا وأنت تضرب." },
              { stats: [[["الانتظار "], ["12", C_CD], [" ثانية"], [" • "], ["دون تكلفة"], [" • "], ["خفض AD "], ["20 / 40 / 60 / 80", C_PHYS], [" لمدة "], ["3", C_CD], [" ثوانٍ • "], ["إبطاء مَن يبتعد "], ["25 / 30 / 35 / 40%", C_MS]]], short: "طوّرها أخيرًا. احفظها لحظة التفاف الظهر." },
              { stats: [[["الانتظار "], ["11 / 10 / 9 / 8", C_CD], [" ثوانٍ"], [" • "], ["دون تكلفة"], [" • "], ["ضرر فيزيائي "], ["80 / 130 / 180 / 230 +110% AD إضافي +80% AP", C_PHYS], [" • "], ["Fury "], ["4", C_PHYS], [" عن كل عدو • الضربة الحرجة تقلّل الانتظار "], ["1", C_CD], [" ثانية و"], ["2", C_CD], [" على الأبطال وتعبر التضاريس"]]], short: "طوّرها ثانيًا. اندفع وسط الموجة لشحن Fury." },
              { stats: [[["الانتظار "], ["90 / 80 / 70", C_CD], [" ثانية"], [" • "], ["دون تكلفة"], [" • "], ["لا تموت لمدة "], ["5", C_CD], [" ثوانٍ • "], ["Fury فورًا "], ["50 / 75 / 100", C_PHYS], [" وتُفعَّل وأنت مُعطَّل وتُفتح "], ["5 / 9 / 13", C_CD]]], short: "اضغطها متأخر وعالج بالمهارة 1 قبل ما تخلص." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'twistedfate' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Bonus gold "], ["1 – 6", C_ARMOR], [" on every unit kill • clean farming becomes an item lead"]]], short: "Farm clean; every last hit pays extra." },
              { stats: [[["Cooldown "], ["6 / 5.75 / 5.5 / 5.25 / 5s", C_CD], [" • "], ["Cost "], ["60 / 70 / 80 / 90 / 100 Mana", C_MANA], [" • "], ["Range "], ["1450", C_CD], [" • "], ["Magic damage "], ["60 / 105 / 150 / 195 / 240 +85% AP +50% bonus AD", C_MAGIC], [" per card, three cards"]]], short: "Max first. Angle through wave and enemy." },
              { stats: [[["Cooldown "], ["6s", C_CD], [" • "], ["Cost "], ["50 / 55 / 60 / 65 / 70 Mana", C_MANA], [" • "], ["Blue "], ["40 / 60 / 80 / 100 / 120", C_MAGIC], [" damage, restores "], ["70 / 90 / 110 / 130 / 150 Mana", C_MANA], [" • "], ["Red "], ["30 / 45 / 60 / 75 / 90", C_MAGIC], [" AoE, slow "], ["30 / 35 / 40 / 45 / 50%", C_MS], [" for "], ["2.5s", C_CD], [" • "], ["Gold "], ["15 / 22.5 / 30 / 37.5 / 45", C_MAGIC], [" damage, stun "], ["1 / 1.25 / 1.5 / 1.75 / 2s", C_CD]]], short: "Max second. Blue mana, Red wave, Gold fight." },
              { stats: [[["No cost"], [" • "], ["Attack speed "], ["15 / 25 / 35 / 45 / 55%", C_PHYS], [" • "], ["Every fourth attack magic damage "], ["65 / 90 / 115 / 140 / 165 +40% AP +20% bonus AD", C_MAGIC], [", half against structures"]]], short: "Max last. Prime the fourth hit with Gold." },
              { stats: [[["Cooldown "], ["170 / 140 / 110s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Reveal "], ["6 / 8 / 10s", C_CD], [" • "], ["Gate up to "], ["5500", C_CD], [" range after "], ["1.5s", C_CD], [" channel, unlocks "], ["6 / 11 / 16", C_CD]]], short: "Lock Gold before Gate, land on the flank." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["دهب زيادة "], ["1 – 6", C_ARMOR], [" عند كل قتل لوحدة • والجمع النظيف يتحوّل إلى تقدّم في الأدوات"]]], short: "اجمع بنظافة، فكل ضربة أخيرة تمنح ذهبًا إضافيًا." },
              { stats: [[["الانتظار "], ["6 / 5.75 / 5.5 / 5.25 / 5", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["60 / 70 / 80 / 90 / 100 مانا", C_MANA], [" • "], ["المدى "], ["1450", C_CD], [" • "], ["ضرر سحري "], ["60 / 105 / 150 / 195 / 240 +85% AP +50% AD إضافي", C_MAGIC], [" لكل كارت، تلات كروت"]]], short: "كبّرها الأول. صوب على الموجة والخصم مع بعض." },
              { stats: [[["الانتظار "], ["6", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 55 / 60 / 65 / 70 مانا", C_MANA], [" • "], ["أزرق "], ["40 / 60 / 80 / 100 / 120", C_MAGIC], [" ضرر ويُعيد "], ["70 / 90 / 110 / 130 / 150 مانا", C_MANA], [" • "], ["أحمر "], ["30 / 45 / 60 / 75 / 90", C_MAGIC], [" منطقة وبطء "], ["30 / 35 / 40 / 45 / 50%", C_MS], [" لمدة "], ["2.5", C_CD], [" ثانية • "], ["ذهبي "], ["15 / 22.5 / 30 / 37.5 / 45", C_MAGIC], [" ضرر وستن "], ["1 / 1.25 / 1.5 / 1.75 / 2", C_CD], [" ثانية"]]], short: "طوّرها ثانيًا. الأزرق للمانا، والأحمر للموجة، والذهبي للقتال." },
              { stats: [[["دون تكلفة"], [" • "], ["سرعة هجوم "], ["15 / 25 / 35 / 45 / 55%", C_PHYS], [" • "], ["كل رابع ضربة ضرر سحري "], ["65 / 90 / 115 / 140 / 165 +40% AP +20% AD إضافي", C_MAGIC], [" ونصه ضد المباني"]]], short: "طوّرها أخيرًا. جهّز الضربة الرابعة مع البطاقة الذهبية." },
              { stats: [[["الانتظار "], ["170 / 140 / 110", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["كشف "], ["6 / 8 / 10", C_CD], [" ثوانٍ"], [" • "], ["Gate حتى "], ["5500", C_CD], [" مسافة بعد قناة "], ["1.5", C_CD], [" ثانية ويُفتح "], ["6 / 11 / 16", C_CD]]], short: "اقفل الذهبي قبل Gate وانزل على الطرف." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'twistedfate' && game === 'wild-rift'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Bonus gold "], ["1 – 9", C_ARMOR], [" on every unit kill • clean farming becomes an item lead"]]], short: "Farm clean; every last hit pays extra." },
              { stats: [[["Cooldown "], ["6s", C_CD], [" • "], ["Cost "], ["60 / 70 / 80 / 90 Mana", C_MANA], [" • "], ["Magic damage "], ["60 / 120 / 180 / 240 +70% AP", C_MAGIC], [" per card, three cards"]]], short: "Max first. Angle through wave and enemy." },
              { stats: [[["Cooldown "], ["7 / 6 / 6 / 5s", C_CD], [" • "], ["Cost "], ["40 / 60 / 80 / 100 Mana", C_MANA], [" • "], ["Red "], ["30 / 50 / 70 / 90", C_MAGIC], [" AoE, slow "], ["35 / 40 / 45 / 50%", C_MS], [" for "], ["3s", C_CD], [" • "], ["Blue "], ["40 / 65 / 90 / 115", C_MAGIC], [" damage, restores "], ["60 / 90 / 120 / 150 Mana", C_MANA], [" • "], ["Gold "], ["15 / 25 / 35 / 45", C_MAGIC], [" damage, stun "], ["1.25 / 1.5 / 1.75 / 2s", C_CD]]], short: "Max second. Blue mana, Red wave, Gold fight." },
              { stats: [[["Cooldown "], ["17 / 16 / 15 / 14s", C_CD], [" • "], ["Cost "], ["50 Mana", C_MANA], [" • "], ["Passive attack speed "], ["15 / 20 / 25 / 30%", C_PHYS], [" • "], ["Every fourth attack magic damage "], ["50 / 80 / 110 / 140 +35% AP", C_MAGIC], [" • "], ["Active attack speed "], ["20 / 25 / 30 / 35%", C_PHYS], [" for "], ["3s", C_CD], [", champion hits roll gold dice"]]], short: "Max last. Activate before trading or turrets." },
              { stats: [[["Cooldown "], ["100 / 90 / 80s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Reveal "], ["6 / 7 / 8s", C_CD], [" • "], ["Gate teleport after "], ["1.5s", C_CD], [" channel, unlocks "], ["5 / 9 / 13", C_CD]]], short: "Lock Gold before Ult, land on the flank." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["دهب زيادة "], ["1 – 9", C_ARMOR], [" عند كل قتل لوحدة • والجمع النظيف يتحوّل إلى تقدّم في الأدوات"]]], short: "اجمع بنظافة، فكل ضربة أخيرة تمنح ذهبًا إضافيًا." },
              { stats: [[["الانتظار "], ["6", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["60 / 70 / 80 / 90 مانا", C_MANA], [" • "], ["ضرر سحري "], ["60 / 120 / 180 / 240 +70% AP", C_MAGIC], [" لكل كارت، تلات كروت"]]], short: "كبّرها الأول. صوب على الموجة والخصم مع بعض." },
              { stats: [[["الانتظار "], ["7 / 6 / 6 / 5", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["40 / 60 / 80 / 100 مانا", C_MANA], [" • "], ["أحمر "], ["30 / 50 / 70 / 90", C_MAGIC], [" منطقة وبطء "], ["35 / 40 / 45 / 50%", C_MS], [" لمدة "], ["3", C_CD], [" ثوانٍ • "], ["أزرق "], ["40 / 65 / 90 / 115", C_MAGIC], [" ضرر ويُعيد "], ["60 / 90 / 120 / 150 مانا", C_MANA], [" • "], ["ذهبي "], ["15 / 25 / 35 / 45", C_MAGIC], [" ضرر وصعق "], ["1.25 / 1.5 / 1.75 / 2", C_CD], [" ثانية"]]], short: "طوّرها ثانيًا. الأزرق للمانا، والأحمر للموجة، والذهبي للقتال." },
              { stats: [[["الانتظار "], ["17 / 16 / 15 / 14", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["50 مانا", C_MANA], [" • "], ["سرعة هجوم كامنة "], ["15 / 20 / 25 / 30%", C_PHYS], [" • "], ["كل رابع ضربة ضرر سحري "], ["50 / 80 / 110 / 140 +35% AP", C_MAGIC], [" • "], ["تفعيل سرعة هجوم "], ["20 / 25 / 30 / 35%", C_PHYS], [" لمدة "], ["3", C_CD], [" ثوانٍ، وضرب البطل يُلقي نرد الذهب"]]], short: "طوّرها أخيرًا. فعّلها قبل التبادل أو ضرب البرج." },
              { stats: [[["الانتظار "], ["100 / 90 / 80", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["كشف "], ["6 / 7 / 8", C_CD], [" ثوانٍ"], [" • "], ["انتقال Gate بعد قناة "], ["1.5", C_CD], [" ثانية ويُفتح "], ["5 / 9 / 13", C_CD]]], short: "اقفل الذهبي قبل Ult وانزل على الطرف." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'twitch' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["True damage "], ["1 – 5 +3% AP", C_PHYS], [" per second for "], ["6s", C_CD], [", up to "], ["6 stacks", C_PHYS], [" • every stack feeds E"]]], short: "Keep hitting the same target; stacks are E fuel." },
              { stats: [[["Cooldown "], ["16s", C_CD], [" • "], ["Cost "], ["40 Mana", C_MANA], [" • "], ["Camouflage "], ["10 / 11 / 12 / 13 / 14s", C_CD], [", Move Speed "], ["10%", C_MS], [" up to "], ["30%", C_MS], [" toward unseen enemies • exit Attack Speed "], ["40 / 45 / 50 / 55 / 60%", C_PHYS], [" for "], ["6s", C_CD], [", poisoned kill resets"]]], short: "Max second. Flank in, reveal with an attack." },
              { stats: [[["Cooldown "], ["13 / 12 / 11 / 10 / 9s", C_CD], [" • "], ["Cost "], ["70 Mana", C_MANA], [" • "], ["Range "], ["950", C_CD], [" • "], ["Cloud "], ["3s", C_CD], [", slow "], ["30 / 35 / 40 / 45 / 50%", C_MS], [", stack on hit and each second, up to "], ["4 stacks", C_PHYS], [" from the cask"]]], short: "Max last. Throw on the escape path." },
              { stats: [[["Cooldown "], ["12 / 11 / 10 / 9 / 8s", C_CD], [" • "], ["Cost "], ["50 / 60 / 70 / 80 / 90 Mana", C_MANA], [" • "], ["Range "], ["1200", C_CD], [" • "], ["Physical damage "], ["20 / 30 / 40 / 50 / 60", C_PHYS], [" plus per stack "], ["15 / 20 / 25 / 30 / 35 +35% bonus AD", C_PHYS], [" and "], ["35% AP", C_MAGIC], [" magic"]]], short: "Max first. Wait for 4 – 6 stacks." },
              { stats: [[["Cooldown "], ["90s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["6s", C_CD], [" of "], ["+300 range", C_CD], [" and "], ["+30 / 45 / 60 AD", C_PHYS], [", piercing bolts, damage falls "], ["10%", C_PHYS], [" per enemy down to "], ["60%", C_PHYS], [", unlocks "], ["6 / 11 / 16", C_CD]]], short: "Cast R in camouflage, then reveal firing." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["ضرر حقيقي "], ["1 – 5 +3% AP", C_PHYS], [" كل ثانية لمدة "], ["6", C_CD], [" ثوانٍ، حتى "], ["6 ستاكات", C_PHYS], [" • كل ستاك وقود لـ E"]]], short: "كمّل على نفس الهدف، الستاكات وقود E." },
              { stats: [[["الانتظار "], ["16", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["40 مانا", C_MANA], [" • "], ["تمويه "], ["10 / 11 / 12 / 13 / 14", C_CD], [" ثانية وسرعة حركة "], ["10%", C_MS], [" حتى "], ["30%", C_MS], [" باتجاه عدو لا يراك • وسرعة هجوم الخروج "], ["40 / 45 / 50 / 55 / 60%", C_PHYS], [" لمدة "], ["6", C_CD], [" ثوانٍ، وقتل هدف مسموم يصفّر انتظارها"]]], short: "طوّرها ثانيًا. ادخل من الجانب واظهر بضربة." },
              { stats: [[["الانتظار "], ["13 / 12 / 11 / 10 / 9", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["70 مانا", C_MANA], [" • "], ["المدى "], ["950", C_CD], [" • "], ["سحابة "], ["3", C_CD], [" ثوانٍ وإبطاء "], ["30 / 35 / 40 / 45 / 50%", C_MS], [" وتكديسة عند الإصابة وفي كل ثانية، حتى "], ["4 ستاكات", C_PHYS], [" منها لوحدها"]]], short: "طوّرها أخيرًا. ارمِها على طريق الهروب." },
              { stats: [[["الانتظار "], ["12 / 11 / 10 / 9 / 8", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 60 / 70 / 80 / 90 مانا", C_MANA], [" • "], ["المدى "], ["1200", C_CD], [" • "], ["ضرر فيزيائي "], ["20 / 30 / 40 / 50 / 60", C_PHYS], [" زائد لكل ستاك "], ["15 / 20 / 25 / 30 / 35 +35% AD إضافي", C_PHYS], [" وضرر سحري "], ["35% AP", C_MAGIC]]], short: "كبّرها الأول. استنى 4 – 6 ستاكات." },
              { stats: [[["الانتظار "], ["90", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["6", C_CD], [" ثوانٍ ومدى إضافي "], ["300", C_CD], [" وAD إضافي "], ["30 / 45 / 60", C_PHYS], [" وطلقات مخترقة ضررها بيقل "], ["10%", C_PHYS], [" مع كل عدو حتى "], ["60%", C_PHYS], [" وتُفتح "], ["6 / 11 / 16", C_CD]]], short: "فعّل R أثناء التمويه ثم اظهر وأنت تضرب." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'twitch' && game === 'wild-rift'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["True damage "], ["1 – 5 +3% AP", C_PHYS], [" per second for "], ["5s", C_CD], [", up to "], ["5 stacks", C_PHYS], [" • full stacks spread Skill 3"]]], short: "Keep hitting the same target; stacks are Skill 3 fuel." },
              { stats: [[["Cooldown "], ["15s", C_CD], [" • "], ["Cost "], ["40 Mana", C_MANA], [" • "], ["Camouflage "], ["8 / 9 / 10 / 11s", C_CD], [", Move Speed "], ["10%", C_MS], [" up to "], ["20%", C_MS], [" while unseen • exit Attack Speed "], ["35 / 40 / 45 / 50%", C_PHYS], [" for "], ["6s", C_CD], [", poisoned kill resets"]]], short: "Max second. Flank in, reveal with an attack." },
              { stats: [[["Cooldown "], ["12 / 11 / 10 / 9s", C_CD], [" • "], ["Cost "], ["70 Mana", C_MANA], [" • "], ["Pool "], ["3s", C_CD], [", slow "], ["30 / 35 / 40 / 45%", C_MS], [", stack on landing and each second, grants vision"]]], short: "Max last. Throw on the escape path." },
              { stats: [[["Cooldown "], ["16 / 15 / 14 / 13s", C_CD], [" • "], ["Cost "], ["35 / 45 / 55 / 65 Mana", C_MANA], [" • "], ["Physical damage "], ["30 / 40 / 50 / 60", C_PHYS], [" plus per stack "], ["20 / 25 / 30 / 35 +35% bonus AD", C_PHYS], [" and "], ["35% AP", C_MAGIC], [" magic, needs poisoned enemy within "], ["1200", C_CD]]], short: "Max first. Wait for 3 – 5 stacks." },
              { stats: [[["Cooldown "], ["75 / 70 / 65s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["6s", C_CD], [" of "], ["+225 range", C_CD], [" and "], ["+20 / 35 / 50 AD", C_PHYS], [", piercing bolts, unlocks "], ["5 / 9 / 13", C_CD]]], short: "Reveal first, then Ult through the line." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["ضرر حقيقي "], ["1 – 5 +3% AP", C_PHYS], [" كل ثانية لمدة "], ["5", C_CD], [" ثوانٍ، حتى "], ["5 شحنات", C_PHYS], [" • الشحنات الكاملة بتنشر المهارة 3"]]], short: "كمّل على نفس الهدف، الشحنات وقود المهارة 3." },
              { stats: [[["الانتظار "], ["15", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["40 مانا", C_MANA], [" • "], ["تمويه "], ["8 / 9 / 10 / 11", C_CD], [" ثوانٍ وسرعة حركة "], ["10%", C_MS], [" حتى "], ["20%", C_MS], [" طالما لا يراك أحد • وسرعة هجوم الخروج "], ["35 / 40 / 45 / 50%", C_PHYS], [" لمدة "], ["6", C_CD], [" ثوانٍ، وقتل هدف مسموم يصفّر انتظارها"]]], short: "طوّرها ثانيًا. ادخل من الجانب واظهر بضربة." },
              { stats: [[["الانتظار "], ["12 / 11 / 10 / 9", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["70 مانا", C_MANA], [" • "], ["بركة "], ["3", C_CD], [" ثوانٍ وإبطاء "], ["30 / 35 / 40 / 45%", C_MS], [" وشحنة عند الهبوط وفي كل ثانية وتكشف المنطقة"]]], short: "طوّرها أخيرًا. ارمِها على طريق الهروب." },
              { stats: [[["الانتظار "], ["16 / 15 / 14 / 13", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["35 / 45 / 55 / 65 مانا", C_MANA], [" • "], ["ضرر فيزيائي "], ["30 / 40 / 50 / 60", C_PHYS], [" زائد لكل شحنة "], ["20 / 25 / 30 / 35 +35% AD إضافي", C_PHYS], [" وضرر سحري "], ["35% AP", C_MAGIC], [" ولازم مسموم في مدى "], ["1200", C_CD]]], short: "كبّرها الأول. استنى 3 – 5 شحنات." },
              { stats: [[["الانتظار "], ["75 / 70 / 65", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["6", C_CD], [" ثوانٍ ومدى إضافي "], ["225", C_CD], [" وAD إضافي "], ["20 / 35 / 50", C_PHYS], [" وضربات مخترقة ويُفتح "], ["5 / 9 / 13", C_CD]]], short: "اظهر الأول وبعدين Ult على الخط كله." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'thresh' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Souls grant "], ["+1 Armor", C_ARMOR], [" and "], ["+1 AP", C_MAGIC], [" each"]], [["No Armor per level; epic monsters drop "], ["2 Souls", C_CD]], [["Collect near you or your lantern"]]], short: "Collect Souls safely. They are your Armor." },
              { stats: [[["Cooldown "], ["19 / 16.5 / 14 / 11.5 / 9s", C_CD], [" • "], ["Cost "], ["70 Mana", C_MANA]], [["Magic damage "], ["100 / 150 / 200 / 250 / 300 +90% AP", C_MAGIC]], [["Stun and reveal "], ["1.5s", C_CD], [", tugs twice; hit cuts cooldown "], ["2s", C_CD], ["; recast dashes in"]]], short: "Max first. Only recast if team follows." },
              { stats: [[["Cooldown "], ["21 / 20 / 19 / 18 / 17s", C_CD], [" • "], ["Cost "], ["50 / 55 / 60 / 65 / 70 Mana", C_MANA], [" • "], ["Range "], ["950", C_CD]], [["Shield "], ["50 / 70 / 90 / 110 / 130 +2 per Soul", C_HP], [" for "], ["4s", C_CD]], [["Lantern lasts "], ["6s", C_CD], [", sight and Soul pickup; ally clicks to dash to you"]]], short: "Max last. Throw before they are stunned." },
              { stats: [[["Cooldown "], ["13 / 12.25 / 11.5 / 10.75 / 10s", C_CD], [" • "], ["Cost "], ["60 / 65 / 70 / 75 / 80 Mana", C_MANA]], [["Active magic damage "], ["65 / 110 / 155 / 200 / 245 +60% AP", C_MAGIC], [", slow "], ["20 / 25 / 30 / 35 / 40%", C_MS], [" for "], ["1s", C_CD]], [["Charged attack "], ["1.7 per Soul up to 90 / 120 / 150 / 180 / 210% AD", C_MAGIC], [" over "], ["10s", C_CD]]], short: "Max second. Save it to stop dashes." },
              { stats: [[["Cooldown "], ["120 / 100 / 80s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Unlocks "], ["6 / 11 / 16", C_CD]], [["Wall break magic damage "], ["200 / 350 / 500 +100% AP", C_MAGIC], [", slow "], ["99%", C_MS], [" for "], ["2s", C_CD]], [["Walls last "], ["5s", C_CD], ["; later walls deal no damage, slow "], ["1s", C_CD]]], short: "Hook first, then Flay them into a wall." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["كل روح "], ["+1 Armor", C_ARMOR], [" و"], ["+1 AP", C_MAGIC]], [["لا يوجد Armor من المستوى، وتترك الوحوش الملحمية "], ["روحين", C_CD]], [["تُجمع بجانبك أو بجانب الفانوس"]]], short: "اجمع الأرواح بأمان، هي درعك." },
              { stats: [[["الانتظار "], ["19 / 16.5 / 14 / 11.5 / 9", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["70 مانا", C_MANA]], [["ضرر سحري "], ["100 / 150 / 200 / 250 / 300 +90% AP", C_MAGIC]], [["صعق وكشف "], ["1.5 ثانية", C_CD], [" وسحب مرتين، والإصابة تقلّل الانتظار "], ["ثانيتين", C_CD], [" وإعادة الكاست طيران للهدف"]]], short: "طوّرها أولًا. لا تطِر إلا إذا كان فريقك سيكمل." },
              { stats: [[["الانتظار "], ["21 / 20 / 19 / 18 / 17", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["50 / 55 / 60 / 65 / 70 مانا", C_MANA], [" • "], ["المدى "], ["950", C_CD]], [["درع "], ["50 / 70 / 90 / 110 / 130 +2 لكل روح", C_HP], [" لمدة "], ["4 ثوانٍ", C_CD]], [["يبقى الفانوس "], ["6 ثوانٍ", C_CD], [" ويكشف ويجمع الأرواح، ويمكن للحليف الضغط عليه والطيران إليك"]]], short: "طوّرها أخيرًا. ارمِها قبل الصعق." },
              { stats: [[["الانتظار "], ["13 / 12.25 / 11.5 / 10.75 / 10", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["60 / 65 / 70 / 75 / 80 مانا", C_MANA]], [["ضرر سحري "], ["65 / 110 / 155 / 200 / 245 +60% AP", C_MAGIC], [" وبطء "], ["20 / 25 / 30 / 35 / 40%", C_MS], [" لمدة "], ["ثانية", C_CD]], [["ضربة مشحونة "], ["1.7 لكل روح حتى 90 / 120 / 150 / 180 / 210% AD", C_MAGIC], [" خلال "], ["10 ثوانٍ", C_CD]]], short: "طوّرها ثانيًا. احفظها لقطع الاندفاعات." },
              { stats: [[["الانتظار "], ["120 / 100 / 80", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["يُفتح "], ["6 / 11 / 16", C_CD]], [["كسر الجدار يلحق ضررًا سحريًا "], ["200 / 350 / 500 +100% AP", C_MAGIC], [" وبطء "], ["99%", C_MS], [" لمدة "], ["ثانيتين", C_CD]], [["تبقى الجدران "], ["5 ثوانٍ", C_CD], [" وباقي الجدران دون ضرر وإبطاء "], ["ثانية", C_CD]]], short: "امسك بالخطاف وبعدين ازقه في حيطة." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'thresh' && game === 'wild-rift'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["Souls grant "], ["+2 Armor", C_ARMOR], [" and "], ["+2 AP", C_MAGIC], [" each"]], [["No Armor per level"]], [["Collect near you or your lantern"]]], short: "Collect Souls safely. They are your Armor." },
              { stats: [[["Cooldown "], ["18 / 15 / 12 / 9s", C_CD], [" • "], ["Cost "], ["70 Mana", C_MANA]], [["Magic damage "], ["100 / 160 / 220 / 280 +80% AP", C_MAGIC]], [["Stun and reveal "], ["1.5s", C_CD], [", tugs twice; hit cuts cooldown "], ["2s", C_CD], ["; recast dashes in"]]], short: "Max second. Only recast if team follows." },
              { stats: [[["Cooldown "], ["21 / 19 / 17 / 15s", C_CD], [" • "], ["Cost "], ["50 / 55 / 60 / 65 Mana", C_MANA]], [["Shield "], ["50 / 90 / 130 / 170 +2 per Soul", C_HP], [" for "], ["4s", C_CD]], [["Lantern lasts "], ["6s", C_CD], [", sight and Soul pickup; ally taps minion button to dash to you"]]], short: "Max last. Throw before they are stunned." },
              { stats: [[["Cooldown "], ["12 / 11 / 10 / 9s", C_CD], [" • "], ["Cost "], ["60 / 65 / 70 / 75 Mana", C_MANA]], [["Active magic damage "], ["75 / 115 / 155 / 195 +60% AP", C_MAGIC], [", slow "], ["20 / 25 / 30 / 35%", C_MS], [" for "], ["1s", C_CD]], [["Charged attack "], ["2 per Soul up to 80 / 120 / 160 / 200% AD", C_MAGIC], [" over "], ["6s", C_CD]]], short: "Max first. Save it to stop dashes." },
              { stats: [[["Cooldown "], ["85 / 80 / 75s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Unlocks "], ["5 / 9 / 13", C_CD]], [["Wall break magic damage "], ["250 / 400 / 550 +100% AP", C_MAGIC], [", slow "], ["99%", C_MS], [" for "], ["2s", C_CD]], [["Walls last "], ["4s", C_CD], ["; later walls deal no damage, slow "], ["1s", C_CD]]], short: "Hook first, then Skill 3 into a wall." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["كل روح "], ["+2 Armor", C_ARMOR], [" و"], ["+2 AP", C_MAGIC]], [["لا يوجد Armor من المستوى"]], [["تُجمع بجانبك أو بجانب الفانوس"]]], short: "اجمع الأرواح بأمان، هي درعك." },
              { stats: [[["الانتظار "], ["18 / 15 / 12 / 9", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["70 مانا", C_MANA]], [["ضرر سحري "], ["100 / 160 / 220 / 280 +80% AP", C_MAGIC]], [["صعق وكشف "], ["1.5 ثانية", C_CD], [" وسحب مرتين، والإصابة تقلّل الانتظار "], ["ثانيتين", C_CD], [" وإعادة الكاست طيران للهدف"]]], short: "طوّرها ثانيًا. لا تطِر إلا إذا كان فريقك سيكمل." },
              { stats: [[["الانتظار "], ["21 / 19 / 17 / 15", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["50 / 55 / 60 / 65 مانا", C_MANA]], [["درع "], ["50 / 90 / 130 / 170 +2 لكل روح", C_HP], [" لمدة "], ["4 ثوانٍ", C_CD]], [["يبقى الفانوس "], ["6 ثوانٍ", C_CD], [" ويكشف ويجمع الأرواح، ويمكن للحليف الضغط على زر المينيون والطيران إليك"]]], short: "طوّرها أخيرًا. ارمِها قبل الصعق." },
              { stats: [[["الانتظار "], ["12 / 11 / 10 / 9", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["60 / 65 / 70 / 75 مانا", C_MANA]], [["ضرر سحري "], ["75 / 115 / 155 / 195 +60% AP", C_MAGIC], [" وبطء "], ["20 / 25 / 30 / 35%", C_MS], [" لمدة "], ["ثانية", C_CD]], [["ضربة مشحونة "], ["2 لكل روح حتى 80 / 120 / 160 / 200% AD", C_MAGIC], [" خلال "], ["6 ثوانٍ", C_CD]]], short: "طوّرها أولًا. احفظها لقطع الاندفاعات." },
              { stats: [[["الانتظار "], ["85 / 80 / 75", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["يُفتح "], ["5 / 9 / 13", C_CD]], [["كسر الجدار يلحق ضررًا سحريًا "], ["250 / 400 / 550 +100% AP", C_MAGIC], [" وبطء "], ["99%", C_MS], [" لمدة "], ["ثانيتين", C_CD]], [["تبقى الجدران "], ["4 ثوانٍ", C_CD], [" وباقي الجدران دون ضرر وإبطاء "], ["ثانية", C_CD]]], short: "امسك بالخطاف وبعدين المهارة 3 في حيطة." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'taric' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["2 attacks within "], ["5s", C_CD], [", attack speed "], ["+100%", C_MS]], [["Bonus magic damage "], ["25 – 101 +15% bonus armor", C_MAGIC], [" per attack"]], [["Cuts basic cooldowns "], ["1 – 2s", C_CD], [" by haste; charges Q"]]], short: "Ability, two attacks, ability. Never stop." },
              { stats: [[["Cooldown "], ["3s", C_CD], [" • "], ["Cost "], ["60 Mana", C_MANA], [" • "], ["Radius "], ["325", C_CD]], [["Heal per charge "], ["25 +15% AP +1% max health", C_HP], [", max "], ["5 charges", C_HP]], [["Full heal "], ["125 +75% AP +5% max health", C_HP], ["; stock "], ["15s", C_CD], [" each, max "], ["1 / 2 / 3 / 4 / 5", C_CD]]], short: "Max second. Two charges minimum, usually." },
              { stats: [[["Cooldown "], ["15s", C_CD], [" • "], ["Cost "], ["60 Mana", C_MANA], [" • "], ["Range "], ["800", C_CD], [" • "], ["Tether "], ["1300", C_CD]], [["Bonus armor "], ["6 / 7 / 8 / 9 / 10% of your armor", C_ARMOR], [" for both"]], [["Shield "], ["7 / 8 / 9 / 10 / 11% max health", C_HP], [" for "], ["2.5s", C_CD], ["; spells cast from ally too"]]], short: "Max last. Tether the diver or the carry." },
              { stats: [[["Cooldown "], ["16 / 15 / 14 / 13 / 12s", C_CD], [" • "], ["Cost "], ["40 Mana", C_MANA], [" • "], ["Range "], ["575", C_CD]], [["Magic damage "], ["90 / 130 / 170 / 210 / 250 +50% AP +50% bonus armor", C_MAGIC]], [["Delay "], ["1s", C_CD], [" while moving; stun "], ["1.5s", C_CD], [" from you and W ally"]]], short: "Max first. Aim at the escape path." },
              { stats: [[["Cooldown "], ["180 / 150 / 120s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Radius "], ["400", C_CD], [" • "], ["Unlocks "], ["6 / 11 / 16", C_CD]], [["Delay "], ["2.5s", C_CD], [", then invulnerable "], ["2.5s", C_CD]], [["Around you and your W ally"]]], short: "Press when the fight starts, not ends." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["ضربتين خلال "], ["5 ثوانٍ", C_CD], [" وسرعة هجوم "], ["+100%", C_MS]], [["ضرر سحري إضافي "], ["25 – 101 +15% من Armor الإضافي", C_MAGIC], [" لكل ضربة"]], [["يقلّل انتظار المهارات الأساسية "], ["1 – 2 ثانية", C_CD], [" حسب السرعة ويشحن Q"]]], short: "مهارة ثم ضربتين ثم مهارة. لا تتوقف." },
              { stats: [[["الانتظار "], ["3 ثوانٍ", C_CD], [" • "], ["التكلفة "], ["60 مانا", C_MANA], [" • "], ["المدى "], ["325", C_CD]], [["علاج لكل شحنة "], ["25 +15% AP +1% من الصحة القصوى", C_HP], [" حتى "], ["5 شحنات", C_HP]], [["العلاج الكامل "], ["125 +75% AP +5% من الصحة القصوى", C_HP], [" وشحنة كل "], ["15 ثانية", C_CD], [" حتى "], ["1 / 2 / 3 / 4 / 5", C_CD]]], short: "طوّرها ثانيًا. عند شحنتين على الأقل غالبًا." },
              { stats: [[["الانتظار "], ["15 ثانية", C_CD], [" • "], ["التكلفة "], ["60 مانا", C_MANA], [" • "], ["المدى "], ["800", C_CD], [" • "], ["الرابطة "], ["1300", C_CD]], [["Armor إضافي "], ["6 / 7 / 8 / 9 / 10% من Armor بتاعك", C_ARMOR], [" لك وله"]], [["درع "], ["7 / 8 / 9 / 10 / 11% من الصحة القصوى", C_HP], [" لمدة "], ["2.5 ثانية", C_CD], [" وتنطلق المهارات من الحليف أيضًا"]]], short: "طوّرها أخيرًا. اربط المندفع للداخل أو الكاري." },
              { stats: [[["الانتظار "], ["16 / 15 / 14 / 13 / 12", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["40 مانا", C_MANA], [" • "], ["المدى "], ["575", C_CD]], [["ضرر سحري "], ["90 / 130 / 170 / 210 / 250 +50% AP +50% من Armor الإضافي", C_MAGIC]], [["تأخير "], ["ثانية", C_CD], [" أثناء التحرّك وصعق "], ["1.5 ثانية", C_CD], [" منك ومن حليف W"]]], short: "كبّرها الأول. وجّهها على طريق الهروب." },
              { stats: [[["الانتظار "], ["180 / 150 / 120", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["المدى "], ["400", C_CD], [" • "], ["تُفتح "], ["6 / 11 / 16", C_CD]], [["تأخير "], ["2.5 ثانية", C_CD], [" ثم حصانة "], ["2.5 ثانية", C_CD]], [["حولك وحول حليف W"]]], short: "فعّلها في بداية القتال لا في نهايته." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'tahmkench' && game === 'lol-pc'
        ? (
      lang === 'en'
        ? [
              { stats: [[["No cost"], [" • "], ["3 stacks, "], ["5s", C_CD], [", expire one per "], ["0.67s", C_CD]], [["Bonus magic damage "], ["5–60 +4% bonus health", C_MAGIC]], [["At 3 stacks Q stuns and R devours an enemy"]]], short: "Bonus health is your damage. Count to 3." },
              { stats: [[["Cooldown "], ["7 / 6.5 / 6 / 5.5 / 5s", C_CD], [" • "], ["Cost "], ["50 / 46 / 42 / 38 / 34 Mana", C_MANA], [" • "], ["Range "], ["900", C_CD]], [["Magic damage "], ["75 / 120 / 165 / 210 / 255 +100% AP", C_MAGIC], ["; slow "], ["50%", C_MS], [" for "], ["2s", C_CD]], [["Champion heal "], ["10 / 20 / 30 / 40 / 50 +5–7% missing health", C_HP], ["; 3 stacks stun "], ["1.5s", C_CD]]], short: "Max first. Hit champions, not minions." },
              { stats: [[["Cooldown "], ["21 / 20 / 19 / 18 / 17s", C_CD], [" • "], ["Cost "], ["60 / 75 / 90 / 105 / 120 Mana", C_MANA], [" • "], ["Range "], ["1000–1200", C_CD]], [["Channel "], ["1.35s", C_CD], [", marker after "], ["0.75s", C_CD], ["; magic damage "], ["100 / 135 / 170 / 205 / 240 +150% AP", C_MAGIC]], [["Knock up and stun "], ["1s", C_CD], ["; champion hit refunds "], ["40–50%", C_CD], [" cooldown"]]], short: "Max second. Dive from fog or after Q slow." },
              { stats: [[["Cooldown "], ["3s", C_CD], [" • "], ["No cost"]], [["Grey health stored "], ["15 / 23 / 31 / 39 / 47%", C_HP], [", near 2 enemies "], ["42–50%", C_HP]], [["Heal back "], ["60–100%", C_HP], [" after "], ["4s", C_CD], [" safe; active shield "], ["2.5s", C_CD]]], short: "Max last. Shield only when you would die." },
              { stats: [[["Cooldown "], ["120 / 100 / 80s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Range "], ["250", C_CD], [" • "], ["Unlocks "], ["6 / 11 / 16", C_CD]], [["Ally shield "], ["650 / 800 / 950 +100% AP", C_HP], ["; your speed "], ["+60%", C_MS], ["; carry up to "], ["3s", C_CD]], [["Enemy spit magic damage "], ["100 / 250 / 400 +15% max health", C_MAGIC], ["; you slowed "], ["40%", C_MS]]], short: "Save the carry, or isolate a 3-stack enemy." }
            ]
        : [
              { stats: [[["دون تكلفة"], [" • "], ["3 ستاكات لمدة "], ["5 ثوانٍ", C_CD], [" وتزول واحدة كل "], ["0.67 ثانية", C_CD]], [["ضرر سحري إضافي "], ["5–60 +4% صحة إضافية", C_MAGIC]], [["عند 3 تكديسات تصعق Q وتبتلع R العدو"]]], short: "الصحة الإضافية هي مصدر ضررك. عُدّ حتى 3." },
              { stats: [[["الانتظار "], ["7 / 6.5 / 6 / 5.5 / 5", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 46 / 42 / 38 / 34 مانا", C_MANA], [" • "], ["المدى "], ["900", C_CD]], [["ضرر سحري "], ["75 / 120 / 165 / 210 / 255 +100% AP", C_MAGIC], [" وبطء "], ["50%", C_MS], [" لمدة "], ["ثانيتين", C_CD]], [["علاج ضد بطل "], ["10 / 20 / 30 / 40 / 50 +5–7% صحة ناقصة", C_HP], [" و3 ستاكات صعق "], ["1.5 ثانية", C_CD]]], short: "طوّرها أولًا. أصِب البطل لا التابع." },
              { stats: [[["الانتظار "], ["21 / 20 / 19 / 18 / 17", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["60 / 75 / 90 / 105 / 120 مانا", C_MANA], [" • "], ["المدى "], ["1000–1200", C_CD]], [["قناة "], ["1.35 ثانية", C_CD], [" والعلامة بعد "], ["0.75 ثانية", C_CD], [" وضرر سحري "], ["100 / 135 / 170 / 205 / 240 +150% AP", C_MAGIC]], [["رفع وصعق "], ["ثانية", C_CD], [" وإصابة بطل تُعيد "], ["40–50%", C_CD], [" من الانتظار"]]], short: "طوّرها ثانيًا. غُص من الضباب أو بعد إبطاء Q." },
              { stats: [[["الانتظار "], ["3 ثوانٍ", C_CD], [" • "], ["دون تكلفة"]], [["صحة رمادية بتتخزن "], ["15 / 23 / 31 / 39 / 47%", C_HP], [" وجنب عدوين "], ["42–50%", C_HP]], [["علاج راجع "], ["60–100%", C_HP], [" بعد "], ["4 ثوانٍ", C_CD], [" أمان، والأكتيف درع "], ["2.5 ثانية", C_CD]]], short: "طوّرها أخيرًا. استخدم الدرع فقط إذا كنت ستموت." },
              { stats: [[["الانتظار "], ["120 / 100 / 80", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["المدى "], ["250", C_CD], [" • "], ["يُفتح "], ["6 / 11 / 16", C_CD]], [["درع الحليف "], ["650 / 800 / 950 +100% AP", C_HP], [" وسرعتك "], ["+60%", C_MS], [" وتحمله حتى "], ["3 ثوانٍ", C_CD]], [["بصق العدو ضرر سحري "], ["100 / 250 / 400 +15% صحة قصوى", C_MAGIC], [" وأنت مُبطَّأ "], ["40%", C_MS]]], short: "أنقِذ الكاري، أو اعزل عدوًا ذا 3 تكديسات." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'swain'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Fragment heal "], ["6% max health", C_HP], [" and "], ["+15 max health", C_HP], [" permanent"]], [["From W champion hits, E pull and nearby champion deaths within "], ["1100", C_CD]]], short: "Farm fragments all game; they are your tankiness." },
              { stats: [[["Cooldown "], ["7 / 6 / 5 / 4 / 3s", C_CD], [" • "], ["Cost "], ["40 / 45 / 50 / 55 / 60 Mana", C_MANA], [" • "], ["Range "], ["750", C_CD]], [["Magic damage "], ["60 / 90 / 120 / 150 / 180 +45% AP", C_MAGIC], ["; extra bolt "], ["15 / 22.5 / 30 / 37.5 / 45 +11.25% AP", C_MAGIC]], [["Total "], ["120 / 180 / 240 / 300 / 360 +90% AP", C_MAGIC], [" point-blank"]]], short: "Max first. Step close so more bolts hit one target." },
              { stats: [[["Cooldown "], ["20 / 19 / 18 / 17 / 16s", C_CD], [" • "], ["Cost "], ["60 / 65 / 70 / 75 / 80 Mana", C_MANA], [" • "], ["Range "], ["5500 / 6000 / 6500 / 7000 / 7500", C_CD]], [["Magic damage "], ["70 / 115 / 160 / 205 / 250 +60% AP", C_MAGIC], ["; slow "], ["50%", C_MS], [" for "], ["1.5s", C_CD]], [["Champion hit revealed "], ["6s", C_CD], [" and grants a fragment; half damage to minions"]]], short: "Max second. Scout, cut escapes and help side lanes." },
              { stats: [[["Cooldown "], ["12 / 11.5 / 11 / 10.5 / 10s", C_CD], [" • "], ["Cost "], ["50 / 55 / 60 / 65 / 70 Mana", C_MANA], [" • "], ["Range "], ["850", C_CD]], [["Return magic damage "], ["90 / 130 / 170 / 210 / 250 +70% AP", C_MAGIC], ["; root and reveal "], ["1.5s", C_CD]], [["Recast pulls rooted champions "], ["290 units", C_CD], [" and takes a fragment from each"]]], short: "Max last. Aim the return across the escape path." },
              { stats: [[["Cooldown "], ["120s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Radius "], ["650", C_CD], [" • "], ["Unlocks "], ["6 / 11 / 16", C_CD]], [["Drain every "], ["0.5s", C_CD], [": damage "], ["7.5 / 12.5 / 17.5 +2% AP", C_MAGIC], [", heal "], ["7.5 / 15 / 22.5 +2.5% AP +0.75% bonus health", C_HP]], [["Demonflare after "], ["2s", C_CD], [" every "], ["8s", C_CD], [": "], ["150 / 250 / 350 +40% AP", C_MAGIC], [", slow "], ["50%", C_MS]]], short: "Ult inside champions; no champion to drain ends it fast." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["علاج الجزء "], ["6% من الصحة القصوى", C_HP], [" و"], ["+15 صحة قصوى", C_HP], [" دائمة"]], [["من إصابة W لبطل وسحب E وموت بطل قريب في مدى "], ["1100", C_CD]]], short: "اجمع الأجزاء طول الجيم؛ هي تانكيتك." },
              { stats: [[["الانتظار "], ["7 / 6 / 5 / 4 / 3", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["40 / 45 / 50 / 55 / 60 مانا", C_MANA], [" • "], ["المدى "], ["750", C_CD]], [["ضرر سحري "], ["60 / 90 / 120 / 150 / 180 +45% AP", C_MAGIC], ["؛ قذيفة إضافية "], ["15 / 22.5 / 30 / 37.5 / 45 +11.25% AP", C_MAGIC]], [["المجموع "], ["120 / 180 / 240 / 300 / 360 +90% AP", C_MAGIC], [" من قريب"]]], short: "طوّرها أولًا. اقترب حتى تصيب قذائف أكثر الهدف نفسه." },
              { stats: [[["الانتظار "], ["20 / 19 / 18 / 17 / 16", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["60 / 65 / 70 / 75 / 80 مانا", C_MANA], [" • "], ["المدى "], ["5500 / 6000 / 6500 / 7000 / 7500", C_CD]], [["ضرر سحري "], ["70 / 115 / 160 / 205 / 250 +60% AP", C_MAGIC], [" وتباطؤ "], ["50%", C_MS], [" لمدة "], ["1.5 ثانية", C_CD]], [["إصابة بطل تكشفه "], ["6 ثوانٍ", C_CD], [" وتمنحك جزءًا؛ ونصف الضرر على الأتباع"]]], short: "طوّرها ثانيًا. اكشف واقطع الهروب وساعد المسار الجانبي." },
              { stats: [[["الانتظار "], ["12 / 11.5 / 11 / 10.5 / 10", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 55 / 60 / 65 / 70 مانا", C_MANA], [" • "], ["المدى "], ["850", C_CD]], [["ضرر الرجوع السحري "], ["90 / 130 / 170 / 210 / 250 +70% AP", C_MAGIC], [" وروت وكشف "], ["1.5 ثانية", C_CD]], [["إعادة الإلقاء تسحب المربوطين "], ["290 وحدة", C_CD], [" وتحصل على جزء من كل واحد"]]], short: "طوّرها أخيرًا. صوّب العودة نحو طريق الهروب." },
              { stats: [[["الانتظار "], ["120", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["المدى "], ["650", C_CD], [" • "], ["يُفتح "], ["6 / 11 / 16", C_CD]], [["سحب كل "], ["0.5 ثانية", C_CD], [": ضرر "], ["7.5 / 12.5 / 17.5 +2% AP", C_MAGIC], [" وعلاج "], ["7.5 / 15 / 22.5 +2.5% AP +0.75% صحة إضافية", C_HP]], [["Demonflare بعد "], ["ثانيتين", C_CD], [" كل "], ["8 ثوانٍ", C_CD], [": "], ["150 / 250 / 350 +40% AP", C_MAGIC], [" وتباطؤ "], ["50%", C_MS]]], short: "فعّله وسط الأبطال؛ فدون بطل تسحب منه ينتهي بسرعة." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Fragment heal "], ["4.5 / 5 / 5.5 / 6% max health +0.2% AP", C_HP], [" and "], ["+16 max health", C_HP], [" permanent"]], [["From Skill 2 hits, Skill 3 pull and nearby champion deaths"]]], short: "Farm fragments all game; they are your tankiness." },
              { stats: [[["Cooldown "], ["6 / 5 / 4 / 3s", C_CD], [" • "], ["Cost "], ["50 / 55 / 60 / 65 Mana", C_MANA]], [["Magic damage "], ["55 / 85 / 115 / 145", C_MAGIC], ["; extra bolt "], ["10 / 20 / 30 / 40", C_MAGIC]], [["Cap "], ["95 / 165 / 235 / 305", C_MAGIC], [" point-blank"]]], short: "Max first. Step close so more bolts hit one target." },
              { stats: [[["Cooldown "], ["21 / 20 / 19 / 18s", C_CD], [" • "], ["Cost "], ["65 / 70 / 75 / 80 Mana", C_MANA], [" • "], ["Range "], ["1500", C_CD]], [["Magic damage "], ["80 / 130 / 180 / 230 +55% AP", C_MAGIC], ["; slow "], ["30 / 40 / 50 / 60%", C_MS], [" for "], ["2.5s", C_CD]], [["Immobilised target "], ["+50% damage", C_MAGIC], [" = "], ["120 / 195 / 270 / 345 +82.5% AP", C_MAGIC], ["; reveal "], ["4s", C_CD]]], short: "Max second. Drop it on rooted targets for bonus damage." },
              { stats: [[["Cooldown "], ["10s", C_CD], [" • "], ["Cost "], ["60 Mana", C_MANA], [" • "], ["Range "], ["850", C_CD]], [["Outbound "], ["35 / 85 / 135 / 185 +25% AP", C_MAGIC], ["; return same base "], ["+40% AP", C_MAGIC], ["; root "], ["1.5s", C_CD]], [["Recast pulls rooted champions "], ["290 units", C_CD], [" and takes a fragment from each"]]], short: "Max last. Aim the return across the escape path." },
              { stats: [[["Cooldown "], ["75 / 65 / 55s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Unlocks "], ["5 / 9 / 13", C_CD]], [["Drain each second: damage "], ["15 / 35 / 55", C_MAGIC], [", heal "], ["15 / 25 / 35", C_HP], [" per target"]], [["Demonflare after "], ["2s", C_CD], [" every "], ["6s", C_CD], [": "], ["150 / 225 / 300 +45% AP", C_MAGIC], [", slow "], ["60%", C_MS]]], short: "Unlocks at level 5. Ult inside champions, never from far away." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["علاج الجزء "], ["4.5 / 5 / 5.5 / 6% صحة قصوى +0.2% AP", C_HP], [" و"], ["+16 صحة قصوى", C_HP], [" دائمة"]], [["من إصابة المهارة 2 وسحب المهارة 3 وموت بطل قريب"]]], short: "اجمع الأجزاء طول الجيم؛ هي تانكيتك." },
              { stats: [[["الانتظار "], ["6 / 5 / 4 / 3", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 55 / 60 / 65 مانا", C_MANA]], [["ضرر سحري "], ["55 / 85 / 115 / 145", C_MAGIC], ["؛ قذيفة إضافية "], ["10 / 20 / 30 / 40", C_MAGIC]], [["السقف "], ["95 / 165 / 235 / 305", C_MAGIC], [" من قريب"]]], short: "طوّرها أولًا. اقترب حتى تصيب قذائف أكثر الهدف نفسه." },
              { stats: [[["الانتظار "], ["21 / 20 / 19 / 18", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["65 / 70 / 75 / 80 مانا", C_MANA], [" • "], ["المدى "], ["1500", C_CD]], [["ضرر سحري "], ["80 / 130 / 180 / 230 +55% AP", C_MAGIC], [" وتباطؤ "], ["30 / 40 / 50 / 60%", C_MS], [" لمدة "], ["2.5 ثانية", C_CD]], [["المثبّت ضرره زيادة "], ["50%", C_MAGIC], [" = "], ["120 / 195 / 270 / 345 +82.5% AP", C_MAGIC], [" وكشف "], ["4 ثوانٍ", C_CD]]], short: "طوّرها ثانيًا. ضعها على المثبّت لضرر إضافي." },
              { stats: [[["الانتظار "], ["10", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["60 مانا", C_MANA], [" • "], ["المدى "], ["850", C_CD]], [["الذهاب "], ["35 / 85 / 135 / 185 +25% AP", C_MAGIC], [" والرجوع نفس الأساس "], ["+40% AP", C_MAGIC], [" وروت "], ["1.5 ثانية", C_CD]], [["إعادة الإلقاء تسحب المثبَّتين "], ["290 وحدة", C_CD], [" وتحصل على جزء من كل واحد"]]], short: "طوّرها أخيرًا. صوّب العودة نحو طريق الهروب." },
              { stats: [[["الانتظار "], ["75 / 65 / 55", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["يُفتح "], ["5 / 9 / 13", C_CD]], [["سحب كل ثانية: ضرر "], ["15 / 35 / 55", C_MAGIC], [" وعلاج "], ["15 / 25 / 35", C_HP], [" عن كل هدف"]], [["Demonflare بعد "], ["ثانيتين", C_CD], [" كل "], ["6 ثوانٍ", C_CD], [": "], ["150 / 225 / 300 +45% AP", C_MAGIC], [" وتباطؤ "], ["60%", C_MS]]], short: "يُفتح عند المستوى 5. فعّله وسط الأبطال لا من بعيد." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'sona'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["3 stacks empower next attack"]], [["Bonus magic damage "], ["20 - 270 +20% AP", C_MAGIC], ["; Q chord "], ["30 - 405 +30% AP", C_MAGIC]], [["W chord cuts damage "], ["25%", C_MS], [" for "], ["3s", C_CD], ["; E chord slows "], ["50%", C_MS], [" for "], ["2s", C_CD]], [["Accelerando "], ["120 stacks", C_CD], [" = "], ["60 basic haste", C_CD], ["; then R "], ["-1.5s", C_CD], [" per stack"]]], short: "Prime 2 stacks and pick the colour with the third cast." },
              { stats: [[["Cooldown "], ["8s", C_CD], [" • "], ["Cost "], ["50 / 55 / 60 / 65 / 70 Mana", C_MANA], [" • "], ["Range "], ["825", C_CD]], [["Magic damage "], ["50 / 85 / 120 / 155 / 190 +40% AP", C_MAGIC], [" on two nearest, champions first"]], [["Aura bonus damage "], ["10 / 15 / 20 / 25 / 30 +10% AP", C_MAGIC], [" within "], ["5s", C_CD]]], short: "Max second. Cast only when a champion is among the two nearest." },
              { stats: [[["Cooldown "], ["10s", C_CD], [" • "], ["Cost "], ["80 / 85 / 90 / 95 / 100 Mana", C_MANA], [" • "], ["Range "], ["1000", C_CD]], [["Heal "], ["30 / 45 / 60 / 75 / 90 +30% AP", C_HP], [" you and most wounded ally"]], [["Aura shield "], ["25 / 45 / 65 / 85 / 105 +25% AP", C_HP], [" for "], ["1.5s", C_CD]]], short: "Max first. Never burn it on full health; real heals stack Accelerando." },
              { stats: [[["Cooldown "], ["14s", C_CD], [" • "], ["Cost "], ["65 Mana", C_MANA], [" • "], ["Aura "], ["400", C_CD]], [["Your move speed "], ["20% +2% per 100 AP", C_MS], [" for "], ["7s", C_CD], [", cut early by damage"]], [["Ally move speed "], ["10 / 12 / 14 / 16 / 18%", C_MS], [" for "], ["3s", C_CD]]], short: "Max last. Cast before escaping, not while being hit." },
              { stats: [[["Cooldown "], ["140 / 120 / 100s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Range "], ["1000", C_CD]], [["Magic damage "], ["150 / 250 / 350 +50% AP", C_MAGIC], ["; stun "], ["1.5s", C_CD], [" and dance"]]], short: "Fire across a grouped line or onto the backline diver." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["3 شحنات تقوّي ضربتك التالية"]], [["ضرر سحري إضافي "], ["20 - 270 +20% AP", C_MAGIC], ["؛ تصبح ضربة Q "], ["30 - 405 +30% AP", C_MAGIC]], [["ضربة W تقلّل الضرر "], ["25%", C_MS], [" لمدة "], ["3 ثوانٍ", C_CD], ["؛ ضربة E بتباطئ "], ["50%", C_MS], [" لمدة "], ["ثانيتين", C_CD]], [["Accelerando حتى "], ["120 تكديسة", C_CD], [" = "], ["60 سرعة مهارات", C_CD], ["؛ وبعدها R "], ["-1.5 ثانية", C_CD], [" لكل تكديسة"]]], short: "جهّز شحنتين واختار اللون بالإلقاء التالت." },
              { stats: [[["الانتظار "], ["8", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["50 / 55 / 60 / 65 / 70 مانا", C_MANA], [" • "], ["المدى "], ["825", C_CD]], [["ضرر سحري "], ["50 / 85 / 120 / 155 / 190 +40% AP", C_MAGIC], [" على أقرب اتنين بأولوية الأبطال"]], [["ضرر الهالة الإضافي "], ["10 / 15 / 20 / 25 / 30 +10% AP", C_MAGIC], [" خلال "], ["5 ثوانٍ", C_CD]]], short: "طوّرها ثانيًا. اضربها فقط عندما يكون بطل ضمن أقرب اثنين." },
              { stats: [[["الانتظار "], ["10", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["80 / 85 / 90 / 95 / 100 مانا", C_MANA], [" • "], ["المدى "], ["1000", C_CD]], [["علاج "], ["30 / 45 / 60 / 75 / 90 +30% AP", C_HP], [" ليك ولأجرح حليف"]], [["درع الهالة "], ["25 / 45 / 65 / 85 / 105 +25% AP", C_HP], [" لمدة "], ["1.5 ثانية", C_CD]]], short: "كبّرها الأول. متحرقش على صحة كاملة؛ العلاج الحقيقي بيكدّس." },
              { stats: [[["الانتظار "], ["14", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["65 مانا", C_MANA], [" • "], ["الهالة "], ["400", C_CD]], [["سرعة حركتك "], ["20% +2% لكل 100 AP", C_MS], [" لمدة "], ["7 ثوانٍ", C_CD], [" وبتتقصّر بالضرر"]], [["سرعة الحلفاء "], ["10 / 12 / 14 / 16 / 18%", C_MS], [" لمدة "], ["3 ثوانٍ", C_CD]]], short: "طوّرها أخيرًا. فعّلها قبل الهروب لا أثناء تعرّضك للضرب." },
              { stats: [[["الانتظار "], ["140 / 120 / 100", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["المدى "], ["1000", C_CD]], [["ضرر سحري "], ["150 / 250 / 350 +50% AP", C_MAGIC], ["؛ صعق "], ["1.5 ثانية", C_CD], [" ورقص"]]], short: "أطلقها على تجمع في خط أو على مَن اقتحم خطك الخلفي." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" • "], ["Basic cooldowns "], ["-2% to -20%", C_CD], [" by level"]], [["3 stacks: bonus magic damage "], ["20 - 160 +15% AP", C_MAGIC], [" and stun "], ["0.5s", C_CD]], [["No colours; stacks not spent on minions, full on respawn"]]], short: "Prime 2 stacks, then auto, Skill 1, stunning empowered attack." },
              { stats: [[["Cooldown "], ["8s", C_CD], [" • "], ["Cost "], ["60 / 65 / 70 / 75 Mana", C_MANA], [" • "], ["Range "], ["825", C_CD]], [["Magic damage "], ["40 / 80 / 120 / 160 +40% AP", C_MAGIC], [" on two nearest, champions first"]], [["Aura bonus damage "], ["8 / 13 / 18 / 23 +20% AP", C_MAGIC], [" within "], ["5s", C_CD]]], short: "Max second. Cast only when a champion is among the two nearest." },
              { stats: [[["Cooldown "], ["10s", C_CD], [" • "], ["Cost "], ["85 / 90 / 95 / 100 Mana", C_MANA], [" • "], ["Range "], ["1000", C_CD]], [["Heal "], ["35 / 50 / 65 / 80 +20% AP", C_HP], [" you and most wounded ally"]], [["Aura shield "], ["25 / 50 / 75 / 100 +18% AP", C_HP], [" for "], ["3s", C_CD]]], short: "Max first. Tag allies with the aura while moving." },
              { stats: [[["Cooldown "], ["14s", C_CD], [" • "], ["Cost "], ["80 Mana", C_MANA], [" • "], ["Aura "], ["400", C_CD]], [["Your move speed "], ["15 / 16 / 17 / 18%", C_MS], [" for "], ["5s", C_CD]], [["Ally move speed "], ["10 / 11 / 12 / 13%", C_MS], [" for "], ["5s", C_CD]]], short: "Max last. Cast before engaging, escaping or rotating." },
              { stats: [[["Cooldown "], ["80 / 75 / 70s", C_CD], [" • "], ["Cost "], ["100 Mana", C_MANA], [" • "], ["Unlocks "], ["5 / 9 / 13", C_CD]], [["Chord "], ["3.75s", C_CD], ["; pulse damage "], ["35 / 60 / 85 +15% AP", C_MAGIC], [" every "], ["0.75s", C_CD]], [["Slow "], ["25 / 30 / 35%", C_MS], ["; first hit stuns "], ["1s", C_CD], ["; auras "], ["+20%", C_HP], [" for "], ["20s", C_CD]]], short: "Place it on a corridor or engage path; it travels slowly." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" • "], ["انتظار الأساسيات "], ["-2% حتى -20%", C_CD], [" بالمستوى"]], [["3 شحنات: ضرر سحري إضافي "], ["20 - 160 +15% AP", C_MAGIC], [" وصعق "], ["0.5 ثانية", C_CD]], [["لا توجد ألوان؛ لا تُستهلك الشحنات على الأتباع وتُستعاد كاملةً"]]], short: "جهّز شحنتين وبعدين ضربة والمهارة 1 وضربة مشحونة صاعقة." },
              { stats: [[["الانتظار "], ["8", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["60 / 65 / 70 / 75 مانا", C_MANA], [" • "], ["المدى "], ["825", C_CD]], [["ضرر سحري "], ["40 / 80 / 120 / 160 +40% AP", C_MAGIC], [" على أقرب اتنين بأولوية الأبطال"]], [["ضرر الهالة الإضافي "], ["8 / 13 / 18 / 23 +20% AP", C_MAGIC], [" خلال "], ["5 ثوانٍ", C_CD]]], short: "طوّرها ثانيًا. اضربها فقط عندما يكون بطل ضمن أقرب اثنين." },
              { stats: [[["الانتظار "], ["10", C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["85 / 90 / 95 / 100 مانا", C_MANA], [" • "], ["المدى "], ["1000", C_CD]], [["علاج "], ["35 / 50 / 65 / 80 +20% AP", C_HP], [" ليك ولأجرح حليف"]], [["درع الهالة "], ["25 / 50 / 75 / 100 +18% AP", C_HP], [" لمدة "], ["3 ثوانٍ", C_CD]]], short: "طوّرها أولًا. المس حلفاءك بالهالة أثناء التحرّك." },
              { stats: [[["الانتظار "], ["14", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["80 مانا", C_MANA], [" • "], ["الهالة "], ["400", C_CD]], [["سرعة حركتك "], ["15 / 16 / 17 / 18%", C_MS], [" لمدة "], ["5 ثوانٍ", C_CD]], [["سرعة الحلفاء "], ["10 / 11 / 12 / 13%", C_MS], [" لمدة "], ["5 ثوانٍ", C_CD]]], short: "طوّرها أخيرًا. فعّلها قبل الدخول أو الهروب أو التنقل." },
              { stats: [[["الانتظار "], ["80 / 75 / 70", C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100 مانا", C_MANA], [" • "], ["يُفتح "], ["5 / 9 / 13", C_CD]], [["الوتر "], ["3.75 ثانية", C_CD], ["؛ ضرر النبضة "], ["35 / 60 / 85 +15% AP", C_MAGIC], [" كل "], ["0.75 ثانية", C_CD]], [["تباطؤ "], ["25 / 30 / 35%", C_MS], ["؛ أول إصابة صعق "], ["ثانية", C_CD], ["؛ الهالات "], ["+20%", C_HP], [" لمدة "], ["20 ثانية", C_CD]]], short: "ضعه في ممر أو طريق دخول؛ فهو يتحرّك ببطء." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'skarner'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["No cost"], [" \u2022 "], ["Quaking stack "], ["4s", C_CD], [", up to "], ["3 stacks", C_CD]], [["At 3 stacks: magic damage "], ["5-9% max health", C_MAGIC], [" by level over the duration, capped "], ["100-300", C_MAGIC], [" vs monsters"]], [["Never stop hitting; every attack refreshes the stacks"]]], short: "Percent-health damage that punishes tanks and squishies alike." },
              { stats: [[["Cooldown "], ["8/6.75/5.5/4.25/3s", C_CD], [" \u2022 "], ["Cost "], ["30 Mana", C_MANA], [" \u2022 "], ["3 attacks", C_CD], [" within "], ["5s", C_CD]], [["Bonus physical damage per hit "], ["10/20/30/40/50 +90% bonus AD +3% bonus health", C_PHYS], [", attack speed "], ["20/25/30/35/40%", C_MS], [", range "], ["+25", C_CD]], [["Third hit or throw: extra "], ["11% max health", C_PHYS], [" and "], ["40% slow", C_MS], [" for "], ["1s", C_CD], ["; throw range "], ["1050", C_CD], [", recast after "], ["0.5s", C_CD]]], short: "Max first. Hold the boulder before E, throw it when they retreat." },
              { stats: [[["Cooldown "], ["10/9/8/7/6s", C_CD], [" \u2022 "], ["Cost "], ["60/65/70/75/80 Mana", C_MANA]], [["Shield "], ["8% max health", C_HP], [" for "], ["2.5s", C_CD], ["; shockwave range "], ["700", C_CD]], [["Magic damage "], ["50/70/90/110/130 +80% AP", C_MAGIC], [", slow "], ["20%", C_MS], [" for "], ["1s", C_CD]]], short: "Max second. Cast while engaging or dragging so the shield absorbs the answer." },
              { stats: [[["Cooldown "], ["22/21/20/19/18s", C_CD], [" \u2022 "], ["Cost "], ["50/55/60/65/70 Mana", C_MANA], [" \u2022 "], ["Charge "], ["2.75s", C_CD], [" through terrain"]], [["Grab and drag a champion or large monster; wall slam physical damage "], ["30/60/90/120/150 +120% bonus AD +6% max health", C_PHYS]], [["Slam stun "], ["1.1s", C_CD], [" and cooldown cut "], ["35%", C_CD], ["; no wall means no stun"]]], short: "Max last. Aim so a wall sits behind the target." },
              { stats: [[["Cooldown "], ["120/105/90s", C_CD], [" \u2022 "], ["Cost "], ["100 Mana", C_MANA], [" \u2022 "], ["Range "], ["625", C_CD]], [["Magic damage "], ["150/250/350 +100% AP", C_MAGIC], [", impale up to "], ["3 champions", C_CD]], [["Suppress and drag "], ["1.5s", C_CD], [" with "], ["40% move speed", C_MS], ["; Flash before it, never during"]]], short: "Drag the carry into your team, never the tank alone." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" \u2022 "], ["تكديس Quaking لمدة "], ["4 ثوانٍ", C_CD], [" حتى "], ["3 تكديسات", C_CD]], [["عند 3 تكديسات: ضرر سحري "], ["5-9% من الصحة القصوى", C_MAGIC], [" حسب المستوى على المدة، وبسقف "], ["100-300", C_MAGIC], [" على الوحوش"]], [["لا تتوقف عن الضرب؛ فكل ضربة تجدّد التكديسات"]]], short: "ضرر نسبة الصحة يؤلم التانك والهش على حدٍّ سواء." },
              { stats: [[["الانتظار "], ["8/6.75/5.5/4.25/3", C_CD], [" ثوانٍ"], [" \u2022 "], ["التكلفة "], ["30 مانا", C_MANA], [" \u2022 "], ["3 ضربات", C_CD], [" خلال "], ["5 ثوانٍ", C_CD]], [["ضرر مادي إضافي لكل ضربة "], ["10/20/30/40/50 +90% AD إضافي +3% صحة إضافية", C_PHYS], [" وسرعة هجوم "], ["20/25/30/35/40%", C_MS], [" ومدى "], ["+25", C_CD]], [["الضربة الثالثة أو الرمية: إضافي "], ["11% من الصحة القصوى", C_PHYS], [" وتباطؤ "], ["40%", C_MS], [" لمدة "], ["ثانية", C_CD], ["؛ ومدى الرمية "], ["1050", C_CD], [" وإعادة بعد "], ["0.5 ثانية", C_CD]]], short: "كبّرها الأول. امسك الصخرة قبل E وارمها لما يبعد." },
              { stats: [[["الانتظار "], ["10/9/8/7/6", C_CD], [" ثوانٍ"], [" \u2022 "], ["التكلفة "], ["60/65/70/75/80 مانا", C_MANA]], [["درع "], ["8% من الصحة القصوى", C_HP], [" لمدة "], ["2.5 ثانية", C_CD], ["؛ مدى الموجة "], ["700", C_CD]], [["ضرر سحري "], ["50/70/90/110/130 +80% AP", C_MAGIC], [" وتباطؤ "], ["20%", C_MS], [" لمدة "], ["ثانية", C_CD]]], short: "طوّرها ثانيًا. فعّلها عند الدخول أو الانسحاب حتى يمتص الدرع الضرر المرتد." },
              { stats: [[["الانتظار "], ["22/21/20/19/18", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["50/55/60/65/70 مانا", C_MANA], [" \u2022 "], ["اندفاع "], ["2.75 ثانية", C_CD], [" من جوه التضاريس"]], [["أمسِك بطلًا أو وحشًا كبيرًا واسحبه؛ الضرر المادي عند الاصطدام بالجدار "], ["30/60/90/120/150 +120% AD إضافي +6% صحة قصوى", C_PHYS]], [["صعق الخبطة "], ["1.1 ثانية", C_CD], [" والانتظار بيقل "], ["35%", C_CD], ["؛ ودون جدار لا يوجد صعق"]]], short: "طوّرها أخيرًا. صوّب بحيث يكون الجدار خلف الهدف." },
              { stats: [[["الانتظار "], ["120/105/90", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["100 مانا", C_MANA], [" \u2022 "], ["المدى "], ["625", C_CD]], [["ضرر سحري "], ["150/250/350 +100% AP", C_MAGIC], [" واختراق حتى "], ["3 أبطال", C_CD]], [["قمع وسحب "], ["1.5 ثانية", C_CD], [" مع سرعة حركة "], ["40%", C_MS], ["؛ استخدم Flash قبلها لا أثناءها"]]], short: "اسحب الكاري نحو فريقك، لا التانك وحده." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["No cost"], [" \u2022 "], ["Quaking stack "], ["4s", C_CD], [", up to "], ["3 stacks", C_CD]], [["At 3 stacks: magic damage "], ["5-10% max health", C_MAGIC], [" by level over the duration, unlike PC 5-9%"]], [["Never stop hitting; every attack keeps it running"]]], short: "Percent-health damage that punishes tanks and squishies alike." },
              { stats: [[["Cooldown "], ["6/5/4/3s", C_CD], [" \u2022 "], ["Cost "], ["45 Mana", C_MANA], [" \u2022 "], ["3 attacks", C_CD]], [["Physical damage per hit "], ["15/30/45/60", C_PHYS], [", attack speed "], ["25/30/35/40%", C_MS]], [["Third hit or throw: extra "], ["11% max health", C_PHYS], [" and "], ["45% slow", C_MS], [" for "], ["1s", C_CD], ["; monster cap "], ["200/250/300/350", C_PHYS]]], short: "Max first. Hold the boulder before Skill 3, throw it when they retreat." },
              { stats: [[["Cooldown "], ["8/7/6/5s", C_CD], [" \u2022 "], ["Cost "], ["60/65/70/75 Mana", C_MANA]], [["Shield "], ["8% max health", C_HP], [" for "], ["2.5s", C_CD]], [["Magic damage "], ["50/70/90/110", C_MAGIC], [", slow "], ["25%", C_MS], [" for "], ["1s", C_CD]]], short: "Max second. Cast while engaging or dragging so the shield absorbs the answer." },
              { stats: [[["Cooldown "], ["18/16/14/12s", C_CD], [" \u2022 "], ["Cost "], ["50/55/60/65 Mana", C_MANA], [" \u2022 "], ["Charge through terrain"]], [["Grab and drag a champion or large monster; wall slam physical damage "], ["60/90/120/150", C_PHYS]], [["Slam stun "], ["1.5s", C_CD], [" unlike PC 1.1s; no wall means no stun"]]], short: "Max last. Aim so a wall sits behind the target." },
              { stats: [[["Cooldown "], ["80/70/60s", C_CD], [" \u2022 "], ["Cost "], ["100 Mana", C_MANA], [" \u2022 "], ["Unlocks at "], ["5/9/13", C_CD]], [["Magic damage "], ["150/250/350", C_MAGIC], [", impale up to "], ["3 champions", C_CD]], [["Suppress and drag "], ["1.5s", C_CD], [" with "], ["40% move speed", C_MS], ["; Flash before it, never during"]]], short: "Unlocks at level 5. Drag the carry into your team, never the tank alone." }
            ]
          : [
              { stats: [[["دون تكلفة"], [" \u2022 "], ["تكديس Quaking لمدة "], ["4 ثوانٍ", C_CD], [" حتى "], ["3 تكديسات", C_CD]], [["عند 3 تكديسات: ضرر سحري "], ["5-10% من الصحة القصوى", C_MAGIC], [" حسب المستوى طوال المدة، على عكس نسخة PC من 5 حتى 9%"]], [["لا تتوقف عن الضرب؛ فكل ضربة تُبقيه مفعّلًا"]]], short: "ضرر نسبة الصحة يؤلم التانك والهش على حدٍّ سواء." },
              { stats: [[["الانتظار "], ["6/5/4/3", C_CD], [" ثوانٍ"], [" \u2022 "], ["التكلفة "], ["45 مانا", C_MANA], [" \u2022 "], ["3 ضربات", C_CD]], [["ضرر مادي لكل ضربة "], ["15/30/45/60", C_PHYS], [" وسرعة هجوم "], ["25/30/35/40%", C_MS]], [["الضربة الثالثة أو الرمية: إضافي "], ["11% من الصحة القصوى", C_PHYS], [" وتباطؤ "], ["45%", C_MS], [" لمدة "], ["ثانية", C_CD], ["؛ سقف الوحوش "], ["200/250/300/350", C_PHYS]]], short: "كبّرها الأول. امسك الصخرة قبل المهارة 3 وارمها لما يبعد." },
              { stats: [[["الانتظار "], ["8/7/6/5", C_CD], [" ثوانٍ"], [" \u2022 "], ["التكلفة "], ["60/65/70/75 مانا", C_MANA]], [["درع "], ["8% من الصحة القصوى", C_HP], [" لمدة "], ["2.5 ثانية", C_CD]], [["ضرر سحري "], ["50/70/90/110", C_MAGIC], [" وتباطؤ "], ["25%", C_MS], [" لمدة "], ["ثانية", C_CD]]], short: "طوّرها ثانيًا. فعّلها عند الدخول أو الانسحاب حتى يمتص الدرع الضرر المرتد." },
              { stats: [[["الانتظار "], ["18/16/14/12", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["50/55/60/65 مانا", C_MANA], [" \u2022 "], ["اندفاع من جوه التضاريس"]], [["أمسِك بطلًا أو وحشًا كبيرًا واسحبه؛ الضرر المادي عند الاصطدام بالجدار "], ["60/90/120/150", C_PHYS]], [["صعق الخبطة "], ["1.5 ثانية", C_CD], [" على عكس نسخة PC ‏1.1 ثانية؛ ودون جدار لا يوجد صعق"]]], short: "طوّرها أخيرًا. صوّب بحيث يكون الجدار خلف الهدف." },
              { stats: [[["الانتظار "], ["80/70/60", C_CD], [" ثانية"], [" \u2022 "], ["التكلفة "], ["100 مانا", C_MANA], [" \u2022 "], ["يُفتح في "], ["5/9/13", C_CD]], [["ضرر سحري "], ["150/250/350", C_MAGIC], [" واختراق حتى "], ["3 أبطال", C_CD]], [["قمع وسحب "], ["1.5 ثانية", C_CD], [" مع سرعة حركة "], ["40%", C_MS], ["؛ استخدم Flash قبله لا أثناءه"]]], short: "يُفتح عند المستوى 5. اسحب الكاري نحو فريقك، لا التانك وحده." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'shen'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Cooldown "], ["11s",C_CD], [" • no cost"], [" • "], ["Shield "], ["47–120 +13% bonus health",C_HP], [" for "], ["2.5s",C_CD], [" after an ability completes"], [" • "], ["Affecting a champion cuts cooldown by "], ["4–8s",C_CD]]], short: "Engage with the shield ready; Q shields when the blade arrives, E when the dash ends." },
              { stats: [[["Cooldown "], ["8/7.25/6.5/5.75/5s",C_CD], [" • "], ["Cost "], ["140/130/120/110/100 energy",C_MANA], [" • "], ["Next "], ["3 attacks",C_CD], [" in "], ["8s",C_CD], [" gain "], ["+75 range",C_CD], [" • "], ["Bonus magic damage "], ["10–40 +2/2.5/3/3.5/4% max health",C_MAGIC], [" • "], ["Blade through a champion: "], ["5/5.5/6/6.5/7% max health",C_MAGIC], [" and "], ["+50% attack speed",C_CD], [" • "], ["Slow "], ["25/30/35/40/45%",C_MS], [" for "], ["2s",C_CD], [" while fleeing you"]]], short: "Max first. Park the blade behind them so the pull drags through them." },
              { stats: [[["Cooldown "], ["16/14.5/13/11.5/10s",C_CD], [" • "], ["Cost "], ["40 energy",C_MANA], [" • "], ["Zone radius "], ["350",C_CD], [" around the blade, activates after "], ["2s",C_CD], [" or when an ally enters"], [" • "], ["Blocks non-turret basic attacks for "], ["1.75s",C_CD]]], short: "Max last. The blade's position is the protection; a distant blade protects nobody." },
              { stats: [[["Cooldown "], ["18/16/14/12/10s",C_CD], [" • "], ["Cost "], ["150 energy",C_MANA], [" • "], ["Range "], ["600",C_CD], [" • "], ["Physical damage "], ["60/85/110/135/160 +11% bonus health",C_PHYS], [" • "], ["Taunt "], ["1.5s",C_CD], [" on champions and monsters • Q and W castable during the dash"], [" • "], ["Passive: Q or E damage restores "], ["30/40/50 energy",C_MANA]]], short: "Max second. Engage and escape in one; Flash during it to extend the taunt." },
              { stats: [[["Cooldown "], ["200/180/160s",C_CD], [" • no cost • global"], [" • "], ["Channel "], ["3s",C_CD], [", shield for "], ["5s",C_CD], [" on an ally anywhere"], [" • "], ["Shield "], ["120/220/320 +135% AP +15% bonus health",C_HP], [" • "], ["Grows "], ["+1% per 1% missing health",C_HP], [" up to "], ["+60%",C_HP], [" • "], ["Then you and the blade teleport to them; channel can be interrupted"]]], short: "Cast early on the ally being attacked; the instant shield saves them, not your arrival." }
            ]
          : [
              { stats: [[["الانتظار "], ["11",C_CD], [" ثانية • دون تكلفة"], [" • "], ["درع "], ["47–120 +13% صحة إضافية",C_HP], [" لمدة "], ["2.5",C_CD], [" ثانية بعد ما تأثير المهارة يخلص"], [" • "], ["التأثير على بطل يقلّل الانتظار "], ["4–8",C_CD], [" ثوانٍ"]]], short: "ادخل ودرعك جاهز؛ تمنحك Q درعًا عندما يصلك السيف، وE عند انتهاء الاندفاعة." },
              { stats: [[["الانتظار "], ["8/7.25/6.5/5.75/5",C_CD], [" ثانية • "], ["التكلفة "], ["140/130/120/110/100 طاقة",C_MANA], [" • "], ["الضربات الـ"], ["3",C_CD], [" التالية خلال "], ["8",C_CD], [" ثوانٍ مداها "], ["+75",C_CD], [" • "], ["ضرر سحري إضافي "], ["10–40 +2/2.5/3/3.5/4% من الصحة القصوى",C_MAGIC], [" • "], ["السيف من جوه بطل: "], ["5/5.5/6/6.5/7% من الصحة القصوى",C_MAGIC], [" وسرعة هجوم "], ["+50%",C_CD], [" • "], ["إبطاء "], ["25/30/35/40/45%",C_MS], [" لمدة "], ["ثانيتين",C_CD], [" أثناء هروبه منك"]]], short: "طوّرها أولًا. اترك السيف خلف الخصم حتى يمرّ السحب من خلاله." },
              { stats: [[["الانتظار "], ["16/14.5/13/11.5/10",C_CD], [" ثانية • "], ["التكلفة "], ["40 طاقة",C_MANA], [" • "], ["منطقة نصف قطرها "], ["350",C_CD], [" حوالين السيف، بتتفعّل بعد "], ["ثانيتين",C_CD], [" أو بدخول حليف"], [" • "], ["بتصد الضربات العادية غير ضربات البرج لمدة "], ["1.75",C_CD], [" ثانية"]]], short: "طوّرها أخيرًا. موقع السيف هو مصدر الحماية، والسيف البعيد لا يحمي أحدًا." },
              { stats: [[["الانتظار "], ["18/16/14/12/10",C_CD], [" ثانية • "], ["التكلفة "], ["150 طاقة",C_MANA], [" • "], ["المدى "], ["600",C_CD], [" • "], ["ضرر مادي "], ["60/85/110/135/160 +11% صحة إضافية",C_PHYS], [" • "], ["استفزاز "], ["1.5",C_CD], [" ثانية للأبطال والوحوش • ويمكن استخدام Q وW أثناء الاندفاعة"], [" • "], ["سلبي: ضرر Q أو E يُعيد "], ["30/40/50 طاقة",C_MANA]]], short: "طوّرها ثانيًا. دخول وهروب في مهارة واحدة، ويمدّ Flash أثناءها الاستفزاز." },
              { stats: [[["الانتظار "], ["200/180/160",C_CD], [" ثانية • دون تكلفة • عالمي"], [" • "], ["شانل "], ["3",C_CD], [" ثوانٍ ودرع لمدة "], ["5",C_CD], [" ثوانٍ لحليف في أي مكان"], [" • "], ["الدرع "], ["120/220/320 +135% AP +15% صحة إضافية",C_HP], [" • "], ["يتصاعد "], ["+1% لكل 1% صحة ناقصة",C_HP], [" حتى "], ["+60%",C_HP], [" • "], ["وبعدها بتتنقل انت والسيف عنده؛ الشانل ممكن يتقطع"]]], short: "فعّلها مبكرًا على مَن يتعرّض للهجوم؛ فالدرع الفوري هو ما ينقذه لا وصولك." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Shield "], ["51–100 +14% bonus health",C_HP], [" for "], ["2.5s",C_CD], [" after an ability completes"], [" • "], ["Affecting a champion cuts cooldown by "], ["4–7.5s",C_CD], [" • "], ["Ability damage restores "], ["10/12.5/15 energy",C_MANA]]], short: "Engage with the shield ready; fighting itself restores your energy." },
              { stats: [[["Cooldown "], ["8/7/6/5s",C_CD], [" • "], ["Cost "], ["75/70/65/60 energy",C_MANA], [" • "], ["Next "], ["3 attacks",C_CD], [" in "], ["8s",C_CD], [" gain "], ["+75 range",C_CD], [" • "], ["Bonus magic damage "], ["12–40 +3/3.5/4/4.5% max health",C_MAGIC], [" • "], ["Blade through a champion: "], ["5.5/6/6.5/7% max health",C_MAGIC], [" and "], ["+50% attack speed",C_CD], [" • "], ["Slow "], ["15/20/25/30%",C_MS], [" for "], ["2s",C_CD], [" while fleeing • "], ["150% to minions and monsters, cap 225",C_MAGIC]]], short: "Max first. Park the blade behind them so the pull drags through them." },
              { stats: [[["Cooldown "], ["18/16/14/12s",C_CD], [" • "], ["Cost "], ["20 energy",C_MANA], [" • "], ["Send the blade to an ally or yourself; zone moves with it"], [" • "], ["Blocks non-turret basic attacks for "], ["1.75s",C_CD]]], short: "Max last. Send it to the carry being attacked, not to yourself from far away." },
              { stats: [[["Cooldown "], ["16/14/12/10s",C_CD], [" • "], ["Cost "], ["75 energy",C_MANA], [" • "], ["Range "], ["600",C_CD], [" • "], ["Physical damage "], ["60/90/120/150",C_PHYS], [" • "], ["Taunt "], ["1.5s",C_CD], [" on champions and monsters • Skill 1 and 2 castable during the dash"]]], short: "Max second. Engage and escape in one; Flash during it to extend the taunt." },
              { stats: [[["Cooldown "], ["120/110/100s",C_CD], [" • unlocks at "], ["5/9/13",C_CD], [" • global"], [" • "], ["Channel "], ["3s",C_CD], [", shield for "], ["5s",C_CD], [" on an ally anywhere"], [" • "], ["Shield "], ["160/260/360",C_HP], [" growing "], ["+1% per 1% missing health",C_HP], [" up to "], ["+60%",C_HP], [" • "], ["Then you and the blade teleport to them; channel can be interrupted"]]], short: "Cast early on the ally being attacked; the instant shield saves them, not your arrival." }
            ]
          : [
              { stats: [[["درع "], ["51–100 +14% صحة إضافية",C_HP], [" لمدة "], ["2.5",C_CD], [" ثانية بعد ما تأثير المهارة يخلص"], [" • "], ["التأثير على بطل يقلّل الانتظار "], ["4–7.5",C_CD], [" ثوانٍ"], [" • "], ["ضرر المهارات بيرجّع "], ["10/12.5/15 طاقة",C_MANA]]], short: "ادخل ودرعك جاهز؛ القتال نفسه بيرجّع طاقتك." },
              { stats: [[["الانتظار "], ["8/7/6/5",C_CD], [" ثوانٍ • "], ["التكلفة "], ["75/70/65/60 طاقة",C_MANA], [" • "], ["الضربات الـ"], ["3",C_CD], [" التالية خلال "], ["8",C_CD], [" ثوانٍ مداها "], ["+75",C_CD], [" • "], ["ضرر سحري إضافي "], ["12–40 +3/3.5/4/4.5% من الصحة القصوى",C_MAGIC], [" • "], ["النصل من جوه بطل: "], ["5.5/6/6.5/7% من الصحة القصوى",C_MAGIC], [" وسرعة هجوم "], ["+50%",C_CD], [" • "], ["إبطاء "], ["15/20/25/30%",C_MS], [" لمدة "], ["ثانيتين",C_CD], [" أثناء هروبه • "], ["150% للمينيونز والوحوش بسقف 225",C_MAGIC]]], short: "طوّرها أولًا. اترك النصل خلف الخصم حتى يمرّ السحب من خلاله." },
              { stats: [[["الانتظار "], ["18/16/14/12",C_CD], [" ثانية • "], ["التكلفة "], ["20 طاقة",C_MANA], [" • "], ["أرسل النصل إلى حليف أو إلى نفسك؛ فالنطاق يتحرّك معه"], [" • "], ["تمنع الضربات العادية عدا ضربات البرج لمدة "], ["1.75",C_CD], [" ثانية"]]], short: "طوّرها أخيرًا. أرسلها إلى الكاري الذي يتعرّض للهجوم لا إلى نفسك وأنت بعيد." },
              { stats: [[["الانتظار "], ["16/14/12/10",C_CD], [" ثانية • "], ["التكلفة "], ["75 طاقة",C_MANA], [" • "], ["المدى "], ["600",C_CD], [" • "], ["ضرر مادي "], ["60/90/120/150",C_PHYS], [" • "], ["استفزاز "], ["1.5",C_CD], [" ثانية للأبطال والوحوش • المهارة 1 و2 يتلعبوا أثناء الاندفاعة"]]], short: "طوّرها ثانيًا. دخول وهروب في مهارة واحدة، ويمدّ Flash أثناءها الاستفزاز." },
              { stats: [[["الانتظار "], ["120/110/100",C_CD], [" ثانية • يُفتح في "], ["5/9/13",C_CD], [" • عالمي"], [" • "], ["قناة "], ["3",C_CD], [" ثوانٍ ودرع لمدة "], ["5",C_CD], [" ثوانٍ لحليف في أي مكان"], [" • "], ["الدرع "], ["160/260/360",C_HP], [" ويتصاعد "], ["+1% لكل 1% صحة ناقصة",C_HP], [" حتى "], ["+60%",C_HP], [" • "], ["وبعدها بتتنقل انت والنصل عنده؛ القناة ممكن تتقطع"]]], short: "فعّلها مبكرًا على مَن يتعرّض للهجوم؛ فالدرع الفوري هو ما ينقذه لا وصولك." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'sett'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Left and right punches alternate • "], ["Right punch +50 range",C_CD], [", "], ["8x speed",C_CD], [", bonus physical damage "], ["5–100 +55% bonus AD",C_PHYS], [" • "], ["Bonus health regen grows with missing health",C_HP], [" • "], ["Resets to left after 2s without a right punch"]]], short: "Do not waste the right punch on a minion before engaging." },
              { stats: [[["Cooldown "], ["9/8/7/6/5s",C_CD], [" • "], ["Cost "], ["none",C_CD], [" • "], ["Next two attacks "], ["+50 range",C_CD], [" and bonus physical damage "], ["10/20/30/40/50",C_PHYS], [" scaling with target max health • "], ["Move speed "], ["+30%",C_MS], [" toward enemy champions for "], ["1.5s",C_CD], [" • "], ["Resets your attack"]]], short: "Max first. Cast right after a punch; do not burn the speed from far away." },
              { stats: [[["Cooldown "], ["18/16.5/15/13.5/12s",C_CD], [" • "], ["Cost "], ["all Grit",C_CD], [" • "], ["Stores damage taken as Grit up to "], ["50% max health",C_HP], [", decaying after "], ["4s",C_CD], [" • "], ["Shield equal to Grit spent for "], ["3s",C_HP], [" • "], ["Punch after "], ["0.75s",C_CD], [": "], ["80/100/120/140/160",C_PHYS], [" scaling with Grit and bonus AD, center true damage, sides physical"]]], short: "Max second. Never fire at empty Grit unless the shield saves you." },
              { stats: [[["Cooldown "], ["16/14.5/13/11.5/10s",C_CD], [" • "], ["Cost "], ["none",C_CD], [" • "], ["Range "], ["450",C_CD], [" • "], ["Physical damage "], ["50/70/90/110/130 +60% AD",C_PHYS], [" • "], ["Slow "], ["70%",C_MS], [" for "], ["0.5s",C_CD], [" • "], ["Enemy on each side: everyone stunned "], ["1s",C_CD]]], short: "Max last. Stand between two units or it is only a slow." },
              { stats: [[["Cooldown "], ["120/100/80s",C_CD], [" • "], ["Cost "], ["none",C_CD], [" • "], ["Range "], ["400",C_CD], [", carry "], ["600",C_CD], [" • "], ["Physical damage "], ["200/300/400 +120% bonus AD",C_PHYS], [" plus "], ["40/50/60% of target bonus health",C_PHYS], [" • "], ["Slow "], ["99%",C_MS], [" for "], ["1s",C_CD], [" around the landing • "], ["Terrain ends the leap early"]]], short: "Slam the tank into their backline, or peel whoever dives your team." }
            ]
          : [
              { stats: [[["لكمات شمال ويمين بالتناوب • "], ["اليمين مداها +50",C_CD], [" وسرعتها "], ["8 أضعاف",C_CD], [" وضررها المادي الإضافي "], ["5–100 +55% bonus AD",C_PHYS], [" • "], ["تجدّد صحة إضافي يزيد مع الصحة الناقصة",C_HP], [" • "], ["تعود إلى اليسار إذا لم تضرب اليمين خلال ثانيتين"]]], short: "لا تضيّع الضربة اليمنى على تابع قبل الدخول على البطل." },
              { stats: [[["الانتظار "], ["9/8/7/6/5",C_CD], [" ثوانٍ • "], ["التكلفة "], ["لا يوجد",C_CD], [" • "], ["الضربتين الجايين مداهم "], ["+50",C_CD], [" وضررهما المادي الإضافي "], ["10/20/30/40/50",C_PHYS], [" ويزيد مع صحة الهدف القصوى • "], ["سرعة حركة "], ["+30%",C_MS], [" ناحية أبطال العدو لمدة "], ["1.5",C_CD], [" ثانية • "], ["بتعيد ضبط ضربتك"]]], short: "طوّرها أولًا. استخدمها بعد لكمة مباشرةً ولا تحرق السرعة من بعيد." },
              { stats: [[["الانتظار "], ["18/16.5/15/13.5/12",C_CD], [" ثانية • "], ["التكلفة "], ["Grit كله",C_CD], [" • "], ["يخزّن الضرر المتلقّى على شكل Grit حتى "], ["50% من صحتك القصوى",C_HP], [" وبيقل بعد "], ["4",C_CD], [" ثوانٍ • "], ["درع بقيمة Grit المصروف لمدة "], ["3",C_HP], [" ثوانٍ • "], ["لكمة بعد "], ["0.75",C_CD], [" ثانية: "], ["80/100/120/140/160",C_PHYS], [" ويزيد مع Grit وAD الإضافي؛ فالمركز ضرر حقيقي والجوانب ضرر مادي"]]], short: "طوّرها ثانيًا. لا تستخدمها وGrit فارغ إلا إذا كان الدرع سينقذك." },
              { stats: [[["الانتظار "], ["16/14.5/13/11.5/10",C_CD], [" ثوانٍ • "], ["التكلفة "], ["لا يوجد",C_CD], [" • "], ["المدى "], ["450",C_CD], [" • "], ["ضرر مادي "], ["50/70/90/110/130 +60% AD",C_PHYS], [" • "], ["إبطاء "], ["70%",C_MS], [" لمدة "], ["0.5",C_CD], [" ثانية • "], ["عدو في كل جهة: الكل بيتصعق "], ["ثانية",C_CD]]], short: "طوّرها أخيرًا. قِف بين وحدتين وإلا فلن تكون سوى إبطاء." },
              { stats: [[["الانتظار "], ["120/100/80",C_CD], [" ثانية • "], ["التكلفة "], ["لا يوجد",C_CD], [" • "], ["المدى "], ["400",C_CD], [" والطيران "], ["600",C_CD], [" • "], ["ضرر مادي "], ["200/300/400 +120% bonus AD",C_PHYS], [" و"], ["40/50/60% من صحة الهدف الإضافية",C_PHYS], [" • "], ["إبطاء "], ["99%",C_MS], [" لمدة "], ["ثانية",C_CD], [" حوالين النزول • "], ["الجدار يوقف الطيران مبكرًا"]]], short: "ادفع التانك نحو خطه الخلفي، أو أبعد مَن يدخل على فريقك." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Left and right punches alternate • "], ["Right punch bonus physical damage "], ["9–135",C_PHYS], [" by level • "], ["Bonus regen "], ["0.25/0.5/1/2 HP/s",C_HP], [" per "], ["5% missing health",C_HP], [" • "], ["Resets to left after 2s without a right punch"]]], short: "Short trades at low health heal you as you walk away." },
              { stats: [[["Cooldown "], ["9.5/8/6.5/5s",C_CD], [" • "], ["Cost "], ["none",C_CD], [" • "], ["Next two attacks total bonus damage "], ["10/40/70/100",C_PHYS], [" scaling with target max health and AD • "], ["Move speed "], ["+35%",C_MS], [" toward enemy champions for "], ["1.5s",C_CD], [" • "], ["Resets your attack"]]], short: "Max first. Cast right after a punch; do not burn the speed from far away." },
              { stats: [[["Cooldown "], ["16/14.5/13/11.5s",C_CD], [" • "], ["Cost "], ["all Grit",C_CD], [" • "], ["Stores damage taken as Grit up to "], ["50% max health",C_HP], [", decaying after "], ["4s",C_CD], [" • "], ["Shield equal to Grit spent for "], ["3s",C_HP], [" • "], ["Punch "], ["80/105/130/155",C_PHYS], [" scaling with Grit spent, center true damage, sides physical"]]], short: "Max second. Never fire at empty Grit unless the shield saves you." },
              { stats: [[["Cooldown "], ["13/11.5/10/8.5s",C_CD], [" • "], ["Cost "], ["none",C_CD], [" • "], ["Physical damage "], ["50/75/100/125",C_PHYS], [" • "], ["Slow "], ["50%",C_MS], [" for "], ["0.5s",C_CD], [" • "], ["Enemy on each side: everyone stunned "], ["1s",C_CD]]], short: "Max last. Stand between two units or it is only a slow." },
              { stats: [[["Cooldown "], ["70/65/60s",C_CD], [" • "], ["Cost "], ["none",C_CD], [" • "], ["Unlocks at "], ["5/9/13",C_CD], [", carry "], ["600",C_CD], [" • "], ["Damage "], ["200/300/400",C_PHYS], [" plus "], ["35/45/55% of target bonus health",C_PHYS], [" • "], ["Slow "], ["99%",C_MS], [" for "], ["1s",C_CD], [" around the landing • "], ["Terrain ends the leap early"]]], short: "Slam the tank into their backline, or peel whoever dives your team." }
            ]
          : [
              { stats: [[["لكمات شمال ويمين بالتناوب • "], ["ضرر اليمين المادي الإضافي "], ["9–135",C_PHYS], [" حسب المستوى • "], ["تجدد إضافي "], ["0.25/0.5/1/2",C_HP], [" صحة في الثانية لكل "], ["5% صحة ناقصة",C_HP], [" • "], ["تعود إلى اليسار إذا لم تضرب اليمين خلال ثانيتين"]]], short: "التبادلات القصيرة وأنت منخفض الصحة تُعيد إليك الصحة أثناء تحرّكك." },
              { stats: [[["الانتظار "], ["9.5/8/6.5/5",C_CD], [" ثوانٍ • "], ["التكلفة "], ["لا يوجد",C_CD], [" • "], ["الضربتين الجايين ضررهم الإضافي الكلي "], ["10/40/70/100",C_PHYS], [" ويزيد مع صحة الهدف القصوى وAD • "], ["سرعة حركة "], ["+35%",C_MS], [" ناحية أبطال العدو لمدة "], ["1.5",C_CD], [" ثانية • "], ["بتعيد ضبط ضربتك"]]], short: "طوّرها أولًا. استخدمها بعد لكمة مباشرةً ولا تحرق السرعة من بعيد." },
              { stats: [[["الانتظار "], ["16/14.5/13/11.5",C_CD], [" ثانية • "], ["التكلفة "], ["Grit كله",C_CD], [" • "], ["يخزّن الضرر المتلقّى على شكل Grit حتى "], ["50% من صحتك القصوى",C_HP], [" وبيقل بعد "], ["4",C_CD], [" ثوانٍ • "], ["درع بقيمة Grit المصروف لمدة "], ["3",C_HP], [" ثوانٍ • "], ["لكمة "], ["80/105/130/155",C_PHYS], [" ويزيد مع Grit المصروف؛ فالمركز ضرر حقيقي والجوانب ضرر مادي"]]], short: "طوّرها ثانيًا. لا تستخدمها وGrit فارغ إلا إذا كان الدرع سينقذك." },
              { stats: [[["الانتظار "], ["13/11.5/10/8.5",C_CD], [" ثوانٍ • "], ["التكلفة "], ["لا يوجد",C_CD], [" • "], ["ضرر مادي "], ["50/75/100/125",C_PHYS], [" • "], ["إبطاء "], ["50%",C_MS], [" لمدة "], ["0.5",C_CD], [" ثانية • "], ["عدو في كل جهة: الكل بيتصعق "], ["ثانية",C_CD]]], short: "طوّرها أخيرًا. قِف بين وحدتين وإلا فلن تكون سوى إبطاء." },
              { stats: [[["الانتظار "], ["70/65/60",C_CD], [" ثانية • "], ["التكلفة "], ["لا يوجد",C_CD], [" • "], ["يُفتح في "], ["5/9/13",C_CD], [" والطيران "], ["600",C_CD], [" • "], ["ضرر "], ["200/300/400",C_PHYS], [" و"], ["35/45/55% من صحة الهدف الإضافية",C_PHYS], [" • "], ["إبطاء "], ["99%",C_MS], [" لمدة "], ["ثانية",C_CD], [" حوالين النزول • "], ["الجدار يوقف الطيران مبكرًا"]]], short: "ادفع التانك نحو خطه الخلفي، أو أبعد مَن يدخل على فريقك." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'sejuani' && game === 'lol-pc'
        ? (
      lang === 'en'
          ? [
              { stats: [[["Frost Armor after "], ["12–6s",C_CD], [" without champion, turret or large monster damage, by level"], [" • "], ["Bonus armor "], ["10 +75% bonus armor",C_ARMOR], [" • "], ["Bonus magic resist "], ["10 +75% bonus magic resist",C_MR], [" • "], ["Slow and cripple immunity, lingers "], ["3s",C_CD], [" after damage"], [" • "], ["Icebreaker: next attack or ability on a stunned, Frozen enemy deals "], ["10%",C_MAGIC], [" of their maximum health as magic damage, capped "], ["250",C_MAGIC], [" vs epic monsters"]]], short: "Engage while Frost Armor is up and shatter every stun with your next hit." },
              { stats: [[["Cooldown "], ["18/16.5/15/13.5/12s",C_CD], [" • "], ["Cost "], ["60/65/70/75/80",C_MANA], [" mana"], [" • "], ["Dash "], ["650",C_CD], [" • "], ["Magic damage "], ["90/140/190/240/290 +75% AP",C_MAGIC], [" • "], ["Knocks up for "], ["0.5s",C_CD], [" and stops on the first enemy champion"]]], short: "Max second. Your engage and escape; it cannot pass the frontline champion it hits." },
              { stats: [[["Cooldown "], ["9/8/7/6/5s",C_CD], [" • "], ["Cost "], ["60",C_MANA], [" mana"], [" • "], ["Range "], ["600",C_CD], [" • "], ["First swing physical damage "], ["5/15/25/35/45 +30% AP +4% max health",C_PHYS], [" • "], ["Second swing physical damage "], ["5/25/45/65/85 +60% AP +8% max health",C_PHYS], [" • "], ["Second swing slows "], ["75%",C_MS], [" for "], ["0.25s",C_CD], [" • "], ["Each swing applies Frost, and you can move during the cast"]]], short: "Max first. Both swings are two Frost stacks; aim where the target is going." },
              { stats: [[["Cooldown "], ["1.5s",C_CD], [" • "], ["Cost "], ["20",C_MANA], [" mana"], [" • "], ["Range "], ["600",C_CD], [" • "], ["Frost stacks to "], ["4",C_MAGIC], [" for "], ["5s",C_CD], [" from your attacks, W and nearby melee allies"], [" • "], ["Magic damage "], ["55/105/155/205/255 +70% AP",C_MAGIC], [" • "], ["Stuns "], ["1s",C_CD], [" and freezes, resets your attack timer"], [" • "], ["No new Frost on that target for "], ["8s",C_CD], [" after consumption"]]], short: "Max last. At 4 stacks stun, then attack at once to shatter Icebreaker." },
              { stats: [[["Cooldown "], ["120/105/90s",C_CD], [" • "], ["Cost "], ["100",C_MANA], [" mana"], [" • "], ["Range "], ["1300",C_CD], [" • "], ["Magic damage "], ["125/150/175 +40% AP",C_MAGIC], [" and stun "], ["1s",C_CD], [" on the first champion"], [" • "], ["After travelling "], ["425",C_CD], [" or more: damage "], ["200/300/400 +80% AP",C_MAGIC], [" and stun "], ["1.5s",C_CD], [" • "], ["Storm slows "], ["30%",C_MS], [" inside, then shatters after "], ["2s",C_CD], [" for that damage and "], ["80%",C_MS], [" slow for "], ["1s",C_CD]]], short: "Throw from range or fog to start the fight; point-blank only to chain after E." }
            ]
          : [
              { stats: [[["Frost Armor بعد "], ["12–6",C_CD], [" ثانية دون ضرر من أبطال أو أبراج أو وحوش كبيرة حسب المستوى"], [" • "], ["درع إضافي "], ["10 +75% bonus armor",C_ARMOR], [" • "], ["مقاومة سحر إضافية "], ["10 +75% bonus magic resist",C_MR], [" • "], ["مناعة ضد الإبطاء وcripple ويبقى "], ["3",C_CD], [" ثوانٍ بعد الضرر"], [" • "], ["Icebreaker: ضربتك أو مهارتك التالية على عدو مصعوق ومتجمّد تلحق ضررًا سحريًا "], ["10%",C_MAGIC], [" من صحته القصوى بحد "], ["250",C_MAGIC], [" على الوحوش الملحمية"]]], short: "ادخل وFrost Armor مفعّل واكسر كل صعقة بضربتك التالية." },
              { stats: [[["الانتظار "], ["18/16.5/15/13.5/12",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["60/65/70/75/80",C_MANA], [" مانا"], [" • "], ["اندفاعة "], ["650",C_CD], [" • "], ["ضرر سحري "], ["90/140/190/240/290 +75% AP",C_MAGIC], [" • "], ["رفع "], ["0.5",C_CD], [" ثانية وتتوقف عند أول بطل عدو"]]], short: "طوّرها ثانيًا. هي أداة دخولك وهروبك، ولن تعبر بطل الخط الأمامي الذي تصطدم به." },
              { stats: [[["الانتظار "], ["9/8/7/6/5",C_CD], [" ثوانٍ"], [" • "], ["التكلفة "], ["60",C_MANA], [" مانا"], [" • "], ["المدى "], ["600",C_CD], [" • "], ["الضربة الأولى ضرر جسدي "], ["5/15/25/35/45 +30% AP +4% max health",C_PHYS], [" • "], ["الضربة الثانية ضرر جسدي "], ["5/25/45/65/85 +60% AP +8% max health",C_PHYS], [" • "], ["والثانية تبطئ "], ["75%",C_MS], [" لمدة "], ["0.25",C_CD], [" ثانية"], [" • "], ["كل ضربة تضع Frost ويمكنك التحرّك أثناء الإلقاء"]]], short: "كبّرها الأول. ضربتيها شحنتين Frost، صوّب ناحية طريق الهدف." },
              { stats: [[["الانتظار "], ["1.5",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["20",C_MANA], [" مانا"], [" • "], ["المدى "], ["600",C_CD], [" • "], ["شحنات Frost حتى "], ["4",C_MAGIC], [" لمدة "], ["5",C_CD], [" ثوانٍ من ضرباتك وW وحلفاء Melee القريبين"], [" • "], ["ضرر سحري "], ["55/105/155/205/255 +70% AP",C_MAGIC], [" • "], ["صعقة "], ["1",C_CD], [" ثانية وتجميد وتجدّد مؤقت ضربتك"], [" • "], ["لا يُطبَّق Frost جديد على الهدف لمدة "], ["8",C_CD], [" ثوانٍ بعد الاستهلاك"]]], short: "طوّرها أخيرًا. عند 4 شحنات اصعق واضرب فورًا لتفعيل Icebreaker." },
              { stats: [[["الانتظار "], ["120/105/90",C_CD], [" ثانية"], [" • "], ["التكلفة "], ["100",C_MANA], [" مانا"], [" • "], ["المدى "], ["1300",C_CD], [" • "], ["ضرر سحري "], ["125/150/175 +40% AP",C_MAGIC], [" وصعقة "], ["1",C_CD], [" ثانية على أول بطل"], [" • "], ["إذا قطعت "], ["425",C_CD], [" أو أكثر: ضرر "], ["200/300/400 +80% AP",C_MAGIC], [" وصعقة "], ["1.5",C_CD], [" ثانية"], [" • "], ["تبطئ العاصفة "], ["30%",C_MS], [" مَن بداخلها وتنفجر بعد "], ["2",C_CD], [" ثانية بنفس الضرر وبطء "], ["80%",C_MS], [" لثانية"]]], short: "استخدمها من بعيد أو من الظلمة لبدء القتال، ومن قريب للتسلسل بعد E فقط." }
            ]
          )
        : activeChamp.id.toLowerCase() === 'rumble'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Heat per basic cast "], ["20",C_MAGIC], [" • Decay "], ["10/s",C_CD], [" after "], ["4s",C_CD], [" without casting"], [" • "], ["Danger Zone at "], ["50+",C_MAGIC], [" Heat, basics empowered "], ["50%",C_MAGIC], [" • "], ["Overheat at "], ["150",C_LETH], [" for "], ["4s",C_CD], [", no abilities"], [" • "], ["Overheated attack speed "], ["50–142.54%",C_MS], [" by level"], [" • "], ["Bonus magic damage "], ["5–44.12",C_MAGIC], [" +25% AP",C_MAGIC], [" +4% max health",C_MAGIC]]], short: "Trade above 50 Heat. Only reach 150 on purpose, in melee range, after your spells are spent." },
              { stats: [[["Cooldown "], ["10/9/8/7/6s",C_CD], [" • Cost none, generates "], ["20",C_MAGIC], [" Heat • Range "], ["600",C_CD], [" • "], ["Duration "], ["3s",C_CD], [" • "], ["Total magic damage "], ["75/106.25/137.5/168.75/200",C_MAGIC], [" +125% AP",C_MAGIC], [" +7.5–10% max health",C_MAGIC], [" • "], ["Danger Zone damage "], ["112.5–300",C_MAGIC], [" +187.5% AP",C_MAGIC], [" +11.25–15% max health",C_MAGIC], [" • "], ["Minion damage "], ["70%",C_CD]]], short: "Max first. Keep facing him and walk with him through the full flames." },
              { stats: [[["Cooldown "], ["6s",C_CD], [" • Cost none, generates "], ["20",C_MAGIC], [" Heat"], [" • "], ["Shield "], ["25/55/85/115/145",C_HP], [" +30% AP",C_MAGIC], [" +4% max health",C_HP], [" for "], ["1.5s",C_CD], [" • "], ["Move speed "], ["10/15/20/25/30%",C_MS], [" • "], ["Danger Zone shield up to "], ["217.5",C_HP], [" +45% AP",C_MAGIC], [" +6% max health",C_HP], [", speed up to "], ["45%",C_MS]]], short: "Max last. Warm up Heat with it, stick or leave, and watch it push you into Overheat." },
              { stats: [[["Recharge "], ["6s",C_CD], [" • Cost none, generates "], ["20",C_MAGIC], [" Heat • Range "], ["850",C_CD], [" • "], ["Charges "], ["2",C_CD], [", between casts "], ["0.5s",C_CD], [" • "], ["Magic damage "], ["55/80/105/130/155",C_MAGIC], [" +50% AP",C_MAGIC], [" • "], ["Slow "], ["15/20/25/30/35%",C_MS], [" for "], ["2s",C_CD], [" • "], ["Magic Resist shred "], ["10/12/14/16/18%",C_MR], [" for "], ["4s",C_CD], [", stacking to "], ["36%",C_MR], [" • "], ["Danger Zone effects "], ["+50%",C_MAGIC]]], short: "Max second. Open with it so shred and slow set up Q; hold the second for his dash." },
              { stats: [[["Cooldown "], ["130/105/80s",C_CD], [" • Cost none, no Heat • Range "], ["1750",C_CD], [" • "], ["Unlocks at "], ["6/11/16",C_CD], [" • "], ["Burn duration "], ["4.5s",C_CD], [" • "], ["Damage per 0.25s "], ["30/50/70",C_MAGIC], [" +12% AP",C_MAGIC], [" • "], ["Maximum damage "], ["600/1000/1400",C_MAGIC], [" +240% AP",C_MAGIC], [" • "], ["Slow inside "], ["35%",C_MS]]], short: "Draw it across a corridor or escape path. No Danger Zone bonus, and never cast it overheated — you cannot." }
            ]
          : [
              { stats: [[["حرارة كل مهارة أساسية "], ["20",C_MAGIC], [" • بتقل "], ["10",C_CD], [" كل ثانية بعد "], ["4",C_CD], [" ثوانٍ دون إلقاء"], [" • "], ["Danger Zone عند "], ["50+",C_MAGIC], [" والمهارات أقوى "], ["50%",C_MAGIC], [" • "], ["Overheat عند "], ["150",C_LETH], [" لمدة "], ["4",C_CD], [" ثوانٍ دون مهارات"], [" • "], ["سرعة هجوم السخونية "], ["50–142.54%",C_MS], [" حسب المستوى"], [" • "], ["ضرر سحري إضافي "], ["5–44.12",C_MAGIC], [" +25% AP",C_MAGIC], [" +4% من الصحة القصوى",C_MAGIC]]], short: "خُض التبادل فوق 50 حرارة، ولا تصل إلى 150 إلا عمدًا وأنت قريب وبعد إنفاق مهاراتك." },
              { stats: [[["الانتظار "], ["10/9/8/7/6",C_CD], [" ثانية • التكلفة بدون مانا وبتولد "], ["20",C_MAGIC], [" حرارة • المدى "], ["600",C_CD], [" • "], ["المدة "], ["3",C_CD], [" ثوانٍ"], [" • "], ["ضرر سحري إجمالي "], ["75/106.25/137.5/168.75/200",C_MAGIC], [" +125% AP",C_MAGIC], [" +7.5–10% من الصحة القصوى",C_MAGIC], [" • "], ["ضرر Danger Zone "], ["112.5–300",C_MAGIC], [" +187.5% AP",C_MAGIC], [" +11.25–15% من الصحة القصوى",C_MAGIC], [" • "], ["ضرر المينيونز "], ["70%",C_CD]]], short: "كبّرها الأول، وافضل مواجه الهدف وامشِ معاه طول النار." },
              { stats: [[["الانتظار "], ["6",C_CD], [" ثوانٍ • دون مانا وتولّد "], ["20",C_MAGIC], [" حرارة"], [" • "], ["درع "], ["25/55/85/115/145",C_HP], [" +30% AP",C_MAGIC], [" +4% من الصحة القصوى",C_HP], [" لمدة "], ["1.5",C_CD], [" ثانية"], [" • "], ["سرعة حركة "], ["10/15/20/25/30%",C_MS], [" • "], ["درع Danger Zone حتى "], ["217.5",C_HP], [" +45% AP",C_MAGIC], [" +6% من الصحة القصوى",C_HP], [" وسرعة حتى "], ["45%",C_MS]]], short: "طوّرها أخيرًا؛ ارفع الحرارة بها والتصق بالهدف أو انسحب، وانتبه لأنها قد توصلك إلى Overheat." },
              { stats: [[["تُستعاد الشحنة كل "], ["6",C_CD], [" ثوانٍ • دون مانا وكل إلقاء يولّد "], ["20",C_MAGIC], [" حرارة • المدى "], ["850",C_CD], [" • "], ["شحنات "], ["2",C_CD], [" وبين الإلقاء والآخر "], ["0.5",C_CD], [" ثانية"], [" • "], ["ضرر سحري "], ["55/80/105/130/155",C_MAGIC], [" +50% AP",C_MAGIC], [" • "], ["إبطاء "], ["15/20/25/30/35%",C_MS], [" لمدة "], ["2",C_CD], [" ثانية"], [" • "], ["خفض Magic Resist "], ["10/12/14/16/18%",C_MR], [" لمدة "], ["4",C_CD], [" ثوانٍ ويتراكم حتى "], ["36%",C_MR], [" • "], ["تأثيرات Danger Zone "], ["+50%",C_MAGIC]]], short: "طوّرها ثانيًا وابدأ بها حتى يجهّز الخفض والإبطاء مهارة Q، واحتفظ بالثانية لاندفاعته." },
              { stats: [[["الانتظار "], ["130/105/80",C_CD], [" ثانية • دون مانا ولا يولّد حرارة • المدى "], ["1750",C_CD], [" • "], ["يُفتح في "], ["6/11/16",C_CD], [" • "], ["مدة الحرق "], ["4.5",C_CD], [" ثانية"], [" • "], ["ضرر كل 0.25 ثانية "], ["30/50/70",C_MAGIC], [" +12% AP",C_MAGIC], [" • "], ["أقصى ضرر "], ["600/1000/1400",C_MAGIC], [" +240% AP",C_MAGIC], [" • "], ["إبطاء جوه الخط "], ["35%",C_MS]]], short: "ارسمه بالعرض عبر ممر أو على طريق هروب؛ وهو لا يستفيد من Danger Zone ولا يُلقى أثناء فرط الحرارة." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Danger Zone at "], ["50",C_MAGIC], [" Heat, basics empowered"], [" • "], ["Overheat at "], ["150",C_LETH], [" for "], ["4s",C_CD], [", no abilities"], [" • "], ["Bonus magic damage "], ["2.5 + 2.5/level",C_MAGIC], [" +25% AP",C_MAGIC], [" +5% max health",C_MAGIC], [" • "], ["Bonus attack speed while overheated"]]], short: "Trade above 50 Heat. Only reach 150 on purpose, in melee range, after your spells are spent." },
              { stats: [[["Cooldown "], ["8/7/6/5s",C_CD], [" • Cost none"], [" • "], ["Duration "], ["3s",C_CD], [" • "], ["Total magic damage "], ["100/140/180/220",C_MAGIC], [" +125% AP",C_MAGIC], [" +7/8/9/10% max health",C_MAGIC], [" • "], ["Danger Zone base damage "], ["150/210/270/330",C_MAGIC], [" • "], ["Minion damage "], ["105%",C_CD]]], short: "Max first. Walk with him and keep facing him; it shoves the wave hard." },
              { stats: [[["Cooldown "], ["5s",C_CD], [" • Cost none"], [" • "], ["Shield "], ["40/70/100/130",C_HP], [" +35% AP",C_MAGIC], [" +4% max health",C_HP], [" for "], ["1.5s",C_CD], [" • "], ["Move speed "], ["20/25/30/35%",C_MS], [" for "], ["1s",C_CD], [" • "], ["Danger Zone shield "], ["60/105/150/195",C_HP], [", speed "], ["30/37.5/45/52.5%",C_MS]]], short: "Max last. Keep Heat above 50 with it, stick or leave." },
              { stats: [[["Charge returns every "], ["6s",C_CD], [" • Cost none • Charges "], ["2",C_CD], [" • "], ["Magic damage "], ["60/90/120/150",C_MAGIC], [" +50% AP",C_MAGIC], [" • "], ["Slow "], ["30/35/40/45%",C_MS], [" for "], ["1.5s",C_CD], [" • "], ["Magic Resist shred "], ["8/12/16/20%",C_MR], [" for "], ["4s",C_CD], [" • "], ["On slowed target slow "], ["45/52.5/60/67.5%",C_MS], [", shred "], ["12/18/24/30%",C_MR], [" • "], ["Danger Zone damage "], ["90/135/180/225",C_MAGIC]]], short: "Max second. Open with it before Skill 1; hold the second harpoon for his dash." },
              { stats: [[["Cooldown "], ["80/70/60s",C_CD], [" • Cost none"], [" • "], ["Unlocks at "], ["5/9/13",C_CD], [" • "], ["Burn duration "], ["5s",C_CD], [" • "], ["Total magic damage "], ["800/1200/1600",C_MAGIC], [" +220% AP",C_MAGIC], [" • "], ["Slow inside "], ["45%",C_MS]]], short: "Aim it manually across a corridor or escape path; quick-tapping places it badly." }
            ]
          : [
              { stats: [[["منطقة الخطر عند "], ["50",C_MAGIC], [" حرارة والمهارات الأساسية أقوى"], [" • "], ["السخونية الزيادة عند "], ["150",C_LETH], [" لمدة "], ["4",C_CD], [" ثوانٍ دون مهارات"], [" • "], ["ضرر سحري إضافي "], ["2.5 + 2.5 لكل مستوى",C_MAGIC], [" +25% AP",C_MAGIC], [" +5% من الصحة القصوى",C_MAGIC], [" • "], ["سرعة هجوم إضافية أثناء فرط الحرارة"]]], short: "خُض التبادل فوق 50 حرارة، ولا تصل إلى 150 إلا عمدًا وأنت قريب وبعد إنفاق مهاراتك." },
              { stats: [[["الانتظار "], ["8/7/6/5",C_CD], [" ثانية • التكلفة بدون مانا"], [" • "], ["المدة "], ["3",C_CD], [" ثوانٍ"], [" • "], ["ضرر سحري إجمالي "], ["100/140/180/220",C_MAGIC], [" +125% AP",C_MAGIC], [" +7/8/9/10% من الصحة القصوى",C_MAGIC], [" • "], ["ضرر منطقة الخطر الأساسي "], ["150/210/270/330",C_MAGIC], [" • "], ["ضرر المينيونز "], ["105%",C_CD]]], short: "طوّرها أولًا وتحرّك مع الهدف وابقَ مواجهًا له، وتذكّر أنها تدفع الموجة بقوة." },
              { stats: [[["الانتظار "], ["5",C_CD], [" ثوانٍ • دون مانا"], [" • "], ["درع "], ["40/70/100/130",C_HP], [" +35% AP",C_MAGIC], [" +4% من الصحة القصوى",C_HP], [" لمدة "], ["1.5",C_CD], [" ثانية"], [" • "], ["سرعة حركة "], ["20/25/30/35%",C_MS], [" لمدة "], ["1",C_CD], [" ثانية"], [" • "], ["درع منطقة الخطر "], ["60/105/150/195",C_HP], [" وسرعة "], ["30/37.5/45/52.5%",C_MS]]], short: "طوّرها أخيرًا، وحافظ بها على حرارتك فوق 50 والتصق بالهدف أو انسحب." },
              { stats: [[["تُستعاد الشحنة كل "], ["6",C_CD], [" ثوانٍ • دون مانا • شحنات "], ["2",C_CD], [" • "], ["ضرر سحري "], ["60/90/120/150",C_MAGIC], [" +50% AP",C_MAGIC], [" • "], ["إبطاء "], ["30/35/40/45%",C_MS], [" لمدة "], ["1.5",C_CD], [" ثانية"], [" • "], ["خفض مقاومة سحر "], ["8/12/16/20%",C_MR], [" لمدة "], ["4",C_CD], [" ثوانٍ"], [" • "], ["على هدف مبطأ إبطاء "], ["45/52.5/60/67.5%",C_MS], [" وخفض "], ["12/18/24/30%",C_MR], [" • "], ["ضرر منطقة الخطر "], ["90/135/180/225",C_MAGIC]]], short: "طوّرها ثانيًا وابدأ بها قبل المهارة 1، واحتفظ بالحربة الثانية لاندفاعته." },
              { stats: [[["الانتظار "], ["80/70/60",C_CD], [" ثانية • التكلفة بدون مانا"], [" • "], ["يُفتح في "], ["5/9/13",C_CD], [" • "], ["مدة الحرق "], ["5",C_CD], [" ثوانٍ"], [" • "], ["ضرر سحري إجمالي "], ["800/1200/1600",C_MAGIC], [" +220% AP",C_MAGIC], [" • "], ["إبطاء جوه الخط "], ["45%",C_MS]]], short: "وجّهه يدويًا بالعرض عبر ممر أو على طريق هروب، فالضغط السريع يضعه بشكل خاطئ." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'rengar'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[["Leap range from brush or camouflage "], ["745",C_PHYS], [" • Leap lingers after leaving brush "], ["0.35s",C_CD], [" • Flash from brush cancels the leap"], [" • "], ["Ferocity per basic ability or first Q attack "], ["1",C_PHYS], [" • Empowered at "], ["4",C_PHYS], [" stacks with move speed "], ["30/40/50%",C_MS], [" for "], ["1.5s",C_CD], [" • "], ["Trophy per unique takedown within "], ["3s",C_CD], [" • Bonus AD up to "], ["25%",C_PHYS], [" at five Trophies"]]], short: "Play around brush, build Ferocity, and spend empowerment on what the fight needs." },
              { stats: [[["Cooldown "], ["6/5.5/5/4.5/4s",C_CD], [" • Cost none"], [" • "], ["Bonus physical damage "], ["20/55/90/125/160",C_PHYS], [" +5% AD",C_PHYS], [" • Attack speed "], ["40%",C_PHYS], [" for two attacks within "], ["3s",C_CD], [" • Attack reset"], [" • "], ["Empowered bonus damage up to "], ["240",C_PHYS], [" +20% AD",C_PHYS], [" • Empowered attack speed "], ["50–101%",C_PHYS], [" for "], ["5s",C_CD], [" • Does not end R"]]], short: "Max first. Activate before leaping; empowered Q is the kill pick." },
              { stats: [[["Cooldown "], ["16/14.5/13/11.5/10s",C_CD], [" • Cost none • Radius "], ["450",C_CD], [" • "], ["Magic damage "], ["50/80/110/140/170",C_MAGIC], [" +80% AP",C_MAGIC], [" • Bonus magic damage to monsters "], ["65–130",C_MAGIC], [" • "], ["Grey health stored "], ["50%",C_HP], [" of damage taken in last "], ["1.5s",C_CD], [" • From monsters "], ["100%",C_HP], [" • Heal equals grey health consumed"], [" • "], ["Empowered magic damage up to "], ["220",C_MAGIC], [" +80% AP",C_MAGIC], [" • Cleanses all crowd control"]]], short: "Max last. Hold it until after damage or crowd control lands." },
              { stats: [[["Cooldown "], ["10s",C_CD], [" • Cost none • Range "], ["1000",C_CD], [" • "], ["Physical damage "], ["55/100/145/190/235",C_PHYS], [" +80% bonus AD",C_PHYS], [" • "], ["Slow "], ["30/45/60/75/90%",C_MS], [" for "], ["1.75s",C_CD], [" • Reveal "], ["2s",C_CD], [" • "], ["Empowered physical damage up to "], ["305",C_PHYS], [" • Roots instead of slowing"]]], short: "Max second. Throw it mid-leap; empowered E holds a runner still." },
              { stats: [[["Cooldown "], ["100/90/80s",C_CD], [" • Cost none • Detection radius "], ["2500/3000/3500",C_CD], [" • "], ["Camouflage after "], ["2s",C_CD], [" • Duration "], ["12/16/20s",C_CD], [" • Bonus move speed "], ["40/50/60%",C_MS], [" • "], ["First hit bonus physical damage "], ["100% AD",C_PHYS], [" • Armor reduction "], ["15/20/25",C_ARMOR], [" for "], ["4s",C_CD], [" • "], ["Nearest enemy revealed and nearby allies alerted • Abilities other than Q end it"]]], short: "Unlocks at level 6. Hunt isolated targets and use it for vision before objectives." }
            ]
          : [
              { stats: [[["مدى القفزة من العشب أو التمويه "], ["745",C_PHYS], [" • تبقى القفزة متاحة بعد الخروج من العشب "], ["0.35",C_CD], [" ثانية • Flash من العشب بيلغي القفزة"], [" • "], ["Ferocity عند كل مهارة أساسية أو أول ضربة Q "], ["1",C_PHYS], [" • التعزيز عند "], ["4",C_PHYS], [" شحنات مع سرعة حركة "], ["30/40/50%",C_MS], [" لمدة "], ["1.5",C_CD], [" ثانية"], [" • "], ["Trophy على كل إطاحة فريدة خلال "], ["3",C_CD], [" ثوانٍ • AD إضافي حتى "], ["25%",C_PHYS], [" عند خمسة"]]], short: "العب حول العشب وابنِ Ferocity واصرف التعزيز على ما يحتاج إليه القتال." },
              { stats: [[["الانتظار "], ["6/5.5/5/4.5/4",C_CD], [" ثوانٍ • دون تكلفة"], [" • "], ["ضرر مادي إضافي "], ["20/55/90/125/160",C_PHYS], [" +5% AD",C_PHYS], [" • سرعة هجوم "], ["40%",C_PHYS], [" لضربتين خلال "], ["3",C_CD], [" ثوانٍ • إعادة ضبط الضربة"], [" • "], ["ضرر المعزّزة الإضافي حتى "], ["240",C_PHYS], [" +20% AD",C_PHYS], [" • سرعة هجوم المعززة "], ["50–101%",C_PHYS], [" لمدة "], ["5",C_CD], [" ثوانٍ • لا تنهي R"]]], short: "كبّرها الأول. فعّلها قبل القفز، والمعززة اختيار القتل." },
              { stats: [[["الانتظار "], ["16/14.5/13/11.5/10",C_CD], [" ثوانٍ • التكلفة: بلا تكلفة • النطاق "], ["450",C_CD], [" • "], ["ضرر سحري "], ["50/80/110/140/170",C_MAGIC], [" +80% AP",C_MAGIC], [" • ضرر سحري زيادة على الوحوش "], ["65–130",C_MAGIC], [" • "], ["الصحة الرمادية المخزنة "], ["50%",C_HP], [" من ضرر آخر "], ["1.5",C_CD], [" ثانية • من الوحوش "], ["100%",C_HP], [" • العلاج بقدر الصحة الرمادية المستهلكة"], [" • "], ["ضرر المعزّزة السحري حتى "], ["220",C_MAGIC], [" +80% AP",C_MAGIC], [" • تزيل جميع تأثيرات التحكم"]]], short: "طوّرها أخيرًا. احفظها إلى ما بعد وصول الضرر أو التحكم إليك." },
              { stats: [[["الانتظار "], ["10",C_CD], [" ثوانٍ • دون تكلفة • المدى "], ["1000",C_CD], [" • "], ["ضرر مادي "], ["55/100/145/190/235",C_PHYS], [" +80% AD إضافي",C_PHYS], [" • "], ["إبطاء "], ["30/45/60/75/90%",C_MS], [" لمدة "], ["1.75",C_CD], [" ثانية • كشف "], ["2",C_CD], [" ثانية"], [" • "], ["ضرر المعزّزة المادي حتى "], ["305",C_PHYS], [" • تثبيت بدل الإبطاء"]]], short: "طوّرها ثانيًا. ارمِها وأنت في الهواء، فالمعزّزة تثبّت الهارب." },
              { stats: [[["الانتظار "], ["100/90/80",C_CD], [" ثانية • التكلفة بدون تكلفة • نطاق الكشف "], ["2500/3000/3500",C_CD], [" • "], ["تمويه بعد "], ["2",C_CD], [" ثانية • المدة "], ["12/16/20",C_CD], [" ثانية • سرعة حركة إضافية "], ["40/50/60%",C_MS], [" • "], ["ضرر الضربة الأولى المادي الإضافي "], ["100% AD",C_PHYS], [" • خفض Armor "], ["15/20/25",C_ARMOR], [" لمدة "], ["4",C_CD], [" ثوانٍ"], [" • "], ["أقرب عدو بيتكشف وحلفاؤه القريبين بيتنبهوا • أي مهارة غير Q بتنهيها"]]], short: "تُفتح عند المستوى 6. اصطد الهدف المنعزل واستخدمها للكشف قبل الأهداف." }
            ]
        : lang === 'en'
          ? [
              { stats: [[["Leap from brush or camouflage • Leap grants "], ["1",C_PHYS], [" Ferocity if none came from attacks"], [" • "], ["Ferocity per basic ability "], ["1",C_PHYS], [" • Empowered at "], ["4",C_PHYS], [" stacks with move speed "], ["30%",C_MS], [" for "], ["1.5s",C_CD], [" • Ferocity lost after "], ["8s",C_CD], [" out of combat"], [" • "], ["Bonus AD per unique takedown within "], ["3s",C_CD], [" from "], ["4%",C_PHYS], [" up to "], ["20%",C_PHYS]]], short: "Play around brush, build Ferocity, and spend empowerment on what the fight needs." },
              { stats: [[["Cooldown "], ["5/5/4/4s",C_CD], [" • Cost none"], [" • "], ["Attack speed "], ["40%",C_PHYS], [" for two attacks within "], ["3s",C_CD], [" • First-hit bonus physical damage "], ["40/80/120/160",C_PHYS], [" +5/10/15/20% AD",C_PHYS], [" • "], ["First hit always crits, up to "], ["80%",C_PHYS], [" more damage from crit chance"], [" • "], ["Empowered attack speed "], ["45%",C_PHYS], [" for "], ["3s",C_CD], [" • Larger first-hit bonus damage"]]], short: "Max first. Activate before leaping; empowered Skill 1 is the kill pick." },
              { stats: [[["Cooldown "], ["16/14/12/10s",C_CD], [" • Cost none"], [" • "], ["Magic damage "], ["60/100/140/180",C_MAGIC], [" • "], ["Heal "], ["60%",C_HP], [" of damage taken in last "], ["2s",C_CD], [" • From monsters "], ["100%",C_HP], [" • "], ["Empowered more damage, same heal • Cleanses all crowd control"]]], short: "Max second. Hold it until after damage or crowd control lands." },
              { stats: [[["Cooldown "], ["10s",C_CD], [" • Cost none"], [" • "], ["Physical damage and reveal "], ["2s",C_CD], [" • "], ["Slow "], ["30%",C_MS], [" for "], ["1.75s",C_CD], [" • "], ["Empowered root "], ["1.75s",C_CD], [" instead of slowing"]]], short: "Max last. Throw it mid-leap; empowered Skill 3 holds a runner still." },
              { stats: [[["Cooldown "], ["85/75/65s",C_CD], [" • Cost none • Duration "], ["12/14/16s",C_CD], [" • "], ["Bonus move speed "], ["40%",C_MS], [" • Camouflage after "], ["1s",C_CD], [" • Nearest enemy revealed"], [" • "], ["Next attack leaps without brush • Armor shred "], ["16/24/32",C_ARMOR]]], short: "Unlocks at level 5. Hunt isolated targets and use it for vision before objectives." }
            ]
          : [
              { stats: [[["قفزة من العشب أو التمويه • تمنح القفزة "], ["1",C_PHYS], [" Ferocity إذا لم توجد شحنة من الضربات"], [" • "], ["Ferocity على كل مهارة أساسية "], ["1",C_PHYS], [" • التعزيز عند "], ["4",C_PHYS], [" شحنات مع سرعة حركة "], ["30%",C_MS], [" لمدة "], ["1.5",C_CD], [" ثانية • تضيع Ferocity بعد "], ["8",C_CD], [" ثوانٍ خارج القتال"], [" • "], ["AD إضافي على كل إطاحة فريدة خلال "], ["3",C_CD], [" ثوانٍ من "], ["4%",C_PHYS], [" حتى "], ["20%",C_PHYS]]], short: "العب حول العشب وابنِ Ferocity واصرف التعزيز على ما يحتاج إليه القتال." },
              { stats: [[["الانتظار "], ["5/5/4/4",C_CD], [" ثوانٍ • دون تكلفة"], [" • "], ["سرعة هجوم "], ["40%",C_PHYS], [" لضربتين خلال "], ["3",C_CD], [" ثوانٍ • ضرر الضربة الأولى المادي الإضافي "], ["40/80/120/160",C_PHYS], [" +5/10/15/20% AD",C_PHYS], [" • "], ["الضربة الأولى حرجة دائمًا ويزيد ضررها حتى "], ["80%",C_PHYS], [" مع فرصة الضربة الحرجة"], [" • "], ["سرعة هجوم المعززة "], ["45%",C_PHYS], [" لمدة "], ["3",C_CD], [" ثوانٍ • ضرر الضربة الأولى أكبر"]]], short: "كبّرها الأول. فعّلها قبل القفز، والمعززة اختيار القتل." },
              { stats: [[["الانتظار "], ["16/14/12/10",C_CD], [" ثوانٍ • دون تكلفة"], [" • "], ["ضرر سحري "], ["60/100/140/180",C_MAGIC], [" • "], ["علاج "], ["60%",C_HP], [" من ضرر آخر "], ["2",C_CD], [" ثانية • من الوحوش "], ["100%",C_HP], [" • "], ["تمنح المعزّزة ضررًا أكبر والعلاج نفسه • وتزيل جميع تأثيرات التحكم"]]], short: "طوّرها ثانيًا. احفظها إلى ما بعد وصول الضرر أو التحكم إليك." },
              { stats: [[["الانتظار "], ["10",C_CD], [" ثوانٍ • دون تكلفة"], [" • "], ["ضرر مادي وكشف "], ["2",C_CD], [" ثانية"], [" • "], ["إبطاء "], ["30%",C_MS], [" لمدة "], ["1.75",C_CD], [" ثانية"], [" • "], ["تثبيت المعززة "], ["1.75",C_CD], [" ثانية بدل الإبطاء"]]], short: "طوّرها أخيرًا. ارمِها وأنت في الهواء، فالمعزّزة تثبّت الهارب." },
              { stats: [[["الانتظار "], ["85/75/65",C_CD], [" ثانية • التكلفة بدون تكلفة • المدة "], ["12/14/16",C_CD], [" ثانية"], [" • "], ["سرعة حركة إضافية "], ["40%",C_MS], [" • تمويه بعد "], ["1",C_CD], [" ثانية • أقرب عدو بيتكشف"], [" • "], ["الضربة التالية تقفز دون عشب • وخفض Armor "], ["16/24/32",C_ARMOR]]], short: "يُفتح عند المستوى 5. اصطد الهدف المنعزل واستخدمه للكشف قبل الأهداف." }
            ]
        )

        : activeChamp.id.toLowerCase() === 'renekton'
        ? (
      game === 'lol-pc'
        ? lang === 'en'
          ? [
              { stats: [[[ "Fury per basic attack "], ["5",C_PHYS], [" • Bonus Fury below half Health "], ["+50%",C_PHYS], [" from all sources • Empowered ability at "], ["50+",C_PHYS], [" Fury consumes "], ["50",C_PHYS], [" • First E does not consume • Empowered abilities generate no Fury • Decay after "], ["12s",C_CD], [" out of combat"]]], short: "Build Fury on the wave, then spend 50 on the ability the trade needs." },
              { stats: [[[ "Cooldown "], ["7s",C_CD], [" • Cost none • Physical damage "], ["60/90/120/150/180",C_PHYS], [" +100% bonus AD",C_PHYS], [" • Heal per non-champion "], ["2/3/4/5/6",C_HP], [" +2% bonus AD",C_HP], [" • Heal per champion "], ["12/20/28/36/44",C_HP], [" +17% bonus AD",C_HP], [" • Heal cap "], ["50/75/100/125/150",C_HP], [" • Fury per hit "], ["2.5",C_PHYS], [" non-champion, "], ["10",C_PHYS], [" champion • Empowered damage "], ["90/135/180/225/270",C_PHYS], [" +140% bonus AD",C_PHYS], [" • Empowered heal per champion "], ["36/60/84/108/132",C_HP], [" +51% bonus AD",C_HP], [" • Empowered heal cap "], ["200/300/400/500/600",C_HP]]], short: "Max first. Cast inside wave and enemy together for healing and Fury." },
              { stats: [[[ "Cooldown "], ["16/14/12/10/8s",C_CD], [" • Cost none • Two strikes, total physical damage "], ["10/40/70/100/130",C_PHYS], [" +150% AD",C_PHYS], [" • Stun "], ["0.75s",C_CD], [" • Fury on champion hit "], ["10",C_PHYS], [" • Attack reset • Empowered three strikes "], ["15/60/105/150/195",C_PHYS], [" +225% AD",C_PHYS], [" • Empowered stun "], ["1.5s",C_CD], [" • Destroys damage shields before damage"]]], short: "Max last. Save empowered W for shields or the target who must be locked down." },
              { stats: [[[ "Cooldown "], ["16/14.5/13/11.5/10s",C_CD], [" • Cost none • Dash physical damage "], ["40/70/100/130/160",C_PHYS], [" +90% bonus AD",C_PHYS], [" • Fury per hit "], ["2",C_PHYS], [" non-champion, "], ["10",C_PHYS], [" champion • Recast within "], ["4s",C_CD], [" on enemy hit • Empowered recast damage "], ["70/115/160/205/250",C_PHYS], [" +135% bonus AD",C_PHYS], [" • Armor shred "], ["25/27.5/30/32.5/35%",C_ARMOR], [" for "], ["4s",C_CD]]], short: "Max second. First dash in through minions, second dash out or to chase." },
              { stats: [[[ "Cooldown "], ["120/100/80s",C_CD], [" • Cost none • Duration "], ["15s",C_CD], [" • Bonus Health "], ["300/500/700",C_HP], [" • Magic damage per second "], ["60/150/240",C_MAGIC], [" +10% AP +10% bonus AD",C_MAGIC], [" • Fury at once "], ["20",C_PHYS], [" • Fury per second "], ["5",C_PHYS]]], short: "Unlocks at level 6. Cast as you commit so health and Fury work all fight." }
            ]
          : [
              { stats: [[[ "Fury على كل ضربة عادية "], ["5",C_PHYS], [" • Fury إضافي تحت نصف الصحة "], ["+50%",C_PHYS], [" من كل المصادر • تعزيز المهارة عند "], ["50+",C_PHYS], [" Fury ويستهلك "], ["50",C_PHYS], [" • لا تستهلك E الأولى Fury • ولا تولّد المعزّزة Fury • والتناقص بعد "], ["12",C_CD], [" ثانية خارج القتال"]]], short: "ابنِ Fury على الموجة واصرف 50 على المهارة التي يحتاج إليها التبادل." },
              { stats: [[[ "الانتظار "], ["7",C_CD], [" ثوانٍ • دون تكلفة • ضرر مادي "], ["60/90/120/150/180",C_PHYS], [" +100% AD إضافي",C_PHYS], [" • علاج على غير البطل "], ["2/3/4/5/6",C_HP], [" +2% AD إضافي",C_HP], [" • علاج على البطل "], ["12/20/28/36/44",C_HP], [" +17% AD إضافي",C_HP], [" • سقف العلاج "], ["50/75/100/125/150",C_HP], [" • Fury على الإصابة "], ["2.5",C_PHYS], [" غير بطل و"], ["10",C_PHYS], [" بطل • ضرر المعززة "], ["90/135/180/225/270",C_PHYS], [" +140% AD إضافي",C_PHYS], [" • علاج المعززة على البطل "], ["36/60/84/108/132",C_HP], [" +51% AD إضافي",C_HP], [" • سقف علاج المعززة "], ["200/300/400/500/600",C_HP]]], short: "كبّرها الأول. اضربها وسط الموجة والخصم مع بعض للعلاج والـ Fury." },
              { stats: [[[ "الانتظار "], ["16/14/12/10/8",C_CD], [" ثوانٍ • دون تكلفة • ضربتان بإجمالي ضرر مادي "], ["10/40/70/100/130",C_PHYS], [" +150% AD",C_PHYS], [" • صعق "], ["0.75",C_CD], [" ثانية • Fury على إصابة بطل "], ["10",C_PHYS], [" • إعادة ضبط الضربة • المعززة ثلاث ضربات "], ["15/60/105/150/195",C_PHYS], [" +225% AD",C_PHYS], [" • صعق المعززة "], ["1.5",C_CD], [" ثانية • تكسر دروع الحماية قبل الضرر"]]], short: "طوّرها أخيرًا. احفظ W المعزّزة للدروع أو للهدف الذي يجب تثبيته." },
              { stats: [[[ "الانتظار "], ["16/14.5/13/11.5/10",C_CD], [" ثوانٍ • دون تكلفة • ضرر الاندفاعة المادي "], ["40/70/100/130/160",C_PHYS], [" +90% AD إضافي",C_PHYS], [" • Fury على الإصابة "], ["2",C_PHYS], [" غير بطل و"], ["10",C_PHYS], [" بطل • إعادة خلال "], ["4",C_CD], [" ثوانٍ إذا أصابت عدوًا • ضرر الثانية المعزّزة "], ["70/115/160/205/250",C_PHYS], [" +135% AD إضافي",C_PHYS], [" • خفض Armor "], ["25/27.5/30/32.5/35%",C_ARMOR], [" لمدة "], ["4",C_CD], [" ثوانٍ"]]], short: "طوّرها ثانيًا. الأولى للدخول عبر الأتباع، والثانية للخروج أو المطاردة." },
              { stats: [[[ "الانتظار "], ["120/100/80",C_CD], [" ثانية • التكلفة بدون تكلفة • المدة "], ["15",C_CD], [" ثانية • صحة إضافية "], ["300/500/700",C_HP], [" • ضرر سحري كل ثانية "], ["60/150/240",C_MAGIC], [" +10% AP و10% AD إضافي",C_MAGIC], [" • Fury فورًا "], ["20",C_PHYS], [" • Fury كل ثانية "], ["5",C_PHYS]]], short: "تُفتح عند المستوى 6. فعّلها في بداية الالتزام حتى تعمل الصحة وFury طوال القتال." }
            ]
        : lang === 'en'
          ? [
              { stats: [[[ "Fury per basic attack "], ["5",C_PHYS], [" • Bonus Fury below half Health "], ["+50%",C_PHYS], [" from all sources • Empowered ability at "], ["50+",C_PHYS], [" Fury consumes "], ["50",C_PHYS], [" • Decay after "], ["6s",C_CD], [" out of combat"]]], short: "Build Fury on minions, then spend 50 on the ability the trade needs." },
              { stats: [[[ "Cooldown "], ["7s",C_CD], [" • Cost none • Physical damage "], ["80/130/180/230",C_PHYS], [" +100% bonus AD",C_PHYS], [" • Heal per enemy "], ["4/6/8/10",C_HP], [" +5% bonus AD",C_HP], [" • Heal per champion "], ["16/24/32/40",C_HP], [" +20% bonus AD",C_HP], [" • Heal cap "], ["50/85/120/155",C_HP], [" • Fury per hit "], ["5",C_PHYS], [" enemy, "], ["10",C_PHYS], [" champion, max "], ["30",C_PHYS], [" per cast • Empowered damage "], ["120/195/270/345",C_PHYS], [" +135% bonus AD",C_PHYS], [" • Empowered heal per champion "], ["48/72/96/120",C_HP], [" +60% bonus AD",C_HP], [" • Empowered heal cap "], ["200/350/500/650",C_HP], [" • Radius grows during Ult"]]], short: "Max first. Cast inside wave and enemy together for healing and Fury." },
              { stats: [[[ "Cooldown "], ["14/12/10/8s",C_CD], [" • Cost none • Bonus attack range "], ["+50",C_CD], [" • Two strikes, total physical damage "], ["20/60/100/140",C_PHYS], [" +150% AD",C_PHYS], [" • Stun "], ["0.75s",C_CD], [" • Bonus Fury on champion hit "], ["10",C_PHYS], [" • Empowered three strikes "], ["30/90/150/210",C_PHYS], [" +225% AD",C_PHYS], [" • Empowered stun "], ["1.5s",C_CD], [" • Destroys damage shields"]]], short: "Max last. Save empowered Skill 2 for shields or the target who must be locked down." },
              { stats: [[[ "Cooldown "], ["14.5/13/11.5/10s",C_CD], [" • Cost none • Dash physical damage "], ["40/80/120/160",C_PHYS], [" +90% bonus AD",C_PHYS], [" • Fury per hit "], ["5",C_PHYS], [" enemy, "], ["10",C_PHYS], [" champion, max "], ["30",C_PHYS], [" per cast • Recast within "], ["4s",C_CD], [" on enemy hit • Empowered recast damage "], ["70/130/190/250",C_PHYS], [" +135% bonus AD",C_PHYS], [" • Armor shred "], ["25/30/35/40%",C_ARMOR], [" for "], ["4s",C_CD], [" • Empowered champion hit refunds "], ["20",C_PHYS], [" Fury"]]], short: "Max second. First dash in through minions, second dash out or to chase." },
              { stats: [[[ "Cooldown "], ["75/70/65s",C_CD], [" • Cost none • Duration "], ["12s",C_CD], [" • Bonus Health "], ["300/575/850",C_HP], [" • Magic damage per second "], ["70/120/170",C_MAGIC], [" +20% AP",C_MAGIC], [" • Fury at once "], ["20",C_PHYS], [" • Fury per second "], ["5",C_PHYS], [" • Bonus attack range "], ["+50",C_CD], [" • Skill 1 radius grows"]]], short: "Unlocks at level 5. Cast as you commit so health and Fury work all fight." }
            ]
          : [
              { stats: [[[ "Fury على كل ضربة عادية "], ["5",C_PHYS], [" • Fury إضافي تحت نصف الصحة "], ["+50%",C_PHYS], [" من كل المصادر • تعزيز المهارة عند "], ["50+",C_PHYS], [" Fury ويستهلك "], ["50",C_PHYS], [" • التناقص بعد "], ["6",C_CD], [" ثوانٍ خارج القتال"]]], short: "ابنِ Fury على الأتباع واصرف 50 على المهارة التي يحتاج إليها التبادل." },
              { stats: [[[ "الانتظار "], ["7",C_CD], [" ثوانٍ • دون تكلفة • ضرر مادي "], ["80/130/180/230",C_PHYS], [" +100% AD إضافي",C_PHYS], [" • علاج على العدو "], ["4/6/8/10",C_HP], [" +5% AD إضافي",C_HP], [" • علاج على البطل "], ["16/24/32/40",C_HP], [" +20% AD إضافي",C_HP], [" • سقف العلاج "], ["50/85/120/155",C_HP], [" • Fury على الإصابة "], ["5",C_PHYS], [" عدو و"], ["10",C_PHYS], [" بطل بحد أقصى "], ["30",C_PHYS], [" في الإلقاء • ضرر المعززة "], ["120/195/270/345",C_PHYS], [" +135% AD إضافي",C_PHYS], [" • علاج المعززة على البطل "], ["48/72/96/120",C_HP], [" +60% AD إضافي",C_HP], [" • سقف علاج المعززة "], ["200/350/500/650",C_HP], [" • يتسع النطاق أثناء Ult"]]], short: "كبّرها الأول. اضربها وسط الموجة والخصم مع بعض للعلاج والـ Fury." },
              { stats: [[[ "الانتظار "], ["14/12/10/8",C_CD], [" ثوانٍ • دون تكلفة • مدى ضربة إضافي "], ["+50",C_CD], [" • ضربتان بإجمالي ضرر مادي "], ["20/60/100/140",C_PHYS], [" +150% AD",C_PHYS], [" • صعق "], ["0.75",C_CD], [" ثانية • Fury زيادة على إصابة بطل "], ["10",C_PHYS], [" • المعززة ثلاث ضربات "], ["30/90/150/210",C_PHYS], [" +225% AD",C_PHYS], [" • صعق المعززة "], ["1.5",C_CD], [" ثانية • تكسر دروع الحماية"]]], short: "طوّرها أخيرًا. احفظ المهارة 2 المعزّزة للدروع أو للهدف الذي يجب تثبيته." },
              { stats: [[[ "الانتظار "], ["14.5/13/11.5/10",C_CD], [" ثوانٍ • دون تكلفة • ضرر الاندفاعة المادي "], ["40/80/120/160",C_PHYS], [" +90% AD إضافي",C_PHYS], [" • Fury على الإصابة "], ["5",C_PHYS], [" عدو و"], ["10",C_PHYS], [" بطل بحد أقصى "], ["30",C_PHYS], [" في الإلقاء • إعادة خلال "], ["4",C_CD], [" ثوانٍ إذا أصابت عدوًا • ضرر الثانية المعزّزة "], ["70/130/190/250",C_PHYS], [" +135% AD إضافي",C_PHYS], [" • خفض Armor "], ["25/30/35/40%",C_ARMOR], [" لمدة "], ["4",C_CD], [" ثوانٍ • إصابة بطل بالثانية المعزّزة تُعيد "], ["20",C_PHYS], [" Fury"]]], short: "طوّرها ثانيًا. الأولى للدخول عبر الأتباع، والثانية للخروج أو المطاردة." },
              { stats: [[[ "الانتظار "], ["75/70/65",C_CD], [" ثانية • التكلفة بدون تكلفة • المدة "], ["12",C_CD], [" ثانية • صحة إضافية "], ["300/575/850",C_HP], [" • ضرر سحري كل ثانية "], ["70/120/170",C_MAGIC], [" +20% AP",C_MAGIC], [" • Fury فورًا "], ["20",C_PHYS], [" • Fury كل ثانية "], ["5",C_PHYS], [" • مدى ضربة إضافي "], ["+50",C_CD], [" • يتسع نطاق المهارة 1"]]], short: "تُفتح عند المستوى 5. فعّلها في بداية الالتزام حتى تعمل الصحة وFury طوال القتال." }
            ]
          )

        : activeChamp.id.toLowerCase() === 'renata' && game === 'lol-pc'
        ? (
      lang === 'en'
          ? ([
              { stats: [[["Mark duration "], ["6s",C_CD], [" • Bonus magic damage "], ["1–2%",C_MAGIC], [" of target max health by level "], ["+2% per 100 AP",C_MAGIC], [" • Ally damage consumes the mark for the same bonus damage • One marked enemy at a time • Capped at "], ["150",C_MAGIC], [" against epic monsters"]]], short: "Your attack marks an enemy; your ally's next damage on them pops the mark for bonus max-health damage. Attack whoever your ally is about to hit." },
              { stats: [[["Cooldown "], ["16s",C_CD], [" • Cost "], ["80",C_MANA], [" Mana • Magic damage "], ["80/125/170/215/260",C_MAGIC], [" +80% AP",C_MAGIC], [" • Root and reveal "], ["1s",C_CD], [" • While tethered you are slowed "], ["30%",C_MS], [" and cannot attack • Recast throw damage same as first hit • Secondary stun "], ["0.5s",C_CD], [" if the thrown target is a champion • Range "], ["900",C_CD]]], short: "Root the first enemy hit, then recast to throw them away from your ally or into a teammate for the stun. A wall alone does not stun." },
              { stats: [[["Cooldown "], ["28/27/26/25/24s",C_CD], [" • Cost "], ["80",C_MANA], [" Mana • Duration "], ["5s",C_CD], [" • Bonus attack speed "], ["10/15/20/25/30%",C_MS], [" +1% per 100 AP",C_MAGIC], [" ramping to "], ["20/30/40/50/60%",C_MS], [" • Bonus move speed toward enemies "], ["10/12.5/15/17.5/20%",C_MS], [" ramping to "], ["20/25/30/35/40%",C_MS], [" • Takedown resets duration • Fatal damage: back to "], ["100%",C_HP], [" health, burn "], ["10%",C_HP], [" max health true damage every "], ["0.25s",C_CD], [" • Takedown during burn sets health to "], ["20%",C_HP]]], short: "A second chance for an ally who keeps fighting: a takedown during the burn saves them at 20% health. Do not waste it on someone fleeing." },
              { stats: [[["Cooldown "], ["14/13/12/11/10s",C_CD], [" • Cost "], ["70/80/90/100/110",C_MANA], [" Mana • Magic damage "], ["65/95/125/155/185",C_MAGIC], [" +55% AP",C_MAGIC], [" • Slow "], ["30%",C_MS], [" for "], ["2s",C_CD], [" • Shield "], ["50/65/80/95/110",C_HP], [" +50% AP",C_MAGIC], [" for "], ["3s",C_HP], [" • Strikes around you, then converges after "], ["0.4s",C_CD], [" • Range "], ["800",C_CD]]], short: "Rockets that pass through everyone: shield allies and slow enemies in one cast by aiming through both. Cast it just before damage lands." },
              { stats: [[["Cooldown "], ["150/130/110s",C_CD], [" • Cost "], ["100",C_MANA], [" Mana • Berserk duration "], ["1.25/1.75/2.25s",C_CD], [" • Bonus attack speed "], ["100%",C_MS], [" • Size increase "], ["25%",C_MS], [" • Attacks closest allies first, then other units • Does not attack structures • Range "], ["2000",C_CD]]], short: "A slow wave that turns grouped enemies on each other. Fire it down corridors, from the side or fog, or Flash during the cast to change the angle." }
            ] as { stats: PoppySeg[][]; short: string }[])
          : ([
              { stats: [[["مدة العلامة "], ["6",C_CD], [" ثوانٍ • ضرر سحري إضافي "], ["1–2%",C_MAGIC], [" من صحة الهدف القصوى حسب المستوى "], ["+2% لكل 100 AP",C_MAGIC], [" • ضرر الحليف يستهلك العلامة لإلحاق الضرر الإضافي نفسه • عدو واحد معلّم فقط في كل مرة • حدّه الأقصى "], ["150",C_MAGIC], [" على الوحوش العملاقة"]]], short: "ضربتك تعلّم عدوًا، وضرر حليفك التالي عليه يفعّل العلامة بضرر نسبة من الصحة القصوى. اضرب الهدف الذي سيضربه حليفك." },
              { stats: [[["الانتظار "], ["16",C_CD], [" ثانية • التكلفة "], ["80",C_MANA], [" مانا • ضرر سحري "], ["80/125/170/215/260",C_MAGIC], [" +80% AP",C_MAGIC], [" • تثبيت وكشف "], ["1",C_CD], [" ثانية • طول الربط سرعتك أقل "], ["30%",C_MS], [" ولا تضرب • ضرر الرمي مثل الضربة الأولى • وصعق ثانوي "], ["0.5",C_CD], [" ثانية إذا كان المرمي بطلًا • المدى "], ["900",C_CD]]], short: "ثبّت أول عدو، ثم أعد الإلقاء وارمِه بعيدًا عن حليفك أو نحو زميله للصعق. الجدار وحده لا يصعق." },
              { stats: [[["الانتظار "], ["28/27/26/25/24",C_CD], [" ثانية • التكلفة "], ["80",C_MANA], [" مانا • المدة "], ["5",C_CD], [" ثوانٍ • سرعة هجوم إضافية "], ["10/15/20/25/30%",C_MS], [" +1% لكل 100 AP",C_MAGIC], [" وتتصاعد لـ"], ["20/30/40/50/60%",C_MS], [" • سرعة حركة ناحية الأعداء "], ["10/12.5/15/17.5/20%",C_MS], [" وتتصاعد لـ"], ["20/25/30/35/40%",C_MS], [" • تجدّد الإطاحة المدة • الموت أثناءها: العودة لـ"], ["100%",C_HP], [" صحة وحرق "], ["10%",C_HP], [" من الصحة القصوى ضرر حقيقي كل "], ["0.25",C_CD], [" ثانية • الإطاحة أثناء الحرق تثبّت الصحة عند "], ["20%",C_HP]]], short: "فرصة ثانية لحليف يواصل القتال: الإطاحة أثناء الحرق تنقذه عند 20% من صحته. لا تضيّعها على هارب." },
              { stats: [[["الانتظار "], ["14/13/12/11/10",C_CD], [" ثانية • التكلفة "], ["70/80/90/100/110",C_MANA], [" مانا • ضرر سحري "], ["65/95/125/155/185",C_MAGIC], [" +55% AP",C_MAGIC], [" • بطء "], ["30%",C_MS], [" لمدة "], ["2",C_CD], [" ثانية • درع "], ["50/65/80/95/110",C_HP], [" +50% AP",C_MAGIC], [" لمدة "], ["3",C_HP], [" ثوانٍ • تضرب حولك ثم تتجمّع بعد "], ["0.4",C_CD], [" ثانية • المدى "], ["800",C_CD]]], short: "صواريخ تعبر الجميع: تمنح درعًا للحلفاء وتبطئ الأعداء في إلقاء واحد إذا وجّهتها عليهم معًا. أطلقها قبل وصول الضرر مباشرةً." },
              { stats: [[["الانتظار "], ["150/130/110",C_CD], [" ثانية • التكلفة "], ["100",C_MANA], [" مانا • مدة Berserk "], ["1.25/1.75/2.25",C_CD], [" ثانية • سرعة هجوم إضافية "], ["100%",C_MS], [" • حجم أكبر "], ["25%",C_MS], [" • يهاجم أقرب حلفائه أولًا ثم الوحدات الأخرى • لا يهاجم الأبراج • المدى "], ["2000",C_CD]]], short: "موجة بطيئة تجعل الأعداء المتجمعين يضربون بعضهم. أطلقها في ممر أو من الجانب أو من الضباب، أو استخدم Flash أثناء الإلقاء لتغيير الزاوية." }
            ] as { stats: PoppySeg[][]; short: string }[])
          )

        : null;
    const skillDetail = championGuide?.skills?.[selectedAbilityIdx]?.d;
    const activeAbility = abilitiesList[selectedAbilityIdx] || abilitiesList[0];

    const displayAltBuild = altBuild;
    const champStat = game === 'wild-rift' ? liveStatsMap[activeChamp.id] : undefined;
    const pcChampionStat = game === 'lol-pc' ? getLiveChampionData(activeChamp.id, 'lol-pc') : undefined;
    const wildRiftChampionBaseStat = game === 'wild-rift' ? findWildRiftBaseStats(wildRiftBaseStats, activeChamp.id) : undefined;
    const matchups = getChampionMatchups(activeChamp.id, activeChamp.tags, game, liveStatsMap);
    const verifiedWithTips = championGuide?.with?.length ? championGuide.with : [];
    const verifiedAgainstTips = championGuide?.against?.length ? championGuide.against : [];
    const allyTips = verifiedWithTips.length
      ? verifiedWithTips
      : champDetail?.allytips?.length
      ? champDetail.allytips
      : getFallbackTips(activeChamp, lang).allytips;
    // Verified Arabic "how to play against" guides come first; custom/Riot tips
    // serve as fallback for English UI or any missing entry.
    const customVsTips = lang !== 'en' ? CHAMPION_VS_TIPS[activeChamp.id] : undefined;
    const enemyTipsFromCustom = !verifiedAgainstTips.length && Boolean(customVsTips?.length);
    const enemyTips = verifiedAgainstTips.length
      ? verifiedAgainstTips
      : customVsTips?.length
      ? customVsTips
      : champDetail?.enemytips?.length
      ? champDetail.enemytips
      : getFallbackTips(activeChamp, lang).enemytips;
    const getLocalizedChampName = (cid: string): string => {
      if (!cid) return '';
      const found = allChampions.find((c) => c.id.toLowerCase() === cid.toLowerCase());
      if (found) {
        return lang !== 'en' ? found.name : found.nameEn || found.name || formatChampionId(cid);
      }
      return formatChampionId(cid);
    };

    const openChampById = (cid: string) => {
      const found = allChampions.find((c) => c.id.toLowerCase() === cid.toLowerCase());
      if (found) {
        setActiveChamp(found);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };

    return (
      <div className="pb-16">
        {/* Clean Editorial Champion Hero */}
        <section className="relative min-h-[380px] sm:min-h-[440px] flex flex-col justify-between border-b overflow-hidden" style={{ borderColor: 'var(--border-subtle)', backgroundColor: '#06080d' }}>
          <img loading="eager" decoding="async" fetchPriority="high" width={1215} height={717}
            src={activeChamp.id === 'Norra' ? 'https://cmsassets.rgpub.io/sanity/images/dsfx7636/game_data_live/d8d9c469381457eaf7387d10a79451bfd6b7a143-1280x720.jpg?accountingTag=WR' : getDDragonSplash(activeChamp.id, selectedSkinNum)}
            alt={activeChamp.name}
            className="absolute inset-0 w-full h-full object-cover object-[60%_20%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,8,13,0.40) 0%, rgba(6,8,13,0.68) 58%, rgba(6,8,13,0.92) 100%)',
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 page-wrap pt-5 flex items-center justify-between gap-3">
            <button
              onClick={closeChampion}
              className="px-4 py-2 rounded-md border border-white/20 bg-black/75 hover:bg-black/90 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <BackIcon className="w-4 h-4" />
              <span>
                {champReturnTab === 'builds'
                  ? lang !== 'en' ? 'العودة للبيلدات' : 'Back to Builds'
                  : lang !== 'en' ? 'العودة للأبطال' : 'Back to Champions'}
              </span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setChampViewTab('kit');
                  requestAnimationFrame(() => {
                    const target =
                      document.getElementById('champion-video-guide') ||
                      document.getElementById('abilities-section');
                    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  });
                }}
                className="horus-btn-chamfer px-4 py-2 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: game === 'wild-rift' ? '#0369a1' : '#d9a84e', color: game === 'wild-rift' ? '#ffffff' : '#090d14' }}
              >
                <BrandMark brand="youtube" className="w-4 h-4 shrink-0" />
                <span>{lang !== 'en' ? 'فيديو الشرح' : 'Video Guide'}</span>
              </button>
            </div>
          </div>

          {/* Champion Title + Clean Inline Metrics */}
          <div className="relative z-10 page-wrap pb-7 pt-10 sm:pt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="flex items-center sm:items-end gap-3.5 sm:gap-5">
              <img loading="eager" decoding="async" width={96} height={96}
                src={
                  game === 'wild-rift'
                    ? getWildRiftOfficialImage(activeChamp.id) || getDDragonChampSquare(liveVersion, activeChamp.id)
                    : getDDragonChampSquare(liveVersion, activeChamp.id)
                }
                alt={activeChamp.name}
                className="w-20 h-20 sm:w-24 sm:h-24 horus-icon-bevel shrink-0 object-cover object-top shadow-2xl"
                style={{ border: `2px solid ${accent}` }}
              />
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="px-2.5 py-0.5 horus-btn-soft text-[11px] font-extrabold border"
                    style={{
                      backgroundColor: 'rgba(10,14,22,0.72)',
                      borderColor: `${accent}88`,
                      color: game === 'wild-rift' ? '#38bdf8' : '#f3cf7a',
                    }}
                  >
                    {game === 'wild-rift' ? 'Wild Rift' : 'LoL PC'}
                  </span>
                  <span className="inline-flex items-center gap-2 flex-wrap text-xs font-semibold" style={{ color: '#e2e8f0' }}>
                    {activeChamp.tags.map((t, idx) => (
                      <span key={t} className="inline-flex items-center gap-1">
                        {idx > 0 && <span className="opacity-60 me-1">•</span>}
                        {ROLE_CLASS_ICON_MAP[t] && (
                          <img
                            src={ROLE_CLASS_ICON_MAP[t]}
                            alt=""
                            width={16}
                            height={16}
                            aria-hidden="true"
                            className="w-4 h-4 object-contain shrink-0"
                          />
                        )}
                        <span>{lang !== 'en' ? roleLabelMap[t] || t : t}</span>
                      </span>
                    ))}
                  </span>
                </div>
                {activeChamp.tags[0] && roleExplainMap[activeChamp.tags[0]] && (
                  <p className="text-[11px] leading-4" style={{ color: '#cbd5e1' }}>
                    {lang !== 'en' ? roleExplainMap[activeChamp.tags[0]].ar : roleExplainMap[activeChamp.tags[0]].en}
                  </p>
                )}
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight truncate" style={{ color: '#ffffff' }}>{activeChamp.name}</h1>
                <p className="text-sm sm:text-base capitalize" style={{ color: '#e2e8f0' }}>{activeChamp.title}</p>
              </div>
            </div>

            {/* Right Hero Metrics: Live Win/Pick/Ban + Base Stats (Symmetric Mobile-First) */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              {champStat && (
                <div className="w-full sm:w-auto grid grid-cols-3 text-center items-center gap-2 px-3.5 py-2.5 horus-btn-chamfer bg-black/75 border border-white/10">
                  <div className="min-w-0">
                    <div className="text-[10px] text-zinc-400 truncate">{lang !== 'en' ? 'نسبة الفوز' : 'Win Rate'}</div>
                    <div dir="ltr" className={`text-sm sm:text-base font-black tabular-nums ${champStat.winRate >= 50 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {champStat.winRate.toFixed(1)}%
                    </div>
                  </div>
                  <div className="border-x border-white/10 px-1.5 min-w-0">
                    <div className="text-[10px] text-zinc-400 truncate">{lang !== 'en' ? 'الاختيار' : 'Pick'}</div>
                    <div dir="ltr" className="text-sm sm:text-base font-black tabular-nums text-white">{champStat.pickRate.toFixed(1)}%</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-zinc-400 truncate">{lang !== 'en' ? 'البان' : 'Ban'}</div>
                    <div dir="ltr" className="text-sm sm:text-base font-black tabular-nums text-rose-400">{champStat.banRate.toFixed(1)}%</div>
                  </div>
                </div>
              )}

              {pcChampionStat?.winRate != null && (
                <div className="w-full sm:w-auto grid grid-cols-2 text-center items-center gap-2 px-3.5 py-2.5 horus-btn-chamfer bg-black/75 border border-white/10">
                  <div className="min-w-0">
                    <div className="text-[10px] text-zinc-400 truncate">{lang !== 'en' ? 'نسبة الفوز — PC' : 'Win Rate — PC'}</div>
                    <div dir="ltr" className={`text-sm sm:text-base font-black tabular-nums ${pcChampionStat.winRate >= 50 ? 'text-emerald-400' : 'text-amber-400'}`}>{pcChampionStat.winRate.toFixed(1)}%</div>
                  </div>
                  <div className="border-s border-white/10 px-1.5 min-w-0">
                    <div className="text-[10px] text-zinc-400 truncate">{lang !== 'en' ? 'التصنيف' : 'Tier'}</div>
                    <div dir="ltr" className="text-sm sm:text-base font-black tabular-nums text-white">{pcChampionStat.tier || '—'}</div>
                  </div>
                </div>
              )}

              {/* Raw base stats are LoL PC values. Keep them labeled and avoid
                  presenting them as Wild Rift stats; both games get their own
                  win-rate panel above. */}
              {champDetail && game === 'lol-pc' && (
                <div className="w-full sm:w-auto horus-btn-chamfer bg-black/75 border border-white/10 px-3.5 py-2.5">
                  <div className="grid grid-cols-3 gap-x-4 gap-y-2 text-center">
                    {(() => {
                      const pt = (champDetail.partype || '').toLowerCase();
                      const cid = (activeChamp.id || '').toLowerCase();
                      const resLabel =
                        cid === 'yasuo' || cid === 'yone' || pt.includes('flow') || pt.includes('تدفق') || pt.includes('انسياب')
                          ? { ar: 'التدفق', en: 'Flow' }
                          : pt.includes('energy') || pt.includes('طاقة') || pt.includes('طاقت')
                          ? { ar: 'الطاقة', en: 'Energy' }
                          : pt.includes('fury') || pt.includes('rage') || pt.includes('غضب')
                          ? { ar: 'الغضب', en: 'Fury' }
                          : pt.includes('ferocity') || pt.includes('شراسة')
                          ? { ar: 'الشراسة', en: 'Ferocity' }
                          : pt.includes('heat') || pt.includes('حرارة')
                          ? { ar: 'الحرارة', en: 'Heat' }
                          : pt.includes('shield') || pt.includes('درع')
                          ? { ar: 'الدرع', en: 'Shield' }
                          : pt.includes('none') || pt.includes('لا يوجد') || !pt || champDetail.stats.mp === 0
                          ? { ar: 'المورد', en: 'Resource' }
                          : { ar: 'المانا', en: 'Mana' };
                      const resVal = pt.includes('none') || pt.includes('لا يوجد') || (!pt && champDetail.stats.mp === 0) ? '—' : champDetail.stats.mp;
                      return [
                        { ar: 'الصحة', en: 'Health', v: champDetail.stats.hp, col: '#34d399' },
                        { ar: resLabel.ar, en: resLabel.en, v: resVal, col: '#60a5fa' },
                        { ar: 'الهجوم', en: 'AD', v: champDetail.stats.attackdamage, col: '#f87171' },
                        { ar: 'الدرع', en: 'Armor', v: champDetail.stats.armor, col: 'var(--amber-hover)' },
                        { ar: 'السرعة', en: 'Speed', v: champDetail.stats.movespeed, col: '#e2e8f0' },
                        { ar: 'المدى', en: 'Range', v: champDetail.stats.attackrange, col: '#c084fc' },
                      ];
                    })().map((row) => (
                      <div key={row.en} className="min-w-0">
                        <div className="text-[10px] text-zinc-400 truncate">{lang !== 'en' ? row.ar : row.en}</div>
                        <div className="font-display text-xs sm:text-[13px] font-black tabular-nums" style={{ color: row.col }}>
                          {row.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {wildRiftChampionBaseStat && game === 'wild-rift' && (
                <div className="w-full sm:w-auto horus-btn-chamfer bg-black/75 border border-white/10 px-3.5 py-2.5">
                  <div className="grid grid-cols-3 gap-x-4 gap-y-2 text-center">
                    {(() => {
                      const wrCid = (activeChamp.id || '').toLowerCase();
                      const wrResLabel =
                        wrCid === 'yasuo' || wrCid === 'yone'
                          ? { ar: 'التدفق', en: 'Flow' }
                          : ['leesin', 'akali', 'zed', 'shen', 'kennen', 'ambessa'].includes(wrCid)
                          ? { ar: 'الطاقة', en: 'Energy' }
                          : wildRiftChampionBaseStat.mana?.[0] == null
                          ? { ar: 'المورد', en: 'Resource' }
                          : { ar: 'المانا', en: 'Mana' };
                      return [
                        { ar: 'الصحة', en: 'Health', v: wildRiftChampionBaseStat.hp[0], col: '#34d399' },
                        { ar: wrResLabel.ar, en: wrResLabel.en, v: wildRiftChampionBaseStat.mana?.[0] ?? '—', col: '#60a5fa' },
                        { ar: 'الهجوم', en: 'AD', v: wildRiftChampionBaseStat.ad[0], col: '#f87171' },
                        { ar: 'الدرع', en: 'Armor', v: wildRiftChampionBaseStat.armor[0], col: 'var(--amber-hover)' },
                        { ar: 'مقاومة السحر', en: 'MR', v: wildRiftChampionBaseStat.mr[0], col: '#c084fc' },
                        { ar: 'السرعة', en: 'Speed', v: wildRiftChampionBaseStat.ms, col: '#e2e8f0' },
                      ];
                    })().map((row) => (
                      <div key={row.en} className="min-w-0">
                        <div className="text-[10px] text-zinc-400 truncate">{lang !== 'en' ? row.ar : row.en}</div>
                        <div className="font-display text-xs sm:text-[13px] font-black tabular-nums" style={{ color: row.col }}>{row.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Clean LoL-Esports-style Sub-Navigation Bar */}
        <div className="border-b" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
          <div className="page-wrap flex flex-wrap items-center gap-4 pt-2">
            {(
              [
                { id: 'kit', ar: 'المهارات والبيلد والمواجهات', en: 'Abilities, Builds & Matchups' },
                { id: 'lore', ar: 'القصة', en: 'Lore' },
              ] as const
            ).map((tab) => {
              const active = champViewTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setChampViewTab(tab.id)}
                  className="horus-btn-tab px-2 pb-3 pt-1.5 text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer"
                  style={{
                    borderColor: active ? accent : 'transparent',
                    color: active ? accentText : 'var(--text-secondary)',
                  }}
                >
                  {lang !== 'en' ? tab.ar : tab.en}
                </button>
              );
            })}
          </div>
        </div>

        <div className="page-wrap pt-8 space-y-8">
          {/* TAB 1: ABILITIES, BUILDS & MATCHUPS */}
          {champViewTab === 'kit' && (
            <>
              {activeChampionLoreProfile && (
                <section className="riot-panel p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <div className="text-[10px] font-black" style={{ color: accentText }}>{lang !== 'en' ? 'أسلوب القتال' : 'Combat style'}</div>
                    <span className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
                      {lang !== 'en' ? activeChampionLoreProfile.primaryRoleAr : activeChampionLoreProfile.primaryRoleEn}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { key: 'attack', ar: 'هجوم', en: 'Attack', color: '#f87171' },
                      { key: 'magic', ar: 'سحر', en: 'Magic', color: '#60a5fa' },
                      { key: 'defense', ar: 'دفاع', en: 'Defense', color: '#34d399' },
                      { key: 'difficulty', ar: 'صعوبة', en: 'Difficulty', color: 'var(--amber-hover)' },
                    ].map((stat) => (
                      <div key={stat.key} className="min-w-0 rounded-xl px-3 py-2.5" style={{ backgroundColor: 'var(--bg-muted)' }}>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] font-bold" style={{ color: 'var(--text-secondary)' }}>{lang !== 'en' ? stat.ar : stat.en}</span>
                          <span className="text-xs font-black tabular-nums" style={{ color: stat.color }}>{activeChamp.info[stat.key as keyof typeof activeChamp.info]}/10</span>
                        </div>
                        <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
                          <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${Math.max(0, Math.min(100, activeChamp.info[stat.key as keyof typeof activeChamp.info] * 10))}%`, backgroundColor: stat.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
              <div className="space-y-6">
                {/* Full-Width Interactive Abilities (no empty side hole!) */}
                <div className="w-full">
                  <div className="riot-panel p-6 space-y-5">
                  <h2 className="text-base font-black" style={{ color: accentText }}>
                    {game === 'wild-rift'
                      ? lang !== 'en'
                        ? 'مهارات وايلد ريفت (Passive + 1 / 2 / 3 / ألت (4))'
                        : 'Wild Rift Abilities (Passive + 1 / 2 / 3 / 4)'
                      : lang !== 'en'
                        ? 'المهارات (Passive + Q / W / E / R)'
                        : 'Abilities (Passive + Q / W / E / R)'}
                  </h2>

                  {loadingDetail ? (
                        <div className="py-8 flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{lang !== 'en' ? 'جاري تحميل المهارات...' : 'Loading abilities...'}</span>
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-wrap items-center gap-3">
                            {abilitiesList.map((ab, idx) => {
                              const active = selectedAbilityIdx === idx;
                              return (
                                <button
                                  key={ab.key}
                                  onClick={() => {
                                    setSelectedAbilityIdx(idx);
                                  }}
                                  className={`relative p-1 rounded-xl transition-all cursor-pointer ${
                                    active ? 'scale-105 ring-2' : 'opacity-65 hover:opacity-100'
                                  }`}
                                  style={active ? { '--tw-ring-color': accent } as React.CSSProperties : undefined}
                                  aria-label={game === 'wild-rift' && ab.key === '4' && lang !== 'en' ? `ألت (4): ${ab.name}` : `${ab.key}: ${ab.name}`}
                                  title={game === 'wild-rift' && ab.key === '4' && lang !== 'en' ? `ألت (4) — ${ab.name}` : ab.name}
                                >
                                  <img
                                    loading="lazy"
                                    decoding="async"
                                    src={ab.icon}
                                    alt={ab.name}
                                    onError={(event) => {
                                      const image = event.currentTarget;
                                      if (image.src !== ab.fallbackIcon && ab.fallbackIcon) image.src = ab.fallbackIcon;
                                      else image.style.visibility = 'hidden';
                                    }}
                                    className="w-12 h-12 sm:w-14 sm:h-14 horus-icon-bevel object-cover"
                                  />
                                  <span
                                    className="absolute -bottom-2 start-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded-md bg-black/90 text-[10px] font-display font-bold"
                                    style={{ color: accentText }}
                                  >
                                    {game === 'wild-rift' && ab.key === '4' && lang !== 'en' ? 'ألت' : ab.key}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {activeAbility && (
                            <div
                              className={`p-4 sm:p-5 rounded-2xl ${
                                activeAbility.videoUrl
                                  ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start'
                                  : 'space-y-2.5'
                              }`}
                              style={{ backgroundColor: 'var(--bg-muted)' }}
                            >
                              <div className={activeAbility.videoUrl ? 'lg:col-span-6 space-y-2.5 min-w-0' : 'space-y-2.5'}>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="text-base sm:text-lg font-extrabold">
                                  <span style={{ color: accentText }}>
                                    {game === 'wild-rift' && activeAbility.key === '4' && lang !== 'en'
                                      ? 'ألت (4)'
                                      : activeAbility.key}
                                  </span>{' '}
                                  — {activeAbility.name}
                                </h3>
                                <div className="text-xs font-display font-bold" style={{ color: 'var(--text-secondary)' }}>
                                  {activeAbility.cd && (
                                    <span className={SKILL_STAT_CLASSES.cooldown}>
                                      {lang !== 'en'
                                        ? `زمن الانتظار: ${activeAbility.cd === 'Passive' ? 'كامنة' : activeAbility.cd}`
                                        : `CD: ${activeAbility.cd}`}
                                    </span>
                                  )}
                                  {activeAbility.cost && (
                                    <span> • {lang !== 'en' ? 'التكلفة' : 'Cost'}: <span className={/مانا|mana/i.test(activeAbility.cost) ? SKILL_STAT_CLASSES.mana : /صحة|health/i.test(activeAbility.cost) ? SKILL_STAT_CLASSES.heal : SKILL_STAT_CLASSES.neutral}>{activeAbility.cost}</span></span>
                                  )}
                                </div>
                              </div>
                              {(() => {
                                const desc = (activeAbility.desc || '')
                                  .replace(/%i:[^%]+%/g, '')
                                  .replace(/\{\{[^}]+\}\}/g, '')
                                  .replace(/@[^@]+@/g, '')
                                  .replace(/([.!?])(?=[\u0600-\u06FF])/g, '$1 ')
                                  .replace(/%(\d+(?:\.\d+)?)/g, '$1%')
                                  .replace(/[ \t]{2,}/g, ' ')
                                  .trim();
                                const tags = abilityTags(desc);
                                const terms = detectAbilityTerms(desc);
                                const hints = abilityHints(desc, activeAbility.key, {
                                  champId: activeChamp.id,
                                  game,
                                  name: activeAbility.name,
                                });
                                const guideParts = splitSkillGuide(skillDetail || '');
                                const skillStats = champSkills?.[selectedAbilityIdx] || null;
                                // Above the fold: one simple line saying what the
                                // ability is, then cooldown/cost and the core
                                // coloured numbers as short bullets. The rest of
                                // the official text, mechanic lines and terms live
                                // in the fold — basics only, no essay.
                                const descSentences = splitAbilitySentences(desc);
                                const descTop = descSentences[0] || '';
                                const descRest = descSentences.slice(1).join(' ');
                                const detailLines = skillStats ? [] : guideParts.details;
                                const mechanicLines = skillStats
                                  ? guideParts.details.filter((line) => !/\d|%/.test(line))
                                  : [];
                                // The fold is a real guide, in sections: how it
                                // works in detail, when/why to use it, the common
                                // mistake, and this ability's own tricks — built
                                // from the guide data, never repeating the basics
                                // shown above.
                                const mistakeLines = guideParts.explanation.filter((l) =>
                                  /^(الغلطة|غلطة|Mistake|The mistake)/i.test(l)
                                );
                                const howLines = guideParts.explanation.filter(
                                  (l) => !mistakeLines.includes(l)
                                );
                                const dedupeLines = (arr: string[]) => {
                                  const seen = new Set<string>();
                                  return arr.filter((line) => {
                                    const key = line.replace(/\s+/g, ' ').trim().toLowerCase();
                                    if (!key || seen.has(key)) return false;
                                    seen.add(key);
                                    return true;
                                  });
                                };
                                const howItWorks = dedupeLines([
                                  ...(descRest ? [descRest] : []),
                                  ...mechanicLines,
                                  ...guideParts.secondary,
                                ]);
                                const guideKey =
                                  championGuide?.skills?.[selectedAbilityIdx]?.k ||
                                  activeAbility.key;
                                const trickRe =
                                  guideKey === 'Passive' || guideKey === 'P'
                                    ? /باسيف|passive/i
                                    : guideKey === 'Ult'
                                      ? /\bUlt\b|ألت|المهارة الخارقة/i
                                      : /^[123]$/.test(guideKey)
                                        ? new RegExp(`المهارة\\s*${guideKey}|skill\\s*${guideKey}`, 'i')
                                        : new RegExp(`(^|[^A-Za-z])${guideKey}([^A-Za-z]|$)`);
                                const skillTricks = (championGuide?.tricks || [])
                                  .filter(
                                    (t) =>
                                      trickRe.test(t) &&
                                      !howLines.some((l) => t.includes(l.slice(0, 30)))
                                  )
                                  .slice(0, 3);
                                const explanation = dedupeLines([
                                  ...howItWorks,
                                  ...howLines,
                                  ...mistakeLines,
                                  ...skillTricks,
                                ]);
                                if (!explanation.length && skillStats?.short) {
                                  howLines.push(skillStats.short);
                                  explanation.push(skillStats.short);
                                }
                                const renderColored = (text: string) =>
                                  colorizeSkillText(text).map((seg, i) =>
                                    seg.cls ? (
                                      <bdi key={i} dir="auto" className={seg.cls} style={{ unicodeBidi: 'isolate' }}>
                                        {seg.text}
                                      </bdi>
                                    ) : (
                                      <span key={i}>{seg.text}</span>
                                    )
                                  );
                                const foldSection = (title: string, lines: string[]) =>
                                  lines.length ? (
                                    <div>
                                      <div
                                        className="text-xs font-extrabold mb-1"
                                        style={{ color: accentText }}
                                      >
                                        {title}
                                      </div>
                                      <ul
                                        className="text-sm leading-relaxed space-y-1 list-disc ms-4"
                                        style={{ color: 'var(--text-secondary)' }}
                                      >
                                        {lines.map((line, li) => (
                                          <li key={li}>{renderTextWithChampLinks(line, undefined, abilitiesList)}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  ) : null;
                                const statRows = (() => {
                                  if (!skillStats) return [] as PoppySeg[][];
                                  const rows: PoppySeg[][] = [[]];
                                  for (const line of skillStats.stats) {
                                    for (const seg of line) {
                                      const parts = seg[0].split('•');
                                      parts.forEach((part, pi) => {
                                        if (pi > 0) rows.push([]);
                                        const clean = part.replace(/^\s+|\s+$/g, '');
                                        if (clean) rows[rows.length - 1].push(seg[1] ? [clean, seg[1]] : [clean]);
                                      });
                                    }
                                    rows.push([]);
                                  }
                                  const filled = rows.filter((r) => r.length > 0);
                                  const isCd = (r: PoppySeg[]) => r.some(([txt]) => txt.includes('انتظار') || txt.toLowerCase().includes('cooldown'));
                                  const isCost = (r: PoppySeg[]) => r.some(([txt]) => txt.includes('مانا') || txt.toLowerCase().includes('mana'));
                                  const cdRow = filled.find(isCd);
                                  const costRow = filled.find(isCost);
                                  const headerHasCd = Boolean(activeAbility.cd && activeAbility.cd !== 'Passive');
                                  const headerHasCost = Boolean(activeAbility.cost);
                                  const bodyRows = filled.filter((r) => !(headerHasCd && r === cdRow) && !(headerHasCost && r === costRow));
                                  return selectedAbilityIdx === 0 && cdRow ? [cdRow, ...bodyRows] : bodyRows;
                                })();
                                const renderStatRow = (row: PoppySeg[]) =>
                                  row.map(([txt, cls], i) => (
                                    <span key={i}>
                                      {i > 0 && !/^[,.!?;:%\u060C\u061B\u061F)]/.test(txt) ? ' ' : ''}
                                      {/كريت|كريتيكال|حرج|crit/i.test(txt) ? (
                                        <bdi dir="auto" className={SKILL_STAT_CLASSES.crit} style={{ unicodeBidi: 'isolate' }}>{txt}</bdi>
                                      ) : cls ? (
                                        <bdi dir="auto" className={cls} style={{ unicodeBidi: 'isolate' }}>{txt}</bdi>
                                      ) : (
                                        renderColored(txt)
                                      )}
                                    </span>
                                  ));
                                const activeGuideSkill = championGuide?.skills?.[selectedAbilityIdx] as
                                  | { k: string; d: string; gt?: string; ex?: string }
                                  | undefined;
                                const useMergedMsaSkill =
                                  lang !== 'en' &&
                                  Boolean(activeGuideSkill && (activeGuideSkill.gt || activeGuideSkill.ex));
                                return (
                                  <div className="space-y-3">
                                    {tags.length > 0 && (
                                      <div className="flex flex-wrap gap-1.5">
                                        {tags.map((tag) => (
                                          <span
                                            key={tag.id}
                                            className="px-2 py-0.5 rounded-md text-[10px] font-bold border"
                                            style={{ borderColor: `${accent}66`, color: accentText, backgroundColor: `${accent}14` }}
                                          >
                                            {lang === 'en' ? tag.en : tag.ar}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                    {useMergedMsaSkill ? (
                                      <div className="space-y-3">
                                        {activeGuideSkill?.gt && (
                                          <div className="space-y-1">
                                            <div className="text-xs font-extrabold" style={{ color: 'var(--text-secondary)' }}>
                                              نص اللعبة
                                            </div>
                                            <p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>
                                              {renderColored(activeGuideSkill.gt)}
                                            </p>
                                          </div>
                                        )}
                                        {statRows.length > 0 && (
                                          <ul className="space-y-1.5">
                                            {statRows.map((row, ri) => (
                                              <li key={ri} className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                                                {renderStatRow(row)}
                                              </li>
                                            ))}
                                          </ul>
                                        )}
                                        {activeGuideSkill?.ex && (
                                          <div
                                            className="border-s-2 ps-3.5 space-y-1"
                                            style={{ borderColor: accent }}
                                          >
                                            <div className="text-xs font-extrabold" style={{ color: accentText }}>
                                              شرح المهارة
                                            </div>
                                            <p className="text-sm leading-7" style={{ color: 'var(--text-primary)' }}>
                                              {renderColored(activeGuideSkill.ex)}
                                            </p>
                                          </div>
                                        )}
                                        {skillTricks.length > 0 &&
                                          foldSection('نصائح خاصة بهذه المهارة', skillTricks)}
                                      </div>
                                    ) : (
                                      <>
                                        <div className="text-xs font-extrabold" style={{ color: accentText }}>
                                          {lang !== 'en' ? 'شرح مبسط' : 'Simple explanation'}
                                        </div>
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                          {renderColored(descTop)}
                                        </p>
                                        {statRows.length > 0 && (
                                          <ul className="space-y-1.5">
                                            {statRows.map((row, ri) => (
                                              <li key={ri} className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                                                {renderStatRow(row)}
                                              </li>
                                            ))}
                                          </ul>
                                        )}
                                        {detailLines.length > 0 && (
                                          <ul className="space-y-1.5 list-disc ms-4">
                                            {detailLines.map((line, li) => (
                                              <li key={li} className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                                                {renderTextWithChampLinks(line, undefined, abilitiesList)}
                                              </li>
                                            ))}
                                          </ul>
                                        )}
                                        {skillStats?.short && (
                                          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                                            {renderColored(skillStats.short)}
                                          </p>
                                        )}
                                        {(explanation.length > 0 || hints.length > 0 || terms.length > 0) && (
                                          <div>
                                            <button
                                              onClick={() => setOpenSkillDetail(openSkillDetail === selectedAbilityIdx ? null : selectedAbilityIdx)}
                                              className="text-xs font-bold text-[#cdae6e] border border-[#cdae6e]/40 rounded-lg px-3 py-1.5 hover:bg-[#cdae6e]/10 transition-colors"
                                            >
                                              {lang !== 'en' ? 'شرح مفصل' : 'Detailed guide'} {openSkillDetail === selectedAbilityIdx ? '▲' : '▼'}
                                            </button>
                                            {openSkillDetail === selectedAbilityIdx && (
                                              <div className="mt-2 space-y-3">
                                                {foldSection(
                                                  lang === 'en'
                                                    ? 'How it works in detail'
                                                    : 'كيف تعمل بالتفصيل',
                                                  howItWorks
                                                )}
                                                {foldSection(
                                                  lang === 'en'
                                                    ? 'When to use it, and why'
                                                    : 'متى تستخدمها ولماذا',
                                                  howLines
                                                )}
                                                {hints.length > 0 && (
                                                  <ul
                                                    className="text-xs leading-relaxed space-y-1 list-disc ms-4"
                                                    style={{ color: 'var(--text-secondary)' }}
                                                  >
                                                    {hints.map((h, i) => (
                                                      <li key={i}>{renderTextWithChampLinks(lang === 'en' ? h.en : h.ar, undefined, abilitiesList)}</li>
                                                    ))}
                                                  </ul>
                                                )}
                                                {foldSection(
                                                  lang === 'en'
                                                    ? 'The common mistake'
                                                    : 'الخطأ الشائع',
                                                  mistakeLines
                                                )}
                                                {foldSection(
                                                  lang === 'en'
                                                    ? 'Tips for this ability'
                                                    : 'نصائح خاصة بهذه المهارة',
                                                  skillTricks
                                                )}
                                                {terms.length > 0 && (
                                                  <div>
                                                    <div
                                                      className="text-xs font-extrabold mb-1"
                                                      style={{ color: accentText }}
                                                    >
                                                      {lang === 'en'
                                                        ? `Terms in this ability (${terms.length})`
                                                        : `مصطلحات في هذه المهارة (${terms.length})`}
                                                    </div>
                                                    <ul
                                                      className="text-xs leading-relaxed space-y-1"
                                                      style={{ color: 'var(--text-secondary)' }}
                                                    >
                                                      {terms.map((term) => (
                                                        <li key={term.id}>
                                                          <span
                                                            className="font-bold"
                                                            style={{ color: 'var(--text-primary)' }}
                                                          >
                                                            {abilityTermLabel(term, lang)}:
                                                          </span>{' '}
                                                          {abilityTermExplain(term, lang)}
                                                        </li>
                                                      ))}
                                                    </ul>
                                                  </div>
                                                )}
                                              </div>
                                            )}
                                          </div>
                                        )}
                                      </>
                                    )}
                                  </div>
                                );
                              })()}
                              </div>
                              {activeAbility.videoUrl && (
                                <div className="lg:col-span-6 min-w-0">
                                  <AbilityVideo
                                    url={activeAbility.videoUrl}
                                    abilityKey={`${activeChamp.id}-${activeAbility.key}`}
                                    lang={lang}
                                    color={accentText}
                                  />
                                </div>
                              )}
                            </div>
                          )}
                        </>
                      )}
                  </div>
                </div>

                {/* Full-Width Counter Matchups (2 balanced columns side-by-side) */}
                <div className="w-full">
                  <div className="riot-panel p-5 sm:p-6 space-y-4">
                    <h2 className="text-base font-black" style={{ color: accentText }}>
                      {lang !== 'en' ? 'المواجهات (Counters)' : 'Counter Matchups'}
                    </h2>

                    {(matchups.reasonAr || matchups.reasonEn) && (
                      <p className="text-xs leading-relaxed p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-secondary)' }}>
                        {lang !== 'en' ? matchups.reasonAr : matchups.reasonEn}
                      </p>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                      <div className="space-y-2.5">
                        <div className="text-xs font-extrabold text-emerald-400">
                          {lang !== 'en' ? `قوي ضد (${activeChamp.name} يتفوق على):` : `${activeChamp.name} Strong Against:`}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {matchups.strongAgainst.map((cid) => {
                            const wr = matchups.matchupRates?.[cid];
                            return (
                              <button
                                key={cid}
                                type="button"
                                onClick={() => openChampById(cid)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer hover:opacity-85 transition-opacity"
                                style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-primary)' }}
                              >
                                <img loading="lazy" decoding="async" src={getChampIcon(cid)} alt={getLocalizedChampName(cid)} className="w-6 h-6 rounded-full" />
                                <span>{getLocalizedChampName(cid)}</span>
                                {typeof wr === 'number' && (
                                  <span className="text-[10px] font-black text-emerald-400 tabular-nums" dir="ltr">
                                    {wr.toFixed(1)}%
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2.5 md:border-s md:ps-5" style={{ borderColor: 'var(--border-subtle)' }}>
                        <div className="text-xs font-extrabold text-rose-400">
                          {lang !== 'en' ? `أبطال يتفوّقون على ${activeChamp.name}:` : `Countered By:`}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {matchups.counteredBy.map((cid) => {
                            const wr = matchups.matchupRates?.[cid];
                            return (
                              <button
                                key={cid}
                                type="button"
                                onClick={() => openChampById(cid)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer hover:opacity-85 transition-opacity"
                                style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-primary)' }}
                              >
                                <img loading="lazy" decoding="async" src={getChampIcon(cid)} alt={getLocalizedChampName(cid)} className="w-6 h-6 rounded-full" />
                                <span>{getLocalizedChampName(cid)}</span>
                                {typeof wr === 'number' && (
                                  <span className="text-[10px] font-black text-rose-400 tabular-nums" dir="ltr">
                                    {wr.toFixed(1)}%
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {(allyTips.length > 0 || enemyTips.length > 0) && (
                <section className={`grid gap-5 ${allyTips.length > 0 && enemyTips.length > 0 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                  {allyTips.length > 0 && (
                    <div className="riot-panel p-5 sm:p-6 space-y-2.5 h-full">
                      <h3 className="text-sm font-extrabold text-emerald-400 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" />
                        <span>{lang !== 'en' ? (verifiedWithTips.length ? `كيف تلعب معه (${activeChamp.name})` : `كيف تلعب به (${activeChamp.name})`) : `Playing As ${activeChamp.name}`}</span>
                      </h3>
                      {(() => {
                        const shown = allyTips
                          .slice(0, 3)
                          .map((tip) => simplifyChampionTip(game === 'wild-rift' ? toWildRiftTerms(tip, lang) : tip, lang));
                        return (
                          <>
                            <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                              {shown.map((tip, i) => (
                                <li key={i}>• {renderTextWithChampLinks(tip, undefined, abilitiesList)}</li>
                              ))}
                            </ul>
                            <TermExplanations text={shown.join(' ')} lang={lang} accentText={accentText} />
                          </>
                        );
                      })()}
                    </div>
                  )}
                  {enemyTips.length > 0 && (
                    <div className="riot-panel p-5 sm:p-6 space-y-2.5 h-full">
                      <h3 className="text-sm font-extrabold text-rose-400 flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4" />
                        <span>{lang !== 'en' ? `كيف تلعب ضده (${activeChamp.name})` : `Playing Against ${activeChamp.name}`}</span>
                      </h3>
                      {lang !== 'en' && enemyTipsFromCustom ? (
                        <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {game === 'wild-rift'
                            ? 'شرح مبسّط: أخطر ما في مهاراته وما الذي تفعله أمامه. مهاراته هنا هي المهارة 1 والمهارة 2 والمهارة 3 والمهارة الخارقة.'
                            : 'شرح مبسّط: أخطر ما في مهاراته وما الذي تفعله أمامه. مهاراته هنا هي Q وW وE وR.'}
                        </p>
                      ) : null}
                      {(() => {
                        const shown = enemyTips
                          .slice(0, enemyTipsFromCustom ? 6 : 3)
                          .map((tip) => simplifyChampionTip(game === 'wild-rift' ? toWildRiftTerms(tip, lang) : tip, lang));
                        return (
                          <>
                            <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                              {shown.map((tip, i) => (
                                <li key={i}>• {renderTextWithChampLinks(tip, undefined, abilitiesList)}</li>
                              ))}
                            </ul>
                            <TermExplanations text={shown.join(' ')} lang={lang} accentText={accentText} />
                          </>
                        );
                      })()}
                    </div>
                  )}
                </section>
              )}

              {championCombos.length > 0 && (
                <section className="riot-panel p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Swords className="w-4 h-4" style={{ color: accentText }} />
                      <h2 className="text-base font-black" style={{ color: accentText }}>
                        {lang !== 'en' ? 'الكومبوهات (ترتيب الضربات)' : 'Combos'}
                      </h2>
                    </div>
                    <span
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border"
                      style={{ borderColor: accent, color: accentText }}
                      dir="ltr"
                    >
                      COMBO
                    </span>
                  </div>
                  <div
                    className={`grid gap-3.5 ${
                      championCombos.length === 1
                        ? 'grid-cols-1'
                        : championCombos.length === 3
                        ? 'grid-cols-1 md:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2'
                    }`}
                  >
                    {championCombos.map((combo) => {
                      const normalizeAbilityName = (s: string) =>
                        s.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, ' ').trim();
                      const matchAbilitySlot = (stepStr: string) => {
                        const norm = normalizeAbilityName(stepStr);
                        if (!norm) return -1;
                        return abilitiesList.findIndex((ab) => {
                          const abNorm = normalizeAbilityName(ab.name || '');
                          return abNorm && (norm.includes(abNorm) || abNorm.includes(norm));
                        });
                      };

                      const resolvedTokens: {
                        id: string;
                        iconUrl?: string;
                        isAutoAttack: boolean;
                        badge: string;
                        label: string;
                        desc?: string;
                        joiner?: '+' | '→';
                      }[] = [];

                      const pushTokenFromPart = (part: string, fullStep: string, joiner: '+' | '→'): boolean => {
                        const spellbookPair = part.match(/\b(Q[QWE]|W[QWE]|E[QWE])\b|(?<!\d)([123]-[123])(?!\d)/i);
                        if (spellbookPair) {
                          const code = spellbookPair[0].toUpperCase();
                          const first = code[0];
                          const slotIdx = first === 'Q' || first === '1' ? 1 : first === 'W' || first === '2' ? 2 : 3;
                          resolvedTokens.push({
                            id: `${combo.id}-tok-${resolvedTokens.length}`,
                            iconUrl: abilitiesList[slotIdx]?.icon,
                            isAutoAttack: false,
                            badge: code,
                            label: fullStep,
                            desc: abilitiesList[slotIdx]?.desc,
                            joiner,
                          });
                          return true;
                        }
                        const primaryMatch = part.match(
                          /(?:\b(?:Q[123]?|W[123]?|E[123]?|R[123]?|Ult(?:imate)?|Passive|P|AA|Auto\s*Attack|Auto|Flash|Ignite|Smite|Exhaust|Ghost|Heal|Barrier|F|IG|SM|EX|GH|HL|BR|1|2|3|4)\b|مهارة\s*[1234]|هجمة\s*أساسية|ضربات\s*عادية|ضربة\s*عادية|أوتو\s*أتاك|وميض|فلاش|إشعال|سحق|ألتميت|باسيف)/i
                        );
                        if (!primaryMatch) return false;
                        const tok = primaryMatch[0];
                        const up = tok.toUpperCase().trim();
                        let iconUrl: string | undefined;
                        let isAutoAttack = false;
                        let badge = tok;
                        let label = fullStep;
                        let desc: string | undefined;
                        if (up === 'PASSIVE' || up === 'P' || tok === 'باسيف') {
                          iconUrl = abilitiesList[0]?.icon;
                          badge = 'P';
                          label = fullStep !== tok ? fullStep : abilitiesList[0]?.name || 'Passive';
                          desc = abilitiesList[0]?.desc;
                        } else if (up.startsWith('Q') || up === '1' || /مهارة\s*1/.test(tok)) {
                          iconUrl = abilitiesList[1]?.icon;
                          badge = game === 'wild-rift' ? '1' : up.startsWith('Q') ? up : 'Q';
                          label = fullStep !== tok ? fullStep : abilitiesList[1]?.name || badge;
                          desc = abilitiesList[1]?.desc;
                        } else if (up.startsWith('W') || up === '2' || /مهارة\s*2/.test(tok)) {
                          iconUrl = abilitiesList[2]?.icon;
                          badge = game === 'wild-rift' ? '2' : up.startsWith('W') ? up : 'W';
                          label = fullStep !== tok ? fullStep : abilitiesList[2]?.name || badge;
                          desc = abilitiesList[2]?.desc;
                        } else if (up.startsWith('E') || up === '3' || /مهارة\s*3/.test(tok)) {
                          iconUrl = abilitiesList[3]?.icon;
                          badge = game === 'wild-rift' ? '3' : up.startsWith('E') ? up : 'E';
                          label = fullStep !== tok ? fullStep : abilitiesList[3]?.name || badge;
                          desc = abilitiesList[3]?.desc;
                        } else if (up.startsWith('R') || up.startsWith('ULT') || up === '4' || tok === 'ألتميت' || /مهارة\s*4/.test(tok)) {
                          iconUrl = abilitiesList[4]?.icon;
                          badge = game === 'wild-rift' ? '4' : up.startsWith('R') ? up : 'R';
                          label = fullStep !== tok ? fullStep : abilitiesList[4]?.name || badge;
                          desc = abilitiesList[4]?.desc;
                        } else if (up === 'FLASH' || up === 'F' || tok === 'وميض' || tok === 'فلاش') {
                          iconUrl = getSpellIcon('SummonerFlash', liveVersion, game);
                          badge = 'F';
                          label = fullStep;
                        } else if (up === 'IGNITE' || up === 'IG' || tok === 'إشعال') {
                          iconUrl = getSpellIcon('SummonerDot', liveVersion, game);
                          badge = 'IG';
                          label = fullStep;
                        } else if (up === 'SMITE' || up === 'SM' || tok === 'سحق') {
                          iconUrl = getSpellIcon('SummonerSmite', liveVersion, game);
                          badge = 'SM';
                          label = fullStep;
                        } else if (up === 'EXHAUST' || up === 'EX') {
                          iconUrl = getSpellIcon('SummonerExhaust', liveVersion, game);
                          badge = 'EX';
                          label = fullStep;
                        } else if (up === 'GHOST' || up === 'GH') {
                          iconUrl = getSpellIcon('SummonerHaste', liveVersion, game);
                          badge = 'GH';
                          label = fullStep;
                        } else if (up === 'HEAL' || up === 'HL') {
                          iconUrl = getSpellIcon('SummonerHeal', liveVersion, game);
                          badge = 'HL';
                          label = fullStep;
                        } else if (up === 'BARRIER' || up === 'BR') {
                          iconUrl = getSpellIcon('SummonerBarrier', liveVersion, game);
                          badge = 'BR';
                          label = fullStep;
                        } else {
                          isAutoAttack = true;
                          badge = 'AA';
                          label = fullStep !== tok ? fullStep : (lang !== 'en' ? 'هجمة أساسية (Auto Attack)' : 'Auto Attack');
                        }
                        resolvedTokens.push({ id: `${combo.id}-tok-${resolvedTokens.length}`, iconUrl, isAutoAttack, badge, label, desc, joiner });
                        return true;
                      };

                      for (let sIdx = 0; sIdx < combo.steps.length && resolvedTokens.length < 14; sIdx++) {
                        const step = String(combo.steps[sIdx] || '').trim();
                        const arrowParts = step.split(/\s*→\s*/).map((p) => p.trim()).filter(Boolean);
                        let matchedAny = false;
                        for (let aIdx = 0; aIdx < arrowParts.length && resolvedTokens.length < 14; aIdx++) {
                          const subParts = arrowParts[aIdx].split(/\s*\+\s*/).map((p) => p.trim()).filter(Boolean);
                          for (let pIdx = 0; pIdx < subParts.length && resolvedTokens.length < 14; pIdx++) {
                            if (pushTokenFromPart(subParts[pIdx], step, pIdx > 0 ? '+' : '→')) {
                              matchedAny = true;
                            }
                          }
                        }
                        if (!matchedAny) {
                          const slotIdx = matchAbilitySlot(step);
                          if (slotIdx >= 0) {
                            const slotBadges = game === 'wild-rift' ? ['P', '1', '2', '3', '4'] : ['P', 'Q', 'W', 'E', 'R'];
                            resolvedTokens.push({
                              id: `${combo.id}-tok-${resolvedTokens.length}`,
                              iconUrl: abilitiesList[slotIdx]?.icon,
                              isAutoAttack: false,
                              badge: slotBadges[slotIdx] || abilitiesList[slotIdx]?.key || '?',
                              label: abilitiesList[slotIdx]?.name || step,
                              desc: abilitiesList[slotIdx]?.desc,
                              joiner: '→',
                            });
                          }
                        }
                      }
                      const tokens = resolvedTokens;

                      return (
                        <article
                          key={combo.id}
                          className="rounded-xl p-4 space-y-3 border"
                          style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-bold">{lang !== 'en' ? combo.titleAr : combo.titleEn}</h3>
                            <span
                              className="text-[10px] font-bold px-2 py-0.5 rounded"
                              style={{ backgroundColor: 'var(--bg-surface)', color: accentText }}
                              dir={lang !== 'en' ? 'rtl' : 'ltr'}
                            >
                              {lang !== 'en' ? 'كومبو' : 'Combo'}
                            </span>
                          </div>

                          {tokens.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 py-1.5" dir="ltr">
                              {tokens.map((t, i) => {
                                const stepTile = (
                                  <div
                                    className="relative w-11 h-11 rounded-lg border overflow-hidden flex items-center justify-center shrink-0 shadow-sm cursor-help"
                                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                  >
                                    {t.iconUrl ? (
                                      <img
                                        loading="lazy"
                                        decoding="async"
                                        src={t.iconUrl}
                                        alt={t.label}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : t.isAutoAttack ? (
                                      <Swords className="w-5 h-5 mb-2" style={{ color: accentText }} aria-hidden="true" />
                                    ) : (
                                      <span className="text-[11px] font-black" style={{ color: accentText }}>
                                        {t.badge}
                                      </span>
                                    )}
                                    <span
                                      className="absolute bottom-0 inset-x-0 text-[9px] font-black text-center leading-tight py-[1px]"
                                      style={{ backgroundColor: 'rgba(10,13,18,0.88)', color: '#fff' }}
                                    >
                                      {t.badge}
                                    </span>
                                  </div>
                                );
                                return (
                                  <React.Fragment key={t.id}>
                                    {i > 0 && (
                                      <span
                                        className="text-xs font-black px-0.5 select-none"
                                        style={{ color: t.joiner === '+' ? 'var(--amber-text)' : accentText, opacity: t.joiner === '+' ? 0.95 : 0.6 }}
                                      >
                                        {t.joiner || '→'}
                                      </span>
                                    )}
                                    {t.iconUrl ? (
                                      <ItemTooltip
                                        game={game}
                                        name={t.label}
                                        nameAr={t.label}
                                        categoryLabel={lang !== 'en' ? `مهارة (${t.badge})` : `Ability (${t.badge})`}
                                        customIconSrc={t.iconUrl}
                                        customNoteAr={t.desc || t.label}
                                        customNoteEn={t.desc || t.label}
                                        lang={lang}
                                      >
                                        {stepTile}
                                      </ItemTooltip>
                                    ) : (
                                      stepTile
                                    )}
                                  </React.Fragment>
                                );
                              })}
                            </div>
                          )}

                          {tokens.length === 0 && (
                            <p
                              className="text-xs leading-relaxed"
                              dir={combo.steps.every((s) => /^[\x00-\x7F]+$/.test(s)) ? 'ltr' : 'auto'}
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {combo.steps
                                .map((step) => (game === 'wild-rift' && /^ult(imate)?$/i.test(step.trim()) ? '4' : step))
                                .join(' → ')}
                            </p>
                          )}

                          {combo.detailIdx !== null && detailedCombos?.[combo.detailIdx] && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedComboIdx((prev) => (prev === combo.detailIdx ? null : combo.detailIdx))
                              }
                              className="w-full mt-1 py-2 px-3 rounded-lg text-[11px] font-bold flex items-center justify-between gap-2 border cursor-pointer transition-colors"
                              style={{
                                backgroundColor: expandedComboIdx === combo.detailIdx ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                                borderColor: expandedComboIdx === combo.detailIdx ? accent : 'var(--border-subtle)',
                                color: expandedComboIdx === combo.detailIdx ? accentText : 'var(--text-primary)',
                              }}
                              aria-expanded={expandedComboIdx === combo.detailIdx}
                            >
                              <span>
                                {lang !== 'en'
                                  ? expandedComboIdx === combo.detailIdx
                                    ? 'إخفاء التفاصيل خطوة بخطوة'
                                    : 'التفاصيل خطوة بخطوة'
                                  : expandedComboIdx === combo.detailIdx
                                  ? 'Hide step-by-step details'
                                  : 'Step-by-step details'}
                              </span>
                              <span aria-hidden="true">{expandedComboIdx === combo.detailIdx ? '▲' : '▼'}</span>
                            </button>
                          )}
                        </article>
                      );
                    })}
                  </div>

                  {expandedComboIdx !== null && detailedCombos?.[expandedComboIdx] && (() => {
                    const dc = detailedCombos[expandedComboIdx];
                    const resolveVisualToken = (rawTok: string): { iconUrl?: string; isAutoAttack: boolean; badge: string } => {
                      const up = String(rawTok || '').toUpperCase().trim();
                      if (up === 'P' || up === 'PASSIVE') return { iconUrl: abilitiesList[0]?.icon, isAutoAttack: false, badge: 'P' };
                      const wrBook = up.match(/^([123])-[123]$/);
                      if (wrBook) return { iconUrl: abilitiesList[Number(wrBook[1])]?.icon, isAutoAttack: false, badge: up };
                      if (up.includes('+') && !up.startsWith('AA')) {
                        const first = up.split('+')[0];
                        if (first === '1' || first === '2' || first === '3') return { iconUrl: abilitiesList[Number(first)]?.icon, isAutoAttack: false, badge: up };
                        if (first === 'Q') return { iconUrl: abilitiesList[1]?.icon, isAutoAttack: false, badge: up };
                        if (first === 'W') return { iconUrl: abilitiesList[2]?.icon, isAutoAttack: false, badge: up };
                        if (first === 'E') return { iconUrl: abilitiesList[3]?.icon, isAutoAttack: false, badge: up };
                        if (first === 'F') return { iconUrl: getSpellIcon('SummonerFlash', liveVersion, game), isAutoAttack: false, badge: up };
                      }
                      if (up.startsWith('Q') || up === '1') return { iconUrl: abilitiesList[1]?.icon, isAutoAttack: false, badge: game === 'wild-rift' ? '1' : up };
                      if (up.startsWith('W') || up === '2') return { iconUrl: abilitiesList[2]?.icon, isAutoAttack: false, badge: game === 'wild-rift' ? '2' : up };
                      if (up.startsWith('E') || up === '3') return { iconUrl: abilitiesList[3]?.icon, isAutoAttack: false, badge: game === 'wild-rift' ? '3' : up };
                      if (up.startsWith('R') || up === 'ULT' || up === '4') return { iconUrl: abilitiesList[4]?.icon, isAutoAttack: false, badge: game === 'wild-rift' ? '4' : up };
                      if (up === 'F' || up === 'FLASH') return { iconUrl: getSpellIcon('SummonerFlash', liveVersion, game), isAutoAttack: false, badge: 'F' };
                      if (up === 'IG' || up === 'IGNITE') return { iconUrl: getSpellIcon('SummonerDot', liveVersion, game), isAutoAttack: false, badge: 'IG' };
                      if (up === 'SM' || up === 'SMITE') return { iconUrl: getSpellIcon('SummonerSmite', liveVersion, game), isAutoAttack: false, badge: 'SM' };
                      if (up === 'EX' || up === 'EXHAUST') return { iconUrl: getSpellIcon('SummonerExhaust', liveVersion, game), isAutoAttack: false, badge: 'EX' };
                      if (up === 'GH' || up === 'GHOST') return { iconUrl: getSpellIcon('SummonerHaste', liveVersion, game), isAutoAttack: false, badge: 'GH' };
                      if (up === 'HL' || up === 'HEAL') return { iconUrl: getSpellIcon('SummonerHeal', liveVersion, game), isAutoAttack: false, badge: 'HL' };
                      if (up === 'BR' || up === 'BARRIER') return { iconUrl: getSpellIcon('SummonerBarrier', liveVersion, game), isAutoAttack: false, badge: 'BR' };
                      return { isAutoAttack: true, badge: 'AA' };
                    };
                    const renderMiniTile = (rawTok: string, keyStr: string, sizeCls = 'w-9 h-9') => {
                      const vis = resolveVisualToken(rawTok);
                      return (
                        <span
                          key={keyStr}
                          className={`relative ${sizeCls} rounded-lg border overflow-hidden flex items-center justify-center shrink-0 shadow-sm`}
                          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                          {vis.iconUrl ? (
                            <img loading="lazy" decoding="async" src={vis.iconUrl} alt={vis.badge} className="w-full h-full object-cover" />
                          ) : vis.isAutoAttack ? (
                            <Swords className="w-4 h-4 mb-2" style={{ color: accentText }} aria-hidden="true" />
                          ) : (
                            <span className="text-[10px] font-black" style={{ color: accentText }}>{vis.badge}</span>
                          )}
                          <span
                            className="absolute bottom-0 inset-x-0 text-[8.5px] font-black text-center leading-tight py-[1px]"
                            style={{ backgroundColor: 'rgba(10,13,18,0.9)', color: '#fff' }}
                          >
                            {vis.badge}
                          </span>
                        </span>
                      );
                    };
                    return (
                      <div
                        className="rounded-xl p-4 sm:p-5 border space-y-4 text-sm leading-relaxed"
                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: accent }}
                        dir={lang !== 'en' ? 'rtl' : 'ltr'}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                          <div className="space-y-2">
                            <h3 className="text-base font-black" style={{ color: accentText }}>
                              {dc.t}
                            </h3>
                            {dc.k.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1.5" dir="ltr">
                                {dc.k.map((stepTok, kIdx) => {
                                  const seqParts = stepTok.split('→').map((p) => p.trim()).filter(Boolean);
                                  return (
                                    <React.Fragment key={`hd-${kIdx}`}>
                                      {kIdx > 0 && (
                                        <span className="text-xs font-black opacity-60 px-0.5" style={{ color: accentText }}>→</span>
                                      )}
                                      {seqParts.map((sp, spIdx) => {
                                        const parts = sp.split('+').map((p) => p.trim()).filter(Boolean);
                                        return (
                                          <React.Fragment key={`hd-${kIdx}-${spIdx}`}>
                                            {spIdx > 0 && (
                                              <span className="text-xs font-black opacity-60 px-0.5" style={{ color: accentText }}>→</span>
                                            )}
                                            {parts.map((pt, pIdx) => (
                                              <React.Fragment key={`hd-${kIdx}-${spIdx}-${pIdx}`}>
                                                {pIdx > 0 && (
                                                  <span className="text-xs font-black" style={{ color: 'var(--amber-text)' }}>+</span>
                                                )}
                                                {renderMiniTile(pt, `hd-t-${kIdx}-${spIdx}-${pIdx}`, 'w-9 h-9')}
                                              </React.Fragment>
                                            ))}
                                          </React.Fragment>
                                        );
                                      })}
                                    </React.Fragment>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => setExpandedComboIdx(null)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer"
                            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                          >
                            {lang !== 'en' ? 'إغلاق ✕' : 'Close ✕'}
                          </button>
                        </div>

                        {dc.s.length > 0 && (
                          <div className="space-y-2.5">
                            <div className="text-xs font-black" style={{ color: 'var(--text-primary)' }}>
                              {lang !== 'en' ? 'الخطوات بالتفصيل (كل صورة مع شرحها)' : 'Step-by-step breakdown'}
                            </div>
                            <ol className="space-y-2.5">
                              {dc.s.map((st, idx) => {
                                const stepTok = dc.k[idx] || '';
                                const seqParts = stepTok ? stepTok.split('→').map((p) => p.trim()).filter(Boolean) : [];
                                return (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-3 rounded-lg p-2.5 border"
                                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                  >
                                    <span
                                      className="w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-1.5"
                                      style={{ backgroundColor: 'var(--bg-muted)', color: accentText }}
                                    >
                                      {idx + 1}
                                    </span>
                                    {seqParts.length > 0 && (
                                      <div className="flex flex-wrap items-center gap-1 shrink-0" dir="ltr">
                                        {seqParts.map((sp, spIdx) => {
                                          const parts = sp.split('+').map((p) => p.trim()).filter(Boolean);
                                          return (
                                            <React.Fragment key={`st-${idx}-${spIdx}`}>
                                              {spIdx > 0 && (
                                                <span className="text-[11px] font-black opacity-60" style={{ color: accentText }}>→</span>
                                              )}
                                              {parts.map((pt, pIdx) => (
                                                <React.Fragment key={`st-${idx}-${spIdx}-${pIdx}`}>
                                                  {pIdx > 0 && (
                                                    <span className="text-[11px] font-black" style={{ color: 'var(--amber-text)' }}>+</span>
                                                  )}
                                                  {renderMiniTile(pt, `st-t-${idx}-${spIdx}-${pIdx}`, 'w-9 h-9')}
                                                </React.Fragment>
                                              ))}
                                            </React.Fragment>
                                          );
                                        })}
                                      </div>
                                    )}
                                    <p className="text-xs sm:text-[13px] leading-relaxed flex-1 pt-0.5" style={{ color: 'var(--text-secondary)' }}>
                                      {st}
                                    </p>
                                  </li>
                                );
                              })}
                            </ol>
                          </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                          {dc.w && (
                            <div className="rounded-lg p-3 space-y-1" style={{ backgroundColor: 'var(--bg-surface)' }}>
                              <div className="font-black" style={{ color: accentText }}>
                                {lang !== 'en' ? 'سبب هذا الترتيب' : 'Why this order'}
                              </div>
                              <p style={{ color: 'var(--text-secondary)' }}>{dc.w}</p>
                            </div>
                          )}
                          {dc.m && (
                            <div className="rounded-lg p-3 space-y-1" style={{ backgroundColor: 'var(--bg-surface)' }}>
                              <div className="font-black" style={{ color: accentText }}>
                                {lang !== 'en' ? 'المستوى والمانا والانتظار' : 'Level, mana & cooldowns'}
                              </div>
                              <p style={{ color: 'var(--text-secondary)' }}>{dc.m}</p>
                            </div>
                          )}
                          {dc.f && (
                            <div className="rounded-lg p-3 space-y-1" style={{ backgroundColor: 'var(--bg-surface)' }}>
                              <div className="font-black" style={{ color: accentText }}>
                                {lang !== 'en' ? 'لو خطوة خابت تعمل إيه' : 'If a step misses'}
                              </div>
                              <p style={{ color: 'var(--text-secondary)' }}>{dc.f}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </section>
              )}

              {/* Build + Full Rune Tree (Mobile-First) */}
              <div className="space-y-4">
                <section className="riot-panel p-4 sm:p-6">
                  {/* Compact Header + Clean Build Variant Tabs */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h2 className="text-sm sm:text-lg font-black" style={{ color: accentText }}>
                      {lang !== 'en' ? 'البيلد الأساسي' : 'Core Build'}
                    </h2>
                    {allBuildOptions.length > 1 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {allBuildOptions.map((opt, idx) => {
                          const active = selectedBuildIdx === idx;
                          return (
                            <button
                              key={opt.id}
                              onClick={() => setSelectedBuildIdx(idx)}
                              className="horus-btn-chamfer px-3 py-1.5 text-[11px] font-extrabold cursor-pointer"
                              style={{
                                backgroundColor: active ? accent : 'var(--bg-muted)',
                                color: active ? '#000000' : 'var(--text-secondary)',
                              }}
                            >
                              {formatBuildTabLabel(lang !== 'en' ? opt.labelAr : opt.labelEn, activeChamp.id, idx, lang)}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Single-Row Core Items (exact column count so there's never an awkward empty gap) */}
                  <div
                    className={`grid gap-2 sm:gap-3 mt-4 ${
                      currentBuild.items.length >= 6
                        ? 'grid-cols-3 sm:grid-cols-6'
                        : currentBuild.items.length === 5
                        ? 'grid-cols-5'
                        : currentBuild.items.length === 4
                        ? 'grid-cols-4'
                        : currentBuild.items.length === 3
                        ? 'grid-cols-3'
                        : 'grid-cols-2'
                    }`}
                  >
                    {currentBuild.items.map((it, idx) => {
                      const gold = itemGold(it.id);
                      return (
                        <ItemTooltip
                          key={idx}
                          game={game}
                          itemId={it.id}
                          name={it.name}
                          nameAr={it.nameAr}
                          itemData={game === 'lol-pc' && it.id ? allItems[it.id] : undefined}
                          wrItemData={game === 'wild-rift' && it.id ? WILD_RIFT_ITEMS_DB[it.id] : undefined}
                          customNoteAr={it.noteAr}
                          customNoteEn={it.noteEn}
                          lang={lang}
                        >
                          <button
                            type="button"
                            onClick={() => openItemInItemsPage(it.name, it.id)}
                            className="w-full flex flex-col items-center gap-1 cursor-pointer group"
                          >
                            <span className="relative">
                              {getItemIcon(it.id, liveVersion) ? (
                                <img
                                  loading="lazy"
                                  decoding="async"
                                  src={getItemIcon(it.id, liveVersion)!}
                                  alt={it.name}
                                  className="w-9 h-9 sm:w-12 sm:h-12 horus-icon-bevel object-cover transition-transform group-hover:scale-105"
                                  style={{ backgroundColor: 'var(--bg-muted)' }}
                                />
                              ) : (
                                <span
                                  className="w-9 h-9 sm:w-12 sm:h-12 rounded-md flex items-center justify-center text-[9px] font-bold"
                                  style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
                                >
                                  {it.name.slice(0, 2)}
                                </span>
                              )}
                              <span
                                className="absolute -top-1 -start-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full text-[8px] sm:text-[9px] font-black flex items-center justify-center tabular-nums"
                                style={{ backgroundColor: 'var(--bg-surface)', color: accentText, border: '1px solid var(--border-subtle)' }}
                              >
                                {idx + 1}
                              </span>
                            </span>
                            <span className="text-[9px] sm:text-[11px] font-medium leading-tight text-center line-clamp-2 w-full">
                              {lang !== 'en' ? it.nameAr : it.name}
                            </span>
                            {gold > 0 && (
                              <span className="text-[8px] sm:text-[10px] tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                                {gold.toLocaleString('en-US')}
                              </span>
                            )}
                          </button>
                        </ItemTooltip>
                      );
                    })}
                  </div>

                  {/* Compact Loadout Row: Boots, Boot Upgrade (WR), Spells, Skill Order */}
                  <div
                    className={`grid grid-cols-2 gap-3 mt-4 pt-4 border-t items-start ${
                      game === 'wild-rift' && currentBootEnchant ? 'sm:grid-cols-4' : 'sm:grid-cols-3'
                    }`}
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >

                    <div className="space-y-1.5">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--text-secondary)' }}>
                        {lang !== 'en' ? 'الحذاء' : 'Boots'}
                      </div>
                      {currentBoots ? (
                        <ItemTooltip
                          game={game}
                          itemId={currentBoots.id}
                          name={currentBoots.name}
                          nameAr={currentBoots.nameAr}
                          itemData={game === 'lol-pc' && currentBoots.id ? allItems[currentBoots.id] : undefined}
                          wrItemData={game === 'wild-rift' && currentBoots.id ? WILD_RIFT_ITEMS_DB[currentBoots.id] : undefined}
                          lang={lang}
                        >
                          <button
                            type="button"
                            onClick={() => openItemInItemsPage(currentBoots.name, currentBoots.id)}
                            className="flex items-center gap-1.5 cursor-pointer text-start"
                          >
                            {getItemIcon(currentBoots.id, liveVersion) && (
                              <img
                                loading="lazy"
                                decoding="async"
                                src={getItemIcon(currentBoots.id, liveVersion)!}
                                alt=""
                                className="w-6 h-6 horus-icon-bevel shrink-0 object-cover"
                              />
                            )}
                            <span className="text-[11px] font-medium line-clamp-1">
                              {lang !== 'en' ? currentBoots.nameAr : currentBoots.name}
                            </span>
                          </button>
                        </ItemTooltip>
                      ) : (
                        <span className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                          {lang !== 'en' ? 'بدون حذاء' : 'No Boots'}
                        </span>
                      )}
                    </div>

                    {game === 'wild-rift' && currentBootEnchant && (
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--text-secondary)' }}>
                          {lang !== 'en' ? 'ترقية الحذاء' : 'Boot Upgrade'}
                        </div>
                        <ItemTooltip
                          game="wild-rift"
                          itemId={currentBootEnchant.id}
                          name={currentBootEnchant.name}
                          nameAr={currentBootEnchant.nameAr}
                          wrItemData={WILD_RIFT_ITEMS_DB[currentBootEnchant.id]}
                          customNoteAr="ترقية الحذاء للمستوى الثالث في وايلد ريفت"
                          customNoteEn="Tier 3 Boot Upgrade in Wild Rift"
                          lang={lang}
                        >
                          <button
                            type="button"
                            onClick={() => openItemInItemsPage(currentBootEnchant.name, currentBootEnchant.id)}
                            className="flex items-center gap-1.5 cursor-pointer text-start"
                          >
                            {getItemIcon(currentBootEnchant.id, liveVersion) && (
                              <img
                                loading="lazy"
                                decoding="async"
                                src={getItemIcon(currentBootEnchant.id, liveVersion)!}
                                alt=""
                                className="w-6 h-6 horus-icon-bevel shrink-0 object-cover"
                              />
                            )}
                            <span className="text-[11px] font-medium line-clamp-1">
                              {lang !== 'en' ? currentBootEnchant.nameAr : currentBootEnchant.name}
                            </span>
                          </button>
                        </ItemTooltip>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--text-secondary)' }}>
                        {lang !== 'en' ? 'التعاويذ' : 'Spells'}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {currentBuild.spells.map((spKey) => {
                          const spInfo = SUMMONER_SPELLS_INFO[spKey];
                          return (
                            <ItemTooltip
                              key={spKey}
                              game={game}
                              name={spInfo?.nameEn || spKey.replace('Summoner', '')}
                              nameAr={spInfo?.nameAr}
                              customNoteAr={spInfo?.descAr}
                              customNoteEn={spInfo?.descEn}
                              lang={lang}
                            >
                              <div className="flex items-center gap-1 cursor-help">
                                <img
                                  loading="lazy"
                                  decoding="async"
                                  src={getSpellIcon(spKey, liveVersion, game)}
                                  alt=""
                                  className="w-6 h-6 horus-icon-bevel shrink-0 object-cover"
                                />
                                <span className="text-[11px] font-medium">
                                  {lang !== 'en' ? spInfo?.nameAr : spInfo?.nameEn}
                                </span>
                              </div>
                            </ItemTooltip>
                          );
                        })}
                      </div>
                    </div>

                    {'skillPriority' in currentBuild && currentBuild.skillPriority && (
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--text-secondary)' }}>
                          {lang !== 'en' ? 'أولوية التطوير' : 'Skill Order'}
                        </div>
                        <div className="flex items-center">
                          {renderSkillPriorityIcons(currentBuild.skillPriority, abilitiesList)}
                        </div>
                      </div>
                    )}
                  </div>

                  {displayAltBuild && (
                    <div className="mt-4 pt-3 border-t space-y-3" style={{ borderColor: 'var(--border-subtle)' }}>
                      <button
                        type="button"
                        onClick={() => setShowAltBuild((v) => !v)}
                        aria-expanded={showAltBuild}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-extrabold cursor-pointer transition-colors"
                        style={{
                          borderColor: showAltBuild ? accent : 'var(--border-subtle)',
                          backgroundColor: showAltBuild ? `${accent}18` : 'var(--bg-muted)',
                          color: accentText,
                        }}
                      >
                        <span>{lang === 'en' ? (showAltBuild ? 'Hide build & runes explanation ▲' : 'Build & runes explanation + alternative ▼') : (showAltBuild ? 'إخفاء شرح البيلد والرونز ▲' : 'شرح البيلد والرونز + البديل ▼')}</span>
                      </button>

                      {showAltBuild && (
                        <div
                          className="rounded-xl border p-4 space-y-3 text-xs sm:text-[13px] leading-relaxed"
                          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: `${accent}55` }}
                        >
                          {displayAltBuild.why && (
                            <p style={{ color: 'var(--text-primary)' }}>
                              <strong className="font-black" style={{ color: accentText }}>{lang === 'en' ? 'Why an alternative? ' : 'ليه فيه بديل؟ '}</strong>
                              {displayAltBuild.why}
                            </p>
                          )}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {displayAltBuild.core && (
                              <div className="rounded-lg border p-3 space-y-1" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                                <div className="font-black" style={{ color: accentText }}>{lang === 'en' ? 'Core build in order' : 'المسار الأساسي بالترتيب'}</div>
                                <p style={{ color: 'var(--text-primary)' }}>{displayAltBuild.core}</p>
                                {displayAltBuild.boots && <p className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>{lang === 'en' ? 'Boots: ' : 'الحذاء: '}{displayAltBuild.boots}</p>}
                                {displayAltBuild.spells && <p className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>{lang === 'en' ? 'Spells: ' : 'السحر: '}{displayAltBuild.spells}</p>}
                                {displayAltBuild.runes && <p className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>{lang === 'en' ? 'Runes: ' : 'الرونز: '}{displayAltBuild.runes}</p>}
                              </div>
                            )}
                            {displayAltBuild.alt && (
                              <div className="rounded-lg border p-3 space-y-1" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                                <div className="font-black" style={{ color: 'var(--gold-text)' }}>{lang === 'en' ? 'Alternative build' : 'البديل التاني'}</div>
                                <p style={{ color: 'var(--text-primary)' }}>{displayAltBuild.alt}</p>
                                {displayAltBuild.runeDiff && <p className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>{lang === 'en' ? 'Rune difference: ' : 'فرق الرونز: '}{displayAltBuild.runeDiff}</p>}
                              </div>
                            )}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[12px]">
                            {displayAltBuild.whenPrimary && (
                              <p style={{ color: 'var(--text-secondary)' }}>
                                <strong style={{ color: 'var(--text-primary)' }}>{lang === 'en' ? 'Pick the core when: ' : 'متى تختار الأساسي: '}</strong>
                                {displayAltBuild.whenPrimary}
                              </p>
                            )}
                            {displayAltBuild.whenAlt && (
                              <p style={{ color: 'var(--text-secondary)' }}>
                                <strong style={{ color: 'var(--text-primary)' }}>{lang === 'en' ? 'Pick the alternative when: ' : 'متى تختار البديل: '}</strong>
                                {displayAltBuild.whenAlt}
                              </p>
                            )}
                          </div>
                          {displayAltBuild.situational && (
                            <p className="text-[11.5px] pt-1 border-t" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                              <strong style={{ color: 'var(--text-primary)' }}>{lang === 'en' ? 'Per game: ' : 'حسب الجيم: '}</strong>
                              {displayAltBuild.situational}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </section>

                {/* Runes: Wild Rift has its own rune set, so it gets a flat
                    list instead of the LoL PC rune tree. */}
                {game === 'wild-rift' ? (() => {
                  const getWildRiftPath = (runeName: string) => WILD_RIFT_RUNE_PATHS.find((path) =>
                    !path.isKeystonePath && path.slots.some((slot) =>
                      slot.runes.some((candidate) => wrRuneMatchKey(candidate) === wrRuneMatchKey(runeName))
                    )
                  );
                  const runePaths = currentRunes.map((runeName) => ({ runeName, path: getWildRiftPath(runeName) }));
                  const pathCounts = new Map<string, number>();
                  runePaths.forEach(({ path }) => {
                    if (path) pathCounts.set(path.id, (pathCounts.get(path.id) || 0) + 1);
                  });
                  const primaryPath = WILD_RIFT_RUNE_PATHS.find((path) => path.id === [...pathCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]);
                  const secondaryPath = WILD_RIFT_RUNE_PATHS.find((path) =>
                    !path.isKeystonePath && path.id !== primaryPath?.id && runePaths.some((rune) => rune.path?.id === path.id)
                  );
                  const pathRunes = (pathId?: string) => runePaths.filter((rune) => rune.path?.id === pathId).map((rune) => rune.runeName);
                  const selectedPrimary = pathRunes(primaryPath?.id);
                  const selectedSecondary = pathRunes(secondaryPath?.id);
                  const renderPathCard = (path: typeof primaryPath, selectedRunes: string[], kind: 'primary' | 'secondary') => {
                    if (!path) return null;
                    const color = path.color;
                    const expanded = kind === 'primary' ? expandedWildRiftPrimary : expandedWildRiftSecondary;
                    const setExpanded = kind === 'primary' ? setExpandedWildRiftPrimary : setExpandedWildRiftSecondary;
                    return (
                      <div
                        key={path.id}
                        className="rounded-lg p-3 sm:p-4 border space-y-3 min-w-0"
                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                      >
                        <button type="button" onClick={() => setExpanded((open) => !open)} aria-expanded={expanded} className="w-full flex items-center justify-between gap-2.5 pb-2 border-b text-start cursor-pointer" style={{ borderColor: `${color}33` }}>
                          <span className="flex items-center gap-2.5 min-w-0">
                            {path.icon && <img src={path.icon} alt="" className="w-8 h-8 object-contain shrink-0" />}
                            <span className="min-w-0">
                              <span className="block text-xs sm:text-sm font-black" style={{ color }}>{lang !== 'en' ? path.nameAr : path.nameEn}<span className="ms-1.5 text-[10px] opacity-75">{lang !== 'en' ? (kind === 'primary' ? 'أساسي' : 'ثانوي') : kind}</span></span>
                              <span className="block text-[10px] leading-5 truncate" style={{ color: 'var(--text-secondary)' }}>{lang !== 'en' ? path.descAr : path.descEn}</span>
                            </span>
                          </span>
                          <span className="flex items-center gap-1.5 shrink-0">
                            {!expanded && selectedRunes.map((rune) => getWrRuneIcon(rune) ? <img key={rune} src={getWrRuneIcon(rune)} alt="" className="w-6 h-6 rounded-full object-cover border" style={{ borderColor: color }} /> : null)}
                            <ChevronDown className={expanded ? 'w-4 h-4 rotate-180 transition-transform' : 'w-4 h-4 transition-transform'} style={{ color }} />
                          </span>
                        </button>
                        {expanded ? (
                          <div className="relative ps-5 space-y-2.5 pt-1">
                            <span aria-hidden className="absolute top-3 bottom-3 start-2 w-0.5 rounded-full" style={{ background: `linear-gradient(180deg, ${color}88, ${color}22)` }} />
                            {selectedRunes.map((runeName) => {
                              const icon = getWrRuneIcon(runeName);
                              return (
                                <ItemTooltip key={runeName} game={game} name={runeName} nameAr={getWrRuneNameAr(runeName)} customNoteAr={getWrRuneDesc(runeName, 'ar')} customNoteEn={getWrRuneDesc(runeName, 'en')} customIconSrc={icon} categoryLabel={lang !== 'en' ? 'رونة وايلد ريفت' : 'Wild Rift Rune'} lang={lang}>
                                  <div className="relative flex items-center gap-3 p-2 rounded-xl border cursor-help transition-colors hover:border-white/25" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                                    {icon && <span className="w-8 h-8 horus-icon-hex p-[1.5px] shrink-0 flex items-center justify-center" style={{ backgroundColor: `${color}99` }}><img loading="lazy" decoding="async" src={icon} alt="" className="w-full h-full horus-icon-hex object-cover" style={{ backgroundColor: 'var(--bg-surface)' }} /></span>}
                                    <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{lang !== 'en' ? getWrRuneNameAr(runeName) : runeName}</span>
                                  </div>
                                </ItemTooltip>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 ps-1">
                            {selectedRunes.map((rune) => {
                              const icon = getWrRuneIcon(rune);
                              return icon ? <img key={rune} src={icon} alt={lang !== 'en' ? getWrRuneNameAr(rune) : rune} title={lang !== 'en' ? getWrRuneNameAr(rune) : rune} className="w-6 h-6 rounded-full object-cover border" style={{ borderColor: color, backgroundColor: 'var(--bg-surface)' }} /> : null;
                            })}
                            <span className="text-[10px] font-bold" style={{ color: 'var(--text-secondary)' }}>{getSubRuneCountLabel(selectedRunes.length, lang)}</span>
                          </div>
                        )}
                      </div>
                    );
                  };

                  return (
                    <section className="riot-panel p-4 sm:p-5 space-y-4 overflow-visible relative z-20">
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}><h2 className="text-sm sm:text-base font-black flex items-center gap-2" style={{ color: accentText }}><Sparkles className="w-4 h-4" />{lang !== 'en' ? 'شجرة رونز وايلد ريفت' : 'Wild Rift Rune Tree'}</h2><span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{lang !== 'en' ? 'المفتاح والمساران الأساسي والثانوي' : 'Keystone, primary and secondary paths'}</span></div>

                      {currentBuild.keystone && (
                        <ItemTooltip
                          game={game}
                          name={currentBuild.keystone}
                          nameAr={getWrRuneNameAr(currentBuild.keystone)}
                          customNoteAr={getWrRuneDesc(currentBuild.keystone, 'ar')}
                          customNoteEn={getWrRuneDesc(currentBuild.keystone, 'en')}
                          customIconSrc={getWrRuneIcon(currentBuild.keystone)}
                          categoryLabel={lang !== 'en' ? 'رونة أساسية (Keystone)' : 'Keystone'}
                          lang={lang}
                        >
                          <div className="flex items-center gap-3 p-3 rounded-xl border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: `${accent}88` }}>
                            {getWrRuneIcon(currentBuild.keystone) && <img loading="lazy" decoding="async" width={48} height={48} src={getWrRuneIcon(currentBuild.keystone)} alt="" className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0" />}
                            <div className="min-w-0">
                              <div className="text-[10px] font-black uppercase tracking-wide" style={{ color: accentText }}>{lang !== 'en' ? 'المفتاح' : 'Keystone'}</div>
                              <div className="text-xs sm:text-sm font-black" style={{ color: 'var(--text-primary)' }}>{lang !== 'en' ? getWrRuneNameAr(currentBuild.keystone) : currentBuild.keystone}</div>
                            </div>
                          </div>
                        </ItemTooltip>
                      )}

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-start">
                        {renderPathCard(primaryPath, selectedPrimary, 'primary')}
                        {renderPathCard(secondaryPath, selectedSecondary, 'secondary')}
                        {!primaryPath && currentRunes.length > 0 && (
                          <div className="lg:col-span-2 flex flex-wrap gap-2">
                            {currentRunes.map((rune) => <span key={rune} className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-bold" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{getWrRuneIcon(rune) && <img src={getWrRuneIcon(rune)} alt="" className="w-4 h-4 object-contain" />}{lang !== 'en' ? getWrRuneNameAr(rune) : rune}</span>)}
                          </div>
                        )}
                      </div>
                    </section>
                  );
                })() : (() => {
                  const primaryRunesList = currentRunes.slice(0, 3);
                  const secondaryRunesList = currentRunes.slice(3);
                  const primaryTree =
                    getRuneTreeInfo(currentBuild.keystone) ||
                    (primaryRunesList[0] ? getRuneTreeInfo(primaryRunesList[0]) : undefined);
                  const secondaryTree =
                    secondaryRunesList[0] ? getRuneTreeInfo(secondaryRunesList[0]) : undefined;
                  const pColor = primaryTree?.color || accent;
                  const sColor = secondaryTree?.color || accent;

                  return (
                    <section className="riot-panel p-4 sm:p-5 space-y-4 overflow-visible relative z-20">
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                        <h2 className="text-sm sm:text-base font-black flex items-center gap-2" style={{ color: accentText }}>
                          <Sparkles className="w-4 h-4" />
                          <span>{lang !== 'en' ? 'شجرة الرونز' : 'Rune Tree'}</span>
                        </h2>
                        {primaryTree && (
                          <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold">
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border"
                              style={{ borderColor: `${pColor}55`, color: pColor, backgroundColor: `${pColor}14` }}
                            >
                              {primaryTree.icon && <img src={primaryTree.icon} alt="" className="w-3.5 h-3.5 object-contain" />}
                              <span>{lang !== 'en' ? primaryTree.nameAr : primaryTree.nameEn}</span>
                            </span>
                            {secondaryTree && (
                              <span
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border"
                                style={{ borderColor: `${sColor}55`, color: sColor, backgroundColor: `${sColor}14` }}
                              >
                                {secondaryTree.icon && <img src={secondaryTree.icon} alt="" className="w-3.5 h-3.5 object-contain" />}
                                <span>{lang !== 'en' ? secondaryTree.nameAr : secondaryTree.nameEn}</span>
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {/* Primary Path Tree */}
                        <div
                          className="rounded-lg p-3.5 sm:p-4 border space-y-3"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          {/* Glowing Keystone Socket */}
                          <ItemTooltip
                            game={game}
                            name={currentBuild.keystone}
                            nameAr={getRuneNameAr(currentBuild.keystone)}
                            customNoteAr={getRuneDesc(currentBuild.keystone, 'ar')}
                            customNoteEn={getRuneDesc(currentBuild.keystone, 'en')}
                            customIconSrc={getRuneIcon(currentBuild.keystone)}
                            categoryLabel={lang !== 'en' ? 'رونة أساسية (Keystone)' : 'Keystone'}
                            lang={lang}
                          >
                            <div
                              className="flex items-center gap-3 p-2.5 sm:p-3 rounded-xl border cursor-help transition-colors hover:border-opacity-80"
                              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: `${pColor}60` }}
                            >
                              {getRuneIcon(currentBuild.keystone) && (
                                <span
                                  className="relative w-12 h-12 sm:w-14 sm:h-14 horus-icon-hex p-[2px] shrink-0 flex items-center justify-center"
                                  style={{
                                    background: `linear-gradient(135deg, ${pColor}, #ffffff55, ${pColor})`,
                                  }}
                                >
                                  <img
                                    loading="lazy"
                                    decoding="async"
                                    src={getRuneIcon(currentBuild.keystone)!}
                                    alt={currentBuild.keystone}
                                    className="w-full h-full horus-icon-hex object-cover"
                                    style={{ backgroundColor: 'var(--bg-surface)' }}
                                  />
                                </span>
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: pColor }}>
                                  {lang !== 'en' ? 'الرونة الأساسية' : 'Keystone'}
                                </div>
                                <div className="text-xs sm:text-sm font-black truncate" style={{ color: 'var(--text-primary)' }}>
                                  {lang !== 'en' ? getRuneNameAr(currentBuild.keystone) : currentBuild.keystone}
                                </div>
                                {getRuneDesc(currentBuild.keystone, lang) && (
                                  <div className="text-[10px] line-clamp-1 mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                                    {getRuneDesc(currentBuild.keystone, lang)}
                                  </div>
                                )}
                              </div>
                            </div>
                          </ItemTooltip>

                          {/* Primary Tree Emblem Toggle */}
                          {primaryRunesList.length > 0 && (
                            <>
                              <button
                                type="button"
                                onClick={() => setExpandedPrimaryRunes((prev) => !prev)}
                                className="w-full flex items-center justify-between gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all"
                                style={{
                                  backgroundColor: expandedPrimaryRunes ? `${pColor}1c` : 'var(--bg-elevated)',
                                  borderColor: expandedPrimaryRunes ? `${pColor}75` : 'var(--border-subtle)',
                                }}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  {primaryTree?.icon && (
                                    <span
                                      className="w-10 h-10 horus-icon-hex flex items-center justify-center shrink-0 p-[2px]"
                                      style={{
                                        background: `linear-gradient(135deg, ${pColor}, ${pColor}66)`,
                                      }}
                                    >
                                      <span className="w-full h-full horus-icon-hex flex items-center justify-center p-1.5" style={{ backgroundColor: 'var(--bg-surface)' }}>
                                        <img
                                          src={primaryTree.icon}
                                          alt={primaryTree.nameEn}
                                          className="w-full h-full object-contain"
                                        />
                                      </span>
                                    </span>
                                  )}
                                  <div className="text-start min-w-0">
                                    <div className="text-xs font-black truncate" style={{ color: pColor }}>
                                      {primaryTree
                                        ? lang !== 'en'
                                          ? primaryTree.nameAr
                                          : primaryTree.nameEn
                                        : lang !== 'en'
                                        ? 'المسار الأساسي'
                                        : 'Primary Tree'}
                                    </div>
                                    <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                                      {getSubRuneCountLabel(primaryRunesList.length, lang)}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {!expandedPrimaryRunes && (
                                    <div className="flex items-center -space-x-1.5 rtl:space-x-reverse">
                                      {primaryRunesList.map((rn) => {
                                        const ic = getRuneIcon(rn);
                                        return ic ? (
                                          <img
                                            key={rn}
                                            src={ic}
                                            alt={rn}
                                            className="w-6 h-6 rounded-full object-cover border"
                                            style={{ borderColor: pColor, backgroundColor: 'var(--bg-surface)' }}
                                          />
                                        ) : null;
                                      })}
                                    </div>
                                  )}
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-300 ${expandedPrimaryRunes ? 'rotate-180' : ''}`}
                                    style={{ color: pColor }}
                                  />
                                </div>
                              </button>

                              {/* Collapsible Primary Circular Rune Nodes */}
                              <div
                                className={`grid transition-all duration-300 ease-out ${
                                  expandedPrimaryRunes ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <div className="relative ps-5 space-y-2.5 pt-1">
                                    <span
                                      aria-hidden
                                      className="absolute top-3 bottom-3 start-2 w-0.5 rounded-full"
                                      style={{ background: `linear-gradient(180deg, ${pColor}88, ${pColor}22)` }}
                                    />
                                    {primaryRunesList.map((runeName) => {
                                      const rIcon = getRuneIcon(runeName);
                                      return (
                                        <ItemTooltip
                                          key={runeName}
                                          game={game}
                                          name={runeName}
                                          nameAr={getRuneNameAr(runeName)}
                                          customNoteAr={getRuneDesc(runeName, 'ar')}
                                          customNoteEn={getRuneDesc(runeName, 'en')}
                                          customIconSrc={rIcon}
                                          categoryLabel={lang !== 'en' ? 'رونة أساسية' : 'Primary Rune'}
                                          lang={lang}
                                        >
                                          <div className="relative flex items-center gap-3 p-2 rounded-xl border cursor-help transition-colors hover:border-white/25"
                                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                                          >
                                            {rIcon && (
                                              <span
                                                className="w-8 h-8 horus-icon-hex p-[1.5px] shrink-0 flex items-center justify-center"
                                                style={{ backgroundColor: `${pColor}99` }}
                                              >
                                                <img
                                                  loading="lazy"
                                                  decoding="async"
                                                  src={rIcon}
                                                  alt={runeName}
                                                  className="w-full h-full horus-icon-hex object-cover"
                                                  style={{ backgroundColor: 'var(--bg-surface)' }}
                                                />
                                              </span>
                                            )}
                                            <span className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                                              {lang !== 'en' ? getRuneNameAr(runeName) : runeName}
                                            </span>
                                          </div>
                                        </ItemTooltip>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>
                            </>
                          )}
                        </div>

                        {/* Secondary Path Tree */}
                        <div
                          className="rounded-lg p-3.5 sm:p-4 border space-y-3"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          {secondaryRunesList.length > 0 ? (
                            <>
                              <button
                                type="button"
                                onClick={() => setExpandedSecondaryRunes((prev) => !prev)}
                                className="w-full flex items-center justify-between gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all"
                                style={{
                                  backgroundColor: expandedSecondaryRunes ? `${sColor}1c` : 'var(--bg-elevated)',
                                  borderColor: expandedSecondaryRunes ? `${sColor}75` : 'var(--border-subtle)',
                                }}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  {secondaryTree?.icon && (
                                    <span
                                      className="w-10 h-10 horus-icon-hex flex items-center justify-center shrink-0 p-[2px]"
                                      style={{
                                        background: `linear-gradient(135deg, ${sColor}, ${sColor}66)`,
                                      }}
                                    >
                                      <span className="w-full h-full horus-icon-hex flex items-center justify-center p-1.5" style={{ backgroundColor: 'var(--bg-surface)' }}>
                                        <img
                                          src={secondaryTree.icon}
                                          alt={secondaryTree.nameEn}
                                          className="w-full h-full object-contain"
                                        />
                                      </span>
                                    </span>
                                  )}
                                  <div className="text-start min-w-0">
                                    <div className="text-xs font-black truncate" style={{ color: sColor }}>
                                      {secondaryTree
                                        ? lang !== 'en'
                                          ? `${secondaryTree.nameAr} (ثانوي)`
                                          : `${secondaryTree.nameEn} (Secondary)`
                                        : lang !== 'en'
                                        ? 'المسار الثانوي'
                                        : 'Secondary Tree'}
                                    </div>
                                    <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                                      {getSubRuneCountLabel(secondaryRunesList.length, lang)}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {!expandedSecondaryRunes && (
                                    <div className="flex items-center -space-x-1.5 rtl:space-x-reverse">
                                      {secondaryRunesList.map((rn) => {
                                        const ic = getRuneIcon(rn);
                                        return ic ? (
                                          <img
                                            key={rn}
                                            src={ic}
                                            alt={rn}
                                            className="w-6 h-6 rounded-full object-cover border"
                                            style={{ borderColor: sColor, backgroundColor: 'var(--bg-surface)' }}
                                          />
                                        ) : null;
                                      })}
                                    </div>
                                  )}
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-300 ${expandedSecondaryRunes ? 'rotate-180' : ''}`}
                                    style={{ color: sColor }}
                                  />
                                </div>
                              </button>

                              {/* Collapsible Secondary Circular Rune Nodes */}
                              <div
                                className={`grid transition-all duration-300 ease-out ${
                                  expandedSecondaryRunes ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <div className="relative ps-5 space-y-2.5 pt-1">
                                    <span
                                      aria-hidden
                                      className="absolute top-3 bottom-3 start-2 w-0.5 rounded-full"
                                      style={{ background: `linear-gradient(180deg, ${sColor}88, ${sColor}22)` }}
                                    />
                                    {secondaryRunesList.map((runeName) => {
                                      const rIcon = getRuneIcon(runeName);
                                      return (
                                        <ItemTooltip
                                          key={runeName}
                                          game={game}
                                          name={runeName}
                                          nameAr={getRuneNameAr(runeName)}
                                          customNoteAr={getRuneDesc(runeName, 'ar')}
                                          customNoteEn={getRuneDesc(runeName, 'en')}
                                          customIconSrc={rIcon}
                                          categoryLabel={lang !== 'en' ? 'رونة ثانوية' : 'Secondary Rune'}
                                          lang={lang}
                                        >
                                          <div className="relative flex items-center gap-3 p-2 rounded-xl border cursor-help transition-colors hover:border-white/25"
                                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                                          >
                                            {rIcon && (
                                              <span
                                                className="w-8 h-8 horus-icon-hex p-[1.5px] shrink-0 flex items-center justify-center"
                                                style={{ backgroundColor: `${sColor}99` }}
                                              >
                                                <img
                                                  loading="lazy"
                                                  decoding="async"
                                                  src={rIcon}
                                                  alt={runeName}
                                                  className="w-full h-full horus-icon-hex object-cover"
                                                  style={{ backgroundColor: 'var(--bg-surface)' }}
                                                />
                                              </span>
                                            )}
                                            <span className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                                              {lang !== 'en' ? getRuneNameAr(runeName) : runeName}
                                            </span>
                                          </div>
                                        </ItemTooltip>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : (
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                              {lang !== 'en' ? 'اضغط على أي رونة لعرض شرحها الكامل.' : 'Tap any rune to view its full effect.'}
                            </p>
                          )}
                        </div>
                      </div>
                    </section>
                  );
                })()}
              </div>

              {/* Champion Specific Pro Tricks (All Champions — LoL PC & Wild Rift) */}
              {(() => {
                const champRegex = new RegExp(
                  `\\b(?:${activeChamp.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}|${activeChamp.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`,
                  'i'
                );
                const directCurated = tricks.filter(
                  (t) =>
                    !isComboTrick(t) &&
                    t.game === game &&
                    (t.subject.toLowerCase() === activeChamp.id.toLowerCase() ||
                      t.subject.toLowerCase() === activeChamp.name.toLowerCase()),
                );
                const challengerMentioned = tricks.filter((t) => {
                  if (isComboTrick(t) || t.game !== game) return false;
                  if (
                    t.subject.toLowerCase() === activeChamp.id.toLowerCase() ||
                    t.subject.toLowerCase() === activeChamp.name.toLowerCase()
                  ) {
                    return false;
                  }
                  if (t.champNotes && (t.champNotes[activeChamp.id] || t.champNotes[activeChamp.name])) {
                    return true;
                  }
                  const blob = [t.titleAr, t.titleEn, t.proNoteAr, t.proNoteEn, ...t.stepsAr, ...t.stepsEn].join(' ');
                  return champRegex.test(blob);
                });
                const matchedCurated = [...directCurated, ...challengerMentioned];
                const spellSlotTokens = game === 'wild-rift' ? ['1', '2', '3', '4'] : ['Q', 'W', 'E', 'R'];
                const hasVerifiedGuide = Boolean(
                  championGuide &&
                    (championGuide.tricks.length > 0 || championGuide.tips.length > 0)
                );
                const generatedTricks =
                  directCurated.length > 0 || hasVerifiedGuide
                    ? []
                    : getChampionTricks(
                        activeChamp.id,
                        activeChamp.tags || [],
                        game === 'wild-rift' ? 'Passive' : 'P',
                        spellSlotTokens,
                        game,
                        lang,
                      );

                return (
                  <section className="riot-panel p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-base font-black flex items-center gap-2" style={{ color: accentText }}>
                        <Sparkles className="w-4 h-4" />
                        <span>
                          {lang !== 'en'
                            ? `حيل ونصائح ${activeChamp.name}`
                            : `${activeChamp.name} Pro Tricks & Tips`}
                        </span>
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {matchedCurated.map((t) => (
                        <article
                          key={t.id}
                          className="rounded-xl border p-4 sm:p-5 flex flex-col justify-between gap-3"
                          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-bold" style={{ color: accentText }}>
                                {lang !== 'en' ? t.categoryAr : t.categoryEn}
                              </span>
                              <span style={{ color: 'var(--text-secondary)' }}>
                                {lang !== 'en' ? t.difficulty : t.difficultyEn}
                              </span>
                            </div>
                            <h3 className="text-sm sm:text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>
                              {lang !== 'en' ? t.titleAr : t.titleEn}
                            </h3>
                            <ul className="space-y-2 text-[13px] sm:text-sm leading-7">
                              {(lang !== 'en' ? t.stepsAr : t.stepsEn).map((st, idx) => (
                                <li key={idx} className="flex gap-2 items-start">
                                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                                  <span className="min-w-0 flex-1" style={{ color: 'var(--text-primary)' }}>
                                    {renderTextWithChampLinks(st, t, abilitiesList)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div
                            className="rounded-lg px-3 py-2 text-xs leading-relaxed border"
                            style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}
                          >
                            <span className="font-bold" style={{ color: 'var(--gold-text)' }}>
                              {lang !== 'en' ? 'الخلاصة: ' : 'Summary: '}
                            </span>
                            <span style={{ color: 'var(--text-primary)' }}>
                              {renderTextWithChampLinks(lang !== 'en' ? t.proNoteAr : t.proNoteEn, t, abilitiesList)}
                            </span>
                          </div>
                        </article>
                      ))}

                      {hasVerifiedGuide && championGuide && (
                        <article
                          key={`${activeChamp.id}-verified-guide-${lang}`}
                          className="md:col-span-2 rounded-xl border p-4 sm:p-5 space-y-4"
                          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                          {championGuide.tricks.length > 0 && (
                            <div className="space-y-2">
                              <h3 className="text-sm sm:text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>
                                {lang !== 'en' ? `أهم حيل ${activeChamp.name}` : `Key ${activeChamp.name} Tricks`}
                              </h3>
                              <ul className="space-y-2 text-[13px] sm:text-sm leading-7">
                                {championGuide.tricks.map((tipLine, tIdx) => (
                                  <li key={tIdx} className="flex gap-2 items-start">
                                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                                    <span className="min-w-0 flex-1" style={{ color: 'var(--text-primary)' }}>
                                      {renderTextWithChampLinks(simplifyChampionTip(tipLine, lang), undefined, abilitiesList)}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {championGuide.tips.length > 0 && (
                            <div
                              className="rounded-lg px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed border space-y-1.5"
                              style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}
                            >
                              <div className="font-bold" style={{ color: 'var(--gold-text)' }}>
                                {lang !== 'en' ? `كيف تلعب به:` : `How to play ${activeChamp.name}:`}
                              </div>
                              {championGuide.tips.map((tip, i) => (
                                <p key={i} style={{ color: 'var(--text-primary)' }}>
                                  {renderTextWithChampLinks(simplifyChampionTip(tip, lang), undefined, abilitiesList)}
                                </p>
                              ))}
                            </div>
                          )}
                        </article>
                      )}

                      {generatedTricks.map((gt, idx) => (
                        <article
                          key={`${activeChamp.id}-gen-trick-${idx}`}
                          className="md:col-span-2 rounded-xl border p-4 sm:p-5 space-y-3"
                          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold" style={{ color: accentText }}>
                              {activeChamp.name}
                            </span>
                            <span style={{ color: 'var(--text-secondary)' }}>
                              {lang !== 'en' ? gt.level : gt.levelEn}
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>
                            {lang !== 'en' ? gt.titleAr : gt.titleEn}
                          </h3>
                          <ul className="space-y-2 text-[13px] sm:text-sm leading-7">
                            {(lang !== 'en' ? gt.tipsAr : gt.tipsEn).map((tipLine, tIdx) => (
                              <li key={tIdx} className="flex gap-2 items-start">
                                <span className="mt-2.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                                <span className="min-w-0 flex-1" style={{ color: 'var(--text-primary)' }}>
                                  {renderTextWithChampLinks(tipLine, undefined, abilitiesList)}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <div
                            className="rounded-lg px-3 py-2 text-xs leading-relaxed border"
                            style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}
                          >
                            <span className="font-bold" style={{ color: 'var(--gold-text)' }}>
                              {lang !== 'en' ? 'الخلاصة: ' : 'Summary: '}
                            </span>
                            <span style={{ color: 'var(--text-primary)' }}>
                              {renderTextWithChampLinks(lang !== 'en' ? gt.summaryAr : gt.summaryEn, undefined, abilitiesList)}
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })()}
              <section id="champ-video-section" className="riot-panel p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-base font-black flex items-center gap-2" style={{ color: accentText }}>
                    <BrandMark brand="youtube" className="w-4 h-4 shrink-0" />
                    {lang !== 'en' ? `شرح مهارات ${activeChamp.name}` : `${activeChamp.name} Ability Guides`}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {[
                      ...(lang !== 'en'
                        ? [{ label: 'بحث عن شرح عربي', query: `شرح ${activeChamp.name} ${game === 'wild-rift' ? 'وايلد ريفت' : 'ليج اوف ليجيندز'}` }]
                        : []),
                      { label: lang !== 'en' ? 'بحث عن شرح إنجليزي' : 'Search English guides', query: `${activeChamp.name} ${game === 'wild-rift' ? 'Wild Rift' : 'League of Legends'} champion guide` },
                    ].map((search) => (
                      <a key={search.label} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(search.query)}`} target="_blank" rel="noreferrer" className="px-3.5 py-2 min-h-10 rounded-md text-xs font-bold inline-flex items-center gap-1.5" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-primary)' }}>
                        <BrandMark brand="youtube" className="w-4 h-4 shrink-0" />{search.label}
                      </a>
                    ))}
                  </div>
                </div>
                {game !== 'wild-rift' && CHAMPION_VIDEOS[activeChamp.id] && (() => {
                  const showArVid = lang !== 'en' && Boolean(CHAMPION_VIDEOS[activeChamp.id].ar);
                  const showEnVid = Boolean(CHAMPION_VIDEOS[activeChamp.id].en);
                  if (!showArVid && !showEnVid) return null;
                  return (
                    <div className={`grid gap-5 ${showArVid && showEnVid ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-2xl'}`}>
                      {showArVid && (
                        <LazyYouTubePlayer key={`${activeChamp.id}-ar`} videoId={CHAMPION_VIDEOS[activeChamp.id].ar!.videoId} title={CHAMPION_VIDEOS[activeChamp.id].ar!.titleAr} badgeText="شرح عربي" accentColor={accent} lang={lang} />
                      )}
                      {showEnVid && (
                        <LazyYouTubePlayer key={`${activeChamp.id}-en`} videoId={CHAMPION_VIDEOS[activeChamp.id].en!.videoId} title={lang !== 'en' ? CHAMPION_VIDEOS[activeChamp.id].en!.titleAr : CHAMPION_VIDEOS[activeChamp.id].en!.titleEn} badgeText={lang !== 'en' ? 'شرح إنجليزي' : 'English guide'} accentColor="#0284c7" lang={lang} />
                      )}
                    </div>
                  );
                })()}
              </section>
            </>
          )}

          {/* TAB 2: CHAMPION LORE (lazy-loaded so guide pages stay fast on mobile) */}
          {champViewTab === 'lore' && (
            <Suspense
              fallback={
                <div className="riot-panel p-8 flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <Loader2 className="w-4 h-4 animate-spin" style={{ color: accentText }} />
                  <span>{lang !== 'en' ? 'جاري تحميل القصة...' : 'Loading lore...'}</span>
                </div>
              }
            >
              <ChampionLoreTab
                activeChamp={activeChamp}
                allChampions={allChampions}
                champDetail={champDetail}
                loadingDetail={loadingDetail}
                accentText={accentText}
                lang={lang}
                onOpenChampById={openChampById}
              />
            </Suspense>
          )}

        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap py-8 space-y-6">
      {/* Header + Sub-Nav */}
      <div className="flex flex-col gap-4">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark brand={game} className={game === 'wild-rift' ? 'w-11 h-8 shrink-0' : 'w-8 h-8 shrink-0'} />
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight" dir="ltr">
              {game === 'wild-rift' ? 'Wild Rift' : 'LoL PC'}
            </h1>
            {!loadingChampions && filteredChampions.length > 0 && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-md border" style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
                {filteredChampions.length}
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2.5 mt-3 text-xs sm:text-sm font-extrabold">
            <button
              type="button"
              onClick={() => {
                navigateRoute(`/esports/tournaments/${game}`);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md cursor-pointer transition-opacity hover:opacity-85"
              style={{
                backgroundColor: `${accent}1a`,
                color: accentText,
              }}
            >
              <HorusTournamentsIcon className="w-4 h-4 shrink-0" />
              <span>
                {lang !== 'en'
                  ? `بطولات وفرق ${game === 'wild-rift' ? 'وايلد ريفت' : 'LoL PC'}`
                  : `${game === 'wild-rift' ? 'Wild Rift' : 'LoL PC'} Esports`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                navigateRoute(`/streamers/${game}`);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md cursor-pointer transition-colors hover:bg-white/[0.06]"
              style={{
                color: 'var(--text-primary)',
              }}
            >
              <HorusCreatorsIcon className="w-4 h-4 shrink-0" />
              <span>
                {lang !== 'en'
                  ? `صناع محتوى ${game === 'wild-rift' ? 'وايلد ريفت' : 'LoL PC'}`
                  : `${game === 'wild-rift' ? 'Wild Rift' : 'LoL PC'} Creators`}
              </span>
            </button>
          </div>
        </div>

        <DragScrollRow className="flex items-center gap-4 sm:gap-5 border-b w-full" style={{ borderColor: 'var(--border-subtle)' }}>
          {[
            { id: 'all', ar: loadingChampions || filteredChampions.length === 0 ? 'الأبطال' : `الأبطال (${filteredChampions.length})`, en: loadingChampions || filteredChampions.length === 0 ? 'Champions' : `Champions (${filteredChampions.length})`, icon: <BookOpen className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'builds', ar: t3(lang, `التجهيزات (${curatedBuilds.length})`, `البيلدات (${curatedBuilds.length})`, `Meta (${curatedBuilds.length})`), en: `Meta (${curatedBuilds.length})`, icon: <Swords className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'runes', ar: 'الرونز', en: 'Runes', icon: <Gem className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'items', ar: 'الأدوات', en: 'All Items', icon: <Package className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'spells', ar: 'التعاويذ', en: 'Spells', icon: <Zap className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'tricks', ar: t3(lang, `حيل ونصائح (${gameTricks.length})`, `تريكات ونصايح (${gameTricks.length})`, `Tricks (${gameTricks.length})`), en: `Tricks (${gameTricks.length})`, icon: <Lightbulb className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'patches', ar: 'التحديثات', en: 'Patches', icon: <History className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'modes', ar: 'الأنماط', en: 'Modes', icon: <Sparkles className="w-3.5 h-3.5 shrink-0" /> },
          ].map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSubTab(tab.id as typeof subTab)}
                className="pb-2.5 text-xs font-extrabold tracking-wide flex items-center gap-1.5 whitespace-nowrap cursor-pointer border-b-2 transition-colors hover:text-[var(--text-primary)]"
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
        </DragScrollRow>
      </div>

      {/* TAB 1: RIOT UNIVERSE POSTER GRID */}
      {subTab === 'all' && (
        <div className="space-y-5">
          {/* League Client Style Search + Sort + Role Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                style={{ color: 'var(--text-secondary)' }}
              />
              <input
                type="text"
                value={localChampSearch}
                onChange={(e) => setLocalChampSearch(e.target.value)}
                aria-label={t3(lang, 'ابحث عن بطل بالاسم أو اللقب', 'دوّر على بطل بالاسم أو اللقب', 'Search champion by name or title')}
                placeholder={t3(lang, 'ابحث عن بطل بالاسم أو اللقب...', 'دوّر على بطل بالاسم أو اللقب...', 'Search champion by name or title...')}
                className="w-full h-9 ps-10 pe-3 rounded-md border text-[13px] outline-none transition-colors"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              />
            </div>

            <SortDropdown
              value={champSort}
              onChange={setChampSort}
              label={lang !== 'en' ? 'ترتيب حسب:' : 'Sort by:'}
              accent={accent}
              options={[
                { value: 'newest', label: lang !== 'en' ? 'الأحدث إصداراً' : 'Newest Release' },
                ...(game === 'wild-rift'
                  ? [{ value: 'winrate' as const, label: lang !== 'en' ? 'الأعلى نسبة فوز (WR%)' : 'Highest Win Rate' }]
                  : []),
                { value: 'az', label: lang !== 'en' ? 'الاسم (A - Z)' : 'Name (A - Z)' },
                { value: 'za', label: lang !== 'en' ? 'الاسم (Z - A)' : 'Name (Z - A)' },
                { value: 'difficulty', label: lang !== 'en' ? 'الأعلى صعوبة' : 'Highest Difficulty' },
                { value: 'attack', label: lang !== 'en' ? 'الأقوى هجومياً' : 'Highest Attack' },
              ]}
            />
          </div>

          <DragScrollRow
            className="flex items-center gap-4 sm:gap-5 border-b"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {roles.map((r) => {
              const active = roleFilter === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setRoleFilter(r.id)}
                  className="pb-2 text-xs font-extrabold uppercase tracking-wider whitespace-nowrap cursor-pointer border-b-2 transition-colors hover:text-[var(--text-primary)] inline-flex items-center gap-1.5"
                  style={{
                    borderColor: active ? accent : 'transparent',
                    color: active ? accentText : 'var(--text-secondary)',
                  }}
                >
                  {ROLE_CLASS_ICON_MAP[r.id] && (
                    <img
                      src={ROLE_CLASS_ICON_MAP[r.id]}
                      alt=""
                      width={14}
                      height={14}
                      aria-hidden="true"
                      className="w-3.5 h-3.5 object-contain shrink-0 role-class-icon"
                    />
                  )}
                  <span>{lang !== 'en' ? r.labelAr : r.labelEn}</span>
                </button>
              );
            })}
          </DragScrollRow>

          {loadingChampions ? (
            <div className="py-20 flex flex-col items-center justify-center gap-3" style={{ color: 'var(--text-secondary)' }}>
              <Loader2 className="w-7 h-7 animate-spin" style={{ color: accentText }} />
              <span className="text-sm">{lang !== 'en' ? 'جاري تحميل الأبطال من Riot...' : 'Loading champions from Riot...'}</span>
            </div>
          ) : filteredChampions.length === 0 ? (
            <div className="py-20 text-center space-y-2" style={{ color: 'var(--text-secondary)' }}>
              <div className="text-base font-bold">
                {lang !== 'en' ? 'لا يوجد أبطال مطابقون لهذا البحث' : 'No champions match your search'}
              </div>
              <div className="text-xs">
                {lang !== 'en' ? 'جرب تبحث بالاسم العربي أو الإنجليزي' : 'Try searching by English or Arabic name'}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 sm:gap-4">
              {filteredChampions.map((champ) => {
                return (
                  <div
                    key={champ.id}
                    className="group relative pb-3 border-b transition-colors"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <a
                      href={`/${game}/all/${champ.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openChampion(champ, 'all');
                      }}
                      className="block text-start cursor-pointer space-y-2.5"
                    >
                      <div
                        className="relative w-full overflow-hidden rounded-lg aspect-[4/5]"
                        style={{ backgroundColor: 'var(--bg-elevated)' }}
                      >
                        <img
                          src={
                            game === 'wild-rift'
                              ? getWildRiftOfficialImage(champ.id) || getDDragonLoadingPortrait(champ.id, 0)
                              : getDDragonLoadingPortrait(champ.id, 0)
                          }
                          alt={champ.name}
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            const remote = getDDragonLoadingPortraitRemote(champ.id, 0);
                            const sq = getDDragonChampSquare(liveVersion, champ.id);
                            if (!e.currentTarget.src.endsWith(remote.slice(-24))) {
                              e.currentTarget.src = remote;
                            } else if (e.currentTarget.src !== sq) {
                              e.currentTarget.src = sq;
                            }
                          }}
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                      <div className="px-0.5 space-y-0.5">
                        <div className="font-bold text-xs sm:text-sm leading-tight truncate" style={{ color: 'var(--text-primary)' }}>
                          {champ.name}
                        </div>
                        <div className="text-[10px] sm:text-xs flex items-center gap-1 flex-wrap leading-tight" style={{ color: 'var(--text-secondary)' }}>
                          {champ.tags[0] && ROLE_CLASS_ICON_MAP[champ.tags[0]] && (
                            <img
                              src={ROLE_CLASS_ICON_MAP[champ.tags[0]]}
                              alt=""
                              width={14}
                              height={14}
                              loading="lazy"
                              decoding="async"
                              aria-hidden="true"
                              className="w-3.5 h-3.5 object-contain shrink-0 role-class-icon"
                            />
                          )}
                          <span>{lang !== 'en' ? roleLabelMap[champ.tags[0]] || champ.tags[0] : champ.tags[0]}</span>
                          {game === 'wild-rift' && liveStatsMap[champ.id] && (
                            <>
                              <span>•</span>
                              <bdi dir="ltr" className="font-display font-semibold">
                                {liveStatsMap[champ.id].winRate.toFixed(1)}%
                              </bdi>
                            </>
                          )}
                        </div>
                      </div>
                    </a>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CURATED BUILDS (Standalone Build Cards + Detail Modal) */}
      {subTab === 'builds' && (() => {
        const filteredBuildCards = curatedBuilds.filter((b) => {
          if (buildLaneFilter !== 'all' && b.lane !== buildLaneFilter) return false;
          if (q && !b.champion.toLowerCase().includes(q) && !b.titleAr.toLowerCase().includes(q) && !b.titleEn.toLowerCase().includes(q)) {
            return false;
          }
          return true;
        });

        return (
          <div className="space-y-6">
            <MetaAndCompsSection
              game={game}
              lang={lang}
              liveVersion={liveVersion}
              accent={accent}
              accentText={accentText}
              onSelectChampion={(champId) => {
                const found = allChampions.find(
                  (c) => c.id.toLowerCase() === champId.toLowerCase() || c.name.toLowerCase() === champId.toLowerCase()
                );
                if (found) openChampion(found, 'builds');
              }}
            />

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', ar: 'كل المسارات', en: 'All Lanes' },
                { id: 'top', ar: game === 'wild-rift' ? 'بارون / توب' : 'Top', en: 'Top' },
                { id: 'jungle', ar: 'جانجل', en: 'Jungle' },
                { id: 'mid', ar: 'ميد', en: 'Mid' },
                { id: 'adc', ar: game === 'wild-rift' ? 'دراجون / ADC' : 'ADC', en: 'ADC' },
                { id: 'support', ar: 'سبورت', en: 'Support' },
              ].map((ln) => (
                <button
                  key={ln.id}
                  onClick={() => setBuildLaneFilter(ln.id)}
                  className="px-3.5 py-1.5 min-h-11 inline-flex items-center justify-center rounded-md text-xs font-bold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: buildLaneFilter === ln.id ? accent : 'var(--bg-muted)',
                    color: buildLaneFilter === ln.id ? '#06080d' : 'var(--text-secondary)',
                  }}
                >
                  {lang !== 'en' ? ln.ar : ln.en}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredBuildCards.map((b) => {
                return (
                  <div key={b.id} className="riot-card h-full overflow-hidden flex flex-col justify-between">
                    <div>
                      <div
                        onClick={() => {
                          const found = allChampions.find((c) => c.id.toLowerCase() === b.championKey.toLowerCase());
                          if (found) {
                            openChampion(found, 'builds');
                          } else {
                            setSelectedBuildCard(b);
                          }
                        }}
                        className="relative h-36 overflow-hidden cursor-pointer group"
                      >
                        <img loading="lazy" decoding="async"
                          src={getDDragonSplash(b.championKey, 0)}
                          alt={b.champion}
                          className="w-full h-full object-cover object-[60%_20%] opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                        <div className="absolute bottom-3 start-4 end-4 flex items-end justify-between">
                          <div className="flex items-center gap-3">
                            <img loading="lazy" decoding="async"
                              src={getDDragonChampSquare(liveVersion, b.championKey)}
                              alt={b.champion}
                              className="w-11 h-11 rounded-xl border object-cover object-top"
                              style={{ borderColor: accent }}
                            />
                            <div>
                              <div className="font-extrabold text-base text-[#f0e6d2]">{b.champion}</div>
                              <div className="text-[11px] uppercase" style={{ color: accentText }}>
                                {lang !== 'en' ? `${laneArLabel(b.lane)} • نسبة الفوز ${b.winRate}` : `${b.lane} • ${b.winRate} WR`}
                              </div>
                            </div>
                          </div>
                          <span
                            className="px-2.5 py-0.5 rounded-md text-xs font-display font-bold border bg-black/85"
                            style={{ borderColor: `${accent}80`, color: accentText }}
                          >
                            {b.tier}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 space-y-3">
                        <div className="text-xs leading-4 font-bold line-clamp-2 min-h-8">{lang !== 'en' ? b.titleAr : b.titleEn}</div>
                        <div className="flex items-center gap-1.5 flex-wrap" onClick={(e) => e.stopPropagation()}>
                          {b.coreItems.map((item, i) => {
                            const src = getItemIcon(item.itemId);
                            return src ? (
                              <ItemTooltip
                                key={i}
                                game={game}
                                itemId={item.itemId}
                                name={item.name}
                                nameAr={item.nameAr}
                                itemData={game === 'lol-pc' && item.itemId ? allItems[item.itemId] : undefined}
                                wrItemData={game === 'wild-rift' && item.itemId ? WILD_RIFT_ITEMS_DB[item.itemId] : undefined}
                                lang={lang}
                              >
                                <img loading="lazy" decoding="async"
                                  src={src}
                                  alt={item.name}
                                  className="w-9 h-9 rounded-lg border border-[var(--brand-gold)]/30 hover:border-[var(--brand-gold)] cursor-help"
                                />
                              </ItemTooltip>
                            ) : null;
                          })}
                        </div>
                        <div className="flex items-center justify-between text-xs pt-1">
                          <span className="font-semibold" style={{ color: accentText }}>{lang !== 'en' ? getRuneNameAr(b.runes.keystone) : b.runes.keystone}</span>
                          <div className="flex gap-1">
                            {b.spells.map((sp) => {
                              const spellName = lang !== 'en' ? SUMMONER_SPELLS_INFO[sp.spellKey]?.nameAr || sp.name : sp.name;
                              return (
                                <img loading="lazy" decoding="async" key={sp.spellKey} src={getSpellIcon(sp.spellKey, liveVersion, game)} alt={spellName} title={spellName} className="w-6 h-6 rounded border border-white/10" />
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 py-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
                      <button
                        onClick={() => setSelectedBuildCard(b)}
                        className="text-xs font-extrabold hover:underline cursor-pointer"
                        style={{ color: accentText }}
                      >
                        {lang !== 'en' ? 'عرض تفاصيل البيلد ←' : 'View Build Details →'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Standalone Build Detail Modal */}
            {selectedBuildCard && (
              <div
                className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setSelectedBuildCard(null)}
              >
                <div
                  className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 space-y-5 shadow-2xl border"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="flex items-center gap-3">
                      <img loading="lazy" decoding="async"
                        src={getDDragonChampSquare(liveVersion, selectedBuildCard.championKey)}
                        alt={selectedBuildCard.champion}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <h3 className="text-lg font-black">{selectedBuildCard.champion} — {lang !== 'en' ? selectedBuildCard.titleAr : selectedBuildCard.titleEn}</h3>
                        <div className="text-xs font-bold" style={{ color: accentText }}>
                          {lang !== 'en'
                            ? `${laneArLabel(selectedBuildCard.lane)} • تصنيف ${selectedBuildCard.tier} • نسبة الفوز ${selectedBuildCard.winRate}`
                            : `${selectedBuildCard.lane.toUpperCase()} • ${selectedBuildCard.tier} Tier • ${selectedBuildCard.winRate} WR`}
                        </div>
                      </div>
                    </div>
                    <button onClick={() => setSelectedBuildCard(null)} className="p-1 cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Core Items */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: accentText }}>
                      {lang !== 'en' ? 'الأدوات الأساسية:' : 'Core Build Items:'}
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {selectedBuildCard.coreItems.map((it, idx) => (
                        <ItemTooltip
                          key={idx}
                          game={game}
                          itemId={it.itemId}
                          name={it.name}
                          nameAr={it.nameAr}
                          itemData={game === 'lol-pc' && it.itemId ? allItems[it.itemId] : undefined}
                          wrItemData={game === 'wild-rift' && it.itemId ? WILD_RIFT_ITEMS_DB[it.itemId] : undefined}
                          lang={lang}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedBuildCard(null);
                              openItemInItemsPage(it.name, it.itemId);
                            }}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl border cursor-pointer hover:border-[var(--brand-gold)]"
                            style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}
                          >
                            {getItemIcon(it.itemId) && <img loading="lazy" decoding="async" src={getItemIcon(it.itemId)!} alt={it.name} className="w-9 h-9 rounded-lg" />}
                            <span className="text-xs font-bold">{lang !== 'en' ? it.nameAr : it.name}</span>
                          </button>
                        </ItemTooltip>
                      ))}
                    </div>
                  </div>

                  {/* Runes, Spells & Skill Order */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl" style={{ backgroundColor: 'var(--bg-muted)' }}>
                    <div className="space-y-2">
                      <div className="text-[11px] font-bold" style={{ color: 'var(--text-secondary)' }}>
                        {lang !== 'en' ? 'الرونز الأساسية:' : 'Primary Runes:'}
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {[selectedBuildCard.runes.keystone, ...selectedBuildCard.runes.primaryRunes].map((runeName, idx) => {
                          const icon = getRuneIcon(runeName);
                          const label = lang !== 'en' ? getRuneNameAr(runeName) : runeName;
                          return (
                            <span
                              key={`${runeName}-${idx}`}
                              title={label}
                              className="inline-flex items-center gap-1.5 rounded-lg border"
                              style={{
                                padding: idx === 0 ? '6px 8px' : '4px 6px',
                                borderColor: idx === 0 ? 'rgba(205,174,110,0.55)' : 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-surface)',
                              }}
                            >
                              {icon ? (
                                <img
                                  loading="lazy"
                                  decoding="async"
                                  src={icon}
                                  alt=""
                                  className={idx === 0 ? 'w-6 h-6' : 'w-5 h-5'}
                                  style={{ borderRadius: 6 }}
                                />
                              ) : null}
                              <span className={`font-bold ${idx === 0 ? 'text-[11px]' : 'text-[10px]'}`} style={{ color: 'var(--text-primary)' }}>
                                {label}
                              </span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-bold" style={{ color: 'var(--text-secondary)' }}>
                        {lang !== 'en' ? 'أولوية المهارات:' : 'Skill Priority:'}
                      </div>
                      {renderSkillPriorityIcons(
                        selectedBuildCard.skillPriority,
                        buildAbilitiesForChamp(selectedBuildDetail, selectedBuildCard.championKey, liveVersion, game, lang)
                      )}
                      <div className="flex items-center gap-2 pt-1">
                        {selectedBuildCard.spells.map((sp) => {
                          const spellName = lang !== 'en' ? SUMMONER_SPELLS_INFO[sp.spellKey]?.nameAr || sp.name : sp.name;
                          return (
                            <span key={sp.spellKey} className="inline-flex items-center gap-1 text-[11px] font-bold">
                              <img loading="lazy" decoding="async" src={getSpellIcon(sp.spellKey, liveVersion, game)} alt={spellName} className="w-5 h-5 rounded" />
                              <span>{spellName}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Tips */}
                  {(lang !== 'en' ? selectedBuildCard.tipsAr : selectedBuildCard.tipsEn).length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-extrabold text-emerald-400">
                        {lang !== 'en' ? 'نصائح اللعب بهذا البناء:' : 'Build Gameplay Tips:'}
                      </div>
                      <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {(lang !== 'en' ? selectedBuildCard.tipsAr : selectedBuildCard.tipsEn).map((tip, idx) => (
                          <li key={idx}>• {renderTextWithChampLinks(simplifyChampionTip(tip, lang))}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
                    <button
                      type="button"
                      onClick={() => {
                        const found = allChampions.find((c) => c.id.toLowerCase() === selectedBuildCard.championKey.toLowerCase());
                        setSelectedBuildCard(null);
                        if (found) openChampion(found, 'builds');
                      }}
                      className="px-4 py-2 rounded-md text-xs font-extrabold cursor-pointer"
                      style={{ backgroundColor: accent, color: '#06080d' }}
                    >
                      {lang !== 'en' ? `فتح صفحة ${selectedBuildCard.champion} الكاملة` : `Open ${selectedBuildCard.champion} Full Page`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedBuildCard(null)}
                      className="px-4 py-2 rounded-md text-xs font-bold cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-muted)' }}
                    >
                      {lang !== 'en' ? 'إغلاق' : 'Close'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* TAB 3: FULL ITEMS ENCYCLOPEDIA (Square Grid + Detail Modal) */}
      {subTab === 'items' && (
        <Suspense
          fallback={
            <div className="py-16 flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{lang !== 'en' ? 'جاري تحميل الأدوات...' : 'Loading items...'}</span>
            </div>
          }
        >
          <ItemsEncyclopediaTab
            game={game}
            lang={lang}
            liveVersion={liveVersion}
            allItems={allItems}
            searchQuery={searchQuery}
            accent={accent}
            onNavigateItem={(slug) => {
              if (slug) {
                navigateRoute(`/items/${game}/${encodeURIComponent(slug)}`);
              } else {
                navigateRoute(`/items/${game}`);
              }
            }}
          />
        </Suspense>
      )}

      {/* TAB 3A: STANDALONE RUNES ENCYCLOPEDIA */}
      {subTab === 'runes' && (
        <RuneTreeBrowser
          lang={lang}
          accent={accent}
          accentText={accentText}
          game={game === 'wild-rift' ? 'wild-rift' : 'lol-pc'}
          allChampions={allChampions}
        />
      )}

      {/* TAB 3B: SUMMONER SPELLS ENCYCLOPEDIA */}
      {subTab === 'spells' && (
        <div className="space-y-6">
          <div className="text-xs sm:text-sm font-bold" style={{ color: 'var(--text-secondary)' }}>
            {game === 'wild-rift'
              ? lang !== 'en'
                ? 'جميع التعاويذ الأساسية مع الشرح واستخدامها في وايلد ريفت'
                : 'All core Summoner Spells with descriptions and usage in Wild Rift'
              : lang !== 'en'
                ? 'جميع التعاويذ الأساسية مع فترة التبريد والشرح'
                : 'All core Summoner Spells with cooldowns and descriptions'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 items-stretch">
            {allSpells
              .filter((sp) => Boolean(SUMMONER_SPELLS_INFO[sp.id]))
              .map((sp) => {
                const info = SUMMONER_SPELLS_INFO[sp.id];
                return (
                  <div key={sp.id} className="riot-card p-3 flex items-start gap-2.5">
                    <img
                      src={getSpellIcon(sp.id, liveVersion, game)}
                      alt={lang !== 'en' && info ? info.nameAr : sp.name}
                      loading="lazy"
                      decoding="async"
                      width={40}
                      height={40}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="w-10 h-10 rounded-sm shrink-0 border"
                      style={{ borderColor: 'rgba(205, 174, 110, 0.28)' }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-extrabold text-[13px] leading-snug truncate">
                          {lang !== 'en' && info ? info.nameAr : sp.name}
                        </div>
                        {game !== 'wild-rift' && (
                          <span
                            className="text-[10px] leading-none font-display font-bold px-1.5 py-0.5 rounded-sm border whitespace-nowrap shrink-0"
                            style={{
                              color: 'var(--brand-gold)',
                              borderColor: 'rgba(205, 174, 110, 0.28)',
                              backgroundColor: 'rgba(205, 174, 110, 0.08)',
                            }}
                          >
                            {lang !== 'en' ? `${sp.cooldownBurn}ث` : `${sp.cooldownBurn}s`}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] leading-relaxed line-clamp-2 mt-1" style={{ color: 'var(--text-secondary)' }}>
                        {lang !== 'en' && info ? info.descAr : stripHtml(sp.description)}
                      </p>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* TAB 4: TRICKS */}
      {subTab === 'tricks' && (() => {
        const isPcControl = (t: TrickEntry) => t.categoryEn.startsWith('PC ');
        const isMechanics = (t: TrickEntry) =>
          !isPcControl(t) && ['Game Mechanics', 'Counter Building', 'Itemization'].includes(t.categoryEn);
        const isMacro = (t: TrickEntry) =>
          !isPcControl(t) &&
          !isMechanics(t) &&
          (['Wave Management', 'Jungle', 'Vision', 'Macro', 'Support'].some((k) => t.categoryEn.includes(k)) ||
            t.subject === 'General / Macro');
        const activeTricksFilter = game === 'lol-pc' || tricksFilter !== 'pc' ? tricksFilter : 'all';
        const filteredTricks = gameTricks.filter((t) => {
          const catMatch =
            activeTricksFilter === 'all'
              ? true
              : activeTricksFilter === 'pc'
              ? isPcControl(t)
              : activeTricksFilter === 'mechanics'
              ? isMechanics(t)
              : activeTricksFilter === 'macro'
              ? isMacro(t)
              : !isMechanics(t) && !isMacro(t) && !isPcControl(t);
          if (!catMatch) return false;
          if (tricksDiffFilter === 'basic') return t.difficultyEn === 'Basic';
          if (tricksDiffFilter === 'intermediate') return t.difficultyEn === 'Intermediate';
          if (tricksDiffFilter === 'pro') return t.difficultyEn === 'Pro';
          return true;
        });
        const pcControlCount = gameTricks.filter(isPcControl).length;

        const diffBadgeColor = (d: string) =>
          d === 'Basic' ? 'var(--stat-hp)' : d === 'Pro' ? 'var(--stat-crit)' : 'var(--gold-text)';

        return (
          <div className="space-y-4">
            {/* Clean Category + Difficulty Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'all' as const, ar: `الكل (${gameTricks.length})`, en: `All (${gameTricks.length})` },
                  { id: 'mechanics' as const, ar: 'ميكانيكس الضرر والأدوات', en: 'Mechanics & Counter Items' },
                  { id: 'macro' as const, ar: 'إدارة اللين والرؤية', en: 'Wave, Vision & Macro' },
                  ...(game === 'lol-pc'
                    ? [
                        {
                          id: 'pc' as const,
                          ar: `🖱️ ماوس وإعدادات البي سي (${pcControlCount})`,
                          en: `🖱️ Mouse & PC Settings (${pcControlCount})`,
                        },
                      ]
                    : []),
                  { id: 'champions' as const, ar: 'تريكات الأبطال', en: 'Champion Tips' },
                ].map((pill) => {
                  const active = activeTricksFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setTricksFilter(pill.id)}
                      className="px-3.5 py-1.5 min-h-11 inline-flex items-center justify-center rounded-md text-xs font-extrabold border transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? `${accent}22` : 'var(--bg-surface)',
                        borderColor: active ? accent : 'var(--border-subtle)',
                        color: active ? accentText : 'var(--text-secondary)',
                      }}
                    >
                      {lang !== 'en' ? pill.ar : pill.en}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all' as const, ar: 'كل المستويات', en: 'All Levels', color: accentText },
                  { id: 'basic' as const, ar: 'أساسي', en: 'Basic', color: 'var(--stat-hp)' },
                  { id: 'intermediate' as const, ar: 'متوسط', en: 'Intermediate', color: 'var(--gold-text)' },
                  { id: 'pro' as const, ar: 'احترافي', en: 'Pro', color: 'var(--stat-crit)' },
                ].map((lvl) => {
                  const active = tricksDiffFilter === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setTricksDiffFilter(lvl.id)}
                      className="px-2.5 py-1 min-h-11 inline-flex items-center justify-center rounded-lg text-[11px] font-bold border transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? `${lvl.color}18` : 'var(--bg-surface)',
                        borderColor: active ? lvl.color : 'var(--border-subtle)',
                        color: active ? lvl.color : 'var(--text-secondary)',
                      }}
                    >
                      {lang !== 'en' ? lvl.ar : lvl.en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
              {filteredTricks.map((t) => {
                const subjKey = t.subject.replace(/[^a-zA-Z]/g, '');
                const champVid = CHAMPION_VIDEOS[subjKey];
                const videoEntry = (lang !== 'en' ? champVid?.ar : champVid?.en) || champVid?.ar || champVid?.en;
                return (
                  <article
                    key={t.id}
                    className="relative overflow-hidden rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors hover:border-[var(--border-strong)]"
                    style={{
                      background: 'linear-gradient(160deg, var(--bg-elevated) 0%, var(--bg-surface) 70%)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-6 top-0 h-[2px] rounded-full opacity-80"
                      style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
                    />
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        <span className="font-bold tracking-wide" style={{ color: accentText }}>
                          {t.subject === 'General / Macro'
                            ? (lang !== 'en' ? t.categoryAr : t.categoryEn)
                            : t.subject}
                        </span>
                        <span
                          className="text-[11px] font-bold px-2 py-0.5 rounded-md"
                          style={{
                            color: diffBadgeColor(t.difficultyEn),
                            backgroundColor: `${diffBadgeColor(t.difficultyEn)}14`,
                          }}
                        >
                          {lang !== 'en' ? t.difficulty : t.difficultyEn}
                        </span>
                      </div>

                      <h2 className="text-base sm:text-lg font-extrabold leading-snug" style={{ color: 'var(--text-primary)' }}>
                        {lang !== 'en' ? t.titleAr : t.titleEn}
                      </h2>

                      <ul className="space-y-2.5 text-sm sm:text-[15px] leading-8" style={{ color: 'var(--text-secondary)' }}>
                        {(lang !== 'en' ? t.stepsAr : t.stepsEn).map((st, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start">
                            <span className="mt-3 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                            <span className="min-w-0 flex-1" style={{ color: 'var(--text-primary)' }}>
                              {renderTextWithChampLinks(st, t)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <div
                        className="rounded-xl px-3.5 py-2.5 text-[13px] sm:text-sm leading-7 border"
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <span className="font-bold" style={{ color: 'var(--gold-text)' }}>
                          {lang !== 'en' ? 'الخلاصة: ' : 'Summary: '}
                        </span>
                        <span style={{ color: 'var(--text-primary)' }}>
                          {renderTextWithChampLinks(lang !== 'en' ? t.proNoteAr : t.proNoteEn, t)}
                        </span>
                      </div>
                      {videoEntry && (
                        <a
                          href={`https://www.youtube.com/watch?v=${videoEntry.videoId}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                          style={{ color: 'var(--stat-crit)' }}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{lang !== 'en' ? videoEntry.titleAr : videoEntry.titleEn}</span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* TAB 4: PATCHES */}
      {subTab === 'patches' && (
        <div className="space-y-5">
          {gamePatches.map((p) => {
            const hasStructured = Boolean(
              (p.champions && p.champions.length > 0) ||
                (p.items && p.items.length > 0) ||
                (p.highlights && p.highlights.length > 0)
            );
            const allEntries = [...(p.champions || []), ...(p.items || [])];
            const buffCount = allEntries.filter((e) => e.kind === 'buff').length;
            const nerfCount = allEntries.filter((e) => e.kind === 'nerf').length;
            const adjustCount = allEntries.filter((e) => e.kind === 'adjust').length;
            const visibleChamps = (p.champions || []).filter(
              (c) => patchKindFilter === 'all' || c.kind === patchKindFilter
            );
            const visibleItems = (p.items || []).filter(
              (it) => patchKindFilter === 'all' || it.kind === patchKindFilter
            );
            const kindMeta = (kind: 'buff' | 'nerf' | 'adjust') =>
              kind === 'buff'
                ? {
                    label: lang !== 'en' ? '↑ باف' : '↑ Buff',
                    border: 'rgba(16, 185, 129, 0.32)',
                    bg: 'rgba(16, 185, 129, 0.08)',
                    text: '#34d399',
                  }
                : kind === 'nerf'
                  ? {
                      label: lang !== 'en' ? '↓ نيرف' : '↓ Nerf',
                      border: 'rgba(244, 63, 94, 0.32)',
                      bg: 'rgba(244, 63, 94, 0.08)',
                      text: '#fb7185',
                    }
                  : {
                      label: lang !== 'en' ? '⇄ تعديل' : '⇄ Adjust',
                      border: 'rgba(217, 168, 78, 0.35)',
                      bg: 'rgba(217, 168, 78, 0.08)',
                      text: 'var(--amber-text)',
                    };
            const resolveChampImg = (id?: string) => {
              if (!id) return null;
              if (game === 'wild-rift') {
                return getWildRiftOfficialImage(id) || getChampIcon(id);
              }
              return getChampIcon(id);
            };
            const openPatchChamp = (id?: string) => {
              if (!id) return;
              const hit = allChampions.find((c) => c.id.toLowerCase() === id.toLowerCase());
              if (hit) {
                setChampReturnTab('all');
                setActiveChamp(hit);
                window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
              } else {
                navigateRoute(`/${game}/all/${encodeURIComponent(id)}`);
              }
            };

            return (
              <article key={p.id} className="riot-card p-5 sm:p-6 space-y-5">
                {/* Header */}
                <div className="space-y-3 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="px-3 py-0.5 text-xs font-extrabold border rounded"
                        style={{ borderColor: accent, color: accentText }}
                      >
                        {patchLabel(p.patch)}
                      </span>
                      <span className="text-sm font-bold">{lang !== 'en' ? p.seasonAr : p.seasonEn}</span>
                    </div>
                    <span className="text-xs flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                      <Calendar className="w-3.5 h-3.5" />
                      {patchDateLabel(p.date, lang)}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                    {lang !== 'en' ? p.headlineAr : p.headlineEn}
                  </h3>
                  {hasStructured && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                        {buffCount > 0 && (
                          <span className="px-2.5 py-1 rounded border" style={{ color: '#34d399', borderColor: 'rgba(16,185,129,0.32)', backgroundColor: 'rgba(16,185,129,0.08)' }}>
                            {lang !== 'en' ? `↑ ${buffCount} باف` : `↑ ${buffCount} Buff`}
                          </span>
                        )}
                        {adjustCount > 0 && (
                          <span className="px-2.5 py-1 rounded border" style={{ color: 'var(--amber-text)', borderColor: 'rgba(217,168,78,0.35)', backgroundColor: 'rgba(217,168,78,0.08)' }}>
                            {lang !== 'en' ? `⇄ ${adjustCount} تعديل` : `⇄ ${adjustCount} Adjust`}
                          </span>
                        )}
                        {nerfCount > 0 && (
                          <span className="px-2.5 py-1 rounded border" style={{ color: '#fb7185', borderColor: 'rgba(244,63,94,0.32)', backgroundColor: 'rgba(244,63,94,0.08)' }}>
                            {lang !== 'en' ? `↓ ${nerfCount} نيرف` : `↓ ${nerfCount} Nerf`}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        {([
                          { id: 'all', ar: 'الكل', en: 'All' },
                          { id: 'buff', ar: 'باف', en: 'Buff' },
                          { id: 'adjust', ar: 'تعديل', en: 'Adjust' },
                          { id: 'nerf', ar: 'نيرف', en: 'Nerf' },
                        ] as const).map((opt) => {
                          const active = patchKindFilter === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setPatchKindFilter(opt.id)}
                              className="px-2.5 py-1 rounded border font-bold cursor-pointer transition-colors"
                              style={{
                                borderColor: active ? 'var(--brand-gold)' : 'var(--border-subtle)',
                                backgroundColor: active ? 'rgba(217,168,78,0.16)' : 'transparent',
                                color: active ? 'var(--amber-text)' : 'var(--text-secondary)',
                              }}
                            >
                              {lang !== 'en' ? opt.ar : opt.en}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Optional Ranked / Season Alert */}
                {(p.bannerNoteAr || p.bannerNoteEn) && (
                  <div
                    className="flex items-start gap-2.5 px-4 py-3 rounded-lg border text-xs sm:text-sm font-semibold leading-relaxed"
                    style={{
                      borderColor: 'rgba(217, 168, 78, 0.35)',
                      backgroundColor: 'rgba(217, 168, 78, 0.08)',
                      color: 'var(--amber-text)',
                    }}
                  >
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{lang !== 'en' ? p.bannerNoteAr : p.bannerNoteEn}</span>
                  </div>
                )}

                {hasStructured ? (
                  <div className="space-y-5">
                    {/* Champions Grid */}
                    {visibleChamps.length > 0 && (
                      <section className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-extrabold">
                          <Swords className="w-4 h-4" style={{ color: accentText }} />
                          <span>{lang !== 'en' ? `تغييرات الأبطال (${visibleChamps.length})` : `Champion Changes (${visibleChamps.length})`}</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {visibleChamps.map((c) => {
                            const m = kindMeta(c.kind);
                            const img = resolveChampImg(c.champId);
                            return (
                              <button
                                key={`${p.id}-c-${c.name}`}
                                type="button"
                                onClick={() => openPatchChamp(c.champId)}
                                className="text-start flex items-start gap-3 p-3.5 rounded-lg border transition-colors hover:bg-white/[0.04] cursor-pointer"
                                style={{ borderColor: m.border, backgroundColor: 'var(--bg-muted)' }}
                              >
                                {img && (
                                  <img
                                    src={img}
                                    alt={c.name}
                                    width={48}
                                    height={48}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-12 h-12 rounded-lg object-cover shrink-0 border"
                                    style={{ borderColor: m.border }}
                                    onError={(e) => {
                                      const el = e.currentTarget;
                                      const fallback = c.champId ? getChampIcon(c.champId) : '';
                                      if (fallback && el.src !== fallback) el.src = fallback;
                                    }}
                                  />
                                )}
                                <div className="min-w-0 flex-1 space-y-1.5">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-extrabold text-sm" dir="ltr">
                                      {c.name}
                                    </span>
                                    <span
                                      className="px-2 py-0.5 rounded text-[10px] font-extrabold border shrink-0"
                                      style={{ color: m.text, borderColor: m.border, backgroundColor: m.bg }}
                                    >
                                      {m.label}
                                    </span>
                                  </div>
                                  <ul className="space-y-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {(lang !== 'en' ? c.detailsAr : c.detailsEn).map((line, i) => (
                                      <li key={i}>• {line}</li>
                                    ))}
                                  </ul>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    )}

                    {/* Items Grid */}
                    {visibleItems.length > 0 && (
                      <section className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-extrabold">
                          <Package className="w-4 h-4" style={{ color: 'var(--amber-text)' }} />
                          <span>{lang !== 'en' ? `تغييرات الأدوات (${visibleItems.length})` : `Item Changes (${visibleItems.length})`}</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {visibleItems.map((it) => {
                            const m = kindMeta(it.kind);
                            const img = it.itemId ? getItemIcon(it.itemId, liveVersion) : null;
                            return (
                              <a
                                key={`${p.id}-i-${it.name}`}
                                href={`/items/${game}/${encodeURIComponent(it.itemSlug || it.itemId || it.name)}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigateRoute(`/items/${game}/${encodeURIComponent(it.itemSlug || it.itemId || it.name)}`);
                                }}
                                className="flex items-start gap-3 p-3.5 rounded-lg border transition-colors hover:bg-white/[0.04] cursor-pointer"
                                style={{ borderColor: m.border, backgroundColor: 'var(--bg-muted)' }}
                              >
                                {img && (
                                  <img
                                    src={img}
                                    alt={it.name}
                                    width={44}
                                    height={44}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-11 h-11 rounded-lg object-cover shrink-0 border"
                                    style={{ borderColor: m.border }}
                                  />
                                )}
                                <div className="min-w-0 flex-1 space-y-1">
                                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                                    <span className="font-extrabold text-sm" dir="ltr">
                                      {it.name}
                                    </span>
                                    <span
                                      className="px-2 py-0.5 rounded text-[10px] font-extrabold border shrink-0"
                                      style={{ color: m.text, borderColor: m.border, backgroundColor: m.bg }}
                                    >
                                      {m.label}
                                    </span>
                                  </div>
                                  <div className="space-y-0.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {(lang !== 'en' ? it.detailsAr : it.detailsEn).map((line, i) => (
                                      <div key={i}>{line}</div>
                                    ))}
                                  </div>
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      </section>
                    )}

                    {/* Highlights / Skins / Modes */}
                    {p.highlights && p.highlights.length > 0 && patchKindFilter === 'all' && (
                      <section className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-extrabold">
                          <Sparkles className="w-4 h-4" style={{ color: accentText }} />
                          <span>{lang !== 'en' ? 'إضافات وأنظمة ومظاهر' : 'Modes, Systems & Skins'}</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {p.highlights.map((h, hi) => (
                            <div
                              key={`${p.id}-h-${hi}`}
                              className="p-3.5 rounded-lg border space-y-2"
                              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}
                            >
                              <div className="font-bold text-xs sm:text-sm" style={{ color: 'var(--text-primary)' }}>
                                {lang !== 'en' ? h.titleAr : h.titleEn}
                              </div>
                              {h.champIds && h.champIds.length > 0 && (
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {h.champIds.map((cid) => {
                                    const img = resolveChampImg(cid);
                                    return img ? (
                                      <img
                                        key={cid}
                                        src={img}
                                        alt={cid}
                                        title={cid}
                                        width={32}
                                        height={32}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-8 h-8 rounded-md object-cover border"
                                        style={{ borderColor: 'var(--border-subtle)' }}
                                      />
                                    ) : null;
                                  })}
                                </div>
                              )}
                              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {lang !== 'en' ? h.textAr : h.textEn}
                              </p>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {visibleChamps.length === 0 && visibleItems.length === 0 && (
                      <div className="text-xs text-center py-4" style={{ color: 'var(--text-secondary)' }}>
                        {lang !== 'en' ? 'لا توجد عناصر مطابقة لهذا التصنيف في هذا التحديث.' : 'No entries match this filter in this patch.'}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.05] space-y-1">
                      <div className="text-emerald-400 font-bold">{lang !== 'en' ? '+ إضافات:' : '+ Added:'}</div>
                      {(lang !== 'en' ? p.addedAr : p.addedEn).map((item, i) => (
                        <div key={i} style={{ color: 'var(--text-secondary)' }}>• {item}</div>
                      ))}
                    </div>
                    <div className="p-3.5 rounded-lg border border-rose-500/20 bg-rose-500/[0.05] space-y-1">
                      <div className="text-rose-400 font-bold">{lang !== 'en' ? '- تغييرات / إزالة:' : '- Removed / Changed:'}</div>
                      {(lang !== 'en' ? p.removedOrChangedAr : p.removedOrChangedEn).map((item, i) => (
                        <div key={i} style={{ color: 'var(--text-secondary)' }}>• {item}</div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
      {/* TAB 5: GAME MODES (ARENA & ARAM) */}
      {subTab === 'modes' && (
        <Suspense
          fallback={
            <div className="py-16 flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{lang !== 'en' ? 'جاري تحميل الأنماط...' : 'Loading modes...'}</span>
            </div>
          }
        >
          <ModesSection
            game={game === 'wild-rift' ? 'wild-rift' : 'lol-pc'}
            lang={lang}
            accent={accent}
            accentText={accentText}
            liveVersion={liveVersion}
            allItems={allItems}
            initialMode={modeRoute.mode}
            initialPart={modeRoute.part}
            initialCardSlug={modeRoute.cardSlug}
            onRouteChange={(nextMode, nextPart, cardSlug) => {
              setModeRoute({ mode: nextMode, part: nextPart, cardSlug });
              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            }}
          />
        </Suspense>
      )}
    </div>
  );
};

