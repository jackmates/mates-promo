---
name: mates-brand
description: "MATES brand design system for every visual deliverable. Use this skill WHENEVER creating ANY output for MATES that a human will look at: HTML pages, dashboards, reports, artifacts, microsites, landing pages, email mockups, Word documents (.docx), PowerPoint presentations (.pptx), or Excel spreadsheets (.xlsx). That includes proposals, pitches, strategy reports, audits, decks, performance reports, status pages, trackers, and internal tools. Also trigger when the user mentions 'on-brand', 'MATES style', 'our brand', 'company template', 'make it look like us', or asks for anything that should look like it came from a design company. For Office formats this skill layers on TOP of the standard docx, pptx, and xlsx skills: read those first for technical implementation, then apply this system. For HTML this skill IS the design system. The writing rules apply to all MATES copy in any format."
metadata:
  author: MATES
  version: "2.0"
---

# MATES Brand Design System

MATES is a design company working in the Swiss International Typographic Style: rigorous grid, grotesque typography, generous whitespace, restrained colour. Every deliverable must look like it was designed on purpose. No generic templates, no default blue, no decoration for decoration's sake. The typography IS the design.

One system, every touchpoint. The tokens below are canonical; each touchpoint (web, document, deck, spreadsheet) translates them, it never invents its own.

## Seven principles

1. **Grid first.** Every layout lives on a 12-column grid with an 8px base unit. Print uses an asymmetric margin grid (wider left). If an element is not on the grid, it is a mistake.
2. **Whitespace is structure.** Generous padding and margins are not waste, they are the design. When in doubt, add space, remove elements.
3. **The typeface is the brand.** Neue Haas Grotesk Display Pro everywhere, always. Hierarchy comes from weight and size: 65 Medium for headings, 55 Roman for body, 45 Light for oversized display numbers. Never let a renderer synthesise a fake bold or italic.
4. **Opacity, not hue.** To make text or a surface recede, reduce the opacity of ink (black on light, white on dark). Never introduce a new grey hue to signal hierarchy.
5. **Ink first, one accent when earned.** Deliverables are black, white, and ink opacities by default. One accent exists (MATES Crimson) and is opt-in per deliverable, capped at roughly 10 percent of visual surface. Never a second accent.
6. **Narrow measure.** Body text never exceeds 60 to 65 characters per line. Wide columns are illegible and look lazy.
7. **Documentation is demonstration.** Anything MATES ships teaches the system by example: numbered sections, labelled figures, aligned tables. If the deliverable looks like it could be a page from the brand book, it is right.

## Brand assets

```
mates-brand/
├── fonts/                       # Neue Haas Grotesk Display Pro, 16 weights (.otf)
│   ├── HaasGrotDisp-45Light.otf     ← Display numbers
│   ├── HaasGrotDisp-55Roman.otf     ← Body
│   ├── HaasGrotDisp-65Medium.otf    ← Headings, labels, emphasis
│   └── web/                     # Latin-subset woff2 (~16KB each) for HTML embedding
│       ├── HaasGrotDisp-45Light.woff2
│       ├── HaasGrotDisp-55Roman.woff2
│       └── HaasGrotDisp-65Medium.woff2
├── assets/logos/                # True transparent backgrounds: composite on any surface as-is
│   ├── MatesLogo_DarkColor_1000w.png   # Gradient M + black wordmark → light backgrounds
│   ├── MatesLogo_LightColor_1000w.png  # Gradient M + white wordmark → dark backgrounds
│   ├── MatesLogo_Black_1000w.png       # Mono black → light backgrounds, quiet contexts
│   └── MatesLogo_White_1000w.png       # Mono white → dark backgrounds, quiet contexts
└── references/                  # Touchpoint translations (see routing table below)
```

**Font handling per touchpoint.** HTML: embed the woff2 subsets (see `references/html.md`), fallback stack `'Neue Haas Grotesk Display Pro', 'Helvetica Neue', Helvetica, Arial, sans-serif`. DOCX and PPTX: name the font `"Neue Haas Grotesk Display Pro"`; Arial is the acceptable fallback (a Helvetica relative, keeps the Swiss feel). XLSX: Arial, function over purity. Never Calibri, never Times, never a non-grotesque.

**Logo rules.** Pick the variant by background (DarkColor on light, LightColor on dark; mono variants when the logo must recede). The pink-to-orange gradient lives in the logo only: never rebuild it in CSS, never apply it to text or backgrounds. Clear space around the logo equals the height of the M. Documents: cover only. Decks: title and closing slides only. HTML: once, in the header or the footer, small. Never inline in body content.

## Colour tokens

The identity relies on typography and layout, not colour. Two themes: Paper (light) and Cover (dark). Dark mode on the web IS the cover theme.

| Token | Paper (light) | Cover (dark) | Office hex | Usage |
|---|---|---|---|---|
| bg | `#FFFFFF` | `#1A1A1A` | same | Page background |
| surface | `#F5F5F5` | `#242424` | same | Cards, alternating table rows |
| border | `#E5E5E5` | `rgba(255,255,255,.12)` | `#E5E5E5` / `#3A3A3A` | Hairlines, table rules |
| ink | `rgba(0,0,0,1)` | `rgba(255,255,255,1)` | `#000000` / `#FFFFFF` | Primary text |
| ink-70 | `rgba(0,0,0,.70)` | `rgba(255,255,255,.70)` | `#4D4D4D` / `#B3B3B3` | Secondary text, long body on screens |
| ink-45 | `rgba(0,0,0,.45)` | `rgba(255,255,255,.55)` | `#8C8C8C` / `#888888` | Captions, meta, labels |
| ink-20 | `rgba(0,0,0,.20)` | `rgba(255,255,255,.25)` | `#CCCCCC` | Disabled, placeholders |
| ink-8 | `rgba(0,0,0,.08)` | `rgba(255,255,255,.08)` | n/a | Ghost numerals, watermarks |

Office formats cannot render alpha text, so use the precomputed hex equivalents there. The point of the ramp: one ink, four strengths, zero decisions about which grey to pick.

### The accent: MATES Crimson

Sampled from the leading edge of the M gradient. **Off by default.** Turn it on when a deliverable needs a call to action, one key data series, or a featured highlight, and the user or context supports it. Mono is never wrong.

| Token | Value | Usage |
|---|---|---|
| accent | `#CA2A4A` | CTAs, active states, the one key data series, featured rules. 4.5:1 on white, AA for text |
| accent (on dark) | `#E85A78` | Same roles on Cover backgrounds. 5.1:1 on `#1A1A1A` |
| accent-60 | 60% opacity | Hover states, secondary accent labels |
| accent-20 | 20% opacity | Tints, tag backgrounds |
| accent-10 | 10% opacity | Ghost tints, hover surfaces |

Caps: at most ~10 percent of the visual surface. Never for body text, never for whole-page backgrounds, never alongside a second accent, never as a gradient. In charts: the key series gets accent, every other series uses the ink opacity ramp (signed deltas are the exception, see below).

### Semantic delta colours

Signed change values (vs prior period, vs last year, vs target) read green when positive and red when negative, matching the Hiro report system. These are data semantics, not accents: they sit outside the one-accent rule but are confined to signed figures and their chart marks. Never decorative, never on unsigned values, never as emphasis.

| Token | Paper (light) | Cover (dark) | Usage |
|---|---|---|---|
| pos | text `#27500A`, tint `#EAF3DE` | text `#A6D284`, tint `rgba(166,210,132,.16)` | Positive deltas: badges, change columns, up marks |
| neg | text `#791F1F`, tint `#FCEBEB` | text `#F09A96`, tint `rgba(240,110,105,.16)` | Negative deltas: badges, change columns, down marks |

Rules: always sign the value (+18%, -6%). A change under 2 percent is noise, show it neutral (ink-45 on surface). Delta badges stay rectilinear per MATES geometry (do not import the Hiro pill shape). In charts, up and down marks use the text-colour values as solid fills; tints are for badge and cell backgrounds only. Semantic red and the crimson accent must never share one chart or table: where deltas are coloured, everything else stays ink. For metrics where up is bad (unsubscribe rate, complaint rate, costs), colour by whether the movement is good, and keep the sign visible either way.

## Type roles

One scale, translated per touchpoint. Weights: 300 = 45 Light, 400 = 55 Roman, 500 = 65 Medium.

| Role | Weight | Tracking | Web (px) | DOCX (pt) | PPTX (pt) | Use for |
|---|---|---|---|---|---|---|
| Display | 65 Medium | -0.02em | 40 to 72 (clamp) | 72 | 60 | Cover and title, lower-left placement |
| H1 | 65 Medium | -0.02em | 40 | 36 | 36 | Section headings, slide titles |
| H2 | 65 Medium | -0.02em | 28 | 24 | 24 | Subsections, slide subtitles |
| H3 | 65 Medium | -0.01em | 20 | 14 | 18 | Minor headings, card titles |
| Body | 55 Roman | 0 | 16 / 1.6 | 10 / 1.3 | 14 / 1.3 | Running copy |
| Small | 55 Roman | 0 | 14 | 9 | 10 | Meta, captions, footnotes, page numbers |
| Label | 65 Medium | +0.08em, UPPERCASE | 11 | 8 | 10 | Kickers, table headers, badges, section numbers |
| Number XL | 45 Light, tabular | 0 | 56 to 112 (clamp) | 96 | 96 | The one hero statistic |
| Number L | 65 Medium, tabular | 0 | 48 | 48 | 60 | Supporting statistics |

Headings and Display in ink at full strength. Labels usually ink-45. A statement (pull quote) is H3 to H2 size in 65 Medium with generous space around it, no quotation marks, no italics.

**Section numbering.** Number major sections with a Label-style kicker: `01`, `02`, `03`, paired with the section name. It is the cheapest way to make a deliverable feel designed and navigable.

## Spacing and grid

8px base unit on the web (8 / 16 / 32 / 64; section padding 64 minimum, 96 standard, 128 generous). Print keeps the existing asymmetric grid: 1.2" left margin, 1" elsewhere. Grid splits: 8/4, 6/6, 4/4/4, or 3/9. Never fractional splits. On small screens every column collapses to full width.

## Writing style

MATES copy is clear, confident, direct, in British English (colour, optimise, analyse). Active voice, present tense. Short paragraphs, two to three sentences. Sentence case headings, never Title Case, never ALL CAPS (the Label style is the single exception). Oxford comma always. No buzzwords: "we will build a scalable solution" becomes "we'll build this".

Micro-typography, non-negotiable in every format:

- **Never em or en dashes** in MATES copy. Restructure with commas, colons, full stops, or brackets. For client-voice work, check the client's tone of voice guide permits dashes before using them.
- Curly quotes and apostrophes (" " ' '), never straight. A real ellipsis character (…), never three full stops.
- Tabular figures for any column of numbers (`font-variant-numeric: tabular-nums` on the web; the bundled web fonts keep the `tnum` feature).
- Non-breaking space between a value and its unit ("10 MB", "3.2 s"); percentages close up ("45%").
- No widowed headings: `text-wrap: balance` on the web, manual line breaks in decks.

## Gotchas

- Never use a hue to signal hierarchy. Ink opacity only.
- Never bold-face your way to hierarchy. If everything is Medium, nothing is.
- Never centre body text. MATES sets type flush left, ragged right. (Display type on covers and closing slides may centre when the layout calls for it.)
- Tables: horizontal rules only, never vertical borders, never outlined grids.
- No rounded corners beyond 2px, no drop shadows, no decorative gradients. The style is rectilinear and flat.
- The logo is not a decoration. One appearance per touchpoint context, per the logo rules above.
- Sample nothing from the logo gradient except the defined accent tokens.
- A deliverable with one strong statistic beats one with six weak ones.

## Routing table

Read the touchpoint file before building. They are short and they carry the recipes.

| Building | Read |
|---|---|
| Anything HTML: artifact, dashboard, report page, microsite, tracker, email mockup | `references/html.md` |
| Word document (.docx) | the `docx` skill first, then `references/docx.md` |
| Presentation (.pptx) | the `pptx` skill first, then `references/pptx.md` |
| Spreadsheet (.xlsx) | the `xlsx` skill first, then `references/xlsx.md` |
| Restyling existing work, or final pre-delivery QA | `references/applying.md` |

For charts in any format, the `dataviz` skill governs chart mechanics; this skill overrides its palette (ink ramp plus optional accent) and typography.
