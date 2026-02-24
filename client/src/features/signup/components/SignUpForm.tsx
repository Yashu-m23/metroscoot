import { Lock, Mail, Phone, User } from 'lucide-react';
import { AuthCard, AuthInput, AuthShell, AuthTabs } from '@/features/auth/components';
import type { SignUpFormProps } from '../types';

/**
 * Presentational Sign Up form
 */
export const SignUpForm = ({
  values,
  onChange,
  onSubmit,
  isValid,
  serverError,
  isSubmitting,
}: SignUpFormProps) => {
  return (
    <AuthShell title="Welcome to MetroScoot" subtitle="Login or create an account to get started">
      <AuthCard>
        <AuthTabs active="signup" />
        <form
          className="mt-4 space-y-4"
          onSubmit={event => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <AuthInput
            label="Full Name"
            placeholder="John Doe"
            value={values.fullName}
            icon={User}
            onChange={value => onChange('fullName', value)}
          />
          <AuthInput
            label="Email"
            placeholder="your@email.com"
            value={values.email}
            icon={Mail}
            onChange={value => onChange('email', value)}
          />
          <AuthInput
            label="Phone"
            placeholder="+1 234 567 8900"
            value={values.phone}
            icon={Phone}
            onChange={value => onChange('phone', value)}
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
            Create Account
          </button>
          {serverError ? <p className="text-center text-sm text-red-500">{serverError}</p> : null}
        </form>
      </AuthCard>
    </AuthShell>
  );
};

export default SignUpForm;
