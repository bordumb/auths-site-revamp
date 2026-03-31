import { CircleCheck, CircleX, CircleDot } from 'lucide-react'

interface ComparisonRow {
  feature: string
  auths: { status: 'yes' | 'no' | 'partial'; label: string }
  okta: { status: 'yes' | 'no' | 'partial'; label: string }
  auth0: { status: 'yes' | 'no' | 'partial'; label: string }
  sigstore: { status: 'yes' | 'no' | 'partial'; label: string }
}

function StatusBadge({ status, label }: { status: 'yes' | 'no' | 'partial'; label: string }) {
  const variants = {
    yes: { icon: CircleCheck, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    no: { icon: CircleX, color: 'text-red-500', bg: 'bg-red-500/10' },
    partial: { icon: CircleDot, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  }

  const variant = variants[status]
  const Icon = variant.icon

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-md ${variant.bg}`}>
      <Icon size={16} className={variant.color} />
      <span className="text-sm text-gray-700">{label}</span>
    </div>
  )
}

export function CompetitiveTable() {
  const rows: ComparisonRow[] = [
    {
      feature: 'Portable Identity',
      auths: { status: 'yes', label: 'Yes' },
      okta: { status: 'no', label: 'No' },
      auth0: { status: 'no', label: 'No' },
      sigstore: { status: 'partial', label: 'Partial' },
    },
    {
      feature: 'Works Offline',
      auths: { status: 'yes', label: 'Yes' },
      okta: { status: 'no', label: 'No' },
      auth0: { status: 'no', label: 'No' },
      sigstore: { status: 'yes', label: 'Yes' },
    },
    {
      feature: 'Works Across Platforms',
      auths: { status: 'yes', label: 'GitHub, GitLab, NPM, PyPi, Crates.io' },
      okta: { status: 'partial', label: 'Limited' },
      auth0: { status: 'partial', label: 'Limited' },
      sigstore: { status: 'partial', label: 'Limited' },
    },
    {
      feature: 'Agent Identity',
      auths: { status: 'yes', label: 'Real Keys' },
      okta: { status: 'partial', label: 'Tokens' },
      auth0: { status: 'partial', label: 'Tokens' },
      sigstore: { status: 'partial', label: 'Limited' },
    },
    {
      feature: 'No Vendor Lock-In',
      auths: { status: 'yes', label: 'Open Source' },
      okta: { status: 'no', label: 'Proprietary' },
      auth0: { status: 'no', label: 'Proprietary' },
      sigstore: { status: 'yes', label: 'Open Source' },
    },
  ]

  return (
    <section id="compare" className="w-full bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-bold font-display text-black text-center mb-12 md:mb-16 leading-tight">
          How Auths Compares
        </h2>

        {/* Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-4 px-4 font-semibold text-gray-900 text-sm md:text-base">
                  Feature
                </th>
                <th className="text-center py-4 px-4 font-semibold text-blue-600 text-sm md:text-base">
                  Auths
                </th>
                <th className="text-center py-4 px-4 font-semibold text-gray-600 text-sm md:text-base">
                  Okta
                </th>
                <th className="text-center py-4 px-4 font-semibold text-gray-600 text-sm md:text-base">
                  Auth0
                </th>
                <th className="text-center py-4 px-4 font-semibold text-gray-600 text-sm md:text-base">
                  Sigstore
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-6 px-4 font-medium text-gray-900 text-sm md:text-base">
                    {row.feature}
                  </td>
                  <td className="py-6 px-4 text-center">
                    <StatusBadge status={row.auths.status} label={row.auths.label} />
                  </td>
                  <td className="py-6 px-4 text-center">
                    <StatusBadge status={row.okta.status} label={row.okta.label} />
                  </td>
                  <td className="py-6 px-4 text-center">
                    <StatusBadge status={row.auth0.status} label={row.auth0.label} />
                  </td>
                  <td className="py-6 px-4 text-center">
                    <StatusBadge status={row.sigstore.status} label={row.sigstore.label} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
