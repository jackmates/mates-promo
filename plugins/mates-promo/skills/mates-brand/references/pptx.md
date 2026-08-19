# MATES presentations (.pptx)

Read the standard `pptx` skill first for technical implementation. 16:9 widescreen (10" × 5.625"). Font face `"Neue Haas Grotesk Display Pro"` (fallback Arial). Office hex tokens per SKILL.md.

## Type scale (points)

| Role | Weight | Size | Tracking | Use |
|---|---|---|---|---|
| Display | 65 Medium | 60 | -2% | Title slide |
| H1 | 65 Medium | 36 | -2% | Slide titles |
| H2 | 65 Medium | 24 | -2% | Slide subtitles, section divider titles at 44 |
| H3 | 65 Medium | 18 | -1% | Card and callout headings |
| Body | 55 Roman | 14 / 1.3 | 0 | Slide copy |
| Small | 55 Roman | 10 | 0 | Footnotes, slide numbers, sources |
| Label | 65 Medium | 10, UPPERCASE | +8% | Kickers, agenda numbers, chart labels |
| Number XL | 45 Light | 96 | 0 | Full-slide stat |
| Number L | 65 Medium | 60 | 0 | Supporting stat |
| Number M | 65 Medium | 36 | 0 | Inline metrics |

## Slide architecture

**Title slide (Cover theme).** `#1A1A1A` background. `MatesLogo_LightColor_1000w.png` top-left, ~1.2" wide. Optional Label kicker in `#888888`. Display title in white, lower-left quadrant. Subtitle H2 in `#888888`. Date and client in Small, `#888888`, bottom-left.

**Section dividers (Cover theme).** `#1A1A1A` background. Section title in white at 44pt, left-aligned, vertically centred. Section number as a ghost numeral: 45 Light, 96pt or larger, white at 8 to 15% opacity, top-right. Numbering the sections ("02") is the house move; keep it consistent with any agenda slide.

**Content slides (Paper theme).** White background. Label kicker top-left (section number and name) in `#8C8C8C`, slide title in H1 black below it. Body at 14pt, 1.3 line height. Slide number in Small, `#8C8C8C`, bottom-right. All content aligns to one left edge, margin at least 0.7" all sides.

**Stat slides.** One hero number (Number XL, 45 Light) or up to three Number L stats on a 4/4/4 grid. Label below each number in `#8C8C8C`, one Small line of context under that. Generous emptiness: a single powerful stat beats three weak ones.

**Closing slide (Cover theme).** `#1A1A1A`, logo centred, contact or URL in Small `#888888` below. Second and last logo appearance in the deck.

## Design rules

- No bullet points where avoidable: short statements, cards on the grid, or split the slide. One idea per slide; if it feels cramped, it is two slides.
- No gradients, shadows, clip art, or decorative shapes. The typography is the design.
- Photography, if used, is high quality and edge-to-edge. Never stock illustrations.
- Charts: key series in the accent (when on) or ink; other series in the ink greys (`#4D4D4D`, `#8C8C8C`, `#CCCCCC`). Signed data (deltas, diverging bars, waterfalls) uses the semantic pair from SKILL.md instead: `#27500A` up, `#791F1F` down, and the accent stays out of that chart. Axis text Small `#8C8C8C`. Horizontal gridlines `#E5E5E5` only. Direct-label series instead of legends where possible.
- Stat slides with a comparison: put the signed change beside the hero number as a small delta chip (Label size, `#27500A` on `#EAF3DE` up, `#791F1F` on `#FCEBEB` down, grey when under 2%).
- Accent (when on): the one key stat, the recommended option's highlight, or a single rule under the title of the most important slide. Cap it at a few appearances per deck.
- Tables follow the docx table spec, scaled up (headers Label 10pt on black, body 12 to 14pt).

## Checklist

1. Title and closing dark with the light logo; content slides white, no logo.
2. Sections numbered; kickers and slide numbers consistent.
3. One left alignment edge across the deck; margins at least 0.7".
4. Palette: ink greys plus at most one accent, used a handful of times.
5. No bullets where a statement or grid works; no decoration.
6. Writing: MATES voice, sentence case, no em or en dashes.
