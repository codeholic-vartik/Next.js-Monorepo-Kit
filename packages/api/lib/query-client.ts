import { QueryClient, type DefaultOptions } from "@tanstack/react-query";

/**
 * Default options for React Query
 * Customize these based on your application needs
 */
const queryConfig: DefaultOptions = {
  queries: {
    // Prevent refetch on window focus in development
    refetchOnWindowFocus: process.env.NODE_ENV === "production",
    // Prevent refetch on reconnect in development
    refetchOnReconnect: process.env.NODE_ENV === "production",
    // Retry failed requests
    retry: 1,
    // Stale time - how long data is considered fresh (5 minutes)
    staleTime: 5 * 60 * 1000,
    // Cache time - how long unused data stays in cache (10 minutes)
    gcTime: 10 * 60 * 1000,
  },
  mutations: {
    // Retry failed mutations
    retry: 1,
  },
};

/**
 * Create a new QueryClient instance
 * Use this in your app's root provider
 */
export const createQueryClient = () => {
  return new QueryClient({
    defaultOptions: queryConfig,
  });
};

/**
 * Singleton QueryClient for server-side usage
 * Important: Only use on the server, create new instances on the client
 */
let browserQueryClient: QueryClient | undefined = undefined;

export const getQueryClient = () => {
  if (typeof window === "undefined") {
    // Server: always create a new query client
    return createQueryClient();
  } else {
    // Browser: create a new query client if we don't have one
    if (!browserQueryClient) {
      browserQueryClient = createQueryClient();
    }
    return browserQueryClient;
  }
};

