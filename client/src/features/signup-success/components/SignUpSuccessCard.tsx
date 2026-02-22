import successIconUrl from '@/assets/icons/success.svg';
import { AuthCard } from '@/design-system';
import type { SignUpSuccessCardProps } from '../types';

/**
 * Presentational component for Sign Up Success
 */
export const SignUpSuccessCard = (_props: SignUpSuccessCardProps) => {
  return (
    <AuthCard
      title="Welcome to ShopHub!"
      subtitle="Your account has been successfully created"
      className="h-[830px]"
      showHeader={false}
    >
      <div className="flex h-full flex-col items-center justify-center text-center">
        <img src={successIconUrl} alt="Success" className="h-24 w-24" />
        <div className="mt-4 max-w-[356px]">
          <h1 className="font-[Inter] text-[32px] font-bold leading-[48px] tracking-[0.41px] text-[#101828]">
            Welcome to ShopHub!
          </h1>
          <p className="mt-2 font-[Inter] text-[16px] leading-[24px] text-[#667085]">
            Your account has been successfully created
          </p>
        </div>
      </div>
    </AuthCard>
  );
};

export default SignUpSuccessCard;
