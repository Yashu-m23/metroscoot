import type { LaptopProduct } from '../types';
import { LaptopProductCard } from './LaptopProductCard';

interface LaptopProductGridProps {
  items: LaptopProduct[];
  onProductClick?: (id: string) => void;
  favoriteIds?: Set<string>;
  onToggleFavorite?: (id: string) => void;
}

export const LaptopProductGrid = ({
  items,
  onProductClick,
  favoriteIds = new Set<string>(),
  onToggleFavorite,
}: LaptopProductGridProps) => {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {items.map(item => (
        <LaptopProductCard
          key={item.id}
          item={item}
          onClick={onProductClick}
          onToggleFavorite={onToggleFavorite}
          isFavorite={favoriteIds.has(item.id)}
        />
      ))}
    </div>
  );
};

export default LaptopProductGrid;
