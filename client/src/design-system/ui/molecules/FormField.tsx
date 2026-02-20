import React from 'react';
import clsx from 'clsx';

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
      {error ? <p className="text-xs text-error">{error}</p> : null}
    </div>
  );
};

export default FormField;
