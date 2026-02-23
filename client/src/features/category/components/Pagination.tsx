import clsx from 'clsx';

interface PaginationProps {
  totalCount: number;
  skip: number;
  limit: number;
  onPageChange: (page: number) => void;
  className?: string;
}

const buildPageItems = (current: number, total: number) => {
  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages: Array<number | '...'> = [];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  pages.push(1);

  if (start > 2) {
    pages.push('...');
  }

  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  if (end < total - 1) {
    pages.push('...');
  }

  pages.push(total);

  return pages;
};

export const Pagination = ({
  totalCount,
  skip,
  limit,
  onPageChange,
  className = '',
}: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));
  const currentPage = Math.floor(skip / limit) + 1;

  if (totalPages <= 1) {
    return null;
  }

  const start = totalCount === 0 ? 0 : skip + 1;
  const end = Math.min(totalCount, skip + limit);
  const pages = buildPageItems(currentPage, totalPages);

  return (
    <div
      className={clsx(
        'flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-border bg-white px-4 py-3',
        className
      )}
    >
      <p className="text-sm text-text-tertiary">
        Showing {start}-{end} of {totalCount}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          className={clsx(
            'h-9 rounded-[8px] border border-border px-3 text-sm font-semibold',
            currentPage === 1 ? 'cursor-not-allowed text-text-tertiary' : 'text-text-primary'
          )}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        <div className="flex items-center gap-1">
          {pages.map((page, index) =>
            page === '...' ? (
              <span key={`ellipsis-${index}`} className="px-2 text-sm text-text-tertiary">
                ...
              </span>
            ) : (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={clsx(
                  'h-9 w-9 rounded-[8px] text-sm font-semibold',
                  page === currentPage
                    ? 'bg-primary text-white'
                    : 'border border-border text-text-primary'
                )}
              >
                {page}
              </button>
            )
          )}
        </div>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          className={clsx(
            'h-9 rounded-[8px] border border-border px-3 text-sm font-semibold',
            currentPage === totalPages
              ? 'cursor-not-allowed text-text-tertiary'
              : 'text-text-primary'
          )}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
