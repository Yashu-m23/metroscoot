import React from 'react';
import clsx from 'clsx';

interface SocialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  iconSrc: string;
  label: string;
}

const baseClasses =
  'flex items-center justify-center gap-3 rounded-[8px] border-2 border-border bg-white text-sm font-medium text-text-secondary transition-colors duration-200 hover:bg-surface';

export const SocialButton = React.forwardRef<HTMLButtonElement, SocialButtonProps>(
  ({ iconSrc, label, className = '', ...props }, ref) => {
    return (
      <button ref={ref} type="button" className={clsx(baseClasses, className)} {...props}>
        <img src={iconSrc} alt="" aria-hidden="true" className="h-5 w-5" />
        <span>{label}</span>
      </button>
    );
  }
);

SocialButton.displayName = 'SocialButton';

export default SocialButton;
