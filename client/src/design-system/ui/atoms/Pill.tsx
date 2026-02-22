import React from 'react';
import clsx from 'clsx';

interface PillProps {
  children: React.ReactNode;
  className?: string;
}

const baseClasses =
  'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-primary/15 text-primary';

export const Pill = ({ children, className = '' }: PillProps) => {
  return <span className={clsx(baseClasses, className)}>{children}</span>;
};

export default Pill;
