'use client'

import Link from 'next/link'
import { GitCommitHorizontal, Users, Bot, Package, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface PathCardProps {
  icon: React.ReactNode
  headline: string
  description: string
  href: string
}

function PathCard({ icon, headline, description, href }: PathCardProps) {
  return (
    <Link href={href} className="w-full text-left">
      <Card className="h-full p-8 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 hover:border-blue-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
        <div className="mb-4 text-blue-500 group-hover:text-blue-600 transition-colors duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3 font-display">{headline}</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>
        <ChevronRight size={16} className="text-gray-400 group-hover:text-blue-600 transition-colors duration-300 opacity-0 group-hover:opacity-100" />
      </Card>
    </Link>
  )
}

export function StartBuilding() {
  const paths = [
    {
      icon: <GitCommitHorizontal size={48} />,
      headline: 'Sign My Commits',
      description: 'Enable signing on your laptop in 2 minutes',
      href: '/docs/sign-commits',
    },
    {
      icon: <Users size={48} />,
      headline: 'Manage Team Identities',
      description: 'Get your team verifiable credentials in 3 minutes',
      href: '/docs/team-identities',
    },
    {
      icon: <Bot size={48} />,
      headline: 'Build Agents',
      description: 'Give agents cryptographic identity in 4 minutes',
      href: '/docs/build-agents',
    },
    {
      icon: <Package size={48} />,
      headline: 'Prove Provenance',
      description: 'Add supply chain verification in 5 minutes',
      href: '/docs/prove-provenance',
    },
  ]

  return (
    <section className="w-full bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 mb-4 leading-tight">
            Get Started in 5 Minutes
          </h2>
          <p className="text-lg md:text-xl text-gray-600 font-normal">
            Choose your path. We'll walk you through it.
          </p>
        </div>

        {/* Path Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {paths.map((path, index) => (
            <PathCard
              key={index}
              icon={path.icon}
              headline={path.headline}
              description={path.description}
              href={path.href}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
