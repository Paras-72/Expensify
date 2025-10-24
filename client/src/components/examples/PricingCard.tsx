import PricingCard from '../PricingCard'

export default function PricingCardExample() {
  return (
    <div className="p-8">
      <PricingCard 
        name="Professional"
        price={10}
        description="For growing teams"
        features={[
          "Up to 50 team members",
          "Unlimited expenses",
          "Advanced analytics",
          "Priority support"
        ]}
        popular={true}
      />
    </div>
  )
}
