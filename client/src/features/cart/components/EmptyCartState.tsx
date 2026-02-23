import emptyBagIconUrl from '@/assets/icons/empty-bag.svg';

interface EmptyCartStateProps {
  onContinueShopping: () => void;
}

export const EmptyCartState = ({ onContinueShopping }: EmptyCartStateProps) => {
  return (
    <div className="flex min-h-[620px] w-full items-center justify-center px-4">
      <div className="w-full max-w-[752px] rounded-[12px] border border-border bg-white px-6 py-12 text-center shadow-sm">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#EEF2FF]">
          <img src={emptyBagIconUrl} alt="" aria-hidden="true" className="h-12 w-12" />
        </div>
        <h2 className="mt-6 text-[32px] font-semibold text-text-primary">Your Cart is Empty</h2>
        <p className="mt-3 text-base text-text-tertiary">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <button
          type="button"
          onClick={onContinueShopping}
          className="mt-8 h-14 min-w-[208px] rounded-[8px] bg-primary px-8 text-base font-semibold text-white"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default EmptyCartState;
