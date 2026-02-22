import successIconUrl from '@/assets/icons/success.svg';
import { AuthCard } from '@/design-system';

/**
 * Presentational component for Sign In Success
 */
export const SignInSuccessCard = () => {
  return (
    <AuthCard
      title="Welcome Back!"
      subtitle="You've successfully signed in to ShopHub"
      className="h-[830px]"
      showHeader={false}
    >
      <div className="flex h-full flex-col items-center justify-center text-center">
        <img src={successIconUrl} alt="Success" className="h-24 w-24" />
        <div className="mt-4 max-w-[303px]">
          <h1 className="font-[Inter] text-[32px] font-bold leading-[48px] tracking-[0.41px] text-[#101828]">
            Welcome Back!
          </h1>
          <p className="mt-2 font-[Inter] text-[16px] font-normal leading-[24px] tracking-[-0.31px] text-[#667085]">
            You&apos;ve successfully signed in to ShopHub
          </p>
        </div>
      </div>
    </AuthCard>
  );
};

export default SignInSuccessCard;
