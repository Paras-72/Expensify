import { z } from "zod";

// Category schema for validation
export const categorySchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  icon: z.string().max(50).optional(),
  isDefault: z.boolean().default(false),
});

export const insertCategorySchema = categorySchema.omit({ id: true });

export type Category = z.infer<typeof categorySchema>;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

// Expense schema for validation
export const expenseSchema = z.object({
  id: z.string(),
  categoryId: z.string().nullable().optional(),
  amount: z.number().positive(),
  currency: z.string().length(3).default("USD"),
  description: z.string().min(1),
  merchant: z.string().max(200).optional(),
  date: z.date(),
  receiptUrl: z.string().optional(),
  notes: z.string().optional(),
  status: z.enum(["pending", "approved", "rejected"]).default("pending"),
});

export const insertExpenseSchema = expenseSchema.omit({ id: true }).extend({
  amount: z.string().or(z.number()),
  date: z.string().or(z.date()),
});

export type Expense = z.infer<typeof expenseSchema>;
export type InsertExpense = z.infer<typeof insertExpenseSchema>;
