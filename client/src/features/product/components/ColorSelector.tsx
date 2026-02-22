import clsx from 'clsx';

interface ColorSelectorProps {
  label: string;
  options: { id: string; name: string; hex: string }[];
  selectedId: string;
  onChange: (id: string) => void;
}

export const ColorSelector = ({ label, options, selectedId, onChange }: ColorSelectorProps) => {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-text-tertiary">
        {label}:{' '}
        <span className="text-primary">{options.find(o => o.id === selectedId)?.name}</span>
      </p>
      <div className="flex items-center gap-3">
        {options.map(option => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={clsx(
              'h-12 w-12 rounded-full border-2',
              option.id === selectedId ? 'border-primary shadow-lg' : 'border-white'
            )}
            style={{ backgroundColor: option.hex }}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorSelector;
