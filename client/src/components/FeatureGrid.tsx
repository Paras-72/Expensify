import FeatureCard from "./FeatureCard";
import { Receipt, BarChart3, FileText, Zap, Users, Shield } from "lucide-react";

export default function FeatureGrid() {
  const features = [
    {
      icon: Receipt,
      title: "Smart Receipt Scanning",
      description: "Automatically capture and categorize receipts with AI-powered OCR technology. No more manual data entry."
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Track spending patterns with beautiful dashboards and insights. Make data-driven financial decisions."
    },
    {
      icon: FileText,
      title: "Expense & Invoicing",
      description: "Manage all your expenses and invoices in one place. Streamline your accounting workflow."
    },
    {
      icon: Zap,
      title: "Quick Approvals",
      description: "Fast approval workflows that keep your team moving. Get expenses approved in seconds, not days."
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Share expenses across teams with granular permissions. Perfect for growing businesses."
    },
    {
      icon: Shield,
      title: "Bank-level Security",
      description: "Your financial data is protected with enterprise-grade encryption and security standards."
    }
  ];

  return (
    <section id="features" className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl" data-testid="text-features-title">
            Everything you need to manage expenses
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground" data-testid="text-features-subtitle">
            Powerful features designed to save time and reduce errors in your expense management workflow.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
