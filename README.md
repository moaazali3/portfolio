# Moaaz Ali — Software Engineer Portfolio

A formal, high-performance personal portfolio for **Moaaz Ali** (.NET backend & full-stack systems engineer), purpose-built for hiring managers and technical leadership. Within 10 seconds, visitors immediately understand his engineering breadth, technical decisions, and architectural discipline.

---

## 🎯 Architecture & Request Flow

The site re-engineers traditional portfolio storytelling into a focused, interactive request-flow pipeline:

1. **Flat, Instant Hero Section**:
   - Zero heavy 3D loading upfront. Name, exact tagline (*"Software Engineer. I build the whole product, from the engine to the surface."*), and a magnetic **"Send request"** button.
   - Initial Hero JavaScript is under **265 KB gzipped** for near-instant Time-To-Interactive (TTI).
2. **"Moaaz" Virtual Cursor Demonstration**:
   - On desktop, after 1.2s of visitor idle time, a custom white arrow cursor labeled "Moaaz" glides along a natural curved trajectory (~3s) to the button, hovers, clicks with an active press and radial ripple, and unlocks the request flow.
   - Any user action (mouse move, keyboard stroke, touch event) instantly dismisses the virtual cursor.
   - Coarse pointer/touch devices bypass the virtual cursor and feature a subtle button pulse instead.
   - React Strict Mode-safe session memory (`sessionStorage`) ensures the demo runs at most once per session (replayed with `?motion=force`).
3. **Monospace Request Pipeline**:
   - SVG line animates downward from the trigger button with a travelling pulse dot and a `POST /projects` caption.
   - Displays four accessible category options: **Web**, **Mobile**, **Data**, and **All**.
   - Full keyboard navigation, `aria-pressed`, and high-contrast focus rings.
   - Respects `prefers-reduced-motion` with instantaneous rendering.
4. **Workshop Illumination & Token Focusing**:
   - Selecting a category glides the viewport smoothly into the 3D workshop.
   - The overhead lamp ramps dynamically from darkness to full warm illumination (24.0 intensity) accompanied by a subtle synthesized Web Audio click.
   - Matching project tokens and shelf experiments lift and glow; non-matching tokens dim to 25% opacity.
   - A floating *"Change request"* button allows users to immediately switch categories.
   - Retains deep 3D project focus inspection with camera dolly, orbital navigation, and back navigation.
5. **Zero-WebGL Accessible Version (`/simple`)**:
   - A dedicated route (`/simple`) built without WebGL, Three.js, GSAP, or Lenis.
   - Semantic HTML, high contrast, WCAG 2.1 AA accessible, categorized into Web, Mobile, and Data, with comprehensive problem statements, architectural tradeoffs, technology stacks, and direct links.
   - Achieves a **100 / 100 / 100 / 100** score on Lighthouse Mobile (Performance, Accessibility, Best Practices, SEO).
   - Serves as the automatic fallback if WebGL is unsupported or fails initialization.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, React 19)
- **Language**: TypeScript (strict type checking)
- **3D & WebGL**: Three.js, React Three Fiber (R3F), `@react-three/drei`
- **Animation**: GSAP (GreenSock Animation Platform) hooked into a single unified animation ticker
- **Smooth Scroll**: Lenis (virtualized smooth scrolling with anchor tracking)
- **Audio**: Procedural Web Audio API synthesis (zero external audio files or copyright concerns; muted by default)
- **Styling**: Single-source CSS custom properties (`styles/tokens.css`)

---

## 🎨 Design System & Palette

All colors, surfaces, and materials derive strictly from `styles/tokens.css`:

| Token | Value | Role |
|---|---|---|
| `--bg` | `#0D0C0B` | Deep workshop background |
| `--surface` | `#171512` | Panels, cards, and UI surfaces |
| `--surface-2` | `#211E1A` | Secondary surface elevation |
| `--border` | `#2E2A25` | Industrial boundaries and divider rules |
| `--text` | `#ECE8E1` | High-contrast readable typography |
| `--text-dim` | `#9C958A` | Secondary text, captions, and metrics |
| `--accent` | `#F2A33A` | Primary interaction accent and button border |
| `--ember` | `#FF7A2F` | Virtual cursor glow and progress line |
| `--web` | `#F2A33A` | Web project category identifier |
| `--mobile` | `#4DB6AC` | Mobile project category identifier |
| `--data` | `#6C9BD2` | Data project category identifier |
| `--live` | `#5FB37C` | System status badge & live indicators |
| `--lamp` | `#FFC98A` | Warm overhead workshop luminaire |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17+ or 20+
- npm, pnpm, or yarn

### Installation

```bash
# Clone repository
git clone <repo-url>
cd PORTFOLIE

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.
- Append `?motion=force` to replay the virtual cursor demonstration regardless of session storage.

### Production Build & Execution

```bash
# Typecheck
npx tsc --noEmit

# Production build
npm run build

# Start production server
npm start
```

---

## 📊 Performance Benchmarks

- **Initial Hero JavaScript (gzipped)**: `~265 KB` (under 300 KB budget).
- **Hero + 3D Workshop (gzipped)**: `~512 KB` (lazy-loaded via `requestIdleCallback` after hero renders).
- **Asset Optimization**: 100% of images converted to WebP with maximum dimensions ≤ 1024px.
- **Lighthouse Mobile Audit (`/simple`)**:
  - Performance: **100**
  - Accessibility: **100**
  - Best Practices: **100**
  - SEO: **100**
- **Lighthouse Mobile Audit (`/`)**:
  - Performance: **83**
  - Accessibility: **100**
  - Best Practices: **100**
  - SEO: **100**

---

## 🔒 Verification & Compliance

- **No Secrets**: Zero `.env`, tokens, or private API keys committed.
- **Strict Motion**: Full `prefers-reduced-motion` compliance.
- **Single Canvas Rule**: Exactly one WebGL `<Canvas>` instance exists in DOM.
- **Single Animation Loop**: All visual ticks synchronize to GSAP's master ticker.
