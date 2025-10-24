import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeatureGrid from "@/components/FeatureGrid";
import FeatureShowcase from "@/components/FeatureShowcase";
import PricingSection from "@/components/PricingSection";
import EmailSignup from "@/components/EmailSignup";
import Footer from "@/components/Footer";

import receiptImage from '@assets/generated_images/Receipt_scanning_mobile_app_25e10225.png';
import analyticsImage from '@assets/generated_images/Analytics_dashboard_with_charts_417e0844.png';
import mobileImage from '@assets/generated_images/Mobile_expense_tracking_view_3f0589fc.png';
import integrationImage from '@assets/generated_images/Integration_panel_dashboard_fd06450f.png';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <FeatureGrid />
      
      <FeatureShowcase 
        title="Capture Receipts in Seconds"
        description="Simply snap a photo of your receipt and let our AI do the rest. Automatic data extraction, categorization, and expense creation saves hours of manual work."
        features={[
          "AI-powered OCR for instant receipt scanning",
          "Automatic categorization and intelligent tagging",
          "Multi-currency support with real-time conversion",
          "Cloud storage with unlimited receipt history"
        ]}
        imageSrc={receiptImage}
        imageAlt="Receipt scanning mobile interface"
        imagePosition="left"
      />

      <FeatureShowcase 
        title="Real-Time Analytics Dashboard"
        description="Make informed decisions with comprehensive expense analytics. Track spending patterns, identify cost-saving opportunities, and generate custom reports instantly."
        features={[
          "Interactive charts and visual spending breakdowns",
          "Custom date ranges and comparison views",
          "Category-wise expense tracking and trends",
          "Export reports in multiple formats (PDF, CSV, Excel)"
        ]}
        imageSrc={analyticsImage}
        imageAlt="Analytics dashboard with charts"
        imagePosition="right"
      />

      <FeatureShowcase 
        title="Manage On The Go"
        description="Access all your expense data from anywhere with our mobile app. Submit expenses, approve requests, and stay on top of your finances while traveling."
        features={[
          "Native iOS and Android apps",
          "Offline mode for expense submission",
          "Push notifications for approvals and updates",
          "Sync seamlessly across all devices"
        ]}
        imageSrc={mobileImage}
        imageAlt="Mobile expense tracking view"
        imagePosition="left"
      />

      <FeatureShowcase 
        title="Seamless Integrations"
        description="Connect Spendifique with your favorite accounting and business tools. Our integrations ensure your financial data flows smoothly across your entire tech stack."
        features={[
          "Direct integration with QuickBooks, Xero, and Sage",
          "Sync with Slack, Microsoft Teams for notifications",
          "API access for custom integrations",
          "Automatic data synchronization in real-time"
        ]}
        imageSrc={integrationImage}
        imageAlt="Integration panel dashboard"
        imagePosition="right"
      />

      <PricingSection />
      <EmailSignup />
      <Footer />
    </div>
  );
}
