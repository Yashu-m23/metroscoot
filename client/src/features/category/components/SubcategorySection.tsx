import { Link } from 'react-router-dom';
import type { SubcategoryItem } from '../types';
import { SubcategoryCard } from './SubcategoryCard';

interface SubcategorySectionProps {
  items: SubcategoryItem[];
  onItemClick?: (item: SubcategoryItem) => void;
  viewAllHref?: string;
}

export const SubcategorySection = ({
  items,
  onItemClick,
  viewAllHref = '#',
}: SubcategorySectionProps) => {
  return (
    <section className="pt-10">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text-primary">Explore by sub category</h2>
        <Link
          to={viewAllHref}
          className="flex items-center gap-2 text-sm font-semibold text-primary"
        >
          View All
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-5 md:grid-cols-3">
        {items.map(item => (
          <SubcategoryCard key={item.id} item={item} onClick={onItemClick} />
        ))}
      </div>
    </section>
  );
};

export default SubcategorySection;
