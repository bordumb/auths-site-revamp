export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-gray-50 border-t border-gray-200 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12 md:mb-16">
          {/* Brand Column */}
          <div className="flex flex-col">
            <h3 className="text-gray-900 font-bold text-lg mb-4 font-display">Auths</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Decentralized identity infrastructure for developers. Open source, no vendor lock-in.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://github.com" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">
                GitHub
              </a>
              <span className="text-gray-400">·</span>
              <a href="https://twitter.com" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">
                Twitter
              </a>
            </div>
          </div>

          {/* Product Column */}
          <div className="flex flex-col">
            <h4 className="text-gray-900 font-semibold text-sm mb-4 uppercase tracking-wide">Product</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">Features</a></li>
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">Pricing</a></li>
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">Documentation</a></li>
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">GitHub</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="flex flex-col">
            <h4 className="text-gray-900 font-semibold text-sm mb-4 uppercase tracking-wide">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">About</a></li>
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">Blog</a></li>
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">Jobs</a></li>
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="flex flex-col">
            <h4 className="text-gray-900 font-semibold text-sm mb-4 uppercase tracking-wide">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">Privacy</a></li>
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">Terms</a></li>
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">License</a></li>
              <li><a href="#" className="text-gray-700 hover:text-gray-900 transition-colors text-sm">Security</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © {currentYear} Auths. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm">
            Built with <span className="text-accent-cyan">cryptography</span> and <span className="text-blue-500">Git</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
