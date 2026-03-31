import Link from 'next/link'

export const metadata = {
  title: 'Sign My Commits — Auths Docs',
  description: 'Cryptographically sign your commits in 2 minutes.',
}

export default function SignCommitsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold font-display text-gray-900 mb-4">Sign My Commits</h1>
        <p className="text-lg text-gray-700">Cryptographically sign your commits in 2 minutes.</p>
        <p className="text-gray-700 mt-2">Your commits are immutable. Anyone can verify they came from you—no central authority needed.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">1. Install the CLI</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`# macOS (Homebrew)
brew install auths-dev/tap/auths

# Or build from source (requires Rust)
cargo install auths-cli`}</code>
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">2. Initialize your identity</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths init</code>
        </pre>
        <p className="text-gray-700">This runs an interactive wizard that:</p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Creates a keypair for your identity</li>
          <li>Stores it securely in <code className="bg-gray-100 text-gray-900 px-2 py-1 rounded font-mono text-sm">~/.auths</code></li>
          <li>Registers your identity with the Auths registry (optional)</li>
          <li>Sets up git integration (optional)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">3. Sign a commit</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`# Sign your latest commit
auths sign HEAD`}</code>
        </pre>
        <p className="text-gray-700">You can also sign a range of commits:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths sign main..HEAD</code>
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">4. Verify the signature</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths verify HEAD</code>
        </pre>
        <p className="text-gray-700">Result:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`{
  "valid": true,
  "issuer": "did:keri:E8jsh...",
  "timestamp": "2026-03-30T12:00:00Z",
  "commit": "abc123def..."
}`}</code>
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">5. Check your identity</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths status</code>
        </pre>
        <p className="text-gray-700">Shows your identity DID, key aliases, linked devices, and next steps.</p>
      </section>

      <section className="space-y-4 border-t border-gray-200 pt-8">
        <h2 className="text-3xl font-bold font-display text-gray-900">Automate in CI/CD</h2>
        <p className="text-gray-700">Add commit signing to your GitHub Actions workflow:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`name: Sign Commits

on: [push]

jobs:
  sign:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Install Auths
        run: cargo install auths-cli

      - name: Sign commits
        run: |
          auths init --profile ci --non-interactive
          auths sign main..HEAD`}</code>
        </pre>
        <p className="text-gray-700 mt-4">The <code className="bg-gray-100 text-gray-900 px-2 py-1 rounded font-mono text-sm">--profile ci</code> flag creates a temporary CI-specific identity.</p>
      </section>

      <section className="space-y-4 border-t border-gray-200 pt-8">
        <h2 className="text-3xl font-bold font-display text-gray-900">Next steps</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><Link href="/docs/prove-provenance" className="text-primary-blue hover:underline">Prove Provenance</Link> — Sign release artifacts</li>
          <li><Link href="/docs/team-identities" className="text-primary-blue hover:underline">Manage Team Identities</Link> — Give credentials to teammates</li>
          <li><Link href="/docs/build-agents" className="text-primary-blue hover:underline">Build Agents</Link> — Cryptographic identity for CI/CD</li>
        </ul>
      </section>
    </div>
  )
}
