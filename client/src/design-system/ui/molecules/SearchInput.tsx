import React from 'react';
import clsx from 'clsx';
import searchIconUrl from '@/assets/icons/search.svg';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

const baseClasses =
  'w-full rounded-[8px] border border-border bg-surface px-10 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20';

export const SearchInput = ({ className = '', ...props }: SearchInputProps) => {
  return (
    <div className="relative">
      <img
        src={searchIconUrl}
        alt=""
        aria-hidden="true"
        className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2"
      />
      <input className={clsx(baseClasses, className)} {...props} />
    </div>
  );
};

export default SearchInput;
