import { AlertCircle, Lock, WifiOff } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface PainPointCardProps {
  icon: React.ReactNode
  headline: string
}

function PainPointCard({ icon, headline }: PainPointCardProps) {
  return (
    <Card className="h-full flex flex-col items-center justify-center p-8 md:p-10 bg-white border border-gray-200 hover:border-primary-blue hover:shadow-lg hover:-translate-y-1 transition-all duration-400 cursor-default">
      <div className="mb-6 text-gray-900">
        {icon}
      </div>
      <h3 className="text-xl md:text-2xl font-semibold font-display text-black text-center">
        {headline}
      </h3>
    </Card>
  )
}

export function ProblemStatement() {
  const painPoints = [
    {
      icon: <AlertCircle size={48} className="text-red-500" />,
      headline: 'Credentials Compromised',
    },
    {
      icon: <Lock size={48} className="text-orange-500" />,
      headline: 'No Audit Trail',
    },
    {
      icon: <WifiOff size={48} className="text-red-600" />,
      headline: 'Identity Scattered',
    },
  ]

  return (
    <section id="problem-statement" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <h2 className="text-center text-4xl md:text-5xl font-bold font-display text-black mb-12 md:mb-16 leading-tight">
          Every Day, Developers Lose Control
        </h2>

        {/* Pain Point Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <PainPointCard
              key={index}
              icon={point.icon}
              headline={point.headline}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
