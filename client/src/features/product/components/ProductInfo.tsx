import starIconUrl from '@/assets/icons/star.svg';
import starHalfIconUrl from '@/assets/icons/star-half.svg';
import shareIconUrl from '@/assets/icons/share.svg';
import heartIconUrl from '@/assets/icons/heart.svg';
import type { ProductDetail, ProductVariantOption } from '../types';
import alertIconUrl from '@/assets/icons/alert-circle.svg';
import alertAmberIconUrl from '@/assets/icons/alert-circle-amber.svg';
import VariantSelector from './VariantSelector';
import ColorSelector from './ColorSelector';

interface ProductInfoProps {
  product: ProductDetail;
  stockStatus: 'in' | 'out' | 'low';
  selectedRam: ProductVariantOption;
  selectedStorage: ProductVariantOption;
  selectedProcessor: ProductVariantOption;
  selectedColorId: string;
  onSelectRam: (option: ProductVariantOption) => void;
  onSelectStorage: (option: ProductVariantOption) => void;
  onSelectProcessor: (option: ProductVariantOption) => void;
  onSelectColor: (id: string) => void;
  onAddToWishlist: () => void;
}

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: fullStars }).map((_, index) => (
        <img key={`full-${index}`} src={starIconUrl} alt="" className="h-5 w-5" />
      ))}
      {hasHalf ? <img src={starHalfIconUrl} alt="" className="h-5 w-5" /> : null}
      {Array.from({ length: 5 - fullStars - (hasHalf ? 1 : 0) }).map((_, index) => (
        <img key={`empty-${index}`} src={starIconUrl} alt="" className="h-5 w-5 opacity-30" />
      ))}
    </div>
  );
};

export const ProductInfo = ({
  product,
  stockStatus,
  selectedRam,
  selectedStorage,
  selectedProcessor,
  selectedColorId,
  onSelectRam,
  onSelectStorage,
  onSelectProcessor,
  onSelectColor,
  onAddToWishlist,
}: ProductInfoProps) => {
  const isInStock = stockStatus === 'in';
  const isOutOfStock = stockStatus === 'out';
  const isLowStock = stockStatus === 'low';

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">{product.title}</h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-text-tertiary">
            {renderStars(product.rating)}
            <span>
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-[8px] border border-border bg-white p-2"
            onClick={() => {
              onAddToWishlist();
            }}
          >
            <img src={heartIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-[8px] border border-border bg-white p-2"
            onClick={() => {
              // placeholder
            }}
          >
            <img src={shareIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
        <span className="text-lg text-text-tertiary line-through">
          ${product.oldPrice.toFixed(2)}
        </span>
        <span className="rounded-full bg-[#16A34A] px-3 py-1 text-xs font-semibold text-white">
          {product.discountLabel}
        </span>
      </div>
      <p className="text-sm text-text-tertiary">{product.emiText}</p>
      {isInStock ? <p className="text-sm text-[#16A34A]">{product.stockText}</p> : null}
      {isOutOfStock ? (
        <div className="rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#EF4444]">
          <div className="flex items-center gap-2 font-semibold">
            <img src={alertIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
            Currently Unavailable
          </div>
          <p className="mt-2 text-sm text-[#EF4444]">
            This product is out of stock. Sign up to be notified when it becomes available.
          </p>
        </div>
      ) : null}
      {isLowStock ? (
        <div className="rounded-[12px] border border-[#FED7AA] bg-[#FFF7ED] p-4 text-sm text-[#9A3412]">
          <div className="flex items-center gap-2 font-semibold">
            <img src={alertAmberIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
            Low Stock Alert
            <span className="rounded-full bg-[#DC2626] px-3 py-1 text-xs font-semibold text-white">
              Only 2 left
            </span>
          </div>
          <p className="mt-2 text-sm text-[#9A3412]">
            Hurry! Limited stock available. Order soon to avoid missing out.
          </p>
        </div>
      ) : null}
      <VariantSelector
        label="RAM"
        options={product.ramOptions}
        selectedId={selectedRam.id}
        onChange={onSelectRam}
        selectedBadgeText={isLowStock ? '2' : undefined}
      />
      <VariantSelector
        label="Storage"
        options={product.storageOptions}
        selectedId={selectedStorage.id}
        onChange={onSelectStorage}
      />
      {isInStock ? (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-text-tertiary">
            Processor: <span className="text-primary">{selectedProcessor.value}</span>
          </p>
          <div className="space-y-3">
            {product.processorOptions.map(option => (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectProcessor(option)}
                className={
                  option.id === selectedProcessor.id
                    ? 'w-full rounded-[8px] border border-primary bg-[#EEF1FF] px-4 py-3 text-left text-sm font-semibold text-primary shadow-[0px_4px_8px_rgba(0,0,0,0.12)]'
                    : 'w-full rounded-[8px] border border-border bg-white px-4 py-3 text-left text-sm font-semibold text-text-secondary'
                }
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      {isInStock ? (
        <ColorSelector
          label="Color"
          options={product.colors}
          selectedId={selectedColorId}
          onChange={onSelectColor}
        />
      ) : null}
    </div>
  );
};

export default ProductInfo;
