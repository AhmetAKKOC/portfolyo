---
name: Ahmet Akkoç Portfolio
description: A one-page portfolio staged as a lighting plot on a cyclorama, night to day to blackout, with a photoreal moon.
colors:
  cyc-black: "#05060a"
  case-band: "#08090e"
  cue-rail-night: "#08080b"
  cobalt-horizon: "#1d3fbf"
  dawn-rose: "#e5878f"
  day-wash: "#f4efe6"
  cue-rail-day: "#cfccc6"
  night-ink: "#ede8dd"
  night-mute: "#b9bdd0"
  day-ink: "#15151a"
  day-mute: "#54535b"
  dawn-ink: "#3a2a30"
  rule-night: "rgba(237, 232, 221, 0.18)"
  rule-day: "rgba(21, 21, 26, 0.16)"
typography:
  display-hero:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "clamp(76px, 12.5vw, 196px)"
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: "0em"
  display-curtain:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "clamp(60px, 9.4vw, 152px)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "0em"
  display:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "clamp(52px, 7vw, 112px)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "clamp(44px, 4.6vw, 76px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0em"
  subhead:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "clamp(30px, 3vw, 44px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  cue-code:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
    fontFeature: "\"tnum\""
  lead:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.2vw, 32px)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  none: "0px"
  focus: "2px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 3.4vw, 48px)"
  cue-rail: "64px"
  grid-gap: "28px"
  row: "30px"
  head-gap: "64px"
  section-break: "120px"
  band-top: "140px"
components:
  button-solid:
    backgroundColor: "{colors.night-ink}"
    textColor: "{colors.cyc-black}"
    rounded: "{rounded.pill}"
    padding: "15px 24px"
  button-solid-hover:
    backgroundColor: "#ffffff"
    textColor: "{colors.cyc-black}"
  button-quiet:
    textColor: "{colors.night-ink}"
    rounded: "{rounded.pill}"
    padding: "15px 8px"
  button-line-day:
    textColor: "{colors.day-ink}"
    rounded: "{rounded.pill}"
    padding: "15px 24px"
  button-line-day-hover:
    backgroundColor: "{colors.day-ink}"
    textColor: "{colors.day-wash}"
  mail-pill:
    textColor: "{colors.night-ink}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  mail-pill-hover:
    backgroundColor: "{colors.night-ink}"
    textColor: "{colors.cyc-black}"
  copy-chip:
    textColor: "{colors.night-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "9px 16px"
  cue-rail:
    backgroundColor: "{colors.cue-rail-night}"
    textColor: "{colors.night-ink}"
    height: "{spacing.cue-rail}"
  cue-rail-day:
    backgroundColor: "{colors.cue-rail-day}"
    textColor: "{colors.day-ink}"
  case-band:
    backgroundColor: "{colors.case-band}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.none}"
    padding: "clamp(28px, 4vw, 64px)"
---

# Design System: Ahmet Akkoç Portfolio

## Overview

**Creative North Star: "The Lighting Plot"**

The page is not a layout with a dark theme; it is a stage running one lighting plot. A fixed WebGL cyclorama sits behind every section and is the only real background. Scrolling scrubs a float position through five keyframes (night, first light, dawn, day, blackout), and everything on the cloth (cobalt horizon band, rose dawn bleed, warm day wash, stars, the floor, the moon's phase and placement) interpolates between them. Content is laid over that light, not boxed against it. The one focal object is a photoreal moon shaded from NASA LRO colour and LOLA relief, lit by a moving sun so its terminator reads as real topography; at blackout the sun swings behind the camera and the moon returns full, as a curtain call.

The typographic voice is borrowed from a lighting desk: compressed stencil capitals for names, section titles, cue codes and counts, and a calm humanist sans for everything that is read. Density is low and generous; sections hold the viewport while their cue holds, and each cue change happens over open sky. Interaction is quiet and physical: a pill button nudges its arrow, an image drifts 2.5%, the rose cue bar sweeps under the active section, the moon can be dragged (libration) and springs back.

The build refuses the default dark portfolio: no floating glow blob, no grid of equal rounded cards, no shadow-lifted panels. Depth comes from light, and the only glow on the page is the moon's own faint atmospheric halo.

**Key Characteristics:**
- One fixed light source for the whole page: a cyclorama shader driven by scroll position through five named cues.
- Ink flips with the light: pale night ink on night, first light, case bands and blackout; near-black day ink on the dawn sky and the day wash.
- Stencil caps are called out like cues; Manrope does all the reading.
- Square structural edges, fully round pressables, hairline rules instead of containers.
- Motion on one long-tail ease; reduced motion gets the same stage, static.

## Colors

A night palette of near-black and pale bone, lit by exactly three stage colours that only ever appear as light: cobalt, rose and the warm day wash.

### Primary
- **Cobalt Horizon** (`cobalt-horizon`): the low horizon band of the cyclorama, strongest at first light and bleeding faintly up the cloth. It lives in the shader (and in the no-WebGL CSS stand-in gradient), never as a UI fill. It is the colour of "lit": once cobalt is up, the wall is never flat black.

### Secondary
- **Dawn Rose** (`dawn-rose`): the dawn bleed above the cobalt band, which carries the whole Work cue. In the interface it is the cue colour: the active cue-rail bar, the focus ring, text selection and the contact email underline. Nowhere else.

### Tertiary
- **Day Wash** (`day-wash`): the warm paper-white the cyc fades to at the Day cue, grading toward neutral grey near the top of the cloth. In the UI it is the inverse text on day-ink hovers and the skip link ground.

### Neutral
- **Cyc Black** (`cyc-black`): the depthless black of the unlit stage; page background and the ink of solid buttons.
- **Case Band** (`case-band`): the slightly lifted black of the work case-study bands that sit on the rose sky.
- **Cue Rail Night / Cue Rail Day** (`cue-rail-night`, `cue-rail-day`): the bottom section rail's ground, swapping to warm grey only during the Day cue.
- **Night Ink** (`night-ink`): bone-white body and display ink over night grounds; also the solid button fill.
- **Night Mute** (`night-mute`): a cool lavender grey for ledes, deliverable lists, meta and fact terms on night.
- **Day Ink / Day Mute** (`day-ink`, `day-mute`): near-black and warm graphite for the Day cue and the dawn masthead.
- **Dawn Ink** (`dawn-ink`): a plum-brown for secondary text set directly on the rose sky (Work lede, sample note), where day-mute would go grey and dead.
- **Rule Night / Rule Day** (`rule-night`, `rule-day`): 1px hairlines that separate rows, facts and bands.

### Named Rules
**The Ink Follows the Light Rule.** Text colour is decided by the cue under it, never by the section. The page root carries the current cue and whether a case band is under the masthead; the masthead, cue rail and pill hovers flip ink and scrim from that state.

**The Rose Is a Cue Rule.** Rose marks "this is live": the active cue, the focused element, the selection, the one email you should click. If rose appears as decoration, it has stopped meaning anything.

**The Light Is the Background Rule.** Sections do not paint backgrounds over the stage. The only opaque grounds are the case bands, the cue rail and the masthead scrim, which appears only after scroll and is tinted to whatever cue is under it.

## Typography

**Display Font:** Big Shoulders Stencil (with Arial Narrow, sans-serif), optical-size axis on, `latin-ext`
**Body Font:** Manrope (with system-ui, sans-serif), `latin-ext`

**Character:** A lighting-plot stencil, tall, compressed and broken by bridges, set uppercase at tight leading, against a round, open, friendly sans. The stencil names and counts; Manrope explains. Both are self-hosted through next/font because the CSP only allows same-origin fonts, and both load `latin-ext` for ç, ğ, ı, İ, ö, ş, ü.

### Hierarchy
- **Display Hero** (800, clamp 76 to 196px, 0.82): the owner's name, one word per line, bottom-left under the moon.
- **Display Curtain** (800, clamp 60 to 152px, 0.84, max 11ch): the blackout contact title.
- **Display** (800, clamp 52 to 112px, 0.88, balanced wrap): section titles.
- **Headline** (800, clamp 44 to 76px, 0.9): case-study project names.
- **Subhead** (700, clamp 30 to 44px, 1, +0.02em): sub-sections inside a cue (process, experience, stack, testimonials).
- **Cue Code** (700, 19px, +0.06em, tabular): Q1 to Q5 in the cue rail; the same face at 18 to 22px carries process step numbers, timeline years and the masthead mark (800, 22px, +0.08em).
- **Lead** (Manrope 600, clamp 24 to 32px, 1.3, max 26ch): the about introduction. Testimonials sit just below it (500, clamp 21 to 27px, 1.38).
- **Title** (Manrope 700, 22px, 1.25): service names; 18 to 19px for process steps and timeline roles.
- **Lede** (Manrope 400, 19px, 1.5, max 40 to 44ch): the sentence under each section title and the hero role line.
- **Body** (Manrope 400, 17px, 1.55; 16px under 900px): running copy, max 56ch.
- **Label** (Manrope 600, 14px): cue labels, language switch, span values, copy chip; 13px for footer, notes and the drag hint.

### Named Rules
**The Called, Not Read Rule.** Stencil is only ever uppercase and only ever short: names, titles, cue codes, step numbers, years. A sentence in stencil is a defect.

**The Tabular Count Rule.** Every number that counts or dates (years, step numbers, durations) uses tabular figures so cues and timelines align like a plot sheet.

## Layout

A single scrolling column of full-bleed cue bands, each one a section tied to a light cue. Content sits in a centred wrap of max 1360px with a fluid gutter (`spacing.gutter`). Bands start 140px down (110px under 900px) and end with the cue rail's height plus 80px of clearance, because the rail is fixed to the bottom edge on every screen. Section heads stack title over lede with a 22px gap and 64px before content; sub-sections break 120px above their stencil subhead.

Reading measure is held deliberately narrow: Services content caps at 880px, ledes at 40 to 44ch, body at 56ch. Rows (services, facts, timeline) are separated by hairlines with about 30px vertical padding; multi-column groups (process, stack) use four columns at 28px gap, each column topped by a solid 1px ink rule.

Case studies break out of the wrap: full-bleed two-column bands (7fr media / 5fr body) that alternate media side, 28px apart on the rose sky. About is a 5fr portrait / 7fr copy grid.

The Hero and Contact bands are at least one small-viewport height and align their copy to the bottom, leaving the upper sky and the right side to the moon. Work and About get 32vh and 22vh of empty top padding so the light change happens over open stage.

At 900px and below: everything collapses to one column, process and stack go to two, the email pill leaves the masthead, and the cue rail shrinks to 56px showing codes only. When the viewport is narrower than about 0.85 aspect, the stage switches to a wider camera and its own moon keyframes so the moon sits above the copy rather than behind it.

### Named Rules
**The Empty Sky Rule.** A cue change never happens under text. Give the stage a quiet stretch of open cloth before the next section's content arrives.

**The Rail Rule.** The bottom cue rail is always present; every band reserves its height so nothing ends underneath it.

## Elevation & Depth

Flat UI on a lit stage. Nothing in the interface casts a shadow; depth comes from the cyclorama's gradient light, the floor meeting the cloth in one curved horizon, the moon's shading, and tonal steps between cyc black, case-band black and the rail. The masthead gets a soft top-down scrim only after the page scrolls, tinted to the current cue (cyc black, dusty rose, or warm day) and dropped back to case-band black when a case study passes beneath it.

### Shadow Vocabulary
- **Rail hairline** (`box-shadow: inset 0 1px 0 var(--rule-night)`, `var(--rule-day)` at Day): the top edge of the cue rail, drawn as an inset so it costs no layout.

### Named Rules
**The Light, Not Lift Rule.** If something needs to stand forward, change the light or the ground under it; never give it a drop shadow. The moon's faint atmospheric halo is the one glow the stage allows.

## Shapes

Two shapes only. Everything structural is square: case bands, project media, the portrait frame, rule lines, the rail. Everything you press is a full pill (`rounded.pill`): primary and outline buttons, the masthead email, the copy chip. The focus ring takes a 2px corner so it reads as a ring rather than a box. Small markers are circles (deliverable separators, the availability dot). Arrows and the disclosure chevron are thin 1.5px stroked line icons drawn inline at 1em.

### Named Rules
**The Two Shapes Rule.** Square if it holds content, round if it takes a click. There is no middle radius.

## Components

### Buttons
Soft, round and quiet; the motion lives in the icon.
- **Shape:** full pill (999px).
- **Solid:** night-ink fill with cyc-black text, 600 weight 16px, 15px by 24px, arrow icon after a 12px gap. The hero's single primary action.
- **Quiet:** night-ink text, no fill, 8px side padding; used for the secondary in-page jump, with a down arrow.
- **Line:** 1px currentColor border, takes the ink of its cue; on Day it fills day-ink with day-wash text on hover.
- **Hover / Active:** solid brightens to pure white; the arrow nudges 3px along its direction (right for go, down for jump) over 0.4s; press scales to 0.98.

### Chips
- **Mail pill (masthead):** 1px currentColor border, 15px 600 text, 9px by 18px; inverts to ink fill on hover in whichever ink the cue has set. Hidden under 900px.
- **Copy chip:** a pill beside the big contact email with a faint rule-night border that firms to night ink on hover; it swaps its label to a confirmation for 1.8s and announces it politely.

### Case Band (signature)
The work section's unit: a full-bleed band of case-band black on the rose sky, hairline top and bottom, media on one side (16:10 cover image, 1.025 zoom over 1.2s on hover) and body on the other, alternating sides. The body runs headline-stencil project name, kind and year meta in night-mute, an 18px summary, then a facts list (96px term column, hairline above each row) and a native disclosure for challenge and approach with a rotating 1.5px chevron. No radius, no shadow, no card inside it.

### Rows and Lists
- **Service row:** two columns (1.1fr name / 1.3fr text), hairline below; deliverables in night-mute separated by small round dots; a tabular "typical span" line.
- **Process / stack column:** a solid 1px ink rule on top, stencil step number or muted group label, then a title and short text.
- **Timeline row:** stencil years, role and org, description, on rule-day hairlines.

### Navigation
- **Masthead:** fixed, transparent at rest; stencil mark left, language switch (14px 600, 0.8 opacity rising to 1) and mail pill right. Ink and scrim follow the cue.
- **Cue rail:** fixed to the bottom, five equal columns, each a stencil cue code, the muted light name and the section label. The active cue gets a 2px rose bar sweeping across its top edge over 0.7s. Ground flips to warm grey at Day. Under 900px only the codes show, centred.

### Contact Line
The blackout's action: the email at clamp 26 to 50px, 600 weight, tight tracking, with a 2px rose underline and an arrow that slides 6px on hover; copy chip beside it, plain social links with small external-arrow icons beneath, a 13px footer on a rule-night hairline.

### Stage (signature)
The fixed full-viewport canvas behind everything: a curved cylindrical cyclorama shader, a floor plane, about 1,700 twinkling stars (900 on small screens), the moon, and its halo. It loads after hydration, fades in over 1.4s, and until then (or without WebGL) a CSS gradient of the night cue stands in. The day-to-blackout transition is a curtain: the light drops first, then the full moon comes up. Pointer movement adds a slight parallax; reduced motion freezes stars, parallax and easing but keeps the cues.

## Do's and Don'ts

### Do:
- **Do** let the cue set the ink: night ink on night, first light, case bands and blackout; day ink on the dawn sky and Day.
- **Do** keep rose to live states: active cue bar, focus ring (2px, 4px offset), selection, the contact email underline.
- **Do** set names, section titles, cue codes, step numbers and years in uppercase Big Shoulders Stencil at 0.82 to 1 leading; set everything read in Manrope.
- **Do** separate content with 1px hairlines (`rule-night` / `rule-day`) and solid 1px ink rules over column groups.
- **Do** make every pressable a full pill and every content surface square.
- **Do** run state motion on `cubic-bezier(0.16, 1, 0.3, 1)`: 0.3s for colour, 0.4s for icon nudges, 0.6s for ink flips, 0.7s for the cue bar.
- **Do** reserve the cue rail's height at the bottom of every band and give each cue change open sky.

### Don't:
- **Don't** paint section backgrounds over the stage; the cyclorama is the ground.
- **Don't** add drop shadows or lift; the one glow is the moon's halo.
- **Don't** use rounded cards or nest a card inside a case band.
- **Don't** introduce a middle radius between square and pill.
- **Don't** set sentences, lowercase text or body copy in the stencil face.
- **Don't** use cobalt or rose as UI fills; they exist as light on the cloth.
