# MATES Word documents (.docx)

Read the standard `docx` skill first for technical implementation. This file translates the brand tokens into document architecture. Use the Office hex equivalents from SKILL.md (no alpha in Word): ink `#000000`, ink-70 `#4D4D4D`, ink-45 `#8C8C8C`, ink-20 `#CCCCCC`, border `#E5E5E5`, surface `#F5F5F5`, cover `#1A1A1A`.

Font: `"Neue Haas Grotesk Display Pro"` (embed if the pipeline supports it; Arial is the fallback). Weights via the named fonts: headings "… Display Pro Medium" behaviour = 65 Medium, body = 55 Roman, display numbers = 45 Light. Never apply faux bold to fake a weight.

## Type scale (points)

| Role | Weight | Size | Tracking | Use |
|---|---|---|---|---|
| Display | 65 Medium | 72 | -2% | Cover title |
| H1 | 65 Medium | 36 | -2% | Major sections |
| H2 | 65 Medium | 24 | -2% | Subsections |
| H3 | 65 Medium | 14 | -1% | Minor headings |
| Body | 55 Roman | 10 / 1.3 line | 0 | Running copy, 6pt space after paragraphs, no first-line indents |
| Small | 55 Roman | 9 | 0 | Page numbers, dates, captions |
| Label | 65 Medium | 8, UPPERCASE | +8% | Section kickers ("02 · Findings"), figure labels |
| Number XL | 45 Light | 96 | 0 | Hero statistic |
| Number L | 65 Medium | 48 | 0 | Supporting statistics |

## Cover page (Cover theme)

- Full-bleed `#1A1A1A` background.
- `MatesLogo_LightColor_1000w.png` top-left, ~1.5" wide. This is the document's only logo.
- Optional Label kicker in `#888888` above the title (project type or section number).
- Title in Display, white, lower-left third of the page. Client or subtitle below it in H2, `#888888`. Date bottom-left in Small, `#888888`.
- Nothing else. No borders, no rules, no decoration; the type breathes.

## Interior pages (Paper theme)

- White background. Asymmetric Swiss margins: 1.2" left, 1" right, 1" top and bottom.
- Section openers: Label kicker ("01 · Context") in `#8C8C8C`, then H1 in black with at least 24pt space above. Number the major sections.
- Page numbers: Small, `#8C8C8C`, bottom-right, bare numeral (no "Page X of Y").
- Statements (pull quotes): 65 Medium, 14 to 18pt, black, generous whitespace above and below, no quotation marks, no italics.
- Section dividers: a single 1pt black rule across the text width with 24pt space either side. If the accent is on, the divider under the most important section opener may be accent; use it once or twice per document at most.

## Tables

- Header row: black fill, white text, Label style (8 to 9pt, uppercase, +8% tracking) or 10pt Medium if the labels are long.
- Body rows alternate white and `#F5F5F5`. Borders `#E5E5E5`, 0.5pt, horizontal only, never vertical.
- Cell padding at least 6pt vertical, 8pt horizontal. Text columns left-aligned, number columns right-aligned with consistent decimal places. No merged cells unless structurally necessary.
- A featured row (the recommendation, the winner) may take an accent left border or accent text in one cell when the accent is on.
- Change columns (vs prior period, vs last year) use the semantic delta colours from SKILL.md: `#27500A` text on `#EAF3DE` positive, `#791F1F` on `#FCEBEB` negative, `#8C8C8C` plain when under 2%, values always signed. A table with delta colours does not also use the accent.

## Micro-typography in Word

Word's autocorrect is not on your side when generating programmatically: insert curly quotes and the real ellipsis character yourself. Never em or en dashes in MATES copy (restructure the sentence). Non-breaking spaces between values and units. British English spellcheck language (`en-GB`).

## Checklist

1. Cover: dark, correct light logo variant, Display title lower-left.
2. Interior: white, asymmetric margins, sections numbered with Label kickers.
3. Tables: horizontal rules only, alternating rows, tabular alignment.
4. Palette: black, white, the ink greys, at most one accent used sparingly.
5. Logo appears exactly once (cover).
6. Writing: MATES voice, British English, sentence case, no em or en dashes.
