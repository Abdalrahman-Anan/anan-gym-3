# Project progress

## Phase 1 — project and C3 system foundation

- [x] Confirm the workspace was empty and initialize Next.js App Router, React, and strict TypeScript.
- [x] Add Tailwind CSS v4, next-intl locale routing, and independent light/dark theme architecture.
- [x] Inspect actual Figma page metadata, C3 design system, EN/AR hi-fi roots, prototype, motion specs, and shared project documentation.
- [x] Record C3 design tokens and document missing Figma text/effect style resources.
- [x] Implement C3 Button, GlassSurface, and ProgressBar primitives from measured samples.
- [x] Establish permanent project rules and image asset requirements.
- [x] Keep locale entry routes empty; no navigation, hero, section, home UI, or preview page has been built.
- [x] Run ESLint, TypeScript, and production build checks.

## Phase 2 — C3 Navbar and Hero

- [x] Inspect C3 EN/AR desktop and mobile high-fidelity references in light and dark modes, plus the live prototype and Motion Specs.
- [x] Identify and record exact C3 Navbar/Hero node IDs and prototype reaction destinations.
- [x] Implement independent Navbar and Hero components with dedicated CSS modules.
- [x] Add locale-aware EN/AR content, RTL-specific composition, mobile menu, locale switch, theme switch, section links, and responsive Hero layout.
- [x] Apply documented entrance/ambient motion and six-scene cinematic Hero animation with reduced-motion support.
- [x] Implement all six cinematic story scenes with localized EN/AR copy, direct scene controls, timed progression, and reduced-motion behavior.
- [x] Replace the theme script injection with a hydration-safe theme provider to fix the reported React script-tag and server/client theme mismatch errors.
- [x] Add the supplied SVG icon beside a live wordmark and theme-color both through a mask.
- [x] Strengthen the desktop/mobile glass nav and fix Arabic mobile alignment/positioning.
- [x] Replace the see-through mobile dropdown with the C3 full-screen menu overlay for EN/AR and Light/Dark; add level panel, numbered links, auth actions, keyboard handling, and RTL ordering.
- [x] Record supplied logo/Hero image paths and three missing story-card images in `ASSETS_NEEDED.md`.
- [x] Run ESLint, TypeScript, and `git diff --check` after the latest fixes.

At the end of Phase 2, no later home sections, preview pages, routes, or auth overlay forms had been added. Phase 3 below implements only the three sections requested for that phase.

## Phase 3 — C3 Identity, Paths, and Quests

- [x] Identify and inspect the EN/AR desktop/mobile C3 Hi-Fi nodes and matching Design System components for both themes.
- [x] Inspect the C3 Prototype section instances and Motion Specs for card flip, path selection, ambient, and quest completion.
- [x] Implement independent Identity, Paths, and Quests components with dedicated CSS modules; compose after the existing Hero.
- [x] Add localized content, direction-aware compositions, theme-aware backgrounds, responsive behavior, and interactions.
- [x] Copy the supplied transparent Ambient asset and document the remaining manually supplied icon assets.
- [x] Run ESLint, TypeScript, and `git diff --check`.
- [x] Refine the Paths panels to match the supplied C3 composition: one expanded panel, vertical collapsed labels, anchored symbols, and compact path actions.

## Phase 4 — C3 World, Reward, and Achievements

- [x] Identify and inspect the C3 EN/AR desktop/mobile Hi-Fi nodes for Light and Dark themes, plus corresponding Design System and Prototype frames.
- [x] Inspect Motion Specs node `2138:7143` and implement milestone unlock, ticket reveal/reset, badge selection, and viewport-entry reveals with reduced-motion support.
- [x] Implement independent World, Reward, and Achievements components and dedicated CSS modules; compose after Quests on the existing Home page.
- [x] Add locale-specific copy, RTL-aware layout, responsive compositions, and theme-token surfaces.
- [x] Retrieve original World, Reward, and Achievements SVG artwork through Figma `download_assets`, wire the sources into their existing components, and record exact layer IDs and paths.
- [x] Run ESLint, TypeScript, and `git diff --check`.

## Phase 5 — C3 Experience

- [x] Inspect C3 Hi-Fi and Design System Experience compositions for desktop/mobile, EN/AR, and Light/Dark.
- [x] Inspect the C3 Prototype interactions and Motion Specs for section entrance, ambient transitions, and photo drift.
- [x] Implement the responsive Experience section as an independent component with its own CSS module; compose it after Achievements.
- [x] Add the exact English and Arabic C3 copy, locale-specific composition, five original Figma photographs, and theme/viewport-specific transparent Ambient SVGs.
- [x] Add entry, ambient, and photo motion with cleanup and reduced-motion behavior.
- [x] Record Experience frame, layer, prototype, and motion references in `DESIGN_REFERENCES.md` and `MOTION_SYSTEM.md`.
- [x] Run final ESLint, TypeScript, CSS parsing, asset-path validation, and `git diff --check`.

## Phase 6 — C3 Community

- [x] Identify and inspect C3 Community desktop/mobile EN/AR references in Light and Dark, plus C3 Design System scene variants.
- [x] Inspect Prototype Community reveal and Ambient cycle interactions and Motion Specs `2138:7143`.
- [x] Add Community as an independent section after Experience with its own component and CSS module.
- [x] Reproduce localized team challenge, community photographs, and weekly leaderboard using independent RTL composition.
- [x] Download the original high-five photo and transparent Ambient SVG variants from Figma; reuse the matching Group classes photo already in the project.
- [x] Run ESLint, TypeScript, CSS parsing, local asset-path validation, and `git diff --check`.

## Phase 7 — C3 Membership & Plans

- [x] Inspect the EN/AR desktop and mobile Hi-Fi layouts, Light/Dark variants, Design System card states, Prototype interactions, and Motion Specs.
- [x] Implement Membership and Plans together as one independent section with its own component and CSS module; compose it after Community.
- [x] Match localized copy and independent Arabic reading/layout behavior, with distinct Starter, Plus, and Elite designs and Plus selected initially.
- [x] Retrieve the C3 Riyal SVG and all eight locale/theme/viewport transparent Ambient SVG variants; theme the currency mark through its SVG mask.
- [x] Add the documented reveal, ambient, and plan-selection motion with lifecycle cleanup and reduced-motion support.
- [x] Run ESLint, TypeScript, CSS parsing, asset-path validation, and `git diff --check`.

## Phase 8 — C3 Global CTA

- [x] Identify and inspect EN/AR desktop/mobile Hi-Fi and Design System scene references in Light and Dark, plus the corresponding Prototype interactions and Motion Specs.
- [x] Build Global CTA as an independent shared component and add it after page content in the locale application layout; do not duplicate it in Home.
- [x] Add responsive English/Arabic composition, theme-aware CTA surface and button, original outline graphic, and transparent Ambient layers.
- [x] Save Figma-source Ambient and arrow SVGs in `public/images/shared/global-cta/`; `download_assets` was denied by Figma view-only access, so original source URLs from `get_design_context` were used and identical exports deduplicated.
- [x] Run ESLint, TypeScript, CSS parsing, asset-path validation, and `git diff --check`.

## Phase 9 — C3 Global Footer

- [x] Inspect C3 Footer references across desktop/mobile, EN/AR, Light/Dark and identify the Prototype Footer instance and Motion Specs.
- [x] Implement the independent shared Footer with locale-aware column composition, internal section destinations, displayed contact links, and theme-aware social/arrow SVGs.
- [x] Integrate Footer once after Global CTA in the shared locale layout; keep it outside page components.
- [x] Add the documented entrance and back-to-top motion with reduced-motion support and lifecycle cleanup.
- [x] Run ESLint, TypeScript, CSS parsing, asset-path validation, and `git diff --check`.
