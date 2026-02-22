import React from 'react';
import clsx from 'clsx';

interface BadgeProps {
  value: number | string;
  className?: string;
}

const baseClasses =
  'inline-flex min-w-[20px] h-[20px] items-center justify-center rounded-full px-1 text-xs font-semibold text-white';

export const Badge = ({ value, className = '' }: BadgeProps) => {
  return <span className={clsx(baseClasses, className)}>{value}</span>;
};

export default Badge;
