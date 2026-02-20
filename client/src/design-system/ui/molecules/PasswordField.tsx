import React, { useState } from 'react';
import clsx from 'clsx';
import { FormField } from './FormField';
import { IconButton, Input } from '../atoms';
import lockIconUrl from '@/assets/icons/lock.svg';
import eyeIconUrl from '@/assets/icons/eye.svg';
import eyeOffIconUrl from '@/assets/icons/eye-off.svg';

interface PasswordFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  error?: string;
  iconSrc?: string;
}

export const PasswordField = ({
  label,
  helperText,
  error,
  iconSrc = lockIconUrl,
  className = '',
  id,
  ...props
}: PasswordFieldProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const inputId = id ?? props.name ?? 'password';

  return (
    <FormField label={label} htmlFor={inputId} helperText={helperText} error={error}>
      <div className="relative">
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
        />
        <Input
          {...props}
          id={inputId}
          type={isVisible ? 'text' : 'password'}
          hasIcon
          hasError={Boolean(error)}
          className={clsx('pl-10 pr-10', className)}
        />
        <IconButton
          label={isVisible ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 -translate-y-1/2"
          onClick={() => setIsVisible(prev => !prev)}
        >
          <img src={isVisible ? eyeOffIconUrl : eyeIconUrl} alt="" aria-hidden="true" />
        </IconButton>
      </div>
    </FormField>
  );
};

export default PasswordField;
