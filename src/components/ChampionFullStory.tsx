import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  Headphones,
  Languages,
  Loader2,
  Pause,
  Play,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import type { Lang } from '../types';
import { getLoreAudioVersion } from '../data/loreAudioVersions';

export interface FullLoreStoryPayload {
  key: string;
  regionAr: string;
  regionEn: string;
  ar: string[];
  en: string[];
  de?: string[];
  arWords: number;
  enWords: number;
  deWords?: number;
}

interface SavedVocabItem {
  word: string;
  meaning: string;
  champ?: string;
  sourceLang?: 'en' | 'de';
  savedAt: number;
}

interface SyncSegment {
  start: number;
  end: number;
  text: string;
}

interface SyncPayload {
  champion?: string;
  language?: string;
  duration?: number;
  segments: SyncSegment[];
}

const VOCAB_STORAGE_KEY = 'horus_saved_vocab_v1';
const storyCache = new Map<string, FullLoreStoryPayload | null>();
interface SyncData {
  segments: SyncSegment[];
  duration: number | null;
}
const syncCache = new Map<string, SyncData | null>();
const translateCache = new Map<string, string>();

function loadSavedVocab(): SavedVocabItem[] {
  try {
    const raw = localStorage.getItem(VOCAB_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveVocabList(list: SavedVocabItem[]) {
  try {
    localStorage.setItem(VOCAB_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

function speakWord(word: string, sourceLang: 'en' | 'de' = 'en') {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = sourceLang === 'de' ? 'de-DE' : 'en-US';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore
  }
}

const TRANSLATE_CACHE_KEY = 'horus_translate_cache_v1';

function loadTranslateCache() {
  try {
    const raw = localStorage.getItem(TRANSLATE_CACHE_KEY);
    if (!raw) return;
    const obj = JSON.parse(raw) as Record<string, string>;
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'string' && v) translateCache.set(k, v);
    }
  } catch {
    // ignore
  }
}

function persistTranslateCache() {
  try {
    const entries = Array.from(translateCache.entries()).slice(-300);
    localStorage.setItem(TRANSLATE_CACHE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // ignore
  }
}

if (typeof window !== 'undefined') loadTranslateCache();

async function fetchTranslation(
  text: string,
  mode: 'word' | 'sentence',
  sourceLang: 'en' | 'de' = 'en'
): Promise<string> {
  const key = `${sourceLang}:${mode}:${text.toLowerCase()}`;
  const cached = translateCache.get(key);
  if (cached) return cached;

  // Browser-direct MyMemory (ZERO Gemini quota, accurate Arabic dictionary matches)
  const mmRes = await fetch(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|ar`
  );
  if (!mmRes.ok) throw new Error('translate_failed');
  const mm = (await mmRes.json()) as {
    responseData?: { translatedText?: string };
    matches?: Array<{ translation?: string; quality?: number | string }>;
  };

  let translation = '';
  if (mode === 'word' && Array.isArray(mm.matches) && mm.matches.length > 0) {
    const ranked = [...mm.matches]
      .filter((m) => m.translation && !m.translation.toUpperCase().includes('MYMEMORY WARNING'))
      .sort((a, b) => Number(b.quality || 0) - Number(a.quality || 0));
    if (ranked[0]?.translation) translation = ranked[0].translation.trim();
  }
  if (!translation) {
    const primary = (mm.responseData?.translatedText || '').trim();
    if (primary && !primary.toUpperCase().includes('MYMEMORY WARNING')) {
      translation = primary;
    }
  }
  if (!translation) throw new Error('translate_empty');

  translateCache.set(key, translation);
  persistTranslateCache();
  return translation;
}

function splitSentences(text: string): string[] {
  const parts = text.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
  return (parts || [text]).map((s) => s.trim()).filter(Boolean);
}

/**
 * Normalize story/segment text for matching: lowercase, drop Arabic
 * diacritics and punctuation, collapse whitespace. Segment text is only
 * ever used for this matching — the displayed story always comes from the
 * /lore-stories payload paragraphs.
 */
function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064b-\u065f\u0670]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function formatAudioTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
}

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 2] as const;

interface ChampionFullStoryProps {
  championKey: string;
  championName: string;
  accentColor: string;
  lang: Lang;
  defaultExpanded?: boolean;
  fallback?: React.ReactNode;
}

/**
 * Calm, site-unified story reader with:
 * - Fixed-bottom streaming R2 audio player (/api/lore-audio/<slug>/<ar|en>)
 * - Zero-AI English study mode: click any word → Arabic meaning + 🔊 + Save to "كلماتي"
 * - Click sentence translate icon → inline Arabic translation right below it
 */
export const ChampionFullStory: React.FC<ChampionFullStoryProps> = ({
  championKey,
  championName,
  accentColor,
  lang,
  defaultExpanded = false,
  fallback,
}) => {
  const slug = (championKey || '').replace(/[^a-zA-Z0-9_-]/g, '').toLowerCase();
  const [story, setStory] = useState<FullLoreStoryPayload | null | undefined>(() =>
    storyCache.has(slug) ? storyCache.get(slug) : undefined
  );
  const [storyLang, setStoryLang] = useState<'ar' | 'en' | 'de'>(lang === 'en' ? 'en' : 'ar');
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [expanded, setExpanded] = useState(defaultExpanded);

  // R2 Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const seekBarRef = useRef<HTMLDivElement | null>(null);
  const isSeekingRef = useRef(false);
  const segmentRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const latestTimeRef = useRef(0);
  const latestDurationRef = useRef(0);
  const lastSavedAtRef = useRef(0);
  const pendingRestoreTimeRef = useRef<number | null>(null);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isDraggingSeek, setIsDraggingSeek] = useState(false);
  const [dragSeekTime, setDragSeekTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<(typeof PLAYBACK_RATES)[number]>(1);
  const [syncSegments, setSyncSegments] = useState<SyncSegment[] | null>(null);
  const [syncPayloadDuration, setSyncPayloadDuration] = useState<number | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);

  // Zero-AI interactive translation & vocabulary study state
  const [savedVocab, setSavedVocab] = useState<SavedVocabItem[]>(() =>
    typeof window !== 'undefined' ? loadSavedVocab() : []
  );
  const [showVocab, setShowVocab] = useState(false);
  const [activeWord, setActiveWord] = useState<{
    word: string;
    meaning: string;
    sourceLang: 'en' | 'de';
    loading: boolean;
    error: boolean;
  } | null>(null);
  const [sentenceTrans, setSentenceTrans] = useState<
    Record<string, { text?: string; loading?: boolean; error?: boolean; open: boolean }>
  >({});

  const audioVer = slug ? getLoreAudioVersion(slug, storyLang) : '';
  const verQuery = audioVer ? `?v=${encodeURIComponent(audioVer)}` : '';
  const audioSrc = slug ? `https://audio.sobekgg.com/${slug}/${storyLang}.mp3${verQuery}` : '';

  useEffect(() => {
    setStoryLang(lang === 'en' ? 'en' : 'ar');
  }, [lang, slug]);

  // Load exact millisecond timestamps JSON for Spotify-style live sync.
  // Segments only drive highlighting/seeking; the story text itself always
  // comes from the /lore-stories payload (see render below).
  useEffect(() => {
    const cacheKey = `${slug}-${storyLang}`;
    if (!slug) {
      setSyncSegments(null);
      setSyncPayloadDuration(null);
      return;
    }
    if (syncCache.has(cacheKey)) {
      const cached = syncCache.get(cacheKey) ?? null;
      setSyncSegments(cached?.segments ?? null);
      setSyncPayloadDuration(cached?.duration ?? null);
      return;
    }
    let cancelled = false;
    const parseSync = (data: SyncPayload): SyncData | null =>
      Array.isArray(data?.segments) && data.segments.length > 0
        ? {
            segments: data.segments,
            duration:
              typeof data.duration === 'number' && Number.isFinite(data.duration) && data.duration > 0
                ? data.duration
                : null,
          }
        : null;
    const loadSync = async (): Promise<SyncData | null> => {
      try {
        const r2Res = await fetch(`https://audio.sobekgg.com/${slug}/${storyLang}.json${verQuery}`);
        if (r2Res.ok) {
          const parsed = parseSync((await r2Res.json()) as SyncPayload);
          if (parsed) return parsed;
        }
      } catch {
        // Fallback to local static timestamps
      }
      try {
        const localRes = await fetch(`/lore-sync/${cacheKey}.json${verQuery}`);
        if (localRes.ok) {
          const parsed = parseSync((await localRes.json()) as SyncPayload);
          if (parsed) return parsed;
        }
      } catch {
        // No timestamps available
      }
      return null;
    };
    loadSync().then((data) => {
      syncCache.set(cacheKey, data);
      if (!cancelled) {
        setSyncSegments(data?.segments ?? null);
        setSyncPayloadDuration(data?.duration ?? null);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [slug, storyLang, verQuery]);

  // Helper keys for persisting exact playback position across navigation/reloads
  const getAudioPosKey = (s: string | null, l: string) =>
    s ? `sobek_lore_audio_pos:${s}:${l}` : '';

  const persistAudioPos = (key: string, time: number, dur: number) => {
    if (!key || typeof window === 'undefined') return;
    try {
      if (Number.isFinite(dur) && dur > 0 && time >= dur - 5) {
        localStorage.removeItem(key);
      } else if (Number.isFinite(time) && time > 3) {
        localStorage.setItem(key, String(Math.floor(time)));
      } else {
        localStorage.removeItem(key);
      }
    } catch {
      // ignore storage errors
    }
  };

  // Restore saved playback position when champion/language changes, and
  // always pause + persist exact progress when leaving the story page.
  useEffect(() => {
    const posKey = getAudioPosKey(slug, storyLang);
    let saved = 0;
    if (posKey && typeof window !== 'undefined') {
      try {
        const raw = Number(localStorage.getItem(posKey) || 0);
        if (Number.isFinite(raw) && raw > 3) saved = raw;
      } catch {
        // ignore storage errors
      }
    }
    pendingRestoreTimeRef.current = saved > 0 ? saved : null;
    latestTimeRef.current = saved;
    latestDurationRef.current = 0;
    lastSavedAtRef.current = 0;

    setAudioAvailable(true);
    setIsPlaying(false);
    setIsBuffering(false);
    setIsDraggingSeek(false);
    setDragSeekTime(0);
    setCurrentTime(saved);
    setDuration(0);
    const el = audioRef.current;
    if (el) {
      el.pause();
      try {
        el.currentTime = saved;
      } catch {
        // metadata not loaded yet; restored in onLoadedMetadata
      }
      el.playbackRate = playbackRate;
    }

    const saveOnExit = () => {
      const node = audioRef.current;
      const t = node && Number.isFinite(node.currentTime) && node.currentTime > 0 ? node.currentTime : latestTimeRef.current;
      const d = node && Number.isFinite(node.duration) && node.duration > 0 ? node.duration : latestDurationRef.current;
      persistAudioPos(posKey, t, d);
    };
    window.addEventListener('beforeunload', saveOnExit);

    return () => {
      window.removeEventListener('beforeunload', saveOnExit);
      const node = audioRef.current;
      const t = node && Number.isFinite(node.currentTime) && node.currentTime > 0 ? node.currentTime : latestTimeRef.current;
      const d = node && Number.isFinite(node.duration) && node.duration > 0 ? node.duration : latestDurationRef.current;
      persistAudioPos(posKey, t, d);
      if (node) {
        try {
          node.pause();
        } catch {
          // ignore
        }
      }
    };
  }, [slug, storyLang, verQuery]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  useEffect(() => {
    setExpanded(defaultExpanded);
    setActiveWord(null);
    setSentenceTrans({});
    if (!slug) {
      setStory(null);
      return;
    }
    if (storyCache.has(slug)) {
      setStory(storyCache.get(slug) ?? null);
      return;
    }
    let cancelled = false;
    setStory(undefined);
    fetch(`/lore-stories/${slug}.json`)
      .then((res) => (res.ok ? (res.json() as Promise<FullLoreStoryPayload>) : null))
      .then((data) => {
        storyCache.set(slug, data);
        if (!cancelled) setStory(data);
      })
      .catch(() => {
        storyCache.set(slug, null);
        if (!cancelled) setStory(null);
      });
    return () => {
      cancelled = true;
    };
  }, [slug, defaultExpanded]);

  const handleTogglePlay = async () => {
    const el = audioRef.current;
    if (!el || !audioAvailable) return;
    if (el.paused) {
      try {
        await el.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      el.pause();
    }
  };

  const timeFromClientX = (clientX: number): number | null => {
    const bar = seekBarRef.current;
    if (!bar || !Number.isFinite(duration) || duration <= 0) return null;
    const rect = bar.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return ratio * duration;
  };

  const commitSeek = (next: number) => {
    const el = audioRef.current;
    const clamped = duration > 0 ? Math.max(0, Math.min(duration, next)) : Math.max(0, next);
    if (el && Number.isFinite(clamped)) {
      try {
        el.currentTime = clamped;
      } catch {
        // ignore if audio not yet seekable
      }
      setCurrentTime(clamped);
    }
    isSeekingRef.current = false;
    setIsDraggingSeek(false);
  };

  const handleSeekPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (duration <= 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const next = timeFromClientX(e.clientX);
    if (next === null) return;
    isSeekingRef.current = true;
    setIsDraggingSeek(true);
    setDragSeekTime(next);
  };

  const handleSeekPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isSeekingRef.current) return;
    const next = timeFromClientX(e.clientX);
    if (next === null) return;
    setDragSeekTime(next);
  };

  const handleSeekPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isSeekingRef.current) return;
    const next = timeFromClientX(e.clientX);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    commitSeek(next !== null ? next : dragSeekTime);
  };

  const handleSeekPointerCancel = () => {
    if (!isSeekingRef.current) return;
    isSeekingRef.current = false;
    setIsDraggingSeek(false);
  };

  const handleSeekKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleSkip(5);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleSkip(-5);
    }
  };

  const handleSkip = (deltaSec: number) => {
    const el = audioRef.current;
    if (!el || !audioAvailable) return;
    const base = isDraggingSeek ? dragSeekTime : el.currentTime || 0;
    const next = Math.max(0, duration > 0 ? Math.min(duration, base + deltaSec) : base + deltaSec);
    el.currentTime = next;
    setCurrentTime(next);
  };

  const handleCycleSpeed = () => {
    const idx = PLAYBACK_RATES.indexOf(playbackRate);
    const next = PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length];
    setPlaybackRate(next);
  };

  const activeStudyLang: 'en' | 'de' = storyLang === 'de' && Boolean(story?.de?.length) ? 'de' : 'en';

  const handleWordClick = async (rawToken: string) => {
    const clean = rawToken.replace(/^[^\p{L}'-]+|[^\p{L}'-]+$/gu, '');
    if (!clean || clean.length < 2) return;
    const srcLang = activeStudyLang;
    setActiveWord({ word: clean, meaning: '', sourceLang: srcLang, loading: true, error: false });
    try {
      const meaning = await fetchTranslation(clean, 'word', srcLang);
      setActiveWord((cur) =>
        cur && cur.word === clean ? { word: clean, meaning, sourceLang: srcLang, loading: false, error: false } : cur
      );
    } catch {
      setActiveWord((cur) =>
        cur && cur.word === clean ? { word: clean, meaning: '', sourceLang: srcLang, loading: false, error: true } : cur
      );
    }
  };

  const handleToggleSentence = async (sKey: string, sentence: string) => {
    const existing = sentenceTrans[sKey];
    if (existing?.open) {
      setSentenceTrans((prev) => ({ ...prev, [sKey]: { ...existing, open: false } }));
      return;
    }
    if (existing?.text) {
      setSentenceTrans((prev) => ({ ...prev, [sKey]: { ...existing, open: true } }));
      return;
    }
    const srcLang = activeStudyLang;
    setSentenceTrans((prev) => ({ ...prev, [sKey]: { loading: true, open: true } }));
    try {
      const text = await fetchTranslation(sentence, 'sentence', srcLang);
      setSentenceTrans((prev) => ({ ...prev, [sKey]: { text, loading: false, open: true } }));
    } catch {
      setSentenceTrans((prev) => ({ ...prev, [sKey]: { error: true, loading: false, open: true } }));
    }
  };

  const isWordSaved = (w: string) =>
    savedVocab.some((item) => item.word.toLowerCase() === w.toLowerCase());

  const toggleSaveWord = (word: string, meaning: string, sourceLang: 'en' | 'de' = 'en') => {
    setSavedVocab((prev) => {
      const exists = prev.some((i) => i.word.toLowerCase() === word.toLowerCase());
      const next = exists
        ? prev.filter((i) => i.word.toLowerCase() !== word.toLowerCase())
        : [{ word, meaning, champ: championName, sourceLang, savedAt: Date.now() }, ...prev].slice(0, 200);
      saveVocabList(next);
      return next;
    });
  };

  const audioBarShowing = Boolean(story && audioSrc && audioAvailable);

  // Some timestamp payloads were timed against a different audio render
  // (duration off by far more than a breath). When the payload duration
  // disagrees with the real audio duration by more than 2s, scale every
  // segment start/end proportionally so highlighting and paragraph seeks
  // land on the audio that is actually playing.
  const scaledSegments = useMemo<SyncSegment[] | null>(() => {
    if (!syncSegments || syncSegments.length === 0) return null;
    if (
      syncPayloadDuration &&
      duration > 0 &&
      Math.abs(duration - syncPayloadDuration) > 2
    ) {
      const factor = duration / syncPayloadDuration;
      return syncSegments.map((seg) => ({
        ...seg,
        start: seg.start * factor,
        end: seg.end * factor,
      }));
    }
    return syncSegments;
  }, [syncSegments, syncPayloadDuration, duration]);

  // Bind segments to the displayed /lore-stories paragraphs. Matching is
  // in-order: each segment is searched (normalized) in the paragraphs from
  // the last matched paragraph onward; when text does not match (e.g. the
  // German audio over English paragraphs), fall back to the segment's
  // proportional position by character count. Segment text itself is
  // never rendered as story text.
  const storyParagraphsForSync = story
    ? storyLang === 'ar'
      ? story.ar
      : storyLang === 'de' && story.de?.length
        ? story.de
        : story.en
    : [];
  const paragraphSync = useMemo(() => {
    const segToPara: number[] = [];
    const paraStart: Array<number | null> = storyParagraphsForSync.map(() => null);
    if (!scaledSegments || storyParagraphsForSync.length === 0) {
      return { segToPara, paraStart };
    }
    // Exact 1-to-1 mapping when segment count equals paragraph count
    // (avoids phonetic AR text collapsing two segments onto one paragraph).
    if (scaledSegments.length === storyParagraphsForSync.length) {
      for (let i = 0; i < scaledSegments.length; i += 1) {
        segToPara[i] = i;
        paraStart[i] = scaledSegments[i].start;
      }
      return { segToPara, paraStart };
    }
    const normParas = storyParagraphsForSync.map((para) => normalizeForMatch(para));
    const paraCharTotal = normParas.reduce((sum, para) => sum + para.length, 0) || 1;
    const segNorm = scaledSegments.map((seg) => normalizeForMatch(seg.text || ''));
    const segCharTotal = segNorm.reduce((sum, text) => sum + text.length, 0) || 1;
    let lastPara = 0;
    let segCharsBefore = 0;
    scaledSegments.forEach((seg, segIdx) => {
      const needle = segNorm[segIdx].slice(0, 60).trim();
      let paraIdx = -1;
      if (needle.length >= 8) {
        for (let i = lastPara; i < normParas.length; i += 1) {
          if (normParas[i].includes(needle)) {
            paraIdx = i;
            break;
          }
        }
      }
      if (paraIdx >= 0) {
        lastPara = paraIdx;
      } else {
        // Proportional fallback by cumulative character position.
        const target = (segCharsBefore / segCharTotal) * paraCharTotal;
        let acc = 0;
        paraIdx = normParas.length - 1;
        for (let i = 0; i < normParas.length; i += 1) {
          acc += normParas[i].length;
          if (target < acc) {
            paraIdx = i;
            break;
          }
        }
      }
      segToPara[segIdx] = paraIdx;
      if (paraStart[paraIdx] === null || seg.start < (paraStart[paraIdx] as number)) {
        paraStart[paraIdx] = seg.start;
      }
      segCharsBefore += segNorm[segIdx].length;
    });
    return { segToPara, paraStart };
    // storyParagraphsForSync is derived from story+storyLang each render;
    // keying on those keeps the memo stable without a new array identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scaledSegments, story, storyLang]);

  const displayedTimeForSync = isDraggingSeek ? dragSeekTime : currentTime;
  const activeSegIdx =
    scaledSegments && scaledSegments.length > 0 && (isPlaying || displayedTimeForSync > 0)
      ? scaledSegments.findIndex((s, i) => {
          const nextStart = scaledSegments[i + 1]?.start ?? Number.POSITIVE_INFINITY;
          return displayedTimeForSync >= s.start - 0.15 && displayedTimeForSync < Math.max(s.end, nextStart - 0.05);
        })
      : -1;
  const activeParaIdx = activeSegIdx >= 0 ? paragraphSync.segToPara[activeSegIdx] ?? -1 : -1;

  // Smoothly scroll the currently spoken paragraph into view while audio plays
  useEffect(() => {
    if (!isPlaying || !autoScroll || activeParaIdx < 0) return;
    if (!expanded && !defaultExpanded && activeParaIdx >= 5) {
      setExpanded(true);
      return;
    }
    const node = segmentRefs.current[activeParaIdx];
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const tall = rect.height > window.innerHeight * 0.55;
    node.scrollIntoView({ behavior: 'smooth', block: tall ? 'start' : 'center' });
  }, [activeParaIdx, isPlaying, autoScroll, expanded, defaultExpanded]);

  const handleJumpToSegment = (startSec: number) => {
    const el = audioRef.current;
    if (!el || !audioAvailable) return;
    const target = duration > 0 ? Math.min(duration, Math.max(0, startSec)) : Math.max(0, startSec);
    try {
      el.currentTime = target;
      setCurrentTime(target);
      void el.play().catch(() => {
        // ignore autoplay block
      });
    } catch {
      // ignore
    }
  };

  // Notify AppShell so floating Horus AI button shifts cleanly above the audio recorder
  // (Must run BEFORE any early return to satisfy React's Rules of Hooks!)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.body.classList.toggle('has-lore-audio-player', audioBarShowing);
    window.dispatchEvent(new CustomEvent('horus:audio-player-change', { detail: { open: audioBarShowing } }));
    return () => {
      document.body.classList.remove('has-lore-audio-player');
      window.dispatchEvent(new CustomEvent('horus:audio-player-change', { detail: { open: false } }));
    };
  }, [audioBarShowing]);

  if (story === undefined) {
    return (
      <div className="py-10 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
        {lang !== 'en' ? 'جارٍ تحميل القصة...' : 'Loading story...'}
      </div>
    );
  }

  if (!story) {
    return <>{fallback || null}</>;
  }

  const activeIsAr = storyLang === 'ar';
  const hasGermanText = Boolean(story.de?.length);
  const paragraphs = activeIsAr
    ? story.ar
    : storyLang === 'de' && hasGermanText
      ? story.de!
      : story.en;
  const showingEnglishForGerman = storyLang === 'de' && !hasGermanText;
  const needsClamp = !defaultExpanded && paragraphs.length > 5;
  const visibleParagraphs = expanded || !needsClamp ? paragraphs : paragraphs.slice(0, 5);
  const displayedTime = isDraggingSeek ? dragSeekTime : currentTime;
  const progressPct = duration > 0 ? Math.max(0, Math.min(100, (displayedTime / duration) * 100)) : 0;

  const bodyClass =
    fontSize === 'lg'
      ? activeIsAr
        ? 'text-[18px] sm:text-[19px] leading-[2.2]'
        : 'text-[17px] sm:text-[18px] leading-[1.95]'
      : fontSize === 'sm'
        ? activeIsAr
          ? 'text-[14px] leading-[2.0]'
          : 'text-[13.5px] leading-[1.8]'
        : activeIsAr
          ? 'text-[16px] sm:text-[17px] leading-[2.15]'
          : 'text-[15.5px] sm:text-[16.5px] leading-[1.9]';

  return (
    <article
      className={`riot-panel sobek-story-shell relative rounded-xl px-5 py-6 sm:px-9 sm:py-8 ${audioBarShowing ? 'pb-52 lg:pb-32' : ''}`}
      style={{
        borderTopColor: accentColor || 'rgba(217,168,78,0.55)',
        backgroundImage: `radial-gradient(ellipse 75% 40% at 50% 0%, ${accentColor || '#d9a84e'}1f, transparent 65%), linear-gradient(155deg, rgba(22, 30, 46, 0.92) 0%, rgba(11, 16, 28, 0.95) 55%, rgba(17, 24, 39, 0.94) 100%)`,
      }}
      aria-label={activeIsAr ? `قصة ${championName}` : `${championName} Story`}
    >
      <div className="w-full">
        {/* Minimal hairline toolbar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b"
          style={{ borderColor: 'rgba(255,255,255,0.09)' }}
        >
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setStoryLang('ar');
                setActiveWord(null);
              }}
              aria-pressed={activeIsAr}
              className="min-h-[44px] px-2 inline-flex items-center border-b-2 transition-colors cursor-pointer"
              style={{
                borderColor: activeIsAr ? '#d9a84e' : 'transparent',
                color: activeIsAr ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              العربية
            </button>
            <button
              type="button"
              onClick={() => {
                setStoryLang('en');
                setActiveWord(null);
              }}
              aria-pressed={storyLang === 'en'}
              className="min-h-[44px] px-2 inline-flex items-center border-b-2 transition-colors cursor-pointer"
              style={{
                borderColor: storyLang === 'en' ? '#d9a84e' : 'transparent',
                color: storyLang === 'en' ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => {
                setStoryLang('de');
                setActiveWord(null);
              }}
              aria-pressed={storyLang === 'de'}
              className="min-h-[44px] px-2 inline-flex items-center border-b-2 transition-colors cursor-pointer"
              style={{
                borderColor: storyLang === 'de' ? '#d9a84e' : 'transparent',
                color: storyLang === 'de' ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              Deutsch
            </button>
            {(savedVocab.length > 0 || !activeIsAr) && (
              <button
                type="button"
                onClick={() => setShowVocab((v) => !v)}
                aria-pressed={showVocab}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold cursor-pointer transition-colors hover:bg-white/[0.06]"
                style={{
                  borderColor: showVocab ? '#d9a84e' : 'var(--border-subtle)',
                  color: showVocab ? 'var(--brand-gold)' : 'var(--text-secondary)',
                  backgroundColor: showVocab ? 'rgba(217,168,78,0.14)' : 'transparent',
                }}
              >
                <Bookmark className="w-3 h-3" />
                <span>
                  {lang !== 'en' ? `كلماتي (${savedVocab.length})` : `My Words (${savedVocab.length})`}
                </span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-[11px] font-semibold">
            {syncSegments && syncSegments.length > 0 && (
              <button
                type="button"
                onClick={() => setAutoScroll((v) => !v)}
                aria-pressed={autoScroll}
                title={activeIsAr ? 'المتابعة التلقائية مع الصوت' : 'Auto-scroll with audio'}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold cursor-pointer transition-colors hover:bg-white/[0.06]"
                style={{
                  borderColor: autoScroll ? 'rgba(217,168,78,0.65)' : 'var(--border-subtle)',
                  backgroundColor: autoScroll ? 'rgba(217,168,78,0.14)' : 'transparent',
                  color: autoScroll ? 'var(--brand-gold)' : 'var(--text-secondary)',
                }}
              >
                <Headphones className="w-3 h-3" />
                <span>{activeIsAr ? (autoScroll ? 'تزامن تلقائي' : 'تزامن يدوي') : (autoScroll ? 'Auto-scroll' : 'Scroll off')}</span>
              </button>
            )}
            <div className="flex items-center gap-1">
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  aria-pressed={fontSize === sz}
                  className="w-7 h-7 rounded-md transition-colors cursor-pointer"
                  style={{
                    backgroundColor: fontSize === sz ? 'var(--bg-elevated)' : 'transparent',
                    color: fontSize === sz ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {sz === 'sm' ? 'A-' : sz === 'lg' ? 'A+' : 'A'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Helpful 1-line hint when reading in English or German */}
        {!activeIsAr && (
          <p className="text-[11.5px] mb-5 flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
            <Languages className="w-3.5 h-3.5 shrink-0 text-[#d9a84e]" />
            <span>
              {lang !== 'en' ? (
                <>
                  اضغط على <strong className="text-zinc-200">{storyLang === 'de' && hasGermanText ? 'أي كلمة ألمانية' : 'أي كلمة إنجليزية'}</strong> لمعرفة معناها ونطقها وحفظها، أو اضغط أيقونة <strong className="text-zinc-200">الترجمة</strong> جنب أي جملة لترجمتها تحتها.
                </>
              ) : (
                <>
                  Click any <strong className="text-zinc-200">{storyLang === 'de' && hasGermanText ? 'German word' : 'English word'}</strong> for pronunciation &amp; quick Arabic glossary lookup, or use the <strong className="text-zinc-200">translate</strong> icon beside any sentence.
                </>
              )}
              {showingEnglishForGerman && (
                <span className="block mt-1 text-amber-300/90">
                  {lang !== 'en'
                    ? 'ملاحظة: النص الألماني المكتوب لهذه القصة غير متاح حالياً، فيُعرض النص الإنجليزي مؤقتاً.'
                    : 'Note: Written German text is not available for this story yet, so the English text is shown for now.'}
                </span>
              )}
            </span>
          </p>
        )}

        {/* Saved vocabulary study drawer */}
        {showVocab && (
          <div
            className="mb-6 rounded-xl border p-4 space-y-3"
            style={{ borderColor: 'rgba(217,168,78,0.35)', backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <h5 className="text-xs font-black text-[#f3cf7a] flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5" />
                <span>
                  {lang !== 'en'
                    ? `الكلمات المحفوظة للمذاكرة (${savedVocab.length})`
                    : `Saved Vocabulary (${savedVocab.length})`}
                </span>
              </h5>
              <button
                type="button"
                onClick={() => setShowVocab(false)}
                className="p-1 rounded hover:bg-white/10 cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            {savedVocab.length === 0 ? (
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {lang !== 'en'
                  ? 'لسه مفيش كلمات محفوظة — افتح القصة بالإنجليزي واضغط على أي كلمة واحفظها!'
                  : 'No saved words yet — click any English word in the story to save it!'}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {savedVocab.map((item) => (
                  <div
                    key={item.word}
                    className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2"
                    style={{ borderColor: 'rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.03)' }}
                  >
                    <div className="min-w-0">
                      <div dir="ltr" className="text-xs font-black text-white truncate">
                        {item.word}
                      </div>
                      <div dir="rtl" className="text-[11px] text-[#f3cf7a] truncate">
                        {item.meaning}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakWord(item.word, item.sourceLang || 'en')}
                        title={lang !== 'en' ? 'نطق الكلمة' : 'Pronounce word'}
                        className="p-1.5 rounded-md hover:bg-white/10 cursor-pointer text-zinc-300"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaveWord(item.word, item.meaning)}
                        title={lang !== 'en' ? 'حذف' : 'Remove'}
                        className="p-1.5 rounded-md hover:bg-rose-500/20 cursor-pointer text-zinc-400 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Story prose — clean flowing text synced to audio */}
        <div
          dir={activeIsAr ? 'rtl' : 'ltr'}
          className={`space-y-2 ${activeIsAr ? 'text-right' : 'text-left'}`}
        >
          {/* The story text always comes from the /lore-stories payload.
              Timestamp segments only highlight/seek the paragraph they map
              to; seg.text is never rendered as story text. */}
          {visibleParagraphs.map((paragraph, pIdx) => {
            const isActive = pIdx === activeParaIdx;
            const paraStart = paragraphSync.paraStart[pIdx];
            const canSeek = paraStart !== null && paraStart !== undefined && audioAvailable;
            const sentences = !activeIsAr ? splitSentences(paragraph) : [];
            const textColor = isActive
              ? 'var(--text-primary)'
              : activeParaIdx >= 0
                ? 'var(--text-secondary)'
                : 'var(--text-primary)';
            return (
              <div
                key={pIdx}
                ref={(el) => {
                  segmentRefs.current[pIdx] = el;
                }}
                onClick={(e) => {
                  if (!canSeek) return;
                  // Word/translate buttons keep their own action.
                  if ((e.target as HTMLElement).closest('button')) return;
                  handleJumpToSegment(paraStart as number);
                }}
                title={canSeek ? (activeIsAr ? 'اضغط لتشغيل الصوت من هنا' : 'Play audio from here') : undefined}
                className={`group relative scroll-mt-28 lg:scroll-mt-20 space-y-2.5 ps-3 pe-1 py-1.5 transition-colors duration-300 border-s-2 ${canSeek ? 'cursor-pointer' : ''}`}
                style={{
                  borderColor: isActive || pIdx === 0 ? '#d9a84e' : 'transparent',
                  backgroundColor: isActive ? 'rgba(217,168,78,0.07)' : 'transparent',
                }}
              >
                {activeIsAr ? (
                  <p
                    className={
                      pIdx === 0
                        ? 'text-[17.5px] sm:text-[19px] leading-[2.15] font-medium transition-colors duration-300'
                        : `${bodyClass} transition-colors duration-300`
                    }
                    style={{ color: textColor, fontWeight: isActive ? 600 : undefined }}
                  >
                    {paragraph}
                  </p>
                ) : (
                  <>
                    <p
                      className={
                        pIdx === 0
                          ? 'text-[16.5px] sm:text-[18px] leading-[1.95] font-medium transition-colors duration-300'
                          : `${bodyClass} transition-colors duration-300`
                      }
                      style={{ color: textColor, fontWeight: isActive ? 600 : undefined }}
                    >
                      {sentences.map((sentence, sIdx) => {
                        const sKey = `${pIdx}-${sIdx}`;
                        const st = sentenceTrans[sKey];
                        return (
                          <React.Fragment key={sKey}>
                            {sentence.split(/(\s+)/).map((tok, tIdx) => {
                              if (/^\s+$/.test(tok)) return tok;
                              return (
                                <button
                                  key={tIdx}
                                  type="button"
                                  onClick={() => handleWordClick(tok)}
                                  className="inline p-0 m-0 bg-transparent border-0 text-inherit font-inherit cursor-pointer rounded-sm transition-colors hover:text-[#f3cf7a] hover:bg-[#d9a84e]/15"
                                >
                                  {tok}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              onClick={() => handleToggleSentence(sKey, sentence)}
                              title={lang !== 'en' ? 'ترجم الجملة للعربي' : 'Translate sentence'}
                              aria-label="Translate sentence to Arabic"
                              className="inline-flex align-middle items-center justify-center mx-1 w-5 h-5 rounded-md border transition-colors cursor-pointer hover:bg-[#d9a84e]/20"
                              style={{
                                borderColor: st?.open ? 'rgba(217,168,78,0.65)' : 'rgba(255,255,255,0.14)',
                                color: st?.open ? '#f3cf7a' : 'rgba(203,213,225,0.65)',
                                backgroundColor: st?.open ? 'rgba(217,168,78,0.14)' : 'transparent',
                              }}
                            >
                              <Languages className="w-3 h-3" />
                            </button>{' '}
                          </React.Fragment>
                        );
                      })}
                    </p>

                    {/* Inline Arabic translations right underneath clicked sentences */}
                    {sentences.map((_, sIdx) => {
                      const sKey = `${pIdx}-${sIdx}`;
                      const st = sentenceTrans[sKey];
                      if (!st?.open) return null;
                      return (
                        <div
                          key={`tr-${sKey}`}
                          dir="rtl"
                          className="text-right rounded-lg border-s-2 px-3.5 py-2 text-[13.5px] leading-7"
                          style={{
                            borderColor: '#d9a84e',
                            backgroundColor: 'rgba(217,168,78,0.08)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {st.loading ? (
                            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-300">
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#d9a84e]" />
                              {lang !== 'en' ? 'جارٍ الترجمة...' : 'Translating...'}
                            </span>
                          ) : st.error ? (
                            <span className="text-xs text-rose-300">{lang !== 'en' ? 'تعذرت الترجمة الآن، جرّب تاني.' : 'Translation failed. Please try again.'}</span>
                          ) : (
                            st.text
                          )}
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {needsClamp && (
          <div className="pt-8 text-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-bold cursor-pointer transition-colors hover:bg-white/[0.06]"
              style={{ borderColor: 'rgba(217,168,78,0.45)', color: '#f3cf7a' }}
            >
              {expanded ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  <span>{activeIsAr ? 'طي القصة' : 'Collapse'}</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  <span>
                    {activeIsAr
                      ? `أكمل القراءة (${paragraphs.length - 5} فقرة)`
                      : `Continue reading (${paragraphs.length - 5} more)`}
                  </span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Floating word translation card via portal — immune to parent transforms */}
      {typeof document !== 'undefined' &&
        activeWord &&
        createPortal(
          <div
            dir="rtl"
            className={`fixed inset-x-0 z-[44] flex justify-center px-4 pointer-events-none ${
              audioBarShowing ? 'bottom-[142px] lg:bottom-[76px]' : 'bottom-[78px] lg:bottom-6'
            }`}
          >
            <div
              className="pointer-events-auto w-full max-w-sm rounded-xl border p-3.5 shadow-2xl space-y-2.5"
              style={{
                backgroundColor: '#0e1422',
                borderColor: 'rgba(217,168,78,0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span dir="ltr" className="text-base font-black text-white truncate">
                    {activeWord.word}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakWord(activeWord.word, activeWord.sourceLang)}
                    title={lang !== 'en' ? 'اسمع نطق الكلمة' : 'Pronounce word'}
                    className="p-1.5 rounded-lg border border-white/10 hover:bg-white/10 cursor-pointer text-[#f3cf7a]"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWord(null)}
                  className="p-1 rounded-md hover:bg-white/10 cursor-pointer text-zinc-400"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="text-sm font-bold text-[#f3cf7a] min-h-[24px]">
                {activeWord.loading ? (
                  <span className="inline-flex items-center gap-1.5 text-xs text-zinc-300">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#d9a84e]" />
                    {lang !== 'en' ? 'جارٍ الترجمة...' : 'Translating...'}
                  </span>
                ) : activeWord.error ? (
                  <span className="text-xs text-rose-300">{lang !== 'en' ? 'تعذر جلب المعنى الآن.' : 'Could not fetch meaning right now.'}</span>
                ) : (
                  activeWord.meaning
                )}
              </div>

              {!activeWord.loading && !activeWord.error && activeWord.meaning && (
                <button
                  type="button"
                  onClick={() => toggleSaveWord(activeWord.word, activeWord.meaning, activeWord.sourceLang)}
                  className="w-full py-2 rounded-lg border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  style={{
                    borderColor: isWordSaved(activeWord.word)
                      ? 'rgba(52,211,153,0.5)'
                      : 'rgba(217,168,78,0.5)',
                    backgroundColor: isWordSaved(activeWord.word)
                      ? 'rgba(52,211,153,0.14)'
                      : 'rgba(217,168,78,0.14)',
                    color: isWordSaved(activeWord.word) ? '#6ee7b7' : '#f3cf7a',
                  }}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>
                    {isWordSaved(activeWord.word)
                      ? lang !== 'en' ? 'محفوظة في كلماتي ✓' : 'Saved ✓'
                      : lang !== 'en' ? 'حفظ في كلماتي' : 'Save word'}
                  </span>
                </button>
              )}
            </div>
          </div>,
          document.body
        )}

      {/* Persistent audio element so playback continues even if bar is minimized */}
      {audioSrc && audioAvailable && (
        <audio
          ref={audioRef}
          key={audioSrc}
          src={audioSrc}
          preload="metadata"
          onPlay={() => {
            setIsPlaying(true);
            setIsBuffering(false);
          }}
          onPause={(e) => {
            setIsPlaying(false);
            const t = e.currentTarget.currentTime;
            const d = e.currentTarget.duration;
            latestTimeRef.current = t;
            if (Number.isFinite(d) && d > 0) latestDurationRef.current = d;
            persistAudioPos(getAudioPosKey(slug, storyLang), t, d);
          }}
          onEnded={() => {
            setIsPlaying(false);
            setIsBuffering(false);
            latestTimeRef.current = 0;
            pendingRestoreTimeRef.current = null;
            persistAudioPos(getAudioPosKey(slug, storyLang), 0, 0);
          }}
          onWaiting={() => setIsBuffering(true)}
          onPlaying={() => setIsBuffering(false)}
          onCanPlay={() => setIsBuffering(false)}
          onLoadedMetadata={(e) => {
            const dur = e.currentTarget.duration;
            if (Number.isFinite(dur) && dur > 0) {
              setDuration(dur);
              latestDurationRef.current = dur;
            }
            const restore = pendingRestoreTimeRef.current;
            if (restore && restore > 3 && (!Number.isFinite(dur) || dur <= 0 || restore < dur - 5)) {
              try {
                e.currentTarget.currentTime = restore;
                setCurrentTime(restore);
                latestTimeRef.current = restore;
              } catch {
                // ignore seek errors
              }
            }
            pendingRestoreTimeRef.current = null;
            e.currentTarget.playbackRate = playbackRate;
          }}
          onDurationChange={(e) => {
            const dur = e.currentTarget.duration;
            if (Number.isFinite(dur) && dur > 0) {
              setDuration(dur);
              latestDurationRef.current = dur;
            }
          }}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            latestTimeRef.current = t;
            if (!isDraggingSeek) setCurrentTime(t);
            const now = Date.now();
            if (now - lastSavedAtRef.current >= 1500) {
              lastSavedAtRef.current = now;
              persistAudioPos(getAudioPosKey(slug, storyLang), t, e.currentTarget.duration);
            }
          }}
          onError={() => {
            setIsPlaying(false);
            setIsBuffering(false);
            setAudioAvailable(false);
          }}
        />
      )}

      {/* Rock-solid Fixed-Bottom Audio Recorder Bar (portaled to document.body) */}
      {typeof document !== 'undefined' &&
        audioBarShowing &&
        createPortal(
          <div
            className="fixed bottom-[64px] lg:bottom-0 inset-x-0 z-40 border-t backdrop-blur-md"
            role="region"
            aria-label={activeIsAr ? `مشغل صوت قصة ${championName}` : `${championName} audio player`}
            style={{
              borderColor: 'rgba(217,168,78,0.38)',
              backgroundColor: 'rgba(9,13,22,0.95)',
              boxShadow: '0 -10px 30px rgba(0,0,0,0.55)',
            }}
          >
            <div dir="ltr" className="max-w-4xl mx-auto px-3.5 py-2.5 sm:px-6 sm:py-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span
                  dir={activeIsAr ? 'rtl' : 'ltr'}
                  className="inline-flex items-center gap-1.5 truncate"
                  style={{ color: '#f4f4f5' }}
                >
                  <Headphones className="w-3.5 h-3.5 shrink-0 text-[#d9a84e]" />
                  <span className="truncate">
                    {activeIsAr ? `قصة ${championName}` : `${championName} Story`}
                  </span>
                  <span
                    className="shrink-0 px-1.5 py-0.5 rounded text-[9.5px] font-black uppercase"
                    style={{
                      backgroundColor: 'rgba(217,168,78,0.16)',
                      color: '#f3cf7a',
                    }}
                  >
                    {activeIsAr ? 'AR' : storyLang === 'de' ? 'DE' : 'EN'}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  {formatAudioTime(displayedTime)} / {formatAudioTime(duration)}
                </span>
              </div>

              {/* Pixel-accurate pointer seek track (100% immune to RTL range quirks) */}
              <div
                ref={seekBarRef}
                dir="ltr"
                role="slider"
                tabIndex={0}
                aria-label={activeIsAr ? 'تقديم أو تأخير الصوت' : 'Seek audio'}
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(displayedTime)}
                onPointerDown={handleSeekPointerDown}
                onPointerMove={handleSeekPointerMove}
                onPointerUp={handleSeekPointerUp}
                onPointerCancel={handleSeekPointerCancel}
                onKeyDown={handleSeekKeyDown}
                className="relative h-5 flex items-center select-none touch-none cursor-pointer group"
              >
                <div className="relative w-full h-1.5 group-hover:h-2 transition-all rounded-full bg-white/15 pointer-events-none">
                  <div
                    className="absolute top-0 bottom-0 left-0 rounded-full"
                    style={{ width: `${progressPct}%`, backgroundColor: '#d9a84e' }}
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#090d16] shadow transition-transform group-hover:scale-110"
                    style={{ left: `${progressPct}%`, backgroundColor: '#f3cf7a' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 items-center gap-2">
                <div />

                <div className="flex items-center justify-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => handleSkip(-5)}
                    title={activeIsAr ? 'رجوع 5 ثواني' : 'Back 5s'}
                    aria-label="Back 5 seconds"
                    className="inline-flex items-center justify-center px-2 py-1 rounded-md text-[11px] font-extrabold text-zinc-300 hover:text-white hover:bg-white/10 cursor-pointer tabular-nums shrink-0"
                  >
                    -5s
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={
                      isPlaying
                        ? activeIsAr
                          ? 'إيقاف القصة الصوتية'
                          : 'Pause audio story'
                        : activeIsAr
                          ? 'تشغيل القصة الصوتية'
                          : 'Play audio story'
                    }
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full shrink-0 flex items-center justify-center transition-transform active:scale-95 cursor-pointer shadow-lg"
                    style={{
                      backgroundColor: '#d9a84e',
                      color: '#090d16',
                    }}
                  >
                    {isBuffering && isPlaying ? (
                      <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSkip(5)}
                    title={activeIsAr ? 'تقديم 5 ثواني' : 'Forward 5s'}
                    aria-label="Forward 5 seconds"
                    className="inline-flex items-center justify-center px-2 py-1 rounded-md text-[11px] font-extrabold text-zinc-300 hover:text-white hover:bg-white/10 cursor-pointer tabular-nums shrink-0"
                  >
                    +5s
                  </button>
                </div>

                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={handleCycleSpeed}
                    dir="ltr"
                    title={activeIsAr ? 'تغيير سرعة التشغيل' : 'Playback speed'}
                    className="shrink-0 px-2.5 py-1 rounded-md border text-[11px] font-extrabold tabular-nums cursor-pointer transition-colors hover:bg-white/[0.08]"
                    style={{
                      borderColor: playbackRate === 1 ? 'rgba(255,255,255,0.16)' : 'rgba(217,168,78,0.55)',
                      color: playbackRate === 1 ? 'var(--text-secondary)' : '#f3cf7a',
                    }}
                  >
                    {playbackRate}x
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </article>
  );
};

