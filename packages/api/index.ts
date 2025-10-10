// Axios client

export { useApiInfinite } from "./hooks/use-api-infinite";
export {
  useApiMutation,
  useApiMutationWithError,
} from "./hooks/use-api-mutation";

// Hooks
export { useApiQuery, useApiQueryWithError } from "./hooks/use-api-query";
// Environment keys
export { keys } from "./keys";
export { apiClient, apiRequest } from "./lib/axios";
// Query client
export { createQueryClient, getQueryClient } from "./lib/query-client";
// Provider
export { QueryProvider } from "./provider/query-provider";

// Types
export type {
  ApiError,
  ApiResponse,
  PaginatedResponse,
  PaginationMeta,
  QueryOptions,
} from "./types";
export { getErrorMessage, isAxiosError } from "./types";
// Utils
export {
  getQueryData,
  invalidateQueries,
  prefetchQuery,
  removeQueries,
  resetQueries,
  setQueryData,
} from "./utils/query-helpers";
