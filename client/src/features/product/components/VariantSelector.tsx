import clsx from 'clsx';
import type { ProductVariantOption } from '../types';

interface VariantSelectorProps {
  label: string;
  options: ProductVariantOption[];
  selectedId: string;
  onChange: (option: ProductVariantOption) => void;
  selectedBadgeText?: string;
}

export const VariantSelector = ({
  label,
  options,
  selectedId,
  onChange,
  selectedBadgeText,
}: VariantSelectorProps) => {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-text-tertiary">
        {label}:{' '}
        <span className="text-primary">{options.find(o => o.id === selectedId)?.label}</span>
      </p>
      <div className="grid grid-cols-3 gap-3">
        {options.map(option => (
          <button
            key={option.id}
            type="button"
            onClick={() => (option.disabled ? null : onChange(option))}
            className={clsx(
              'relative rounded-[8px] border px-4 py-2 text-sm font-semibold',
              option.id === selectedId
                ? 'border-primary bg-[#EEF1FF] text-primary shadow-[0px_4px_8px_rgba(0,0,0,0.12)]'
                : 'border-border bg-white text-text-secondary',
              option.disabled && 'bg-[#F3F4F6] text-text-tertiary'
            )}
            disabled={option.disabled}
          >
            <span className={option.disabled ? 'opacity-50' : ''}>{option.label}</span>
            {option.id === selectedId && selectedBadgeText ? (
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#DC2626] text-xs font-semibold text-white">
                {selectedBadgeText}
              </span>
            ) : null}
            {option.disabled ? (
              <span className="pointer-events-none absolute inset-0">
                <span className="absolute left-0 right-0 top-1/2 h-[2px] -rotate-12 bg-[#9CA3AF]" />
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
};

export default VariantSelector;
