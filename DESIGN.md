---
name: Pongpanot Samarkkarn
description: Senior Software Engineer, presented as a component datasheet.
colors:
  paper: "#ffffff"
  ink: "#0f0f0f"
  ink-2: "#3a3a3a"
  muted: "#5c5c5c"
  hair: "#c9c9c6"
  hair-soft: "#e4e3df"
  signal-red: "#c41e16"
  red-ink: "#a3170f"
  red-tint: "#fdecea"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Anuphan, system-ui, sans-serif"
    fontSize: "clamp(44px, 5.8vw, 72px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk, Anuphan, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Schibsted Grotesk, Anuphan, system-ui, sans-serif"
    fontSize: "clamp(18px, 2vw, 24px)"
    fontWeight: 600
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Schibsted Grotesk, Anuphan, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body-thai:
    fontFamily: "Anuphan, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Schibsted Grotesk, Anuphan, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.06em"
  table-head:
    fontFamily: "Schibsted Grotesk, Anuphan, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 700
    letterSpacing: "0.05em"
  caption:
    fontFamily: "Schibsted Grotesk, Anuphan, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.5
  part-number:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
    letterSpacing: "0.02em"
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  xs: "8px"
  sm: "14px"
  md: "22px"
  column: "36px"
  section: "44px"
components:
  order-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.red-ink}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  order-button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  strip-email:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "7px 12px"
  strip-email-hover:
    backgroundColor: "{colors.red-ink}"
  section-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "6px 10px"
  table-header:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.table-head}"
    padding: "8px 12px"
  table-cell:
    textColor: "{colors.ink}"
    padding: "14px 12px"
  diagram-block:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 10px"
  diagram-block-active:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.paper}"
  segment-toggle:
    textColor: "{colors.paper}"
    padding: "8px 10px"
    height: "32px"
  segment-toggle-pressed:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  bom-chip:
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  ordering-band:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.paper}"
    padding: "22px 0"
---

# Design System: Pongpanot Samarkkarn

Scope: this system currently applies to the web CV at `public/cv.html` only. The Next.js landing page in `src/` is an older, separate look and does not follow it yet.

## Overview

**Creative North Star: "The Component Datasheet"**

The engineer is presented the way a client would spec a part for their product: a printed datasheet with a part number, a revision, a features list, a functional block diagram, typical applications, a revision history and recommended operating conditions. White paper, black ink, a heavy top rule and hairline table rules carry the whole structure. Information sits in tables and figures, never in floating cards.

Density is high and scannable: three columns in the first viewport, ruled rows below, small uppercase bars naming each section. One signal red does the selling: it fills the ordering band and the email action, and marks the item in hand. Everything else is ink on paper, so the red always means "this one" or "act here".

The sheet is bilingual and printable by construction. Every line exists in English and Thai, and the same page goes back to A4 paper with the interactive states neutralised.

**Key Characteristics:**
- White paper, near-black ink, square corners everywhere, no shadows.
- Black-filled bars and table headers with white type as the section system.
- Hairline rules (1px) between rows; a 6px ink rule under the title block; 3px ink rules over figures.
- One signal red, used as fill only for ordering and the active block.
- Monospace only for part numbers and revision codes.
- A drawn block diagram on a dot grid as the signature figure.

## Colors

Ink on white paper with one signal red; neutrals are warm-leaning greys for rules.

### Primary
- **Signal Red** (`signal-red`): the ordering band, the pinned Email button, the active diagram block, focus rings, text selection, list markers and the 7px "current" square in the revision history.
- **Red Ink** (`red-ink`): red as text and the pressed/hover red (Email hover, order button label, marked figure titles and captions).
- **Red Tint** (`red-tint`): background of figures and fit rows marked by the block diagram.

### Neutral
- **Paper** (`paper`): the page and every block face; also the type colour on ink and red fills.
- **Ink** (`ink`): body text, the header strip, section bars, table headers, rules over the title block and figures, diagram strokes and wires.
- **Ink 2** (`ink-2`): long-form paragraphs (description, leads, figure text), one step softer than ink.
- **Muted** (`muted`): secondary lines: role qualifiers, captions, statuses, block subtitles, footer.
- **Hair** (`hair`): table row rules, bill-of-materials chip borders, footer rule, the diagram's dot grid.
- **Hair Soft** (`hair-soft`): list row rules in the first viewport and the rule over figure captions.

The header strip uses its own dark-chrome greys: a light grey (#bdbdbd) for the revision code, a mid grey (#5a5a5a) for control borders and a charcoal (#2b2b2b) for control hover. They live only in the strip.

### Named Rules
**The Signal Red Rule.** Red is a fill in exactly three places: the ordering band, the Email action, and the block in hand. Everywhere else it appears only as a mark (a 7px square, a list marker, a focus ring, a link hover), never as a decorative surface.

**The Ink Bar Rule.** Section headings and table headers are ink fills with paper type. Hierarchy comes from fills and rules, not from tinted panels.

## Typography

**Display Font:** Schibsted Grotesk (with Anuphan, system-ui)
**Body Font:** Schibsted Grotesk for Latin; Anuphan leads the stack when the page is in Thai
**Label/Mono Font:** JetBrains Mono, for part numbers and revision codes only

**Character:** A sturdy, slightly condensed grotesk set heavy and tight for the name and figure titles, plain for reading; the mono appears only where a datasheet would print a code.

### Hierarchy
- **Display** (800, clamp(44px, 5.8vw, 72px), 0.92): the name across the top rule; tight negative tracking, balanced wrapping.
- **Headline** (800, 22px, 1.2): figure titles in Typical applications.
- **Title** (600, clamp(18px, 2vw, 24px)): the role line under the name; its qualifier drops to weight 500 in muted.
- **Body** (400, 16px, 1.6; Thai 1.75): all reading text; paragraphs capped at 62 to 68ch. Tables run at 15px.
- **Label** (700, 13px, 0.06em, uppercase): section bars and the ordering heading (15px there).
- **Table head** (700, 12.5px, 0.05em, uppercase): column headers.
- **Caption** (400, 12.5px, 1.5): figure captions, block-diagram caption, chips, footer; captions open with a bold "Figure N." in ink.
- **Part number** (JetBrains Mono 500, 13 to 14px, tabular): PS-2022, Rev. 2026-12.

### Named Rules
**The Thai Case Rule.** Uppercase and wide tracking are for Latin only. In Thai, bars, table headers and the ordering heading switch to sentence case, 0 to 0.01em tracking, and one size step up (13 to 14px, 12.5 to 13.5px, 15 to 17px).

**The Part Number Rule.** Monospace marks codes (part number, revision), nothing else. Dates and periods use the sans with tabular numerals.

## Layout

A single sheet, max 1180px wide, centred on white, with a fluid side gutter (`gutter`). A pinned ink strip sits above it with the part number, page designation, revision, EN/TH switch, PDF and Email.

The first viewport is a three-column grid (1fr / 1.05fr / 1.15fr, 36px gap): Features, Description plus Good fit for, and the block diagram. A full-width red ordering band follows at the fold. Below, sections stack with 44px top spacing, each opened by an ink bar with 14px under it. Typical applications use a six-column grid with 28px gaps: wide figures span all six and split into two inner columns (1.1fr / 1fr); standard figures span three. Skills and Working conditions sit side by side (1.3fr / 1fr). The ordering band repeats as the close, 56px below the last section.

Rhythm steps that recur: 8px, 14px, 22px, 36px, 44px.

Responsive: at 960px the front grid becomes two columns with the diagram spanning below; skills and conditions stack. At 680px everything is one column, the title meta left-aligns, the strip hides the revision and designation, and tables become stacked rows (header row visually hidden, each row a ruled block).

Print: A4 with 12mm margins at 10.5pt; the strip and the closing band are hidden, the gutter collapses, the front returns to three columns (18px gap), ink and red fills print exactly, figures and rows do not break, and every marked or active state returns to plain ink.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth and grouping come from ink fills (strip, bars, table headers), rule weight (6px under the title, 3px over figures, 1.5px around the diagram and its blocks, 1px hairlines between rows) and the dot grid behind the diagram.

### Named Rules
**The Printed Page Rule.** Nothing floats. If a surface needs separation, give it a rule or an ink fill, as a printed datasheet would.

## Shapes

Square corners throughout (`rounded.none`): buttons, blocks, chips, bands and focus rings. Bullets are 7px ink squares, and the current role carries a 7px red square. The only drawn geometry is the block diagram: 1.5px ink boxes joined by 1.5px vertical wires at 25% and 75% of the row.

## Components

### Buttons
Blunt, filled rectangles; no radius, no shadow.
- **Shape:** square (0px).
- **Order button:** paper fill, red-ink label at 800 / 17px, 14px 20px padding, trailing square-capped arrow drawn in SVG. Hover turns it ink with paper type.
- **Strip Email:** signal-red fill, paper label at 600, 7px 12px; hover red-ink.
- **Strip controls (PDF, EN/TH):** transparent on ink, 1px mid-grey border, 600 / 12px, at least 32 by 40px; hover charcoal.
- **Focus:** 2px signal-red outline offset 3px; white outline inside the red band.

### Segmented language switch
Two buttons in one bordered group; the pressed language is a paper fill with ink type, the other stays transparent on ink.

### Section bar
Ink fill, paper type in the label role, 6px 10px padding, 14px below. It is the heading itself (an h2), not a tag above one.

### Tables
- **Header:** ink fill, paper type in the table-head role, 8px 12px.
- **Cells:** 14px 12px, 1px hair rule under each row, top-aligned. First column of spec tables is bold, 13rem wide.
- **Revision history:** period column bold and unbroken; role in bold 16.5px with a muted qualifier; changes as a list with red markers; the current row carries a red square after its period.

### Figures (Typical applications)
A 3px ink rule on top, 14px above the content, no box. Title in the headline role with a status to the right (muted; "Production" in ink, bold). Text in ink-2, red list markers, then a bill-of-materials chip row and a caption under a hair-soft rule. When the diagram marks a figure it takes a red-tint fill, a red top rule and red-ink title and caption.

### Bill-of-materials chips
Joined, square, 1px hair-bordered cells in caption size, sharing borders like a table row.

### Block diagram (signature)
A 1.5px ink frame on a 14px dot grid. Blocks are paper-filled buttons with a bold 15px name and a muted 12.5px stack line. Hover, focus or press fills a block red and marks, in red tint, every figure and fit row that uses it; a click pins the mark and scrolls to the first marked figure. The wires draw once on load (0.7s, cubic-bezier(.16, 1, .3, 1), second row 0.25s later) from a visible default, and only when reduced motion is not requested. Caption: "Figure 1." in bold ink.

### Ordering band
Full sheet width, signal-red fill, three columns: uppercase heading, a short pitch in pale red with the lead in paper, and the order button; secondary links (email, Upwork, LinkedIn, GitHub) right-aligned beneath.

## Do's and Don'ts

### Do:
- **Do** build sections from an ink bar plus a table or ruled list; reach for a table before any other container.
- **Do** keep red to the three fills in the Signal Red Rule and use it elsewhere only as a mark.
- **Do** keep every corner square and every surface flat.
- **Do** write every visible line in English and Thai, and apply the Thai Case Rule to anything uppercase.
- **Do** make every interactive state readable without colour in print: marked and active states return to ink on paper.
- **Do** caption figures "Figure N." with the number in bold ink.

### Don't:
- **Don't** use box shadows, rounded corners or cards; separation is rules and ink fills.
- **Don't** add a second accent colour or tint panels in grey.
- **Don't** set prose, dates or labels in the mono face.
- **Don't** set Thai text in uppercase or with wide tracking.
- **Don't** animate content into view; motion is limited to the diagram wires drawing once and short colour transitions (0.15 to 0.2s).
