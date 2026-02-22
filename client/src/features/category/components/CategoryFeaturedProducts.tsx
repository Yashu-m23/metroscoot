import { Button } from '@/design-system';
import type { CategoryProduct } from '../types';
import { ProductCard } from '@/features/home/components/ProductCard';

interface CategoryFeaturedProductsProps {
  items: CategoryProduct[];
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string) => void;
}

export const CategoryFeaturedProducts = ({
  items,
  favoriteIds,
  onToggleFavorite,
}: CategoryFeaturedProductsProps) => {
  return (
    <section className="pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Featured Products</h2>
          <p className="mt-1 text-sm text-text-tertiary">
            Hand-picked bestsellers and new arrivals
          </p>
        </div>
        <Button className="rounded-[10px] px-5 py-2" size="sm">
          View All Electronics →
        </Button>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-4 md:grid-cols-2">
        {items.map(item => (
          <ProductCard
            key={item.id}
            item={item}
            isFavorite={favoriteIds.has(item.id)}
            onToggleFavorite={onToggleFavorite}
            className="rounded-[12px]"
            imageClassName="h-[266px]"
            contentClassName="px-4 py-4"
            onClick={() => {
              // placeholder
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default CategoryFeaturedProducts;
