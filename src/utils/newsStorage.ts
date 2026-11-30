import { getDailyOfflineNewsArticles } from '../data/newsData';
import { NewsArticle } from '../types/education';

const LIVE_NEWS_CACHE_KEY = 'elikia_live_news_rdc_v4';
const CLIENT_NEWS_TTL_MS = 10 * 60 * 1000;

interface CachedNewsBundle {
  updatedAt: number;
  dayKey: string;
  items: NewsArticle[];
}

function normalizeArticleMedia(item: NewsArticle): NewsArticle {
  const fixUrl = (u?: string) =>
    u
      ? u.replace(
          /^http:\/\/(images\.euronews\.com|fr\.africanews\.com|actualite\.cd|habarirdc\.net)/i,
          'https://$1'
        )
      : u;
  return {
    ...item,
    imageUrl: fixUrl(item.imageUrl),
    sourceUrl: fixUrl(item.sourceUrl) || item.sourceUrl,
  };
}

export function getClientKinshasaDayKey(ms = Date.now()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Africa/Kinshasa',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date(ms));
  } catch {
    return new Date(ms).toISOString().slice(0, 10);
  }
}

export function getTodayEditionBadgeLabel(): string {
  try {
    const formatted = new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Africa/Kinshasa',
      day: 'numeric',
      month: 'short',
    }).format(new Date());
    return `Édition du ${formatted}`;
  } catch {
    return 'Édition du jour';
  }
}

export function getCachedPublications(): NewsArticle[] {
  try {
    const raw = localStorage.getItem(LIVE_NEWS_CACHE_KEY);
    if (!raw) return getDailyOfflineNewsArticles();
    const parsed = JSON.parse(raw) as CachedNewsBundle;
    if (Array.isArray(parsed?.items) && parsed.items.length > 0) {
      return parsed.items.map(normalizeArticleMedia);
    }
  } catch {
    // ignore storage errors
  }
  return getDailyOfflineNewsArticles();
}

export function isClientNewsCacheFresh(): boolean {
  try {
    const raw = localStorage.getItem(LIVE_NEWS_CACHE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as CachedNewsBundle;
    const todayKey = getClientKinshasaDayKey();
    return (
      Array.isArray(parsed?.items) &&
      parsed.items.length > 0 &&
      parsed.dayKey === todayKey &&
      Date.now() - Number(parsed.updatedAt || 0) < CLIENT_NEWS_TTL_MS
    );
  } catch {
    return false;
  }
}

export async function fetchLatestPublications(forceRefresh = false): Promise<{
  items: NewsArticle[];
  isLive: boolean;
  dayKey: string;
}> {
  const currentDayKey = getClientKinshasaDayKey();

  if (!forceRefresh && isClientNewsCacheFresh()) {
    const cached = getCachedPublications();
    return {
      items: cached,
      isLive: cached.some((i) => i.isLive),
      dayKey: currentDayKey,
    };
  }

  try {
    const url = forceRefresh ? '/api/news?refresh=1' : '/api/news';
    const resp = await fetch(url);
    if (!resp.ok) {
      return {
        items: getCachedPublications(),
        isLive: false,
        dayKey: currentDayKey,
      };
    }
    const data = (await resp.json()) as {
      items?: NewsArticle[];
      dayKey?: string;
    };
    if (Array.isArray(data.items) && data.items.length > 0) {
      const normalized = data.items.map(normalizeArticleMedia);
      const bundle: CachedNewsBundle = {
        updatedAt: Date.now(),
        dayKey: data.dayKey || currentDayKey,
        items: normalized,
      };
      try {
        localStorage.setItem(LIVE_NEWS_CACHE_KEY, JSON.stringify(bundle));
      } catch {
        // ignore quota limits
      }
      return {
        items: normalized,
        isLive: true,
        dayKey: bundle.dayKey,
      };
    }
  } catch {
    // network error -> return local cached or daily-rotated offline items
  }

  const fallback = getCachedPublications();
  return {
    items: fallback,
    isLive: fallback.some((i) => i.isLive),
    dayKey: currentDayKey,
  };
}
