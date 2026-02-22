import { SignUpSuccessContainer } from '@/features/signup-success';
import { PageLayout } from '@/layouts';

/**
 * Sign Up Success Page Component
 */
export const SignUpSuccess = () => {
  return (
    <PageLayout
      className="flex items-center justify-center"
      containerClassName="max-w-none w-full space-y-0"
    >
      <SignUpSuccessContainer />
    </PageLayout>
  );
};

export default SignUpSuccess;
