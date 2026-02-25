import type { ReactNode } from 'react';
import MetroBikeIcon from '@/assets/icons/metro-bike.svg';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export const AuthShell = ({ title, subtitle, children }: AuthShellProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200 px-4 py-16">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <div className="flex items-center gap-2 text-lg font-semibold text-slate-900">
          <img src={MetroBikeIcon} alt="MetroScoot" className="h-6 w-6" />
          <span>MetroScoot</span>
        </div>
        <h1 className="mt-4 text-2xl font-semibold text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        <div className="mt-8 w-full max-w-md">{children}</div>
      </div>
    </div>
  );
};

export default AuthShell;
