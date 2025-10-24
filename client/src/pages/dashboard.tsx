import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  DollarSign, 
  TrendingUp, 
  Receipt, 
  BarChart3,
  Plus
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Expense, Category } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();

  const { data: expenses = [], isLoading: expensesLoading } = useQuery<Expense[]>({
    queryKey: ["/api/expenses"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<{
    total: number;
    byCategory: Array<{ categoryId: string; categoryName: string; total: number }>;
    byMonth: Array<{ month: string; total: number }>;
  }>({
    queryKey: ["/api/analytics/stats"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const recentExpenses = expenses.slice(0, 5);
  const totalExpenses = stats?.total || 0;
  const thisMonthExpenses = expenses.filter((e: Expense) => {
    const expenseDate = new Date(e.date);
    const now = new Date();
    return expenseDate.getMonth() === now.getMonth() && 
           expenseDate.getFullYear() === now.getFullYear();
  }).length;

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="text-2xl font-bold text-primary" data-testid="link-home">
            Spendifique
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/dashboard" className="text-base font-medium" data-testid="link-dashboard">
              Dashboard
            </Link>
            <Link href="/expenses" className="text-base font-medium" data-testid="link-expenses">
              Expenses
            </Link>
            <Link href="/analytics" className="text-base font-medium" data-testid="link-analytics">
              Analytics
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold" data-testid="text-welcome">
                Welcome back!
              </h1>
              <p className="text-muted-foreground">Here's your expense overview</p>
            </div>
            <Link href="/expenses/new">
              <Button data-testid="button-add-expense">
                <Plus className="mr-2 h-4 w-4" />
                Add Expense
              </Button>
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Expenses</p>
                  {statsLoading ? (
                    <Skeleton className="mt-2 h-8 w-24" />
                  ) : (
                    <p className="mt-2 text-3xl font-bold" data-testid="text-total-expenses">
                      ${totalExpenses.toFixed(2)}
                    </p>
                  )}
                </div>
                <div className="rounded-lg bg-primary/10 p-3">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  {expensesLoading ? (
                    <Skeleton className="mt-2 h-8 w-16" />
                  ) : (
                    <p className="mt-2 text-3xl font-bold" data-testid="text-month-count">
                      {thisMonthExpenses}
                    </p>
                  )}
                </div>
                <div className="rounded-lg bg-primary/10 p-3">
                  <Receipt className="h-6 w-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Categories</p>
                  <p className="mt-2 text-3xl font-bold" data-testid="text-categories-count">
                    {categories.length}
                  </p>
                </div>
                <div className="rounded-lg bg-primary/10 p-3">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg/Expense</p>
                  {statsLoading || expensesLoading ? (
                    <Skeleton className="mt-2 h-8 w-24" />
                  ) : (
                    <p className="mt-2 text-3xl font-bold" data-testid="text-avg-expense">
                      ${expenses.length > 0 ? (totalExpenses / expenses.length).toFixed(2) : '0.00'}
                    </p>
                  )}
                </div>
                <div className="rounded-lg bg-primary/10 p-3">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Expenses */}
          <Card className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">Recent Expenses</h2>
              <Link href="/expenses">
                <Button variant="ghost" data-testid="button-view-all">View All</Button>
              </Link>
            </div>

            {expensesLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : recentExpenses.length === 0 ? (
              <div className="py-12 text-center">
                <Receipt className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <p className="text-lg font-medium">No expenses yet</p>
                <p className="text-muted-foreground">Get started by adding your first expense</p>
                <Link href="/expenses/new">
                  <Button className="mt-4" data-testid="button-add-first">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Expense
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {recentExpenses.map((expense: Expense) => (
                  <div
                    key={expense.id}
                    className="flex items-center justify-between rounded-lg border p-4 hover-elevate"
                    data-testid={`expense-${expense.id}`}
                  >
                    <div>
                      <p className="font-medium">{expense.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {expense.merchant || 'No merchant'} • {new Date(expense.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${Number(expense.amount).toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">{expense.currency}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
}
