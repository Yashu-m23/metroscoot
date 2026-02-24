import { useSignInForm } from '../hooks';
import { SignInForm } from '../components';

/**
 * Container component for Sign In
 * Manages form state and validation logic
 */
export const SignInContainer = () => {
  const { values, isValid, serverError, isSubmitting, handleChange, handleSubmit } =
    useSignInForm();

  return (
    <>
      <SignInForm
        values={values}
        onChange={handleChange}
        serverError={serverError}
        onSubmit={handleSubmit}
        isValid={isValid}
        isSubmitting={isSubmitting}
      />
    </>
  );
};

export default SignInContainer;
