import { INITIAL_CREATORS } from '../src/data/creatorsData';

interface R2BucketLike {
  get: (key: string) => Promise<{ body: ReadableStream } | null>;
  put: (
    key: string,
    value: string,
    options?: { httpMetadata?: { contentType?: string; cacheControl?: string } }
  ) => Promise<unknown>;
}

interface Env {
  LIVE_DATA: R2BucketLike;
}

type LiveMapEntry = { viewerCount: number; title?: string; platform: 'YouTube' };

async function checkYouTubeHandle(handle: string): Promise<LiveMapEntry | null> {
  try {
    const res = await fetch(`https://www.youtube.com/@${encodeURIComponent(handle)}/live`, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      signal: AbortSignal.timeout(7000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    if (!html.includes('"isLive":true') || !html.includes('watching now')) return null;
    const viewers = /"text":"([\d,]+)"\},\{"text":" watching now"/.exec(html);
    const title = /"title":\{"simpleText":"((?:[^"\\]|\\.){1,120})"\}/.exec(html);
    return {
      viewerCount: viewers ? Number(viewers[1].replace(/,/g, '')) || 0 : 0,
      title: title ? title[1] : undefined,
      platform: 'YouTube',
    };
  } catch {
    return null;
  }
}

export default {
  async fetch(): Promise<Response> {
    return new Response('Not Found', { status: 404 });
  },

  async scheduled(event: { scheduledTime?: number }, env: Env): Promise<void> {
    if (!env.LIVE_DATA) return;

    const allCreators = INITIAL_CREATORS.filter((c) => c.kind !== 'team');
    const ytHandles = [
      ...new Set(
        allCreators
          .flatMap((c) =>
            c.platforms
              .filter((p) => p.platform === 'YouTube' && p.url.includes('@'))
              .map((p) => p.url.split('@')[1]?.split(/[/?#]/)[0]?.toLowerCase() || '')
          )
          .filter((h) => /^[a-z0-9._-]{2,40}$/i.test(h))
      ),
    ];
    if (ytHandles.length === 0) return;

    // 40 handles per minute = 40 external fetches + 2 R2 ops (42 < 50 limit).
    // With 79 handles, ALL YouTube channels refresh every 2 minutes!
    const BATCH_SIZE = 40;
    const batchCount = Math.max(1, Math.ceil(ytHandles.length / BATCH_SIZE));
    const tick = Math.floor((event?.scheduledTime || Date.now()) / 60000);
    const batchIdx = tick % batchCount;
    const batch = ytHandles.slice(batchIdx * BATCH_SIZE, (batchIdx + 1) * BATCH_SIZE);

    let liveMap: Record<string, LiveMapEntry> = {};
    try {
      const existing = await env.LIVE_DATA.get('yt-live.json');
      if (existing) {
        const parsed = (await new Response(existing.body).json()) as { liveMap?: Record<string, LiveMapEntry> };
        if (parsed?.liveMap && typeof parsed.liveMap === 'object') liveMap = { ...parsed.liveMap };
      }
    } catch {
      liveMap = {};
    }

    const results = await Promise.all(
      batch.map(async (h) => ({ handle: h, entry: await checkYouTubeHandle(h) }))
    );

    for (const h of batch) delete liveMap[h];
    for (const { handle, entry } of results) {
      if (entry) liveMap[handle] = entry;
    }

    await env.LIVE_DATA.put(
      'yt-live.json',
      JSON.stringify({ ok: true, ts: Date.now(), batchIdx, batchCount, liveMap }),
      {
        httpMetadata: {
          contentType: 'application/json; charset=utf-8',
          cacheControl: 'public, max-age=45, s-maxage=45',
        },
      }
    );
  },
};
