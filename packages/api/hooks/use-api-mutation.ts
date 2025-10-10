import {
  useMutation,
  type UseMutationOptions,
  type UseMutationResult,
} from "@tanstack/react-query";
import type { AxiosRequestConfig } from "axios";
import { apiRequest } from "../lib/axios";
import { getErrorMessage } from "../types";

/**
 * Generic hook for POST/PUT/PATCH/DELETE requests using React Query
 * 
 * @example
 * const createUser = useApiMutation<User, CreateUserDto>({
 *   mutationKey: ['createUser'],
 *   endpoint: '/users',
 *   method: 'POST',
 *   onSuccess: (data) => {
 *     console.log('User created:', data);
 *   },
 * });
 * 
 * // Usage
 * createUser.mutate({ name: 'John', email: 'john@example.com' });
 */
export const useApiMutation = <
  TData = unknown,
  TVariables = unknown,
  TError = Error,
  TContext = unknown
>({
  mutationKey,
  endpoint,
  method = "POST",
  config,
  ...options
}: {
  mutationKey?: unknown[];
  endpoint: string;
  method?: "POST" | "PUT" | "PATCH" | "DELETE";
  config?: Omit<AxiosRequestConfig, "data" | "method" | "url">;
} & Omit<
  UseMutationOptions<TData, TError, TVariables, TContext>,
  "mutationFn"
>): UseMutationResult<TData, TError, TVariables, TContext> => {
  return useMutation<TData, TError, TVariables, TContext>({
    mutationKey,
    mutationFn: async (variables: TVariables) => {
      return apiRequest<TData>({
        url: endpoint,
        method,
        data: variables,
        ...config,
      });
    },
    ...options,
  });
};

/**
 * Hook for mutations with automatic error message extraction
 */
export const useApiMutationWithError = <TData = unknown, TVariables = unknown>(
  props: {
    mutationKey?: unknown[];
    endpoint: string;
    method?: "POST" | "PUT" | "PATCH" | "DELETE";
    config?: Omit<AxiosRequestConfig, "data" | "method" | "url">;
  } & Omit<
    UseMutationOptions<TData, Error, TVariables>,
    "mutationFn"
  >
) => {
  const mutation = useApiMutation<TData, TVariables, Error>(props);

  return {
    ...mutation,
    errorMessage: mutation.error ? getErrorMessage(mutation.error) : null,
  };
};

