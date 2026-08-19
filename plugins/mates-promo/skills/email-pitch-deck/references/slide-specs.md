# Presentation page, slide by slide

The page arrives from the template already designed. Seventeen slides at 1920 x 1080, chrome, grid, type and layout in place. **Replace the copy, keep the frames.** Do not rebuild a slide that already exists, and do not reposition text nodes unless the new copy genuinely does not fit.

Template page `2640:1112` in `PIbHg2F1KB9stkcsQyIz8J`. In the client file it has been renamed `<Brand> Presentation`.

Read each frame's existing text nodes with `get_metadata` before writing. The node names are the current copy, which tells you what each slot is for.

---

**01 Cover.** Deck title, brand name, date and MATES.

**02 What we're doing today.** Three numbered lines. Show them the biggest opportunities. Leave them clear on what to do next, whoever does it. Work out if MATES is the right partner. Keep the third line. It is doing real work.

**03 What you told us.** Two columns, `Your goals` and `What's in the way`. Use the client's own words from the transcript or thread, verbatim, in quotation marks. This is the highest value slide in the deck and the one most often filled with paraphrase. Do not paraphrase.

**04 The story your data tells.** One paragraph across 1600, no tiles, no chart. Growth, email's share, the honest attribution lens, where revenue concentrates, and whatever broke most recently. Written to be read aloud.

**05 Where your customers actually are.** A lifecycle rail already drawn: a line at y 520, five circles on it, stage name at y 575, a 300px note at y 630. Replace the stage names and the notes. One number per stage, the one that stage is failing on.

**06, 07, 08 Opportunity 1, 2, 3.** Identical structure each: kicker in caps at y 300, statement at y 350, three or four evidence lines at y 620, a `What good looks like` line at y 880.

Order them by the client's stated priority, not by size. The one they already care about goes first.

**09 Working well. Leave it alone.** Five lines of what is genuinely good, with numbers. This slide buys the right to everything before it. Do not hedge it and do not cut it for time.

**10 The full audit is yours.** Title, link line, body, and the looping audit reel at about 704 x 404 at x 1166, y 596. Build the reel per the recipe in `${CLAUDE_PLUGIN_ROOT}/references/figma-transport.md` once the Full Audit page exists.

**11 The stop.** One question, nothing else. `On a scale of 1 to 10, how important is it to fix these?` Then stop talking.

**12 What great account management looks like.** Two columns of task and hours rows with hairline separators, totalling to a monthly range. Roughly fourteen rows. Adjust the hours to the account's real size, do not ship the template's numbers unchecked.

**13 Two ways to get those hours.** Hire for it against plug MATES in. Be honest about both. The hire column carries recruitment time, fixed cost and the management burden.

**14 How we'd start.** The entry offer, priced, with phasing anchored to the client's own calendar rather than a generic 90 days. Retainer tiers in one line beneath.

**15 Our promise.** Three lines. Nothing ships without sign off. A named first milestone with a money back position. Committed turnarounds.

Check the named milestone against the audit's phased path. On the fourfive build the promise made a design system the first milestone while the audit placed it two phases later, and only a human reading both caught it.

**16 In good company.** Client references. **Delete this slide** unless there are real, named, cleared references. Deleted on the fourfive build. Never populate it with invented testimonials or results.

**17 Getting started.** Three numbered steps with real dates, then `Questions we haven't answered?`

---

## Editing copy in place

Every text change follows the canonical recipe: read the node's current fonts with `getStyledTextSegments(['fontName'])`, load each one, await, then set `characters`. Loading a hardcoded default will throw on any slide that uses a weight you did not expect.

Batch by slide. Return the mutated node ids. Screenshot the slide afterwards and check for overflow, because the template's boxes are sized to the old copy.

## Length

Sixteen slides after deleting 16, for a 45 minute meeting, and about a third of that should be them talking. If a slide does not change what the client thinks or ask them for something, cut it.
