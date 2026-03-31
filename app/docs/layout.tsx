export const metadata = {
  title: 'Documentation — Auths',
  description: 'Quick start guides for Auths identity infrastructure.',
}

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-6 md:px-8 py-12">
        {children}
      </div>
    </main>
  )
}
