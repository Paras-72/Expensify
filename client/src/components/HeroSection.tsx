import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import heroImage from '@assets/generated_images/Expense_dashboard_hero_mockup_ac3c4149.png';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl" data-testid="text-hero-title">
            Next-Generation <span className="text-primary">Expense</span> Management
          </h1>
          <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl" data-testid="text-hero-subtitle">
            Transform how your team manages expenses with real-time insights, automated workflows, and seamless integrations. Built for modern businesses.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="min-h-12 px-8 text-base" 
              data-testid="button-hero-getstarted"
              onClick={() => console.log('Get Started clicked')}
            >
              Get Started Free
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="min-h-12 gap-2 px-8 text-base backdrop-blur-sm" 
              data-testid="button-hero-demo"
              onClick={() => console.log('Watch Demo clicked')}
            >
              <Play className="h-4 w-4" />
              Watch Demo
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground" data-testid="text-hero-trust">
            Join 10,000+ teams managing expenses smarter
          </p>
        </div>

        <div className="mt-16 md:mt-24">
          <div className="relative mx-auto max-w-5xl">
            <div className="overflow-hidden rounded-2xl shadow-2xl" data-testid="img-hero-dashboard">
              <img 
                src={heroImage} 
                alt="Spendifique Dashboard Interface" 
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
