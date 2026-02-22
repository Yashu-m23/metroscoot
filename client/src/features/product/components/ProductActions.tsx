import cartIconUrl from '@/assets/icons/cart-outline.svg';
import boltIconUrl from '@/assets/icons/bolt.svg';

interface ProductActionsProps {
  onAddToCart: () => void;
}

export const ProductActions = ({ onAddToCart }: ProductActionsProps) => {
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={onAddToCart}
        className="flex h-[56px] w-full items-center justify-center gap-3 rounded-[8px] bg-primary text-sm font-semibold text-white"
      >
        <img src={cartIconUrl} alt="" aria-hidden="true" className="h-5 w-5" />
        Add to Cart
      </button>
      <button
        type="button"
        onClick={() => {
          // placeholder
        }}
        className="flex h-[56px] w-full items-center justify-center gap-3 rounded-[8px] bg-[#16A34A] text-sm font-semibold text-white"
      >
        <img src={boltIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
        Buy Now
      </button>
      <button
        type="button"
        onClick={() => {
          // placeholder
        }}
        className="h-[52px] w-full rounded-[8px] border-2 border-primary text-sm font-semibold text-primary"
      >
        Add to Compare
      </button>
    </div>
  );
};

export default ProductActions;
