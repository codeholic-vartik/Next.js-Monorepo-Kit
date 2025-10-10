# Quick Start Guide - @repo/api

## ✅ Setup Complete!

A production-grade API package with **TanStack Query** and **Axios** has been successfully created for your monorepo.

## 📦 What's Included

- **TanStack Query (React Query)** v5 - Data fetching & caching
- **Axios** - HTTP client with interceptors
- **TypeScript** - Full type safety
- **React Query Devtools** - Debug your queries in development
- **Custom Hooks** - `useApiQuery`, `useApiMutation`, `useApiInfinite`
- **Utility Functions** - Prefetching, invalidation, cache management
- **Auto Authentication** - Token injection via axios interceptors

## 🚀 Getting Started

### 1. Add to Your App

The package is already added to your apps! Check:
- `apps/app/package.json`
- `apps/web/package.json`

### 2. Wrap Your App with QueryProvider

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

### 3. Start Making API Calls!

#### GET Request
```tsx
import { useApiQuery } from "@repo/api";

function UserProfile({ userId }) {
  const { data, isLoading, error } = useApiQuery({
    queryKey: ["user", userId],
    endpoint: `/users/${userId}`,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return <div>{data.name}</div>;
}
```

#### POST Request
```tsx
import { useApiMutation } from "@repo/api";
import { useQueryClient } from "@tanstack/react-query";

function CreateUser() {
  const queryClient = useQueryClient();
  
  const createUser = useApiMutation({
    endpoint: "/users",
    method: "POST",
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return (
    <button onClick={() => createUser.mutate({ name: "John" })}>
      Create
    </button>
  );
}
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` in your app:

```env
# Optional - defaults to /api
NEXT_PUBLIC_API_BASE_URL=https://api.example.com

# Optional - defaults to 30000 (30 seconds)
NEXT_PUBLIC_API_TIMEOUT=30000
```

### Authentication Tokens

Tokens are automatically added from `localStorage`. The axios interceptor in `lib/axios.ts` looks for `auth_token`:

```tsx
// Your login function
localStorage.setItem("auth_token", "your-jwt-token");

// Now all API calls will include: Authorization: Bearer your-jwt-token
```

## 📚 Available Hooks

| Hook | Purpose | Example |
|------|---------|---------|
| `useApiQuery` | GET requests | Fetch user, products, etc. |
| `useApiMutation` | POST/PUT/PATCH/DELETE | Create, update, delete |
| `useApiInfinite` | Pagination | Infinite scroll, load more |

## 📖 Full Documentation

See the complete [README.md](./README.md) for:
- All available hooks and utilities
- Advanced patterns (optimistic updates, prefetching)
- Server-side rendering examples
- Error handling
- Best practices

## 🔍 Debugging

React Query Devtools are enabled in development mode automatically. Look for the floating icon in the bottom right of your app.

## 💡 Examples

Check out [examples/usage.tsx](./examples/usage.tsx) for 10+ real-world examples including:
- CRUD operations
- Search with parameters
- Optimistic updates
- Server-side prefetching
- And more!

## 🛠️ Customization

### Modify Axios Instance

```tsx
// packages/api/lib/axios.ts
apiClient.interceptors.request.use((config) => {
  // Add custom logic here
  return config;
});
```

### Modify Query Defaults

```tsx
// packages/api/lib/query-client.ts
const queryConfig = {
  queries: {
    staleTime: 5 * 60 * 1000, // Change cache duration
    retry: 1, // Change retry count
  },
};
```

## ✅ Next Steps

1. **Set up your API base URL** in `.env.local`
2. **Wrap your root layout** with `QueryProvider`
3. **Start using the hooks** in your components
4. **Check the devtools** to see your queries in action!

## 📝 Notes

- All hooks are fully typed - TypeScript will guide you
- Errors are automatically handled and logged
- Auth tokens are automatically injected
- The devtools show you everything happening with your queries

Happy coding! 🎉

