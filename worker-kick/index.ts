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

type LiveMapEntry = { viewerCount: number; title?: string; platform: 'Kick' };

async function checkKickChannel(slug: string): Promise<{ ok: boolean; entry: LiveMapEntry | null }> {
  try {
    const res = await fetch(`https://kick.com/api/v2/channels/${encodeURIComponent(slug)}`, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return { ok: false, entry: null };
    const j = (await res.json()) as {
      livestream?: { viewer_count?: number; session_title?: string; is_live?: boolean } | null;
    };
    if (j?.livestream && j.livestream.is_live !== false) {
      return {
        ok: true,
        entry: {
          viewerCount: j.livestream.viewer_count || 0,
          title: j.livestream.session_title,
          platform: 'Kick',
        },
      };
    }
    return { ok: true, entry: null };
  } catch {
    return { ok: false, entry: null };
  }
}

export default {
  async fetch(): Promise<Response> {
    return new Response('Not Found', { status: 404 });
  },

  async scheduled(event: { scheduledTime?: number }, env: Env): Promise<void> {
    if (!env.LIVE_DATA) return;

    const allCreators = INITIAL_CREATORS.filter((c) => c.kind !== 'team');
    const kickSlugs = [
      ...new Set(
        allCreators
          .flatMap((c) =>
            c.platforms
              .filter((p) => p.platform === 'Kick')
              .map((p) => p.url.split('kick.com/')[1]?.split(/[/?#]/)[0]?.toLowerCase() || '')
          )
          .filter((s) => /^[a-z0-9_-]{2,50}$/.test(s))
      ),
    ];
    if (kickSlugs.length === 0) return;

    // 40 Kick channels per minute = 40 external fetches + 2 R2 ops (42 < 50 free limit).
    // Up to 40 channels refresh EVERY 60s; 80 refresh every 2 min; 120 every 3 min!
    const BATCH_SIZE = 40;
    const batchCount = Math.max(1, Math.ceil(kickSlugs.length / BATCH_SIZE));
    const tick = Math.floor((event?.scheduledTime || Date.now()) / 60000);
    const batchIdx = tick % batchCount;
    const batch = kickSlugs.slice(batchIdx * BATCH_SIZE, (batchIdx + 1) * BATCH_SIZE);
    const validSet = new Set(kickSlugs);

    const liveMap: Record<string, LiveMapEntry> = {};
    try {
      const existing = await env.LIVE_DATA.get('kick-live.json');
      if (existing) {
        const parsed = (await new Response(existing.body).json()) as { liveMap?: Record<string, LiveMapEntry> };
        if (parsed?.liveMap && typeof parsed.liveMap === 'object') {
          for (const [slug, entry] of Object.entries(parsed.liveMap)) {
            if (validSet.has(slug)) liveMap[slug] = entry;
          }
        }
      }
    } catch {
      // start fresh on read/parse error
    }

    const results = await Promise.all(
      batch.map(async (slug) => ({ slug, ...(await checkKickChannel(slug)) }))
    );

    const anySucceeded = results.some((r) => r.ok);
    if (anySucceeded) {
      for (const r of results) {
        if (!r.ok) continue;
        if (r.entry) liveMap[r.slug] = r.entry;
        else delete liveMap[r.slug];
      }
    }

    await env.LIVE_DATA.put(
      'kick-live.json',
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
