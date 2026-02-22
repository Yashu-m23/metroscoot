import { SignInContainer } from '@/features/signin';
import { PageLayout } from '@/layouts';

/**
 * Sign In Page Component
 */
export const SignIn = () => {
  return (
    <PageLayout
      className="flex items-center justify-center"
      containerClassName="max-w-none w-full space-y-0"
    >
      <SignInContainer />
    </PageLayout>
  );
};

export default SignIn;
