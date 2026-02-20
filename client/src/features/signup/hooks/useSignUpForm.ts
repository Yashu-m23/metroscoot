import { useMemo, useState } from 'react';
import type { SignUpFormValues } from '../types';

const initialValues: SignUpFormValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

interface UseSignUpFormResult {
  values: SignUpFormValues;
  isValid: boolean;
  confirmPasswordError?: string;
  handleChange: (field: keyof SignUpFormValues, value: string) => void;
  markConfirmPasswordTouched: () => void;
  handleSubmit: () => void;
}

export const useSignUpForm = (): UseSignUpFormResult => {
  const [values, setValues] = useState<SignUpFormValues>(initialValues);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);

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

  const confirmPasswordError = useMemo(() => {
    if (!confirmPasswordTouched) {
      return undefined;
    }

    if (values.confirmPassword.trim().length === 0) {
      return undefined;
    }

    if (values.password !== values.confirmPassword) {
      return 'Passwords do not match';
    }

    return undefined;
  }, [confirmPasswordTouched, values.password, values.confirmPassword]);

  const handleChange = (field: keyof SignUpFormValues, value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const markConfirmPasswordTouched = () => {
    setConfirmPasswordTouched(true);
  };

  const handleSubmit = () => {
    // Placeholder for API integration
  };

  return {
    values,
    isValid,
    confirmPasswordError,
    handleChange,
    markConfirmPasswordTouched,
    handleSubmit,
  };
};

export default useSignUpForm;
