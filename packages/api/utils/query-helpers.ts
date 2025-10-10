import { type QueryClient } from "@tanstack/react-query";
import type { AxiosRequestConfig } from "axios";
import { apiRequest } from "../lib/axios";

/**
 * Prefetch data on the server or client
 * Useful for SSR/SSG scenarios
 * 
 * @example
 * // In a Next.js Server Component
 * const queryClient = getQueryClient();
 * await prefetchQuery(queryClient, {
 *   queryKey: ['users'],
 *   endpoint: '/users',
 * });
 */
export const prefetchQuery = async <TData = unknown>(
  queryClient: QueryClient,
  {
    queryKey,
    endpoint,
    config,
  }: {
    queryKey: unknown[];
    endpoint: string;
    config?: AxiosRequestConfig;
  }
) => {
  await queryClient.prefetchQuery({
    queryKey,
    queryFn: () =>
      apiRequest<TData>({
        url: endpoint,
        method: "GET",
        ...config,
      }),
  });
};

/**
 * Invalidate queries by key
 * Useful after mutations to refetch data
 * 
 * @example
 * const queryClient = useQueryClient();
 * await invalidateQueries(queryClient, ['users']);
 */
export const invalidateQueries = async (
  queryClient: QueryClient,
  queryKey: unknown[]
) => {
  await queryClient.invalidateQueries({ queryKey });
};

/**
 * Set query data manually
 * Useful for optimistic updates
 * 
 * @example
 * const queryClient = useQueryClient();
 * setQueryData(queryClient, ['user', userId], newUserData);
 */
export const setQueryData = <TData = unknown>(
  queryClient: QueryClient,
  queryKey: unknown[],
  data: TData
) => {
  queryClient.setQueryData(queryKey, data);
};

/**
 * Get query data from cache
 * 
 * @example
 * const queryClient = useQueryClient();
 * const cachedUser = getQueryData<User>(queryClient, ['user', userId]);
 */
export const getQueryData = <TData = unknown>(
  queryClient: QueryClient,
  queryKey: unknown[]
): TData | undefined => {
  return queryClient.getQueryData<TData>(queryKey);
};

/**
 * Remove queries from cache
 * 
 * @example
 * const queryClient = useQueryClient();
 * removeQueries(queryClient, ['users']);
 */
export const removeQueries = (
  queryClient: QueryClient,
  queryKey: unknown[]
) => {
  queryClient.removeQueries({ queryKey });
};

/**
 * Reset queries to initial state
 * 
 * @example
 * const queryClient = useQueryClient();
 * await resetQueries(queryClient, ['users']);
 */
export const resetQueries = async (
  queryClient: QueryClient,
  queryKey: unknown[]
) => {
  await queryClient.resetQueries({ queryKey });
};

