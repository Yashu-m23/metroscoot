import { useState } from 'react';

export const useCategoryState = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState('Electronics');
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

  const toggleCategory = (category: string) => {
    setExpandedCategory(prev => (prev === category ? '' : category));
  };

  const toggleFavorite = (id: string) => {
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

  return {
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    expandedCategory,
    toggleCategory,
    favoriteIds,
    toggleFavorite,
  };
};

export default useCategoryState;
