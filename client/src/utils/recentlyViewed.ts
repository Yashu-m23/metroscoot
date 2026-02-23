const STORAGE_KEY = 'recently_viewed_products';
const MAX_ITEMS = 5;

export type RecentlyViewedEntry = {
  id: string;
  title: string;
  price: number;
  viewedAt: number;
};

export const getRecentlyViewed = (): RecentlyViewedEntry[] => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as RecentlyViewedEntry[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(item => Boolean(item?.id && item?.title));
  } catch {
    return [];
  }
};

export const addRecentlyViewed = (entry: Omit<RecentlyViewedEntry, 'viewedAt'>) => {
  if (typeof window === 'undefined') {
    return [];
  }

  const existing = getRecentlyViewed();
  const nextEntry: RecentlyViewedEntry = { ...entry, viewedAt: Date.now() };
  const deduped = [nextEntry, ...existing.filter(item => item.id !== entry.id)];
  const next = deduped.slice(0, MAX_ITEMS);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
};
