interface QuantityStepperProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export const QuantityStepper = ({ value, onIncrement, onDecrement }: QuantityStepperProps) => {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-text-tertiary">Qty:</span>
      <div className="flex items-center rounded-[10px] border border-border bg-white px-2 py-1">
        <button
          type="button"
          onClick={onDecrement}
          className="h-8 w-8 rounded-[8px] text-lg font-semibold text-text-tertiary"
        >
          -
        </button>
        <span className="w-8 text-center text-sm font-semibold text-text-primary">{value}</span>
        <button
          type="button"
          onClick={onIncrement}
          className="h-8 w-8 rounded-[8px] text-lg font-semibold text-text-tertiary"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default QuantityStepper;
