import { IconCircleButton, Pill } from '@/design-system';
import heartIconUrl from '@/assets/icons/heart.svg';
import starIconUrl from '@/assets/icons/star.svg';
import clsx from 'clsx';
import type { ProductItem } from '../types';

interface ProductCardProps {
  item: ProductItem;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  onClick?: (id: string) => void;
  className?: string;
  imageClassName?: string;
  contentClassName?: string;
}

export const ProductCard = ({
  item,
  isFavorite = false,
  onToggleFavorite,
  onClick,
  className = '',
  imageClassName = '',
  contentClassName = '',
}: ProductCardProps) => {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onClick?.(item.id)}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          onClick?.(item.id);
        }
      }}
      className={clsx(
        'cursor-pointer rounded-[10px] border border-border bg-white shadow-sm overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary/20',
        className
      )}
    >
      <div className={clsx('relative h-[266px] bg-surface', imageClassName)}>
        <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
        <div className="absolute left-4 top-4">
          {item.tag ? <Pill className="bg-primary/15 text-primary">{item.tag}</Pill> : null}
        </div>
        <div className="absolute right-4 top-4">
          <IconCircleButton
            size="sm"
            className="bg-white"
            onClick={event => {
              event.stopPropagation();
              onToggleFavorite?.(item.id);
            }}
          >
            <img
              src={heartIconUrl}
              alt=""
              aria-hidden="true"
              className={clsx('h-4 w-4', isFavorite ? 'opacity-100' : 'opacity-70')}
            />
          </IconCircleButton>
        </div>
      </div>
      <div className={clsx('px-4 py-4 space-y-2', contentClassName)}>
        <h3 className="text-base font-semibold text-text-primary">{item.title}</h3>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <img src={starIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          <span>{item.rating}</span>
          <span className="text-text-tertiary">({item.reviews})</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold text-text-primary">${item.price.toFixed(2)}</span>
          {item.oldPrice ? (
            <span className="text-sm text-text-tertiary line-through">
              ${item.oldPrice.toFixed(2)}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
