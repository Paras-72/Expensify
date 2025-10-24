import { QueryClient, QueryFunction } from "@tanstack/react-query";
import {
  getExpenses,
  getExpense,
  createExpense,
  updateExpense,
  deleteExpense,
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  getExpenseStats,
} from "./storage";
import type { InsertExpense, InsertCategory } from "@shared/schema";

export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<Response> {
  const parts = url.split('/').filter(Boolean);
  
  if (url.includes('/api/expenses')) {
    if (method === 'POST') {
      const expense = createExpense(data as InsertExpense);
      return new Response(JSON.stringify(expense), { status: 201 });
    } else if (method === 'PUT' || method === 'PATCH') {
      const id = parts[parts.length - 1];
      const expense = updateExpense(id, data as Partial<InsertExpense>);
      if (!expense) {
        return new Response('Expense not found', { status: 404, statusText: 'Not Found' });
      }
      return new Response(JSON.stringify(expense), { status: 200 });
    } else if (method === 'DELETE') {
      const id = parts[parts.length - 1];
      const success = deleteExpense(id);
      if (!success) {
        return new Response('Expense not found', { status: 404, statusText: 'Not Found' });
      }
      return new Response(null, { status: 204 });
    }
  } else if (url.includes('/api/categories')) {
    if (method === 'POST') {
      const category = createCategory(data as InsertCategory);
      return new Response(JSON.stringify(category), { status: 201 });
    } else if (method === 'PUT' || method === 'PATCH') {
      const id = parts[parts.length - 1];
      const category = updateCategory(id, data as Partial<InsertCategory>);
      if (!category) {
        return new Response('Category not found', { status: 404, statusText: 'Not Found' });
      }
      return new Response(JSON.stringify(category), { status: 200 });
    } else if (method === 'DELETE') {
      const id = parts[parts.length - 1];
      const success = deleteCategory(id);
      if (!success) {
        return new Response('Category not found', { status: 404, statusText: 'Not Found' });
      }
      return new Response(null, { status: 204 });
    }
  }
  
  return new Response('Not found', { status: 404, statusText: 'Not Found' });
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  <T,>() =>
  async ({ queryKey }) => {
    const key = queryKey.join('/');
    
    if (key === '/api/expenses') {
      return getExpenses() as T;
    } else if (key.startsWith('/api/expenses/')) {
      const id = queryKey[queryKey.length - 1] as string;
      return getExpense(id) as T;
    } else if (key === '/api/categories') {
      return getCategories() as T;
    } else if (key.startsWith('/api/categories/')) {
      const id = queryKey[queryKey.length - 1] as string;
      return getCategory(id) as T;
    } else if (key === '/api/analytics/stats') {
      return getExpenseStats() as T;
    }
    
    throw new Error(`Unknown query key: ${key}`);
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
