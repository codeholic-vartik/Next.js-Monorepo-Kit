import {
  useInfiniteQuery,
  type UseInfiniteQueryOptions,
  type UseInfiniteQueryResult,
} from "@tanstack/react-query";
import type { AxiosRequestConfig } from "axios";
import { apiRequest } from "../lib/axios";
import type { PaginatedResponse } from "../types";

/**
 * Generic hook for infinite scroll/pagination using React Query
 * 
 * @example
 * const {
 *   data,
 *   fetchNextPage,
 *   hasNextPage,
 *   isFetchingNextPage,
 * } = useApiInfinite<Product>({
 *   queryKey: ['products'],
 *   endpoint: '/products',
 *   pageSize: 20,
 * });
 */
export const useApiInfinite = <TData = unknown, TError = Error>({
  queryKey,
  endpoint,
  pageSize = 10,
  config,
  ...options
}: {
  queryKey: unknown[];
  endpoint: string;
  pageSize?: number;
  config?: AxiosRequestConfig;
} & Omit<
  UseInfiniteQueryOptions<
    PaginatedResponse<TData>,
    TError,
    PaginatedResponse<TData>,
    unknown[],
    number
  >,
  "queryKey" | "queryFn" | "getNextPageParam" | "initialPageParam"
>) => {
  return useInfiniteQuery<
    PaginatedResponse<TData>,
    TError,
    PaginatedResponse<TData>,
    unknown[],
    number
  >({
    queryKey,
    queryFn: async ({ pageParam }) => {
      return apiRequest<PaginatedResponse<TData>>({
        url: endpoint,
        method: "GET",
        params: {
          page: pageParam,
          limit: pageSize,
          ...config?.params,
        },
        ...config,
      });
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.meta;
      return page < totalPages ? page + 1 : undefined;
    },
    ...options,
  });
};

