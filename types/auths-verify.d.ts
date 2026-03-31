declare global {
  namespace JSX {
    interface IntrinsicElements {
      'auths-verify': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        repo?: string
        forge?: string
        identity?: string
        attestation?: string
        attestations?: string
        'public-key'?: string
        mode?: 'badge' | 'detail' | 'tooltip'
        size?: 'sm' | 'md' | 'lg'
        'auto-verify'?: string
        'wasm-url'?: string
        'data-state'?: string
      }
    }
  }
}

export {}
