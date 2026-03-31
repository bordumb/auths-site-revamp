import Link from 'next/link'

export const metadata = {
  title: 'Prove Provenance — Auths Docs',
  description: 'Add supply chain verification in 5 minutes.',
}

export default function ProveProvenancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold font-display text-gray-900 mb-4">Prove Provenance</h1>
        <p className="text-lg text-gray-700">Add supply chain verification in 5 minutes.</p>
        <p className="text-gray-700 mt-2">Make your release artifacts verifiable. Anyone can cryptographically confirm they came from you—no central authority needed.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">1. Build your artifact</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`# Build your project
cargo build --release

# Create tarball
tar czf myapp-v1.0.0.tar.gz target/release/myapp`}</code>
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">2. Sign the artifact</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths sign myapp-v1.0.0.tar.gz</code>
        </pre>
        <p className="text-gray-700">This creates <code className="bg-gray-100 text-gray-900 px-2 py-1 rounded font-mono text-sm">myapp-v1.0.0.tar.gz.auths.json</code> containing:</p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Your public key</li>
          <li>A cryptographic signature of the artifact</li>
          <li>The artifact's SHA-256 hash</li>
          <li>Timestamp</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">3. Optionally commit attestation to repo</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`git add myapp-v1.0.0.tar.gz.auths.json
git commit -m "chore: add attestation for v1.0.0"
git push`}</code>
        </pre>
        <p className="text-gray-700">This makes the attestation part of your git history—immutable and auditable.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">4. Create GitHub Release</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`gh release create v1.0.0 \\
  myapp-v1.0.0.tar.gz \\
  myapp-v1.0.0.tar.gz.auths.json`}</code>
        </pre>
        <p className="text-gray-700">Upload both the artifact and its attestation as release assets.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">5. Verify from the command line</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`# Download attestation
curl -O https://github.com/your-org/your-repo/releases/download/v1.0.0/myapp-v1.0.0.tar.gz.auths.json

# Verify
auths verify myapp-v1.0.0.tar.gz.auths.json`}</code>
        </pre>
        <p className="text-gray-700 mt-4">Result:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`{
  "valid": true,
  "issuer": "did:keri:E8jsh...",
  "timestamp": "2026-03-30T12:00:00Z",
  "artifact": "myapp-v1.0.0.tar.gz"
}`}</code>
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">6. Verify in the browser</h2>
        <p className="text-gray-700">Anyone can verify your release using the <code className="bg-gray-100 text-gray-900 px-2 py-1 rounded font-mono text-sm">&lt;auths-verify&gt;</code> widget. Add this to your README:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>&lt;auths-verify repo="your-org/your-repo"&gt;&lt;/auths-verify&gt;</code>
        </pre>
        <p className="text-gray-700 mt-4">It automatically fetches the attestation from your latest release and verifies it cryptographically in the browser.</p>
      </section>

      <section className="space-y-4 border-t border-gray-200 pt-8">
        <h2 className="text-3xl font-bold font-display text-gray-900">Automate with CI/CD</h2>
        <p className="text-gray-700">Add signing to your release pipeline:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`name: Release

on:
  push:
    tags: ['v*']

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install Auths
        run: cargo install auths-cli

      - name: Build
        run: cargo build --release

      - name: Create tarball
        run: tar czf myapp-\${GITHUB_REF#refs/tags/}.tar.gz target/release/myapp

      - name: Sign artifact
        run: |
          auths init --profile ci --non-interactive
          auths sign myapp-\${GITHUB_REF#refs/tags/}.tar.gz

      - name: Create release
        run: |
          gh release create \${GITHUB_REF#refs/tags/} \\
            myapp-\${GITHUB_REF#refs/tags/}.tar.gz \\
            myapp-\${GITHUB_REF#refs/tags/}.tar.gz.auths.json
        env:
          GH_TOKEN: \${{ github.token }}`}</code>
        </pre>
      </section>

      <section className="space-y-4 border-t border-gray-200 pt-8">
        <h2 className="text-3xl font-bold font-display text-gray-900">Next steps</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><Link href="/docs/build-agents" className="text-primary-blue hover:underline">Build Agents</Link> — Automate signing in CI/CD</li>
          <li><Link href="/docs/sign-commits" className="text-primary-blue hover:underline">Sign My Commits</Link> — Start with manual signing</li>
          <li><Link href="/docs/team-identities" className="text-primary-blue hover:underline">Manage Team Identities</Link> — Involve your team</li>
        </ul>
      </section>
    </div>
  )
}
