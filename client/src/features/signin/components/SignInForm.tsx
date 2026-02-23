import emailIconUrl from '@/assets/icons/email.svg';
import googleIconUrl from '@/assets/icons/google.svg';
import githubIconUrl from '@/assets/icons/github.svg';
import {
  AuthCard,
  Button,
  FormField,
  InputWithIcon,
  PasswordField,
  SocialButton,
  TextLink,
} from '@/design-system';
import type { SignInFormProps } from '../types';

/**
 * Presentational Sign In form
 */
export const SignInForm = ({
  values,
  onChange,
  emailError,
  serverError,
  onEmailTouched,
  onSubmit,
  isValid,
  isSubmitting,
}: SignInFormProps) => {
  return (
    <AuthCard
      title="ShopHub"
      subtitle="Welcome back! Please sign in to continue."
      className="w-[480px] h-[828px]"
      headerClassName="mb-8"
      titleClassName="text-[24px] leading-[32px] font-semibold text-primary"
      subtitleClassName="text-[14px] leading-[21px] text-text-secondary"
    >
      <form
        className="mx-auto mt-6 w-[384px] space-y-6"
        onSubmit={event => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <FormField label="Email Address" htmlFor="email" error={emailError}>
          <InputWithIcon
            id="email"
            name="email"
            type="email"
            iconSrc={emailIconUrl}
            iconAlt=""
            placeholder="your.email@example.com"
            value={values.email}
            onChange={event => onChange('email', event.target.value)}
            onBlur={onEmailTouched}
            onFocus={onEmailTouched}
            hasError={Boolean(emailError)}
          />
        </FormField>

        <div className="space-y-2">
          <PasswordField
            label="Password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={values.password}
            onChange={event => onChange('password', event.target.value)}
          />
          <div className="flex justify-end">
            <TextLink
              href="/forgot-password"
              className="font-[Inter] text-[14px] font-medium leading-[21px] tracking-[-0.15px] text-[#6750A4]"
            >
              Forgot Password?
            </TextLink>
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            type="submit"
            className="w-[384px] h-[56px] rounded-[8px] py-0"
            size="lg"
            disabled={!isValid || isSubmitting}
          >
            Sign In
          </Button>
        </div>
        {serverError ? <p className="text-center text-sm text-error">{serverError}</p> : null}

        <div className="text-center font-[Inter] text-[14px] font-normal leading-[21px] tracking-[-0.15px] text-text-secondary">
          <span>Don&apos;t have an account? </span>
          <TextLink
            href="/signup"
            className="font-[Inter] text-[16px] font-semibold leading-[24px] tracking-[-0.31px] text-[#6750A4]"
          >
            Sign Up
          </TextLink>
        </div>

        <div className="flex items-center gap-4">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs uppercase tracking-[0.12em] text-text-tertiary">Or</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <div className="space-y-3">
          <SocialButton
            iconSrc={googleIconUrl}
            label="Continue with Google"
            className="h-[52px] w-[384px]"
          />
          <SocialButton
            iconSrc={githubIconUrl}
            label="Continue with GitHub"
            className="h-[52px] w-[384px]"
          />
        </div>
      </form>
    </AuthCard>
  );
};

export default SignInForm;
