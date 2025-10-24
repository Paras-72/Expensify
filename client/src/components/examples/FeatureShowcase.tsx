import FeatureShowcase from '../FeatureShowcase'
import receiptImage from '@assets/generated_images/Receipt_scanning_mobile_app_25e10225.png'

export default function FeatureShowcaseExample() {
  return (
    <div className="bg-background">
      <FeatureShowcase 
        title="Capture Receipts in Seconds"
        description="Simply snap a photo of your receipt and let our AI do the rest. Automatic data extraction, categorization, and expense creation."
        features={[
          "AI-powered OCR for instant receipt scanning",
          "Automatic categorization and tagging",
          "Multi-currency support with real-time conversion"
        ]}
        imageSrc={receiptImage}
        imageAlt="Receipt scanning interface"
        imagePosition="right"
      />
    </div>
  )
}
