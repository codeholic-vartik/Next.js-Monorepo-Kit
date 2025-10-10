/**
 * Example usage of @repo/api package
 * This file demonstrates common patterns and use cases
 */

import {
  QueryProvider,
  useApiQuery,
  useApiMutation,
  useApiInfinite,
} from "@repo/api";
import { useQueryClient } from "@tanstack/react-query";

// ============================================================================
// EXAMPLE 1: Root Layout - Setup QueryProvider
// ============================================================================

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider showDevtools={true}>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}

// ============================================================================
// EXAMPLE 2: Simple GET Request
// ============================================================================

interface User {
  id: string;
  name: string;
  email: string;
}

export function UserProfile({ userId }: { userId: string }) {
  const { data, isLoading, error } = useApiQuery<User>({
    queryKey: ["user", userId],
    endpoint: `/users/${userId}`,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.email}</p>
    </div>
  );
}

// ============================================================================
// EXAMPLE 3: POST Request (Create)
// ============================================================================

interface CreateUserDto {
  name: string;
  email: string;
}

export function CreateUserForm() {
  const queryClient = useQueryClient();

  const createUser = useApiMutation<User, CreateUserDto>({
    endpoint: "/users",
    method: "POST",
    onSuccess: (newUser) => {
      // Invalidate users list to refetch
      queryClient.invalidateQueries({ queryKey: ["users"] });
      console.log("User created:", newUser);
    },
    onError: (error) => {
      console.error("Failed to create user:", error);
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
      <input name="name" placeholder="Name" required />
      <input name="email" type="email" placeholder="Email" required />
      <button type="submit" disabled={createUser.isPending}>
        {createUser.isPending ? "Creating..." : "Create User"}
      </button>
      {createUser.error && (
        <p className="error">{createUser.error.message}</p>
      )}
      {createUser.isSuccess && (
        <p className="success">User created successfully!</p>
      )}
    </form>
  );
}

// ============================================================================
// EXAMPLE 4: PUT/PATCH Request (Update)
// ============================================================================

interface UpdateUserDto {
  name?: string;
  email?: string;
}

export function EditUserForm({ user }: { user: User }) {
  const queryClient = useQueryClient();

  const updateUser = useApiMutation<User, UpdateUserDto>({
    endpoint: `/users/${user.id}`,
    method: "PATCH",
    onSuccess: (updatedUser) => {
      // Update cache with new data
      queryClient.setQueryData(["user", user.id], updatedUser);
      // Also invalidate the users list
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    updateUser.mutate({
      name: formData.get("name") as string,
      email: formData.get("email") as string,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" defaultValue={user.name} />
      <input name="email" type="email" defaultValue={user.email} />
      <button type="submit" disabled={updateUser.isPending}>
        {updateUser.isPending ? "Updating..." : "Update"}
      </button>
    </form>
  );
}

// ============================================================================
// EXAMPLE 5: DELETE Request
// ============================================================================

export function DeleteUserButton({ userId }: { userId: string }) {
  const queryClient = useQueryClient();

  const deleteUser = useApiMutation({
    endpoint: `/users/${userId}`,
    method: "DELETE",
    onSuccess: () => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: ["user", userId] });
      // Refetch users list
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return (
    <button
      onClick={() => deleteUser.mutate({})}
      disabled={deleteUser.isPending}
    >
      {deleteUser.isPending ? "Deleting..." : "Delete User"}
    </button>
  );
}

// ============================================================================
// EXAMPLE 6: Infinite Scroll / Load More
// ============================================================================

/**
 * NOTE: Infinite queries return data structured as:
 * {
 *   pages: Array<PaginatedResponse<T>>,
 *   pageParams: Array<number>
 * }
 * 
 * Example usage:
 * 
 * const { data, fetchNextPage, hasNextPage } = useApiInfinite<Product>({
 *   queryKey: ["products"],
 *   endpoint: "/products",
 *   pageSize: 20,
 * });
 * 
 * data?.pages.forEach(page => {
 *   page.data.forEach(product => console.log(product));
 * });
 */

// ============================================================================
// EXAMPLE 7: Query with Parameters
// ============================================================================

export function SearchUsers({ searchTerm }: { searchTerm: string }) {
  const { data, isLoading } = useApiQuery<User[]>({
    queryKey: ["users", "search", searchTerm],
    endpoint: "/users/search",
    config: {
      params: {
        q: searchTerm,
        limit: 10,
      },
    },
    // Only run query if searchTerm is not empty
    enabled: searchTerm.length > 0,
  });

  if (!searchTerm) return <p>Start typing to search...</p>;
  if (isLoading) return <div>Searching...</div>;

  return (
    <div>
      {data?.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}

// ============================================================================
// EXAMPLE 8: Optimistic Updates
// ============================================================================

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export function TodoItem({ todo }: { todo: Todo }) {
  const queryClient = useQueryClient();

  const toggleTodo = useApiMutation({
    endpoint: `/todos/${todo.id}`,
    method: "PATCH",
    onMutate: async () => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["todos"] });

      // Snapshot previous value
      const previousTodos = queryClient.getQueryData<Todo[]>(["todos"]);

      // Optimistically update
      queryClient.setQueryData<Todo[]>(["todos"], (old) => {
        return old?.map((t) =>
          t.id === todo.id ? { ...t, completed: !t.completed } : t
        );
      });

      return { previousTodos };
    },
    onError: (err, newTodo, context) => {
      // Rollback on error
      if (context?.previousTodos) {
        queryClient.setQueryData(["todos"], context.previousTodos);
      }
    },
    onSettled: () => {
      // Refetch after error or success
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return (
    <div
      onClick={() => toggleTodo.mutate({ completed: !todo.completed })}
      style={{ textDecoration: todo.completed ? "line-through" : "none" }}
    >
      {todo.title}
    </div>
  );
}

// ============================================================================
// EXAMPLE 9: Server-Side Prefetching (Next.js App Router)
// ============================================================================

import { getQueryClient, prefetchQuery } from "@repo/api";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";

export async function UsersPage() {
  const queryClient = getQueryClient();

  // Prefetch data on the server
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

function UsersList() {
  const { data } = useApiQuery<User[]>({
    queryKey: ["users"],
    endpoint: "/users",
  });

  return (
    <div>
      {data?.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}

// ============================================================================
// EXAMPLE 10: Custom Headers / Auth Tokens
// ============================================================================

export function ProtectedDataFetch() {
  const { data } = useApiQuery({
    queryKey: ["protected-data"],
    endpoint: "/protected",
    config: {
      headers: {
        "X-Custom-Header": "custom-value",
        // Auth token is automatically added by axios interceptor
        // but you can override it here if needed
      },
    },
  });

  return <div>{JSON.stringify(data)}</div>;
}

