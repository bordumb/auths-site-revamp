import Link from 'next/link'

export const metadata = {
  title: 'Build Agents — Auths Docs',
  description: 'Give agents cryptographic identity in 4 minutes.',
}

export default function BuildAgentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold font-display text-gray-900 mb-4">Build Agents</h1>
        <p className="text-lg text-gray-700">Give agents cryptographic identity in 4 minutes.</p>
        <p className="text-gray-700 mt-2">Agents running in CI/CD pipelines or as background services need their own verifiable identity—not a human's.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">1. Create a CI identity</h2>
        <p className="text-gray-700">On your development machine, create an identity specifically for CI/CD:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths init --profile ci --non-interactive</code>
        </pre>
        <p className="text-gray-700">The <code className="bg-gray-100 text-gray-900 px-2 py-1 rounded font-mono text-sm">--profile ci</code> flag creates an ephemeral identity suitable for CI/CD pipelines.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">2. Export the identity bundle</h2>
        <p className="text-gray-700">Create a portable bundle for use in CI/CD:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths id export-bundle \\
  --alias main \\
  --output ci-bundle.json \\
  --max-age-secs 86400</code>
        </pre>
        <p className="text-gray-700">This bundle is stateless and can be injected into any CI/CD environment without needing a keychain.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">3. Store the bundle as a CI secret</h2>
        <p className="text-gray-700">Upload <code className="bg-gray-100 text-gray-900 px-2 py-1 rounded font-mono text-sm">ci-bundle.json</code> to your CI provider as a secret (e.g., GitHub Secrets):</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`gh secret set CI_AUTHS_BUNDLE < ci-bundle.json`}</code>
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">4. Sign artifacts in the pipeline</h2>
        <p className="text-gray-700">In your CI/CD job, inject the bundle and sign artifacts:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`env:
  CI_AUTHS_BUNDLE: \${{ secrets.CI_AUTHS_BUNDLE }}

steps:
  - name: Build
    run: cargo build --release

  - name: Sign artifact
    run: |
      echo "$CI_AUTHS_BUNDLE" > /tmp/bundle.json
      auths artifact sign ./target/release/app`}</code>
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">5. Verify with the bundle</h2>
        <p className="text-gray-700">On any machine, verify artifacts using the bundle (no keychain needed):</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths artifact verify ./app \\
  --identity-bundle /tmp/bundle.json</code>
        </pre>
      </section>

      <section className="space-y-4 border-t border-gray-200 pt-8">
        <h2 className="text-3xl font-bold font-display text-gray-900">GitHub Actions Example</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`name: Release

on:
  push:
    tags: ['v*']

env:
  CI_AUTHS_BUNDLE: \${{ secrets.CI_AUTHS_BUNDLE }}

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install Auths
        run: cargo install auths-cli

      - name: Build
        run: cargo build --release

      - name: Sign artifact
        run: |
          echo "$CI_AUTHS_BUNDLE" > /tmp/bundle.json
          auths artifact sign ./target/release/app

      - name: Upload to release
        run: |
          gh release upload \${GITHUB_REF#refs/tags/} \\
            target/release/app \\
            target/release/app.auths.json
        env:
          GH_TOKEN: \${{ github.token }}`}</code>
        </pre>
      </section>

      <section className="space-y-4 border-t border-gray-200 pt-8">
        <h2 className="text-3xl font-bold font-display text-gray-900">Next steps</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><Link href="/docs/prove-provenance" className="text-primary-blue hover:underline">Prove Provenance</Link> — Verify signed artifacts</li>
          <li><Link href="/docs/sign-commits" className="text-primary-blue hover:underline">Sign My Commits</Link> — Start with manual signing</li>
          <li><Link href="/docs/team-identities" className="text-primary-blue hover:underline">Manage Team Identities</Link> — Extend to teams</li>
        </ul>
      </section>
    </div>
  )
}
