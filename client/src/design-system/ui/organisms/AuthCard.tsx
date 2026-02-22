import React from 'react';
import clsx from 'clsx';

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  showHeader?: boolean;
  headerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

export const AuthCard = ({
  title,
  subtitle,
  children,
  className = '',
  showHeader = true,
  headerClassName = '',
  titleClassName = '',
  subtitleClassName = '',
}: AuthCardProps) => {
  return (
    <div
      className={clsx('w-[520px] h-[804px] mx-auto bg-surface rounded-[16px] shadow-xl', className)}
    >
      <div className="px-8 pt-10 pb-8 h-full">
        {showHeader ? (
          <div className={clsx('text-center mb-8', headerClassName)}>
            <h1 className={clsx('text-3xl font-semibold text-primary mb-2', titleClassName)}>
              {title}
            </h1>
            {subtitle ? (
              <p className={clsx('text-sm text-text-secondary', subtitleClassName)}>{subtitle}</p>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
};

export default AuthCard;
