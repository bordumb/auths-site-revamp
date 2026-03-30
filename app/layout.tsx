import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Auths — One Identity. Everywhere.',
  description: 'Decentralized identity infrastructure for developers. Works offline. No vendor lock-in.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  authors: [{ name: 'Auths' }],
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black dark:bg-dark-bg dark:text-white">
        {children}
      </body>
    </html>
  )
}
