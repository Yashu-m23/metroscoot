import { useSignInForm } from '../hooks';
import { SignInForm } from '../components';

/**
 * Container component for Sign In
 * Manages form state and validation logic
 */
export const SignInContainer = () => {
  const {
    values,
    isValid,
    emailError,
    serverError,
    isSubmitting,
    handleChange,
    markEmailTouched,
    handleSubmit,
  } = useSignInForm();

  return (
    <>
      <SignInForm
        values={values}
        onChange={handleChange}
        emailError={emailError}
        serverError={serverError}
        onEmailTouched={markEmailTouched}
        onSubmit={handleSubmit}
        isValid={isValid}
        isSubmitting={isSubmitting}
      />
    </>
  );
};

export default SignInContainer;
