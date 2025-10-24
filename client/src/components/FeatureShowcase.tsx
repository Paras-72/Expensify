import { Check } from "lucide-react";

interface FeatureShowcaseProps {
  title: string;
  description: string;
  features: string[];
  imageSrc: string;
  imageAlt: string;
  imagePosition?: 'left' | 'right';
}

export default function FeatureShowcase({ 
  title, 
  description, 
  features, 
  imageSrc, 
  imageAlt,
  imagePosition = 'right' 
}: FeatureShowcaseProps) {
  const imageElement = (
    <div className="relative">
      <div className="overflow-hidden rounded-3xl shadow-2xl" data-testid="img-feature-showcase">
        <img 
          src={imageSrc} 
          alt={imageAlt}
          className="h-auto w-full"
        />
      </div>
    </div>
  );

  const contentElement = (
    <div className="flex flex-col justify-center">
      <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl" data-testid="text-showcase-title">
        {title}
      </h2>
      <p className="mb-8 text-lg leading-relaxed text-muted-foreground" data-testid="text-showcase-description">
        {description}
      </p>
      <ul className="space-y-4">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3" data-testid={`list-feature-${index}`}>
            <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Check className="h-3 w-3 text-primary" />
            </div>
            <span className="text-base leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className={`grid gap-12 lg:grid-cols-2 lg:gap-16 ${imagePosition === 'left' ? 'lg:grid-flow-dense' : ''}`}>
          {imagePosition === 'left' ? (
            <>
              <div className="lg:col-start-1">{imageElement}</div>
              <div className="lg:col-start-2">{contentElement}</div>
            </>
          ) : (
            <>
              {contentElement}
              {imageElement}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
