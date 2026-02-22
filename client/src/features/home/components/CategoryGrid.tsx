import type { CategoryCardItem } from '../types';
import { CategoryCard } from './CategoryCard';

interface CategoryGridProps {
  items: CategoryCardItem[];
}

export const CategoryGrid = ({ items }: CategoryGridProps) => {
  return (
    <section className="pt-12">
      <h2 className="text-xl font-semibold text-text-primary">Shop by Category</h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-3 md:grid-cols-2">
        {items.map(item => (
          <CategoryCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
