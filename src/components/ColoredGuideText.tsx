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
  const pushPlain = (plain: string, nextColor: string | null, nextIsCrit: boolean) => {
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
          className={nextIsCrit ? 'font-black underline underline-offset-2' : 'font-bold'}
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
    const isCrit = hex === '#ff9f1c';
    if (m.index > last) pushPlain(text.slice(last, m.index), cssColor, isCrit);
    nodes.push(
      <span
        key={key++}
        className={isCrit ? 'font-black underline underline-offset-2' : 'font-bold'}
        style={{ color: cssColor }}
      >
        {m[2]}
      </span>
    );
    last = re.lastIndex;
  }
  if (last < text.length) pushPlain(text.slice(last), null, false);
  return <span className={className}>{nodes}</span>;
};

interface SimpleGuideCardProps {
  entry: SimpleGuideEntry;
  game: 'lol-pc' | 'wild-rift';
  accentColor: string;
  compact?: boolean;
}

/**
 * Renders a simplified, color-coded Arabic explanation block for LoL PC items,
 * Wild Rift items, or Wild Rift runes.
 */
export const SimpleGuideCard: React.FC<SimpleGuideCardProps> = ({
  entry,
  compact = false,
}) => {
  return (
    <div
      className={compact ? 'space-y-2.5 text-[12.5px] leading-relaxed' : 'space-y-3.5 max-w-[70ch]'}
    >
      {/* Optional uncertainty notice */}
      {entry.uncertain && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="px-2 py-0.5 rounded text-[10px] font-bold border"
            style={{
              color: 'var(--amber-text)',
              borderColor: 'rgba(217,168,78,0.35)',
              backgroundColor: 'rgba(217,168,78,0.08)',
            }}
          >
            تنبيه: جزء من الأرقام غير مؤكد
          </span>
        </div>
      )}

      {/* One-liner summary */}
      <div
        className="px-3.5 py-2.5 rounded-lg border text-[13px] sm:text-sm font-bold leading-snug"
        style={{
          borderColor: 'rgba(217,168,78,0.3)',
          backgroundColor: 'rgba(217,168,78,0.07)',
          color: 'var(--text-primary)',
        }}
      >
        <span className="text-[11px] font-extrabold me-1.5" style={{ color: 'var(--amber-text)' }}>
          ببساطة:
        </span>
        <ColoredGuideText text={entry.oneLine} />
      </div>

      {/* Main explanation */}
      <div className="space-y-1">
        <div className="text-[11px] font-extrabold" style={{ color: 'var(--text-secondary)' }}>
          الشرح الأساسي
        </div>
        <p
          className={compact ? 'text-[12.5px] leading-7' : 'text-[13.5px] sm:text-[14.5px] leading-8'}
          style={{ color: 'var(--text-primary)' }}
        >
          <ColoredGuideText text={entry.desc} />
        </p>
      </div>

      {/* When & who */}
      <div
        className="p-3 rounded-lg border space-y-1"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}
      >
        <div className="text-[11px] font-extrabold" style={{ color: 'var(--amber-text)' }}>
          تشتريها إمتى ولمين؟
        </div>
        <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
          <ColoredGuideText text={entry.when} />
        </p>
      </div>

      {/* Short stats */}
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs sm:text-[13px] leading-relaxed">
        <span className="font-extrabold shrink-0" style={{ color: 'var(--text-secondary)' }}>
          الستاتس باختصار:
        </span>
        <ColoredGuideText text={entry.stats} />
      </div>

      {/* Glossary terms */}
      {entry.glossary && (
        <div
          className="pt-2.5 border-t text-[11.5px] sm:text-xs leading-relaxed"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
        >
          <span className="font-extrabold me-1.5" style={{ color: 'var(--text-primary)' }}>
            كلمات لازم تعرفها:
          </span>
          <ColoredGuideText text={entry.glossary} />
        </div>
      )}
    </div>
  );
};
