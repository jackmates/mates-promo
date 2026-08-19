# Slide system

Both decks in the file use one system. Read `mates-brand` first for the design system itself. This is its translation to a Figma slide.

## Canvas

- Slide frames are 1920 x 1080, corner radius 0.
- Dark theme throughout: background `1A1A1A`. Primary text white, secondary `B3B3B3`, tertiary `888888`, hairlines `3A3A3A`.
- Lay slides out left to right in a single row on the page, 100px gutters, x stepping by 2020. Name frames `01 Cover`, `02 Method` and so on, zero padded, so they sort.
- Margin 50px left, right and top for the chrome. Content starts at x 50.

## Chrome on every slide except the cover and the closing

| Element | Position | Type |
|---|---|---|
| `MATES` | x 50, y 52 | 20px Medium, white |
| Deck name, for example `Email Opportunity Audit` | x 512, y 52 | 20px Medium, `B3B3B3` |
| `MATES INC © 2026. CONFIDENTIAL` | x 50, y 1027 | 16px Regular, `888888` |
| Slide title | x 50, y 150 | 64px Medium, white |

Cover and closing slides carry the logo instead and no footer.

## Content blocks

**Kicker.** 22px Medium, uppercase, letter spacing 8%, `888888`, sits at y 300 above a statement. Use it for the section label on an opportunity slide.

**Statement.** 52px Medium, white, max width 1500. One idea. This is the line the room reads.

**Body.** 32px Regular, `B3B3B3`, line height 1.4, max width 1600 and preferably narrower. Never run body wider than about 65 characters.

**Bullet list.** Prefix each line with an en space and a hyphen, not a bullet glyph. 32px Regular at y 620, line height 1.5.

**Numbered steps.** Number at x 50 in 40px Medium white, text at x 140 in 40px Regular. Rows step by 130 to 140px.

**Stat tile.** Value 96px Medium white with tight tracking, label 26px `B3B3B3` below, sub line 22px `888888`. Three or four across, stepping by 368px from x 70.

**Two column.** Left at x 50, right at x 1000, each 800 wide. Column heading 40px Medium white, body 30px Regular `B3B3B3` beneath.

## Tables

- Header row: black fill with white 24px Medium, or on dark slides a `3A3A3A` hairline above and below and the header in white Medium.
- Body rows alternate transparent and `242424`.
- Horizontal 1px `3A3A3A` separators only. Never vertical rules, never an outlined grid.
- Text left aligned, numbers right aligned, tabular figures.
- Build as a vertical auto layout of horizontal auto layout rows with fixed column widths. Do not position cells absolutely.
- A verdict column reads better in Medium than in colour. Use the words Healthy, Improve, Rebuild rather than red and amber dots.

## Charts

Build charts as rectangles, not images.

- Bars are rectangles. Primary series white or `E5E5E5`, secondary `555555`. Baseline 1px `3A3A3A`.
- Label every third month at 20px `888888`. Three value ticks at most.
- No gridlines beyond the baseline, no legends inside the plot.
- Put a caption line above the chart naming the series, for example `Bars campaign revenue · line flow revenue, by month`. Visual QA on the fourfive build showed that without it a two series chart is genuinely ambiguous at slide scale.
- The `dataviz` skill governs chart mechanics. This file overrides its palette.

## Type and fonts

Ask for `Neue Haas Grotesk Display Pro` first: headings `65 Medium`, body `55 Roman`, display numbers `45 Light`.

```js
const fonts = await figma.listAvailableFontsAsync()
const haas = fonts.filter(f => f.fontName.family.indexOf('Haas') !== -1)
```

Use the exact style strings that come back. If the family is absent, fall back to `Inter` with Medium and Regular, and say so in the final report. Every text mutation follows the canonical recipe: load the font, await, mutate, return the node ids.

## Writing rules

- **No em dashes and no en dashes anywhere.** Restructure with commas, colons, full stops or brackets. Use `·` as a separator and the word `to` for ranges. This is a hard MATES rule and it applies to client voice work only after checking the client's own tone of voice guide permits dashes.
- Sentence case headings. Never title case, never all caps except the kicker style.
- British English. Oxford comma.
- Short paragraphs, two or three sentences.
- Curly quotes and apostrophes. A real ellipsis character.
- Percentages close up, `45%`. Non breaking space between a value and its unit, `10 MB`.
- No widowed headings. Break lines manually where a title wraps badly.

## Build discipline

Ten logical operations per `use_figma` call at most. Build a slide, screenshot it, fix the overflow, move on. Budget two or three rebuilds per slide, it is normal. Do a final pass over every slide at the end and list what still needs a human eye.
