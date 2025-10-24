import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="#" className="text-2xl font-bold text-primary" data-testid="link-logo">
              Spendifique
            </a>
            <div className="hidden items-center gap-8 md:flex">
              <a href="#features" className="text-base font-medium text-foreground hover-elevate rounded-md px-3 py-2" data-testid="link-features">
                Features
              </a>
              <a href="#pricing" className="text-base font-medium text-foreground hover-elevate rounded-md px-3 py-2" data-testid="link-pricing">
                Pricing
              </a>
              <a href="#about" className="text-base font-medium text-foreground hover-elevate rounded-md px-3 py-2" data-testid="link-about">
                About
              </a>
            </div>
          </div>
          
          <div className="hidden items-center gap-4 md:flex">
            <Button variant="ghost" data-testid="button-signin">Sign In</Button>
            <Button variant="default" data-testid="button-getstarted">Get Started</Button>
          </div>

          <Button 
            size="icon" 
            variant="ghost" 
            className="md:hidden" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t py-4 md:hidden" data-testid="mobile-menu">
            <div className="flex flex-col gap-2">
              <a href="#features" className="rounded-md px-3 py-2 text-base font-medium hover-elevate" data-testid="link-features-mobile">
                Features
              </a>
              <a href="#pricing" className="rounded-md px-3 py-2 text-base font-medium hover-elevate" data-testid="link-pricing-mobile">
                Pricing
              </a>
              <a href="#about" className="rounded-md px-3 py-2 text-base font-medium hover-elevate" data-testid="link-about-mobile">
                About
              </a>
              <div className="mt-4 flex flex-col gap-2">
                <Button variant="ghost" className="w-full" data-testid="button-signin-mobile">Sign In</Button>
                <Button variant="default" className="w-full" data-testid="button-getstarted-mobile">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
