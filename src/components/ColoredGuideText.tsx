import React from 'react';
import type { SimpleGuideEntry } from '../data/simpleItemsGuide';
import { getUniversalItemNote } from '../data/itemUniversalNotes';
import { getChampIcon } from '../data/cdn';
import { navigateRoute } from '../utils/navigation';
import { AbilityRefChip } from './AbilityRefChip';
import { colorizeSkillText } from '../utils/abilityExplainer';

const CHAMP_ID_ALIASES: Record<string, string> = {
  wukong: 'MonkeyKing',
  monkeyking: 'MonkeyKing',
  drmundo: 'DrMundo',
  jarvaniv: 'JarvanIV',
  ksante: 'KSante',
  kaisa: 'Kaisa',
  khazix: 'Khazix',
  kogmaw: 'KogMaw',
  leblanc: 'Leblanc',
  leesin: 'LeeSin',
  masteryi: 'MasterYi',
  missfortune: 'MissFortune',
  nunu: 'Nunu',
  nunuwillump: 'Nunu',
  reksai: 'RekSai',
  renata: 'Renata',
  renataglasc: 'Renata',
  tahmkench: 'TahmKench',
  twistedfate: 'TwistedFate',
  velkoz: 'Velkoz',
  xinzhao: 'XinZhao',
  aurelionsol: 'AurelionSol',
  belveth: 'Belveth',
  chogath: 'Chogath',
};

function champRouteId(displayName: string): string {
  const clean = displayName.replace(/[^a-zA-Z0-9]/g, '');
  return CHAMP_ID_ALIASES[clean.toLowerCase()] || clean;
}

// Maps the user's exact dark-mode hex colors to CSS custom properties / theme-safe
// values so both Dark Mode (exact hexes!) and Light Mode stay high-contrast.
const COLOR_TOKEN_MAP: Record<string, string> = {
  '#1db954': 'var(--guide-hp, #1db954)',
  '#ffffff': 'var(--guide-true, #ffffff)',
  '#ff7a3c': 'var(--guide-phys, #ff7a3c)',
  '#b45cff': 'var(--guide-magic, #b45cff)',
  '#7b9bff': 'var(--guide-ap, #7b9bff)',
  '#f2c14e': 'var(--guide-armor, #f2c14e)',
  '#2fd4c4': 'var(--guide-mr, #2fd4c4)',
  '#3b8bff': 'var(--guide-mana, #3b8bff)',
  '#7fd4ff': 'var(--guide-haste, #7fd4ff)',
  '#ffe14d': 'var(--guide-as, #ffe14d)',
  '#ff9f1c': 'var(--guide-crit, #ff9f1c)',
  '#ff4d6d': 'var(--guide-vamp, #ff4d6d)',
  '#c9d1d9': 'var(--guide-shield, #c9d1d9)',
  '#8be04e': 'var(--guide-ms, #8be04e)',
  '#ffd700': 'var(--guide-gold, #ffd700)',
  '#3ddc84': 'var(--guide-heal, #3ddc84)',
  '#c4b5fd': 'var(--guide-tenacity, #c4b5fd)',
};

const SPAN_RE = /<span\s+style="color:(#[0-9a-fA-F]{6})">([\s\S]*?)<\/span>/g;

/**
 * Safely renders color-coded `<span style="color:#xxxxxx">...</span>` markup
 * as pure React elements — zero dangerouslySetInnerHTML, XSS-safe, theme-aware.
 */
export const ColoredGuideText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  if (!text) return null;
  const nodes: React.ReactNode[] = [];
  let key = 0;
  // Plain text between coloured labels still carries numbers ("350 صحة"):
  // colour them too — a trailing number takes the following label's colour,
  // any other number takes its stat colour from its own clause.
  const pushPlain = (plain: string, nextColor: string | null, prevColor: string | null) => {
    if (!plain) return;
    const trailing = nextColor ? plain.match(/([+\-]?\d+(?:\.\d+)?%?)(\s*(?:من|في|على)?\s*)$/) : null;
    const head = trailing ? plain.slice(0, trailing.index) : plain;
    const segs = colorizeSkillText(head);
    for (let i = 0; i < segs.length; i++) {
      const seg = segs[i];
      if (seg.cls) {
        const isNum = /^[+\-]?\d+(?:\.\d+)?%?$/.test(seg.text.trim());
        const isPct = seg.text.trim().endsWith('%');
        const beforeText = i > 0 ? segs[i - 1].text : '';
        const afterText = i + 1 < segs.length ? segs[i + 1].text : '';
        const isDuration = /^\s*(?:ثوانٍ|ثواني|ثانية|وحدة|طبقات|ضربات|شحنات|علامات|مرات)/.test(afterText);
        const refersBack =
          isNum &&
          !isDuration &&
          prevColor &&
          (isPct || /(?:إلى ما دون|دون|أقل من|أكثر من|فوق|بنسبة|ويساوي|وتساوي|يساوي|تساوي|بمقدار|قدره|قدرها)\s*$/.test(beforeText)) &&
          seg.cls.includes('skill-neutral');
        nodes.push(
          refersBack ? (
            <bdi
              key={key++}
              dir="auto"
              className="font-bold"
              style={{ color: prevColor, unicodeBidi: 'isolate' }}
            >
              {seg.text}
            </bdi>
          ) : (
            <bdi key={key++} dir="auto" className={seg.cls} style={{ unicodeBidi: 'isolate' }}>
              {seg.text}
            </bdi>
          )
        );
      } else {
        nodes.push(<React.Fragment key={key++}>{seg.text}</React.Fragment>);
      }
    }
    if (trailing && nextColor) {
      nodes.push(
        <bdi
          key={key++}
          dir="auto"
          className="font-bold"
          style={{ color: nextColor, unicodeBidi: 'isolate' }}
        >
          {trailing[1]}
        </bdi>
      );
      nodes.push(<React.Fragment key={key++}>{trailing[2] || ' '}</React.Fragment>);
    }
  };
  let last = 0;
  let lastColor: string | null = null;
  const re = new RegExp(SPAN_RE.source, 'g');
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const hex = m[1].toLowerCase();
    const cssColor = COLOR_TOKEN_MAP[hex] || hex;
    if (m.index > last) pushPlain(text.slice(last, m.index), cssColor, lastColor);
    nodes.push(
      <span key={key++} className="font-bold" style={{ color: cssColor }}>
        {m[2]}
      </span>
    );
    lastColor = cssColor;
    last = re.lastIndex;
  }
  if (last < text.length) pushPlain(text.slice(last), null, lastColor);
  return <span className={className}>{nodes}</span>;
};

interface SimpleGuideCardProps {
  entry: SimpleGuideEntry;
  game: 'lol-pc' | 'wild-rift';
  accentColor: string;
  compact?: boolean;
  hideOneLine?: boolean;
  hideStats?: boolean;
  hideUncertain?: boolean;
  hideGlossary?: boolean;
  isRune?: boolean;
  itemId?: string;
  bestForText?: string;
  bestChamps?: string[];
  champsFromUpgrades?: boolean;
}

export function getEffectiveGlossary(entry: SimpleGuideEntry): string {
  const combinedText = `${entry.desc || ''} ${entry.oneLine || ''} ${entry.stats || ''} ${entry.when || ''} ${entry.howToPlay || ''}`;
  const mentionsTenacity = /تقليلًا لمدة التثبيت|تقليل مدة التثبيت|تقلل مدة أغلب التثبيت|مقاومتي التثبيت|مقاومة التثبيت|مقاومة تثبيت|الصمود|صمود|\btenacity\b/i.test(combinedText);
  const glossaryAlreadyHasTenacity = /الصمود|tenacity|مقاومة التثبيت/i.test(entry.glossary || '');
  const tenacityLine =
    '<span style="color:#c4b5fd">الصمود (مقاومة التثبيت)</span> Tenacity: يقلّل مدة التأثيرات التي تعطّل حركتك مثل الإبطاء والصعق والتثبيت في المكان والخوف (الذي يجبر بطلك على الهروب) وإجبارك على مهاجمة الخصم، لكنه لا يؤثّر على الرفع في الهواء ولا على الشلل الكامل الذي يمنعك من الحركة والقدرات معًا.';
  if (mentionsTenacity && !glossaryAlreadyHasTenacity) {
    return entry.glossary ? `${entry.glossary} • ${tenacityLine}` : tenacityLine;
  }
  return entry.glossary || '';
}

export interface GlossaryExampleGroup {
  label: string;
  tone: 'good' | 'bad' | 'neutral';
  refs: string[];
}

export function getGlossaryExampleGroups(glossaryText: string): GlossaryExampleGroup[] {
  if (!glossaryText) return [];
  const groups: GlossaryExampleGroup[] = [];
  if (/الصمود|tenacity|مقاومة التثبيت/i.test(glossaryText)) {
    groups.push({
      label: 'أمثلة يقلّل مدتها:',
      tone: 'good',
      refs: ['Ashe W', 'Leona Q', 'Morgana Q', 'Fiddlesticks Q', 'Rammus E', 'Ahri E'],
    });
    groups.push({
      label: 'لا يؤثّر عليها:',
      tone: 'bad',
      refs: ['Malphite R', 'Malzahar R'],
    });
  }
  return groups;
}

export const GlossaryExamplesRow: React.FC<{
  glossaryText: string;
  game: 'lol-pc' | 'wild-rift';
}> = ({ glossaryText, game }) => {
  const groups = getGlossaryExampleGroups(glossaryText);
  if (groups.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
      {groups.map((grp) => (
        <div key={grp.label} className="space-y-1">
          <div
            className="text-[11px] font-bold"
            style={{
              color:
                grp.tone === 'good'
                  ? '#2ecc71'
                  : grp.tone === 'bad'
                  ? '#ff6b6b'
                  : 'var(--text-secondary)',
            }}
          >
            {grp.label}
          </div>
          <div className="flex flex-wrap items-start gap-1.5">
            {grp.refs.map((refKey) => (
              <AbilityRefChip key={refKey} refKey={refKey} game={game} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const stripGuideText = (s?: string): string =>
  (s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/[.،؛:!?()[\]]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const splitSentencesSafe = (html: string): string[] => {
  const sentinel = html.replace(/(\d)\.(\d)/g, '$1\u0001$2');
  return sentinel
    .split(/(?<=\.)\s+/)
    .map((s) => s.replace(/\u0001/g, '.').trim())
    .filter(Boolean);
};

const getNonRepeatedDetail = (
  desc: string,
  oneLine: string,
  stats: string,
  dropShownOneLine: boolean,
  dropShownStats: boolean
): string => {
  if (!desc) return '';
  if (!dropShownOneLine && !dropShownStats) return desc;

  const normOne = stripGuideText(oneLine);
  const normStats = stripGuideText(stats);
  const sents = splitSentencesSafe(desc);

  const kept = sents.filter((sent) => {
    const ns = stripGuideText(sent);
    if (!ns) return false;
    if (dropShownOneLine && normOne) {
      if (ns === normOne || ns.includes(normOne) || normOne.includes(ns)) return false;
    }
    if (dropShownStats && normStats) {
      if (ns === normStats || (normStats.length > 12 && ns.length <= normStats.length + 12 && normStats.includes(ns))) {
        return false;
      }
      if (/^(?:تمنح|يمنح|تمنحك|يمنحك|قطعة|حذاء|ترقية)/.test(ns) && !/(إذا|عند|كل|يضيف|تضيف|يقلل|تقلل|يزيد|تزيد|يحرق|تحرق|تؤجل|يؤجل|تبطئ|يبطئ|يعيد|تعيد|يتجاهل|تتجاهل|حاجز|درعًا مؤقتًا|يكشف|تكشف|تصد|يصد|يعالج|تعالج)/.test(ns)) {
        return false;
      }
    }
    return true;
  });

  if (kept.length === 0) return '';
  const joined = kept.join(' ').trim();
  const normJoined = stripGuideText(joined);
  if (normJoined.length < 14 || /^(?:ليس لها تأثير آخر|ليس له تأثير آخر|ولا تأثير إضافي لها|وليس لها تأثير خاص)$/.test(normJoined)) {
    return '';
  }
  return joined;
};

/**
 * Renders a simplified, color-coded Arabic explanation block for LoL PC items,
 * Wild Rift items, or Wild Rift runes without repeating stats or summaries.
 */
export const SimpleGuideCard: React.FC<SimpleGuideCardProps> = ({
  entry,
  game,
  compact = false,
  hideOneLine = false,
  hideStats = false,
  hideUncertain = false,
  hideGlossary = false,
  isRune: isRuneProp,
  itemId,
  bestForText,
  bestChamps,
  champsFromUpgrades = false,
}) => {
  const isRune = isRuneProp ?? Boolean(entry.stats?.includes('رون'));
  const universalNote = isRune ? null : getUniversalItemNote(entry.nameEn, itemId);
  const normDesc = stripGuideText(entry.desc);
  const normOne = stripGuideText(entry.oneLine);
  const showOneLineBox =
    !hideOneLine && Boolean(normOne) && !normDesc.includes(normOne) && normOne !== normDesc;
  const detailHtml = hideOneLine
    ? getNonRepeatedDetail(entry.desc, entry.oneLine, entry.stats, true, hideStats)
    : entry.desc;
  const effectiveBestFor = bestForText || entry.bestForText || '';
  const effectiveChamps = (bestChamps && bestChamps.length > 0 ? bestChamps : entry.bestChamps) || [];
  const showBestForLine =
    Boolean(effectiveBestFor) &&
    stripGuideText(effectiveBestFor) !== stripGuideText(entry.when);
  const effectiveGlossary = hideGlossary ? '' : getEffectiveGlossary(entry);

  return (
    <div
      className={compact ? 'space-y-3.5 text-[12.5px] leading-relaxed w-full' : 'space-y-5 w-full'}
    >
      {/* Optional uncertainty notice — subtle start rule, no heavy box */}
      {entry.uncertain && !hideUncertain && (
        <p
          className="border-s-2 ps-3 text-xs font-semibold leading-relaxed"
          style={{
            color: 'var(--amber-text)',
            borderColor: 'var(--amber-text)',
          }}
        >
          {entry.uncertainNote || 'غير مؤكد: يوجد تفصيل غير محسوم لتعارض المصادر الحالية (معلّم دون تخمين).'}
        </p>
      )}

      {/* One-liner summary (only when it adds something distinct from desc) */}
      {showOneLineBox && (
        <p
          className="border-s-2 ps-3.5 text-[13px] sm:text-sm font-semibold leading-7"
          style={{
            borderColor: 'var(--brand-gold)',
            color: 'var(--text-primary)',
          }}
        >
          <span className="font-extrabold me-1.5" style={{ color: 'var(--amber-text)' }}>
            ببساطة:
          </span>
          <ColoredGuideText text={entry.oneLine} />
        </p>
      )}

      {/* Main explanation or non-repeated extra details */}
      {detailHtml && (
        <div className="space-y-1">
          <h4 className="text-xs font-extrabold" style={{ color: 'var(--text-secondary)' }}>
            {hideOneLine ? 'تفاصيل إضافية' : 'الشرح الأساسي'}
          </h4>
          <p
            className={compact ? 'text-[12.5px] leading-7' : 'text-[13.5px] sm:text-[14.5px] leading-8'}
            style={{ color: 'var(--text-primary)' }}
          >
            <ColoredGuideText text={detailHtml} />
          </p>
        </div>
      )}

      {/* Glossary terms — placed directly under the explanation */}
      {effectiveGlossary && (
        <div className="space-y-1">
          <p className="text-xs leading-7" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-extrabold me-1.5" style={{ color: 'var(--text-primary)' }}>
              مصطلحات مهمة:
            </span>
            <ColoredGuideText text={effectiveGlossary} />
          </p>
          <GlossaryExamplesRow glossaryText={effectiveGlossary} game={game} />
        </div>
      )}

      {/* When & who + universal situational note + clickable verified champion portraits */}
      {(entry.when || universalNote || effectiveChamps.length > 0) && (
        <div className="space-y-3">
          <h4 className="text-xs sm:text-[13px] font-black" style={{ color: 'var(--amber-text)' }}>
            {isRune ? 'متى تختاره ولمن يناسب؟' : 'متى تشتريها ولمن تناسب؟'}
          </h4>
          {entry.when && (
            <p
              className={compact ? 'text-[12.5px] leading-7' : 'text-[13.5px] sm:text-sm leading-8'}
              style={{ color: 'var(--text-primary)' }}
            >
              <ColoredGuideText text={entry.when} />
            </p>
          )}
          {universalNote && (
            <div
              className="border-s-2 ps-3 space-y-2.5"
              style={{
                borderColor: 'var(--amber-text)',
                color: 'var(--text-primary)',
              }}
            >
              <p className="text-[12.5px] sm:text-[13px] leading-7">
                <span className="font-extrabold me-1.5" style={{ color: 'var(--amber-text)' }}>
                  {universalNote.isBoot ? 'ملاحظة (لجميع الأبطال):' : 'ملاحظة الموقف:'}
                </span>
                {universalNote.text}
              </p>
              {universalNote.abilityGroups && universalNote.abilityGroups.length > 0 && (
                <div className="flex flex-wrap gap-x-5 gap-y-2.5 pt-0.5">
                  {universalNote.abilityGroups.map((grp) => (
                    <div key={grp.label} className="space-y-1">
                      <div
                        className="text-[11px] font-bold"
                        style={{
                          color:
                            grp.tone === 'good'
                              ? '#2ecc71'
                              : grp.tone === 'bad'
                              ? '#ff6b6b'
                              : 'var(--text-secondary)',
                        }}
                      >
                        {grp.label}
                      </div>
                      <div className="flex flex-wrap items-start gap-1.5">
                        {grp.refs.map((refKey) => (
                          <AbilityRefChip key={refKey} refKey={refKey} game={game} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {showBestForLine && (
            <p className="text-[13px] leading-7 font-medium" style={{ color: 'var(--text-secondary)' }}>
              <ColoredGuideText text={effectiveBestFor} />
            </p>
          )}
          {effectiveChamps.length > 0 && (
            <div className="space-y-2 pt-1">
              {champsFromUpgrades ? (
                <div className="text-[11px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  أبطال يشترون الأدوات التي تُرقَّى إليها هذه القطعة فعلًا:
                </div>
              ) : universalNote ? (
                <div className="text-[11px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {universalNote.isBoot
                    ? 'أبرز الأبطال الذين يشترونه (ليس حصرًا عليهم):'
                    : 'أبرز الأبطال الذين يشترونها (ليست حصرًا عليهم):'}
                </div>
              ) : null}
              <div className="flex flex-wrap gap-2">
                {effectiveChamps.map((ch) => {
                  const cid = champRouteId(ch);
                  const targetUrl = `/${game}/all/${cid}`;
                  const iconUrl = getChampIcon(cid);
                  const gameLabel = game === 'wild-rift' ? 'Wild Rift' : 'LoL PC';
                  return (
                    <a
                      key={ch}
                      href={targetUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateRoute(targetUrl);
                      }}
                      title={`افتح صفحة البطل ${ch} في ${gameLabel}`}
                      className="group inline-flex items-center gap-2 pe-3 ps-1.5 py-1 rounded-xl border transition-all hover:-translate-y-0.5 hover:border-[var(--brand-gold)]"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <img
                        src={iconUrl}
                        alt={ch}
                        loading="lazy"
                        decoding="async"
                        className="w-8 h-8 rounded-lg object-cover shrink-0 border"
                        style={{ borderColor: 'rgba(205, 174, 110, 0.35)' }}
                      />
                      <span dir="ltr" className="text-xs font-extrabold group-hover:text-[var(--brand-gold)] transition-colors">
                        {ch}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* How to play with / against — clean two-column text, high contrast */}
      {(entry.howToPlay || entry.counter) && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-3.5 border-t"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {entry.howToPlay && (
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold" style={{ color: '#2ecc71' }}>
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: '#2ecc71' }} />
                <span>{isRune ? 'كيف تلعب به؟' : 'كيف تلعب بها؟'}</span>
              </div>
              <p className="text-[13px] leading-7" style={{ color: 'var(--text-primary)' }}>
                <ColoredGuideText text={entry.howToPlay} />
              </p>
            </div>
          )}
          {entry.counter && (
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold" style={{ color: '#ff6b6b' }}>
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: '#ff6b6b' }} />
                <span>{isRune ? 'كيف تلعب ضده؟' : 'كيف تلعب ضدها؟'}</span>
              </div>
              <p className="text-[13px] leading-7" style={{ color: 'var(--text-primary)' }}>
                <ColoredGuideText text={entry.counter} />
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
