import cartIconUrl from '@/assets/icons/cart-outline.svg';
import boltIconUrl from '@/assets/icons/bolt.svg';
import bellIconUrl from '@/assets/icons/bell.svg';
import boxOutlineUrl from '@/assets/icons/box-outline.svg';

interface ProductActionsProps {
  onAddToCart: () => void;
  onBuyNow: () => void;
  onAddToCompare?: () => void;
  stockStatus: 'in' | 'out' | 'low';
}

export const ProductActions = ({
  onAddToCart,
  onBuyNow,
  onAddToCompare,
  stockStatus,
}: ProductActionsProps) => {
  const isInStock = stockStatus === 'in';
  const isLowStock = stockStatus === 'low';

  return (
    <div className="space-y-3">
      {isInStock || isLowStock ? (
        <>
          <button
            type="button"
            onClick={onAddToCart}
            className="flex h-[56px] w-full items-center justify-center gap-3 rounded-[8px] bg-primary text-sm font-semibold text-white"
          >
            <img src={cartIconUrl} alt="" aria-hidden="true" className="h-5 w-5" />
            Add to Cart
          </button>
          {isInStock ? (
            <button
              type="button"
              onClick={onBuyNow}
              className="flex h-[56px] w-full items-center justify-center gap-3 rounded-[8px] bg-[#16A34A] text-sm font-semibold text-white"
            >
              <img src={boltIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
              Buy Now
            </button>
          ) : null}
        </>
      ) : (
        <>
          <button
            type="button"
            disabled
            className="flex h-[56px] w-full items-center justify-center gap-3 rounded-[8px] bg-[#E5E7EB] text-sm font-semibold text-[#9CA3AF]"
          >
            <img src={boxOutlineUrl} alt="" aria-hidden="true" className="h-5 w-5" />
            Out of Stock
          </button>
          <button
            type="button"
            className="flex h-[56px] w-full items-center justify-center gap-3 rounded-[8px] bg-primary text-sm font-semibold text-white"
          >
            <img src={bellIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
            Notify Me When Available
          </button>
        </>
      )}
      {isInStock ? (
        <button
          type="button"
          onClick={onAddToCompare}
          className="h-[52px] w-full rounded-[8px] border-2 border-primary text-sm font-semibold text-primary"
        >
          Add to Compare
        </button>
      ) : null}
    </div>
  );
};

export default ProductActions;
