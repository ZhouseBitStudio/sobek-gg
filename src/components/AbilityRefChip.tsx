import React, { useEffect, useRef, useState } from 'react';
import { ABILITY_REFS, getAbilityRefIconUrl } from '../data/abilityRefs';
import { getChampIcon } from '../data/cdn';
import { navigateRoute } from '../utils/navigation';

interface AbilityRefChipProps {
  refKey: string;
  game: 'lol-pc' | 'wild-rift';
}

/**
 * Interactive ability icon chip with ability key ("Q"/"W"/"E"/"R") below the icon.
 * Supports desktop hover AND mobile tap to open a crisp explanatory tooltip.
 */
export const AbilityRefChip: React.FC<AbilityRefChipProps> = ({ refKey, game }) => {
  const info = ABILITY_REFS[refKey];
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [alignClass, setAlignClass] = useState('sm:start-0');
  const wrapRef = useRef<HTMLSpanElement | null>(null);

  const updateAlign = () => {
    if (!wrapRef.current || typeof window === 'undefined') return;
    const rect = wrapRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const tipW = 288; // sm:w-72
    const isRtl = document.documentElement.dir === 'rtl';
    if (isRtl) {
      // In RTL: start-0 pins tooltip's right edge to chip's right edge (expands left)
      // end-0 pins tooltip's left edge to chip's left edge (expands right)
      if (rect.right - tipW < 12 && rect.left + tipW <= vw - 12) {
        setAlignClass('sm:end-0');
      } else {
        setAlignClass('sm:start-0');
      }
    } else {
      if (rect.left + tipW > vw - 12 && rect.right - tipW >= 12) {
        setAlignClass('sm:end-0');
      } else {
        setAlignClass('sm:start-0');
      }
    }
  };

  useEffect(() => {
    if (!open && !pinned) return;
    const onDocClick = (e: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        setPinned(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setPinned(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('touchstart', onDocClick, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('touchstart', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, pinned]);

  if (!info) return null;

  const isVisible = open || pinned;
  const targetUrl = `/${game}/all/${info.champId}`;
  const gameLabel = game === 'wild-rift' ? 'Wild Rift' : 'LoL PC';

  return (
    <span
      ref={wrapRef}
      className="relative inline-flex flex-col items-center align-top"
      onMouseEnter={() => {
        updateAlign();
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (!pinned) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          updateAlign();
          setPinned((prev) => {
            const next = !prev;
            setOpen(next);
            return next;
          });
        }}
        aria-label={`${info.champName} ${info.key} — ${info.nameAr}`}
        aria-expanded={isVisible}
        className="group flex flex-col items-center gap-0.5 rounded-lg p-1 border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold)] hover:-translate-y-0.5"
        style={{
          borderColor: isVisible ? 'var(--brand-gold)' : 'var(--border-subtle)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        <img
          src={getAbilityRefIconUrl(info.iconFile)}
          alt={`${info.champName} ${info.key}`}
          loading="lazy"
          decoding="async"
          className="w-8 h-8 rounded object-cover border"
          style={{ borderColor: 'rgba(205, 174, 110, 0.35)' }}
        />
        <span
          dir="ltr"
          className="text-[10px] font-black leading-none tracking-wide"
          style={{ color: isVisible ? 'var(--brand-gold)' : 'var(--text-primary)' }}
        >
          {info.key}
        </span>
      </button>

      {isVisible && (
        <div
          role="tooltip"
          dir="rtl"
          className={`fixed sm:absolute z-[80] bottom-4 sm:bottom-full inset-x-4 sm:inset-x-auto ${alignClass} sm:mb-2 w-auto sm:w-72 rounded-xl border p-3 shadow-2xl text-start`}
          style={{
            backgroundColor: 'var(--tooltip-bg, var(--bg-surface))',
            borderColor: 'var(--brand-gold)',
            color: 'var(--text-primary)',
          }}
        >
          <div className="flex items-center gap-2.5 pb-2 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            <img
              src={getChampIcon(info.champId)}
              alt={info.champName}
              className="w-7 h-7 rounded-md object-cover border shrink-0"
              style={{ borderColor: 'rgba(205, 174, 110, 0.4)' }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-xs font-black">
                <span dir="ltr">{info.champName}</span>
                <span
                  dir="ltr"
                  className="px-1.5 py-0.5 rounded text-[10px] font-black"
                  style={{
                    backgroundColor: 'rgba(205, 174, 110, 0.16)',
                    color: 'var(--amber-text)',
                  }}
                >
                  {info.key}
                </span>
              </div>
              <div className="text-[11px] truncate" style={{ color: 'var(--text-secondary)' }}>
                {info.nameAr} · <span dir="ltr">{info.nameEn}</span>
              </div>
            </div>
          </div>
          <p className="pt-2 text-xs leading-6 font-medium" style={{ color: 'var(--text-primary)' }}>
            {info.effectTagAr && (
              <span
                className="inline-block me-1.5 px-1.5 py-0.5 rounded text-[10px] font-extrabold align-middle"
                style={{
                  backgroundColor: 'rgba(196, 181, 253, 0.16)',
                  color: 'var(--guide-tenacity, #c4b5fd)',
                }}
              >
                {info.effectTagAr}
              </span>
            )}
            {info.descAr}
          </p>
          <a
            href={targetUrl}
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              setPinned(false);
              navigateRoute(targetUrl);
            }}
            className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold hover:underline"
            style={{ color: 'var(--amber-text)' }}
          >
            افتح صفحة {info.champName} في {gameLabel} ←
          </a>
        </div>
      )}
    </span>
  );
};
