// Crest per team, from the same source the team page uses (the LoL feed logo the
// team-profile API returns), so a team with no curated crest file still shows its
// mark in the teams grid instead of two initials. Curated MENA assets are
// included below so matches can fall back locally without another API request.
import { MENA_CRESTS } from '../../menaCrests';
import { INITIAL_CREATORS } from './creatorsData';

export const TEAM_CREST_URLS: Record<string, string> = {
  // The X mark on its own; the feed asset is a wide Korean lockup.
  'kiwoom drx': '/brand/drx-mark.webp',
  'gen g': 'https://static.lolesports.com/teams/1773829250929_GENGLOGO_GOLD.png',
  'bilibili gaming blg': 'https://static.lolesports.com/teams/1682322954525_Bilibili_Gaming_logo_20211.png',
  'anubis gaming': '/teams/anubis-gaming.webp',
  'geekay esports': '/teams/geekay-esports.webp',
  'twisted minds': 'https://static.lolesports.com/teams/1675060104450_TwistedMinds_logo_v3_Colour02-ai.png',
  'nigma galaxy': '/teams/nigma-galaxy.webp',
  // The feed still points at a green placeholder square for this org.
  'los ratones': '/brand/los-ratones-mark.webp',
  't1': '/teams/t1.webp',
  'g2 esports': 'https://static.lolesports.com/teams/G2-FullonDark.png',
  'fnatic': 'https://static.lolesports.com/teams/1631819669150_fnc-2021-worlds.png',
  'karmine corp': 'https://static.lolesports.com/teams/1704714951336_KC.png',
  'hanwha life esports': 'https://static.lolesports.com/teams/1631819564399_hle-2021-worlds.png',
  'sentinels': 'https://static.lolesports.com/teams/1767769784669_Sentinels_2020_Icon.png',
  'loud': 'https://static.lolesports.com/teams/Logo-LOUD-Esports_Original.png',
  'nrg': 'https://static.lolesports.com/teams/1772618316826_NRGWHT.png',
  'team heretics': 'https://static.lolesports.com/teams/1672933861879_Heretics-Full-Color.png',
  'nova esports': 'https://static.lolesports.com/teams/1592588738660_NovaEsportsNOV-01-FullonDark.png',
  'baam esports': 'https://static.lolesports.com/teams/1738571384294_.png',
  'disruptors': 'https://static.lolesports.com/teams/1783514963343_Logo_D_2.png',
  'gng amazigh': 'https://static.lolesports.com/teams/1738571853483_FullcolorforDarkBG.png',
  'pyramid iv esports': 'https://static.lolesports.com/teams/1783864745315_Full-Color-for-Dark-BG-removebg-preview.png',
  // Curated local MENA assets also cover match feeds that omit team logos.
  'team ra ad': MENA_CRESTS['team-ra-ad'],
  'ra ad': MENA_CRESTS['team-ra-ad'],
  'falcons': MENA_CRESTS['team-falcons'],
  'team falcons': MENA_CRESTS['team-falcons'],
  '3bl esports': MENA_CRESTS['3bl-esports'],
  'one more esports': MENA_CRESTS['one-more-esports'],
  'jsk esports': MENA_CRESTS['jsk-esports'],
};

const key = (value: string): string => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// Reuse the site's locally curated team profile images as the fallback catalog.
// This stays entirely static and does not trigger per-team API requests.
const TEAM_PROFILE_CRESTS: Record<string, string> = Object.fromEntries(
  INITIAL_CREATORS
    .filter((profile) => profile.kind === 'team' && Boolean(profile.avatarUrl))
    .map((profile) => [key(profile.name), profile.avatarUrl as string]),
);

export const crestUrlForTeam = (teamName?: string): string | undefined => {
  if (!teamName) return undefined;
  const normalizedName = key(teamName);
  return TEAM_CREST_URLS[normalizedName] || TEAM_PROFILE_CRESTS[normalizedName];
};
