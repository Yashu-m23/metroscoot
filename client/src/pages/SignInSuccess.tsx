import { SignInSuccessContainer } from '@/features/signin-success';
import { PageLayout } from '@/layouts';

/**
 * Sign In Success Page Component
 */
export const SignInSuccess = () => {
  return (
    <PageLayout
      className="flex items-center justify-center"
      containerClassName="max-w-none w-full space-y-0"
    >
      <SignInSuccessContainer />
    </PageLayout>
  );
};

export default SignInSuccess;
