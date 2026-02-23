import clsx from 'clsx';
import arrowRightUrl from '@/assets/icons/arrow-right.svg';
import type { ReactNode } from 'react';

interface QuickAccessItem {
  label: string;
  meta?: string;
  price?: string;
  status?: string;
}

interface QuickAccessCardProps {
  title: string;
  icon: ReactNode;
  items: QuickAccessItem[];
  linkText?: string;
  emptyMessage?: string;
  className?: string;
}

const statusClasses: Record<string, string> = {
  Delivered: 'bg-green-100 text-green-700',
  'In Transit': 'bg-blue-100 text-blue-600',
  Processing: 'bg-gray-100 text-gray-600',
};

export const QuickAccessCard = ({
  title,
  icon,
  items,
  linkText,
  emptyMessage,
  className = '',
}: QuickAccessCardProps) => {
  const hasItems = items.length > 0;

  return (
    <div className={clsx('rounded-[14px] border border-border bg-white p-6 shadow-sm', className)}>
      <div className="flex items-center gap-3 text-lg font-semibold text-text-primary">
        {icon}
        {title}
      </div>
      {hasItems ? (
        <div className="mt-6 space-y-4">
          {items.map(item => (
            <button
              key={`${item.label}-${item.meta ?? item.price ?? ''}`}
              type="button"
              className="flex w-full cursor-pointer items-start justify-between text-left"
              onClick={() => {
                // placeholder for click handling
              }}
            >
              <div>
                <p className="text-sm font-medium text-text-primary">{item.label}</p>
                {item.meta ? <p className="text-xs text-text-tertiary">{item.meta}</p> : null}
              </div>
              {item.price ? (
                <span className="text-sm font-semibold text-text-primary">{item.price}</span>
              ) : null}
              {item.status ? (
                <span
                  className={clsx(
                    'rounded-full px-3 py-1 text-xs font-medium',
                    statusClasses[item.status] || 'bg-gray-100 text-gray-600'
                  )}
                >
                  {item.status}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-text-tertiary">{emptyMessage ?? 'No items yet.'}</p>
      )}
      {linkText ? (
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary"
          onClick={() => {
            // placeholder
          }}
        >
          <span>{linkText}</span>
          <img src={arrowRightUrl} alt="" aria-hidden="true" className="h-3 w-3" />
        </button>
      ) : null}
    </div>
  );
};

export default QuickAccessCard;
