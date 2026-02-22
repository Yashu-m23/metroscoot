import filtersIconUrl from '@/assets/icons/filters.svg';
import type { LaptopFilterGroup } from '../types';

interface LaptopFiltersProps {
  groups: LaptopFilterGroup[];
  selected: Record<string, Set<string>>;
  onToggle: (groupId: string, optionId: string) => void;
  minPrice: number;
  maxPrice: number;
  selectedMin: number;
  selectedMax: number;
  onMinChange: (value: number) => void;
  onMaxChange: (value: number) => void;
}

export const LaptopFilters = ({
  groups,
  selected,
  onToggle,
  minPrice,
  maxPrice,
  selectedMin,
  selectedMax,
  onMinChange,
  onMaxChange,
}: LaptopFiltersProps) => {
  return (
    <aside className="w-full rounded-[8px] border border-border bg-white p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-primary">
        <img src={filtersIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
        FILTERS
      </div>
      <div className="mt-6 space-y-6 text-sm text-text-secondary">
        {groups.map(group => (
          <div key={group.id}>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-text-tertiary">
              {group.label}
            </p>
            <div className="mt-3 space-y-2">
              {group.options.map(option => {
                const isChecked = selected[group.id]?.has(option.id);
                return (
                  <label key={option.id} className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                        checked={isChecked}
                        onChange={() => onToggle(group.id, option.id)}
                      />
                      {option.label}
                    </span>
                    <span className="text-xs text-text-tertiary">({option.count})</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-text-tertiary">
            Price Range
          </p>
          <div className="mt-4 flex items-center justify-between text-xs text-text-tertiary">
            <span>${selectedMin}</span>
            <span>${selectedMax}</span>
          </div>
          <div className="mt-3">
            <div className="relative h-2 rounded-full bg-[#E5E7EB]">
              <div
                className="absolute h-2 rounded-full bg-primary"
                style={{
                  left: `${((selectedMin - minPrice) / (maxPrice - minPrice)) * 100}%`,
                  right: `${100 - ((selectedMax - minPrice) / (maxPrice - minPrice)) * 100}%`,
                }}
              />
            </div>
            <div className="relative mt-2">
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                value={selectedMin}
                onChange={event => onMinChange(Number(event.target.value))}
                className="range-primary absolute -top-3 h-8 w-full appearance-none bg-transparent"
              />
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                value={selectedMax}
                onChange={event => onMaxChange(Number(event.target.value))}
                className="range-primary absolute -top-3 h-8 w-full appearance-none bg-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default LaptopFilters;
