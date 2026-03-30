# Auths Website Revamp: Strategic + Design Specifications
**VP Product + CMO + CTO Analysis**
**Status: Pre-launch, radical redesign OK**

---

## Executive Summary

The current site does a good job explaining *what* Auths is (decentralized identity, WASM verification, Git-native storage). But it misses the **killer insight**: identity that seamlessly bridges humans, devices, and agents—no matter where they are or what they're doing.

**Current messaging:** "Identity without a central provider."
**Should be:** "One identity. Works everywhere. From your laptop to your cloud to your agent."

This relaunch should position Auths as the identity infrastructure for the post-centralized-auth, multi-agent world. Think of it as "Okta for distributed systems that don't want to be locked in."

The redesign will match the sophistication and visual polish of Okta, Auth0, and Apple—with a design system that feels premium, cohesive, and inspiring.

For reference, it is for this product:
/Users/bordumb/workspace/repositories/auths-base/auths 
So if you reference any code snippets (e.g. how to use the sdk or whatever, make sure to reference actual code)

---

## Component & Icon Library

### shadcn/ui (Primary Component Library)

All UI components should be built using **shadcn/ui** (https://ui.shadcn.com). This gives the site:
- Accessible, unstyled Radix UI primitives (keyboard navigation, ARIA, focus management) out of the box
- Full Tailwind CSS composability — override any style without fighting the library
- Copy-paste components that live in the codebase (not a black-box dependency)
- First-class dark mode support via CSS variables

**Tech stack implied by this choice:**
- Framework: Next.js (App Router) or Astro with React islands
- Styling: Tailwind CSS v4
- Primitives: Radix UI (Dialog, NavigationMenu, Accordion, Tabs, Popover, DropdownMenu)
- Tables: TanStack Table (for the competitive comparison table with sort/filter)
- Forms: React Hook Form + Zod
- Toasts: Sonner

**Specific shadcn/ui components to use:**

| Site Element | shadcn/ui Component |
|---|---|
| Navigation bar | `NavigationMenu` + `Sheet` (mobile drawer) |
| Mobile menu overlay | `Sheet` (slide-in panel, right side) |
| Hero CTA buttons | `Button` (variant="default" and variant="outline") |
| Feature cards | `Card`, `CardHeader`, `CardContent`, `CardFooter` |
| Competitive comparison | `Table`, `TableHeader`, `TableRow`, `TableCell` |
| "Why Not X" section | `Accordion`, `AccordionItem`, `AccordionContent` |
| Status indicators (Yes/No/Partial) | `Badge` (variant="default", "secondary", "outline") |
| Code snippets | `pre` + custom syntax highlight (Shiki or Prism) |
| "Get Started" path picker | `Card` with hover state, custom CSS |
| Architecture deep-dive | `Tabs`, `TabsList`, `TabsContent` |
| Footer columns | Plain HTML with Tailwind grid |

### Lucide Icons (Iconography)

Use **Lucide React** (https://lucide.dev) as the sole icon library — it is shadcn/ui's default and ships clean, consistent 24px stroke icons.

**Do not mix icon libraries.** No Heroicons, Font Awesome, or custom SVGs unless Lucide has no equivalent.

**Icon size convention:**
- Inline with text: 16px (`size-4`)
- Feature card icons: 24px (`size-6`)
- Hero/large section icons: 32px (`size-8`)
- Decorative/illustration icons: 48px (`size-12`)

**Specific icon assignments:**

| Usage | Lucide Icon | Import |
|---|---|---|
| Navigation menu trigger | `Menu` | `lucide-react` |
| Close / dismiss | `X` | `lucide-react` |
| Verified / confirmed | `ShieldCheck` | `lucide-react` |
| Cryptographic signing | `KeyRound` | `lucide-react` |
| Chain of custody | `Link` | `lucide-react` |
| Audit / history | `History` | `lucide-react` |
| Git / commits | `GitCommitHorizontal` | `lucide-react` |
| Device / laptop | `Laptop` | `lucide-react` |
| Phone / mobile approval | `Smartphone` | `lucide-react` |
| Agent / AI | `Bot` | `lucide-react` |
| Organization | `Building2` | `lucide-react` |
| Team / users | `Users` | `lucide-react` |
| Artifact / package | `Package` | `lucide-react` |
| Offline / no network | `WifiOff` | `lucide-react` |
| Revocation | `Ban` | `lucide-react` |
| Positive indicator | `CircleCheck` | `lucide-react` |
| Negative indicator | `CircleX` | `lucide-react` |
| Partial / warning | `CircleDot` | `lucide-react` |
| External link | `ArrowUpRight` | `lucide-react` |
| Next step / arrow | `ChevronRight` | `lucide-react` |
| Copy code | `Copy` | `lucide-react` |
| Expand / accordion | `ChevronDown` | `lucide-react` |

---

## Design System Specification

### Typography Hierarchy

**Font Stack (Primary):**
- **Display/Headlines**: "Space Grotesk" (700 weight) or "Inter" (700 weight) for main headings—clean, modern, tech-forward
- **Section Headers**: "Inter" (600 weight) for H2/H3 levels
- **Body Text**: "Inter" (400 weight) at 16px base for main content readability
- **UI/Labels**: "Inter" (500 weight) for buttons, labels, nav items
- **Monospace (Code/Technical)**: "IBM Plex Mono" or "Fira Code" for examples, commands, code snippets

**Font Size Scale** (mobile-first, responsive):
```
Mobile (< 768px)          | Desktop (≥ 1024px)
H1: 28px (1.75rem)       | H1: 48px (3rem)
H2: 24px (1.5rem)        | H2: 36px (2.25rem)
H3: 20px (1.25rem)       | H3: 28px (1.75rem)
Body: 16px (1rem)        | Body: 16px (1rem)
Small: 14px (0.875rem)   | Small: 14px (0.875rem)
```

**Line Heights:**
- Headlines: 1.2 (tight, powerful)
- Body: 1.6 (loose, readable)
- Labels: 1.4 (snug)

### Color Palette

**Primary Colors** (inspired by Okta + Auth0):
- **Primary Dark**: #0a0e27 (deep navy, page backgrounds)
- **Primary Black**: #000000 (text, components)
- **Accent Blue**: #3b82f6 (primary action, hover states) — should feel trustworthy and tech-forward
- **Accent Electric**: #06b6d4 (secondary accent, badges, highlights) — cyan/teal for "modern distributed" vibes

**Neutrals** (grayscale + warm):
- **Off-white**: #f8f9fa (light backgrounds, cards on dark)
- **Gray-50**: #f9fafb
- **Gray-100**: #f3f4f6
- **Gray-200**: #e5e7eb
- **Gray-400**: #9ca3af
- **Gray-600**: #4b5563
- **Gray-700**: #374151
- **Gray-800**: #1f2937

**Semantic Colors:**
- **Success**: #10b981 (green)
- **Warning**: #f59e0b (amber)
- **Error**: #ef4444 (red)
- **Info**: #3b82f6 (blue)

**Opacity Strategy:**
- Hover states: Primary color at 80% opacity
- Disabled: Any element at 40% opacity
- Ghost buttons: Border color at 60% opacity, bg transparent

### Spacing System

**8px base unit** (consistent with Okta, Auth0, Apple):
```
xs: 4px (0.25rem)      | Used for micro-interactions
sm: 8px (0.5rem)       | Icon spacing, tight layouts
md: 16px (1rem)        | Standard padding, small gaps
lg: 24px (1.5rem)      | Section padding
xl: 32px (2rem)        | Large gaps, content separation
2xl: 48px (3rem)       | Hero sections, major section breaks
3xl: 64px (4rem)       | Full-viewport padding
4xl: 96px (6rem)       | Hero padding, landing page sections
```

**Responsive Padding** (containers):
```
Mobile (< 768px):   16px sides, 24px top/bottom
Tablet (768-1024px): 24px sides, 32px top/bottom
Desktop (> 1024px):  32px-48px sides, 48px-64px top/bottom
```

### Grid & Layout

**Max Content Width**: 1312px (matches Auth0, feels premium)

**Responsive Breakpoints**:
```
Mobile: 320px - 767px
Tablet: 768px - 1023px
Desktop: 1024px - 1312px (max width)
Large: 1313px+ (centered with margins)
```

**Grid System**:
- Mobile: 1-2 columns
- Tablet: 2-4 columns (12-col flexible)
- Desktop: 3-6 columns (12-col, 32px gaps)

**Gap/Gutter Spacing**:
- Mobile: 16px
- Tablet: 24px
- Desktop: 32px

### Component Patterns

#### Buttons

**Primary Button**:
```
Style: Solid fill
Background: #3b82f6 (accent blue)
Text: #ffffff (white), Inter 500
Padding: 12px 24px (mobile) → 16px 32px (desktop)
Border Radius: 8px
Min Height: 44px (mobile touch target)
Transition: all 0.3s ease-in-out

States:
  Default:   bg-blue-500
  Hover:     bg-blue-600, shadow-lg
  Active:    bg-blue-700
  Disabled:  bg-gray-300, opacity-50, cursor-not-allowed
```

**Secondary Button**:
```
Style: Outlined/Ghost
Background: transparent
Border: 2px solid #3b82f6
Text: #3b82f6, Inter 500
Padding: 10px 22px (accounts for border)
Border Radius: 8px
Transition: all 0.3s ease-in-out

States:
  Default:   border-blue, text-blue
  Hover:     border-blue, bg-blue, text-white
  Active:    bg-blue-700, text-white
```

**Tertiary (Link) Button**:
```
Style: Text only
Background: transparent
Text: #3b82f6, Inter 500, underline on hover
Padding: 8px 0
Transition: color 0.2s ease

States:
  Default:   text-blue-500, no underline
  Hover:     text-blue-600, underline
```

#### Cards/Content Blocks

**Feature Card** (like Auth0's glassmorphic approach):
```
Background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))
Border: 1px solid rgba(255,255,255,0.1)
Border Radius: 12px
Padding: 24px (mobile) → 32px (desktop)
Box Shadow: 0 8px 32px rgba(0,0,0,0.1)
Backdrop Filter: blur(4px)

Hover State:
  Box Shadow: 0 16px 48px rgba(59,130,246,0.15)
  Border Color: rgba(59,130,246,0.3)
  Background: linear-gradient(135deg, rgba(59,130,246,0.05), rgba(59,130,246,0.02))
  Transform: translateY(-4px)
  Transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1)
```

**Stat/Metric Card** (Apple-minimalist style):
```
Background: #ffffff (white)
Border: none
Border Radius: 0 (or 4px for subtle softness)
Padding: 32px (mobile) → 48px (desktop)
Box Shadow: none (rely on whitespace for separation)
Border Top: 4px solid #3b82f6 (accent bar)

Content:
  Number: Space Grotesk 700, 32px-48px
  Label: Inter 600, 14px, gray-600
```

#### Hero Section

**Layout**:
```
Container: Full viewport (100vh min-height)
Direction: Column (mobile) → Row (desktop, 50/50 split)
Content Width: Max 1312px centered
```

**Typography**:
```
Main Headline:
  Mobile: 28px (Space Grotesk 700)
  Desktop: 56px (Space Grotesk 700)
  Line Height: 1.1
  Margin Bottom: 16px (mobile), 24px (desktop)

Subheading:
  Mobile: 16px (Inter 400)
  Desktop: 20px (Inter 400)
  Color: #4b5563 (gray-600)
  Line Height: 1.6
  Margin Bottom: 24px (mobile), 32px (desktop)
```

**Visual Background**:
- Option 1 (Apple-style): Clean white or off-white with high-quality lifestyle/product image on right (desktop)
- Option 2 (Auth0-style): Subtle radial gradient: `radial-gradient(circle at top right, rgba(59,130,246,0.1) 0%, transparent 60%)`
- Both mobile: Centered content with background image as dark overlay or positioned behind text

**CTA Button**: Primary button, 44px height (touch-friendly mobile)

#### Navigation Bar

**Structure**:
```
Height: 64px (mobile) → 72px (desktop)
Background: #ffffff (white) or #0a0e27 (dark, depending on hero background)
Border Bottom: 1px solid #e5e7eb (light gray)
Position: Sticky (stays at top during scroll)
Z-index: 100
```

**Content**:
```
Left:   Logo/Wordmark (24px-32px height)
Center: Product navigation (hidden on mobile, shown on tablet+)
        - One Identity
        - Multidevice
        - Multiagent
        - Supply Chain
        - Compare
Right:  CTA button ("Get Started") + `Menu` icon (Lucide, mobile only)
```

**Mobile Navigation Drawer** (overlay):
```
Position: Fixed, full viewport
Background: #0a0e27 with backdrop blur
Direction: Vertical, 16px padding
Animation: Slide in from right, 0.3s ease-in-out
Items: All nav links + CTA at bottom
Dismiss: `X` icon (Lucide) top-right, click outside, or on link selection
```

#### Section Separator

Between major sections (e.g., Hero → Multiagent):
```
Height: 2-4px
Background: Linear gradient from #3b82f6 to transparent (left to right)
Or: Simple 1px border #e5e7eb
Margin: 64px (mobile) → 96px (desktop) top and bottom
```

### Visual Hierarchy & Spacing Examples

**Homepage Flow**:
1. **Hero** (full-viewport, 100vh)
   - Padding: 64px-96px (desktop), 48px-64px (mobile)
   - Center headline, subheading, CTA

2. **Problem Statement Section** (1x1312px max width, centered)
   - Padding: 64px vertical, 32px horizontal (mobile) → 96px vertical, 48px horizontal (desktop)
   - 3-column grid of pain points, each with icon + headline + 2-line description
   - Spacing: 32px gap between columns

3. **Supply Chain Visual** (full-width dark section)
   - Background: #0a0e27 with subtle gradient overlay
   - Content: 1312px max width, centered
   - Padding: 96px vertical, matching horizontal
   - Feature large interactive artifact visualization (Docker image, npm package)
   - Below: 3-column grid of signature chain details

4. **Multidevice Scenario** (alternating layout pattern)
   - Section 1: Image left, text right (desktop) → image top, text bottom (mobile)
   - Section 2: Text left, image right (flipped)
   - Section 3: Text left, image right
   - Spacing: 64px between sections, 48px between text/image

5. **Competitive Positioning Table** (white section)
   - Background: #ffffff
   - Table styling: Simple, no dark borders; 1px gray-200 separators
   - Row hover: bg-blue-50
   - Padding: Same as standard sections

6. **CTA Section** (dark, contained)
   - Background: #0a0e27
   - Content: Centered, max 600px width
   - Headline: 40px (desktop), 24px (mobile)
   - Spacing: 32px below headline, 24px below description
   - Buttons: Two buttons side-by-side (desktop), stacked (mobile)

7. **Footer** (multi-column, Apple-style)
   - Background: #f9fafb (light gray)
   - Columns: 4-5 (desktop), 2 (tablet), 1 (mobile)
   - Content: Product, Company, Legal, Resources, Social
   - Column Spacing: 48px (desktop), 32px (tablet)
   - Column Width: Equal-width flex columns

---

## Competitive Positioning: Agent Identity Is the Race — Auths Wins It Natively

### The Market Reality

Okta and Auth0 are both now building agent identity features. This is not a niche bet — it is a confirmed market direction being validated by the largest identity incumbents in the industry. The opportunity for Auths is not to follow them. It is to show that their approach is architecturally wrong for the problem.

**What Okta and Auth0 are doing:**
- Okta: "Workforce Identity for AI Agents" — extending their centralized workforce identity platform to include agents as principals
- Auth0: Machine-to-machine tokens, bot detection, agent credential flows — bolted onto their centralized OAuth infrastructure

**Why centralized agent identity has a structural ceiling:**

| Problem | Okta/Auth0 Approach | Auths Approach |
|---------|---------------------|----------------|
| Agent needs identity | Issue an opaque M2M token scoped to a service | Agent gets a real cryptographic DID with verifiable delegation chain |
| Agent acts on user's behalf | OAuth delegation, user must be online to validate | Offline-verifiable capability delegation, no server call required |
| Agent is revoked | Invalidate token at auth server | Revoke key event propagates through KERI event log; verifiable everywhere |
| Who did the agent act for? | Server logs (mutable, centralized) | Cryptographically signed audit trail (immutable, offline-verifiable) |
| Agent compromised | Rotate secret, reissue token | Parent identity rotates delegation; compromised key is cryptographically dead |
| Works without internet? | No — must reach Okta/Auth0 servers | Yes — WASM verifier runs locally, no network required |

**The core architectural difference:**

Okta and Auth0 treat agents as *service accounts* — a named credential that an identity provider issues and tracks. The agent's identity is real only as long as the provider is online and the token is valid.

Auths treats agents as *cryptographic principals* — real identities with keys, delegation chains, and verifiable capability scopes. The identity is a mathematical fact. It does not require a provider to be valid.

**Implication for the site:**

Multiagent identity should not be presented as a feature. It should be presented as the clearest proof of Auths' architectural advantage. The messaging should be:

> "Okta and Auth0 are adding agent identity to their platforms. We're the platform that was designed for it."

### How to Show This on the Site

**Dedicated callout section** (visually distinct, high contrast, between Multiagent Pillar and Competitive Comparison):

```
Headline: "The Incumbents Are Catching Up. They're Not There Yet."
(32px Space Grotesk 700, white on dark background)

Subheading: "Okta and Auth0 now offer agent identity. But there's a fundamental difference between
issuing a token for an agent and giving an agent a real cryptographic identity."
(18px Inter 400, gray-400)

Two-column layout:
  Left column: "Token-Based Agent Identity" (Okta/Auth0 model)
    - Agent has an API key or M2M token
    - Revocation requires server roundtrip
    - Audit trail lives in a centralized log
    - Offline? Token unverifiable
    - Agent compromised → rotate + hope for the best

  Right column: "Cryptographic Agent Identity" (Auths model)
    - Agent has a real DID with delegated capabilities
    - Revocation is a signed key event, verifiable everywhere
    - Audit trail is the cryptographic record itself
    - Offline? Still fully verifiable (WASM)
    - Agent compromised → cryptographic dead key, no guesswork

  Each bullet:
    Left: gray-400 text, `CircleX` icon (Lucide, 14px, text-gray-400) inline before text
    Right: white text, `CircleCheck` icon (Lucide, 14px, text-emerald-400) inline before text

Footer note: "We welcome the incumbents validating this space. But the right answer is cryptographic identity, not extended API keys."
```

---

## Strategic Content Pillars (with design specifications)

### Pillar 1: **Identity That Works Anywhere**

**Layout**: Hero section (see above specs)

**Visual Design**:
- **Headline**: "One Identity. Everywhere." (56px Space Grotesk 700 desktop, 28px mobile)
- **Subheading**: "From your laptop to your cloud to your agent. Sign once. Prove everywhere. No central provider." (20px Inter 400 desktop)
- **Background**: Animated or static split-screen showing:
  - Left (mobile top): Developer's laptop screen with Git interface, commit being signed
  - Right (mobile bottom): Phone notification with approval, cloud deployment in background
  - Subtle connecting animation: arrows or rays moving from laptop → phone → cloud
- **Color Accent**: Electric blue (#06b6d4) connection lines, subtle glow effects
- **Button**: Primary blue CTA "Explore One Identity" (44px mobile, 48px desktop)

---

### Pillar 2: **Supply Chain Provenance (The Killer App)**

**Layout**: Dark full-width section (#0a0e27)

**Typography**:
- **Section Header**: "Prove Where Code Comes From" (48px desktop, 28px mobile, Space Grotesk 700)
- **Description**: "Every artifact signed, verified, and auditable. See the entire chain from build to deployment." (18px Inter 400, gray-400 color)

**Visual Design**:
- **Interactive Artifact Viewer** (centered, responsive):
  - Input field: "Paste Docker digest, npm package, or artifact hash" (dark bg, blue border on focus)
  - Result panel: Shows chain-of-custody visualization:
    ```
    [Build Stage - Device Signed]
         ↓ (arrow, blue #3b82f6)
    [Policy Stage - Org Signed]
         ↓
    [Deploy Stage - Agent Delegated]
         ↓
    [Witnessed by 3 Parties]
    ```
  - Each stage in its own card (card specs above)
  - Metadata below each: timestamp, signer DID, capabilities granted
  - "Verify Offline" button (secondary style): Opens browser WASM verification

- **Feature Cards** (3-column grid, desktop; 1-column mobile; use shadcn/ui `Card`):
  1. "Cryptographically Signed"
     - Icon: `ShieldCheck` (Lucide, 32px, accent-blue)
     - Text: "Every action signed with Ed25519. Unforgeable, portable, offline-verifiable."

  2. "Chain of Custody"
     - Icon: `Link` (Lucide, 32px, accent-blue)
     - Text: "See who built it, who approved it, who deployed it. All verifiable without a server."

  3. "Real-Time Audit"
     - Icon: `History` (Lucide, 32px, accent-blue)
     - Text: "Every signature timestamped and immutable. Replay the entire history anytime."

---

### Pillar 3: **DevEx Across Device Boundaries**

**Layout**: Alternating content + image sections (device imagery on desktop)

**Section A: Work from Home + Office**
- **Left Side** (text, 50% width desktop):
  ```
  Headline: "Your Keys, Your Control"

  Description:
  - Laptop at home signs commits with Device Key A
  - Desktop at office has Device Key B
  - Both tied to the same identity
  - Revoke office key → personal laptop still works
  - Office key compromised → instant audit trail shows exactly what was signed there

  Visual: 3-step timeline with device icons
  ```
- **Right Side** (image, 50% width desktop):
  - Timeline visualization showing 3 devices over time, each with its own key icon
  - One device struck through (revoked) — others continue
  - Subtle animation: keys rotating in/out

**Section B: Device Upgrade Flow**
- **Left Side** (image):
  - Phone showing QR code
  - Laptop in background
- **Right Side** (text):
  ```
  Headline: "Seamless Onboarding"

  Description:
  1. New laptop arrives
  2. Scan QR from existing device
  3. Grant temporary delegation
  4. New device inherits capability
  5. Old device still works independently

  Benefit: Zero friction, full auditability
  ```

**Section C: Agent Assistance**
- **Full width** (centered layout):
  ```
  Headline: "Agents With Real Identity"

  Visual: Multi-row grid showing:
    Row 1: Developer, Agent (Claude), Artifact
    Row 2: Delegation arrows showing scoped capability
    Row 3: Audit log showing "Claude signed 47 artifacts on 2025-03-30"

  Text: "Delegate limited capabilities to Claude, GPT, or any LLM. Real identity, not opaque API keys. Revoke anytime. Full audit trail."
  ```

---

### Pillar 4: **Clear Positioning vs. Incumbents**

**Layout**: White section, centered

**Typography**:
- **Headline**: "How Auths Differs" (48px Space Grotesk 700)
- **Subheading**: "We're not better at everything. We win on specific things." (18px Inter 400, gray-600)

**Visual Design**:
- **Comparison Table**:
  ```
  Structure: 5 columns (Feature | Okta | GitHub SSO | Sigstore | Auths)

  Component: shadcn/ui `Table` with TanStack Table for sort/filter

  Styling:
    Header row: bg-blue-50, text-black, Inter 600, 14px, all-caps
    Data rows: white bg, 1px gray-200 border between rows
    Feature column: Inter 600, 14px, text-left, 20% width
    Comparison columns: Centered

  Status indicators — use shadcn/ui `Badge` with Lucide icon inside:
    Supported:     `Badge` variant="default" (green bg) + `CircleCheck` icon (Lucide, 14px)
    Not Supported: `Badge` variant="secondary" (gray bg) + `CircleX` icon (Lucide, 14px)
    Partial:       `Badge` variant="outline" (amber border) + `CircleDot` icon (Lucide, 14px)

    Colors:
      Supported:     bg-emerald-100 text-emerald-800
      Not Supported: bg-gray-100 text-gray-500
      Partial:       border-amber-400 text-amber-700

    Row hover: bg-blue-50
    Padding: 16px cells

  Rows:
    - Decentralized Identity (Yes/No/No/Yes)
    - Works Offline (No/No/No/Yes)
    - Device Binding (No/No/No/Yes)
    - Multiagent Support (No/No/No/Yes Real)
    - OIDC Compatible (Yes/Yes/Yes/Yes Bridges)
    - Self-Hosted (No/No/Yes/Yes)
    - Lock-in Risk (High/Medium/Low/None)
  ```

---

### Pillar 5: **Better "Start Building"**

**Layout**: Dark background (#0a0e27), centered content, 2-column grid (mobile 1-column)

**Typography**:
- **Headline**: "Get Started in 5 Minutes" (48px Space Grotesk 700, white text)
- **Subheading**: "Choose your path. We'll walk you through it." (18px Inter 400, gray-400)

**Visual Design**:
- **Path Cards** (2-column grid, 32px gap):
  Each card:
  ```
  Background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(6,182,212,0.05))
  Border: 1px solid rgba(59,130,246,0.2)
  Border Radius: 12px
  Padding: 32px
  Cursor: pointer
  Hover State:
    Border Color: #3b82f6
    Box Shadow: 0 16px 48px rgba(59,130,246,0.15)
    Transform: translateY(-4px)

  Content:
    Icon: 48px (gray-400 default, accent-blue on hover; use Lucide icons per path, see icon table)
    Headline: Inter 600, 18px, white
    Description: Inter 400, 14px, gray-400
    Arrow: `ChevronRight` (Lucide, 16px, fades in on hover with opacity transition)
  ```

- **Path Options** (each a shadcn/ui `Card` with hover ring and `ChevronRight` on hover):
  1. **Sign My Commits**
     - Icon: `GitCommitHorizontal` (Lucide, 32px)
     - Description: "Enable signing on your laptop in 2 minutes"

  2. **Manage Team Identities**
     - Icon: `Users` (Lucide, 32px)
     - Description: "Set up identity for your organization"

  3. **Build an Agent System**
     - Icon: `Bot` (Lucide, 32px)
     - Description: "Give agents real identity with scoped capabilities"

  4. **Prove Artifact Provenance**
     - Icon: `Package` (Lucide, 32px)
     - Description: "Sign and verify supply chain artifacts"

- **CTA Below**:
  - shadcn/ui `Button` variant="default": "Choose Your Path"
  - shadcn/ui `Button` variant="ghost": "Browse All Docs" with `ArrowUpRight` icon

---

## Information Architecture (Updated Site Structure)

**Recommended Homepage Flow** (scroll order):

1. **Navigation Bar** (72px sticky header)
2. **Hero Section** (100vh, identity-focused visual)
3. **Problem Statement Section** (white background, 3-column grid of pain points)
4. **Supply Chain Visual Section** (dark, interactive)
5. **Multidevice Scenarios** (white, 3x alternating layouts)
6. **Multiagent Section** (light gray background)
7. **Competitive Positioning** (white, table)
8. **Architecture (For The Curious)** (light section, condensed, technical but not overwhelming)
9. **Start Building** (dark, 2x2 grid)
10. **CTA Section** (dark, final conversion opportunity)
11. **Footer** (4-5 columns, light gray)

**Key Pages to Create/Redesign**:

| Page | Current | Change | Priority | Design Approach |
|------|---------|--------|----------|-----------------|
| Homepage | Exists | Refocus on multiagent/multidevice with design system | HIGH | Hero-centric, card-based sections, alternating layouts |
| /sign | Missing | Interactive supply chain artifact viewer | HIGH | Dark section, glassmorphic cards, large typography |
| /compare | Missing | Positioning vs incumbents | HIGH | Clean table on white bg, simple hover states |
| /quickstart | Exists | Use-case-based guided setup | MEDIUM | Path cards, inline code blocks, step-by-step flows |
| /multidevice | Missing | Device binding scenarios + code examples | MEDIUM | Timeline visualization, code snippets, glossary |
| /agents | Missing | Agent delegation guide + real examples | MEDIUM | Workflow diagrams, capability examples, code snippets |
| /architecture | Exists | Move lower in funnel, compress visual density | LOW | Simplified diagrams, collapsible sections, footnotes to docs |
| /docs | Exists | Keep high quality, add interactive examples | MAINTAIN | Consistent styling, dark mode support, syntax highlighting |

---

## Design Token Reference (For Implementation)

### CSS/Tailwind Configuration

```
Extend theme:

colors:
  primary-blue: #3b82f6
  accent-cyan: #06b6d4
  dark-bg: #0a0e27
  dark-navy: #111111
  light-bg: #f9fafb

typography:
  sans:
    - "Inter"
    - "Space Grotesk"
  mono:
    - "IBM Plex Mono"

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px

borderRadius:
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px

boxShadow:
  card: 0 8px 32px rgba(0,0,0,0.1)
  card-hover: 0 16px 48px rgba(59,130,246,0.15)
  sm: 0 2px 8px rgba(0,0,0,0.05)

breakpoints:
  mobile: 320px
  tablet: 768px
  desktop: 1024px
  large: 1312px
```

---

## Responsive Behavior (Mobile-First)

**Mobile (< 768px)**:
- Single-column layouts
- Full-width cards (16px padding)
- `Menu` icon (Lucide) triggers shadcn/ui `Sheet` drawer for navigation
- Stacked buttons (full width)
- Reduced heading sizes (28px instead of 48px)
- Section padding: 48px-64px vertical, 16px horizontal

**Tablet (768px - 1023px)**:
- 2-column grids
- Side-by-side text/image possible
- Visible nav bar (no hamburger)
- Slightly smaller headings (40px instead of 48px)
- Section padding: 64px vertical, 24px horizontal

**Desktop (1024px+)**:
- 3-6 column grids
- Full alternating layouts (text left/image right or vice versa)
- Max content width 1312px, centered
- Full heading sizes (48px+)
- Section padding: 96px vertical, 48px horizontal
- Hover states on cards and buttons

---

## Animation & Interaction Specifications

**Transitions** (smooth, not jarring):
```
Default: all 0.3s ease-in-out
Fast: 0.2s ease-in-out (hover states)
Slow: 0.4s cubic-bezier(0.4, 0, 0.2, 1) (card lifts)
```

**Micro-interactions**:
- Button hover: +5px shadow, subtle scale (1.02x), color shift
- Card hover: -4px translateY (lifts), shadow increase, border color change
- Link hover: underline fade-in, color shift to darker blue
- Form input focus: border-color to blue, shadow glow (0 0 0 3px rgba(59,130,246,0.1))

**Hero Animations** (optional, can be static initially):
- Laptop screen showing commit → subtle pulse or green checkmark animation
- Phone notification slides in from top
- Arrows connecting stages animate downward (1.5s loop)

**Scroll Animations** (fade-in on viewport):
- Cards fade in + slide up as they enter viewport
- Text fades in when reaching 70% viewport height
- Headings have subtle stagger effect

---

## Quick Wins (Can Ship Week 1-2)

1. **Bootstrap shadcn/ui**:
   - `npx shadcn@latest init` into the Next.js or Astro project
   - Install Lucide: `npm install lucide-react`
   - Configure Tailwind CSS v4 with the design tokens from this document
   - Add `Button`, `Card`, `Badge`, `Table`, `NavigationMenu`, `Sheet`, `Accordion` components via shadcn CLI

2. **Redesign Hero**:
   - Update headline to "One Identity. Everywhere."
   - Add split-screen visual or animated background
   - Reposition CTA button

3. **Add Problem Statement Section**:
   - 3-column grid of pain points (developer pain, security pain, ops pain)
   - Use card component from design system
   - White background with subtle spacing

4. **Reorder Homepage**:
   - Problem first (why)
   - Supply chain second (what)
   - Multidevice third (how it works)
   - Technical details last (deep dive)

5. **Add "Why Not X" Dropdown**:
   - Collapsible section in Compare page
   - Clean Q&A format
   - Honest positioning (Okta is good for centralized, Sigstore is good for CI/CD, Auths is good for distributed)

---

## Tone/Voice + Messaging

**Headline Hierarchy**:
1. **Visionary** (Hero): "One Identity. Everywhere."
2. **Benefit-focused** (Pillars): "Prove Where Code Comes From", "Your Identity Moves With You"
3. **Inclusive** (CTA): "Get Started in 5 Minutes", "Choose Your Path"

**Voice**:
- **Not technical-first**: "KERI" and "KEL" are mentioned in footnotes, not headlines
- **Benefit-forward**: "Offline verification" not "WASM compilation"
- **Conversational but professional**: "Your laptop, your phone, your cloud. All one identity." not "Achieve cryptographic identity federation across distributed device topologies"

**Key Phrases to Emphasize**:
- "One identity. Works everywhere."
- "Real identity for agents, not opaque API keys."
- "Cryptographically verifiable. No server needed."
- "Works offline. Verify on your own terms."
- "Your code. Your signature. Forever."

---

## Future Work, Not Now

<!-- NOTE FOR LLM: The items below are intentionally deferred. Do NOT implement pricing pages,
billing tiers, monetization features, or conversion funnels until explicitly instructed.
These are captured here for future reference only — treat them as out of scope for all
current implementation work. -->

### Missing: Pricing / Monetization Clarity

"Usage-based billing" appears once. No pricing page. No free tier info. No SLA.

Developers want to know: Can I self-host for free? What does hosted cost? What's the catch?

**Missing:** Transparent monetization model.

### Deferred Pillar: Transparent Pricing & Self-Hosting

New page: **"How Much Does It Cost?"**

Clear tiers (to be designed later):

1. **Self-Hosted (Free)**
   - Run your own hub
   - Everything open source
   - No usage limits
   - Best for: enterprises, offline-first

2. **Auths Cloud (Pay-as-you-go)**
   - Hosted witness network
   - Public DID registry
   - Organization management
   - $X per 1M verifications
   - $X per stored identity
   - Best for: teams, startups, projects

3. **Auths Enterprise (Custom)**
   - HA setup
   - SLA guarantees
   - Audit export
   - Custom integrations

**Why this works:**
- Removes friction (no surprises)
- Explains trade-offs clearly
- Shows path for all org sizes

### Deferred Pages

| Page | Target |
|------|--------|
| /pricing | Create: Clear pricing tiers |

### Deferred Success Metrics

**Conversion (to track after pricing implementation):**
- Self-hosted hub setup count
- Cloud platform signups
- Enterprise inquiries

### Deferred Risk & Mitigation

| Risk | Mitigation |
|------|-----------|
| "Customers want managed service first" | Self-hosted works today; cloud roadmap clear; launch both in parallel |

---

*Prepared by: VP Product, CMO, CTO*
*For: Auths Pre-Launch Website Redesign*
*Design System Reference: Inspired by Okta, Auth0, and Apple design excellence*
