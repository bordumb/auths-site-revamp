import { Laptop, Smartphone, Key, QrCode } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function MultideviceSection() {
  return (
    <div className="w-full bg-white" id="multidevice">
      {/* Section A: Your Keys, Your Control */}
      <section className="border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 md:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left: Content */}
            <div className="flex flex-col justify-center order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-bold font-display text-black mb-6 leading-tight">
                Your Keys, Your Control
              </h2>
              <p className="text-lg md:text-xl text-gray-600 font-normal leading-relaxed mb-8">
                Each device has its own key. Revoke one, the rest keep working.
              </p>
            </div>

            {/* Right: Visual */}
            <div className="flex justify-center order-1 md:order-2">
              <div className="w-full max-w-sm h-64 md:h-80 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl flex items-center justify-center border border-blue-100">
                <div className="flex items-center gap-6">
                  <Laptop size={48} className="text-blue-600" />
                  <Key size={32} className="text-gray-400" />
                  <Smartphone size={48} className="text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Seamless Onboarding */}
      <section>
        <div className="mx-auto max-w-7xl px-6 md:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left: Visual */}
            <div className="flex justify-center">
              <div className="w-full max-w-sm h-64 md:h-80 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl flex items-center justify-center border border-green-100">
                <div className="flex flex-col items-center gap-4">
                  <QrCode size={64} className="text-emerald-600" />
                  <Smartphone size={40} className="text-gray-400" />
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl md:text-5xl font-bold font-display text-black mb-6 leading-tight">
                Seamless Onboarding
              </h2>
              <p className="text-lg md:text-xl text-gray-600 font-normal leading-relaxed mb-8">
                New device? One scan. Your identity carries over.
              </p>

              {/* Shared CTA */}
              <div>
                <Button
                  variant="default"
                  size="lg"
                  className="bg-primary-blue text-white hover:bg-blue-600 transition-all h-14 md:h-16 px-8 md:px-12"
                >
                  See Device Identity in Action
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
