import starIconUrl from '@/assets/icons/star.svg';
import heartIconUrl from '@/assets/icons/heart.svg';
import { Link } from 'react-router-dom';
import type { RecentlyViewedItem } from '../types';

interface RecentlyViewedProps {
  items: RecentlyViewedItem[];
  onItemClick?: (id: string) => void;
  onLike?: (id: string) => void;
  viewAllHref?: string;
}

export const RecentlyViewed = ({
  items,
  onItemClick,
  onLike,
  viewAllHref = '/products',
}: RecentlyViewedProps) => {
  return (
    <section className="mt-12">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-text-primary">Recently Viewed</h3>
        <Link to={viewAllHref} className="text-sm font-semibold text-primary">
          View All
        </Link>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-4">
        {items.map(item => (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            onClick={() => onItemClick?.(item.id)}
            onKeyDown={event => {
              if (event.key === 'Enter' || event.key === ' ') {
                onItemClick?.(item.id);
              }
            }}
            className="cursor-pointer overflow-hidden rounded-[12px] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <div className="relative h-[160px]">
              <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={event => {
                  event.stopPropagation();
                  onLike?.(item.id);
                }}
                className="absolute right-3 top-3 rounded-full bg-white p-2 shadow"
              >
                <img src={heartIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
              </button>
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs text-text-secondary">
                {item.category}
              </span>
            </div>
            <div className="px-4 py-4">
              <h4 className="text-sm font-semibold text-text-primary">{item.title}</h4>
              <div className="mt-2 flex items-center gap-2 text-xs text-text-tertiary">
                <img src={starIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
                <span>{item.rating}</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="font-semibold text-primary">${item.price.toFixed(2)}</span>
                {item.oldPrice ? (
                  <span className="text-xs text-text-tertiary line-through">
                    ${item.oldPrice.toFixed(2)}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;
