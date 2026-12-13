# ANAN Gym — permanent project rules

## Design source
- Implement Concept 3 only. Figma file `ey0NSc6JhioBxCabm4aXux`; the C3 pages and inspected node IDs are recorded in `DESIGN_REFERENCES.md`.
- Figma is the visual source of truth. Do not reuse Concept 1 or 2 visual designs, colors, type, components, layouts, or tokens. Other projects may inform engineering lessons only.
- Before implementing a page or section, inspect its approved C3 desktop and mobile, English and Arabic, light and dark references.
- Work one phase at a time. Stop at the requested deliverable and wait for explicit approval before starting another page or section.

## Architecture
- Next.js App Router, React, strict TypeScript, Tailwind CSS v4, and next-intl are the project foundation.
- Every website section has its own component file and dedicated CSS module. A page composes sections; it does not contain several section implementations.
- Keep shared components in shared folders only when they are genuinely reused.
- Keep locale and theme state independent. Set the correct HTML `lang` and `dir`; use logical CSS properties and check Arabic alignment and reading order explicitly.
- Arabic type uses its C3 family, size, and line-height. Avoid fixed text heights; check long headings, wrapping, and mobile layouts.
- Sliders must support mouse and touch, capture/release pointers, handle `pointerup`, `pointercancel`, and `lostpointercapture`, and avoid double RTL inversion or drag/click conflicts.
- Card images default to `object-fit: cover; object-position: center top` (Tailwind `object-cover object-top`) unless C3 composition requires another position.
- Give headings, descriptions, cards, controls, and toggles adequate separation. Localized FAQs need complete English and Arabic answers; do not invent business policies or pricing.
- Keep motion scoped to sections, follow C3 motion specifications, respect reduced-motion preferences, and clean up React animation lifecycles.
- SVGs must work in both themes. Prefer `currentColor` or theme-aware assets; never filter multicolor or official logos blindly.

## Figma Asset Extraction
- Before extracting an asset, inspect the exact approved C3 section and its image/vector layers through Figma metadata.
- Use the official Figma MCP `download_assets` tool to retrieve original source images and exportable graphics. Export logos, icons, and suitable vector illustrations as SVG.
- Download only assets used by the implementation. Reuse existing local assets rather than creating duplicates.
- Save assets under `public/images/`, organized by shared component and page section with descriptive filenames.
- Prefer original source photography, preserve its aspect ratio and useful resolution, and avoid exporting entire sections as flattened images.
- Do not generate or substitute photography, use stock imagery, unnecessarily rasterize SVGs, or alter official logo artwork. Optimize only when quality is preserved.
- If an original asset is missing from Figma or export access is unavailable, record its exact path, purpose, dimensions, and status in `ASSETS_NEEDED.md`, then report the limitation. Track missing fonts separately from image assets.

## Assets and validation
- Do not create preview routes, UI showcases, or demo pages. The initial locale routes remain intentionally empty until the next approved phase.
- The user performs manual website testing. Do not start the dev server, open the local site, use a browser for local visual QA, or create local QA screenshots. Run relevant automated checks and report their actual results.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
