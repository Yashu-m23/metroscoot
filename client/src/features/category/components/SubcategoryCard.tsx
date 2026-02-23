import clsx from 'clsx';
import type { SubcategoryItem } from '../types';

interface SubcategoryCardProps {
  item: SubcategoryItem;
  className?: string;
  onClick?: (item: SubcategoryItem) => void;
}

export const SubcategoryCard = ({ item, className = '', onClick }: SubcategoryCardProps) => {
  return (
    <button
      type="button"
      className={clsx(
        'flex h-[298px] w-full flex-col overflow-hidden rounded-[8px] border border-border bg-white text-left shadow-sm',
        className
      )}
      onClick={() => onClick?.(item)}
    >
      <div className="h-[170px] w-full">
        <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-center px-4">
        <p className="text-lg font-semibold text-text-primary">{item.title}</p>
        <p className="mt-1 text-sm text-text-tertiary">{item.items}</p>
      </div>
    </button>
  );
};

export default SubcategoryCard;
