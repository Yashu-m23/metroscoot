import React from 'react';
import clsx from 'clsx';
import errorIconUrl from '@/assets/icons/error.svg';

interface FormFieldProps {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  helperText?: string;
  error?: string;
  className?: string;
}

export const FormField = ({
  label,
  htmlFor,
  children,
  helperText,
  error,
  className = '',
}: FormFieldProps) => {
  return (
    <div className={clsx('space-y-2', className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-text-secondary">
        {label}
      </label>
      {children}
      {helperText && !error ? <p className="text-xs text-text-tertiary">{helperText}</p> : null}
      {error ? (
        <div className="flex items-center gap-2 text-xs text-error">
          <img src={errorIconUrl} alt="" aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{error}</span>
        </div>
      ) : null}
    </div>
  );
};

export default FormField;
