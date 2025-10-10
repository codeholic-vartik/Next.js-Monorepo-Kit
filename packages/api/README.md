# @repo/api

Production-grade API package with TanStack Query (React Query) and Axios for the monorepo.

## Features

- ✅ **TanStack Query** - Powerful data fetching and caching
- ✅ **Axios** - HTTP client with interceptors
- ✅ **Type-safe** - Full TypeScript support
- ✅ **React Query Devtools** - Debug your queries
- ✅ **Automatic retries** - Configurable retry logic
- ✅ **Error handling** - Centralized error management
- ✅ **Request/Response interceptors** - Auth tokens, logging, etc.
- ✅ **Infinite queries** - Pagination and infinite scroll
- ✅ **Optimistic updates** - Update UI before server response
- ✅ **Prefetching** - SSR/SSG support

## Installation

This package is already configured in your monorepo. Import it in any app:

```tsx
import { QueryProvider, useApiQuery, useApiMutation } from "@repo/api";
```

## Setup

### 1. Wrap your app with QueryProvider

```tsx
// app/layout.tsx
import { QueryProvider } from "@repo/api";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
```

### 2. Configure environment variables

Create a `.env` file:

```env
# Optional - defaults to /api
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
# Optional - defaults to 30000 (30 seconds)
NEXT_PUBLIC_API_TIMEOUT=30000
```

## Usage Examples

### Basic GET Request

```tsx
import { useApiQuery } from "@repo/api";

interface User {
  id: string;
  name: string;
  email: string;
}

function UserProfile({ userId }: { userId: string }) {
  const { data, isLoading, error } = useApiQuery<User>({
    queryKey: ["user", userId],
    endpoint: `/users/${userId}`,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.email}</p>
    </div>
  );
}
```

### POST Request (Mutation)

```tsx
import { useApiMutation } from "@repo/api";
import { useQueryClient } from "@tanstack/react-query";

interface CreateUserDto {
  name: string;
  email: string;
}

function CreateUserForm() {
  const queryClient = useQueryClient();
  
  const createUser = useApiMutation<User, CreateUserDto>({
    endpoint: "/users",
    method: "POST",
    onSuccess: () => {
      // Invalidate and refetch users list
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    createUser.mutate({
      name: formData.get("name") as string,
      email: formData.get("email") as string,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" />
      <input name="email" type="email" placeholder="Email" />
      <button type="submit" disabled={createUser.isPending}>
        {createUser.isPending ? "Creating..." : "Create User"}
      </button>
      {createUser.error && (
        <div>Error: {createUser.error.message}</div>
      )}
    </form>
  );
}
```

### Infinite Scroll / Pagination

```tsx
import { useApiInfinite } from "@repo/api";

interface Product {
  id: string;
  name: string;
  price: number;
}

function ProductList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useApiInfinite<Product>({
    queryKey: ["products"],
    endpoint: "/products",
    pageSize: 20,
  });

  return (
    <div>
      {data?.pages.map((page) =>
        page.data.map((product) => (
          <div key={product.id}>
            <h3>{product.name}</h3>
            <p>${product.price}</p>
          </div>
        ))
      )}
      
      {hasNextPage && (
        <button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? "Loading..." : "Load More"}
        </button>
      )}
    </div>
  );
}
```

### Optimistic Updates

```tsx
import { useApiMutation } from "@repo/api";
import { useQueryClient } from "@tanstack/react-query";

function TodoItem({ todo }) {
  const queryClient = useQueryClient();
  
  const toggleTodo = useApiMutation({
    endpoint: `/todos/${todo.id}`,
    method: "PATCH",
    onMutate: async (newTodo) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      
      // Snapshot previous value
      const previousTodos = queryClient.getQueryData(["todos"]);
      
      // Optimistically update
      queryClient.setQueryData(["todos"], (old) => {
        return old.map((t) =>
          t.id === todo.id ? { ...t, completed: !t.completed } : t
        );
      });
      
      return { previousTodos };
    },
    onError: (err, newTodo, context) => {
      // Rollback on error
      queryClient.setQueryData(["todos"], context.previousTodos);
    },
    onSettled: () => {
      // Refetch after error or success
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return (
    <div onClick={() => toggleTodo.mutate()}>
      {todo.title}
    </div>
  );
}
```

### Server-Side Prefetching (Next.js)

```tsx
import { getQueryClient, prefetchQuery } from "@repo/api";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";

export default async function UsersPage() {
  const queryClient = getQueryClient();
  
  // Prefetch on server
  await prefetchQuery(queryClient, {
    queryKey: ["users"],
    endpoint: "/users",
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <UsersList />
    </HydrationBoundary>
  );
}
```

### Custom Query with Parameters

```tsx
import { useApiQuery } from "@repo/api";

function SearchUsers({ searchTerm }: { searchTerm: string }) {
  const { data } = useApiQuery<User[]>({
    queryKey: ["users", "search", searchTerm],
    endpoint: "/users/search",
    config: {
      params: { q: searchTerm },
    },
    // Only run query if searchTerm is not empty
    enabled: searchTerm.length > 0,
  });

  return <div>{/* Render users */}</div>;
}
```

## Advanced Configuration

### Custom Axios Instance

You can access and modify the axios instance:

```tsx
import { apiClient } from "@repo/api";

// Add custom headers
apiClient.defaults.headers.common["X-Custom-Header"] = "value";

// Add custom interceptor
apiClient.interceptors.request.use((config) => {
  // Add custom logic
  return config;
});
```

### Custom Query Client Configuration

Modify `lib/query-client.ts` to customize React Query behavior:

```tsx
const queryConfig: DefaultOptions = {
  queries: {
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000,   // 10 minutes
    retry: 1,
  },
};
```

## API Reference

See the [TanStack Query documentation](https://tanstack.com/query/latest/docs/framework/react/overview) for full API reference.

## Best Practices

1. **Query Keys**: Use descriptive, hierarchical query keys
   ```tsx
   ["users"]                    // All users
   ["users", userId]            // Specific user
   ["users", userId, "posts"]   // User's posts
   ```

2. **Error Handling**: Use `useApiQueryWithError` or `useApiMutationWithError` for automatic error message extraction

3. **Dependent Queries**: Use `enabled` option to control when queries run

4. **Infinite Queries**: Always implement proper pagination on the backend

5. **Optimistic Updates**: Use for better UX, but always handle rollback scenarios

## License

MIT

