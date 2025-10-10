"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { ReactNode } from "react";
import { getQueryClient } from "../lib/query-client";

interface QueryProviderProps {
  children: ReactNode;
  /**
   * Show React Query Devtools
   * Defaults to true in development, false in production
   */
  showDevtools?: boolean;
  /**
   * Initial position of the devtools
   */
  devtoolsPosition?: "top" | "bottom" | "left" | "right";
}

/**
 * React Query Provider component
 * Wrap your app with this component to enable React Query
 * 
 * @example
 * // In your root layout
 * export default function RootLayout({ children }) {
 *   return (
 *     <html>
 *       <body>
 *         <QueryProvider>
 *           {children}
 *         </QueryProvider>
 *       </body>
 *     </html>
 *   );
 * }
 */
export function QueryProvider({
  children,
  showDevtools = process.env.NODE_ENV === "development",
  devtoolsPosition = "bottom",
}: QueryProviderProps) {
  // NOTE: Avoid useState when initializing the query client if you don't
  // have a suspense boundary between this and the code that may suspend.
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {showDevtools && (
        <ReactQueryDevtools
          initialIsOpen={false}
          position={devtoolsPosition}
        />
      )}
    </QueryClientProvider>
  );
}

