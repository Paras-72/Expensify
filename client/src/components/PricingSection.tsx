import PricingCard from "./PricingCard";

export default function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: 0,
      description: "Perfect for individuals",
      features: [
        "Up to 5 expenses per month",
        "Basic receipt scanning",
        "Mobile app access",
        "Email support"
      ]
    },
    {
      name: "Professional",
      price: 10,
      description: "For growing teams",
      features: [
        "Up to 50 team members",
        "Unlimited expenses",
        "Advanced analytics",
        "Automated workflows",
        "Priority support",
        "Custom integrations"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: 20,
      description: "For large organizations",
      features: [
        "Unlimited team members",
        "Unlimited expenses",
        "Advanced analytics & reporting",
        "Dedicated account manager",
        "Custom workflows",
        "API access",
        "SSO & advanced security",
        "24/7 phone support"
      ]
    }
  ];

  return (
    <section id="pricing" className="bg-muted/30 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl" data-testid="text-pricing-title">
            Simple, transparent pricing
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground" data-testid="text-pricing-subtitle">
            Choose the perfect plan for your business. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <PricingCard 
              key={index}
              {...plan}
            />
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-muted-foreground" data-testid="text-pricing-note">
          All plans include bank-level security, mobile apps, and regular updates.
        </p>
      </div>
    </section>
  );
}
