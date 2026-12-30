import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Search,
  Sparkles,
  X,
  ChevronsDownUp,
  ChevronsUpDown,
} from 'lucide-react';
import {
  LOL_TIPS_GUIDE,
  LOL_TIP_CATEGORIES,
  type LolTipItem,
  type TipCategoryId,
} from '../data/lolTipsGuideData';
import { DDRAGON_VERSION, getChampIcon, getItemIcon } from '../data/cdn';
import type { Lang } from '../types';

interface TipsGuideViewProps {
  lang: Lang;
}

const ChampAvatar: React.FC<{ champKey: string }> = ({ champKey }) => {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const label = champKey.replace(/([a-z])([A-Z])/g, '$1 $2');
  return (
    <span
      title={label}
      className="inline-flex items-center gap-1.5 rounded-md border py-0.5 pe-2 ps-0.5 text-[11px] font-medium"
      style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
    >
      <img
        src={getChampIcon(champKey)}
        alt={label}
        decoding="async"
        onError={() => setFailed(true)}
        className="h-5 w-5 rounded-full object-cover ring-1 ring-white/15"
      />
      <bdi dir="ltr">{label}</bdi>
    </span>
  );
};

const ItemThumb: React.FC<{ itemId: string }> = ({ itemId }) => {
  const [failed, setFailed] = useState(false);
  const src = getItemIcon(itemId, DDRAGON_VERSION);
  if (!src || failed) return null;
  return (
    <img
      src={src}
      alt={`Item ${itemId}`}
      decoding="async"
      onError={() => setFailed(true)}
      className="h-7 w-7 rounded-md border border-[#d9a84e]/35 bg-black/40 object-cover shadow-sm"
    />
  );
};

export const TipsGuideView: React.FC<TipsGuideViewProps> = ({ lang }) => {
  const ar = lang !== 'en';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | TipCategoryId>('all');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(['tip-1', 'tip-5'])
  );
  const [enTips, setEnTips] = useState<Record<string, { title: string; summary: string; paragraphs: string[]; bullets?: string[]; keyRule?: string }> | null>(null);

  useEffect(() => {
    if (ar || enTips) return;
    let alive = true;
    fetch('/data/en/tips-guide-en.json?v=20261227o')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (alive && j) setEnTips(j);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [ar, enTips]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: LOL_TIPS_GUIDE.length };
    for (const tip of LOL_TIPS_GUIDE) {
      map[tip.category] = (map[tip.category] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOL_TIPS_GUIDE.filter((tip) => {
      if (category !== 'all' && tip.category !== category) return false;
      if (!q) return true;
      const et = enTips?.[tip.id];
      const hay = [
        tip.titleAr,
        tip.summaryAr,
        ...tip.paragraphsAr,
        ...(tip.bulletsAr || []),
        tip.keyRuleAr || '',
        et?.title || '',
        et?.summary || '',
        ...(et?.paragraphs || []),
        ...(et?.bullets || []),
        et?.keyRule || '',
        ...(tip.tags || []),
        ...(tip.champions || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, category, enTips]);

  const grouped = useMemo(() => {
    return LOL_TIP_CATEGORIES.map((cat) => ({
      ...cat,
      tips: filtered.filter((t) => t.category === cat.id),
    })).filter((g) => g.tips.length > 0);
  }, [filtered]);

  const isSearching = query.trim().length > 0;
  const allVisibleExpanded =
    filtered.length > 0 && filtered.every((t) => expandedIds.has(t.id));

  const toggleTip = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllVisible = () => {
    if (allVisibleExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(filtered.map((t) => t.id)));
    }
  };

  const renderCard = (tip: LolTipItem, catColor: string) => {
    const et = !ar ? enTips?.[tip.id] : undefined;
    const title = ar ? tip.titleAr : et?.title || '';
    const summary = ar ? tip.summaryAr : et?.summary || '';
    const paragraphs = ar ? tip.paragraphsAr : et?.paragraphs || [];
    const bullets = ar ? tip.bulletsAr : et?.bullets;
    const keyRule = ar ? tip.keyRuleAr : et?.keyRule;
    if (!ar && !et) return null;
    const expanded = isSearching || expandedIds.has(tip.id);
    const hasMedia =
      (tip.champions && tip.champions.length > 0) ||
      (tip.itemIds && tip.itemIds.length > 0);

    return (
      <article
        key={tip.id}
        id={tip.id}
        className="riot-panel overflow-hidden rounded-xl transition-colors"
        style={{
          borderColor: expanded ? `${catColor}55` : undefined,
        }}
      >
        <button
          type="button"
          onClick={() => toggleTip(tip.id)}
          aria-expanded={expanded}
          className="flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-4 text-start sm:px-5"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex h-6 min-w-[28px] items-center justify-center rounded-md px-1.5 text-[11px] font-black tabular-nums"
                style={{
                  backgroundColor: `${catColor}1f`,
                  color: catColor,
                  border: `1px solid ${catColor}45`,
                }}
              >
                {String(tip.num).padStart(2, '0')}
              </span>
              <h3
                className="text-[15px] font-bold leading-snug sm:text-base"
                style={{ color: 'var(--text-primary)' }}
              >
                {title}
              </h3>
            </div>
            <p
              className="mt-1.5 text-[13px] leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {summary}
            </p>
            {hasMedia && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {tip.champions?.map((champ) => (
                  <ChampAvatar key={champ} champKey={champ} />
                ))}
                {tip.itemIds && tip.itemIds.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {tip.itemIds.map((itemId) => (
                      <ItemThumb key={itemId} itemId={itemId} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <span
            className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-transform"
            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)', color: 'var(--text-secondary)' }}
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </span>
        </button>

        {expanded && (
          <div className="border-t px-4 pb-5 pt-4 sm:px-5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="space-y-3">
              {paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-[14px] leading-7"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {p}
                </p>
              ))}
            </div>

            {bullets && bullets.length > 0 && (
              <ul className="mt-4 space-y-2 rounded-md border p-3.5 sm:p-4" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}>
                {bullets.map((b, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13.5px] leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: catColor }}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {keyRule && (
              <div className="mt-4 flex items-start gap-2.5 rounded-md border px-3.5 py-3" style={{ borderColor: 'color-mix(in srgb, var(--brand-gold) 35%, transparent)', backgroundColor: 'color-mix(in srgb, var(--brand-gold) 10%, transparent)' }}>
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--brand-gold)' }} />
                <div className="text-[13px] leading-relaxed">
                  <span className="font-bold" style={{ color: 'var(--gold-text)' }}>
                    {ar ? 'القاعدة الذهبية: ' : 'Key rule: '}
                  </span>
                  <span style={{ color: 'var(--text-primary)' }}>
                    {keyRule}
                  </span>
                </div>
              </div>
            )}

            {tip.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {tip.tags
                  .filter((tag) => ar || !/[\u0600-\u06FF]/.test(tag))
                  .slice(0, 6)
                  .map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center rounded-md border px-3 py-0.5 text-[11px] font-medium transition-colors"
                    style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                  >
                    <bdi dir={/^[a-z0-9\s'-]+$/i.test(tag) ? 'ltr' : 'rtl'}>#{tag}</bdi>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="page-wrap page-stack pb-16">
      <header className="riot-panel px-5 py-6 sm:px-6 sm:py-7 mt-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border px-3 py-1 text-[11px] font-bold" style={{ borderColor: 'color-mix(in srgb, var(--brand-gold) 35%, transparent)', backgroundColor: 'color-mix(in srgb, var(--brand-gold) 10%, transparent)', color: 'var(--gold-text)' }}>
              <Lightbulb className="h-3.5 w-3.5" />
              <span>League of Legends</span>
            </div>
            <h1
              className="mt-3 text-2xl font-black sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {ar ? 'دليل النصائح والتريكات' : 'Tips & Tricks Guide'}
            </h1>
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {ar
                ? 'نصائح عملية مقسّمة حسب احتياجك داخل المباراة: الإعدادات، والغابة، والمسار، والتخطيط العام، والقتالات الجماعية، والأدوات، والأبطال، والقرارات الحاسمة.'
                : 'Practical League of Legends tips organized by what you need in game: settings, jungle, macro, teamfights, items, champions, and mindset.'}
            </p>
          </div>
          <div className="flex items-center gap-3 text-center">
            <div className="rounded-md border px-3.5 py-2" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}>
              <div className="text-lg font-black tabular-nums" style={{ color: 'var(--gold-text)' }}>
                {LOL_TIPS_GUIDE.length}
              </div>
              <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                {ar ? 'نصيحة' : 'Tips'}
              </div>
            </div>
            <div className="rounded-md border px-3.5 py-2" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}>
              <div className="text-lg font-black tabular-nums" style={{ color: 'var(--game-wr-text)' }}>
                {LOL_TIP_CATEGORIES.length}
              </div>
              <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                {ar ? 'أقسام' : 'Sections'}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div
            className="flex flex-1 items-center gap-2 rounded-lg border px-3 py-2.5"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <Search
              className="h-4 w-4 shrink-0"
              style={{ color: 'var(--text-secondary)' }}
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                ar
                  ? 'ابحث في النصائح (مثال: جانجل، كايت، دراجون، Shaco، Randuin)...'
                  : 'Search tips (e.g. jungle, kite, dragon, Shaco, Randuin)...'
              }
              aria-label={ar ? 'بحث في النصائح والتريكات' : 'Search tips and tricks'}
              className="w-full bg-transparent text-sm outline-none"
              style={{ color: 'var(--text-primary)' }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={ar ? 'مسح البحث' : 'Clear search'}
                className="shrink-0 cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {!isSearching && filtered.length > 0 && (
            <button
              type="button"
              onClick={toggleAllVisible}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3.5 py-2.5 text-[12px] font-semibold transition-colors"
              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
            >
              {allVisibleExpanded ? (
                <>
                  <ChevronsDownUp className="h-4 w-4 text-[#d9a84e]" />
                  <span>{ar ? 'طي الكل' : 'Collapse all'}</span>
                </>
              ) : (
                <>
                  <ChevronsUpDown className="h-4 w-4 text-[#d9a84e]" />
                  <span>{ar ? 'فتح الكل' : 'Expand all'}</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-[12px] font-semibold transition-colors"
            style={{
              borderColor:
                category === 'all' ? 'var(--accent-gold, #d9a84e)' : 'var(--border-subtle)',
              color:
                category === 'all' ? '#f3cf7a' : 'var(--text-secondary)',
              backgroundColor:
                category === 'all' ? 'rgba(217, 168, 78, 0.12)' : 'transparent',
            }}
          >
            <span>{ar ? 'الكل' : 'All'}</span>
            <span className="opacity-75 tabular-nums">({categoryCounts.all})</span>
          </button>
          {LOL_TIP_CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-[12px] font-semibold transition-colors"
                style={{
                  borderColor: active ? `${c.color}90` : 'var(--border-subtle)',
                  color: active ? c.color : 'var(--text-secondary)',
                  backgroundColor: active ? `${c.color}18` : 'transparent',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: c.color }}
                />
                <span>{ar ? c.ar : c.en}</span>
                <span className="opacity-75 tabular-nums">
                  ({categoryCounts[c.id] || 0})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {grouped.length === 0 ? (
        <div className="riot-panel rounded-xl py-12 text-center">
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {ar
              ? 'لا توجد نصيحة مطابقة لبحثك. جرّب كلمة أخرى أو امسح البحث.'
              : 'No tips match your search. Try another word or clear the filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className="mt-3 cursor-pointer rounded-lg border border-[#d9a84e]/40 bg-[#d9a84e]/10 px-4 py-1.5 text-xs font-bold text-[#f3cf7a]"
          >
            {ar ? 'عرض كل النصائح' : 'Show all tips'}
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map((group) => (
            <section key={group.id} id={`tips-${group.id}`}>
              <div className="section-head flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-5 w-1 rounded-full"
                    style={{ backgroundColor: group.color }}
                  />
                  <h2 className="section-head__title">
                    {ar ? group.ar : group.en}
                  </h2>
                </div>
                <span
                  className="text-xs font-semibold tabular-nums"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {group.tips.length}{' '}
                  {ar ? (group.tips.length === 1 ? 'نصيحة' : 'نصائح') : 'tips'}
                </span>
              </div>
              <div className="space-y-3">
                {group.tips.map((tip) => renderCard(tip, group.color))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

