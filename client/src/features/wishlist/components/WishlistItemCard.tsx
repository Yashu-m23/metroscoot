import heartIconUrl from '@/assets/icons/heart.svg';
import starIconUrl from '@/assets/icons/star.svg';
import cartIconUrl from '@/assets/icons/cart-outline.svg';
import trashIconUrl from '@/assets/icons/trash.svg';
import type { WishlistItemView } from '../types';

interface WishlistItemCardProps {
  item: WishlistItemView;
  onAddToCart: () => void;
  onRemove: () => void;
}

export const WishlistItemCard = ({ item, onAddToCart, onRemove }: WishlistItemCardProps) => {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[12px] border border-border bg-white shadow-sm">
      <div className="relative h-[270px] bg-[#F9FAFB]">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
        <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white shadow-sm">
          <img src={heartIconUrl} alt="" aria-hidden="true" className="h-4 w-4 opacity-70" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 py-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-tertiary">
          {item.category}
        </span>
        <h3 className="text-base font-semibold text-text-primary">{item.name}</h3>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <img src={starIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          <span>{item.rating.toFixed(1)}</span>
          <span className="text-text-tertiary">({item.reviews} reviews)</span>
        </div>
        <div className="text-lg font-semibold text-text-primary">${item.price.toFixed(2)}</div>
        <div className="mt-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onAddToCart}
            className="flex h-[41px] flex-1 items-center justify-center gap-2 rounded-[8px] bg-primary text-sm font-semibold text-white"
          >
            <img
              src={cartIconUrl}
              alt=""
              aria-hidden="true"
              className="h-4 w-4 brightness-0 invert"
            />
            Add to Cart
          </button>
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove from wishlist"
            className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#FDECEC]"
          >
            <img src={trashIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WishlistItemCard;
