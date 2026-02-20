import React from 'react';
import clsx from 'clsx';
import { TextLink } from '../atoms';

interface AuthFooterProps {
  signInHref: string;
  termsHref: string;
  privacyHref: string;
  className?: string;
}

export const AuthFooter = ({
  signInHref,
  termsHref,
  privacyHref,
  className = '',
}: AuthFooterProps) => {
  return (
    <div className={clsx('text-center space-y-4', className)}>
      <p className="text-sm text-text-secondary">
        Already have an account? <TextLink href={signInHref}>Sign In</TextLink>
      </p>
      <p className="text-xs text-text-tertiary">
        By creating an account, you agree to our{' '}
        <TextLink href={termsHref}>Terms of Service</TextLink> and
        <span className="block">
          <TextLink href={privacyHref}>Privacy Policy</TextLink>
        </span>
      </p>
    </div>
  );
};

export default AuthFooter;
