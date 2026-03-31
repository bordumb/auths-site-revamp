import { User, Bot, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function AgentIdentity() {
  return (
    <section id="agents" className="w-full bg-gray-50 py-20 md:py-32">
      <div className="mx-auto max-w-2xl px-6 md:px-8">
        {/* Centered Headline */}
        <h2 className="text-4xl md:text-5xl font-bold font-display text-black text-center mb-12 md:mb-16 leading-tight">
          Agents With Real Identity
        </h2>

        {/* Icon Row Visual */}
        <div className="flex items-center justify-center gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="flex flex-col items-center">
            <User size={48} className="text-blue-600 mb-2" />
            <p className="text-xs text-gray-600">Developer</p>
          </div>
          <div className="h-1 flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full" />
          <div className="flex flex-col items-center">
            <Bot size={48} className="text-cyan-600 mb-2" />
            <p className="text-xs text-gray-600">Agent</p>
          </div>
          <div className="h-1 flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full" />
          <div className="flex flex-col items-center">
            <Package size={48} className="text-blue-600 mb-2" />
            <p className="text-xs text-gray-600">Artifact</p>
          </div>
        </div>

        {/* Benefit Line */}
        <p className="text-lg md:text-xl text-gray-600 font-normal text-center mb-10 md:mb-12 leading-relaxed">
          Delegate real cryptographic identity to your agents. Revoke any time.
        </p>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Button
            variant="default"
            size="lg"
            className="bg-primary-blue text-white hover:bg-blue-600 transition-all h-14 md:h-16 px-8 md:px-12"
          >
            Build an Agent System
          </Button>
        </div>
      </div>
    </section>
  )
}
