import clsx from 'clsx';
import type { CategoryCardItem } from '../types';

interface CategoryCardProps {
  item: CategoryCardItem;
  className?: string;
}

export const CategoryCard = ({ item, className = '' }: CategoryCardProps) => {
  return (
    <button
      type="button"
      className={clsx(
        'relative h-[192px] w-full cursor-pointer overflow-hidden rounded-[10px] text-left',
        className
      )}
      onClick={() => {
        // placeholder
      }}
    >
      <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute bottom-4 left-4 text-white">
        <p className="text-lg font-semibold">{item.title}</p>
        <p className="text-sm opacity-90">{item.items}</p>
      </div>
    </button>
  );
};

export default CategoryCard;
