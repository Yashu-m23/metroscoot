import { useSignUpForm } from '../hooks';
import { SignUpForm } from '../components/SignUpForm';

/**
 * Container component for Sign Up
 * Manages form state and validation logic
 */
export const SignUpContainer = () => {
  const { values, isValid, serverError, isSubmitting, handleChange, handleSubmit } =
    useSignUpForm();

  return (
    <SignUpForm
      values={values}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isValid={isValid}
      serverError={serverError}
      isSubmitting={isSubmitting}
    />
  );
};

export default SignUpContainer;
