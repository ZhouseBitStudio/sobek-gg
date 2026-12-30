import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Crosshair, Globe2, Map as MapIcon, Package, Search, Shield, Swords, Trophy, Tv, Users } from 'lucide-react';
import { TOURNAMENTS_DATA } from '../data/tournamentsData';
import { WILD_RIFT_ITEMS_DB } from '../data/wildRiftItems';
import { RUNETERRA_REGIONS } from '../data/championLoreData';
import { type DDragonChampionSummary, type DDragonItemInfo, type ValorantApiAgent, type ValorantApiMap, type ValorantApiWeapon, fetchValorantMaps, fetchValorantWeapons } from '../services/riotApi';
import type { CreatorProfile, Lang, NavSection } from '../types';
import { matchesSearch, normalizeSearchQuery, scoreSearchMatch } from '../utils/searchMatch';
import { lolItemUrlSegment } from '../data/lolItemSlugs';
import { getItemIcon } from '../data/cdn';

export interface SearchSuggestion {
  id: string;
  category: 'champion' | 'agent' | 'weapon' | 'map' | 'story' | 'region' | 'item' | 'player' | 'page' | 'creator' | 'team' | 'tournament';
  title: string;
  subtitle: string;
  href: string;
  image?: string;
}

export function buildGlobalSearchMatches(
  rawQuery: string,
  lang: Lang,
  allChampions: DDragonChampionSummary[],
  allItems: Record<string, DDragonItemInfo>,
  allAgents: ValorantApiAgent[],
  creators: CreatorProfile[],
  limitPerGroup = 12,
  allWeapons: ValorantApiWeapon[] = [],
  allMaps: ValorantApiMap[] = []
): SearchSuggestion[] {
  const q = rawQuery.trim();
  // A query that cleans down to nothing ("!!!", "---", spaces) is zero
  // results. matchesSearch alone would treat it as "match everything".
  if (!q || !normalizeSearchQuery(q)) return [];

  type ScoredSuggestion = SearchSuggestion & { score: number };
  const results: ScoredSuggestion[] = [];
  const bestScore = (fields: Array<string | undefined | null>, query: string): number =>
    fields.reduce((best, field) => (field ? Math.max(best, scoreSearchMatch(field, query)) : best), 0);
  const pushScored = (score: number, suggestion: SearchSuggestion) => {
    if (score > 0) results.push({ ...suggestion, score });
  };
  // Keep the strongest matches per group, exact before fuzzy.
  const topScored = <T,>(items: T[], scoreOf: (item: T) => number): Array<{ item: T; score: number }> =>
    items
      .map((item, index) => ({ item, index, score: scoreOf(item) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, limitPerGroup)
      .map(({ item, score }) => ({ item, score }));

  // Exact intent pages should outrank fuzzy creator matches.
  const queryHasBuildIntent = /\b(build|builds)\b|بيلد|بناء/i.test(q);
  const queryWithoutBuildIntent = q.replace(/\b(build|builds)\b|بيلد|بناء/gi, ' ').trim();
  const queryHasWildRiftItemsIntent = /wild\s*rift\s*items|items\s*wild\s*rift|أدوات\s*وايلد\s*ريفت|ايتيمات\s*وايلد/i.test(q);
  const requestedYear = q.match(/\b(20\d{2})\b/)?.[1];
  // Story intent: "قصة ياسو" / "Yasuo story" / "lore Yasuo" -> story cards.
  const queryHasStoryIntent = /(^|\s)(قصة|قصه|حكاية|حكايه|story|lore)(\s|$)/i.test(q);
  const queryWithoutStoryIntent = q
    .replace(/(^|\s)(قصة|قصه|حكاية|حكايه|story|lore)(?=\s|$)/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (queryHasWildRiftItemsIntent) {
    results.push({ id: 'page-wild-rift-items', category: 'page', title: lang !== 'en' ? 'موسوعة أدوات وايلد ريفت' : 'Wild Rift Items Encyclopedia', subtitle: lang !== 'en' ? 'صفحة الأدوات' : 'Items page', href: '/items/wild-rift', score: 100 });
  }

  // "نصل اللانهاية (Infinity Edge)" must not become "... (Infinity Edge) (Infinity Edge)".
  const bilingualTitle = (arName: string, enName?: string): string => {
    if (!enName || arName.toLowerCase().includes(enName.toLowerCase())) return arName;
    return `${arName} (${enName})`;
  };

  // 1. Champions (nameEn covers "Wukong" while the Arabic UI shows "ووكونغ";
  // scoreSearchMatch covers Arabic spelling variants and small typos).
  // With story intent the champion name is what remains after removing
  // قصة/story, so "قصة ياسو" still finds Yasuo.
  const champQuery = queryHasStoryIntent && queryWithoutStoryIntent ? queryWithoutStoryIntent : rawQuery;
  const champMatches = topScored(allChampions, (c) =>
    bestScore([c.name, c.nameEn, c.id, c.title], champQuery)
  );
  for (const { item: c, score } of champMatches) {
    pushScored(score, {
      id: `champ-${c.id}`,
      category: 'champion',
      title: c.name,
      subtitle: c.id === 'Norra' ? (lang !== 'en' ? 'بطلة وايلد ريفت' : 'Wild Rift champion') : lang !== 'en' ? 'بطل LoL PC / وايلد ريفت' : `Champion • ${c.title}`,
      href: c.id === 'Norra' ? '/wild-rift/all/Norra' : `/lol-pc/all/${c.id}`,
      image: `/champs/${c.id}.webp`,
    });
    if (queryHasStoryIntent && c.id !== 'Norra') {
      pushScored(score, {
        id: `story-${c.id}`,
        category: 'story',
        title: lang !== 'en' ? `قصة ${c.name}` : `${c.nameEn || c.name} Story`,
        subtitle: lang !== 'en' ? 'قصة البطل في رونتيرا' : 'Champion story in Runeterra',
        href: `/lore/champion/${encodeURIComponent(c.id)}`,
        image: `/champs/${c.id}.webp`,
      });
    }
  }

  if (queryHasBuildIntent) {
    const ahri = allChampions.find((c) => /^(ahri|آري|أهري)$/i.test(c.nameEn || c.name || c.id));
    if (ahri && matchesSearch('Ahri آري أهري اهري', queryWithoutBuildIntent)) {
      results.unshift({ id: 'page-ahri-build', category: 'page', title: lang !== 'en' ? 'بيلد آري' : 'Ahri Build', subtitle: lang !== 'en' ? 'بناء البطل LoL PC' : 'LoL PC champion build', href: '/lol-pc/builds/Ahri', image: `/champs/${ahri.id}.webp`, score: 100 });
    }
  }

  // 1b. Runeterra regions ("أيونيا" / "Ionia" / "قصة أيونيا").
  const regionQuery = queryHasStoryIntent && queryWithoutStoryIntent ? queryWithoutStoryIntent : rawQuery;
  const regionMatches = topScored(Object.values(RUNETERRA_REGIONS), (region) =>
    bestScore([region.nameAr, region.nameEn, region.id], regionQuery)
  );
  for (const { item: region, score } of regionMatches) {
    pushScored(score, {
      id: `region-${region.id}`,
      category: 'region',
      title: lang !== 'en' ? bilingualTitle(region.nameAr, region.nameEn) : region.nameEn,
      subtitle: lang !== 'en' ? 'منطقة في رونتيرا' : 'Runeterra region',
      href: `/lore/${region.id}`,
      image: region.imageUrl,
    });
  }

  // 2. VALORANT Agents (Arabic + English names; English slug, UUID fallback)
  const agentSlug = (a: ValorantApiAgent): string => {
    const slug = (a.displayNameEn || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return slug || a.uuid;
  };
  const agentMatches = topScored(allAgents, (a) =>
    bestScore([a.displayName, a.displayNameEn, a.role?.displayName, a.role?.displayNameEn], rawQuery)
  );
  for (const { item: a, score } of agentMatches) {
    pushScored(score, {
      id: `agent-${a.uuid}`,
      category: 'agent',
      title: lang !== 'en' ? bilingualTitle(a.displayName, a.displayNameEn) : a.displayName,
      subtitle: lang !== 'en' ? `عميل VALORANT • ${a.role?.displayName || ''}` : `VALORANT Agent • ${a.role?.displayName || ''}`,
      href: `/valorant/agents/${agentSlug(a)}`,
      image: a.displayIcon,
    });
  }

  // 2b. VALORANT weapons (link by name, like the weapons page itself)
  const weaponMatches = topScored(allWeapons, (w) =>
    bestScore([w.displayName, w.displayNameEn, w.shopData?.categoryText], rawQuery)
  );
  for (const { item: w, score } of weaponMatches) {
    pushScored(score, {
      id: `weapon-${w.uuid}`,
      category: 'weapon',
      title: lang !== 'en' ? bilingualTitle(w.displayName, w.displayNameEn) : w.displayName,
      subtitle: lang !== 'en' ? 'سلاح VALORANT' : 'VALORANT Weapon',
      href: `/valorant/weapons/${encodeURIComponent(w.displayNameEn || w.displayName)}`,
      image: w.displayIcon,
    });
  }

  // 2c. VALORANT maps (the maps page has no per-map route yet)
  const mapMatches = topScored(allMaps, (m) =>
    bestScore([m.displayName, m.displayNameEn], rawQuery)
  );
  for (const { item: m, score } of mapMatches) {
    pushScored(score, {
      id: `map-${m.uuid}`,
      category: 'map',
      title: lang !== 'en' ? bilingualTitle(m.displayName, m.displayNameEn) : m.displayName,
      subtitle: lang !== 'en' ? 'خريطة VALORANT' : 'VALORANT Map',
      href: '/valorant/maps',
      image: m.listViewIcon || m.displayIcon || m.splash,
    });
  }

  // 3. Items (Wild Rift + LoL PC) — deduplicated across WR/LoL by normalized English name
  const seenWrItems = new Set<string>();
  const wrCandidates = Object.values(WILD_RIFT_ITEMS_DB).filter((it) => {
    const k = (it.name || '').trim().toLowerCase();
    if (!k || seenWrItems.has(k)) return false;
    seenWrItems.add(k);
    return true;
  });
  const wrMatches = topScored(wrCandidates, (it) => bestScore([it.name, it.nameAr], rawQuery));
  for (const { item: it, score } of wrMatches) {
    pushScored(score, {
      id: `wr-item-${it.name}`,
      category: 'item',
      title: lang !== 'en' ? bilingualTitle(it.nameAr, it.name) : it.name,
      subtitle: lang !== 'en' ? 'أداة وايلد ريفت' : 'Wild Rift Item',
      href: `/items/wild-rift/${encodeURIComponent(it.name)}`,
      image: getItemIcon(it.id) || undefined,
    });
  }

  const seenLolItems = new Set<string>();
  const lolCandidates: Array<{ id: string; info: DDragonItemInfo }> = [];
  for (const [id, info] of Object.entries(allItems)) {
    if (!info.name) continue;
    const dedupeKey = (info.nameEn || info.name).trim().toLowerCase();
    if (seenLolItems.has(dedupeKey)) continue;
    seenLolItems.add(dedupeKey);
    lolCandidates.push({ id, info });
  }
  const lolMatches = topScored(lolCandidates, ({ info }) =>
    bestScore([info.name, info.nameEn], rawQuery)
  );
  for (const { item: { id, info }, score } of lolMatches) {
    pushScored(score, {
      id: `lol-item-${id}`,
      category: 'item',
      title: lang !== 'en' && info.nameEn ? bilingualTitle(info.name, info.nameEn) : info.name,
      subtitle: lang !== 'en' ? 'أداة LoL PC' : 'LoL PC Item',
      href: `/items/lol-pc/${encodeURIComponent(lolItemUrlSegment(id))}`,
      image: getItemIcon(id) || undefined,
    });
  }

  // 4. Creators & Teams
  const creatorMatches = topScored(creators, (c) =>
    bestScore([c.name, c.nameAr, c.handle, c.specialtyAr, c.specialtyEn], rawQuery)
  );
  for (const { item: c, score } of creatorMatches) {
    const g = c.games[0] || 'lol-pc';
    const isTeam = c.kind === 'team';
    pushScored(score, {
      id: `creator-${c.id}`,
      category: isTeam ? 'team' : 'creator',
      title: lang !== 'en' ? c.nameAr || c.name : c.name,
      subtitle: isTeam
        ? lang !== 'en'
          ? `فريق إيسبورتس • ${c.handle}`
          : `Esports Team • ${c.handle}`
        : lang !== 'en'
          ? `صانع محتوى • ${c.handle}`
          : `Content Creator • ${c.handle}`,
      href: isTeam
        ? `/esports/teams/${g}/profile/${encodeURIComponent(c.id.replace(/^creator-/, ''))}`
        : `/streamers/${g}/${encodeURIComponent(c.id.replace(/^creator-/, ''))}`,
      image: c.avatarUrl,
    });
  }

  // Player names come from tournament rosters and take precedence over creator
  // profiles that happen to use the same handle (for example Faker).
  const playerMatches = TOURNAMENTS_DATA
    .filter((t) => !requestedYear || t.year.includes(requestedYear))
    .flatMap((t) => t.roster.map((player) => ({ t, player })))
    .map((entry) => ({ ...entry, score: bestScore([entry.player.ign, entry.player.realName], rawQuery) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) =>
      b.score - a.score ||
      Number(b.t.year.match(/20\d{2}/)?.[0] || 0) - Number(a.t.year.match(/20\d{2}/)?.[0] || 0)
    );
  const seenPlayers = new Set<string>();
  for (const { t, player, score } of playerMatches) {
    const key = player.ign.toLowerCase();
    if (seenPlayers.has(key)) continue;
    seenPlayers.add(key);
    pushScored(score, { id: `player-${key}`, category: 'player', title: player.ign, subtitle: lang !== 'en' ? `لاعب ${t.game === 'lol-pc' ? 'LoL PC' : t.game} • ${t.year}` : `${t.game} player • ${t.year}`, href: `/esports/tournaments/${t.game}/${t.id}` });
    const rosterTeam = creators.find((c) => c.kind === 'team' && c.games.includes(t.game) && matchesSearch(c.name, t.winner));
    if (rosterTeam) {
      pushScored(score, { id: `team-${rosterTeam.id}`, category: 'team', title: lang !== 'en' ? rosterTeam.nameAr || rosterTeam.name : rosterTeam.name, subtitle: lang !== 'en' ? `فريق • ${rosterTeam.handle}` : `Esports Team • ${rosterTeam.handle}`, href: `/esports/teams/${t.game}/profile/${encodeURIComponent(rosterTeam.id.replace(/^creator-/, ''))}`, image: rosterTeam.avatarUrl });
    }
    if (seenPlayers.size >= limitPerGroup) break;
  }

  // 5. Tournaments
  const tourneyMatches = topScored(
    TOURNAMENTS_DATA.filter((t) => !requestedYear || t.year.includes(requestedYear)),
    (t) => bestScore([t.nameAr, t.nameEn, t.winner, t.location, ...(t.participatingTeams || [])], rawQuery)
  );
  for (const { item: t, score } of tourneyMatches) {
    pushScored(score, {
      id: `tourney-${t.id}`,
      category: 'tournament',
      title: lang !== 'en' ? t.nameAr : t.nameEn,
      subtitle: lang !== 'en' ? `بطولة ${t.year} • البطل: ${t.winner}` : `${t.year} Tournament • Winner: ${t.winner}`,
      href: `/esports/tournaments/${t.game}/${t.id}`,
    });
  }

  // Exact before fuzzy overall (the header/home suggestions take the first
  // few), and when something matched exactly, fuzzy-only results are noise:
  // drop them. Prefix/substring matches stay.
  const hasExact = results.some((r) => r.score >= 100);
  const ranked = results
    .map((r, index) => ({ r, index }))
    .filter(({ r }) => !hasExact || r.score >= 60)
    .sort((a, b) => b.r.score - a.r.score || a.index - b.index)
    .map(({ r }) => r);

  // De-duplicate by destination so the same Wild Rift item or page never shows
  // up twice when two data sources share a name. Maps share one destination
  // (/valorant/maps), so they dedupe by their own id instead.
  const seenHref = new Set<string>();
  return ranked
    .filter((r) => {
      const key = r.category === 'map' ? r.id : r.href;
      if (seenHref.has(key)) return false;
      seenHref.add(key);
      return true;
    })
    .map(({ score: _score, ...suggestion }) => suggestion);
}

interface GlobalSearchViewProps {
  query: string;
  lang: Lang;
  allChampions: DDragonChampionSummary[];
  allItems: Record<string, DDragonItemInfo>;
  allAgents: ValorantApiAgent[];
  creators: CreatorProfile[];
  /** Optional: when App already has them. Otherwise the search page fetches
      weapons/maps itself once, so weapon/map search works either way. */
  allWeapons?: ValorantApiWeapon[];
  allMaps?: ValorantApiMap[];
  onSearchChange: (q: string) => void;
  onNavigate: (section: NavSection) => void;
}

export const GlobalSearchView: React.FC<GlobalSearchViewProps> = ({
  query,
  lang,
  allChampions,
  allItems,
  allAgents,
  creators,
  allWeapons,
  allMaps,
  onSearchChange,
  onNavigate,
}) => {
  const BackIcon = lang !== 'en' ? ArrowRight : ArrowLeft;
  const [fetchedWeapons, setFetchedWeapons] = useState<ValorantApiWeapon[]>([]);
  const [fetchedMaps, setFetchedMaps] = useState<ValorantApiMap[]>([]);
  useEffect(() => {
    if (allWeapons && allMaps) return;
    let active = true;
    if (!allWeapons) {
      fetchValorantWeapons(lang).then((weapons) => {
        if (active) setFetchedWeapons(weapons);
      }).catch(() => {});
    }
    if (!allMaps) {
      fetchValorantMaps(lang).then((maps) => {
        if (active) setFetchedMaps(maps);
      }).catch(() => {});
    }
    return () => {
      active = false;
    };
  }, [allWeapons, allMaps, lang]);
  const weapons = allWeapons ?? fetchedWeapons;
  const maps = allMaps ?? fetchedMaps;
  const results = useMemo(
    () => buildGlobalSearchMatches(query, lang, allChampions, allItems, allAgents, creators, 24, weapons, maps),
    [query, lang, allChampions, allItems, allAgents, creators, weapons, maps]
  );

  const grouped = useMemo(() => {
    return {
      champions: results.filter((r) => r.category === 'champion'),
      stories: results.filter((r) => r.category === 'story'),
      regions: results.filter((r) => r.category === 'region'),
      pages: results.filter((r) => r.category === 'page'),
      agents: results.filter((r) => r.category === 'agent'),
      weapons: results.filter((r) => r.category === 'weapon'),
      maps: results.filter((r) => r.category === 'map'),
      items: results.filter((r) => r.category === 'item'),
      players: results.filter((r) => r.category === 'player'),
      teams: results.filter((r) => r.category === 'team'),
      creators: results.filter((r) => r.category === 'creator'),
      tournaments: results.filter((r) => r.category === 'tournament'),
    };
  }, [results]);

  const groups: {
    key: keyof typeof grouped;
    labelAr: string;
    labelEn: string;
    icon: React.ReactNode;
  }[] = [
    { key: 'champions', labelAr: 'الأبطال', labelEn: 'Champions', icon: <Shield className="w-4 h-4 text-[var(--amber-text)]" /> },
    { key: 'stories', labelAr: 'القصص', labelEn: 'Stories', icon: <BookOpen className="w-4 h-4 text-[var(--amber-text)]" /> },
    { key: 'regions', labelAr: 'مناطق رونتيرا', labelEn: 'Runeterra Regions', icon: <Globe2 className="w-4 h-4 text-[var(--amber-text)]" /> },
    { key: 'pages', labelAr: 'الصفحات', labelEn: 'Pages', icon: <Search className="w-4 h-4 text-[var(--amber-text)]" /> },
    { key: 'agents', labelAr: 'عملاء فالورانت', labelEn: 'VALORANT Agents', icon: <Crosshair className="w-4 h-4 text-[var(--game-val-text)]" /> },
    { key: 'weapons', labelAr: 'أسلحة فالورانت', labelEn: 'VALORANT Weapons', icon: <Swords className="w-4 h-4 text-[var(--game-val-text)]" /> },
    { key: 'maps', labelAr: 'خرائط فالورانت', labelEn: 'VALORANT Maps', icon: <MapIcon className="w-4 h-4 text-[var(--game-val-text)]" /> },
    { key: 'items', labelAr: 'الأدوات', labelEn: 'Items', icon: <Package className="w-4 h-4 text-amber-400" /> },
    { key: 'players', labelAr: 'اللاعبون', labelEn: 'Players', icon: <Users className="w-4 h-4 text-sky-400" /> },
    { key: 'teams', labelAr: 'الفرق', labelEn: 'Teams', icon: <Users className="w-4 h-4 text-violet-400" /> },
    { key: 'creators', labelAr: 'صناع المحتوى', labelEn: 'Content Creators', icon: <Tv className="w-4 h-4 text-emerald-400" /> },
    { key: 'tournaments', labelAr: 'البطولات', labelEn: 'Tournaments', icon: <Trophy className="w-4 h-4 text-amber-400" /> },
  ];

  return (
    <div className="page-wrap py-8 sm:py-10 page-stack">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={lang === 'en' ? '/en' : '/'}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md text-sm font-bold"
          style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
        >
          <BackIcon className="w-4 h-4" />
          <span>{lang !== 'en' ? 'العودة للرئيسية' : 'Back to Home'}</span>
        </a>
        <div className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
          {query.trim()
            ? lang !== 'en'
              ? `${results.length} نتيجة مطابقة`
              : `${results.length} matching results`
            : lang !== 'en'
              ? 'اكتب للبحث'
              : 'Type to search'}
        </div>
      </div>

      <div className="riot-panel p-4 sm:p-5 space-y-4">
        <h1 className="text-xl sm:text-2xl font-black flex items-center gap-2.5">
          <Search className="w-5 h-5 text-[var(--amber-text)]" />
          <span>{lang !== 'en' ? 'نتائج البحث الشامل' : 'Global Search Results'}</span>
        </h1>
        <div className="relative">
          <Search
            className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none"
            style={{ color: 'var(--text-secondary)' }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              const next = e.target.value;
              onSearchChange(next);
              const prefix = lang === 'en' ? '/en/search' : '/search';
              window.history.replaceState(null, '', next.trim() ? `${prefix}/${encodeURIComponent(next.trim())}` : prefix);
            }}
            aria-label={lang !== 'en' ? 'بحث شامل في الموقع' : 'Search the whole site'}
            placeholder={lang !== 'en' ? 'ابحث عن بطل، عميل، أداة، صانع محتوى، أو بطولة...' : 'Search champion, agent, item, creator, or tournament...'}
            className="w-full py-3 ps-11 pe-4 rounded-xl text-sm outline-none border"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          />
        </div>
      </div>

      {!query.trim() ? (
        <div className="riot-panel p-6 sm:p-8 space-y-5">
          <div className="text-center space-y-1.5">
            <div className="text-base font-black">
              {lang !== 'en' ? 'ابحث في جميع أقسام الموقع' : 'Search everything'}
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {lang !== 'en'
                ? 'أبطال، قصص، مناطق، عملاء، أسلحة، خرائط، أدوات، فرق، صنّاع محتوى، بطولات...'
                : 'Champions, stories, regions, agents, weapons, maps, items, teams, creators, tournaments...'}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { q: 'Ahri', label: lang !== 'en' ? 'آهري' : 'Ahri' },
              { q: 'Yasuo', label: lang !== 'en' ? 'ياسو' : 'Yasuo' },
              { q: 'Lux', label: lang !== 'en' ? 'لوكس' : 'Lux' },
              { q: 'Jinx', label: lang !== 'en' ? 'جينكس' : 'Jinx' },
              { q: 'Lee Sin', label: lang !== 'en' ? 'لي سين' : 'Lee Sin' },
            ].map((s) => (
              <button
                key={s.q}
                type="button"
                onClick={() => {
                  onSearchChange(s.q);
                  window.history.replaceState(null, '', `${lang === 'en' ? '/en/search' : '/search'}/${encodeURIComponent(s.q)}`);
                }}
                className="px-3.5 py-2 min-h-9 rounded-md text-xs font-bold border cursor-pointer hover:opacity-80"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)', color: 'var(--text-primary)' }}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { id: 'lol-pc' as NavSection, label: lang !== 'en' ? 'أبطال لول PC' : 'LoL PC champions' },
              { id: 'wild-rift' as NavSection, label: lang !== 'en' ? 'وايلد ريفت' : 'Wild Rift' },
              { id: 'valorant' as NavSection, label: lang !== 'en' ? 'فالورانت' : 'VALORANT' },
              { id: 'items' as NavSection, label: lang !== 'en' ? 'الأدوات' : 'Items' },
              { id: 'esports' as NavSection, label: lang !== 'en' ? 'البطولات' : 'Esports' },
              { id: 'streamers' as NavSection, label: lang !== 'en' ? 'صنّاع المحتوى' : 'Creators' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onNavigate(s.id)}
                className="px-3 py-2.5 min-h-10 rounded-xl text-xs font-extrabold border cursor-pointer hover:opacity-80 text-center"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <div className="riot-panel p-10 text-center space-y-2">
          <div className="text-base font-black">
            {lang !== 'en' ? `لا توجد نتائج مطابقة لـ «${query}»` : `No results found for "${query}"`}
          </div>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {lang !== 'en' ? 'جرّب البحث باسم بطل (مثل آهري أو Ahri) أو عميل أو أداة أو صانع محتوى.' : 'Try searching for a champion (like Ahri), an agent, an item, or a creator.'}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {groups.map((grp) => {
            const list = grouped[grp.key];
            if (list.length === 0) return null;
            return (
              <section key={grp.key} className="space-y-3">
                <h2 className="text-base font-black flex items-center gap-2">
                  {grp.icon}
                  <span>{lang !== 'en' ? `${grp.labelAr} (${list.length})` : `${grp.labelEn} (${list.length})`}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {list.map((item) => (
                    <a
                      key={item.id}
                      href={
                        lang === 'en' && item.href.startsWith('/') && !item.href.startsWith('/en/') && item.href !== '/en'
                          ? `/en${item.href}`
                          : item.href
                      }
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        const target =
                          lang === 'en' && item.href.startsWith('/') && !item.href.startsWith('/en/') && item.href !== '/en'
                            ? `/en${item.href}`
                            : item.href;
                        if (target.startsWith('/')) {
                          e.preventDefault();
                          window.history.pushState(null, '', target);
                          window.dispatchEvent(new PopStateEvent('popstate'));
                        }
                      }}
                      className="riot-card p-3.5 min-h-[56px] flex items-center gap-3 text-start hover:border-[var(--amber-text)]/50 transition-colors"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          width={40}
                          height={40}
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                          className="w-10 h-10 rounded-sm object-cover object-top shrink-0"
                        />
                      ) : (
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: 'var(--bg-muted)' }}
                        >
                          {grp.icon}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="font-extrabold text-sm break-words">{item.title}</div>
                        <div className="text-xs break-words" style={{ color: 'var(--text-secondary)' }}>
                          {item.subtitle}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

