import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { 
  Plus,
  Search,
  Filter,
  Trash2,
  Edit
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import type { Expense, Category } from "@shared/schema";

export default function Expenses() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: expenses = [], isLoading } = useQuery<Expense[]>({
    queryKey: ["/api/expenses"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/expenses/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/stats"] });
      toast({
        title: "Success",
        description: "Expense deleted successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: "Failed to delete expense",
        variant: "destructive",
      });
    },
  });

  const filteredExpenses = expenses.filter((expense: Expense) => {
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.merchant?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || expense.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryName = (categoryId: string | null) => {
    if (!categoryId) return "Uncategorized";
    const category = categories.find((c: Category) => c.id === categoryId);
    return category?.name || "Unknown";
  };

  const getCategoryColor = (categoryId: string | null) => {
    if (!categoryId) return "#6b7280";
    const category = categories.find((c: Category) => c.id === categoryId);
    return category?.color || "#6b7280";
  };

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
              <h1 className="text-3xl font-bold" data-testid="text-page-title">Expenses</h1>
              <p className="text-muted-foreground">Manage all your expenses</p>
            </div>
            <Link href="/expenses/new">
              <Button data-testid="button-add-expense">
                <Plus className="mr-2 h-4 w-4" />
                Add Expense
              </Button>
            </Link>
          </div>

          {/* Filters */}
          <Card className="mb-6 p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search expenses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger data-testid="select-category">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category: Category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Expense List */}
          {isLoading ? (
            <div className="text-center">Loading expenses...</div>
          ) : filteredExpenses.length === 0 ? (
            <Card className="p-12 text-center">
              <Filter className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-lg font-medium">No expenses found</p>
              <p className="text-muted-foreground">
                {searchTerm || selectedCategory !== "all" 
                  ? "Try adjusting your filters"
                  : "Get started by adding your first expense"}
              </p>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredExpenses.map((expense: Expense) => (
                <Card
                  key={expense.id}
                  className="p-6 hover-elevate"
                  data-testid={`card-expense-${expense.id}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <h3 className="text-lg font-semibold">{expense.description}</h3>
                        <Badge
                          style={{
                            backgroundColor: `${getCategoryColor(expense.categoryId ?? null)}20`,
                            color: getCategoryColor(expense.categoryId ?? null),
                            borderColor: getCategoryColor(expense.categoryId ?? null),
                          }}
                          className="border"
                        >
                          {getCategoryName(expense.categoryId ?? null)}
                        </Badge>
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        {expense.merchant && <span>{expense.merchant}</span>}
                        <span>{new Date(expense.date).toLocaleDateString()}</span>
                        <span className="capitalize">{expense.status}</span>
                      </div>
                      {expense.notes && (
                        <p className="mt-2 text-sm text-muted-foreground">{expense.notes}</p>
                      )}
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold">${Number(expense.amount).toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">{expense.currency}</p>
                      </div>
                      <div className="flex gap-2">
                        <Link href={`/expenses/edit/${expense.id}`}>
                          <Button size="icon" variant="ghost" data-testid={`button-edit-${expense.id}`}>
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => deleteMutation.mutate(expense.id)}
                          disabled={deleteMutation.isPending}
                          data-testid={`button-delete-${expense.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
