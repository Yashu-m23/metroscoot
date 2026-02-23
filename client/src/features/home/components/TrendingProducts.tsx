import { Link } from 'react-router-dom';
import type { ProductItem } from '../types';
import { ProductCard } from './ProductCard';

interface TrendingProductsProps {
  items: ProductItem[];
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string) => void;
  onProductClick: (id: string) => void;
  viewAllHref?: string;
}

export const TrendingProducts = ({
  items,
  favoriteIds,
  onToggleFavorite,
  onProductClick,
  viewAllHref = '/products',
}: TrendingProductsProps) => {
  return (
    <section className="pt-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text-primary">Trending Now</h2>
        <Link
          to={viewAllHref}
          className="rounded-[8px] border border-border px-4 py-2 text-sm font-medium text-primary"
        >
          View All
        </Link>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-4 md:grid-cols-2">
        {items.map(item => (
          <ProductCard
            key={item.id}
            item={item}
            isFavorite={favoriteIds.has(item.id)}
            onToggleFavorite={onToggleFavorite}
            onClick={onProductClick}
          />
        ))}
      </div>
    </section>
  );
};

export default TrendingProducts;
