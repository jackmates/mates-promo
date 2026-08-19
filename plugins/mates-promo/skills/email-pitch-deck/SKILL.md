---
name: email-pitch-deck
description: Fills in the pitch Presentation page of a MATES email audit Figma file, compressing the finished audit into a deck for a live meeting. Use when the user says "build the pitch deck", "make the presentation page", "turn the audit into a pitch", or after the Full Audit page is complete. Covers the meeting narrative, the commercial slides, and the reconciliation pass against the audit.
---

# Pitch deck

Sixteen slides for a live room. Not a shorter audit: a different job. The audit proves, the pitch persuades and asks.

## This page is already built

It arrives from the MATES standard template as the `Email Opportunity Audit` page, renamed `<Brand> Presentation`. Seventeen slides, already designed. **The task is replacing copy, not building slides.** Keep every frame, position and style. Only move something if the new copy genuinely will not fit.

Read each frame's text nodes with `get_metadata` first. The node names carry the current copy, which tells you what each slot is for.

## Before the first call

- `${CLAUDE_PLUGIN_ROOT}/references/slide-system.md`
- `references/slide-specs.md` next to this file
- the `mates-brand` skill and the `figma:figma-use` skill
- `analysis_notes.md` for every number
- the finished Full Audit page
- the meeting transcript or email thread if there is one

## Build it from what they said, not only from what you found

The strongest slides in a pitch quote the client back to themselves. Mine the transcript or thread for their own words about goals and blockers and use them verbatim in quotation marks. A slide reading `there are so many flows I find it really overwhelming that we would have to rebrand them all` does more work than any finding, because it proves you listened.

If there is no transcript, build from the audit alone and note it in the run log. Do not invent a quote. Ever.

## The narrative

Set up, then evidence, then a stop, then the commercial ask. The stop matters: after three opportunity slides, put a slide that asks the room a question and hands the floor over. A pitch that runs uninterrupted to a price is a presentation, not a conversation.

## Numbers

Every number comes from `analysis_notes.md` and must already appear in the audit. When the audit gives two lenses, the pitch gives both. Volunteering the less flattering number is the single most credible thing in the deck.

Where prices are quoted in a currency the client does not use, show the conversion alongside: `€8,900 (about £7,600)`. Note the rate and the date in the run log so it can be refreshed if the paperwork goes out later.

## Reconcile before you finish

Read the pitch and the audit side by side against the analysis file. Check:

- every number in the pitch appears in the audit
- every claim is sourced, especially any claim about traffic, competitors or the client's own tooling
- send counts, window lengths and date ranges match exactly
- no slide claims a flow is missing when the audit shows it live but dormant, which is a different and better finding
- the sequence of work matches the audit's phased path

Fix the pitch, not the audit. On the fourfive run this pass caught four drifts.

## The handover slide

The slide that gives the audit away carries a looping preview of every audit slide, 0.2s each. Build it per the animated preview recipe in `${CLAUDE_PLUGIN_ROOT}/references/figma-transport.md`. Twenty three variants wired with `AFTER_TIMEOUT`, last looping back to first, one instance on the slide at about 704 x 404 in the lower right.

It plays in presentation mode only. Tell the user, because they will ask why the canvas shows a still.

## Return

Node ids for every frame, the reconciliation result including anything corrected, the FX rate and date if used, and anything needing a human eye.
