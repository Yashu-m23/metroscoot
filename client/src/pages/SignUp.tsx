import { SignUpContainer } from '@/features/signup';
import { PageLayout } from '@/layouts';

/**
 * Sign Up Page Component
 */
export const SignUp = () => {
  return (
    <PageLayout
      className="flex items-center justify-center"
      containerClassName="max-w-none w-full space-y-0"
    >
      <SignUpContainer />
    </PageLayout>
  );
};

export default SignUp;
