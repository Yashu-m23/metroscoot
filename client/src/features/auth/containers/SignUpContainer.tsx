import { useMemo, useState } from 'react';
import type { SignUpFormValues } from '../types';
import { SignUpForm } from '../components/SignUpForm';

const initialValues: SignUpFormValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

/**
 * Container component for Sign Up
 * Manages form state and validation logic
 */
export const SignUpContainer = () => {
  const [values, setValues] = useState<SignUpFormValues>(initialValues);

  const isValid = useMemo(() => {
    const isComplete =
      values.fullName.trim().length > 0 &&
      values.email.trim().length > 0 &&
      values.password.trim().length > 0 &&
      values.confirmPassword.trim().length > 0;

    const passwordsMatch = values.password === values.confirmPassword;
    const passwordLengthOk = values.password.length >= 8;

    return isComplete && passwordsMatch && passwordLengthOk;
  }, [values]);

  const handleChange = (field: keyof SignUpFormValues, value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // Placeholder for API integration
  };

  return (
    <SignUpForm values={values} onChange={handleChange} onSubmit={handleSubmit} isValid={isValid} />
  );
};

export default SignUpContainer;
