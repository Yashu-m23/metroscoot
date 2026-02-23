import starIconUrl from '@/assets/icons/star.svg';
import starHalfIconUrl from '@/assets/icons/star-half.svg';
import closeIconUrl from '@/assets/icons/close.svg';
import cartIconUrl from '@/assets/icons/cart-outline.svg';
import type { CompareProduct } from '../mockData';

interface CompareCardProps {
  product: CompareProduct;
  onRemove?: () => void;
  onAddToCart?: () => void;
}

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: fullStars }).map((_, index) => (
        <img key={`full-${index}`} src={starIconUrl} alt="" className="h-4 w-4" />
      ))}
      {hasHalf ? <img src={starHalfIconUrl} alt="" className="h-4 w-4" /> : null}
      {Array.from({ length: 5 - fullStars - (hasHalf ? 1 : 0) }).map((_, index) => (
        <img key={`empty-${index}`} src={starIconUrl} alt="" className="h-4 w-4 opacity-30" />
      ))}
    </div>
  );
};

export const CompareCard = ({ product, onRemove, onAddToCart }: CompareCardProps) => {
  return (
    <div className="flex h-full flex-col rounded-[12px] border border-border bg-white">
      <div className="relative p-4">
        <button
          type="button"
          onClick={onRemove}
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white"
        >
          <img src={closeIconUrl} alt="" aria-hidden="true" className="h-3 w-3" />
        </button>
        <img
          src={product.image}
          alt={product.title}
          className="h-[170px] w-full rounded-[12px] object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 pb-4">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-text-primary">{product.title}</h3>
          <div className="flex items-center gap-2 text-xs text-text-tertiary">
            {renderStars(product.rating)}
            <span>
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-text-primary">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs text-text-tertiary line-through">
            ${product.oldPrice.toFixed(2)}
          </span>
        </div>
        <span className="w-fit rounded-full bg-[#16A34A] px-2 py-1 text-[10px] font-semibold text-white">
          {product.discountLabel}
        </span>
        <button
          type="button"
          onClick={onAddToCart}
          className="mt-auto flex h-[40px] items-center justify-center gap-2 rounded-[8px] bg-primary text-sm font-semibold text-white"
        >
          <img src={cartIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default CompareCard;
