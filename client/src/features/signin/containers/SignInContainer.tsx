import { useState } from 'react';
import { useSignInForm } from '../hooks';
import { SignInForm, SignInErrorModal } from '../components';

/**
 * Container component for Sign In
 * Manages form state and validation logic
 */
export const SignInContainer = () => {
  const [showError, setShowError] = useState(false);
  const { values, isValid, emailError, handleChange, markEmailTouched, handleSubmit } =
    useSignInForm();

  const handleSubmitWithError = () => {
    handleSubmit();
    // TODO: Show error modal only on failed sign-in response.
    setShowError(true);
  };

  return (
    <>
      <SignInForm
        values={values}
        onChange={handleChange}
        emailError={emailError}
        onEmailTouched={markEmailTouched}
        onSubmit={handleSubmitWithError}
        isValid={isValid}
      />
      <SignInErrorModal
        isOpen={showError}
        onClose={() => setShowError(false)}
        onTryAgain={() => setShowError(false)}
      />
    </>
  );
};

export default SignInContainer;
