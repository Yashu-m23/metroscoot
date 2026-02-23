import clsx from 'clsx';
import heartIconUrl from '@/assets/icons/heart.svg';
import starIconUrl from '@/assets/icons/star.svg';
import type { LaptopProduct } from '../types';

interface LaptopProductCardProps {
  item: LaptopProduct;
  onToggleFavorite?: (id: string) => void;
  onClick?: (id: string) => void;
  isFavorite?: boolean;
}

export const LaptopProductCard = ({
  item,
  onToggleFavorite,
  onClick,
  isFavorite = false,
}: LaptopProductCardProps) => {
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
      className="relative cursor-pointer overflow-hidden rounded-[8px] border border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
    >
      <div className={clsx('relative h-[200px]', item.outOfStock && 'opacity-60')}>
        <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
        {item.tag ? (
          <span
            className={clsx(
              'absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white',
              item.tag === 'Best Seller' && 'bg-[#1E5EFF]',
              item.tag === 'Top Rated' && 'bg-[#FF4D4F]',
              item.tag === 'New' && 'bg-[#2ECC71]',
              item.tag === '15% OFF' && 'bg-[#F59E0B]',
              !['Best Seller', 'Top Rated', 'New', '15% OFF'].includes(item.tag) && 'bg-primary'
            )}
          >
            {item.tag}
          </span>
        ) : null}
        <button
          type="button"
          className="absolute right-3 top-3 rounded-full bg-white p-2 shadow"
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
        </button>
        {item.outOfStock ? (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-[8px] bg-[#6B7280] px-4 py-2 text-xs font-semibold text-white">
              Out of Stock
            </span>
          </span>
        ) : null}
      </div>
      <div className="px-4 py-4">
        <h3 className="text-sm font-semibold text-text-primary">{item.title}</h3>
        <p className="mt-2 text-xs text-text-tertiary">
          {item.ram} RAM
          <span className="px-2">•</span>
          {item.storage}
        </p>
        <div className="mt-2 flex items-center gap-2 text-xs text-text-secondary">
          <div className="flex items-center gap-1">
            <img src={starIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
            <span>{item.rating}</span>
          </div>
          <span>({item.reviews})</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold text-[#1E5EFF]">${item.price.toFixed(2)}</span>
          {item.oldPrice ? (
            <span className="text-xs text-text-tertiary line-through">
              ${item.oldPrice.toFixed(2)}
            </span>
          ) : null}
          {item.discountPct ? (
            <span className="text-xs font-semibold text-[#16A34A]">{item.discountPct}% off</span>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default LaptopProductCard;
