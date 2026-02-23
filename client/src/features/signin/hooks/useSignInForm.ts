import { useMemo, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { getUserProfile, login } from '@/api-sdk';
import type { LoginRequest, TokenResponse } from '@/api-sdk';
import { setAuthToken } from '@/utils/authToken';
import { setUserName } from '@/utils/userProfile';
import { useNavigate } from 'react-router-dom';
import type { SignInFormValues } from '../types';

const initialValues: SignInFormValues = {
  email: '',
  password: '',
};

interface UseSignInFormResult {
  values: SignInFormValues;
  isValid: boolean;
  emailError?: string;
  serverError?: string;
  isSubmitting: boolean;
  handleChange: (field: keyof SignInFormValues, value: string) => void;
  markEmailTouched: () => void;
  handleSubmit: () => void;
}

export const useSignInForm = (): UseSignInFormResult => {
  const [values, setValues] = useState<SignInFormValues>(initialValues);
  const [emailTouched, setEmailTouched] = useState(false);
  const [serverError, setServerError] = useState<string | undefined>(undefined);
  const navigate = useNavigate();

  const mutation = useMutation<TokenResponse, Error, LoginRequest>({
    mutationFn: async requestData => {
      const response = await login({ body: requestData });

      if (!response.data) {
        throw new Error('Sign in failed');
      }

      return response.data;
    },
    onSuccess: async data => {
      setAuthToken(data.access_token);
      setServerError(undefined);
      try {
        const profileResponse = await getUserProfile();
        const fullName = profileResponse.data?.full_name?.trim();
        if (fullName) {
          setUserName(fullName);
        }
      } catch {
        // ignore profile errors for now
      }
      navigate('/signin-success');
    },
    onError: error => {
      const message = error.message || 'Invalid email or password';
      setServerError(message);
    },
  });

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
    if (serverError) {
      setServerError(undefined);
    }
  };

  const markEmailTouched = () => {
    setEmailTouched(true);
  };

  const handleSubmit = () => {
    if (!isValid) return;
    mutation.mutate({
      email: values.email.trim(),
      password: values.password,
    });
  };

  return {
    values,
    isValid,
    emailError,
    serverError,
    isSubmitting: mutation.isPending,
    handleChange,
    markEmailTouched,
    handleSubmit,
  };
};

export default useSignInForm;
