import React from 'react';
import type { SimpleGuideEntry } from '../data/simpleItemsGuide';
import { colorizeSkillText } from '../utils/abilityExplainer';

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
  const pushPlain = (plain: string, nextColor: string | null) => {
    if (!plain) return;
    const trailing = nextColor ? plain.match(/([+\-]?\d+(?:\.\d+)?%?)\s*$/) : null;
    const head = trailing ? plain.slice(0, trailing.index) : plain;
    for (const seg of colorizeSkillText(head)) {
      nodes.push(
        seg.cls ? (
          <bdi key={key++} dir="auto" className={seg.cls} style={{ unicodeBidi: 'isolate' }}>
            {seg.text}
          </bdi>
        ) : (
          <React.Fragment key={key++}>{seg.text}</React.Fragment>
        )
      );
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
      nodes.push(<React.Fragment key={key++}> </React.Fragment>);
    }
  };
  let last = 0;
  const re = new RegExp(SPAN_RE.source, 'g');
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const hex = m[1].toLowerCase();
    const cssColor = COLOR_TOKEN_MAP[hex] || hex;
    if (m.index > last) pushPlain(text.slice(last, m.index), cssColor);
    nodes.push(
      <span key={key++} className="font-bold" style={{ color: cssColor }}>
        {m[2]}
      </span>
    );
    last = re.lastIndex;
  }
  if (last < text.length) pushPlain(text.slice(last), null);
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
}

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
  compact = false,
  hideOneLine = false,
  hideStats = false,
  hideUncertain = false,
}) => {
  const isRune = Boolean(entry.stats?.includes('رون'));
  const normDesc = stripGuideText(entry.desc);
  const normOne = stripGuideText(entry.oneLine);
  const showOneLineBox =
    !hideOneLine && Boolean(normOne) && !normDesc.includes(normOne) && normOne !== normDesc;
  const detailHtml = hideOneLine
    ? getNonRepeatedDetail(entry.desc, entry.oneLine, entry.stats, true, hideStats)
    : entry.desc;
  const combinedText = `${entry.desc || ''} ${entry.oneLine || ''} ${entry.stats || ''} ${entry.when || ''} ${entry.howToPlay || ''}`;
  const mentionsTenacity = /مقاومة التثبيت|مقاومة تثبيت|الصمود|صمود|\btenacity\b/i.test(combinedText);
  const glossaryAlreadyHasTenacity = /الصمود|tenacity|مقاومة التثبيت/i.test(entry.glossary || '');
  const tenacityLine =
    '<span style="color:#c4b5fd">الصمود (مقاومة التثبيت)</span> Tenacity: يقلّل مدة التأثيرات التي تعيق حركتك مثل الإبطاء والصعق والتثبيت والتفزيع والاستفزاز (ولا يؤثر على القذف في الهواء أو الكبت).';
  const effectiveGlossary = mentionsTenacity && !glossaryAlreadyHasTenacity
    ? (entry.glossary ? `${entry.glossary} • ${tenacityLine}` : tenacityLine)
    : entry.glossary;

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

      {/* When & who — open editorial block, no nested card */}
      {entry.when && (
        <div className="space-y-1">
          <h4 className="text-xs font-extrabold" style={{ color: 'var(--amber-text)' }}>
            {isRune ? 'متى تختاره ولمن يناسب؟' : 'متى تشتريها ولمن تناسب؟'}
          </h4>
          <p
            className={compact ? 'text-[12.5px] leading-7' : 'text-[13.5px] sm:text-sm leading-8'}
            style={{ color: 'var(--text-primary)' }}
          >
            <ColoredGuideText text={entry.when} />
          </p>
        </div>
      )}

      {/* How to play with / against — clean two-column text, no tinted boxes */}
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
              <p className="text-[13px] leading-7" style={{ color: 'var(--text-secondary)' }}>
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
              <p className="text-[13px] leading-7" style={{ color: 'var(--text-secondary)' }}>
                <ColoredGuideText text={entry.counter} />
              </p>
            </div>
          )}
        </div>
      )}

      {/* Glossary terms */}
      {effectiveGlossary && (
        <p
          className="pt-3 border-t text-xs leading-7"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
        >
          <span className="font-extrabold me-1.5" style={{ color: 'var(--text-primary)' }}>
            مصطلحات مهمة:
          </span>
          <ColoredGuideText text={effectiveGlossary} />
        </p>
      )}
    </div>
  );
};
