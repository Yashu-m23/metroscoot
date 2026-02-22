import { useMemo, useState } from 'react';
import type { SignInFormValues } from '../types';

const initialValues: SignInFormValues = {
  email: '',
  password: '',
};

interface UseSignInFormResult {
  values: SignInFormValues;
  isValid: boolean;
  emailError?: string;
  handleChange: (field: keyof SignInFormValues, value: string) => void;
  markEmailTouched: () => void;
  handleSubmit: () => void;
}

export const useSignInForm = (): UseSignInFormResult => {
  const [values, setValues] = useState<SignInFormValues>(initialValues);
  const [emailTouched, setEmailTouched] = useState(false);

  const isValid = useMemo(() => {
    const hasEmail = values.email.trim().length > 0;
    const passwordLengthOk = values.password.length >= 8;
    const emailFormatOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());

    return hasEmail && passwordLengthOk && emailFormatOk;
  }, [values.email, values.password]);

  const emailError = useMemo(() => {
    if (!emailTouched) {
      return undefined;
    }

    if (values.email.trim().length === 0) {
      return undefined;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      return 'Please enter a valid email address';
    }

    return undefined;
  }, [emailTouched, values.email]);

  const handleChange = (field: keyof SignInFormValues, value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const markEmailTouched = () => {
    setEmailTouched(true);
  };

  const handleSubmit = () => {
    // Placeholder for API integration
  };

  return {
    values,
    isValid,
    emailError,
    handleChange,
    markEmailTouched,
    handleSubmit,
  };
};

export default useSignInForm;
