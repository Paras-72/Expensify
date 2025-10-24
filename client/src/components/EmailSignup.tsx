import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    toast({
      title: "Success!",
      description: "You've been added to our waitlist. We'll be in touch soon!",
    });
    setEmail("");
  };

  return (
    <section className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5 p-12 text-center md:p-16">
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl" data-testid="text-signup-title">
            Ready to get started?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground" data-testid="text-signup-subtitle">
            Join thousands of businesses already managing their expenses smarter with Spendifique.
          </p>

          <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
            <Input 
              type="email" 
              placeholder="Enter your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 flex-1 rounded-full px-6 text-base"
              data-testid="input-email"
            />
            <Button 
              type="submit"
              size="lg"
              className="h-12 rounded-full px-8"
              data-testid="button-signup"
            >
              Get Started
            </Button>
          </form>

          <p className="mt-6 text-sm text-muted-foreground" data-testid="text-signup-trust">
            Free 14-day trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
