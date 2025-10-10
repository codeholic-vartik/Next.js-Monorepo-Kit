// Axios client
export { apiClient, apiRequest } from "./lib/axios";

// Query client
export { createQueryClient, getQueryClient } from "./lib/query-client";

// Hooks
export { useApiQuery, useApiQueryWithError } from "./hooks/use-api-query";
export {
  useApiMutation,
  useApiMutationWithError,
} from "./hooks/use-api-mutation";
export { useApiInfinite } from "./hooks/use-api-infinite";

// Provider
export { QueryProvider } from "./provider/query-provider";

// Utils
export {
  prefetchQuery,
  invalidateQueries,
  setQueryData,
  getQueryData,
  removeQueries,
  resetQueries,
} from "./utils/query-helpers";

// Types
export type {
  ApiResponse,
  ApiError,
  PaginationMeta,
  PaginatedResponse,
  QueryOptions,
} from "./types";
export { isAxiosError, getErrorMessage } from "./types";

// Environment keys
export { keys } from "./keys";

