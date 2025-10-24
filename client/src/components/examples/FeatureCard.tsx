import FeatureCard from '../FeatureCard'
import { Receipt } from 'lucide-react'

export default function FeatureCardExample() {
  return (
    <div className="p-8">
      <FeatureCard 
        icon={Receipt}
        title="Smart Receipt Scanning"
        description="Automatically capture and categorize receipts with AI-powered OCR technology"
      />
    </div>
  )
}
