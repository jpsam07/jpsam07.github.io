---
name: Joaquin Paulo Samson
description: A Data Engineer's career announced like a Filipino milestone tarpaulin.
colors:
  vinyl: "#1235a8"
  vinyl-deep: "#0e2b8c"
  navy: "#0d1330"
  ribbon: "#c8202f"
  marigold: "#f6b81a"
  marigold-deep: "#e0a20a"
  paper: "#f6f7fb"
  white: "#ffffff"
  tint: "#e9edf9"
  line: "#c9d2ee"
  muted: "#3d4670"
  on-vinyl-muted: "#d5ddf7"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, 8.4vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.01em"
  display-closing:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.25rem)"
    fontWeight: 900
    lineHeight: 0.92
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 5.5vw, 4.25rem)"
    fontWeight: 900
    lineHeight: 0.95
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)"
    fontWeight: 800
    lineHeight: 1.05
  ribbon:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.05em"
  figure:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.9rem, 2.9vw, 2.6rem)"
    fontWeight: 900
    lineHeight: 0.95
  tag:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 900
    letterSpacing: "0.03em"
  lede:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 1.7vw, 1.4rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
  circle: "50%"
spacing:
  label-gap: "3px"
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  section: "clamp(4rem, 9vw, 7.5rem)"
  tarp: "clamp(2.75rem, 6vw, 4.5rem)"
  hem: "78rem"
components:
  email-tag:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.navy}"
    typography: "{typography.tag}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 1.5rem 0.7rem 2.6rem"
  email-tag-hover:
    backgroundColor: "{colors.marigold-deep}"
    textColor: "{colors.navy}"
  ribbon:
    backgroundColor: "{colors.ribbon}"
    textColor: "{colors.white}"
    typography: "{typography.ribbon}"
    padding: "0.6rem 2.4rem"
  starburst:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    size: "clamp(8.5rem, 12.5vw, 11.25rem)"
  label-band-lead:
    backgroundColor: "{colors.vinyl}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    padding: "0.18rem 0.6rem"
  label-band-span:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.vinyl-deep}"
    typography: "{typography.label}"
    padding: "0.18rem 0.6rem"
  label-band-lead-on-navy:
    backgroundColor: "{colors.ribbon}"
    textColor: "{colors.white}"
  role-panel:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.md}"
    padding: "1.4rem 1.6rem 1.5rem"
  role-panel-current:
    backgroundColor: "{colors.vinyl}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "1.4rem 1.6rem 1.5rem"
  quiet-link:
    textColor: "{colors.white}"
  copy-button:
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 1rem"
  topbar:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    padding: "0.85rem {spacing.gutter}"
---

# Design System: Joaquin Paulo Samson

## Overview

**Creative North Star: "The Achievement Tarpaulin"**

The site is a printed vinyl tarpaulin hung for a milestone, the kind a Filipino family puts up for a graduation or a new job. The opening and closing sections are royal-blue vinyl with a dashed hem stitched 14px inside the edge, a grommet at each corner and a faint printed weave. On the vinyl sit a red notched ribbon, the name in heavy white condensed caps and white starbursts that carry the measured results. Between the two tarps the page drops onto pale paper and navy ink for long reading. It stays a printed announcement and does not turn into a dashboard.

The density is low and loud at the edges and calm in the middle. Display type is very large and always uppercase. Body copy is a plain grotesque set at 60 to 72 characters. Colour is spent with intent: blue is the field, red marks a ribbon or the current thing, and marigold appears only where the reader can press. The world rejects the dark developer portfolio with a hero, two buttons and a card grid.

Motion happens once, on load. The hero ribbon unfurls from its centre (520ms) and the three bursts are slapped on one after another (420ms each, 60ms apart). Everything settles before 700ms. With `prefers-reduced-motion: reduce` the ribbon and bursts render settled and smooth scrolling is off.

**Key Characteristics:**
- Royal-blue vinyl tarps open and close the page. Paper and navy ink carry the reading in between.
- Huge white condensed caps (Big Shoulders Display 900) for names and titles.
- A red ribbon with notched ends announces the headline.
- White 20-point starbursts carry results, each slightly rotated.
- One label band of square spans, with the first span solid, tags every project and app.
- One vertical year axis orders experience by recency. The current role is the most saturated.
- Marigold is reserved for pressables, focus and selection.

**Not yet realized.** The direction set a ceiling that this build does not reach. These items are open, not rules: the name running edge to edge across the tarp, keylined (outlined) lettering, folded ribbon tails, tarp vocabulary in the middle of the page, and raster vinyl and grommet assets. The vinyl texture and the grommets are CSS gradients for now.

## Colors

Printed-vinyl primaries on cool paper: one saturated blue field, one red for ribbons and the current item, one marigold for action, and a ramp of blue-tinted neutrals.

### Primary
- **Royal Vinyl** (`vinyl`): The tarp field behind the hero and closing sections. Also the section-title colour on paper, the current role panel, the top of the year axis and the solid first span of the label band.
- **Deep Vinyl** (`vinyl-deep`): The printed drop under display lettering on the tarp, and the text colour of the plain label spans.

### Secondary
- **Ribbon Red** (`ribbon`): The notched ribbon, the starburst figures, the year and axis stop of the current role, small-cap headings on paper (Open to, skill groups, AI tool context), panel bullets, and the solid label span on the navy app card. It marks what is announced or current.

### Tertiary
- **Marigold** (`marigold`): The Email tag, the skip link, the focus ring and text selection. Nothing else.
- **Pressed Marigold** (`marigold-deep`): The Email tag on hover.

### Neutral
- **Tarp Navy** (`navy`): Body text on paper, the top bar, the footer and the lead app card.
- **Cool Paper** (`paper`): The page background between tarps.
- **White** (`white`): Lettering on vinyl, starburst fill, role panels and the apps band.
- **Weave Tint** (`tint`): Plain label spans, project row hover and the faded older role panel borders.
- **Hairline Blue** (`line`): 2px rules between rows, panel borders and the bottom of the year axis.
- **Ink Muted** (`muted`): Secondary text on paper, older role years and notes.
- **Vinyl Muted** (`on-vinyl-muted`): Secondary text on navy or vinyl, nav links and the outer ring of grommets.

### Named Rules
**The Marigold Means Press Rule.** Marigold appears only on things the reader can press or has focused: the Email tag, the skip link, the 3px focus ring and selection. One marigold pressable per view. Other buttons, such as Copy address, stay white on vinyl.

**The Red Is Now Rule.** Ribbon red marks the current role on the year axis (red year, red stop on a vinyl ring) and the announced figures. Older roles never take red.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow, sans-serif), self-hosted variable woff2.
**Body Font:** Archivo (with Helvetica Neue, Arial, sans-serif), self-hosted variable woff2.

**Character:** Tall, condensed poster caps against a sturdy, neutral grotesque. The display face does the shouting the way tarp lettering does, and Archivo keeps the facts readable.

### Hierarchy
- **Display** (900, `clamp(3.4rem, 8.4vw, 6rem)`, 0.88): The name on the hero tarp, white uppercase with a printed drop.
- **Display Closing** (900, `clamp(2.6rem, 6.4vw, 5.25rem)`, 0.92, max 16ch): The closing tarp question.
- **Headline** (900, `clamp(2.6rem, 5.5vw, 4.25rem)`, 0.95): Section titles in vinyl blue on paper. Sub-titles use 900 at `clamp(2rem, 3.6vw, 2.8rem)`.
- **Title** (800, `clamp(1.6rem, 2.6vw, 2.1rem)`, 1.05): Role panel and project names (projects 1.7rem). App names go to 900 at `clamp(2.1rem, 3.6vw, 2.9rem)`.
- **Ribbon** (800, 0.05em tracking, uppercase): Ribbon text; the hero ribbon grows to `clamp(1.5rem, 3.2vw, 2.4rem)`.
- **Figure** (900, uppercase, red): Starburst numbers.
- **Tag** (900, 1.6rem, 0.03em, uppercase): The Email tag; 1.35rem under 640px.
- **Lede** (400, `clamp(1.15rem, 1.7vw, 1.4rem)`, 1.45, max 34ch): The hero sentence on vinyl.
- **Body** (400, 1.0625rem, 1.6): All reading text; 60ch for descriptions and 72ch for role bullets.
- **Label** (600, 0.8rem): Label band spans. Sentence case, no tracking.

### Named Rules
**The Caps Are Display Rule.** Uppercase belongs to Big Shoulders Display only. Archivo is never set in caps or tracked out, so no body-face eyebrows exist.

**The Printed Drop Rule.** White display lettering on vinyl carries a printed drop of `0 3px 0` in Deep Vinyl, like a tarp print. The drop belongs to lettering only, never to boxes.

## Layout

Single column, full-bleed bands. Tarps and the top bar span the viewport. Content inside sits in a hem with a 78rem max width and fluid gutters (`clamp(1.25rem, 4vw, 3.5rem)`). Sections breathe with `clamp(4rem, 9vw, 7.5rem)` vertical padding.

The hero is a two-column grid: the name across both columns, the lede and actions on the left, three bursts on the right. Under 900px it stacks: name, lede, bursts, actions. Experience is one vertical year axis. A 6px bar runs from vinyl at the top to hairline blue at the bottom, with years right-aligned in an 8.5rem column. Under 640px the axis moves to the left edge and years sit above each panel. Projects and the AI practice list are ruled rows with a 14 to 22rem name column and the body beside it. They stack under 900px. Apps are two cards (1.1fr and 1fr) that stack under 900px.

**The Recency Rule.** Lists run newest first. On the axis, saturation falls with age: the current role is solid vinyl, the next is a white panel, and older roles lose weight and fade to a tint border and muted text.

## Elevation & Depth

Mostly flat print. Depth comes from the tarp's printed weave and from a few objects that sit on the vinyl as if stuck on: the ribbon, the bursts and the Email tag. Panels on paper are flat with 2px borders. Only the current role panel lifts.

### Shadow Vocabulary
- **Stuck-on drop** (`filter: drop-shadow(0 3px 4px rgba(5, 10, 40, 0.35))` for the ribbon, `0 4px 6px` for bursts): Objects applied to the tarp.
- **Tag lift** (`box-shadow: 0 4px 10px rgba(5, 10, 40, 0.35)`, hover `0 6px 14px rgba(5, 10, 40, 0.4)`): The Email tag only.
- **Current lift** (`box-shadow: 0 10px 28px rgba(18, 53, 168, 0.25)`): The current role panel only.
- **Printed drop** (`text-shadow: 0 3px 0 vinyl-deep`, plus `0 6px 14px rgba(5, 10, 40, 0.3)` on the name): Display lettering on vinyl.

### Named Rules
**The Only-On-Vinyl Rule.** Soft shadows belong to things stuck on the tarp and to the current role. Rows, cards and labels on paper stay flat.

## Shapes

Square print shapes with small corners. Pressables round to 4px, panels and app cards to 6px, and the focus outline to 2px. Label spans are square. The ribbon is a clip-path rectangle with a 1.1rem V notch cut into each end. Starbursts are 20-point SVG stars (outer radius 98, inner 82) and each is rotated a few degrees (-6, 4 and -3 degrees). Grommets are flat two-tone rings: a navy hole (38%) in a pale ring, 26px on desktop and 18px on phones, 22px in from each corner. A 2px dashed white hem at 40% opacity runs 14px inside each tarp (8px on phones). Bullets are 7px red diamonds.

## Components

### Email Tag (primary button)
A marigold price tag hung from a grommet hole.
- **Shape:** gently rounded (4px), a 12px navy-and-paper hole at the left, then an envelope icon (Phosphor bold, 22px) and the label.
- **Default:** marigold fill, navy display caps.
- **Hover / Active:** fills Pressed Marigold and lifts its shadow; scales to 0.97 on press (140ms, `cubic-bezier(0.23, 1, 0.32, 1)`).
- **Focus:** the global 3px marigold outline, 3px offset.

### Quiet Links and Copy Button (secondary actions)
- **Quiet links:** white Archivo 600 with a 45% white underline that turns solid on hover; a 20px Phosphor icon in front. Used for Resume, LinkedIn and GitHub beside the tag.
- **Copy button:** transparent with a 2px border at 60% white, 4px corners, Copy or Check icon; the border turns solid white on hover and the button scales to 0.97 on press. Its status is announced politely.

### Label Band (the one tag system)
- **Style:** square spans 3px apart in Archivo 600 at 0.8rem. The first span is solid vinyl with white text, the rest are tint with Deep Vinyl text. On the navy app card the first span turns ribbon red and the rest go to 14% white.
- **Order:** year or place first, then kind, stack and source. Projects and apps share it. No other chip style exists.

### Role Panel (experience)
- **Corner style:** 6px, 2px Hairline Blue border, white fill, padding 1.4rem 1.6rem 1.5rem.
- **Current:** vinyl fill and border, white text, Vinyl Muted org line, white diamond bullets, current lift.
- **Older:** tint border; the oldest has a transparent fill and muted text.

### Project Row
- **Style:** a full-width link row ruled by 2px Hairline Blue, name in vinyl display caps with an up-right arrow, body beside it and the label band under it.
- **Hover:** row fills with tint and the arrow nudges 2px up and right.

### App Card
- **Style:** 6px corners with a 2px vinyl border on paper. The first card, the current one, is navy with white text. It carries a title, the label band, a description and a lock note for private work.

### Top Bar
- **Style:** sticky navy strip with the J. P. Samson mark in display caps and four Archivo 600 links in Vinyl Muted that turn white and underlined on hover. Under 640px the Apps link hides.

### Tarp, Ribbon and Starburst (signature)
- **Tarp:** vinyl field with a 4px printed weave, a soft top-left sheen, the dashed hem and four grommets.
- **Ribbon:** red notched banner in display caps; on the hero it sits above the name and unfurls on load.
- **Starburst:** white star holding a red figure and a navy 0.72 to 0.82rem caption. The three bursts sit in a row and are slapped on in sequence.

## Do's and Don'ts

### Do:
- **Do** keep marigold (#f6b81a) on pressables, focus rings and selection only, with one marigold pressable per view.
- **Do** mark the current role with ribbon red and solid vinyl, and fade older roles by weight and tint.
- **Do** tag every project and app with the label band: square spans, first span solid, year or place first.
- **Do** set every heading in Big Shoulders Display, uppercase, 800 or 900.
- **Do** build grommets as flat two-tone rings and keep the dashed hem inside each tarp.
- **Do** keep load motion under 700ms, run it once and gate it behind `prefers-reduced-motion: no-preference`.
- **Do** use Phosphor bold icons as inline SVG, marked `aria-hidden`.

### Don't:
- **Don't** use marigold for headings, decoration, borders or a second button in the same view.
- **Don't** invent a second chip, pill or badge style next to the label band.
- **Don't** put red on older roles or on plain body text.
- **Don't** set Archivo in uppercase or tracked small caps above headings.
- **Don't** add shadows to rows, labels or panels on paper; only stuck-on objects and the current role lift.
- **Don't** replace the tarp with a dark hero, two buttons and a card grid.
- **Don't** add looping, scroll-triggered or hover-scaling motion to the tarp.
