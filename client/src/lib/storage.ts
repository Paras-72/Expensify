import type { Expense, Category, InsertExpense, InsertCategory } from "@shared/schema";

const EXPENSES_KEY = "spendifique_expenses";
const CATEGORIES_KEY = "spendifique_categories";

const DEFAULT_CATEGORIES: Omit<Category, "id">[] = [
  { name: "Food & Dining", color: "#ef4444", icon: "utensils", isDefault: true },
  { name: "Transportation", color: "#3b82f6", icon: "car", isDefault: true },
  { name: "Shopping", color: "#8b5cf6", icon: "shopping-bag", isDefault: true },
  { name: "Entertainment", color: "#ec4899", icon: "film", isDefault: true },
  { name: "Healthcare", color: "#10b981", icon: "heart-pulse", isDefault: true },
  { name: "Utilities", color: "#f59e0b", icon: "zap", isDefault: true },
  { name: "Travel", color: "#06b6d4", icon: "plane", isDefault: true },
  { name: "Other", color: "#6b7280", icon: "tag", isDefault: true },
];

function initializeCategories(): void {
  const existing = localStorage.getItem(CATEGORIES_KEY);
  if (!existing) {
    const categories: Category[] = DEFAULT_CATEGORIES.map(cat => ({
      ...cat,
      id: crypto.randomUUID(),
    }));
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  }
}

initializeCategories();

export function getCategories(): Category[] {
  const data = localStorage.getItem(CATEGORIES_KEY);
  return data ? JSON.parse(data) : [];
}

export function getCategory(id: string): Category | undefined {
  const categories = getCategories();
  return categories.find(cat => cat.id === id);
}

export function createCategory(category: InsertCategory): Category {
  const categories = getCategories();
  const newCategory: Category = {
    ...category,
    id: crypto.randomUUID(),
    isDefault: category.isDefault ?? false,
  };
  categories.push(newCategory);
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  return newCategory;
}

export function updateCategory(id: string, updates: Partial<InsertCategory>): Category | undefined {
  const categories = getCategories();
  const index = categories.findIndex(cat => cat.id === id);
  if (index === -1) return undefined;
  
  categories[index] = { ...categories[index], ...updates };
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  return categories[index];
}

export function deleteCategory(id: string): boolean {
  const categories = getCategories();
  const filtered = categories.filter(cat => cat.id !== id);
  if (filtered.length === categories.length) return false;
  
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(filtered));
  return true;
}

export function getExpenses(): Expense[] {
  const data = localStorage.getItem(EXPENSES_KEY);
  if (!data) return [];
  
  const expenses = JSON.parse(data);
  return expenses.map((exp: any) => ({
    ...exp,
    date: new Date(exp.date),
  }));
}

export function getExpense(id: string): Expense | undefined {
  const expenses = getExpenses();
  return expenses.find(exp => exp.id === id);
}

export function createExpense(expense: InsertExpense): Expense {
  const expenses = getExpenses();
  const newExpense: Expense = {
    ...expense,
    id: crypto.randomUUID(),
    amount: typeof expense.amount === 'string' ? parseFloat(expense.amount) : expense.amount,
    date: typeof expense.date === 'string' ? new Date(expense.date) : expense.date,
    currency: expense.currency || "USD",
    status: expense.status || "pending",
    categoryId: expense.categoryId || null,
    merchant: expense.merchant || undefined,
    notes: expense.notes || undefined,
    receiptUrl: expense.receiptUrl || undefined,
  };
  expenses.push(newExpense);
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
  return newExpense;
}

export function updateExpense(id: string, updates: Partial<InsertExpense>): Expense | undefined {
  const expenses = getExpenses();
  const index = expenses.findIndex(exp => exp.id === id);
  if (index === -1) return undefined;
  
  const updatedExpense: Expense = {
    ...expenses[index],
    ...updates,
    amount: updates.amount !== undefined 
      ? (typeof updates.amount === 'string' ? parseFloat(updates.amount) : updates.amount)
      : expenses[index].amount,
    date: updates.date !== undefined
      ? (typeof updates.date === 'string' ? new Date(updates.date) : updates.date)
      : expenses[index].date,
  };
  
  expenses[index] = updatedExpense;
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
  return updatedExpense;
}

export function deleteExpense(id: string): boolean {
  const expenses = getExpenses();
  const filtered = expenses.filter(exp => exp.id !== id);
  if (filtered.length === expenses.length) return false;
  
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(filtered));
  return true;
}

export interface ExpenseStats {
  total: number;
  byCategory: Array<{
    categoryId: string;
    categoryName: string;
    total: number;
  }>;
  byMonth: Array<{
    month: string;
    total: number;
  }>;
}

export function getExpenseStats(): ExpenseStats {
  const expenses = getExpenses();
  const categories = getCategories();
  
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const categoryTotals = new Map<string, number>();
  expenses.forEach(exp => {
    const catId = exp.categoryId || 'uncategorized';
    categoryTotals.set(catId, (categoryTotals.get(catId) || 0) + exp.amount);
  });
  
  const byCategory = Array.from(categoryTotals.entries()).map(([categoryId, total]) => {
    const category = categories.find(c => c.id === categoryId);
    return {
      categoryId,
      categoryName: category?.name || 'Uncategorized',
      total,
    };
  }).sort((a, b) => b.total - a.total);
  
  const monthTotals = new Map<string, number>();
  expenses.forEach(exp => {
    const date = new Date(exp.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthTotals.set(monthKey, (monthTotals.get(monthKey) || 0) + exp.amount);
  });
  
  const byMonth = Array.from(monthTotals.entries())
    .map(([month, total]) => ({ month, total }))
    .sort((a, b) => b.month.localeCompare(a.month))
    .slice(0, 12);
  
  return {
    total,
    byCategory,
    byMonth,
  };
}
