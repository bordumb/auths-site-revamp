import { CircleX, CircleCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ComparisonBulletProps {
  icon: React.ReactNode
  text: string
}

function ComparisonBullet({ icon, text }: ComparisonBulletProps) {
  return (
    <div className="flex items-start gap-3">
      {icon}
      <p className="text-gray-700 text-sm leading-relaxed">{text}</p>
    </div>
  )
}

export function PositioningCallout() {
  return (
    <section className="w-full bg-white py-20 md:py-32">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        {/* Headline & Subheading */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-black mb-4 leading-tight">
            The Incumbents Are Catching Up. They're Not There Yet.
          </h2>
          <p className="text-lg md:text-xl text-gray-600 font-normal leading-relaxed">
            Okta and Auth0 now offer agent identity. But there's a fundamental difference between issuing a token for an agent and giving an agent a real cryptographic identity.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Left: Token-Based */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 md:p-8">
            <h3 className="text-gray-900 font-semibold text-lg mb-6 font-display">
              Token-Based Agent Identity
            </h3>
            <div className="space-y-4">
              <ComparisonBullet
                icon={<CircleX size={20} className="text-red-500 flex-shrink-0 mt-0.5" />}
                text="Token unverifiable offline"
              />
              <ComparisonBullet
                icon={<CircleX size={20} className="text-red-500 flex-shrink-0 mt-0.5" />}
                text="Revocation requires server roundtrip"
              />
            </div>
          </div>

          {/* Right: Cryptographic */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 md:p-8">
            <h3 className="text-gray-900 font-semibold text-lg mb-6 font-display">
              Cryptographic Agent Identity
            </h3>
            <div className="space-y-4">
              <ComparisonBullet
                icon={<CircleCheck size={20} className="text-emerald-500 flex-shrink-0 mt-0.5" />}
                text="WASM verifier runs locally, no network needed"
              />
              <ComparisonBullet
                icon={<CircleCheck size={20} className="text-emerald-500 flex-shrink-0 mt-0.5" />}
                text="Revocation is a signed event, verifiable everywhere"
              />
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Button
            variant="outline"
            size="lg"
            className="border-gray-300 text-gray-900 hover:bg-gray-50 transition-all h-14 md:h-16 px-8 md:px-12"
          >
            Full Architecture Comparison
          </Button>
        </div>
      </div>
    </section>
  )
}
