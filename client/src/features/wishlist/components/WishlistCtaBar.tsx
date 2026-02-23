import cartIconUrl from '@/assets/icons/cart-outline.svg';

interface WishlistCtaBarProps {
  onAddAllToCart: () => void;
  disableAction: boolean;
}

export const WishlistCtaBar = ({ onAddAllToCart, disableAction }: WishlistCtaBarProps) => {
  return (
    <div className="flex flex-col gap-4 rounded-[12px] border border-border bg-white px-6 py-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-text-primary">Ready to checkout?</h2>
        <p className="text-sm text-text-tertiary">Add all items to cart and proceed to checkout</p>
      </div>
      <button
        type="button"
        onClick={onAddAllToCart}
        disabled={disableAction}
        className="flex h-12 items-center justify-center gap-2 rounded-[8px] bg-primary px-6 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-border"
      >
        <img src={cartIconUrl} alt="" aria-hidden="true" className="h-4 w-4 brightness-0 invert" />
        Add All to Cart
      </button>
    </div>
  );
};

export default WishlistCtaBar;
