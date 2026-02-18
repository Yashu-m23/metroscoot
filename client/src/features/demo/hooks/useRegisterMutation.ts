import { useMutation } from '@tanstack/react-query';
import { registerAuthRegisterPost } from '@/api-sdk';
import type { RegisterRequest, TokenResponse } from '@/api-sdk';
import type { UseRegisterMutationResult } from '../types';

/**
 * Mutation hook for user registration using TanStack Query
 * Uses the API SDK to register a new user
 */
export const useRegisterMutation = (): UseRegisterMutationResult => {
  const {
    data,
    isPending,
    isError,
    error,
    mutateAsync,
    reset,
  } = useMutation<TokenResponse, Error, RegisterRequest>({
    mutationFn: async (requestData: RegisterRequest) => {
      const response = await registerAuthRegisterPost({
        body: requestData,
      });

      if (!response.data) {
        throw new Error('Registration failed');
      }

      return response.data;
    },
  });

  return {
    mutate: async (data: RegisterRequest) => {
      await mutateAsync(data);
    },
    data: data ?? null,
    isLoading: isPending,
    error: isError ? (error as Error) : null,
    reset,
  };
};
