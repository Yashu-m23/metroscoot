import { useSignUpForm } from '../hooks';
import { SignUpForm } from '../components/SignUpForm';

/**
 * Container component for Sign Up
 * Manages form state and validation logic
 */
export const SignUpContainer = () => {
  const {
    values,
    isValid,
    confirmPasswordError,
    handleChange,
    markConfirmPasswordTouched,
    handleSubmit,
  } = useSignUpForm();

  return (
    <SignUpForm
      values={values}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isValid={isValid}
      confirmPasswordError={confirmPasswordError}
      onConfirmPasswordTouched={markConfirmPasswordTouched}
    />
  );
};

export default SignUpContainer;
