# Applying the system and shipping

Two jobs: restyling existing work into the MATES system, and the final QA pass before anything leaves the building.

## Restyling existing work

Work in this order; each step compounds the previous one.

**1. Audit.** Count what is there before changing anything: how many colours (target: ink plus at most one accent), how many typefaces (target: one), how many alignment edges (target: one per context), body measure (target: 62ch or less), section spacing (target: generous), whether hierarchy comes from hues, bolding, or boxes (target: weight, size, and opacity).

**2. Collapse the palette.** The most common fix. Replace every grey hue with the ink ramp, every default blue with ink, every decorative colour with nothing. If one colour survives, it is the accent, and only if it earns its cap.

```
Before: #333 text, #666 captions, #999 hints, #2563EB links, #10B981 success chips
After:  ink, ink-45, ink-20, ink underlined links, a Label badge (accent only if the deliverable has ONE key highlight)
```

**3. Fix the typography.** Swap the font to Neue Haas Grotesk (embed on web). Move hierarchy into the weight system: 65 Medium headings, 55 Roman body, 45 Light display numbers. Kill faux bold, Title Case, ALL CAPS headings (Label style excepted), and centred body text. Cap the measure.

**4. Add whitespace.** Whatever the spacing is, it is probably half of what MATES would use. Double section padding before shrinking anything else. Remove elements before shrinking whitespace.

**5. Introduce structure, not decoration.** Numbered section kickers, hairline rules, one ghost numeral, aligned tables. Delete icons-as-decoration, boxes around everything, and shadows. Every remaining element should be load-bearing.

**6. Fix responsiveness and modes (web).** Works at 320px and 1440px; both light and dark schemes; tables scroll; touch targets 44px.

## Turning the accent on

The accent is off by default. Turn it on when one of these is true: the deliverable has a single call to action; a chart has one series the reader must see first; a comparison has a winner. If nothing qualifies, ship mono, which is never wrong. When it is on: one hue (`#CA2A4A`, `#E85A78` on dark), roughly 10% of visual surface maximum, never body text, never page backgrounds, never a second accent, never a rebuilt gradient.

## Pre-ship checklist

Universal:

- [ ] One typeface; correct weights doing the hierarchy (65/55/45), no faux bold or italic
- [ ] Ink ramp only; zero stray hues; at most one accent inside its cap; red/green appears only on signed delta values and never beside the accent in one view
- [ ] One left alignment edge per context; body measure 62ch or under
- [ ] Sections numbered with Label kickers where the deliverable has sections
- [ ] Tables: horizontal hairlines only, tabular figures, numbers right-aligned
- [ ] Logo: correct variant for the background, correct count (docx once, pptx twice, web once)
- [ ] Gradient appears nowhere except inside the logo files
- [ ] Writing: British English, sentence case, Oxford comma, active voice, no em or en dashes, curly quotes, real ellipsis
- [ ] Whitespace: if it looks slightly too empty, it is right

Web additions:

- [ ] Fonts embedded and actually rendering (check it is not silently Arial)
- [ ] Light and dark schemes both checked; `color-scheme` and `theme-color` metas present
- [ ] No horizontal scroll at 320px; grids collapse; tables wrapped in overflow containers
- [ ] Touch targets at least 44px; focus rings visible; reduced motion honoured

Office additions:

- [ ] docx: dark cover with light logo, asymmetric margins, bare page numerals bottom-right
- [ ] pptx: dark title and closing, white content slides, one idea per slide, no bullet walls
- [ ] xlsx: frozen black header, alternating rows, consistent number formats, named tabs
