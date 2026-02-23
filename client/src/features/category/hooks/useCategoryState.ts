import { useMemo, useState } from 'react';

export const useCategoryState = (isGuest = false) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState('Electronics');
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

  const toggleCategory = (category: string) => {
    setExpandedCategory(prev => (prev === category ? '' : category));
  };

  const toggleFavorite = (id: string) => {
    if (isGuest) return;
    setFavoriteIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const resolvedFavoriteIds = useMemo(() => {
    if (isGuest) {
      return new Set<string>();
    }

    return favoriteIds;
  }, [favoriteIds, isGuest]);

  return {
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    expandedCategory,
    toggleCategory,
    favoriteIds: resolvedFavoriteIds,
    toggleFavorite,
  };
};

export default useCategoryState;
