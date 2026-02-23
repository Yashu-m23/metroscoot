interface CompareActionsProps {
  subcategory: string;
  onAddMore: () => void;
  onReset: () => void;
  onPageChange: (page: number) => void;
  skip: number;
  limit: number;
}

const titleCase = (value: string) =>
  value
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export const CompareActions = ({
  subcategory,
  onAddMore,
  onReset,
  onPageChange,
  skip,
  limit,
}: CompareActionsProps) => {
  return (
    <div className="flex flex-wrap gap-4">
      <button
        type="button"
        className="h-[52px] rounded-[8px] border-2 border-[#111827] px-6 text-sm font-semibold text-text-primary"
        onClick={onAddMore}
      >
        Add More {titleCase(subcategory)}
      </button>
      <button
        type="button"
        className="h-[52px] rounded-[8px] bg-primary px-6 text-sm font-semibold text-white"
        onClick={onReset}
      >
        Reset Comparison
      </button>
      <div className="ml-auto flex items-center gap-2 text-sm text-text-tertiary">
        <button
          type="button"
          className="rounded-[6px] border border-border px-2 py-1"
          onClick={() => onPageChange(Math.max(1, Math.floor(skip / limit)))}
        >
          Prev
        </button>
        <button
          type="button"
          className="rounded-[6px] border border-border px-2 py-1"
          onClick={() => onPageChange(Math.floor(skip / limit) + 2)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CompareActions;
