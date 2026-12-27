import React from 'react';
import { BookOpen, Compass } from 'lucide-react';
import { navigateRoute } from '../utils/navigation';
import { getChampionLoreProfile } from '../data/championLoreData';
import { CHAMPION_LORE_STORIES } from '../data/championLoreStories';
import { ChampionFullStory } from './ChampionFullStory';
import { getArchiveChampionStory } from '../data/runeterraArchive';
import { StoryRelationshipCards } from './StoryRelationshipCards';
import { getStoryRelationshipEntries } from '../utils/storyRelationshipEntries';
import type { DDragonChampionDetail, DDragonChampionSummary } from '../services/riotApi';
import type { Lang } from '../types';

interface ChampionLoreTabProps {
  activeChamp: DDragonChampionSummary;
  allChampions: DDragonChampionSummary[];
  champDetail: DDragonChampionDetail | null;
  loadingDetail: boolean;
  accentText: string;
  lang: Lang;
  onOpenChampById: (id: string) => void;
}

export const ChampionLoreTab: React.FC<ChampionLoreTabProps> = ({
  activeChamp,
  allChampions,
  champDetail,
  loadingDetail,
  accentText,
  lang,
  onOpenChampById,
}) => {
  const loreProfile = getChampionLoreProfile(activeChamp.id, activeChamp.tags || [], activeChamp.name);
  const archiveStory = getArchiveChampionStory(activeChamp.id, activeChamp.name);
  const championStory = CHAMPION_LORE_STORIES[activeChamp.id];
  const relationshipCopy = lang !== 'en' ? loreProfile.relationshipsAr : loreProfile.relationshipsEn;
  const authoredStoryText = championStory
    ? [
        lang === 'en' ? championStory.openingEn : championStory.openingAr,
        lang === 'en' ? championStory.turningPointEn : championStory.turningPointAr,
        lang === 'en' ? championStory.presentEn : championStory.presentAr,
      ]
    : lang !== 'en'
      ? archiveStory?.paragraphsAr || []
      : [];
  const relationshipCandidates = [...new Set([...loreProfile.allies, ...loreProfile.rivals, ...loreProfile.related])]
    .flatMap((id) => {
      const champion = allChampions.find((item) => item.id.toLowerCase() === id.toLowerCase());
      if (!champion) return [];
      return [{
        id: champion.id,
        name: champion.name,
        nameAr: getArchiveChampionStory(champion.id, champion.name)?.nameAr,
      }];
    });
  const relationshipEntries = getStoryRelationshipEntries(
    relationshipCandidates.map((champion) => champion.id),
    relationshipCandidates,
    [relationshipCopy, ...authoredStoryText]
  );
  const hasRelationshipSection = relationshipEntries.length > 0;

  return (
    <div className="space-y-6">
      <section className="riot-panel p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <h2 className="text-base sm:text-lg font-black flex items-center gap-2" style={{ color: accentText }}>
              <BookOpen className="w-4 h-4" />
              <span>{lang !== 'en' ? `قصة ${activeChamp.name}` : `${activeChamp.name} Lore`}</span>
            </h2>
            <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {activeChamp.title}
            </div>
          </div>
          <span
            className="px-3 py-1 rounded-full text-xs font-extrabold border"
            style={{
              borderColor: `${loreProfile.region.color}55`,
              color: loreProfile.region.color,
              backgroundColor: `${loreProfile.region.color}14`,
            }}
          >
            {lang !== 'en' ? loreProfile.region.nameAr : loreProfile.region.nameEn}
          </span>
        </div>

        <ChampionFullStory
          championKey={activeChamp.id}
          championName={activeChamp.name}
          accentColor={loreProfile.region.color}
          lang={lang}
          defaultExpanded
          fallback={
            lang !== 'en' && archiveStory && !championStory ? (
              <article className="mx-auto max-w-[72ch] py-2 space-y-5">
                <div className="pb-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.09)' }}>
                  <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--text-primary)' }}>{archiveStory.titleAr}</h3>
                  <p className="text-xs font-bold mt-1" style={{ color: 'var(--brand-gold)' }}>{archiveStory.epithetAr}</p>
                </div>
                <div className="space-y-5">
                  {archiveStory.paragraphsAr.map((paragraph, index) => (
                    <p key={index} className="text-[16px] leading-[2.1]" style={{ color: '#d8dde6' }}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ) : championStory ? (
              <article className="mx-auto max-w-[72ch] py-2 space-y-6">
                {(['opening', 'turningPoint', 'present'] as const).map((part, index) => {
                  const copy = championStory[`${part}${lang === 'en' ? 'En' : 'Ar'}`];
                  const labelsAr = ['البداية', 'اللحظة الفاصلة', 'حكايته الآن'];
                  const labelsEn = ['Where it begins', 'The turning point', 'Where the story stands'];
                  return (
                    <section key={part} className="space-y-2">
                      <h4 className="text-xs font-black" style={{ color: loreProfile.region.color }}>{lang !== 'en' ? labelsAr[index] : labelsEn[index]}</h4>
                      {copy.split(/\n\s*\n/).filter(Boolean).map((paragraph, paragraphIndex) => (
                        <p key={paragraphIndex} className="text-[16px] leading-[2.1]" style={{ color: '#d8dde6' }}>{paragraph}</p>
                      ))}
                    </section>
                  );
                })}
              </article>
            ) : (
              <div className="mx-auto max-w-[72ch] py-2 space-y-3">
                <p className="text-[16px] font-medium leading-[2.0]" style={{ color: '#f8fafc' }}>
                  {lang !== 'en' ? loreProfile.summaryAr : loreProfile.summaryEn}
                </p>
                {loadingDetail ? (
                  <p className="py-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {lang !== 'en' ? 'جاري تحميل القصة...' : 'Loading lore...'}
                  </p>
                ) : (
                  <p className="text-[15px] leading-[2.0]" style={{ color: '#d8dde6' }}>
                    {champDetail?.lore || activeChamp.blurb}
                  </p>
                )}
              </div>
            )
          }
        />

        {hasRelationshipSection && (
          <StoryRelationshipCards
            entries={relationshipEntries}
            lang={lang === 'en' ? 'en' : 'ar'}
            onOpen={onOpenChampById}
            accentColor={loreProfile.region.color}
          />
        )}

        <button
          type="button"
          onClick={() => navigateRoute(`/lore/${loreProfile.region.id}`)}
          className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl text-sm font-black cursor-pointer transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--brand-gold)', color: '#0b0d12' }}
        >
          <Compass className="w-4 h-4" />
          {lang !== 'en' ? 'استكشف العالم' : 'Explore the world'}
        </button>
      </section>
    </div>
  );
};

export default ChampionLoreTab;
