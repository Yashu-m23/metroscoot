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
import { SectionHeading } from './SectionHeading';

/**
 * Presentational section showcasing auth-related components
 */
export const AuthSection = () => (
  <section>
    <SectionHeading
      id="auth"
      title="Auth"
      description="Form primitives for authentication flows: inputs with icons, password fields, and auth card layout."
    />

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-surface border border-border rounded-xl p-6 space-y-5">
        <FormField label="Full Name" htmlFor="showcase-full-name">
          <InputWithIcon
            id="showcase-full-name"
            iconSrc={userIconUrl}
            placeholder="John Doe"
            defaultValue=""
          />
        </FormField>

        <FormField label="Email Address" htmlFor="showcase-email">
          <InputWithIcon
            id="showcase-email"
            iconSrc={emailIconUrl}
            placeholder="your.email@example.com"
            defaultValue=""
          />
        </FormField>

        <PasswordField
          label="Password"
          id="showcase-password"
          placeholder="At least 8 characters"
          defaultValue=""
        />

        <Button size="lg" className="w-full" disabled>
          Create Account
        </Button>
      </div>

      <AuthCard title="ShopHub" subtitle="Create your account to get started.">
        <div className="space-y-4">
          <FormField label="Email Address" htmlFor="showcase-card-email">
            <InputWithIcon
              id="showcase-card-email"
              iconSrc={emailIconUrl}
              placeholder="your.email@example.com"
              defaultValue=""
            />
          </FormField>

          <PasswordField
            label="Password"
            id="showcase-card-password"
            placeholder="At least 8 characters"
            defaultValue=""
          />

          <Button size="lg" className="w-full">
            Continue
          </Button>
        </div>

        <AuthFooter
          className="mt-6"
          signInHref="/signin"
          termsHref="/terms"
          privacyHref="/privacy"
        />
      </AuthCard>
    </div>
  </section>
);

export default AuthSection;
