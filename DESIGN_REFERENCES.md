# Concept 3 Figma references

**Source:** [ANAN Gym Landing Concepts — After changes](https://www.figma.com/design/ey0NSc6JhioBxCabm4aXux/Anan-Gym-Landing-Concepts---After-changes--)

Figma metadata confirmed these actual page names and IDs. Design extraction was restricted to C3 and the shared project documentation; no Concept 1 or Concept 2 tokens or visual references were used.

## Concept 3 pages

| Page | Figma page ID | Inspected scope |
| --- | --- | --- |
| C3 · Moodboard | `2190:5602` | Concept direction, palette and type samples |
| C3 · Wireframes | `2190:5603` | Desktop/mobile structure and section order |
| C3 · Design System | `3:4` | Light/dark boards, type, grid, spacing, radii, components and image slots |
| C3 · Hi-Fi EN | `2:21` | Desktop and mobile, light/dark variants |
| C3 · Hi-Fi AR | `2:22` | Desktop and mobile, light/dark RTL variants |
| C3 · Prototype | `2125:12` | Main prototype, overlays, cinematic story and Motion Specs |

High fidelity roots inspected: desktop EN `2164:12` and dark `2164:1432`; mobile EN `2164:4307` and dark `2164:5345`; mobile AR `2164:6097` and dark `2164:7097`; desktop AR `2164:2192` and dark `2164:3550`.

Prototype roots include the eight locale/theme/device combinations under `2188:16`, six-scene cinematic story under `2188:19`, overlays under `2188:17` and `2188:18`, and motion specifications at `2138:7143`. The desktop EN/Light prototype has 78 recorded interactions; mobile EN/Light has 65. Locale/theme variants were also inspected and expose the same major controls and section transitions.

## Shared project documentation

Metadata confirmed and content inspected for:

- `00 Cover` — `0:1` (identity and project metadata only; its cover composition is not a C3 reference).
- `01 Design Brief` — `2:2`.
- `02 Research & Benchmarking` — `2:3`.
- `03 Audience & User Needs` — `2:4`.
- `04 User Journey & Flow` — `2:5`.
- `05 Sitemap & Content` — `2:6`.

Shared documentation sets business goals, audiences, content structure, and functional requirements. C3 Figma pages remain the only visual source of truth.

## Navbar and Hero implementation references

All eight C3 Hi-Fi roots were checked for Navbar and Hero placement, direction, and light/dark variants. The nodes below are the actual Navbar and `01 Hero` children discovered from those roots; only C3 nodes were queried.

| View | Hi-Fi root | Navbar node | Hero node |
| --- | --- | --- | --- |
| Desktop EN Light | `2164:12` | `2164:1393` | `2164:13` |
| Desktop EN Dark | `2164:1432` | `2164:1729` | `2164:1433` |
| Mobile EN Light | `2164:4307` | `2164:5307` | `2164:4308` |
| Mobile EN Dark | `2164:5345` | `2164:5635` | `2164:5346` |
| Desktop AR Light | `2164:2192` | `2164:3511` | `2164:2193` |
| Desktop AR Dark | `2164:3550` | `2164:3847` | `2164:3551` |
| Mobile AR Light | `2164:6097` | `2164:7059` | `2164:6098` |
| Mobile AR Dark | `2164:7097` | `2164:7387` | `2164:7098` |

Design context was read for EN desktop light Hero/Navbar (`2164:13`, `2164:1393`) and AR desktop light Hero/Navbar (`2164:2193`, `2164:3511`). Desktop Hero is 1440 × 900; mobile Hero is 390 × 1180. Desktop navigation is 1040 px wide (59 px EN, 61 px AR); mobile navigation is 350 × 54. EN places the wordmark left, while AR places it right and reverses the independently designed navigation/action ordering. Mobile EN has language/theme/menu controls at right; mobile AR places menu/theme/language at left.

The C3 Prototype desktop EN/Light root is `2164:18803`; its `00 Nav` instance is `2164:19100` and `01 Hero` instance is `2164:19689`. Prototype reactions confirm: active nav scrolling uses 0.6 s scroll animation; language and theme switch with 0.35 s dissolve; login/join and Hero Start open their respective sign-up/login prototype overlays with 0.3 s dissolve; Explore scrolls to the Paths section in 0.6 s. Hero's intro and ambient/level-panel transitions are 0.9 s gentle, 3.4 s ease-in-out, and 1.1 s spring respectively. Nav and Hero motion prose is in `C3 · Prototype` → Motion Specs `2138:7143`; `get_motion_context` returned no animated Figma keyframe nodes for the prototype subtree, so the documented prototype reaction timings and Motion Specs are the motion source.

### Mobile menu overlay correction

Figma `C3 · Prototype` → `Overlays · Mobile menu` is `2188:18`. EN Light/Dark frames are `2136:18804` / `2136:18862`; AR Light/Dark frames are `2136:18920` / `2136:18978`. Each uses a full-screen opaque theme surface, a locale-positioned brand/close row, five oversized numbered links, a 250 × 132 px level/XP panel, a full-width Join action, and a two-button login/signup row. The mobile implementation now follows that distinct composition and theme contrast. The main mobile navbar remains the 350 × 54 px component from EN `2164:5307` and AR `2164:7059`.

Hero copy, exact English and Arabic headlines/subheads/CTAs/stats, layout, and the 470 × 620 arched visual slot were inspected on the C3 EN and AR desktop/mobile frames. The photo and official logo remain user-supplied assets; neither was exported from Figma.

## Identity, Paths, and Quests implementation references

The following C3 Hi-Fi EN/AR nodes were identified from metadata and inspected for desktop/mobile compositions. Dark counterparts were inspected for theme surfaces and contrast:

| Section / view | EN Light | EN Dark | AR Light | AR Dark |
| --- | --- | --- | --- | --- |
| Identity desktop | `2164:130` | `2164:1476` | `2164:2286` | `2164:3594` |
| Identity mobile | `2164:4400` | `2164:5388` | `2164:6190` | `2164:7140` |
| Paths desktop | `2164:210` | `2164:1499` | `2164:2366` | `2164:3617` |
| Paths mobile | `2164:4479` | `2164:5407` | `2164:6269` | `2164:7159` |
| Quests desktop | `2164:253` | `2164:1507` | `2164:2409` | `2164:3625` |
| Quests mobile | `2164:4522` | `2164:5415` | `2164:6312` | `2164:7167` |

Design System components inspected: ID Card desktop/mobile EN `2149:4821` / `2149:8185`, mobile AR `2149:9728`; Paths desktop EN/AR `2133:3400` / `2133:5187`; Quest desktop EN/AR `2133:3509` / `2133:5296`. Mobile component frames: Paths EN/AR `2133:6974` / `2133:8709`, Quest EN/AR `2133:7083` / `2133:8818`. These confirm the four path descriptions, ID card front/back content, decorative QR (`2149:4755`), and active/completed/locked quest states. The EN and AR compositions are laid out independently: Identity reverses text/card placement on desktop, Paths places its selected panel on the locale's inline-start side, and Quests reverses its summary/list arrangement.

Matching C3 Prototype instances: Identity EN desktop/mobile `2164:19864` / `2164:22853`, AR desktop/mobile `2164:27362` / `2164:30336`; Paths `2164:20004` / `2164:22989`, AR `2164:27502` / `2164:30472`; Quests `2164:20122` / `2164:23107`, AR `2164:27620` / `2164:30590`. Motion guidance is in Prototype Motion Specs `2138:7143`. The supplied transparent Ambient artwork is used over each section's theme-specific C3 background.

## Cinematic Hero motion follow-up

The requested `Cinematic story · 6 scenes · EN / AR · Light / Dark` section is `2188:19`. Metadata identifies a 9280 × 4140 section containing six 1440 × 900 state frames per language/theme. EN/Light states are `2164:34754`, `2164:35000`, `2164:35246`, `2164:35492`, `2164:35738`, and `2164:35984`; the corresponding AR/Light states are `2164:37706`, `2164:37952`, `2164:38198`, `2164:38444`, `2164:38690`, and `2164:38936`. EN/Dark begins at `2164:36230`; AR/Dark begins at `2164:39182`.

The scenes sequence the large word through `LEVEL UP`, `YOU`, `PATHS`, `BADGES`, `PASSES`, `START`; Arabic: `ارتقِ`, `هويتك`, `مساراتك`, `إنجازاتك`, `عضويتك`, `ابدأ`. Prototype frame reactions advance every 3.8 seconds with Smart Animate, 1.1-second custom spring, and dots/Next controls for direct selection. `get_motion_context` returns no keyframe tracks for Story 1; the scene reactions define the timing. Hero implements the full sequence: athlete image, digital ID card, three training-path images, badge grid, membership-pass cards, and final join/login actions. Arabic headlines, captions, badges, paths, and pass labels are localized. Only the supplied Hero image is available; three path card images are tracked in `ASSETS_NEEDED.md` for user delivery.

The user supplied six screenshot references of the cinematic prototype and reported that the theme control caused both a React-inserted script warning and a hydration mismatch. The theme provider now uses a hydration-safe external theme store: server and first client render both start light, then saved browser preference is synchronized after hydration. Navbar uses this provider directly and no longer renders `next-themes`' injected script.

## Findings that need follow-up

- C3 has separate Figma variable collections `C3 · Color` (Light/Dark) and `C3 · Type` (EN/AR). The Figma file also contains other concepts' collections; they were excluded.
- The C3 EN and AR high fidelity frames contain a brand instance named `C2 Logo` at 133 × 40 px. The shared asset page separately contains the official `logo/anan-sustainability-mono` asset. This naming/source mismatch is recorded; no C2 logo component was copied, and the official mark was not exported.
- The C3 Design System has 126 component sets/definitions in its components section, with locale, viewport, theme, and interaction variants. See `DESIGN_SYSTEM.md` for the named families and key states.
- Figma exposes no local text styles or effect styles. Type values are defined by C3 variables and specimen layers; blur, shadow, and gradient specifications are taken from C3 component/sample nodes.
- The prototype's motion reference contains explicit triggers, timings and easing; see `MOTION_SYSTEM.md`.
- Motion specs say some scenes use a 6-second fallback, while the cinematic story advances every 3.8 seconds. Preserve those as separate behaviors when implementing them.

## World, Reward, and Achievements implementation references

The following section frames are the C3 Hi-Fi EN/AR references. Each locale was inspected in desktop/mobile and Light/Dark variants; prototype frames were separately identified from metadata. No C1/C2 nodes were used.

| Section / view | EN Light | EN Dark | AR Light | AR Dark |
| --- | --- | --- | --- | --- |
| World desktop | `2164:383` | `2164:1534` | `2164:2539` | `2164:3652` |
| World mobile | `2164:4652` | `2164:5442` | `2164:6442` | `2164:7194` |
| Reward desktop | `2164:435` | `2164:1543` | `2164:2591` | `2164:3661` |
| Reward mobile | `2164:4704` | `2164:5451` | `2164:6494` | `2164:7203` |
| Achievements desktop | `2164:464` | `2164:1553` | `2164:2620` | `2164:3671` |
| Achievements mobile | `2164:4733` | `2164:5461` | `2164:6523` | `2164:7213` |

C3 Design System references: Map desktop EN/AR `2133:3671` / `2133:5458`, mobile `2133:7245` / `2133:8980`; Reward desktop `2133:3789` / `2133:5576`, mobile `2133:7363` / `2133:9098`; Badges desktop `2133:4150` / `2133:5937`, mobile `2133:7724` / `2133:9459`.

Prototype instance IDs: World EN desktop/mobile `2164:20458` / `2164:23443`, AR `2164:27956` / `2164:30926`; Reward EN `2164:20573` / `2164:23558`, AR `2164:28071` / `2164:31041`; Achievements EN `2164:20727` / `2164:23712`, AR `2164:28225` / `2164:31195`. Dark prototype counterparts: EN desktop `2164:24785`–`2164:24787`, EN mobile `2164:24799`–`2164:24801`, AR desktop `2164:32256`–`2164:32258`, AR mobile `2164:32270`–`2164:32272`. Prototype metadata root: `2188:16`.

Motion text was inspected at C3 Prototype → Motion Specs `2138:7143`: milestone unlock uses a 0.8 s spring; ticket reveal uses a 0.45 s spring followed by a 0.7 s spring; achievement selection uses a 0.5 s spring; section headline words enter at 0.22 s per word. `get_motion_context` returned no keyframe tracks for the prototype. The implementation follows these timings with CSS transitions/state and viewport-entry observers; all reveal and interaction motion honors reduced-motion preferences. The Figma interaction-context endpoint was unavailable in the connected tool session, so the recorded Motion Specs text and identified prototype instances were used for interaction details.

Original artwork was retrieved using the official Figma `download_assets` tool from the inspected component layers: World desktop path layers `2133:3590`, `2133:3592`, `2133:3594` and unlocked segment `2133:3638`; mobile path layers `2133:7164`, `2133:7166`, `2133:7168` and unlocked segment `2133:7212`; milestone illustrations `2133:3596`, `2133:3603`, `2133:3610`, `2133:3624`, `2133:7170`, `2133:7177`, `2133:7184`, `2133:7198`, lock `2133:3627`, and CTA arrow `2133:3622`. Reward assets came from `2133:3730`, `2133:7304`, `2133:3741`, `2133:7315`, and `2133:3745`. Achievement composite SVGs came from desktop layers `2133:3837` and `2133:3850` and mobile layers `2133:7411` and `2133:7424`; the remaining badges consist of native Figma circles, polygons, text, and rounded rectangles rather than separate image assets.

The dark locked-route variants were retrieved from the dark Hi-Fi World map instances `2164:1542` (desktop) and `2164:5450` (mobile), preserving the lighter dotted-route stroke used over the dark surface.

## Experience implementation references

The C3 Hi-Fi Experience frame was identified as `08 Experience`. All four locale/theme desktop compositions and all four mobile compositions were inspected:

| View | Hi-Fi node |
| --- | --- |
| Desktop EN Light / Dark | `2164:541` / `2164:1560` |
| Mobile EN Light / Dark | `2164:4810` / `2164:5468` |
| Desktop AR Light / Dark | `2164:2694` / `2164:3678` |
| Mobile AR Light / Dark | `2164:6597` / `2164:7220` |

Matching C3 Design System scenes: EN desktop/mobile `2164:20937` / `2164:23922`, AR desktop/mobile `2164:28423` / `2164:31393`. Prototype instances: EN Light desktop/mobile `2164:20938` / `2164:23923`, EN Dark `2164:24788` / `2164:24802`, AR Light `2164:28424` / `2164:31394`, AR Dark `2164:32259` / `2164:32273`.

Desktop EN Light source photo instances are `2164:557` (Strength), `2164:581` (Cardio), `2164:593` (Group classes), `2164:569` (Personal training), and `2164:605` (Recovery); their original image-fill layers are respectively `2164:551`, `2164:575`, `2164:587`, `2164:563`, and `2164:599`. Original source images were retrieved through Figma MCP `download_assets` and saved as five local files under `public/images/home/experience/`.

The transparent Ambient artwork is the C3 `Ambient` component instance `2164:641`, built from phase symbol `2164:610` and its orb/ribbon vectors `2164:611`–`2164:618`. Theme, locale, and viewport-specific source SVGs are saved in `public/images/home/experience/ambient-*.svg`.

Prototype interaction data was inspected on `2164:20938`: section entry uses `MOUSE_ENTER` or a 6-second fallback and a 0.8-second gentle transition (`2164:20981`, `2164:20982`); Ambient cycles over 3.4 seconds ease-in-out (`2164:638`); each photo drifts over 5.5 seconds ease-in-out (`2164:555`, `2164:567`, `2164:579`, `2164:591`, `2164:603`). `get_motion_context` returned an empty animated-node list, so the prototype interaction data and Motion Specs `2138:7143` are the source for the implementation's section reveal, ambient loop, and photo drift. All animation supports `prefers-reduced-motion`.

## Community implementation references

The C3 Community frame is `09 Community`. All four locale/theme combinations were inspected at desktop and mobile breakpoints:

| View | EN Light | EN Dark | AR Light | AR Dark |
| --- | --- | --- | --- | --- |
| Desktop | `2164:650` | `2164:1590` | `2164:2768` | `2164:3708` |
| Mobile | `2164:4919` | `2164:5498` | `2164:6671` | `2164:7250` |

The Desktop/mobile C3 Design System scene references are EN `2164:21121` / `2164:24106` and AR `2164:28607` / `2164:31577` (Hidden, Intro, and Shown states). The live prototype instances are EN Light desktop/mobile `2164:21122` / `2164:24107`, EN Dark `2164:24789` / `2164:24803`, AR Light `2164:28608` / `2164:31578`, and AR Dark `2164:32260` / `2164:32274`.

Source layers identified from metadata: EN Light desktop high-five photo `2164:707`, group class photo `2164:708`, and transparent Ambient phase `2164:709`; EN Light mobile Ambient phase `2164:4978`; AR Light desktop/mobile Ambient phases `2164:2827` / `2164:6730`. Matching dark Ambient artwork was inspected from the section-specific Ambient layers `2164:1591`, `2164:5499`, `2164:2858`, and `2164:7251`. The original photo from `2164:707` is saved at `public/images/home/community/team-high-five.png`. The photo from `2164:708` has the same SHA-1 as the existing `public/images/home/experience/group-classes.png` and reuses that file. Theme, locale, and viewport-specific transparent Community SVGs are in `public/images/home/community/ambient-*.svg`.

Arabic composition was inspected independently: desktop headline and leaderboard occupy the left half while the photos sit on the right; mobile places the headline at the upper right, the large team photo centered/right, the smaller class photo at lower left, and the leaderboard beneath. Copy and leaderboard order follow the C3 Arabic frames.

## Membership & Plans implementation references

Membership is the single C3 `10 Membership` section. Desktop/mobile EN/AR Light and Dark frames were inspected independently; Arabic Desktop retains C3's right-to-left card order while both mobile layouts stack Starter, Plus, and Elite in that order.

| View | EN Light | EN Dark | AR Light | AR Dark |
| --- | --- | --- | --- | --- |
| Desktop Hi-Fi | `2164:749` | `2164:1650` | `2164:2867` | `2164:3768` |
| Mobile Hi-Fi | `2164:5018` | `2164:5558` | `2164:6770` | `2164:7310` |
| Desktop Prototype | `2164:21431` | `2164:24790` | `2164:28917` | `2164:32261` |
| Mobile Prototype | `2164:24412` | `2164:24804` | `2164:31883` | `2164:32275` |

Plan instances on Hi-Fi EN desktop are Starter `2164:757`, Plus `2164:789`, and Elite `2164:825`; Arabic counterparts are `2164:2875`, `2164:2907`, and `2164:2943`. The shared C3 Design System membership boards are EN/AR desktop `2133:4529` / `2133:6316` and EN/AR mobile `2133:8103` / `2133:9838`. These contain the distinct Starter, Plus, and Elite treatments and their selected states. The Riyal vector comes from the C3 Design System Riyal layer `2133:4338`; its downloaded SVG is applied as a CSS mask so its visible color follows each plan's foreground across themes. The original transparent Ambient phase layer is `2164:858`, in the section Ambient frame `2164:889`; matching theme/locale/viewport exports are saved in `public/images/home/membership-plans/ambient-*.svg`.

The Prototype uses the same C3 Motion Specs frame `2138:7143`: section intro is 0.8 s Gentle, Ambient phases cycle over 3.4 s ease-in-out, and plan selection uses a 0.5 s spring (mass 1, stiffness 220, damping 24). The prototype's CTA opens an account overlay (`2169:11618`), which belongs to a separate form surface and is outside this section-only implementation; the section CTA selects its plan and reflects the selected state.

## Global CTA implementation references

The C3 `11 Final CTA` frames were identified from metadata and inspected for Desktop/Mobile, EN/AR, and Light/Dark variants:

| View | EN Light | EN Dark | AR Light | AR Dark |
| --- | --- | --- | --- | --- |
| Desktop Hi-Fi | `2164:898` | `2164:1664` | `2164:3016` | `2164:3782` |
| Mobile Hi-Fi | `2164:5165` | `2164:5570` | `2164:6917` | `2164:7322` |
| Desktop Prototype | `2164:21596` | `2164:24791` | `2164:29082` | `2164:32262` |
| Mobile Prototype | `2164:24575` | `2164:24805` | `2164:32046` | `2164:32276` |

The C3 Design System scene boards are EN/AR Desktop `2164:21595` / `2164:29081` and EN/AR Mobile `2164:24574` / `2164:32045`; their `Hidden`, `Intro`, and `Shown` states confirm the copy rise and outlined level graphic. Ambient layers are EN Desktop `2164:941` / `2164:1665`, EN Mobile `2164:5208` / `2164:5571`, AR Desktop `2164:3059` / `2164:3783`, and AR Mobile `2164:6960` / `2164:7323` (Light / Dark). The corresponding English arrow layers are `2164:907`, `2164:1675`, `2164:5174`, and `2164:5581`; Arabic arrows are `2164:3025`, `2164:3792`, `2164:6926`, and `2164:7332`.

## Global Footer implementation references

The Footer composition was identified from the C3 Hi-Fi roots and inspected in desktop/mobile, EN/AR, Light/Dark variants. The corresponding C3 Design System Light board is `2137:463`; it was reviewed for approved color, type, and surface tokens (it does not contain a separate Footer component board).

| View | Hi-Fi Footer node |
| --- | --- |
| Desktop EN Light / Dark | `2164:950` / `2164:1677` |
| Desktop AR Light / Dark | `2164:3068` / `2164:3795` |
| Mobile EN Light / Dark | `2164:5217` / `2164:5583` |
| Mobile AR Light / Dark | `2164:6969` / `2164:7335` |

The desktop EN/Light prototype Footer instance is `2164:21726`; its back-to-top control is `I2164:21726;2164:21722` and scrolls to Hero `2164:19689` over 0.6 seconds with ease-in-out. Footer entry transitions to Intro over 0.8 seconds with Gentle easing, triggered on pointer entry or after 6 seconds. Shared Motion Specs are in C3 Prototype node `2138:7143`.

Footer visual asset layers are sourced from the inspected EN/Light C3 Footer: brand instance `I2164:951;2042:2298` and wordmark `I2164:951;2042:2303`; original social SVGs (Instagram `2164:965`, X `2164:968`, TikTok `2164:971`, Snapchat `2164:974`, YouTube `2164:977`) and back-to-top arrow `2164:1009`. The official `download_assets` endpoint refused export because this Figma file is view-only. The original social/arrow SVG URLs exposed by `get_design_context` were saved locally. The branded footer logo export contained a large embedded raster payload, so the existing supplied vector mark at `public/images/shared/anan-sustainability-mono.svg` is reused with a live C3 wordmark instead of that export. Figma does not specify social profile or legal-policy URLs; only internal section navigation and displayed contact destinations are wired.

Motion guidance comes from Prototype Motion Specs `2138:7143` and the Desktop EN/Light CTA reactions: section enters on pointer entry or a 6-second fallback, then uses a 0.8-second Gentle transition (`2164:21617`, `2164:21618`); Ambient begins after 0.05 s and cycles over 3.4 s ease-in-out (`2164:938`); the Join CTA opens the signup overlay over 0.3 s ease-out (`2169:12586`). The image export endpoint for `download_assets` rejected access because this Figma account has view-only permission. The original Ambient and arrow SVGs returned directly by `get_design_context` were saved locally; duplicate theme/language exports with identical file contents were deduplicated. Light mode retains the C3 accent-blue surface; the dark surface uses the C3 dark base with the matching transparent Ambient artwork to meet the requested theme contrast. The Join action points to the existing localized Membership section because the signup overlay is outside this implementation scope.
