import {
  useQuery,
  type UseQueryOptions,
  type UseQueryResult,
} from "@tanstack/react-query";
import type { AxiosRequestConfig } from "axios";
import { apiRequest } from "../lib/axios";
import { getErrorMessage } from "../types";

/**
 * Generic hook for GET requests using React Query
 * 
 * @example
 * const { data, isLoading, error } = useApiQuery<User[]>({
 *   queryKey: ['users'],
 *   endpoint: '/users',
 * });
 */
export const useApiQuery = <TData = unknown, TError = Error>({
  queryKey,
  endpoint,
  config,
  ...options
}: {
  queryKey: unknown[];
  endpoint: string;
  config?: AxiosRequestConfig;
} & Omit<
  UseQueryOptions<TData, TError>,
  "queryKey" | "queryFn"
>): UseQueryResult<TData, TError> => {
  return useQuery<TData, TError>({
    queryKey,
    queryFn: async () => {
      return apiRequest<TData>({
        url: endpoint,
        method: "GET",
        ...config,
      });
    },
    ...options,
  });
};

/**
 * Hook for GET requests with automatic error message extraction
 */
export const useApiQueryWithError = <TData = unknown>(props: {
  queryKey: unknown[];
  endpoint: string;
  config?: AxiosRequestConfig;
  options?: Omit<UseQueryOptions<TData, Error>, "queryKey" | "queryFn">;
}) => {
  const query = useApiQuery<TData, Error>(props);

  return {
    ...query,
    errorMessage: query.error ? getErrorMessage(query.error) : null,
  };
};

