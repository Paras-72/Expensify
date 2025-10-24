import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import type { Expense, Category } from "@shared/schema";

export default function Analytics() {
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

  const { data: expenses = [] } = useQuery<Expense[]>({
    queryKey: ["/api/expenses"],
  });

  const byCategory = stats?.byCategory || [];
  const byMonth = stats?.byMonth || [];
  const totalExpenses = stats?.total || 0;

  // Calculate max for scaling bars
  const maxCategoryTotal = Math.max(...byCategory.map((c: any) => c.total), 1);
  const maxMonthTotal = Math.max(...byMonth.map((m: any) => m.total), 1);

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
          <div className="mb-8">
            <h1 className="text-3xl font-bold" data-testid="text-page-title">Analytics</h1>
            <p className="text-muted-foreground">Insights into your spending patterns</p>
          </div>

          {/* Total Summary */}
          <Card className="mb-8 p-8">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Total Spending</p>
              {statsLoading ? (
                <Skeleton className="mx-auto mt-4 h-16 w-48" />
              ) : (
                <p className="mt-4 text-5xl font-bold" data-testid="text-total-spending">
                  ${totalExpenses.toFixed(2)}
                </p>
              )}
              <p className="mt-2 text-muted-foreground">Across {expenses.length} expenses</p>
            </div>
          </Card>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* By Category */}
            <Card className="p-6">
              <h2 className="mb-6 text-xl font-bold">Spending by Category</h2>
              {statsLoading ? (
                <div className="space-y-4">
                  {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : byCategory.length === 0 ? (
                <p className="py-12 text-center text-muted-foreground">No data available</p>
              ) : (
                <div className="space-y-4">
                  {byCategory.map((item: any, index: number) => {
                    const category = categories.find((c: Category) => c.id === item.categoryId);
                    const percentage = ((item.total / totalExpenses) * 100).toFixed(1);
                    const barWidth = (item.total / maxCategoryTotal) * 100;

                    return (
                      <div key={index} data-testid={`category-${item.categoryId}`}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="font-medium">{item.categoryName}</span>
                          <div className="text-right">
                            <span className="font-bold">${Number(item.total).toFixed(2)}</span>
                            <span className="ml-2 text-muted-foreground">{percentage}%</span>
                          </div>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${barWidth}%`,
                              backgroundColor: category?.color || '#10b981',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>

            {/* By Month */}
            <Card className="p-6">
              <h2 className="mb-6 text-xl font-bold">Spending by Month</h2>
              {statsLoading ? (
                <div className="space-y-4">
                  {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : byMonth.length === 0 ? (
                <p className="py-12 text-center text-muted-foreground">No data available</p>
              ) : (
                <div className="space-y-4">
                  {byMonth.map((item: any, index: number) => {
                    const barWidth = (item.total / maxMonthTotal) * 100;
                    const date = new Date(item.month + '-01');
                    const monthName = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

                    return (
                      <div key={index} data-testid={`month-${item.month}`}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="font-medium">{monthName}</span>
                          <span className="font-bold">${Number(item.total).toFixed(2)}</span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
