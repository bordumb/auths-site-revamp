import { Button } from '@/components/ui/button'
import { ArrowUpRight } from 'lucide-react'

export function FinalCTA() {
  return (
    <section className="w-full bg-gradient-to-br from-dark-bg to-dark-navy py-24 md:py-40">
      <div className="mx-auto max-w-3xl px-6 md:px-8 text-center">
        {/* Headline */}
        <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-6 md:mb-8 leading-tight">
          Ready to Control Your Identity?
        </h2>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-300 font-normal leading-relaxed mb-12 md:mb-16">
          Join developers building the next generation of decentralized identity. Start for free, no credit card required.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
          <Button
            variant="default"
            size="lg"
            className="w-full md:w-auto bg-primary-blue text-white hover:bg-blue-600 transition-all h-14 md:h-16 px-8 md:px-12 text-base md:text-lg"
          >
            Start Building
            <ArrowUpRight size={18} className="ml-2" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full md:w-auto border-gray-600 text-white hover:bg-gray-900/50 transition-all h-14 md:h-16 px-8 md:px-12 text-base md:text-lg"
          >
            View Documentation
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 md:mt-20 pt-12 md:pt-16 border-t border-gray-700">
          <p className="text-sm text-gray-400 mb-4">Trusted by developers at</p>
          <div className="flex items-center justify-center gap-8 md:gap-12 flex-wrap">
            <p className="text-gray-500 text-sm">Open Source</p>
            <p className="text-gray-500 text-sm">No Vendor Lock-In</p>
            <p className="text-gray-500 text-sm">Community Driven</p>
          </div>
        </div>
      </div>
    </section>
  )
}
