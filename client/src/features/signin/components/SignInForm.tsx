import { Lock, Mail } from 'lucide-react';
import { AuthCard, AuthInput, AuthShell, AuthTabs } from '@/features/auth/components';
import type { SignInFormProps } from '../types';

/**
 * Presentational Sign In form
 */
export const SignInForm = ({
  values,
  onChange,
  serverError,
  onSubmit,
  isValid,
  isSubmitting,
}: SignInFormProps) => {
  return (
    <AuthShell title="Welcome to MetroScoot" subtitle="Login or create an account to get started">
      <AuthCard>
        <AuthTabs active="login" />
        <form
          className="mt-4 space-y-4"
          onSubmit={event => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <AuthInput
            label="Email"
            placeholder="your@email.com"
            value={values.email}
            icon={Mail}
            onChange={value => onChange('email', value)}
          />
          <AuthInput
            label="Password"
            placeholder="********"
            type="password"
            value={values.password}
            icon={Lock}
            onChange={value => onChange('password', value)}
          />
          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Login
          </button>
          {serverError ? <p className="text-center text-sm text-red-500">{serverError}</p> : null}
        </form>
      </AuthCard>
    </AuthShell>
  );
};

export default SignInForm;
