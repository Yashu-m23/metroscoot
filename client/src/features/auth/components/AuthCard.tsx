import type { ReactNode } from 'react';

interface AuthCardProps {
  children: ReactNode;
}

export const AuthCard = ({ children }: AuthCardProps) => {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-xl">
      <h2 className="text-left text-sm font-semibold text-slate-700">Account Access</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
};

export default AuthCard;
