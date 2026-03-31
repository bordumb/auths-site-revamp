'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet } from '@/components/ui/sheet'

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: 'One Identity', href: '/' },
    { label: 'Multidevice', href: '#multidevice' },
    { label: 'Multiagent', href: '#agents' },
    { label: 'Supply Chain', href: '#supply-chain' },
    { label: 'Compare', href: '#compare' },
  ]

  const handleNavClick = () => {
    setMobileMenuOpen(false)
  }

  return (
    <>
      <nav className="sticky top-0 z-[100] border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-8">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold font-display text-black hover:text-blue-600 transition-colors">
              Auths
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden flex-1 justify-center gap-12 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-900 transition-colors duration-200 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              variant="default"
              size="default"
              className="bg-primary-blue text-white hover:bg-blue-600 transition-all"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Open menu"
          >
            <Menu size={24} className="text-gray-900" />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <Sheet
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
        className="md:hidden"
      >
        <div className="flex h-full flex-col bg-dark-bg p-6">
          {/* Close Button */}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute right-6 top-6 p-2"
            aria-label="Close menu"
          >
            <X size={24} className="text-white" />
          </button>

          {/* Mobile Nav Links */}
          <div className="mt-16 flex flex-1 flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="text-lg font-medium text-white transition-colors duration-200 hover:text-accent-cyan"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile CTA */}
          <Button
            variant="default"
            className="w-full bg-primary-blue text-white"
            onClick={handleNavClick}
          >
            Get Started
          </Button>
        </div>
      </Sheet>
    </>
  )
}
