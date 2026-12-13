# C3 Motion System

Source: `C3 · Prototype` → `Motion specs`, node `2138:7143`. Keep motion within each owning section or component, clean up animation resources when React components unmount, and honor `prefers-reduced-motion`.

| Interaction | Trigger | C3 behavior | Timing / easing |
| --- | --- | --- | --- |
| Floating navigation | Page load | Fade in and settle from −12 px | 0.6 s ease-out |
| Mobile menu | Open/close tap | Sheet slides up; links follow | 0.5 s ease-out |
| Hero entrance | Page load | Copy rises; “LEVEL UP” slides behind visual; glass panels settle | 0.9 s gentle, then 1.0 s spring |
| Ambient glow | Continuous | Orbs and light ribbons drift and breathe behind sections | 3.4 s ease-in-out loop |
| Digital ID | Hover/tap | Lift and tilt on hover; tap flips to badges and QR | 0.5 s spring (220/24) |
| Cinematic story | Auto / next / dots | Six scenes; type slides, cards fly in, glow drifts | Auto every 3.8 s; 1.1 s spring (170/24) |
| Fitness path | Tap a panel | Selected panel expands, others compress, copy fades in | 0.6 s spring |
| XP progress | Panel appears | Progress fills from 35% to 78% | 1.1 s spring, 0.8 s delay |
| Quest completion | Tap “Log it” | Row completes, bar fills, check pops | 0.5 s spring |
| Milestone unlock | Tap “Unlock next” | Path lights up and next node opens | 0.8 s spring |
| Mystery ticket | Drag or tap | Ticket lifts/tears away; reward rises; reset returns it | 0.45 s spring, then 0.7 s spring |
| Achievement details | Tap badge | Badge lifts and detail panel swaps content | 0.5 s spring |
| Typed headline | Section enters | Words appear one by one with inline badges | 0.22 s per word |
| Cards fly and settle | Section enters | Photos and passes fly in rotated, then land | 1.0 s spring |
| Membership selection | Tap a pass | Pass lifts; ring and check appear | 0.5 s spring |
| Theme/language switch | Tap toggle | Cross-fade to matching frame; theme retains scroll | 0.5 s ease-in-out |
| Log in / sign up | Nav or CTA tap | Glass sheet fades in; switch link swaps forms | 0.3 s ease-out |
| Back to top | Footer button | Smooth scroll to hero | 0.6 s ease-in-out |
| Active navigation | Nav link tap | Link becomes bold with soft blue pill; scrolls to section | 0.3 s ease-out + 0.6 s scroll |
| Photo drift | Continuous | Slow zoom and pan within image frame | 5.5 s ease-in-out loop |

The general section-entry note says to play when a section enters, with mouse-enter and 6-second fallback in the design-system note. The story's separate cadence is 3.8 seconds. For production, use scroll entry as specified by the motion board; disable nonessential loops and transforms for reduced motion.

## Live prototype interaction check

Figma reactions were inspected on the desktop and mobile EN/Light and AR/Light main prototype frames. The desktop EN/Light frame contains 78 reactions; mobile EN/Light contains 65. The recorded flows include:

- Hero enters to `Intro` in 0.9 s; section scenes use mouse-enter and timeout triggers with 0.8 s Smart Animate transitions.
- Main buttons open signup (`DISSOLVE`, 0.3 s) or scroll to Paths (`SCROLL_ANIMATE`, 0.6 s).
- ID card hover reaches its hover state in 0.45 s; click flips it in 0.6 s.
- Path selection transitions in 0.6 s, quests complete in 0.5 s, milestone unlocks in 0.8 s, and the reward drag/tap starts in 0.45 s.
- XP state animates in 1.1 s, ambient phase changes in 3.4 s, badges switch in 0.5 s, and photo drift is 5.5 s.
- Login/signup overlays close or switch forms; mobile menu items close the sheet and navigate.

The Figma reaction payload exposes `AFTER_TIMEOUT` on scene components but does not expose a numeric delay on those triggers. The 6-second fallback remains documented from the C3 Motion Specs text and should be confirmed against the live prototype before implementation.

## Navbar and Hero phase

The active implementation follows the motion board at `2138:7143` and the desktop EN/Light prototype reactions in `2164:18803` (`00 Nav` `2164:19100`, `01 Hero` `2164:19689`). Navbar enters from −12 px over 0.6 s ease-out. Hero copy and the large LEVEL UP word enter over 0.9 s; the visual and glass panels settle over about 1.0–1.1 s. Ambient CSS orbs/orbit breathe on the 3.4 s documented loop. The full-screen mobile menu opens over 0.35 s and closes through Escape, its close control, or link selection. It locks page scrolling and traps keyboard focus while open. All section animations are disabled under `prefers-reduced-motion`.

`get_motion_context` returned an empty animated-node list for the live prototype root; keyframe motion is described in the Motion Specs frame and prototype reactions instead. The prototype's login/signup destinations are overlays (`2169:11522` and `2169:11618`); those separate form surfaces are outside the current Navbar/Hero-only phase.

The six-scene C3 story at `2188:19` uses `AFTER_TIMEOUT` every 3.8 s and advances through its state frames with a 1.1 s Smart Animate custom spring. The Hero implements the six full visual scenes (athlete image, digital ID card, training paths, badges, passes, final CTA), with the corresponding EN/AR story words and captions. Each scene auto-advances after 3.8 s; dot, Next, and Replay controls are available. Scene timers are reset on scene selection and cleared on change/unmount. Auto-advance pauses whenever `prefers-reduced-motion` matches; the preference change is observed while mounted.

## Identity, Paths, and Quests

Prototype instances and corresponding Hi-Fi/Desktop/Mobile references are listed in `DESIGN_REFERENCES.md`. The section components trigger their reveal once at viewport entry using an `IntersectionObserver`, then disconnect it; cleanup also disconnects on unmount. The supplied transparent ambient art sits over the theme-specific C3 surface.

- Digital ID flips between its front and collection back on tap/click over 0.5 s (Motion Specs spring 220/24). Hover lift is enabled for fine pointers.
- Selecting a fitness path expands it while compressing the other panels over 0.6 s with spring-like easing; the selected copy fades into place. Selection works by keyboard and touch.
- Quest progress fills when visible. The initial Figma summary is 3 of 5 and 640 XP. “Log it” completes an active row, animates the check, and updates count/XP over 0.5 s; locked rows remain inactive.
- Reduced motion removes ambient loops and nonessential transforms/transitions. These sections use CSS animation and React state only, with observer resources cleaned up.

## World, Reward, and Achievements

Reference frames and node IDs are listed in `DESIGN_REFERENCES.md`. The relevant Motion Specs are inside C3 Prototype at `2138:7143`; `get_motion_context` returned an empty animated-node list for these sections.

- The World map reveals on section entry. “Unlock next” illuminates the path and opens the next node over 0.8 s with a spring-like cubic-bezier; the route artwork switches to its unlocked state.
- The Reward handle supports pointer drag, tap, and keyboard. Reaching the reveal threshold lifts/tears away the ticket over 0.45 s, then brings in the prize over 0.7 s. Reset returns the sealed state. Pointer capture is released on completion/cancel; the browser releases the capture if the component unmounts.
- Achievement badges are keyboard/touch buttons. Selecting one applies the 0.5 s lift state and swaps the detail card. Only the first badge has detail content in C3; other selection states retain their badge label/art without invented criteria.
- Headlines and section visuals reveal as each section enters view, then the observer disconnects. All section transitions and transforms are disabled or made instantaneous for `prefers-reduced-motion`.

## Experience

Figma Hi-Fi frames, Design System scenes, and Prototype node IDs are recorded in `DESIGN_REFERENCES.md`. Prototype interactions identify a section reveal on pointer entry or after 6 seconds, a 0.8-second gentle transition, the ambient cycle at 3.4 seconds ease-in-out, and 5.5-second ease-in-out photo drift. The component also reveals as it enters the viewport and cleans up the observer and fallback timer on unmount. Its decorative ambient art and photos drift continuously; the cards fly in with staggered spring-like settles. Reduced-motion preferences stop ambient/photo loops and show the resting layout without entrance transforms.

## Community

Community references and node IDs are listed in `DESIGN_REFERENCES.md`. The C3 live prototype triggers its section entrance on pointer entry or after 6 seconds and transitions to Intro over 0.8 seconds with Gentle easing. The Ambient layer begins its 3.4-second ease-in-out cycle after 0.05 seconds. Community photos use the 5.5-second ease-in-out drift from the shared Motion Specs. The implementation also reveals on viewport entry, cleans up its observer and fallback timer, and disables ambient/photo loops for reduced-motion preferences.

## Membership & Plans

Prototype frames are recorded in `DESIGN_REFERENCES.md`. The Membership intro reveals on viewport entry or pointer entry, with a 6-second fallback and an 0.8-second Gentle transition. The transparent Ambient layer follows the 3.4-second ease-in-out phase cadence. Selecting a plan transitions its selected border, card elevation, and CTA state over 0.5 seconds using the documented spring (mass 1, stiffness 220, damping 24). The selected plan begins as Plus, matching C3. Account signup overlays are outside this section phase; the plan CTA updates the selection state. Reveal observers and fallback timers are cleaned up on unmount, and reduced-motion disables the Ambient loop and entrance/selection transforms.

## Global CTA

Global CTA uses the C3 `11 Final CTA` scene and Prototype Motion Specs `2138:7143`. It reveals on viewport entry, pointer entry, or a 6-second fallback with a 0.8-second Gentle transition; the copy rises while the outlined level number settles. The transparent Ambient art starts after 0.05 seconds and drifts on the 3.4-second ease-in-out cycle. The CTA button has a brief hover lift. Motion observers and timers are cleaned up, and the Ambient loop and entrance transforms are disabled for reduced motion. Figma's Join action targets the signup overlay with a 0.3-second ease-out; the existing app has no signup surface, so this action currently links to the localized Membership section.

## Global Footer

Footer references and Prototype instance `2164:21726` are recorded in `DESIGN_REFERENCES.md`. It reveals on viewport entry or pointer entry, with a 6-second fallback and the documented 0.8-second Gentle transition. The back-to-top control scrolls to the Hero in 0.6 seconds with ease-in-out. The viewport observer and fallback timer are cleaned up on unmount; an in-progress scroll animation is canceled on unmount or when replaced. Reduced-motion preferences show the footer in its resting state and make back-to-top immediate.
