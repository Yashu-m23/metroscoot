import { useMemo, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { register } from '@/api-sdk';
import type { RegisterRequest, TokenResponse } from '@/api-sdk';
import { useNavigate } from 'react-router-dom';
import { setAuthToken } from '@/utils/authToken';
import { setUserName } from '@/utils/userProfile';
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
  serverError?: string;
  isSubmitting: boolean;
  handleChange: (field: keyof SignUpFormValues, value: string) => void;
  markConfirmPasswordTouched: () => void;
  handleSubmit: () => void;
}

export const useSignUpForm = (): UseSignUpFormResult => {
  const [values, setValues] = useState<SignUpFormValues>(initialValues);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);
  const [serverError, setServerError] = useState<string | undefined>(undefined);
  const navigate = useNavigate();

  const mutation = useMutation<TokenResponse, Error, RegisterRequest>({
    mutationFn: async requestData => {
      const response = await register({ body: requestData });

      if (!response.data) {
        throw new Error('Registration failed');
      }

      return response.data;
    },
    onSuccess: data => {
      setAuthToken(data.access_token);
      setUserName(values.fullName.trim());
      setServerError(undefined);
      navigate('/signup-success');
    },
    onError: error => {
      const message = error.message || 'Registration failed';
      setServerError(message);
    },
  });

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
    if (serverError) {
      setServerError(undefined);
    }
  };

  const markConfirmPasswordTouched = () => {
    setConfirmPasswordTouched(true);
  };

  const handleSubmit = () => {
    if (!isValid) return;
    mutation.mutate({
      full_name: values.fullName.trim(),
      email: values.email.trim(),
      password: values.password,
    });
  };

  return {
    values,
    isValid,
    confirmPasswordError,
    serverError,
    isSubmitting: mutation.isPending,
    handleChange,
    markConfirmPasswordTouched,
    handleSubmit,
  };
};

export default useSignUpForm;
