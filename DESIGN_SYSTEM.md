# ANAN Gym — Concept 3 design system

**Source:** Figma `C3 · Design System` (`3:4`), verified against `C3 · Hi-Fi EN` (`2:21`), `C3 · Hi-Fi AR` (`2:22`), and the C3 prototype. Values below are from the C3-owned Figma variables and specimen/component nodes. No C1 or C2 values are included.

Implementation lives in `src/styles/tokens.css`, imported by `src/app/globals.css`, with Tailwind CSS v4 theme aliases. Runtime theme (`data-theme`) and locale (`lang`/`dir`) are independent.

## Semantic colors

Hex colors with alpha use the Figma color value's alpha channel. Light and Dark are modes of the same Figma C3 collection.

| Token | Light | Dark |
| --- | --- | --- |
| `bg/base` | `#FDFBF9` | `#040333` |
| `bg/surface` | `#FFFFFF` | `#0C0B47` |
| `bg/sunken` | `#F3F0FA` | `#02021F` |
| `bg/inverse` | `#040333` | `#FDFBF9` |
| `glass/fill` | `#FFFFFF / 60%` | `#1B1A66 / 50%` |
| `glass/fill-strong` | `#FFFFFF / 82%` | `#1B1A66 / 80%` |
| `glass/border` | `#FFFFFF / 85%` | `#C9CCFF / 16%` |
| `text/primary` | `#040333` | `#FDFBF9` |
| `text/secondary` | `#4B4A70` | `#B9BAE3` |
| `text/muted` | `#86859F` | `#7E7FAE` |
| `text/inverse` | `#FDFBF9` | `#040333` |
| `text/on-accent` | `#040333` | `#040333` |
| `accent/blue` | `#5FB9F1` | `#5FB9F1` |
| `accent/tangerine` | `#9B5CE6` | `#BA84F3` |
| `accent/lavender` | `#BA84F3` | `#BA84F3` |
| `accent/portage` | `#90A2F9` | `#90A2F9` |
| `accent/blue-soft` | `#5FB9F1 / 16%` | `#5FB9F1 / 16%` |
| `accent/tangerine-soft` | `#BA84F3 / 18%` | `#BA84F3 / 18%` |
| `accent/lavender-soft` | `#BA84F3 / 20%` | `#BA84F3 / 18%` |
| `accent/portage-soft` | `#90A2F9 / 22%` | `#90A2F9 / 18%` |
| `border/subtle` | `#040333 / 8%` | `#FFFFFF / 9%` |
| `border/strong` | `#040333 / 20%` | `#FFFFFF / 22%` |
| `shadow/soft` | `#262073 / 10%` | `#000000 / 45%` |
| `accent/blue-text` | `#1C6FAE` | `#7CC8F5` |
| `accent/lavender-text` | `#7A3FC4` | `#CDA6F7` |
| `accent/portage-text` | `#4256C9` | `#AAB8FB` |
| `accent/blue-display` | `#2E8FD6` | `#5FB9F1` |
| `accent/lavender-display` | `#9B5CE6` | `#BA84F3` |
| `accent/portage-display` | `#6176EE` | `#90A2F9` |

The moodboard calls out Picton Blue `#5FB9F1`, Portage `#90A2F9`, Lavender `#BA84F3`, Black Rock `#040333`, and Romance `#FDFBF9`. Figma's semantic variables, including separate text-safe/display accents, are the implementation source.

## Typography

| Role | English | Arabic | Line height (EN / AR) | Weight / spacing |
| --- | ---: | ---: | ---: | --- |
| Hero | 120 px | 84 px | 94% / 118% | Display Bold 700; display tracking −3% |
| Display | 72 px | 52 px | 94% / 118% | Display Bold 700; display tracking −3% |
| H2 | 56 px | 40 px | 94% / 130% | Display Bold 700; display tracking −3% |
| H3 | 28 px | 24 px | 115% / 130% | Display Bold 700; display tracking −3% |
| Title | 20 px | 18 px | 115% / 130% | Display Bold 700 |
| Body L | 18 px | 18 px | 150% / 165% | Body Regular 400 |
| Body | 16 px | 16 px | 150% / 165% | Body Regular 400 |
| Label | 13 px | 13 px | 150% / 165% | Body; C3 button sample is Display Bold 700, 14 px, +6% tracking |
| XP | 48 px | 40 px | Component-specific | Display |

- English display: Space Grotesk; English body: Manrope.
- Arabic display: Alexandria; Arabic body: Readex Pro.
- C3 mobile type variables: Hero EN/AR `54/40 px`; Display `40/30 px`; H2 `34/27 px`; H3 `22/20 px`.
- The C3 `Type` variables specify font families and sizes, but not a full weight axis for every role. Specimens show 700 for display and 400 for body; intermediate weights are loaded for later component use, not claimed as a role spec.
- The moodboard's standalone “LEVEL UP” specimen uses −5% tracking. Role tokens use −3% as shown in the type specimen.
- Font files are loaded through `next/font/google` with swap display and Arabic subsets. Build-time font download availability is an environment dependency.

## Spacing, grid, containers, radii

- Spacing specimens: `4, 8, 12, 16, 24, 32, 48, 64, 96, 140 px`; C3 Type variable `space/section` is `160 px` in both locale modes.
- Desktop reference grid: 1440 px viewport, 12 columns, 96 px outer margin, 24 px gutter.
- Mobile reference grid: 390 px viewport, 4 columns, 20 px outer margin, 12 px gutter.
- Sampled radii: `14, 22, 28, 32 px`, and pill `999 px`. The C3 Type variables separately define card `28 px` and pill `999 px`.
- These viewports are Figma reference sizes; they are not fixed page widths. CSS and future layouts should remain fluid between them.

## Glass, borders, shadows, gradients

- Glass specimen levels: Glass 1 uses 24 px background blur with the board's stated 65% surface opacity; Glass 2 uses 40 px blur and 85% opacity; solid surfaces are for long copy, plans, and forms.
- C3 semantic fill variables independently specify 60% and 82%. Both values are retained: use the semantic variable when applying `glass/fill`; the 65%/85% figures describe the specimen levels. This is a Figma source difference, not a rounded conversion.
- Measured sample shadows: Glass 1 `0 14px 32px #1A1A21 / 6%`; Glass 2 `0 24px 56px #1A1A21 / 10%`; solid `0 24px 48px #1A1A21 / 8%`. C3 nav adds a white 50% inset highlight and `0 14px 40px #050333 / 12%` shadow with 40 px blur.
- C3 gradients are component paints, not variables or local effect styles. The `Chip` paint runs `#90A2F9` to `#BA84F3` horizontally. The C3 nav sheen uses white stops at 30% and 4% with transform `[[0,1,0],[-1,0,1]]`. The pass sheen uses transparent white, 32% white at 45%, then transparent white at 55%, with transform `[[0.8,0.6,-0.1],[-0.6,0.8,0.3]]`.
- No local Figma text styles or effect styles are defined. Values above were read from C3 nodes and variables. Other unique gradient/effect patterns should be checked against their owning C3 component before implementation.
- C3 button samples do not define visual hover, pressed, or disabled variants. The code keeps a visible keyboard-focus outline and disabled cursor; add new interaction styling only after confirming the corresponding C3 behavior.

## Defined component foundations

The C3 system section contains 126 definitions/component sets. The code foundation implements only self-contained UI primitives; it does not create website sections or navigation.

- `Button` (`src/components/ui/button/`): `journey`, `log`, `explore`, and `glass` samples; each is pill-shaped with 26 px horizontal padding. English reference heights are 54, 50, 53, and 52 px respectively. English sample text is 14 px Space Grotesk Bold with +6% letter spacing; the inspected Arabic “Choose path” button is 14 px Alexandria Bold, 130% line height, 0% tracking, and 54 px high. The journey sample includes a 20 px arrow, optional in code.
- `GlassSurface` (`src/components/ui/glass-surface/`): semantic standard/strong glass fills with the matching 24/40 px blur and sample shadow.
- `ProgressBar` (`src/components/ui/progress-bar/`): the C3 XP panel shows an 8 px track with 4 px radius, 260 px specimen width, blue fill, and Start/Filled examples at 35% and 78%.

Other C3 component families include Ambient, Badges, ID card, Level panel, Map, Nav, Pass, Paths, Photo, Quest, Reward, Scene, and Typing title. Their sets contain states for phase, selected badge, front/back and hover, XP start/filled, map stage, nav active/expanded, pass tier/selection, open path, photo zoom, quest state, reward state, and scene/typing steps. Implement these in the phase that needs them and inspect each node there.

## Tailwind CSS v4 integration

`src/styles/tokens.css` holds the semantic Light/Dark values and locale-sensitive typography. `src/app/globals.css` imports Tailwind v4 and maps C3 colors, families, typography roles, spacing, radii, and glass shadows into `@theme inline` utilities. Theme uses `data-theme`; locale uses `lang`/`dir`. Keep new values centralized and tied to an inspected C3 source.
