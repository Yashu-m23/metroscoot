export const CompareActions = () => {
  return (
    <div className="flex flex-wrap gap-4">
      <button
        type="button"
        className="h-[52px] rounded-[8px] border-2 border-[#111827] px-6 text-sm font-semibold text-text-primary"
      >
        Add More Laptops
      </button>
      <button
        type="button"
        className="h-[52px] rounded-[8px] bg-primary px-6 text-sm font-semibold text-white"
      >
        Reset Comparison
      </button>
    </div>
  );
};

export default CompareActions;
