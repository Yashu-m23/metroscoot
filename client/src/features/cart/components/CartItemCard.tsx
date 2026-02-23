import closeIconUrl from '@/assets/icons/close.svg';
import QuantityStepper from './QuantityStepper';

interface CartItemCardProps {
  image: string;
  title: string;
  ram: string;
  processor: string;
  storage: string;
  color: string;
  price: number;
  oldPrice: number;
  savings: number;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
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
}: CartItemCardProps) => {
  return (
    <div className="flex gap-5 rounded-[12px] border border-border bg-white p-5">
      <img src={image} alt={title} className="h-[90px] w-[120px] rounded-[10px] object-cover" />
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
            <div className="flex flex-wrap gap-6 text-sm text-text-tertiary">
              <span>
                RAM: <span className="text-text-primary">{ram}</span>
              </span>
              <span>
                Storage: <span className="text-text-primary">{storage}</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-text-tertiary">
              <span>
                Processor: <span className="text-text-primary">{processor}</span>
              </span>
              <span>
                Color: <span className="text-text-primary">{color}</span>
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
              <span className="text-sm text-text-tertiary line-through">
                ${oldPrice.toFixed(2)}
              </span>
            </div>
            <p className="text-sm text-[#16A34A]">You save ${savings.toFixed(2)}</p>
          </div>
          <QuantityStepper value={quantity} onIncrement={onIncrement} onDecrement={onDecrement} />
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;
