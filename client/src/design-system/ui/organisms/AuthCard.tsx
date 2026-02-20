import React from 'react';
import clsx from 'clsx';

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const AuthCard = ({ title, subtitle, children, className = '' }: AuthCardProps) => {
  return (
    <div
      className={clsx('w-[520px] h-[804px] mx-auto bg-surface rounded-[16px] shadow-xl', className)}
    >
      <div className="px-8 pt-10 pb-8 h-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-primary mb-2">{title}</h1>
          {subtitle ? <p className="text-sm text-text-secondary">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </div>
  );
};

export default AuthCard;
