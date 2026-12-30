import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Flame, ShieldAlert, Sparkles, Swords, Trophy, Users } from 'lucide-react';
import {
  LOL_TEAM_COMPS,
  LOL_TOP5_META,
  META_LAST_UPDATED_AR,
  META_LAST_UPDATED_EN,
  WR_TEAM_COMPS,
  WR_TOP5_META,
  type MetaChampCard,
  type TeamCompEntry,
} from '../data/metaAndCompsData';
import { LOL_CHAMPION_DATA, WR_CHAMPION_DATA } from '../data/championLiveData';
import { getWildRiftOfficialImage } from '../data/patchHistoryData';
import { getDDragonChampSquare } from '../services/riotApi';
import type { Lang } from '../types';

interface MetaAndCompsSectionProps {
  game: 'lol-pc' | 'wild-rift';
  lang: Lang;
  liveVersion: string;
  accent: string;
  accentText: string;
  onSelectChampion: (champId: string) => void;
}

const ROLE_LABELS: Record<string, { ar: string; en: string }> = {
  Top: { ar: 'الخط العلوي Top', en: 'Top Lane' },
  Baron: { ar: 'خط البارون Baron', en: 'Baron Lane' },
  Jungle: { ar: 'الجانجل Jungle', en: 'Jungle' },
  Mid: { ar: 'الميد Mid', en: 'Mid Lane' },
  ADC: { ar: 'الرامي ADC', en: 'ADC' },
  Dragon: { ar: 'خط التنين Dragon', en: 'Dragon Lane' },
  Support: { ar: 'السابورت Support', en: 'Support' },
};

function tierColors(tier: string): { bg: string; color: string; border: string } {
  const t = tier.toUpperCase();
  if (t.startsWith('S+')) {
    return { bg: 'rgba(245, 196, 81, 0.2)', color: '#d97706', border: 'rgba(245, 196, 81, 0.65)' };
  }
  if (t.startsWith('S')) {
    return { bg: 'rgba(16, 185, 129, 0.16)', color: '#059669', border: 'rgba(16, 185, 129, 0.5)' };
  }
  return { bg: 'rgba(56, 189, 248, 0.16)', color: '#0284c7', border: 'rgba(56, 189, 248, 0.5)' };
}

export const MetaAndCompsSection: React.FC<MetaAndCompsSectionProps> = ({
  game,
  lang,
  liveVersion,
  accent,
  accentText,
  onSelectChampion,
}) => {
  const isWr = game === 'wild-rift';
  const ar = lang !== 'en';
  const roles = useMemo(
    () => (isWr ? (['Baron', 'Jungle', 'Mid', 'Dragon', 'Support'] as const) : (['Top', 'Jungle', 'Mid', 'ADC', 'Support'] as const)),
    [isWr]
  );

  const [selectedRole, setSelectedRole] = useState<string>(isWr ? 'Baron' : 'Top');
  const [activeCompIdx, setActiveCompIdx] = useState<number>(0);
  const [showAllComps, setShowAllComps] = useState<boolean>(false);
  const [enData, setEnData] = useState<{
    lolReasons: Record<string, string>;
    wrReasons: Record<string, string>;
    lolComps: Record<string, { title: string; difficulty: string; synergy: string; winCondition: string; plan: { early: string; mid: string; late: string }; weakness: string }>;
    wrComps: Record<string, { title: string; difficulty: string; synergy: string; winCondition: string; plan: { early: string; mid: string; late: string }; weakness: string }>;
  } | null>(null);

  useEffect(() => {
    if (ar || enData) return;
    let alive = true;
    fetch('/data/en/meta-comps-en.json?v=20261227o')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (alive && j) setEnData(j);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [ar, enData]);

  // Keep selectedRole valid when switching games.
  const effectiveRole = (roles as readonly string[]).includes(selectedRole) ? selectedRole : roles[0];

  const top5List: MetaChampCard[] = isWr
    ? WR_TOP5_META[effectiveRole as keyof typeof WR_TOP5_META] || []
    : LOL_TOP5_META[effectiveRole as keyof typeof LOL_TOP5_META] || [];

  const comps: TeamCompEntry[] = isWr ? WR_TEAM_COMPS : LOL_TEAM_COMPS;
  const visibleComps = showAllComps ? comps : comps.slice(activeCompIdx, activeCompIdx + 1);
  const patchText = isWr ? (ar ? 'Wild Rift — باتش 7.3i' : 'Wild Rift — Patch 7.3i') : ar ? 'LoL PC — باتش 26.24' : 'LoL PC — Patch 26.24';
  const ArrowIcon = ar ? ArrowLeft : ArrowRight;

  const getPortrait = (champId: string) =>
    isWr
      ? getWildRiftOfficialImage(champId) || getDDragonChampSquare(liveVersion, champId)
      : getDDragonChampSquare(liveVersion, champId);

  const getCoreItems = (champId: string) => {
    const data = isWr ? WR_CHAMPION_DATA[champId] : LOL_CHAMPION_DATA[champId];
    return (data?.items || []).slice(0, 3);
  };

  const getItemImg = (itemId: string) =>
    isWr ? `/wr-items/${itemId}.png` : `https://ddragon.leagueoflegends.com/cdn/${liveVersion}/img/item/${itemId}.png`;

  return (
    <div className="space-y-6">
      {/* 1) Best Champions Now Strip */}
      <section className="riot-panel p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Flame className="w-5 h-5" style={{ color: accent }} />
              <h2 className="text-lg sm:text-xl font-black" style={{ color: 'var(--text-primary)' }}>
                {ar ? 'أفضل الأبطال حاليًا' : 'Best Champions Right Now'}
              </h2>
              <span
                className="px-2.5 py-0.5 rounded-md text-[11px] font-extrabold border"
                style={{ borderColor: `${accent}66`, color: accentText, backgroundColor: `${accent}14` }}
              >
                {patchText}
              </span>
            </div>
            <p className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              {ar ? `آخر تحديث: ${META_LAST_UPDATED_AR}` : `Last updated: ${META_LAST_UPDATED_EN}`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {roles.map((role) => {
              const active = effectiveRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className="px-3 py-1.5 min-h-[38px] rounded-md text-xs font-extrabold cursor-pointer transition-colors border"
                  style={{
                    backgroundColor: active ? accent : 'var(--bg-muted)',
                    borderColor: active ? accent : 'var(--border-subtle)',
                    color: active ? (isWr ? '#ffffff' : '#090d14') : 'var(--text-secondary)',
                  }}
                >
                  {ar ? ROLE_LABELS[role]?.ar || role : ROLE_LABELS[role]?.en || role}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {top5List.map((champ, idx) => {
            const isTop = idx === 0;
            const tStyle = tierColors(champ.tier);
            const coreItems = getCoreItems(champ.id);
            return (
              <article
                key={`${effectiveRole}-${champ.id}`}
                onClick={() => onSelectChampion(champ.id)}
                className="relative rounded-2xl p-3.5 border flex flex-col justify-between gap-3 cursor-pointer transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: isTop ? 'rgba(245, 196, 81, 0.7)' : 'var(--border-subtle)',
                }}
              >
                {isTop && (
                  <span
                    className="inline-flex items-center gap-1 self-start px-2 py-0.5 rounded-md text-[10px] font-black"
                    style={{ backgroundColor: 'rgba(245, 196, 81, 0.2)', color: '#d97706' }}
                  >
                    <Trophy className="w-3 h-3" />
                    {ar ? 'الأقوى حاليًا' : '#1 Pick'}
                  </span>
                )}

                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="relative shrink-0">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={getPortrait(champ.id)}
                        alt={champ.name}
                        className="w-14 h-14 rounded-xl object-cover object-top border"
                        style={{ borderColor: isTop ? '#d9a84e' : accent }}
                      />
                      <span
                        dir="ltr"
                        className="absolute -bottom-1.5 -end-1.5 px-1.5 py-0.5 rounded-md text-[10px] font-black border"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: tStyle.border,
                          color: tStyle.color,
                        }}
                      >
                        {champ.tier}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold" style={{ color: 'var(--text-secondary)' }}>
                        #{idx + 1}
                      </div>
                      <h3 className="text-sm font-black truncate" style={{ color: 'var(--text-primary)' }}>
                        {champ.name}
                      </h3>
                      <div className="text-[10.5px] font-semibold truncate" style={{ color: accentText }}>
                        {ar ? ROLE_LABELS[effectiveRole]?.ar || effectiveRole : ROLE_LABELS[effectiveRole]?.en || effectiveRole}
                      </div>
                    </div>
                  </div>

                  {(ar ? champ.reason : enData?.[(isWr ? 'wrReasons' : 'lolReasons')]?.[`${effectiveRole}:${champ.id}`]) && (
                    <p className="text-[11.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {ar
                        ? champ.reason
                        : enData?.[(isWr ? 'wrReasons' : 'lolReasons')]?.[`${effectiveRole}:${champ.id}`]}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  {coreItems.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-[10px] font-bold" style={{ color: 'var(--text-secondary)' }}>
                        {ar ? 'أهم الأدوات' : 'Core Items'}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {coreItems.map((it) => (
                          <img
                            key={it.id}
                            loading="lazy"
                            decoding="async"
                            src={getItemImg(it.id)}
                            alt={it.name}
                            title={it.name}
                            className="w-8 h-8 rounded-lg object-cover border"
                            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    {!isWr && champ.winRate ? (
                      <span dir="ltr" className="font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
                        {ar ? `نسبة الفوز ${champ.winRate}` : `WR ${champ.winRate}`}
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 font-extrabold" style={{ color: accentText }}>
                      {ar ? 'شوف البيلد' : 'View Build'}
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2) Top 10 Team Compositions */}
      <section className="riot-panel p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Users className="w-5 h-5" style={{ color: accent }} />
              <h2 className="text-lg sm:text-xl font-black" style={{ color: 'var(--text-primary)' }}>
                {ar ? 'أفضل 10 تشكيلات فريق' : 'Top 10 Team Compositions'}
              </h2>
              <span
                className="px-2.5 py-0.5 rounded-md text-[11px] font-extrabold border"
                style={{ borderColor: `${accent}66`, color: accentText, backgroundColor: `${accent}14` }}
              >
                {patchText}
              </span>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {ar
                ? 'اضغط على أي بطل داخل التشكيلة لفتح صفحة البناء والرونز الخاصة به.'
                : 'Click any champion in a composition to open their build and runes page.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllComps((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-extrabold border cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {showAllComps ? (ar ? 'عرض تشكيلة واحدة' : 'Single View') : ar ? 'عرض الـ 10 تشكيلات' : 'Show All 10'}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllComps ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Archetype Selector Chips */}
        {!showAllComps && (
          <div className="flex flex-wrap gap-1.5">
            {comps.map((comp, idx) => {
              const active = idx === activeCompIdx;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setActiveCompIdx(idx)}
                  className="px-3 py-1.5 rounded-md text-[11.5px] font-bold border cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? accent : 'var(--bg-muted)',
                    borderColor: active ? accent : 'var(--border-subtle)',
                    color: active ? (isWr ? '#ffffff' : '#090d14') : 'var(--text-secondary)',
                  }}
                >
                  {idx + 1}. {ar ? comp.titleAr : enData?.[isWr ? 'wrComps' : 'lolComps']?.[comp.id]?.title || comp.styleEn || comp.id}
                </button>
              );
            })}
          </div>
        )}

        <div className="space-y-4">
          {visibleComps.map((comp) => {
            const enComp = !ar ? enData?.[isWr ? 'wrComps' : 'lolComps']?.[comp.id] : undefined;
            const displayTitle = ar ? comp.titleAr : enComp?.title || comp.styleEn || comp.id;
            const displayDifficulty = ar ? comp.difficulty : enComp?.difficulty;
            const displaySynergy = ar ? comp.synergy : enComp?.synergy;
            const displayWinCond = ar ? comp.winCondition : enComp?.winCondition;
            const displayPlan = ar ? comp.plan : enComp?.plan;
            const displayWeakness = ar ? comp.weakness : enComp?.weakness;
            return (
            <article
              key={comp.id}
              className="rounded-2xl p-4 sm:p-5 border space-y-4"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                <div>
                  <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--text-primary)' }}>
                    {displayTitle}
                    {comp.styleEn && displayTitle !== comp.styleEn && (
                      <span dir="ltr" className="ms-2 text-xs font-bold" style={{ color: accentText }}>
                        ({comp.styleEn})
                      </span>
                    )}
                  </h3>
                </div>
                {displayDifficulty && (
                  <span
                    className="px-2.5 py-1 rounded-md text-[11px] font-bold border"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {ar ? `الصعوبة: ${displayDifficulty}` : `Difficulty: ${displayDifficulty}`}
                  </span>
                )}
              </div>

              {/* 5-Champion Lineup */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {comp.members.map((m) => (
                  <button
                    key={`${comp.id}-${m.role}-${m.id}`}
                    type="button"
                    onClick={() => onSelectChampion(m.id)}
                    className="text-start rounded-xl p-3 border space-y-2 cursor-pointer transition-colors hover:opacity-95"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={getPortrait(m.id)}
                        alt={m.name}
                        className="w-11 h-11 rounded-lg object-cover object-top border shrink-0"
                        style={{ borderColor: accent }}
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold truncate" style={{ color: accentText }}>
                          {ar ? ROLE_LABELS[m.role]?.ar || m.role : m.role}
                        </div>
                        <div className="text-xs sm:text-sm font-black truncate" style={{ color: 'var(--text-primary)' }}>
                          {m.name}
                        </div>
                      </div>
                    </div>
                    {m.rune && (
                      <div className="flex items-center gap-1 text-[10.5px] font-bold" style={{ color: 'var(--text-secondary)' }}>
                        <Sparkles className="w-3 h-3 shrink-0" style={{ color: '#d9a84e' }} />
                        <span className="truncate">{m.rune}</span>
                      </div>
                    )}
                    {m.items.length > 0 && (
                      <div className="text-[10.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {m.items.slice(0, 3).join(' • ')}
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* Synergy & Win Condition */}
              {(displaySynergy || displayWinCond) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {displaySynergy && (
                    <div className="rounded-xl p-3.5 border space-y-1" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                      <div className="text-xs font-black flex items-center gap-1.5" style={{ color: accentText }}>
                        <Swords className="w-3.5 h-3.5" />
                        {ar ? 'ليه بيشتغلوا مع بعض؟' : 'Why It Works'}
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {displaySynergy}
                      </p>
                    </div>
                  )}
                  {displayWinCond && (
                    <div className="rounded-xl p-3.5 border space-y-1" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                      <div className="text-xs font-black flex items-center gap-1.5" style={{ color: '#059669' }}>
                        <Trophy className="w-3.5 h-3.5" />
                        {ar ? 'شرط الفوز' : 'Win Condition'}
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {displayWinCond}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Game Phase Plan */}
              {displayPlan && (displayPlan.early || displayPlan.mid || displayPlan.late) && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {[
                    { label: ar ? 'البداية (Early)' : 'Early Game', text: displayPlan.early },
                    { label: ar ? 'منتصف المباراة (Mid)' : 'Mid Game', text: displayPlan.mid },
                    { label: ar ? 'نهاية المباراة (Late)' : 'Late Game', text: displayPlan.late },
                  ].map((phase) =>
                    phase.text ? (
                      <div
                        key={phase.label}
                        className="rounded-xl p-3 border space-y-1"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="text-[11px] font-black" style={{ color: accentText }}>
                          {phase.label}
                        </div>
                        <p className="text-[11.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {phase.text}
                        </p>
                      </div>
                    ) : null
                  )}
                </div>
              )}

              {/* Weakness */}
              {displayWeakness && (
                <div
                  className="rounded-xl p-3 border flex items-start gap-2"
                  style={{
                    backgroundColor: 'rgba(244, 63, 94, 0.08)',
                    borderColor: 'rgba(244, 63, 94, 0.3)',
                  }}
                >
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    <strong className="font-black text-rose-500">{ar ? 'بتتعب قدام إيه؟ ' : 'Weakness: '}</strong>
                    {displayWeakness}
                  </p>
                </div>
              )}
            </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
