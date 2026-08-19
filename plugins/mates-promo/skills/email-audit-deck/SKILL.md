---
name: email-audit-deck
description: Builds the 23 slide Full Audit page of a MATES email audit Figma file from the analysis file and the competitor teardown. Use when the user says "build the audit deck", "make the Full Audit page", "put the audit into Figma", or after the analysis file and competitor benchmark are done. Handles the slide system, charts as vectors, competitor and internal creative evidence, and per slide visual QA.
---

# Full Audit deck

Twenty three slides on the Full Audit page. The deliverable a client keeps whatever they decide, so it has to stand alone without anybody presenting it.

## Before the first call

- `${CLAUDE_PLUGIN_ROOT}/references/slide-system.md`, canvas, type, tables, charts
- `${CLAUDE_PLUGIN_ROOT}/references/figma-transport.md`, before touching an image
- `references/slide-specs.md` next to this file, the slide by slide structure
- the `mates-brand` skill
- the `figma:figma-use` skill, mandatory before every `use_figma` call
- `analysis_notes.md`, the only place numbers come from

## Method

Build one slide per `use_figma` call. Screenshot it. Fix overflow and overlap. Move on. Two or three rebuilds per slide is normal and cheaper than a final pass that finds twenty broken slides at once.

Text is the usual failure. A wrapping text block needs `textAutoResize = 'HEIGHT'` and an explicit fixed width. Setting `FILL` alone collapses it to a thread of near zero width, which the metadata will not show you and the screenshot will.

## The opening caveat is not optional

Slide 02 states plainly that the audit reflects only the data available today, names the tools that were readable, and says that other tools in the stack may be running journeys or holding data that could not be seen. Then it names the access to request.

This is a standing MATES rule for client audits. It costs nothing, it is true, and it is the difference between a finding being wrong and a finding being appropriately scoped.

## Where each slide gets its material

| Slides | Source |
|---|---|
| 01, 02 | Windows and sources from the analysis file header |
| 03, 04 | Headline and scorecard |
| 05 to 08 | Revenue, list growth, deliverability sections |
| 09 to 13 | Flow map, flow performance, the lifecycle that carries the revenue, campaigns, account hygiene |
| 14 to 18 | The competitor benchmark and written teardown |
| 19 | Real crops from the email archive page in the same file |
| 20 to 22 | Opportunity map, phased path, monthly appendix |
| 23 | Closing |

## Charts

Build them as rectangles per `slide-system.md`. Three charts carry the deck: revenue by month with the attributed share, list growth by month, and campaign against flow revenue by month.

Put a caption above each naming the series. Two series without a caption are genuinely unreadable at slide scale, which visual QA on the fourfive build proved.

## Slide 19, evidence from their own sends

The most persuasive slide in the deck, because it is their work rather than an opinion.

1. `get_metadata` on the archive page to list recent campaign frames.
2. Screenshot several and actually look at them. Find clear examples of whatever the teardown named: a button treatment that undercuts the price point, a section divider doing the same, novelty type standing in for a type system, a hero where eyebrow, headline and tag all read at one level.
3. Place cropped copies. Clone the email rectangle into a small frame with `clipsContent = true` and offset the image inside so only the relevant band shows. Three or four crops, each about 520px wide, in a row, caption under each naming the problem.
4. If cropping proves unreliable, fall back to two full emails side by side scaled to about 700px tall with an annotation list. Say in the run log that you fell back.

Criticise the work, never the people. The client chose this agency and defending that choice is not a mode you want them in.

## Font

Ask for Neue Haas Grotesk Display Pro, list the available fonts, use the exact style strings returned. Fall back to Inter and say so in the final report. Do not guess style names: `Semi Bold` and `SemiBold` are different strings and one of them throws.

## Final pass

Screenshot all 23. List every remaining defect. Fix what you can. Log what you cannot under "needs a human eye".

## Return

Node ids for all 23 frames in order, the font used, which internal crops were chosen and why, and the defect list.
