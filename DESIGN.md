---
name: Dheeraj Kashyap Portfolio
description: The Mint. Results struck as bronze, silver and gold medals in a velvet presentation case.
colors:
  case-velvet: "#0E2C2A"
  velvet-sheet: "#133A37"
  velvet-raised: "#1A4642"
  velvet-band: "#0B2422"
  velvet-line: "#24504C"
  velvet-line-strong: "#4F7570"
  ivory-ink: "#F1ECE2"
  sage-mist: "#BFCBC6"
  legend-gold: "#E3BC63"
  coin-silver: "#EEF1EE"
  coin-silver-deep: "#E4E9E5"
  struck-white: "#FFFFFF"
  verdigris-muted: "#3E5551"
  coin-line: "#D3DBD6"
  coin-line-strong: "#A9B7B1"
  struck-bronze-text: "#8A5A1F"
  action-gold: "#D9A93F"
  action-gold-hover: "#E6BC5A"
  on-gold: "#14110A"
  metal-bronze: "#B0703C"
  metal-silver: "#C9CED3"
  metal-gold: "#D9A93F"
typography:
  display:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "clamp(3.2rem, 1.6rem + 4.4vw, 5.8rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "clamp(2.1rem, 1.3rem + 2.6vw, 3.4rem)"
    fontWeight: 400
    letterSpacing: "0.01em"
  title:
    fontFamily: "Marcellus, Georgia, serif"
    fontWeight: 400
    letterSpacing: "0.005em"
  figure:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "clamp(2rem, 1.4rem + 1.6vw, 2.8rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0"
    fontFeature: "tnum, lnum"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "ss01, cv11"
  lede:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.12em"
  rim-legend:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 700
    letterSpacing: "0.2em"
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
rounded:
  sm: "6px"
  control: "10px"
  card: "12px"
  textarea: "20px"
  tray-sm: "22px"
  tray: "32px"
  pill: "999px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  s-10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.action-gold}"
    textColor: "{colors.on-gold}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.action-gold-hover}"
    textColor: "{colors.on-gold}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ivory-ink}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 20px"
  chip-cert:
    backgroundColor: "transparent"
    textColor: "{colors.ivory-ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.pill}"
    height: "32px"
    padding: "0 12px"
  chip-slicer-selected:
    backgroundColor: "{colors.action-gold}"
    textColor: "{colors.on-gold}"
    rounded: "{rounded.pill}"
    height: "32px"
    padding: "0 14px"
  input-field:
    backgroundColor: "{colors.velvet-raised}"
    textColor: "{colors.ivory-ink}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
  presentation-case:
    backgroundColor: "{colors.velvet-band}"
    rounded: "{rounded.tray}"
    padding: "clamp(20px, 2.4vw, 30px)"
  medal-gold:
    backgroundColor: "{colors.metal-gold}"
    textColor: "#3A2A08"
    rounded: "{rounded.pill}"
  medal-silver:
    backgroundColor: "{colors.metal-silver}"
    textColor: "#1B2024"
    rounded: "{rounded.pill}"
  medal-bronze:
    backgroundColor: "{colors.metal-bronze}"
    textColor: "#1C0C03"
    rounded: "{rounded.pill}"
---

# Design System: Dheeraj Kashyap Portfolio

## Overview

**Creative North Star: "The Mint"**

Results are struck, not listed. The site is a mint's presentation case: a deep case-velvet green ground (dark, the default theme) or a pale coin-silver ground (light), on which the headline results sit as metal medals refined bronze to silver to gold, the same ladder as the medallion data pipelines the work describes. Everything else on the page stays quiet so the metal reads as the only material with depth.

The voice is engraved rather than printed. A single display face, Marcellus, a flared roman cut like a medal legend, carries the name, every heading and every figure at one weight; Inter does the reading and the controls; IBM Plex Mono appears only for certification codes and data labels. Hierarchy comes from scale and spacing, never from bold display weight. Figures are set as ruled registers (a figure, a hairline, the next figure) rather than cards with icons.

Gold has one job outside the medals: it is the primary action. Tiers always name themselves in words, so the metals never carry meaning by colour alone, and both themes hold WCAG AA text contrast.

**Key Characteristics:**
- Velvet-green (dark) or coin-silver (light) ground; flat, borderless surfaces separated by tone.
- Three real metals (bronze, silver, gold) rendered with radial relief, a raised rim and a sunk field.
- One display voice (Marcellus 400) for name, headings and figures; Inter for text and UI.
- Gold pill for the single primary action; ivory ghost pills for everything else.
- Ruled registers for figures: hairlines, not tiles.
- Motion is a single strike on arrival and a pointer-driven tilt; nothing loops on the medals.

## Colors

A two-ground palette (velvet green and coin silver) with three metals laid on top; the grounds stay near-monochrome so metal and gold read as the only warmth.

### Primary
- **Action Gold** (action-gold): the fill of the one primary action per view (Contact me, the nav CTA, the selected slicer chip, the current-role chevron, text selection, the caret and native accent colour). Text on it is always **On-Gold Black** (on-gold), 8.7:1. Hover lifts to **Lit Gold** (action-gold-hover).
- **Legend Gold** (legend-gold): the dark-theme accent for highlighted words, links and the hero's rolling tool name; 8.2:1 on case velvet.
- **Struck Bronze Text** (struck-bronze-text): the same accent role in the light theme, where gold would fail contrast; 5.2:1 on coin silver.

### Secondary
- **Medal Bronze** (metal-bronze), **Medal Silver** (metal-silver), **Medal Gold** (metal-gold): the three tier metals. Each is the mid stop of a five-stop metal (highlight, mid, shadow, engraved ink, edge) kept in the sidecar. They appear on medals and nowhere else; gold doubles as the action colour by design, because the gold medal is the career's top tier.

### Neutral
- **Case Velvet** (case-velvet): the dark page ground, and the ink colour of the light theme. The site renders dark by default.
- **Velvet Sheet** (velvet-sheet) and **Velvet Raised** (velvet-raised): one and two tone steps up from the ground, for cards, input wells and the closing band surfaces in dark.
- **Velvet Band** (velvet-band): the deepest green, for the contact/footer band.
- **Velvet Line** (velvet-line) and **Velvet Line Strong** (velvet-line-strong): hairlines and the leading rule of a register in dark.
- **Ivory Ink** (ivory-ink): dark-theme text, 12.6:1. **Sage Mist** (sage-mist): dark-theme secondary text, 8.9:1.
- **Coin Silver** (coin-silver) and **Coin Silver Deep** (coin-silver-deep): the light-theme ground and its alternate; **Struck White** (struck-white) is the light raised surface.
- **Verdigris Muted** (verdigris-muted): light-theme secondary text, 7.0:1. **Coin Line** (coin-line) and **Coin Line Strong** (coin-line-strong): light hairlines.

### Named Rules
**The Gold Is the Action Rule.** Outside the medals, a gold fill means "do this". One gold pill per view; every other button is an ivory (or ink) ghost outline.

**The Tiers Name Themselves Rule.** Bronze, silver and gold are always paired with their word (the rim legend reads BRONZE, SILVER, GOLD, and a screen-reader line repeats the tier). Metal colour never carries meaning alone.

**The Two Grounds Rule.** Every colour is defined twice, once per theme (`--p-*` light, `--d-*` dark), and components read the semantic aliases (paper, sheet, ink, muted-ink, line, btn), never a raw hex. Text pairs hold 4.5:1 in both themes.

## Typography

**Display Font:** Marcellus (with Georgia, serif)
**Body Font:** Inter (with ui-sans-serif, system-ui)
**Label/Mono Font:** IBM Plex Mono (with ui-monospace)

**Character:** An engraved roman over a neutral grotesk: Marcellus brings the coin-legend flare at a single weight, and Inter keeps reading and controls plain and fast.

### Hierarchy
- **Display** (Marcellus 400, clamp(3.2rem, 1.6rem + 4.4vw, 5.8rem), 0.98): the name in the hero only, capped at about 9ch.
- **Headline** (Marcellus 400, clamp(2.1rem, 1.3rem + 2.6vw, 3.4rem), letter-spacing 0.01em): section titles, case-study and certifications page titles, the 404 title.
- **Title** (Marcellus 400, letter-spacing 0.005em): card and role titles (projects, skills, experience).
- **Figure** (Marcellus 400, clamp(2rem, 1.4rem + 1.6vw, 2.8rem), tabular lining numerals): every result number, in registers, About figures, case-study results and inside medals (the career medal's figure runs to clamp(88px, 9vw, 136px)).
- **Body** (Inter 400, 1rem, 1.6): running text; about copy and intros breathe at 1.65.
- **Lede** (Inter 400, clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem), 1.5, max 44ch): the hero's one-sentence pitch and role line (role at 500, muted).
- **Label** (Inter 600, 0.8125rem, 0.12em, uppercase): the hero status band only.
- **Rim legend** (Inter 700, 0.2em tracked capitals, on an SVG arc): tier words on the small medals; the career medal's legend switches to Marcellus 400 at 0.24em.
- **Mono** (IBM Plex Mono 600, 0.8125rem): certification codes (DP-600, PL-300) and before/after bar labels.

### Named Rules
**The One Voice Rule.** Marcellus is the only display face and is used at 400 only. No bold headings, no second display family.

**The Struck Figure Rule.** Numbers that prove something are set in Marcellus with tabular lining numerals, never in the body face.

## Layout

A fluid container (max 1680px; 1840px from 1920px wide, 2160px from 2400px) with a gutter of 20px on phones, 32px from 768px and clamp(40px, 4vw, 80px) from 1280px. Vertical rhythm runs on a 4-based scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128); sections pad 48px on phones, 64px from 768px and 80px from 1280px, and are separated by a single hairline. Very large screens scale the root font up a step rather than stretching measures.

The hero is a two-column split from 1024px (copy about 1.05fr, presentation case about 0.95fr) filling up to one viewport, closed by a ruled status band across its foot. Below 768px it reflows to a single column ordered name, role, the three tier medals, lede, certifications, actions; the career medal is dropped on phones because its figure is already in the role line. Actions become a two-up grid on phones.

**The Ruled Register Rule.** Groups of figures are laid out as a register: a strong hairline above, a figure per cell, a fine hairline between cells and beneath, no backgrounds, no radius, no icons. Impact KPIs run five across (two on phones); About figures run as a ruled vertical list.

Open issue: the hero, the Impact register and the About figures are the reference for this world. Several lower sections (experience chevrons, skill cards, project cards) still carry the earlier layout recoloured into the Mint palette; they are not the pattern for new surfaces.

## Elevation & Depth

The page is flat. Under the Mint, the surface depth tokens are set to none: cards, inputs and panels separate from the ground by tone step alone, with transparent borders. Two things are allowed depth, and both are physical objects: the medals, which are lit and cast a shadow, and the presentation case, which is recessed into the page with an inset shadow.

### Shadow Vocabulary
- **Medal relief** (`box-shadow: 0 1px 0 color-mix(in srgb, #FFFFFF 40%, transparent) inset, 0 -2px 6px color-mix(in srgb, #000000 28%, transparent) inset, 0 18px 32px -14px rgba(0,0,0,0.55), 0 4px 10px -4px rgba(0,0,0,0.4)`): the struck metal disc, top-lit, resting in the tray.
- **Case recess, dark** (`box-shadow: inset 0 3px 10px rgba(0,0,0,0.45), inset 0 -1px 0 color-mix(in srgb, #FFFFFF 6%, transparent), 0 1px 0 color-mix(in srgb, #FFFFFF 5%, transparent)`): the velvet tray, pressed into the ground.
- **Case recess, light** (`box-shadow: inset 0 3px 10px rgba(14,44,42,0.18), inset 0 -1px 0 #FFFFFF`): the same tray on coin silver.

### Named Rules
**The Only Metal Has Depth Rule.** Shadows belong to objects (medals, the tray). UI surfaces stay flat; a card that needs separation takes a tone step, not a shadow.

## Shapes

Three silhouettes: the circle (medals, round icon buttons, the back-to-top), the pill (every button, chip and single-line input at 999px), and the softened rectangle (cards at 12px, multi-line inputs at 20px, the presentation case at 32px, 22px on phones). Registers have no corners at all; they are drawn with hairlines. Focus is a 2px ink outline at 3px offset.

## Components

### Buttons
Engraved-plate restraint: one gold pill, everything else an outline.
- **Shape:** full pill (999px), 48px tall, 20px side padding, Inter 600 at 0.9375rem, 8px icon gap.
- **Primary:** Action Gold fill with On-Gold Black text; one per view.
- **Hover / Focus:** primary lifts to Lit Gold with no movement; ghosts take an 8% ink wash and a solid ink border; focus is a 2px ink ring at 3px offset.
- **Ghost:** transparent, a 1px border at 75% ink, ink text. Used for Download CV, LinkedIn, GitHub and copy buttons. The Download CV pill fills its circle and rolls its label on completion (reduced motion: no roll).

### Chips
- **Certification code:** 32px pill, transparent with a 1px border at 55% gold, Plex Mono 600 ink text; the full certification name is in a title and a screen-reader span.
- **Slicer:** 32px pill, 1px strong-line border, muted text; selected takes the gold fill with on-gold text (aria-pressed).

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Velvet Sheet (dark) or Struck White (light); hover steps to Velvet Raised with no lift.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** transparent.
- **Internal Padding:** 24px, 32px from 768px; skill cards 28px.

### Inputs / Fields
- **Style:** Velvet Raised well, transparent 1px border, 999px pill for single-line, 20px for the message box, 20px side padding. In light the border shows as a mid grey so the field edge reads.
- **Focus:** 2px ink outline at 3px offset; the caret is gold.

### Navigation
Sticky, 84px tall; transparent over the hero, frosted to 82% ground once scrolled, with a hairline beneath. Links are Inter 500 in muted ink; the CTA is the gold pill. The sun/moon theme switch and the floating back-to-top (gold on hover) sit at the nav and corner respectively.

### Medal (signature)
A struck disc with an SVG rim legend. Its body is a radial gradient lit from the upper left (highlight, mid, shadow stops per metal), a raised rim ring and a sunk inner field, both stroked in the metal's edge tone. The legend reads upright on two arcs: the top arc carries the tier word (or the name on the career medal), the bottom arc a short context legend on the career medal only. The face holds one Marcellus figure and an Inter 600 caption. Two sizes: large (the career medal, up to the tray width) and small (the three tiers in a three-column row).

Open issue: the metal is drawn with CSS gradients and SVG rings, so the relief is suggested rather than modelled; a raster medal with real struck relief is the intended upgrade. The bronze engraved ink is #1C0C03, which measures 4.7:1 on the bronze mid-tone (#B0703C), passing AA for the 11px caption.

### Presentation Case (signature)
The recessed velvet tray that holds the medals: max 480px wide, 32px radius, clamp(20px, 2.4vw, 30px) padding, ground darkened 22% (dark) or inked 9% (light), with the case-recess shadow. It owns the pointer tilt.

### Status Band
A full-width hairline at the hero's foot with three uppercase Label items (availability with a status dot, location, reply time), 40px apart, wrapping on small screens.

### Motion
- **Struck once:** on desktop (1024px and up) with no reduced-motion preference, the career medal presses once (760ms, scale 1.06 to 0.985 to rest, brightness flash) and the tiers follow at 420ms plus 140ms each. Phones paint the final state immediately. It never repeats.
- **Tilt:** on a fine pointer, the medal under the cursor rotates up to 8deg on Y and 6deg on X toward the pointer (300ms ease-out) and settles flat on leave. Touch and reduced motion get no tilt.
- **Easing:** one curve, cubic-bezier(0.22, 1, 0.36, 1), at 220ms for UI and 320ms for cards. Every animation is removed under prefers-reduced-motion.

## Do's and Don'ts

### Do:
- **Do** reserve the gold fill (action-gold) for the single primary action in a view, with on-gold text.
- **Do** name every tier in words alongside its metal: rim legend plus a screen-reader line.
- **Do** set every proof figure in Marcellus 400 with tabular lining numerals.
- **Do** lay groups of figures out as ruled registers: a strong hairline above, fine hairlines between, no tile backgrounds.
- **Do** separate surfaces by tone step (ground, sheet, raised) and keep shadows for the medals and the case.
- **Do** define every new colour in both themes and check text pairs at 4.5:1 in each.
- **Do** strike motion once and gate it behind prefers-reduced-motion and the 1024px breakpoint.

### Don't:
- **Don't** put a small uppercase label above a section heading; sections open with the Marcellus heading itself.
- **Don't** use bold or a second family for display type.
- **Don't** let colour alone distinguish bronze, silver and gold, or before and after.
- **Don't** fill secondary buttons with gold or any colour; they are ghost outlines.
- **Don't** loop, pulse or idle-animate the medals.
- **Don't** add icon cards or nested tiles for figures.
- **Don't** use gold as text on the light ground; the light accent is Struck Bronze Text.
