import closeIconUrl from '@/assets/icons/close.svg';
import QuantityStepper from './QuantityStepper';

interface CartItemCardProps {
  image: string;
  title: string;
  ram?: string;
  processor?: string;
  storage?: string;
  color?: string;
  price: number;
  oldPrice?: number | null;
  savings?: number | null;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
  disableDecrement?: boolean;
}

export const CartItemCard = ({
  image,
  title,
  ram,
  processor,
  storage,
  color,
  price,
  oldPrice,
  savings,
  quantity,
  onIncrement,
  onDecrement,
  onRemove,
  disableDecrement = false,
}: CartItemCardProps) => {
  const hasDiscount = typeof savings === 'number' && savings > 0 && oldPrice;

  return (
    <div className="flex gap-5 rounded-[12px] border border-border bg-white p-5">
      <img src={image} alt={title} className="h-[90px] w-[120px] rounded-[10px] object-cover" />
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
            <div className="flex flex-wrap gap-6 text-sm text-text-tertiary">
              <span>
                RAM: <span className="text-text-primary">{ram || 'N/A'}</span>
              </span>
              <span>
                Storage: <span className="text-text-primary">{storage || 'N/A'}</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-text-tertiary">
              <span>
                Processor: <span className="text-text-primary">{processor || 'N/A'}</span>
              </span>
              <span>
                Color: <span className="text-text-primary">{color || 'N/A'}</span>
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onRemove}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white"
            aria-label="Remove item"
          >
            <img src={closeIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold text-text-primary">${price.toFixed(2)}</span>
              {oldPrice ? (
                <span className="text-sm text-text-tertiary line-through">
                  ${oldPrice.toFixed(2)}
                </span>
              ) : null}
            </div>
            {hasDiscount ? (
              <p className="text-sm text-[#16A34A]">You save ${savings!.toFixed(2)}</p>
            ) : null}
          </div>
          <QuantityStepper
            value={quantity}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            disableDecrement={disableDecrement}
          />
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;
