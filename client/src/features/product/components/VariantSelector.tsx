import clsx from 'clsx';
import type { ProductVariantOption } from '../types';

interface VariantSelectorProps {
  label: string;
  options: ProductVariantOption[];
  selectedId: string;
  onChange: (option: ProductVariantOption) => void;
}

export const VariantSelector = ({ label, options, selectedId, onChange }: VariantSelectorProps) => {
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
            onClick={() => onChange(option)}
            className={clsx(
              'rounded-[8px] border px-4 py-2 text-sm font-semibold',
              option.id === selectedId
                ? 'border-primary bg-[#EEF1FF] text-primary shadow-[0px_4px_8px_rgba(0,0,0,0.12)]'
                : 'border-border bg-white text-text-secondary'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default VariantSelector;
