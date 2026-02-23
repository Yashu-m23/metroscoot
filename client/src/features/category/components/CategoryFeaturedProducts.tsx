import { Link } from 'react-router-dom';
import type { CategoryProduct } from '../types';
import { ProductCard } from '@/features/home/components/ProductCard';
import Pagination from './Pagination';

interface CategoryFeaturedProductsProps {
  items: CategoryProduct[];
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string) => void;
  onProductClick: (id: string) => void;
  viewAllHref: string;
  totalCount: number;
  skip: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export const CategoryFeaturedProducts = ({
  items,
  favoriteIds,
  onToggleFavorite,
  onProductClick,
  viewAllHref,
  totalCount,
  skip,
  limit,
  onPageChange,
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
        <Link
          to={viewAllHref}
          className="rounded-[10px] bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-hover"
        >
          View All →
        </Link>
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
            onClick={onProductClick}
          />
        ))}
      </div>
      <Pagination
        totalCount={totalCount}
        skip={skip}
        limit={limit}
        onPageChange={onPageChange}
        className="mt-6"
      />
    </section>
  );
};

export default CategoryFeaturedProducts;
