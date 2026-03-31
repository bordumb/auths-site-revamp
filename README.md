# Auths Website

Marketing website for Auths — decentralized identity infrastructure for developers.

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) (1.0+)
- Node.js 18+ (Bun bundles this, but you can also use your system Node)

### Setup

```bash
# Install dependencies
bun install

# Run dev server
bun run dev

# Open http://localhost:3000
```

### Build

```bash
# Production build
bun run build

# Start production server
bun run start
```

### Lint

```bash
bun run lint
```

## What's Included

- **Next.js 14** - App Router, TypeScript, SSG
- **Tailwind CSS v4** - Design system tokens, responsive
- **shadcn/ui** - Accessible components
- **Lucide React** - Icons
- **11 Homepage Sections** - Hero, problem statement, supply chain, multidevice, agents, competitive table, architecture, start building, CTA, footer

## Key Features

✅ WCAG AA accessible
✅ Mobile-first responsive design
✅ Scroll animations with prefers-reduced-motion support
✅ Fast builds with Bun (3s production build)
✅ TypeScript strict mode
✅ Zero console errors or warnings

## Directory Structure

```
.
├── app/              # Next.js App Router
├── components/       # React components
├── lib/              # Utilities (cn, etc)
├── public/           # Static assets
├── tailwind.config.ts # Design tokens
├── tsconfig.json     # TypeScript config
└── package.json
```

## Deploy

Build with `bun run build`, then deploy the `.next/` directory to your host (Vercel, Netlify, etc).
