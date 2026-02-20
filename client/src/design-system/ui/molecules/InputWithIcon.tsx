import React from 'react';
import clsx from 'clsx';
import { Input } from '../atoms';

interface InputWithIconProps extends React.InputHTMLAttributes<HTMLInputElement> {
  iconSrc: string;
  iconAlt?: string;
  hasError?: boolean;
}

export const InputWithIcon = ({
  iconSrc,
  iconAlt = '',
  hasError = false,
  className = '',
  ...props
}: InputWithIconProps) => {
  return (
    <div className="relative">
      <img
        src={iconSrc}
        alt={iconAlt}
        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
      />
      <Input hasIcon hasError={hasError} className={clsx(className)} {...props} />
    </div>
  );
};

export default InputWithIcon;
