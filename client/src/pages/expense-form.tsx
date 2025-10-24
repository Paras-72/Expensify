import { useEffect, useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Link, useParams, useLocation } from "wouter";
import { ArrowLeft, Camera, Upload, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Category, Expense } from "@shared/schema";

interface ReceiptAnalysisResult {
  merchant: string;
  amount: number;
  currency: string;
  date: string;
  suggestedCategory: string;
  description: string;
}

export default function ExpenseForm() {
  const { toast } = useToast();
  const params = useParams();
  const [, setLocation] = useLocation();
  const expenseId = params.id;
  const isEditing = !!expenseId;

  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    currency: "USD",
    categoryId: "",
    merchant: "",
    date: new Date().toISOString().split('T')[0],
    notes: "",
    status: "pending",
  });

  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showCameraModal, setShowCameraModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: expense } = useQuery<Expense>({
    queryKey: ["/api/expenses", expenseId],
    enabled: isEditing,
  });

  useEffect(() => {
    if (expense && isEditing) {
      setFormData({
        description: expense.description,
        amount: expense.amount.toString(),
        currency: expense.currency,
        categoryId: expense.categoryId || "",
        merchant: expense.merchant || "",
        date: new Date(expense.date).toISOString().split('T')[0],
        notes: expense.notes || "",
        status: expense.status,
      });
    }
  }, [expense, isEditing]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
      setShowCameraModal(true);
    } catch (error) {
      console.error("Camera access error:", error);
      toast({
        title: "Camera Access Denied",
        description: "Unable to access camera. Please check your permissions.",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCameraModal(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const base64Image = canvas.toDataURL('image/jpeg').split(',')[1];
        analyzeReceiptImage(base64Image);
        stopCamera();
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please select an image smaller than 5MB.",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      const base64Image = base64.split(',')[1];
      analyzeReceiptImage(base64Image);
    };
    reader.readAsDataURL(file);
  };

  const analyzeReceiptImage = async (base64Image: string) => {
    setIsAnalyzing(true);
    setReceiptImage(`data:image/jpeg;base64,${base64Image}`);

    try {
      const result = await apiRequest<ReceiptAnalysisResult>(
        "POST", 
        "/api/receipts/analyze", 
        { image: base64Image }
      );

      const matchingCategory = categories.find(
        cat => cat.name.toLowerCase() === result.suggestedCategory.toLowerCase()
      );

      setFormData(prev => ({
        ...prev,
        description: result.description || prev.description,
        amount: result.amount.toString() || prev.amount,
        currency: result.currency || prev.currency,
        merchant: result.merchant || prev.merchant,
        date: result.date || prev.date,
        categoryId: matchingCategory?.id || prev.categoryId,
      }));

      toast({
        title: "Receipt Analyzed Successfully",
        description: "Form fields have been auto-filled. Please review and edit as needed.",
      });
    } catch (error) {
      console.error("Receipt analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to analyze receipt. You can still enter data manually.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const removeReceipt = () => {
    setReceiptImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      if (isEditing) {
        return await apiRequest("PUT", `/api/expenses/${expenseId}`, data);
      }
      return await apiRequest("POST", "/api/expenses", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/stats"] });
      toast({
        title: "Success",
        description: `Expense ${isEditing ? 'updated' : 'created'} successfully`,
      });
      setLocation("/expenses");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to ${isEditing ? 'update' : 'create'} expense`,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      ...formData,
      categoryId: formData.categoryId || null,
      merchant: formData.merchant || null,
      notes: formData.notes || null,
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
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

      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-3xl px-6 py-8">
          <Link href="/expenses">
            <Button variant="ghost" className="mb-6" data-testid="button-back">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Expenses
            </Button>
          </Link>

          <Card className="p-8">
            <h1 className="mb-6 text-3xl font-bold" data-testid="text-form-title">
              {isEditing ? 'Edit Expense' : 'Add New Expense'}
            </h1>

            {!isEditing && (
              <Card className="mb-8 border-2 border-dashed border-muted-foreground/25 bg-muted/50 p-6">
                <h2 className="mb-4 text-lg font-semibold" data-testid="text-scan-receipt">
                  Scan Receipt
                </h2>
                <p className="mb-4 text-sm text-muted-foreground">
                  Take a photo or upload a receipt to auto-fill the expense details
                </p>
                
                <div className="flex flex-wrap gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={startCamera}
                    disabled={isAnalyzing}
                    data-testid="button-camera"
                  >
                    <Camera className="mr-2 h-4 w-4" />
                    Take Photo
                  </Button>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isAnalyzing}
                    data-testid="button-upload"
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Upload File
                  </Button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                    data-testid="input-file"
                  />
                </div>

                {receiptImage && (
                  <div className="mt-4">
                    <div className="relative inline-block">
                      <img
                        src={receiptImage}
                        alt="Receipt preview"
                        className="h-32 w-32 rounded-lg border object-cover"
                        data-testid="img-receipt-preview"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute -right-2 -top-2 h-6 w-6 rounded-full"
                        onClick={removeReceipt}
                        disabled={isAnalyzing}
                        data-testid="button-remove-receipt"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                )}

                {isAnalyzing && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    <span data-testid="text-analyzing">Analyzing receipt...</span>
                  </div>
                )}
              </Card>
            )}

            <Dialog open={showCameraModal} onOpenChange={(open) => !open && stopCamera()}>
              <DialogContent className="max-w-2xl" data-testid="dialog-camera">
                <DialogHeader>
                  <DialogTitle>Capture Receipt</DialogTitle>
                  <DialogDescription>
                    Position the receipt in the camera view and click capture
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full rounded-lg bg-black"
                    data-testid="video-camera"
                  />
                  <canvas ref={canvasRef} className="hidden" />
                  <div className="flex gap-3">
                    <Button
                      onClick={capturePhoto}
                      className="flex-1"
                      data-testid="button-capture"
                    >
                      <Camera className="mr-2 h-4 w-4" />
                      Capture Photo
                    </Button>
                    <Button
                      variant="outline"
                      onClick={stopCamera}
                      data-testid="button-cancel-camera"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="description">Description *</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="e.g., Team lunch"
                  required
                  data-testid="input-description"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <Label htmlFor="amount">Amount *</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="0.00"
                    required
                    data-testid="input-amount"
                  />
                </div>

                <div>
                  <Label htmlFor="currency">Currency</Label>
                  <Select
                    value={formData.currency}
                    onValueChange={(value) => setFormData({ ...formData, currency: value })}
                  >
                    <SelectTrigger id="currency" data-testid="select-currency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                      <SelectItem value="CAD">CAD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.categoryId}
                  onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
                >
                  <SelectTrigger id="category" data-testid="select-category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Uncategorized</SelectItem>
                    {categories.map((category: Category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <Label htmlFor="merchant">Merchant</Label>
                  <Input
                    id="merchant"
                    value={formData.merchant}
                    onChange={(e) => setFormData({ ...formData, merchant: e.target.value })}
                    placeholder="e.g., Starbucks"
                    data-testid="input-merchant"
                  />
                </div>

                <div>
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    data-testid="input-date"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Add any additional details..."
                  rows={4}
                  data-testid="textarea-notes"
                />
              </div>

              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger id="status" data-testid="select-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="flex-1"
                  data-testid="button-submit"
                >
                  {createMutation.isPending 
                    ? (isEditing ? 'Updating...' : 'Creating...') 
                    : (isEditing ? 'Update Expense' : 'Create Expense')}
                </Button>
                <Link href="/expenses">
                  <Button type="button" variant="outline" data-testid="button-cancel">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
}
