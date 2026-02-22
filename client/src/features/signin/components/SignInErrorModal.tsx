import errorIconUrl from '@/assets/icons/error.svg';
import closeIconUrl from '@/assets/icons/close.svg';
import { Button, IconButton, TextLink } from '@/design-system';

interface SignInErrorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTryAgain: () => void;
}

/**
 * Sign In Failed modal
 */
export const SignInErrorModal = ({ isOpen, onClose, onTryAgain }: SignInErrorModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" aria-hidden="true" />
      <div className="relative w-[400px] h-[335.5px] rounded-[16px] bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <div className="absolute right-4 top-4">
          <IconButton label="Close" onClick={onClose}>
            <img src={closeIconUrl} alt="" aria-hidden="true" />
          </IconButton>
        </div>
        <div className="flex h-full flex-col px-8 pt-8 pb-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-error/10">
            <img src={errorIconUrl} alt="" aria-hidden="true" className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-text-primary">Sign In Failed</h2>
          <p className="mt-2 text-sm text-text-secondary">
            The email or password you entered is incorrect. Please try again.
          </p>
          <div className="mt-6">
            <Button
              type="button"
              className="w-[336px] h-[48px] rounded-[8px] py-0"
              size="md"
              onClick={onTryAgain}
            >
              Try Again
            </Button>
          </div>
          <div className="mt-3">
            <TextLink href="/forgot-password" className="text-sm">
              Forgot your password?
            </TextLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInErrorModal;
