import React from 'react';
import clsx from 'clsx';

interface IconCircleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses: Record<NonNullable<IconCircleButtonProps['size']>, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-[78px] w-[78px]',
};

const baseClasses =
  'inline-flex items-center justify-center rounded-full bg-white shadow-[0px_10px_20px_rgba(0,0,0,0.12)]';

export const IconCircleButton = React.forwardRef<HTMLButtonElement, IconCircleButtonProps>(
  ({ size = 'md', className = '', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        className={clsx(baseClasses, sizeClasses[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconCircleButton.displayName = 'IconCircleButton';

export default IconCircleButton;
