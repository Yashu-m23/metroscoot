import trendingIconUrl from '@/assets/icons/trending.svg';
import clockIconUrl from '@/assets/icons/clock.svg';
import searchEmptyIconUrl from '@/assets/icons/search-empty.svg';
import clsx from 'clsx';

interface SearchDropdownProps {
  isOpen: boolean;
  onSelect: (value: string) => void;
  onClose: () => void;
  inputValue: string;
  recentSearches: string[];
  className?: string;
}

const trendingSearches = ['Gaming Mouse', 'Mechanical Keyboard', 'USB-C Hub'];

export const SearchDropdown = ({
  isOpen,
  onSelect,
  onClose,
  inputValue,
  recentSearches,
  className = '',
}: SearchDropdownProps) => {
  if (!isOpen) {
    return null;
  }

  const trimmed = inputValue.trim().toLowerCase();
  const hasMatch =
    trimmed.length === 0 ||
    [...recentSearches, ...trendingSearches].some(item => item.toLowerCase().includes(trimmed));

  return (
    <div className="absolute left-0 top-[55.5px] z-30 w-[620px]">
      <button
        type="button"
        aria-label="Close search dropdown"
        className="fixed inset-0 cursor-default"
        onClick={onClose}
      />
      <div
        className={clsx(
          'relative rounded-[12px] border border-border bg-white p-[1px] shadow-[0px_20px_40px_rgba(0,0,0,0.12)]',
          className
        )}
      >
        {!hasMatch ? (
          <div className="rounded-[11px] bg-white h-[175px] flex items-center justify-center text-center">
            <div className="space-y-3">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface">
                <img src={searchEmptyIconUrl} alt="" aria-hidden="true" className="h-8 w-8" />
              </div>
              <div>
                <p className="text-lg font-semibold text-text-primary">No results found</p>
                <p className="text-sm text-text-secondary">Try searching with different keywords</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-[11px] bg-white">
            <div className="px-6 py-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-text-tertiary">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border">
                  <img src={clockIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
                </span>
                Recent Searches
              </div>
              {recentSearches.length > 0 ? (
                <div className="mt-4 space-y-3 text-base text-text-primary">
                  {recentSearches.map(item => (
                    <button
                      key={item}
                      type="button"
                      className="block w-full text-left"
                      onClick={() => onSelect(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-text-tertiary">No recent searches yet.</p>
              )}
            </div>
            <div className="h-px bg-border" />
            <div className="px-6 py-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-text-tertiary">
                <img src={trendingIconUrl} alt="" aria-hidden="true" className="h-5 w-5" />
                Trending Searches
              </div>
              <div className="mt-4 space-y-4 text-base text-text-primary">
                {trendingSearches.map(item => (
                  <button
                    key={item}
                    type="button"
                    className="block w-full text-left"
                    onClick={() => onSelect(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchDropdown;
