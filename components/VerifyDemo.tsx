'use client'

import { useState, useEffect, useRef } from 'react'
import { ShieldCheck, Loader2 } from 'lucide-react'

type TabType = 'github' | 'npm' | 'real'

const GITHUB_DEMO = {
  chain: [
    {
      issuer: 'did:keri:EOrg7K8vZ2h3mXpQ1wYrNtLjBfCsDuAeGiRoVnW4xEz',
      subject: 'did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK',
    },
  ],
}

const NPM_DEMO = {
  chain: [
    {
      issuer: 'did:keri:ENpm9PkgBuild2hQrZfWtDuAe3vGiJoVn4CxRsYwx',
      subject: 'did:key:z6MkpTHR8VNsBXtyDZv1fTZTbKNHaLKBv3EBiGMWVeJj',
    },
  ],
}

function truncateDid(did: string): string {
  if (did.length <= 18) return did
  return did.slice(0, 12) + '…' + did.slice(-6)
}

interface AttestationDisplayProps {
  issuer: string
  subject: string
  timestamp?: string
  expiresAt?: string
  capabilities?: string | string[]
  role?: string
  note?: string
}

function AttestationDisplay({
  issuer,
  subject,
  timestamp,
  expiresAt,
  capabilities,
  role,
  note,
}: AttestationDisplayProps) {
  return (
    <div className="mt-6 space-y-4">
      {/* Chain Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Issuer</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Subject</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100 hover:bg-gray-50">
              <td className="px-4 py-3 font-mono text-gray-600">{truncateDid(issuer)}</td>
              <td className="px-4 py-3 font-mono text-gray-600">{truncateDid(subject)}</td>
              <td className="px-4 py-3">
                <span className="text-emerald-600 font-semibold">Valid</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Metadata Grid */}
      <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        {timestamp && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Verified At
            </p>
            <p className="text-sm text-gray-900">{new Date(timestamp).toLocaleString()}</p>
          </div>
        )}
        {expiresAt && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Expires
            </p>
            <p className="text-sm text-gray-900">{expiresAt}</p>
          </div>
        )}
        {capabilities && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Capabilities
            </p>
            <p className="text-sm text-gray-900">
              {Array.isArray(capabilities) ? capabilities.join(', ') : capabilities}
            </p>
          </div>
        )}
        {role && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Role
            </p>
            <p className="text-sm text-gray-900">{role}</p>
          </div>
        )}
        {note && (
          <div className="col-span-2">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Note
            </p>
            <p className="text-sm text-gray-900">{note}</p>
          </div>
        )}
      </div>
    </div>
  )
}

function GitHubTab({ isActive, hasBeenViewed }: { isActive: boolean; hasBeenViewed: boolean }) {
  const [state, setState] = useState<'idle' | 'loading' | 'verified'>('idle')

  useEffect(() => {
    if (!isActive || !hasBeenViewed) return

    const timer1 = setTimeout(() => setState('loading'), 800)
    const timer2 = setTimeout(() => setState('verified'), 800 + 1500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [isActive, hasBeenViewed])

  return (
    <div>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">Repository URL</label>
        <input
          type="text"
          disabled
          value="auths-dev/demo-app"
          className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
        />
      </div>
      {state === 'loading' && (
        <div className="mt-6 flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 w-fit">
          <Loader2 size={20} className="text-gray-400 animate-spin" />
          <span className="text-sm font-semibold text-gray-400">Verifying…</span>
        </div>
      )}
      {state === 'verified' && (
        <>
          <div className="mt-6 flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 w-fit">
            <ShieldCheck size={20} className="text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-600">Verified</span>
          </div>
          <AttestationDisplay
            issuer={GITHUB_DEMO.chain[0].issuer}
            subject={GITHUB_DEMO.chain[0].subject}
            timestamp={new Date(Date.now() - 2 * 60000).toISOString()}
            expiresAt="2027-03-01T12:00:00Z"
            capabilities={['sign_commit', 'sign_release']}
            role="member"
          />
        </>
      )}
    </div>
  )
}

function NpmTab({ isActive, hasBeenViewed }: { isActive: boolean; hasBeenViewed: boolean }) {
  const [state, setState] = useState<'idle' | 'loading' | 'verified'>('idle')

  useEffect(() => {
    if (!isActive || !hasBeenViewed) return

    const timer1 = setTimeout(() => setState('loading'), 800)
    const timer2 = setTimeout(() => setState('verified'), 800 + 1500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [isActive, hasBeenViewed])

  return (
    <div>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">Package</label>
        <input
          type="text"
          disabled
          value="@auths/core@1.2.3"
          className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
        />
      </div>
      {state === 'loading' && (
        <div className="mt-6 flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 w-fit">
          <Loader2 size={20} className="text-gray-400 animate-spin" />
          <span className="text-sm font-semibold text-gray-400">Verifying…</span>
        </div>
      )}
      {state === 'verified' && (
        <>
          <div className="mt-6 flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 w-fit">
            <ShieldCheck size={20} className="text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-600">Verified</span>
          </div>
          <AttestationDisplay
            issuer={NPM_DEMO.chain[0].issuer}
            subject={NPM_DEMO.chain[0].subject}
            timestamp={new Date(Date.now() - 1 * 60000).toISOString()}
            capabilities={['sign_release']}
            role="workload"
          />
        </>
      )}
    </div>
  )
}

function RealTab() {
  const [userInput, setUserInput] = useState('github.com/auths-dev/auths-test-repo')
  const [error, setError] = useState<string | null>(null)
  const [attestation, setAttestation] = useState<any>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const scriptLoadedRef = useRef(false)

  // Parse URL intelligently - handle various formats
  const parseRepoUrl = (input: string): string => {
    if (!input.trim()) return ''

    // Remove protocols
    let url = input.trim().replace(/^https?:\/\//, '')

    // Remove github.com/ prefix if present
    url = url.replace(/^github\.com\//, '').replace(/^gitlab\.com\//, '').replace(/^gitea\.[^/]+\//, '')

    // Remove trailing .git
    url = url.replace(/\.git$/, '')

    // Remove trailing slash
    url = url.replace(/\/$/, '')

    return url
  }

  const repoUrl = parseRepoUrl(userInput)

  // Fetch attestation metadata separately
  useEffect(() => {
    if (!repoUrl) {
      setAttestation(null)
      return
    }

    const fetchAttestation = async () => {
      try {
        const [owner, repo] = repoUrl.split('/')
        const baseUrl = 'https://api.github.com'

        // Fetch latest release
        const releaseRes = await fetch(`${baseUrl}/repos/${owner}/${repo}/releases/latest`)
        if (!releaseRes.ok) return

        const release = await releaseRes.json()
        const asset = (release.assets as any[]).find((a) => a.name.endsWith('.auths.json'))
        if (!asset) return

        // Try Contents API first (for repos with .auths.json committed)
        try {
          const contentsRes = await fetch(
            `${baseUrl}/repos/${owner}/${repo}/contents/${asset.name}`
          )
          if (contentsRes.ok) {
            const data = await contentsRes.json()
            const attestation = JSON.parse(atob((data as any).content.replace(/\n/g, '')))
            setAttestation(attestation)
            return
          }
        } catch {
          // Continue to asset endpoint
        }

        // Try release asset endpoint
        const assetRes = await fetch(
          `${baseUrl}/repos/${owner}/${repo}/releases/assets/${asset.id}`,
          { headers: { Accept: 'application/octet-stream' } }
        )
        if (assetRes.ok) {
          const attestation = await assetRes.json()
          setAttestation(attestation)
        }
      } catch (err) {
        // Silent fail - metadata is optional
      }
    }

    fetchAttestation()
  }, [repoUrl])

  useEffect(() => {
    if (!repoUrl) {
      return
    }

    const container = containerRef.current
    if (!container) return

    setError(null)

    const initWidget = () => {
      const existing = container.querySelector('auths-verify')
      if (existing) {
        existing.setAttribute('repo', repoUrl)
      } else {
        const el = document.createElement('auths-verify')
        el.setAttribute('repo', repoUrl)
        el.setAttribute('mode', 'detail')
        el.style.display = 'block'

        // Listen for errors from the widget
        el.addEventListener('auths-error', (event: Event) => {
          const customEvent = event as CustomEvent
          setError(customEvent.detail?.error || 'Verification failed')
        })

        container.innerHTML = ''
        container.appendChild(el)
      }
    }

    // Only load script once
    if (!scriptLoadedRef.current && !customElements.get('auths-verify')) {
      scriptLoadedRef.current = true
      const script = document.createElement('script')
      script.src = '/auths-verify.mjs'
      script.type = 'module'
      script.onerror = () => {
        setError('Failed to load verification widget')
      }
      script.onload = () => {
        setTimeout(initWidget, 100)
      }
      document.head.appendChild(script)
    } else if (customElements.get('auths-verify')) {
      initWidget()
    }
  }, [repoUrl])

  const handleReset = () => {
    setUserInput('')
    setError(null)
    setAttestation(null)
    const container = containerRef.current
    if (container) {
      container.innerHTML = ''
    }
  }

  return (
    <div>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">Repository URL</label>
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Paste your GitHub URL (e.g. github.com/auths-dev/auths-test-repo or just owner/repo)"
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="mt-8 space-y-4">
        <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900 mb-4">
            This tab uses the real <code className="bg-blue-100 px-2 py-1 rounded">@auths-dev/verify</code> widget. It will attempt to fetch and verify identity data from the repository.
          </p>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-900">
                <span className="font-semibold">Error:</span> {error}
              </p>
            </div>
          )}

          {/* AuthsVerify custom element container */}
          <div ref={containerRef} suppressHydrationWarning />

          {/* Attestation Display */}
          {attestation && (
            <AttestationDisplay
              issuer={attestation.issuer}
              subject={attestation.subject}
              timestamp={attestation.timestamp}
              capabilities={attestation.capabilities}
              note={attestation.note}
            />
          )}

          {userInput && !error && (
            <div className="mt-4">
              <button
                onClick={handleReset}
                className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
              >
                Try another repo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function VerifyDemo() {
  const [activeTab, setActiveTab] = useState<TabType>('github')
  const [viewedTabs, setViewedTabs] = useState<Set<TabType>>(new Set(['github']))

  const handleTabClick = (tab: TabType) => {
    setActiveTab(tab)
    setViewedTabs((prev) => new Set([...prev, tab]))
  }

  const tabs: { id: TabType; label: string }[] = [
    { id: 'github', label: 'GitHub' },
    { id: 'npm', label: 'NPM' },
    { id: 'real', label: 'Real Example' },
  ]

  return (
    <div>
      {/* Tab Buttons */}
      <div className="flex gap-2 border-b border-gray-200 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`px-4 py-3 text-sm font-medium transition-all border-b-2 ${
              activeTab === tab.id
                ? 'text-blue-600 border-blue-600 bg-white'
                : 'text-gray-600 border-transparent hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white p-6 border border-gray-200 rounded-lg">
        {activeTab === 'github' && (
          <GitHubTab isActive={activeTab === 'github'} hasBeenViewed={viewedTabs.has('github')} />
        )}
        {activeTab === 'npm' && (
          <NpmTab isActive={activeTab === 'npm'} hasBeenViewed={viewedTabs.has('npm')} />
        )}
        {activeTab === 'real' && <RealTab />}
      </div>
    </div>
  )
}
