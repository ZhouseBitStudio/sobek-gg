import React from 'react';
import { colorizeSkillText } from '../utils/abilityExplainer';
import type { Lang } from '../types';

export type AugmentRarity = 'silver' | 'gold' | 'prismatic' | 'none';
export type AugmentModeKey = 'arena-pc' | 'aram-pc' | 'aram-wr';

export interface AugmentCardData {
  slug: string;
  en: string;
  ar: string;
  rarity: AugmentRarity;
  desc: string;
  icon: string;
  tags?: string;
  groupId?: string;
  groupEn?: string;
  groupAr?: string;
  appendix?: boolean;
  status?: 'disabled' | 'removed' | 'error' | 'uncertain' | '';
  disabled?: boolean;
  uncertain?: boolean;
}

export interface WrAugmentGroup {
  id: string;
  en: string;
  ar: string;
}

export interface AugmentsDataset {
  arenaPc: {
    cards: AugmentCardData[];
    appendix: AugmentCardData[];
  };
  aramPc: {
    cards: AugmentCardData[];
  };
  aramWr: {
    groups: WrAugmentGroup[];
    cards: AugmentCardData[];
  };
  arenaWr: {
    cards: AugmentCardData[];
  };
}

export const RARITY_STYLE: Record<
  AugmentRarity,
  {
    outerGradient: string;
    innerBorder: string;
    divider: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    glow: string;
    arLabel: string;
    enSub?: string;
    enLabel: string;
  }
> = {
  silver: {
    outerGradient: 'linear-gradient(155deg, #d7e0eb 0%, #8391a4 45%, #c5d0de 80%, #6d798a 100%)',
    innerBorder: 'rgba(226, 234, 244, 0.7)',
    divider: 'rgba(203, 213, 225, 0.65)',
    badgeBg: 'rgba(226, 232, 240, 0.14)',
    badgeText: '#e2e8f0',
    badgeBorder: 'rgba(203, 213, 225, 0.45)',
    glow: 'radial-gradient(circle, rgba(203,213,225,0.22) 0%, rgba(15,23,36,0) 72%)',
    arLabel: 'فضي',
    enLabel: 'Silver',
  },
  gold: {
    outerGradient: 'linear-gradient(155deg, #ffe9a3 0%, #c89632 45%, #f5d16c 80%, #8d6116 100%)',
    innerBorder: 'rgba(255, 230, 150, 0.78)',
    divider: 'rgba(245, 200, 92, 0.75)',
    badgeBg: 'rgba(205, 174, 110, 0.18)',
    badgeText: '#f5d27a',
    badgeBorder: 'rgba(205, 174, 110, 0.58)',
    glow: 'radial-gradient(circle, rgba(245,200,92,0.24) 0%, rgba(15,23,36,0) 72%)',
    arLabel: 'ذهبي',
    enLabel: 'Gold',
  },
  prismatic: {
    outerGradient: 'linear-gradient(145deg, #ffe7a8 0%, #ffc8e3 24%, #b5f5ec 52%, #c9b8ff 78%, #fff1a8 100%)',
    innerBorder: 'rgba(255, 255, 255, 0.78)',
    divider: 'linear-gradient(90deg, #b5f5ec, #c9b8ff, #ffc8e3)',
    badgeBg: 'linear-gradient(90deg, rgba(181,245,236,0.18), rgba(201,184,255,0.22), rgba(255,200,227,0.18))',
    badgeText: '#f8fafc',
    badgeBorder: 'rgba(216, 200, 255, 0.65)',
    glow: 'radial-gradient(circle, rgba(196,181,253,0.3) 0%, rgba(181,245,236,0.12) 45%, rgba(15,23,36,0) 75%)',
    arLabel: 'أعلى ندرة',
    enSub: 'Prismatic',
    enLabel: 'Prismatic',
  },
  none: {
    outerGradient: 'linear-gradient(155deg, #334e8c 0%, #1d2d57 50%, #1599b5 100%)',
    innerBorder: 'rgba(130, 175, 255, 0.55)',
    divider: 'rgba(110, 180, 225, 0.55)',
    badgeBg: 'rgba(56, 86, 158, 0.35)',
    badgeText: '#dce8ff',
    badgeBorder: 'rgba(130, 175, 255, 0.45)',
    glow: 'radial-gradient(circle, rgba(96,145,255,0.28) 0%, rgba(16,23,43,0) 72%)',
    arLabel: '',
    enLabel: '',
  },
};

function renderColoredDesc(text: string): React.ReactNode {
  return colorizeSkillText(text).map((seg, i) =>
    seg.cls ? (
      <bdi key={i} dir="auto" className={seg.cls} style={{ unicodeBidi: 'isolate' }}>
        {seg.text}
      </bdi>
    ) : (
      <React.Fragment key={i}>{seg.text}</React.Fragment>
    )
  );
}

interface AugmentCardProps {
  card: AugmentCardData;
  modeKey: AugmentModeKey;
  lang: Lang;
  variant?: 'grid' | 'detail';
  onClick?: () => void;
}

const CHAMFER_OUTER = 'polygon(22px 0, calc(100% - 22px) 0, 100% 22px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 22px 100%, 0 calc(100% - 22px), 0 22px)';
const CHAMFER_INNER = 'polygon(18px 0, calc(100% - 18px) 0, 100% 18px, 100% calc(100% - 18px), calc(100% - 18px) 100%, 18px 100%, 0 calc(100% - 18px), 0 18px)';

export const AugmentCard: React.FC<AugmentCardProps> = ({
  card,
  modeKey,
  lang,
  variant = 'grid',
  onClick,
}) => {
  const isWr = modeKey === 'aram-wr';
  const isDetail = variant === 'detail';
  const styleMeta = RARITY_STYLE[isWr ? 'none' : card.rarity] || RARITY_STYLE.silver;

  const statusText = (() => {
    if (card.disabled || card.status === 'disabled') return lang !== 'en' ? 'معطّل' : 'Disabled';
    if (card.status === 'removed') return lang !== 'en' ? 'محذوف' : 'Removed';
    if (card.status === 'error') return lang !== 'en' ? 'بطاقة خطأ' : 'Error card';
    if (card.uncertain || card.status === 'uncertain') return lang !== 'en' ? 'غير مؤكد' : 'Uncertain';
    return '';
  })();

  const footerLabel =
    modeKey === 'arena-pc'
      ? 'ARENA · LoL PC'
      : modeKey === 'aram-pc'
      ? 'ARAM MAYHEM · LoL PC'
      : 'ARAM · Wild Rift';

  const cardTitle = lang !== 'en' ? card.ar || card.en : card.en;
  const subTitle = lang !== 'en' && card.ar && card.ar !== card.en ? card.en : undefined;
  const groupLabel = lang !== 'en' ? card.groupAr || card.groupEn : card.groupEn || card.groupAr;
  const iconTip = lang !== 'en' ? `${card.ar || card.en} — ${footerLabel}` : `${card.en} — ${footerLabel}`;

  const Container: React.ElementType = onClick ? 'button' : 'article';
  const containerProps = onClick
    ? {
        type: 'button' as const,
        onClick,
        'aria-label': lang !== 'en' ? `${card.ar} (${card.en})` : card.en,
      }
    : {};

  // === DISTINCT WILD RIFT AAA ARAM CARD FRAME ===
  if (isWr) {
    return (
      <Container
        {...containerProps}
        className={`group relative w-full h-full flex flex-col rounded-2xl p-[3px] text-center transition-transform duration-200 ${
          onClick ? 'cursor-pointer hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#10c5b5]' : ''
        } ${isDetail ? 'max-w-md mx-auto' : ''}`}
        style={{
          background: styleMeta.outerGradient,
          boxShadow: isDetail ? '0 18px 48px rgba(10, 22, 52, 0.55)' : '0 6px 20px rgba(9, 14, 28, 0.45)',
        }}
      >
        <div
          className="relative flex-1 flex flex-col rounded-[13px] overflow-hidden"
          style={{ backgroundColor: '#101830' }}
        >
          {/* Wild Rift Top Group Header Band */}
          {groupLabel && (
            <div
              className="px-3 py-1.5 text-[11px] font-black tracking-wide truncate border-b"
              style={{
                background: 'linear-gradient(90deg, #172347 0%, #1b2c58 50%, #172347 100%)',
                borderColor: 'rgba(130, 175, 255, 0.28)',
                color: '#dce8ff',
              }}
            >
              {groupLabel}
            </div>
          )}

          <div className={`flex-1 flex flex-col items-center ${isDetail ? 'px-6 pt-6 pb-5 gap-3' : 'px-3.5 pt-4 pb-3 gap-2'}`}>
            {/* Framed Rounded-Square Official Icon over Halo */}
            <div className="relative flex items-center justify-center shrink-0" title={iconTip}>
              <div
                aria-hidden
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: isDetail ? 148 : 102,
                  height: isDetail ? 148 : 102,
                  background: styleMeta.glow,
                }}
              />
              <div
                className={`relative rounded-xl p-[2px] border ${isDetail ? 'w-28 h-28' : 'w-20 h-20'}`}
                style={{
                  borderColor: 'rgba(16, 197, 181, 0.65)',
                  background: 'linear-gradient(135deg, rgba(205,174,110,0.45), rgba(16,197,181,0.35))',
                  boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
                }}
              >
                {card.icon ? (
                  <img
                    src={card.icon}
                    alt={card.en}
                    title={iconTip}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-[10px] block bg-[#0a0f1d]"
                  />
                ) : (
                  <div className="w-full h-full rounded-[10px] bg-[#0a0f1d] flex items-center justify-center text-lg font-black text-[#8fb4ff]">
                    ?
                  </div>
                )}
              </div>
            </div>

            {/* Arabic Title Big + English Small Isolated */}
            <div className="space-y-0.5 min-w-0 w-full">
              {isDetail ? (
                <h1 className="text-xl sm:text-2xl font-black leading-snug text-[#f8fafc]">{cardTitle}</h1>
              ) : (
                <h3 className="text-sm sm:text-[15px] font-black leading-snug text-[#f8fafc] line-clamp-2">{cardTitle}</h3>
              )}
              {subTitle && (
                <div dir="ltr" className={`${isDetail ? 'text-xs' : 'text-[10.5px]'} font-semibold tracking-wide text-[#9db1d4] truncate`}>
                  {subTitle}
                </div>
              )}
            </div>

            {/* Status pill if uncertain */}
            {statusText && (
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border"
                style={{
                  color: '#ffd166',
                  borderColor: 'rgba(255, 209, 102, 0.5)',
                  backgroundColor: 'rgba(255, 209, 102, 0.14)',
                }}
              >
                {statusText}
              </span>
            )}

            {/* Divider */}
            <div
              aria-hidden
              className="w-3/4 h-[1px] my-0.5"
              style={{ background: styleMeta.divider }}
            />

            {/* Description */}
            <p
              dir={lang !== 'en' ? 'rtl' : 'ltr'}
              className={`${
                isDetail
                  ? 'text-[13.5px] sm:text-sm leading-8 text-[#e5ecf8]'
                  : 'text-[11.5px] leading-6 text-[#cfd9ec] line-clamp-4'
              } w-full`}
            >
              {renderColoredDesc(card.desc)}
            </p>

            {/* Footer */}
            <div
              dir="ltr"
              className="mt-auto pt-2.5 text-[10.5px] font-black tracking-widest uppercase"
              style={{ color: '#9ee9e1' }}
            >
              {footerLabel}
            </div>
          </div>
        </div>
      </Container>
    );
  }

  // === DISTINCT LOL PC CARD FRAME (ARENA & ARAM MAYHEM) ===
  return (
    <Container
      {...containerProps}
      className={`group relative w-full h-full flex flex-col p-[4px] text-center transition-transform duration-200 ${
        onClick ? 'cursor-pointer hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[var(--brand-gold)]' : ''
      } ${isDetail ? 'max-w-md mx-auto' : ''}`}
      style={{
        clipPath: CHAMFER_OUTER,
        background: styleMeta.outerGradient,
        boxShadow: isDetail ? '0 18px 50px rgba(0,0,0,0.65)' : undefined,
      }}
    >
      <div
        className="relative flex-1 flex flex-col p-[1.5px]"
        style={{
          clipPath: CHAMFER_INNER,
          background: styleMeta.innerBorder,
        }}
      >
        <div
          className={`relative flex-1 flex flex-col items-center ${isDetail ? 'px-6 pt-7 pb-6 gap-3' : 'px-3.5 pt-4 pb-3.5 gap-2'}`}
          style={{
            clipPath: CHAMFER_INNER,
            backgroundColor: '#0b1118',
          }}
        >
          {/* Subtle top sheen */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-28 pointer-events-none"
            style={{ background: styleMeta.glow }}
          />

          {/* Centered Large Official Icon inside Medallion Halo */}
          <div
            className={`relative flex items-center justify-center shrink-0 rounded-full ${isDetail ? 'w-32 h-32' : 'w-20 h-20'}`}
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, rgba(11,17,24,0.85) 70%)',
              border: `1px solid ${styleMeta.badgeBorder}`,
            }}
            title={iconTip}
          >
            {card.icon ? (
              <img
                src={card.icon}
                alt={card.en}
                title={iconTip}
                loading="lazy"
                decoding="async"
                className={`${isDetail ? 'w-28 h-28' : 'w-16 h-16'} object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]`}
              />
            ) : (
              <span className="text-xl font-black" style={{ color: styleMeta.badgeText }}>
                ?
              </span>
            )}
          </div>

          {/* Arabic Name Big + English Name Small Isolated */}
          <div className="relative space-y-0.5 min-w-0 w-full">
            {isDetail ? (
              <h1 className="text-xl sm:text-2xl font-black leading-snug text-[#f8fafc]">{cardTitle}</h1>
            ) : (
              <h3 className="text-sm sm:text-[15px] font-black leading-snug text-[#f8fafc] line-clamp-2">{cardTitle}</h3>
            )}
            {subTitle && (
              <div dir="ltr" className={`${isDetail ? 'text-xs' : 'text-[10.5px]'} font-semibold tracking-wide text-[#9aa8bc] truncate`}>
                {subTitle}
              </div>
            )}
          </div>

          {/* Rarity + Tags + Status Pills */}
          <div className="relative flex flex-wrap items-center justify-center gap-1.5">
            <span
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10.5px] font-black border"
              style={{
                background: styleMeta.badgeBg,
                borderColor: styleMeta.badgeBorder,
                color: styleMeta.badgeText,
              }}
            >
              <span>{lang !== 'en' ? styleMeta.arLabel : styleMeta.enLabel}</span>
              {lang !== 'en' && styleMeta.enSub && (
                <span dir="ltr" className="text-[9px] font-bold opacity-85">
                  {styleMeta.enSub}
                </span>
              )}
            </span>

            {card.tags && (
              <span
                className="px-2 py-0.5 rounded-md text-[10px] font-bold border"
                style={{
                  borderColor: 'rgba(205,174,110,0.32)',
                  backgroundColor: 'rgba(205,174,110,0.08)',
                  color: '#cdae6e',
                }}
              >
                {card.tags}
              </span>
            )}

            {statusText && (
              <span
                className="px-2 py-0.5 rounded-md text-[10px] font-extrabold border"
                style={{
                  color: '#ffb4a2',
                  borderColor: 'rgba(255, 107, 107, 0.45)',
                  backgroundColor: 'rgba(255, 107, 107, 0.14)',
                }}
              >
                {statusText}
              </span>
            )}
          </div>

          {/* Thin Rarity Divider */}
          <div
            aria-hidden
            className="w-3/4 h-[1.5px] my-0.5 rounded-full"
            style={{ background: styleMeta.divider }}
          />

          {/* Description with official LoL stat/damage colors */}
          <p
            dir={lang !== 'en' ? 'rtl' : 'ltr'}
            className={`${
              isDetail
                ? 'text-[13.5px] sm:text-sm leading-8 text-[#e7edf5]'
                : 'text-[11.5px] leading-6 text-[#cbd5e1] line-clamp-4'
            } w-full`}
          >
            {renderColoredDesc(card.desc)}
          </p>

          {/* Footer */}
          <div
            dir="ltr"
            className="mt-auto pt-2.5 text-[10.5px] font-black tracking-[0.14em] uppercase"
            style={{ color: styleMeta.badgeText, opacity: 0.9 }}
          >
            {footerLabel}
          </div>
        </div>
      </div>
    </Container>
  );
};
