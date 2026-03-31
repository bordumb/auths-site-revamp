'use client'

import { ShieldCheck, Link, History, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { VerifyDemo } from '@/components/VerifyDemo'

interface FeatureCardProps {
  icon: React.ReactNode
  headline: string
  description: string
}

function FeatureCard({ icon, headline, description }: FeatureCardProps) {
  return (
    <Card className="p-8 md:p-10 bg-blue-50 border border-blue-200 hover:border-blue-300 hover:bg-blue-100 transition-all duration-300">
      <div className="mb-4 text-blue-500">
        {icon}
      </div>
      <h3 className="text-xl font-semibold font-display text-gray-900 mb-3">
        {headline}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    </Card>
  )
}

export function SupplyChain() {
  const featureCards = [
    {
      icon: <ShieldCheck size={32} />,
      headline: 'Cryptographically Signed',
      description: 'Every artifact verified with signatures you control—no central authority.',
    },
    {
      icon: <Link size={32} />,
      headline: 'Unbroken Chain',
      description: 'Complete provenance from source to deployment, stored in Git.',
    },
    {
      icon: <History size={32} />,
      headline: 'Audit Forever',
      description: 'Immutable records accessible offline. No vendor lock-in.',
    },
  ]

  return (
    <section id="supply-chain" className="w-full bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-black mb-4 leading-tight">
            Prove Where Code Comes From
          </h2>
          <p className="text-lg md:text-xl text-gray-600 font-normal">
            Every artifact signed, verified, and auditable. No central provider needed.
          </p>
        </div>

        {/* Interactive Demo */}
        <div className="mb-16">
          <VerifyDemo />
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featureCards.map((card, index) => (
            <FeatureCard
              key={index}
              icon={card.icon}
              headline={card.headline}
              description={card.description}
            />
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Button
            variant="default"
            size="lg"
            className="bg-blue-600 text-white hover:bg-blue-700 transition-all h-14 md:h-16 px-8 md:px-12 text-base md:text-lg"
          >
            Explore Supply Chain Verification
            <ChevronRight size={20} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
