import { useMemo, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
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
  serverError?: string;
  isSubmitting: boolean;
  handleChange: (field: keyof SignInFormValues, value: string) => void;
  handleSubmit: () => void;
}

export const useSignInForm = (): UseSignInFormResult => {
  const [values, setValues] = useState<SignInFormValues>(initialValues);
  const [serverError, setServerError] = useState<string | undefined>(undefined);
  const navigate = useNavigate();

  const mutation = useMutation<{ access_token: string }, Error, SignInFormValues>({
    mutationFn: async requestData => {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'}/auth/login`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: requestData.email.trim(),
            password: requestData.password,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Sign in failed');
      }

      return response.json();
    },
    onSuccess: async data => {
      setAuthToken(data.access_token);
      setServerError(undefined);
      try {
        const profileResponse = await fetch(
          `${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'}/auth/me`,
          {
            headers: {
              Authorization: `Bearer ${data.access_token}`,
            },
          }
        );
        if (profileResponse.ok) {
          const profile = (await profileResponse.json()) as { name?: string };
          if (profile.name) {
            setUserName(profile.name);
          } else {
            setUserName(values.email.trim());
          }
        } else {
          setUserName(values.email.trim());
        }
      } catch {
        setUserName(values.email.trim());
      }
      navigate('/');
    },
    onError: error => {
      const message = error.message || 'Invalid email or password';
      setServerError(message);
    },
  });

  const isValid = useMemo(() => {
    const hasEmail = values.email.trim().length > 0;
    const hasPassword = values.password.trim().length > 0;

    return hasEmail && hasPassword;
  }, [values.email, values.password]);

  const handleChange = (field: keyof SignInFormValues, value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
    if (serverError) {
      setServerError(undefined);
    }
  };

  const handleSubmit = () => {
    if (!isValid) return;
    mutation.mutate(values);
  };

  return {
    values,
    isValid,
    serverError,
    isSubmitting: mutation.isPending,
    handleChange,
    handleSubmit,
  };
};

export default useSignInForm;
