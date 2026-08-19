# MATES spreadsheets (.xlsx)

Read the standard `xlsx` skill first for technical implementation. Spreadsheets prioritise clarity and function; brand expression is quiet and typographic.

- **Font:** Arial throughout (10pt body, 11pt bold headers). Neue Haas Grotesk does not render reliably cross-platform in Excel, and a spreadsheet that opens wrong is off-brand in the way that matters most.
- **Title cell** (A1 area): 14pt bold black, merged across the relevant columns. Below it a label-style subtitle in `#8C8C8C` (9pt, uppercase, e.g. "Q3 2026 · PREPARED BY MATES").
- **Header row:** black fill `#000000`, white bold text. Freeze it. Auto-filter on data tables.
- **Body rows:** alternating white and `#F5F5F5`. Borders `#E5E5E5`, thin, horizontal only.
- **Alignment:** text left, numbers right, consistent decimals per column. Follow the xlsx skill's number format conventions (thousands separators, currency, percentages). Dates in a single consistent format.
- **Column widths:** fitted, minimum 12 characters. Never default narrow columns, never spilling text.
- **Change columns (vs prior period, vs target):** semantic delta colours per SKILL.md. Positive: text `#27500A` on fill `#EAF3DE`. Negative: text `#791F1F` on fill `#FCEBEB`. Changes under 2%: plain `#8C8C8C` text, no fill. Always signed number formats (`+0.0%;-0.0%`). For metrics where up is bad, colour by whether the movement is good.
- **Accent (when on):** conditional formatting for the one thing that matters (the recommended row, the out-of-range value) in `#CA2A4A` text or a 10% tint fill `#FAE9ED`. Never in a sheet that already carries delta colours, and never colour-scale rainbows; if a gradient scale is genuinely needed, use white to `#CCCCCC`.
- **Charts in sheets:** follow the chart rules in SKILL.md (ink series ramp `#000000`/`#4D4D4D`/`#8C8C8C`/`#CCCCCC`, accent for the key series when on, horizontal gridlines `#E5E5E5`).
- **Sheet hygiene:** descriptive tab names (never "Sheet1"), one table per sheet where possible, a README or notes sheet for anything requiring explanation, no gridline clutter around finished report-style sheets (turn worksheet gridlines off when the table carries its own rules).

## Checklist

1. Header row frozen, black, filtered.
2. Alternating rows, horizontal hairlines only.
3. Number formats consistent and right-aligned; fitted columns.
4. At most one accent, only on the finding that matters.
5. Tab names descriptive; no leftover default sheets.
