import React from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasIcon?: boolean;
  hasError?: boolean;
}

const baseClasses =
  'w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary';

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', hasIcon = false, hasError = false, disabled = false, ...props }, ref) => {
    const inputClasses = clsx(
      baseClasses,
      hasIcon && 'pl-10',
      hasError && 'border-error focus:border-error focus:ring-error/20',
      disabled && 'bg-surface-elevated text-text-tertiary cursor-not-allowed',
      className
    );

    return <input ref={ref} className={inputClasses} disabled={disabled} {...props} />;
  }
);

Input.displayName = 'Input';

export default Input;
