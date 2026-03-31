import Link from 'next/link'

export const metadata = {
  title: 'Manage Team Identities — Auths Docs',
  description: 'Get your team verifiable credentials in 3 minutes.',
}

export default function TeamIdentitiesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold font-display text-gray-900 mb-4">Manage Team Identities</h1>
        <p className="text-lg text-gray-700">Get your team verifiable credentials in 3 minutes.</p>
        <p className="text-gray-700 mt-2">Issue cryptographic credentials to your team members so their work can be verified as authentic.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">1. Create an organization</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths org create --name "Acme Corp"</code>
        </pre>
        <p className="text-gray-700">This creates an organization identity that can grant credentials to team members. The output shows your organization DID—you'll need this to add members.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">2. Get team member DIDs</h2>
        <p className="text-gray-700">Each team member runs:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths whoami</code>
        </pre>
        <p className="text-gray-700">This outputs their identity DID. Share these DIDs with whoever is managing the organization.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">3. Add team members</h2>
        <p className="text-gray-700">As the organization owner, add members:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`auths org add-member \\
  --org <ORG_DID> \\
  --member-did <ALICE_DID> \\
  --role member

auths org add-member \\
  --org <ORG_DID> \\
  --member-did <BOB_DID> \\
  --role member`}</code>
        </pre>
        <p className="text-gray-700">Members can now sign work on behalf of the organization.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">4. List organization members</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`auths org list-members --org <ORG_DID>`}</code>
        </pre>
        <p className="text-gray-700">See all members and their roles.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">5. Verify member work</h2>
        <p className="text-gray-700">When a member signs a commit or artifact, verify it shows their organization membership:</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>auths verify HEAD</code>
        </pre>
        <p className="text-gray-700">The output shows the issuer (organization) and subject (individual member).</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold font-display text-gray-900 mt-8">6. Revoke a member (optional)</h2>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm">
          <code>{`auths org revoke-member --org <ORG_DID> --member-did <MEMBER_DID>`}</code>
        </pre>
        <p className="text-gray-700">Revokes a member's ability to sign on behalf of the organization.</p>
      </section>

      <section className="space-y-4 border-t border-gray-200 pt-8">
        <h2 className="text-3xl font-bold font-display text-gray-900">Next steps</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><Link href="/docs/sign-commits" className="text-primary-blue hover:underline">Sign My Commits</Link> — Start with individual signing first</li>
          <li><Link href="/docs/build-agents" className="text-primary-blue hover:underline">Build Agents</Link> — Extend to agent identities</li>
          <li><Link href="/docs/prove-provenance" className="text-primary-blue hover:underline">Prove Provenance</Link> — Sign release artifacts</li>
        </ul>
      </section>
    </div>
  )
}
