---
name: email-audit-file
description: Builds a complete MATES email opportunity audit Figma file for a brand, end to end and unattended. Use when the user says "build an email audit for [brand]", "run the audit file", "new audit file", "do a full email audit in Figma", "pitch file for [brand]", "audit [brand] like we did fourfive", or names a prospect and asks for the audit and pitch. This is the driver: it runs the competitor benchmark, email archive, data pull, audit deck and pitch deck in the right order and writes the run log. Do not run the sub skills individually unless the user asks for just one page.
---

# Email audit file, driver

Build the whole file. Runs long, usually overnight. The user will not be watching, so decide, record the decision, and keep going.

## Read first

- `${CLAUDE_PLUGIN_ROOT}/references/file-structure.md` for page order and naming
- `${CLAUDE_PLUGIN_ROOT}/references/figma-transport.md` before any image work
- `${CLAUDE_PLUGIN_ROOT}/references/metric-rules.md` before any number
- `${CLAUDE_PLUGIN_ROOT}/references/slide-system.md` before any slide
- the `mates-brand` skill for the design system

## Phase 0, preflight

Ask once, in a single `AskUserQuestion`, then do not interrupt again:

1. **Brand and Klaviyo account.** Which connected Klaviyo MCP is the brand. List what is connected.
2. **The duplicated template.** Tell them to duplicate `Mates - Standard Email Presentations` (`PIbHg2F1KB9stkcsQyIz8J`), rename it `<Brand>-Audit`, and paste the new file URL. Then set the file up per `${CLAUDE_PLUGIN_ROOT}/references/file-structure.md`: delete Onboarding and Email Types, rename `Email Opportunity Audit` to `<Brand> Presentation`, and create the Full Audit, Competitors and archive pages. Leave 🎨 Icons until the end.
3. **Meeting context.** Date of the pitch, who is in the room, and where the brief came from: a transcript, an email thread, or nothing. If nothing, say so and the pitch deck will be built from the audit alone.
4. **Anything off limits.** Pricing, named competitors, commitments not to make.

Then check the tools yourself rather than asking. For each of Klaviyo, Hiro Analytics, Triple Whale, Google Analytics, Panoramata, Figma and Chrome, make one cheap read call and record the result in the run log:

| Tool | If connected | If not |
|---|---|---|
| Klaviyo MCP | `get_account_details` | Stop. There is no audit without it. |
| Hiro Analytics | `list_clients`, find the brand, keep the `client_id` | Fall back to Klaviyo API figures and flag every subscriber number as less accurate |
| Triple Whale | `get-shop-info` | Drive Chrome to the Triple Whale dashboard. A plan tier block on the MCP does not mean the account lacks access |
| Google Analytics | `get_account_summaries` | Only needed if Triple Whale is absent |
| Panoramata | any board read | Drive Chrome to app.panoramata.co |
| Figma | `get_metadata` on the new file | Stop |
| Chrome | `tabs_context_mcp` | Note it. The archive page and any web fallback will not run |

Start the run log now at `<workdir>/run-log.md` from `references/run-log-template.md`. Append to it after every phase. It is the deliverable the user reads first in the morning.

## Phase 1, competitors

Invoke `mates-email-audit:email-competitor-benchmark`.

Builds the Competitors page. Returns a benchmark table, a creative teardown, and four to six captured reference emails already placed in Figma. The audit deck needs all of it.

## Phase 2, archive and data, in parallel

Start the archive first because it is the long pole, then do the data pull while it renders.

**Archive.** Invoke the `klaviyo-emails-to-figma` skill, targeting the new file and the page `<Brand>s Email Archive`. It needs an authenticated Klaviyo session, so if the user is asleep and no session exists, capture what you can and note the gap. `tall-screenshots-to-figma` covers the slicing if any email renders taller than about 5000px.

**Data.** Invoke `mates-email-audit:email-audit-data`. Produces `analysis_notes.md`, the single source of truth for every number in both decks.

Do not start Phase 3 until both are done. Audit slide 19 crops real emails out of the archive page.

## Phase 3, the audit deck

Invoke `mates-email-audit:email-audit-deck`. Builds the 23 slide Full Audit page from `analysis_notes.md` plus the competitor output.

## Phase 4, the pitch deck

Invoke `mates-email-audit:email-pitch-deck`. Fills the Presentation page, which already arrived designed from the template, with copy drawn from the finished audit.

Then reconcile the two, line by line, against `analysis_notes.md`. Every number in the pitch must appear in the audit and in the analysis file. Fix the pitch, not the audit. This pass is not optional: on the fourfive run it caught four content drifts that would have been said out loud in the room.

## Phase 5, the reel and final QA

Build the looping audit preview on the pitch slide that hands over the audit, per the animated preview recipe in `figma-transport.md`. Twenty three variants, 0.2s each, looping.

Then screenshot every slide on both pages once more. List defects, fix them, and put anything you could not fix in the run log under "needs a human eye".

## Working unattended

- **Decide, do not wait.** Every choice goes in the run log with the reason and what the alternative was. The user reads the log, not a list of questions they never saw.
- **Never invent a number.** If a figure cannot be sourced, leave the claim out and log the gap. A missing slide is recoverable in the morning. A wrong number said out loud to a client is not.
- **Never invent social proof.** No testimonials, no client names, no case study results that were not supplied.
- **Page switching** is handled by `setCurrentPageAsync` inside `use_figma`. Driving the user's computer to click between pages is a fallback for when the desktop app has lost sync, not the normal route.
- **When an agent dies mid build**, and one will, verify what survived with `get_metadata` before rebuilding. Figma scripts are atomic, so a failed call leaves nothing behind, but a killed agent can leave a half built page.
- **Budget.** The fourfive build was roughly six hours of wall clock. Most of it is the archive render.

## Finish

Report: the file URL, what is on each page, the font actually used, every assumption from the run log, and the list of things needing a human eye. Send the run log as a file.
