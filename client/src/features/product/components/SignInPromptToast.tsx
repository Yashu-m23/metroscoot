import { useEffect } from 'react';
import infoIconUrl from '@/assets/icons/info-circle.svg';
import closeIconUrl from '@/assets/icons/close.svg';

interface SignInPromptToastProps {
  isOpen: boolean;
  onClose: () => void;
  onSignIn: () => void;
}

export const SignInPromptToast = ({ isOpen, onClose, onSignIn }: SignInPromptToastProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const timeoutId = window.setTimeout(() => {
      onClose();
    }, 6000);

    return () => window.clearTimeout(timeoutId);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed left-1/2 top-6 z-[var(--z-toast)] w-[406px] -translate-x-1/2"
      data-testid="sign-in-toast"
    >
      <div className="overflow-hidden rounded-[12px] border border-border bg-white shadow-[0px_24px_40px_rgba(0,0,0,0.2)]">
        <div className="flex items-start gap-4 px-5 py-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB]">
            <img src={infoIconUrl} alt="" aria-hidden="true" className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <p className="text-base font-semibold text-text-primary">
              Please sign in to add items to your cart.
            </p>
            <button
              type="button"
              onClick={() => {
                onSignIn();
                onClose();
              }}
              className="mt-1 text-sm font-semibold text-[#2563EB]"
            >
              Sign In
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F4F6]"
            aria-label="Dismiss sign in prompt"
          >
            <img src={closeIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        <div className="h-1 w-full bg-[#2563EB] animate-toast-progress" />
      </div>
    </div>
  );
};

export default SignInPromptToast;
