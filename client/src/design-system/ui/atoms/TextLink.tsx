import React from 'react';
import clsx from 'clsx';

interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}

const baseClasses = 'text-primary font-medium hover:underline underline-offset-4';

export const TextLink = ({ children, className = '', ...props }: TextLinkProps) => {
  return (
    <a className={clsx(baseClasses, className)} {...props}>
      {children}
    </a>
  );
};

export default TextLink;
