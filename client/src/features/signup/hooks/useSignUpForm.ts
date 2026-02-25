import { useMemo, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { setAuthToken } from '@/utils/authToken';
import { setUserName } from '@/utils/userProfile';
import type { SignUpFormValues } from '../types';

const initialValues: SignUpFormValues = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
};

interface UseSignUpFormResult {
  values: SignUpFormValues;
  isValid: boolean;
  serverError?: string;
  isSubmitting: boolean;
  handleChange: (field: keyof SignUpFormValues, value: string) => void;
  handleSubmit: () => void;
}

export const useSignUpForm = (): UseSignUpFormResult => {
  const [values, setValues] = useState<SignUpFormValues>(initialValues);
  const [serverError, setServerError] = useState<string | undefined>(undefined);
  const navigate = useNavigate();

  const mutation = useMutation<{ access_token: string }, Error, SignUpFormValues>({
    mutationFn: async requestData => {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'}/auth/register`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: requestData.fullName.trim(),
            email: requestData.email.trim(),
            phone: requestData.phone.trim(),
            password: requestData.password,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Registration failed');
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
            setUserName(values.fullName.trim());
          }
        } else {
          setUserName(values.fullName.trim());
        }
      } catch {
        setUserName(values.fullName.trim());
      }
      navigate('/');
    },
    onError: error => {
      const message = error.message || 'Registration failed';
      setServerError(message);
    },
  });

  const isValid = useMemo(() => {
    return (
      values.fullName.trim().length > 0 &&
      values.email.trim().length > 0 &&
      values.phone.trim().length > 0 &&
      values.password.trim().length > 0
    );
  }, [values]);

  const handleChange = (field: keyof SignUpFormValues, value: string) => {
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

export default useSignUpForm;
