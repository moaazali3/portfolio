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
| Stage 9 | Performance & Optimization | DONE | [pending] | All textures converted to WebP ≤1024px, purged obsolete forge assets, single canvas verified, Hero initial JS: 265 KB gzip (<300 KB target), Hero + 3D: 512 KB gzip. Lighthouse mobile: /simple (100/100/100/100), / (83/100/100/100). |
| Stage 10 | Final QA & Documentation | PENDING | - | Text verification, README, and final audit. |

---

## Assumptions
1. **Gamer Cards**: Categorized under "Web" as a browser-based dynamic shareable player identity card generator (part of Ludova ecosystem).
2. **MediConnect & Medication Reminder App**: Categorized under "Mobile" per the brief requirements.
3. **Lab Items with unspecified category**: CognoDB, Atelier, and Factory OS are assigned to "All" (with CognoDB leaning toward Data/Graph and Atelier toward Web).
4. **Project Categories in `content/projects.ts`**:
   - Web: QC.System, Ludova, Game Recommender, Gamer Cards
   - Mobile: FPL Scout, MediConnect, Medication Reminder
   - Data: Sales Intelligence (Sales Data Analytics Dashboard - Power BI)
   - All: Illuminates all items.
5. **Tagline**: Strictly set to: `"Software Engineer. I build the whole product, from the engine to the surface."`
6. **Sound System**: Remains OFF by default, conforming to user preferences and web audio best practices.

---

## Known Issues & Blockers
- None currently. Baseline typecheck and `npm run build` pass cleanly.

---

## Needs My Review (To be completed in Stage 10)
1. **Private Client Data**:
   - QC.System is an enterprise private client project. Review all screenshot images in `public/assets/harvest/projects/qc/` to ensure no proprietary client metrics or confidential customer data are exposed.
2. **Audio File Licensing & Sources**:
   - Audio files in `public/assets/harvest/audio/` (mouse_click, whoosh, snap, bell, etc.). Review licenses or use procedural Web Audio synthesis for any unverified source.
3. **Classifications & Project Copy**:
   - Review category assignments (Web/Mobile/Data) and project details.
