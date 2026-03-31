'use client'

import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { ProblemStatement } from '@/components/ProblemStatement'
import { MultideviceSection } from '@/components/MultideviceSection'
import { AgentIdentity } from '@/components/AgentIdentity'
import { PositioningCallout } from '@/components/PositioningCallout'
import { SupplyChain } from '@/components/SupplyChain'
import { CompetitiveTable } from '@/components/CompetitiveTable'
import { Architecture } from '@/components/Architecture'
import { StartBuilding } from '@/components/StartBuilding'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <ProblemStatement />
      <MultideviceSection />
      <AgentIdentity />
      <PositioningCallout />
      <SupplyChain />
      <CompetitiveTable />
      <Architecture />
      <StartBuilding />
      <Footer />
    </main>
  )
}
