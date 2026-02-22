import clsx from 'clsx';
import type { LaptopSortKey } from '../types';

interface LaptopSortBarProps {
  sortKey: LaptopSortKey;
  onChange: (key: LaptopSortKey) => void;
}

const sortOptions: { key: LaptopSortKey; label: string }[] = [
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
  { key: 'popularity', label: 'Popularity' },
];

export const LaptopSortBar = ({ sortKey, onChange }: LaptopSortBarProps) => {
  return (
    <div className="flex w-full items-center justify-between rounded-[8px] border border-border bg-white px-4 py-4">
      <div className="flex items-center gap-3 text-sm text-text-secondary">
        <span>Sort by:</span>
        <div className="flex flex-wrap items-center gap-3">
          {sortOptions.map(option => (
            <button
              key={option.key}
              type="button"
              onClick={() => onChange(option.key)}
              className={clsx(
                'rounded-[12px] px-4 py-2 text-sm font-medium transition-colors',
                sortKey === option.key
                  ? 'bg-[#1E5EFF] text-white shadow-sm'
                  : 'bg-[#F4F5F7] text-text-secondary'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LaptopSortBar;
