import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="group rounded-2xl border bg-card p-8 transition-shadow hover:shadow-lg" data-testid={`card-feature-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-3 text-2xl font-semibold" data-testid="text-feature-title">{title}</h3>
      <p className="text-lg leading-relaxed text-muted-foreground" data-testid="text-feature-description">
        {description}
      </p>
    </div>
  );
}
