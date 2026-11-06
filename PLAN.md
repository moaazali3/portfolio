# Portfolio Engineering Plan — Moaaz Ali (.NET Backend + Full-Stack)

## Codebase Audit

### 1. What Stays
- Next.js App Router, TypeScript, React Three Fiber, GSAP, Lenis setup.
- Typography: Archivo Black (display), Inter (body).
- `components/EmberCursor.tsx`: Custom ember cursor physics and spark particle bursts.
- `components/SmoothScroll.tsx`: Lenis smooth scroll provider.
- `content/projects.ts`: Project data, narratives, tech stacks, links, images, About statistics, Tools/Architecture definitions.
- `components/sections/`:
  - `AboutSection.tsx` (Moaaz's bio, stats, skills).
  - `ToolsSection.tsx` (Architecture, backend stack, tools).
  - `ContactSection.tsx` (Contact info, copy email, links).
  - `Footer.tsx`.
- 3D Workshop focus mode: Camera zooming into a selected token and opening the interactive HTML side panel with navigation and "Back to workshop".
- Device quality auto-tuning (`lib/useQuality.ts`).
- Sound manager architecture (`lib/audio.ts`) with default sound OFF.

### 2. What Is Removed
- `components/ForgeIntro.tsx`: The 8-strike interactive anvil forge minigame.
- `lib/forgeState.ts`: Forge strike counter and completion state.
- `components/ForgeDebugScene.tsx`: Debug helper for 3D hammer asset inspection.
- `components/IntroCanvas.tsx` & `components/intro-particles.ts`: Deprecated particle canvas.
- `components/ScrollGearCompanion.tsx`: Floating gear companion connected to forge strikes.
- Cold blue-gray floor and wall palette in `WorkshopScene.tsx` (`#1A1C22`, `#262832`, `#20222A`, `#1C1E24`, `#42454E`, `#30333C`, `#2C2E38`) and navy tokens.
- Dynamic animated gear-slotting logic from the wall plaque.

### 3. What Changes
- **Token Design System (`styles/tokens.css`)**:
  - Replace tokens with the exact specified palette:
    - `--bg: #0D0C0B`
    - `--surface: #171512`
    - `--surface-2: #211E1A`
    - `--border: #2E2A25`
    - `--text: #ECE8E1`
    - `--text-dim: #9C958A`
    - `--accent: #F2A33A`
    - `--ember: #FF7A2F`
    - `--web: #F2A33A`
    - `--mobile: #4DB6AC`
    - `--data: #6C9BD2`
    - `--live: #5FB37C`
    - `--lamp: #FFC98A`
- **Workshop Scene (`scenes/WorkshopScene.tsx`)**:
  - Apply warm palette to Three.js materials (warm wood, warm walls, floor `#0D0C0B` / `--surface`, lamp `#FFC98A`).
  - Move camera closer to the desk and enlarge project tokens so they are the primary focal point.
  - Wall plaque converted to a clean static plate with "MOAAZ ALI" permanently visible and legible.
  - Wall shelf clearly labelled "LAB" with visible title under each item.
  - Permanent DOM overlay labels under each token, color-coded by category, readable on desktop and mobile.
  - Category filtering: matching tokens/shelf items light up and lift (+Y), while non-matching dim to ~25%. "All" lights everything.
  - "Change request" floating button to return to category selector.
- **Hero & Request Flow (`components/HeroSection.tsx`)**:
  - Flat, ultra-fast initial hero: Name "Moaaz Ali", Tagline "Software Engineer. I build the whole product, from the engine to the surface.", and magnetic "Send request" button.
  - 3D workshop scene lazily loaded after hero is displayed (dynamic import during browser idle).
  - Virtual Cursor "Moaaz": Glides to the button after 1.2s idle over ~3s, clicks with ripple effect, triggering the request. Disappears instantly on real user input. Touch devices show pulsing button instead.
  - Interactive Request Line: Draws SVG line from button down, moving light dot with caption `POST /projects`, and 4 accessible category buttons (Web, Mobile, Data, All).
  - Choice transition: Line runs down into darkness, lamp lights up from 0 to full with soft click, hero fades out, camera glides to desk.
  - Session memory: skips virtual cursor demo for returning visitors (`sessionStorage`).
  - WebGL fallback: redirects to `/simple` if WebGL is unavailable.
- **Simple Version (`app/simple/page.tsx`)**:
  - Route `/simple` with zero WebGL, zero Three.js, zero GSAP, zero Lenis.
  - Semantic HTML, fully accessible, high-contrast, mobile-first.
  - Shows name, tagline, about, projects grouped by Web / Mobile / Data, contact.
  - Linked from TopBar.

---

## Detailed Stages & Acceptance Checks

### Stage 1: Palette
- **Goal**: Apply design tokens across CSS and Three.js materials. Remove cold blue-gray and navy colors.
- **Acceptance Checks**:
  1. `styles/tokens.css` defines exact required variables.
  2. `WorkshopScene.tsx` uses warm palette constants matching tokens.css.
  3. UI buttons, borders, text, and ember cursor references resolve correctly.
  4. Typecheck and `npm run build` succeed.
  5. Screenshots taken at 1440x900, 768x1024, 390x844 in `docs/screens/stage-1-<viewport>.png`.

### Stage 2: Remove Forge + Hero
- **Goal**: Delete `ForgeIntro`, forgeState, and debug scene. Build flat static hero with exact tagline and magnetic "Send request" button. Make wall plaque static. Lazy-load 3D scene on browser idle.
- **Acceptance Checks**:
  1. Forge files removed; no forge strike state in tree.
  2. Hero renders instantly without WebGL loaded.
  3. Exact tagline displayed: "Software Engineer. I build the whole product, from the engine to the surface."
  4. Wall plaque in 3D displays static "MOAAZ ALI".
  5. Typecheck and `npm run build` succeed.
  6. Screenshots taken at 1440x900, 768x1024, 390x844 in `docs/screens/stage-2-<viewport>.png`.

### Stage 3: Workshop Fixes
- **Goal**: Move camera closer, enlarge tokens, add permanent DOM overlay labels colored by category, label shelf "LAB" with visible item names. Verify responsive framing at all 3 viewports.
- **Acceptance Checks**:
  1. Tokens are larger and camera is framed closer.
  2. Token labels are visible on screen without requiring hover, colored by category.
  3. Shelf has visible "LAB" signage and item labels.
  4. Framing verified at 1440x900, 768x1024, and 390x844 without edge clipping.
  5. Typecheck and `npm run build` succeed.
  6. Screenshots taken at 1440x900, 768x1024, 390x844 in `docs/screens/stage-3-<viewport>.png`.

### Stage 4: Virtual Cursor
- **Goal**: Implement "Moaaz" virtual cursor that glides to button after 1.2s idle (~3s duration), pauses, clicks (ripple), and triggers request. Fades on user action. Hidden on touch (button pulses).
- **Acceptance Checks**:
  1. White cursor with "Moaaz" tag appears after 1.2s idle.
  2. Smooth curved glide to "Send request" button with click ripple.
  3. Disappears immediately upon mouse, touch, or key interaction.
  4. On touch devices, cursor is disabled and button has subtle pulse animation.
  5. Typecheck and `npm run build` succeed.
  6. Screenshots taken at 1440x900, 768x1024, 390x844 in `docs/screens/stage-4-<viewport>.png`.

### Stage 5: Request Line + Options
- **Goal**: SVG stroke animation from button down, light dot with `POST /projects` caption, 4 accessible category buttons (Web, Mobile, Data, All). Immediate reveal for reduced-motion.
- **Acceptance Checks**:
  1. Line draws cleanly from button down.
  2. Moving dot with `POST /projects` monospace tag.
  3. 4 buttons with clear focus states and aria attributes.
  4. `prefers-reduced-motion` bypasses draw animation and displays options immediately.
  5. Typecheck and `npm run build` succeed.
  6. Screenshots taken at 1440x900, 768x1024, 390x844 in `docs/screens/stage-5-<viewport>.png`.

### Stage 6: Transition + Category
- **Goal**: Category choice triggers line run down into dark, lamp light ramps 0 -> full with soft click, hero fades, camera moves to desk. Matching tokens light up and lift; others dim to 25%. "Change request" returns to options.
- **Acceptance Checks**:
  1. Picking category starts seamless transition.
  2. Lamp intensity smoothly increases from 0 to full.
  3. Matching tokens elevate and brighten; non-matching tokens dim to 25%.
  4. "All" illuminates all tokens.
  5. "Change request" restores category options smoothly.
  6. Existing project focus mode and Back navigation function properly.
  7. WebGL failure fallback redirects to `/simple`.
  8. Typecheck and `npm run build` succeed.
  9. Screenshots taken at 1440x900, 768x1024, 390x844 in `docs/screens/stage-6-<viewport>.png`.

### Stage 7: Simple Version
- **Goal**: Dedicated lightweight `/simple` route with no Three.js, GSAP, or Lenis.
- **Acceptance Checks**:
  1. Route `/simple` loads rapidly with semantic HTML and full keyboard accessibility.
  2. Projects grouped into Web, Mobile, Data sections with Problem, Hard Decision, Tech Stack, and Links.
  3. TopBar links to `/simple`; `/simple` has link back to interactive version.
  4. Full metadata and OpenGraph tags configured.
  5. Typecheck and `npm run build` succeed.
  6. Screenshots taken at 1440x900, 768x1024, 390x844 in `docs/screens/stage-7-<viewport>.png`.

### Stage 8: Session Memory
- **Goal**: Record demo completion in `sessionStorage` (try/catch safe, StrictMode safe). Returning visitors skip cursor glide but see options. `?motion=force` forces replay.
- **Acceptance Checks**:
  1. `sessionStorage` set only after virtual cursor completes or is skipped.
  2. Refreshing page skips virtual cursor glide directly to options/ready state.
  3. `?motion=force` query param clears/bypasses flag for development testing.
  4. Typecheck and `npm run build` succeed.
  5. Screenshots taken at 1440x900, 768x1024, 390x844 in `docs/screens/stage-8-<viewport>.png`.

### Stage 9: Performance & Optimization
- **Goal**: Optimize textures (WebP, max 1024px), ensure single WebGL canvas, dispose unused resources, evaluate bundle sizes, record Lighthouse scores.
- **Acceptance Checks**:
  1. All 3D textures are ≤ 1024px WebP/optimized formats.
  2. Unused geometries and textures disposed properly on unmount.
  3. Strictly one WebGL canvas in DOM at any time.
  4. Total bundle size recorded; hero initial JS analyzed.
  5. Typecheck and `npm run build` succeed.
  6. Screenshots taken at 1440x900, 768x1024, 390x844 in `docs/screens/stage-9-<viewport>.png`.

### Stage 10: Final QA & Documentation
- **Goal**: Comprehensive text, keyboard, reduced-motion, and viewport QA. Write README.md. Detail "NEEDS MY REVIEW" in PROGRESS.md.
- **Acceptance Checks**:
  1. All copy strictly matches `content/projects.ts` and brief.
  2. Full keyboard navigation test (Tab, Enter, Escape, Arrow keys).
  3. Viewports 1440x900, 768x1024, 390x844 verified without layout shifts or clippings.
  4. Clean `.gitignore` and zero credentials/secrets.
  5. README.md written.
  6. PROGRESS.md populated with final report and "NEEDS MY REVIEW" items.
  7. Final screenshots saved to `docs/screens/stage-10-<viewport>.png`.
