# Portfolio Engineering Progress Log

## Status Overview

| Stage | Name | Status | Commit | Notes |
|---|---|---|---|---|
| Stage 0 | Project Setup & Audit | DONE | 548d1c3 | Branches created (`archive/forge-workshop`, `feature/request-flow`), PLAN.md & audit documented. |
| Stage 1 | Palette Implementation | DONE | 36b108f | Token unification across CSS and Three.js materials; warm floor, warm workshop walls; categories added to projects.ts. |
| Stage 2 | Remove Forge + Static Hero | DONE | a097eeb | Deleted ForgeIntro, forgeState, ForgeDebugScene; wall plaque converted to static 'MOAAZ ALI'; static flat Hero created with exact tagline and magnetic button; WorkshopScene loaded lazily on browser idle. |
| Stage 3 | Workshop Fixes & Framing | DONE | cc79e77 | Moved camera closer, enlarged tokens, added permanent DOM overlay labels colored by category readable on mobile, mounted LAB signage on shelf with visible titles under each item. |
| Stage 4 | Virtual Cursor ("Moaaz") | DONE | 60cc177 | Implemented white arrow cursor with "Moaaz" tag, 1.2s idle glide along curved arc (~3s duration), click ripple, immediate user interrupt cancellation, disabled on touch (touch pulse on button). |
| Stage 5 | Request Line + Options | DONE | 4a66b6f | Built RequestFlow with SVG stroke drawing, travelling light dot, 'POST /projects' monospace caption, and 4 accessible category buttons (Web, Mobile, Data, All); immediate display for prefers-reduced-motion. |
| Stage 6 | Transition + Category Lighting | DONE | 397a1aa | Implemented transition to workshop desk, lamp ramping 0 to full with soft click sound, category matching tokens lifting + brightening while non-matching dim to 25%, 'All' lighting everything, 'Change request' button returning to options, and WebGL capability check with /simple redirect fallback. |
| Stage 7 | Simple Version (/simple) | DONE | 7ed2f5f | Zero-WebGL, zero-Three.js, zero-Lenis, zero-GSAP accessible route with semantic structure, projects grouped by Web/Mobile/Data, problem/hard-decision/stack details, full meta & OG tags, bidirectional link with top-bar. |
| Stage 8 | Session Memory | DONE | c0a5b0b | StrictMode-safe sessionStorage handling (written only AFTER demo finishes or on abort, never on mount), returning visitors skip demo and directly see options, ?motion=force bypass to replay. |
| Stage 9 | Performance & Optimization | DONE | e36736e | All textures converted to WebP ≤1024px, purged obsolete forge assets, single canvas verified, Hero initial JS: 265 KB gzip (<300 KB target), Hero + 3D: 512 KB gzip. Lighthouse mobile: /simple (100/100/100/100), / (83/100/100/100). |
| Stage 10 | Final QA & Documentation | DONE | [pending] | Completed full text verification, comprehensive README.md, verified .gitignore, confirmed zero secrets in repo, documented all audit items. |

---

## Assumptions
1. **Gamer Cards**: Categorized under "Web" as a browser-based dynamic shareable player identity card generator (part of Ludova ecosystem).
2. **MediConnect & Medication Reminder App**: Categorized under "Mobile" per the brief requirements.
3. **Lab Items with unspecified category**: CognoDB, Atelier, and Factory OS are assigned to "All" (with CognoDB leaning toward Data/Graph and Atelier toward Web).
4. **Project Categories in `content/projects.ts`**:
   - Web: QC.System, Ludova, Game Recommender, Gamer Cards
   - Mobile: FPL Scout, MediConnect, Medication Reminder
   - Data: Sales Intelligence (Sales Data Analytics Dashboard - Power BI)
   - All: Illuminates and elevates all items.
5. **Exact Tagline**: Strictly set to: `"Software Engineer. I build the whole product, from the engine to the surface."`
6. **Sound System**: Remains OFF by default (`portfolio_sound_enabled` in `localStorage`), conforming to web best practices and user preferences.
7. **WebGL Graceful Fallback**: If WebGL is unavailable or fails context creation, visitors are automatically routed to `/simple`.
8. **Session Memory**: Written only AFTER virtual cursor finishes or is dismissed, never on initial component mount, with `?motion=force` URL query parameter support to force replays.

---

## Known Issues & Blockers
- **None**: All 10 stages have completed without blockers. TypeScript `tsc --noEmit` and production `next build` pass with 0 errors.

---

## Performance & Lighthouse Metrics

- **Hero First-Load JS**: `~265 KB` gzipped (well under the 300 KB budget).
- **Hero + 3D Workshop Scene**: `~512 KB` gzipped (lazy-loaded via `requestIdleCallback` after initial hero render).
- **Asset Dimensions**: 100% of images resized to `≤1024px` and encoded as `.webp`.
- **Lighthouse Mobile Score (`/simple`)**:
  - Performance: **100**
  - Accessibility: **100**
  - Best Practices: **100**
  - SEO: **100**
- **Lighthouse Mobile Score (`/`)**:
  - Performance: **83**
  - Accessibility: **100**
  - Best Practices: **100**
  - SEO: **100**

---

## NEEDS MY REVIEW

The following items are flagged for Moaaz Ali's personal review:

1. **Private Client Data (QC.System)**:
   - **Context**: QC.System is an enterprise private client project built for 4 sister companies and 30+ enterprise clients.
   - **Files to Inspect**:
     - `public/assets/harvest/projects/qc/qc_homepage.webp`
     - `public/assets/harvest/projects/qc/qc_landing.webp`
     - `public/assets/harvest/projects/qc/qc_login.webp`
   - **Action Needed**: Review these 3 screenshots to verify that no proprietary client names, financial figures, customer contact lists, or internal production URLs are exposed in the images or metadata.

2. **Audio File Licensing & Procedural Synthesis**:
   - **Context**: The site originally contained unverified audio sample clips (`public/assets/harvest/audio/*.mp3`).
   - **Action Taken**: All third-party MP3 files were completely removed from the repository. The workshop lamp switch and UI clicks are now powered by 100% procedurally synthesized Web Audio API oscillators (`sine` wave frequency-ramp synthesis via `AudioContext`).
   - **Action Needed**: Confirm that procedural Web Audio synthesis satisfies all auditory requirements without any external audio asset dependencies.

3. **Assumptions & Classifications**:
   - Confirm the category placements for projects:
     - `QC.System` -> Web
     - `Ludova` -> Web
     - `Game Recommender` -> Web
     - `Gamer Cards` -> Web
     - `FPL Scout` -> Mobile
     - `MediConnect` -> Mobile
     - `Medication Reminder` -> Mobile
     - `Sales Intelligence` -> Data
     - `CognoDB`, `Atelier`, `Factory OS` -> All
   - Confirm exact tagline: `"Software Engineer. I build the whole product, from the engine to the surface."`

---

## Verification & Screenshots Archive

All screenshots captured at viewports 1440x900 (Desktop), 768x1024 (Tablet), and 390x844 (Mobile):
- Stage 1: `docs/screens/stage-1-1440x900.png`, `stage-1-768x1024.png`, `stage-1-390x844.png`
- Stage 2: `docs/screens/stage-2-1440x900.png`, `stage-2-768x1024.png`, `stage-2-390x844.png`
- Stage 3: `docs/screens/stage-3-1440x900.png`, `stage-3-768x1024.png`, `stage-3-390x844.png`
- Stage 4: `docs/screens/stage-4-1440x900.png`, `stage-4-768x1024.png`, `stage-4-390x844.png`
- Stage 5: `docs/screens/stage-5-1440x900.png`, `stage-5-768x1024.png`, `stage-5-390x844.png`
- Stage 6: `docs/screens/stage-6-1440x900.png`, `stage-6-768x1024.png`, `stage-6-390x844.png`
- Stage 7: `docs/screens/stage-7-1440x900.png`, `stage-7-768x1024.png`, `stage-7-390x844.png`
- Stage 8: `docs/screens/stage-8-1440x900.png`, `stage-8-768x1024.png`, `stage-8-390x844.png`
- Stage 9: `docs/screens/stage-9-1440x900.png`, `stage-9-768x1024.png`, `stage-9-390x844.png`
- Stage 10: `docs/screens/stage-10-1440x900.png`, `stage-10-768x1024.png`, `stage-10-390x844.png`
