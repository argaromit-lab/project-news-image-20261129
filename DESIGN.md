---
name: Sunday broadsheet
description: A fixed-square, attributed world-news image on warm newsprint.
colors:
  paper: "#F7F4EB"
  surface: "#FFFFFF"
  ink: "#141414"
  sub: "#3A3D42"
  rule: "#C5C0B4"
  maroon: "#8E2424"
  blue: "#1D4ED8"
  red: "#B91C1C"
  green: "#047857"
  gold: "#D97706"
  daylight-sky: "#DCEEFF"
  daylight-sand: "#FFF3D6"
  daylight-leaf: "#E6F4EA"
  utc-rail: "#203847"
  utc-highlight: "#FFE4A3"
  source-muted: "#3E4247"
  brief-rule: "#DED7C9"
  official: "#1B4F72"
  confirmed: "#1E6B38"
  reported: "#B84A00"
  claim: "#8E2424"
  map-water: "#DCEBF7"
  map-land: "#EFECE4"
  map-line: "#8C96A0"
  map-pin: "#B81D1D"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Playfair, Georgia, serif"
    fontSize: "76px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  display-month:
    fontFamily: "PlayfairItalic, Georgia, serif"
    fontSize: "76px"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Playfair, Georgia, serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  headline-medium:
    fontFamily: "Playfair, Georgia, serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "23px"
    fontWeight: 400
    lineHeight: 1.28
    letterSpacing: "-0.01em"
  body-lead:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.42
  label:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.35
  source:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.3
  fact-value:
    fontFamily: "Oswald, Arial, sans-serif"
    fontSize: "31px"
    fontWeight: 700
    lineHeight: 1.16
  metric:
    fontFamily: "Oswald, Arial, sans-serif"
    fontSize: "58px"
    fontWeight: 700
    letterSpacing: "-0.02em"
rounded:
  square: "0px"
spacing:
  inset: "12px"
  lead-inset: "13px"
  section-gap: "16px"
  brief-gap: "18px"
  outer-x: "32px"
components:
  badge-official:
    backgroundColor: "{colors.official}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "4px 7px 3px"
  badge-confirmed:
    backgroundColor: "{colors.confirmed}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "4px 7px 3px"
  badge-reported:
    backgroundColor: "{colors.reported}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "4px 7px 3px"
  badge-claim:
    backgroundColor: "{colors.claim}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "4px 7px 3px"
  fact-summary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "5px 16px 7px"
  lead-report:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "{spacing.lead-inset}"
    height: "494px"
  medium-report:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "8px 11px"
    height: "251px"
  brief-report:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: "40px"
  chronology-rail:
    backgroundColor: "{colors.utc-rail}"
    textColor: "{colors.white}"
    padding: "0 15px"
    height: "39px"
  date-check:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    height: "166px"
---

# Design System: Sunday broadsheet

## Overview

**Creative North Star: "The Sunday Broadsheet"**

Warm newsprint, a dominant dated masthead, and bright outlined illustrations
give this daily world-news image its newspaper character. The user pins the
composition, palette, and font pairing. This document records their implemented
expression in `index.html`; the binding surface sequence also lives in
`.makefun-kit/direction.md`.

The system is dense, flat, and editorial. Hairline rules organize reports on a
continuous paper ground. Serif headlines, condensed figures, and sans-serif
explanatory text have distinct jobs; source lines and epistemic labels remain
part of each report's visual structure. The deliverable is a static square
image exported from fixed-size HTML.

**Key Characteristics:**

- Warm paper and dark ink with maroon date emphasis.
- Bright daylight illustration grounds and saturated scene accents.
- Playfair headlines, Oswald figures, and Inter explanatory text.
- Sharp rectangular report frames separated by fine rules.
- Visible attribution, epistemic status, and adjacent-day exclusions.

## Colors

The palette pairs a warm newspaper ground with saturated editorial accents;
the frontmatter contains the normative values extracted from the code.
The sidecar's derived tonal ramps are panel previews, not additional approved
colors for the image.

### Primary

- **Date Maroon** (`maroon`): the italic month, report numbers, fact values,
  locator pins, DATE CHECK frame, and REPORTED labels share this accent.

### Secondary

- **Editorial Cobalt** (`blue`): recurring strong blue shapes in the drawn scenes.
- **Editorial Crimson** (`red`): illustration details, flags, and urgent scene accents.
- **Editorial Emerald** (`green`): recurring roofs, flags, and scene details.
- **Editorial Amber** (`gold`): warm illustration structures and highlights.
- **Chronology Gold** (`utc-highlight`): times inside the dark UTC rail.

### Tertiary

- **Institutional Green** (`official`): OFFICIAL labels.
- **Result Blue** (`confirmed`): CONFIRMED labels.
- **Claim Brown** (`claim`): CLAIM labels.

These status colors encode the written categories; scene colors do not acquire
those meanings merely by using a similar hue. REPORTED reuses Date Maroon.

### Neutral

- **Warm Newsprint** (`paper`): the page and report-card ground.
- **Printing Ink** (`ink`): text, strong section rules, and illustration outlines.
- **Paper Rule** (`rule`): report frames, illustration frames, and column dividers.
- **Brief Rule** (`brief-rule`): lighter separators between lower-deck rows.
- **Source Umber** (`source-muted`): source times and brief outlet names.
- **Chronology Slate** (`utc-rail`): the dark chronology strip.
- **Daylight Sky**, **Daylight Sand**, and **Daylight Leaf** (`daylight-sky`,
  `daylight-sand`, `daylight-leaf`): recurring light scene grounds; the locator
  also uses Daylight Sky.
- **Label White** (`white`): text on solid status labels and chronology,
  plus map-pin outlines and illustration highlights.

**The Pinned Palette Rule.** Retain the warm paper, maroon date emphasis,
saturated editorial accents, and luminous daylight grounds chosen by the user.

## Typography

**Display Font:** Playfair Display Bold, registered as `Playfair`, with Georgia
and serif fallbacks. The italic month uses the separate `PlayfairItalic` face.

**Body Font:** Inter Regular, registered as `Inter`, with Arial and sans-serif
fallbacks. The CSS requests bold Inter for labels, places, and source names;
only the Regular Inter font file is registered.

**Numeral Font:** Oswald Bold, registered as `Oswald`, with Arial and sans-serif
fallbacks. All active faces load from the project's bundled `fonts/` directory.

**Character:** Contrast comes from editorial serifs, condensed figures, and
compact sans-serif explanation. The italic month changes both face and color
within the full date, as the user requested.

### Hierarchy

- **Display** (`display`): the full date, kept on one line; the month uses
  `display-month` and explicit italic styling.
- **Headline** (`headline`): lead-report titles, with a two-line minimum block
  (90px). Medium-report titles use `headline-medium` and a minimum block (65px).
- **Body** (`body`): the lower-deck brief copy. Lead facts and impact lines use
  `body-lead`; medium key facts are smaller (15px / 1.35).
- **Label** (`label`): full-size solid status labels. Medium labels shrink
  (12px / 1.3); lower-deck status letters shrink further (11px / 1.35).
- **Source** (`source`): lead attributions; medium attributions use a smaller
  size (12px / 1.3). Outlet names are bold within the source line.
- **Fact Value** (`fact-value`): the six masthead figures. Their explanatory
  labels use Inter (16px / 1.35).
- **Metric** (`metric`): oversized SVG lead-scene figures, placed on a light
  rectangular shelf. This role is SVG text, without a CSS line-height rule.

The locator heading is Playfair (30px / 1.15). The lower-deck heading and the
DATE CHECK label use Oswald (24px / 1.25 and 28px / 1.6 respectively). Brief
copy, source lines, the dek, and several metadata rows currently use
`white-space: nowrap`; that implementation fact does not guarantee text fit.

**The Three Families Rule.** Preserve Playfair for the date and report
headlines, Oswald for display figures and compact section labels, and Inter for
explanatory text and attribution. The dek is italic Playfair in maroon; the
headline roles use a compact 1.12 line-height and -0.01em tracking.

## Layout

The source canvas is fixed (2048 × 2048px), exported to a square image
(1024 × 1024px) through the established Lanczos3 reduction. All CSS dimensions
refer to the source canvas. The export halves their pixel dimensions; it does
not reflow the composition. There are no responsive breakpoints.

The main container uses top, horizontal, and bottom padding (28px, 32px, 30px),
with a repeated section gap (`section-gap`). The user-pinned sequence is:

1. A masthead block (294px high) containing the full date, one-line dek, six
   equal-width fact boxes in a strip (72px high), a text region strip (24px
   high), and the UTC chronology rail.
2. A four-track lead row (494px high): three equal reports and a locator map
   with 1.12× their track width. The gutters match the section gap.
3. Ten medium reports in five columns and two rows (518px total; each row
   251px), with the same gutters.
4. A full-width lower deck (450px high) with a heading and three equal brief
   columns. Each column contains ten rows (41px each); column gaps use
   `brief-gap`.
5. A DATE CHECK footer (166px high), split into a label column (151px wide)
   and the exclusions, epistemic legend, and tally.

Lead reports use `lead-inset`; medium reports use `inset`, meeting the user's
minimum card inset. Lead art is a fixed band (218px high); medium art is a
shorter band (96px high). Medium metadata sits in its own row above the
illustration. The region strip is plain
text in the final code, rather than interactive pills.

The date, lead scenes, and large figures establish the intended thumbnail
hierarchy. The dense briefs require the full image; geometric bounds alone do
not establish thumbnail legibility or factual accuracy.

**The Fixed Canvas Rule.** Preserve the user's square export composition;
document its fixed geometry without adding responsive reflow or app behavior.

## Elevation & Depth

The page uses no box shadows, text shadows, blur, or raised interface surfaces.
Paper-colored report frames and progressively lighter rules provide structure.
Within SVG illustrations, flat colored shapes, dark outlines, overlaps, and
tonal facets supply pictorial depth. The light metric shelf inside lead scenes
belongs to the drawing rather than an elevated interface card.

## Shapes

The document uses square corners (`square`), rectangular image bands, solid
rectangular status labels, and straight newspaper rules. Report and image
frames use crisp 1.5px borders in `rule`. Stronger ink rules mark the masthead (5px),
fact strip (2px), and lower deck (3px); the DATE CHECK frame uses maroon (2px).
Circular map pins and dots are geographic markers. Drawn people, scenery, and
other scene geometry remain illustration-specific, not UI component shapes.

## Components

All components are static parts of an exported news image. The implementation
has no buttons, inputs, menus, hover states, focus treatments, or animations.
Sidecar specimens demonstrate existing visual patterns with sample copy;
they do not add interactions or freeze the edition's news claims.

### Masthead and fact summaries

A full-width newspaper date leads the image. The month is italic maroon; the
remaining date is dark Playfair. Six equal fact cells use condensed maroon
values above short Inter attribution lines. Hairline vertical dividers stop
after the fifth cell. Each fact cell uses the padding in `fact-summary`.

### Chronology rail

A flat dark strip (`chronology-rail`) pairs an Oswald title with compact Inter
update text and gold times. Its title in this edition is “SUNDAY IN UTC.”
Times describe the attribution already supplied by the edition; the visual
pattern does not establish an exact event timestamp.

### Epistemic labels

Four solid rectangular label variants use white uppercase text: OFFICIAL,
CONFIRMED, REPORTED, and CLAIM. Lead labels use the frontmatter dimensions;
medium labels use compact padding (3px 5px). Briefs use single-letter forms
(O, C, R, K) with a minimum width (17px), explained by the lower-deck heading
and footer legend. These are labels, not filters or controls.

### Lead and medium reports

Both report sizes share a clean white ground, crisp border, sharp corners, a numbered
place label, a solid epistemic label, a drawn SVG scene, a Playfair headline,
and a bottom source line. The lead adds a fact, a small maroon “WHY IT MATTERS”
label (13px / 1.4), and an impact line. The medium report has one smaller key
fact. Medium reports add a second concise context line from the verified
editorial ledger. Source rows use available vertical space to sit at the card
bottom. The white surface and warm-paper grid remain distinct at export size.

### Geographic locator

The fourth lead-row cell contains a Playfair heading, an illustrated-report
range, a sky-ground world map (222px high), a three-column key, and a location
qualification note. The code places the Natural Earth country polygons in
`world-coastline.svg` beneath projected markers: thirteen numbered red pins use
white outlines and leader lines, and thirty smaller red dots represent briefs.
Country borders use `map-line`; the equirectangular coordinate transform is
shared by marker placement and the map. Reporting and research origins remain
explicitly distinguished from literal event locations; the orbit story's pin
marks China, not the spacecraft's position.

### Brief rows

A compact single-line row (`brief-report`) combines an Oswald number, 23px Inter
copy at 1.28 line-height, a dark-gray outlet name, and a solid status letter
aligned to the right with a 12px clear margin. Fine horizontal rules separate
rows. Column dividers appear after the first two columns. A browser geometry
audit verifies all thirty rows stay inside their column without collisions.

### DATE CHECK footer

A maroon frame encloses a solid maroon left label with white Oswald text. The
paper-colored right side groups adjacent-day exclusions, the four-status
legend, and the derived edition tally. Its smaller text is part of the image,
with no expandable or interactive state.

## Do's and Don'ts

### Do:

- Do preserve the user's fixed square broadsheet composition and reading order.
- Do keep the warm paper, dark ink, maroon date, and bright scene palette.
- Do retain the bundled Playfair, Oswald, and Inter role assignments.
- Do keep an outlet and explicit epistemic status visually attached to each report.
- Do preserve fine rules, sharp corners, and the distinction between map origins and event locations.

### Don't:

- Don't replace the pinned grid with responsive app layouts or interactive controls.
- Don't turn static status labels into filter pills or action buttons.
- Don't substitute soft shadows, rounded panels, or muted scene grounds for the chosen print treatment.
- Don't imply that a reported update time is necessarily the event time.
- Don't treat the documented geometry or a bounds check as proof of thumbnail readability or factual accuracy.
