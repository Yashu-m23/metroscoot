const STORAGE_KEY = 'recent_searches';
const MAX_ITEMS = 6;

export const getRecentSearches = (): string[] => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(item => typeof item === 'string' && item.trim().length > 0);
  } catch {
    return [];
  }
};

export const addRecentSearch = (value: string) => {
  if (typeof window === 'undefined') {
    return [];
  }

  const normalized = value.trim();
  if (!normalized) return getRecentSearches();
  const existing = getRecentSearches();
  const next = [
    normalized,
    ...existing.filter(item => item.toLowerCase() !== normalized.toLowerCase()),
  ].slice(0, MAX_ITEMS);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
};
