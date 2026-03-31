'use client'

import { ChevronRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="w-full bg-gradient-to-br from-white via-white to-gray-50">
      <div className="mx-auto max-w-7xl">
        <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-6 py-12 md:flex-row md:gap-16 md:px-8">
          {/* Content - Left side on desktop, top on mobile */}
          <div className="flex flex-1 flex-col justify-center">
            {/* Main Headline */}
            <h1 className="mb-4 text-4xl font-bold leading-[1.1] text-black md:mb-6 md:text-6xl font-display">
              One Identity. Everywhere.
            </h1>

            {/* Subheading */}
            <p className="mb-8 text-base leading-relaxed text-gray-600 md:mb-10 md:text-xl">
              From your laptop to your cloud to your agent. Sign once. Prove everywhere. No central provider.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 md:flex-row md:gap-4">
              <button
                onClick={() => document.getElementById('problem-statement')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center px-6 py-3 h-12 md:h-14 bg-primary-blue text-white rounded-lg font-medium hover:bg-blue-600 transition-all duration-300"
              >
                Explore One Identity
                <ChevronRight size={18} className="ml-2" />
              </button>
              <button
                onClick={() => document.getElementById('supply-chain')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center px-6 py-3 h-12 md:h-14 border border-gray-300 text-gray-900 rounded-lg font-medium hover:bg-gray-50 transition-all duration-300"
              >
                Learn More
              </button>
            </div>

            {/* Trust Indicator (optional) */}
            <div className="mt-12 flex items-center gap-4 md:mt-16">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-xs font-bold text-blue-600">V1</span>
              </div>
              <div className="text-sm text-gray-600">
                <p className="font-medium text-gray-900">Built for developers</p>
                <p className="text-gray-500">Open source identity infrastructure</p>
              </div>
            </div>
          </div>

          {/* Visual Background - Right side on desktop, bottom on mobile */}
          <div className="relative flex-1 mt-12 md:mt-0">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-radial from-blue-100/40 to-transparent rounded-3xl blur-3xl" />

            {/* Hero visual placeholder - will be replaced with actual image/animation */}
            <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center border border-blue-100">
              {/* Placeholder content - laptop/phone/cloud visual */}
              <div className="text-center px-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 mb-4">
                  <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-600 font-medium">Decentralized identity verified everywhere</p>
                <p className="text-gray-400 text-sm mt-2">Git-native, zero vendor lock-in</p>
              </div>
            </div>

            {/* Accent elements */}
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-accent-cyan opacity-60" />
            <div className="absolute bottom-8 left-4 w-3 h-3 rounded-full bg-blue-400 opacity-40" />
          </div>
        </div>
      </div>
    </section>
  )
}
