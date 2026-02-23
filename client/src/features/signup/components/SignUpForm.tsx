import userIconUrl from '@/assets/icons/user.svg';
import emailIconUrl from '@/assets/icons/email.svg';
import {
  AuthCard,
  AuthFooter,
  Button,
  FormField,
  InputWithIcon,
  PasswordField,
} from '@/design-system';
import type { SignUpFormProps } from '../types';

/**
 * Presentational Sign Up form
 */
export const SignUpForm = ({
  values,
  onChange,
  onSubmit,
  isValid,
  confirmPasswordError,
  onConfirmPasswordTouched,
  serverError,
  isSubmitting,
}: SignUpFormProps) => {
  return (
    <AuthCard title="ShopHub" subtitle="Create your account to get started.">
      <form
        className="space-y-5"
        onSubmit={event => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <FormField label="Full Name" htmlFor="full-name">
          <InputWithIcon
            id="full-name"
            name="fullName"
            iconSrc={userIconUrl}
            iconAlt=""
            placeholder="John Doe"
            value={values.fullName}
            onChange={event => onChange('fullName', event.target.value)}
          />
        </FormField>

        <FormField label="Email Address" htmlFor="email">
          <InputWithIcon
            id="email"
            name="email"
            type="email"
            iconSrc={emailIconUrl}
            iconAlt=""
            placeholder="your.email@example.com"
            value={values.email}
            onChange={event => onChange('email', event.target.value)}
          />
        </FormField>

        <PasswordField
          label="Password"
          id="password"
          name="password"
          placeholder="At least 8 characters"
          value={values.password}
          onChange={event => onChange('password', event.target.value)}
        />

        <PasswordField
          label="Confirm Password"
          id="confirm-password"
          name="confirmPassword"
          placeholder="Re-enter your password"
          value={values.confirmPassword}
          onChange={event => onChange('confirmPassword', event.target.value)}
          onBlur={onConfirmPasswordTouched}
          onFocus={onConfirmPasswordTouched}
          error={confirmPasswordError}
        />

        <div className="flex justify-center">
          <Button
            type="submit"
            className="w-[424px] h-[56px] rounded-[8px] py-0"
            size="lg"
            disabled={!isValid || isSubmitting}
          >
            Create Account
          </Button>
        </div>
        {serverError ? <p className="text-center text-sm text-error">{serverError}</p> : null}
      </form>

      <AuthFooter
        className="mt-8"
        signInHref="/#/signin"
        termsHref="/terms"
        privacyHref="/privacy"
      />
    </AuthCard>
  );
};

export default SignUpForm;
