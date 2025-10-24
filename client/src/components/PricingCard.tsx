import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: number;
  period?: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText?: string;
}

export default function PricingCard({ 
  name, 
  price, 
  period = "month",
  description, 
  features, 
  popular = false,
  ctaText = "Get Started"
}: PricingCardProps) {
  return (
    <div 
      className={`relative rounded-2xl border bg-card p-8 ${popular ? 'scale-105 shadow-xl' : ''}`}
      data-testid={`card-pricing-${name.toLowerCase()}`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2" data-testid="badge-popular">
          <span className="rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
            Most Popular
          </span>
        </div>
      )}
      
      <div className="mb-6">
        <h3 className="mb-2 text-2xl font-bold" data-testid="text-plan-name">{name}</h3>
        <p className="text-sm text-muted-foreground" data-testid="text-plan-description">{description}</p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-bold" data-testid="text-plan-price">${price}</span>
          <span className="text-muted-foreground">/ {period}</span>
        </div>
      </div>

      <Button 
        className="mb-8 w-full" 
        variant={popular ? "default" : "outline"}
        data-testid="button-plan-cta"
        onClick={() => console.log(`${name} plan selected`)}
      >
        {ctaText}
      </Button>

      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3" data-testid={`list-feature-${index}`}>
            <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
            <span className="text-base leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
