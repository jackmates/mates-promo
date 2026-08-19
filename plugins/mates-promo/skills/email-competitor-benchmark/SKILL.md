---
name: email-competitor-benchmark
description: Builds the Competitors page of a MATES email audit file. Finds an existing Panoramata benchmark group for the brand's category first, or composes a set of ten if none fits, pulls the benchmark table, captures reference emails from the premium tier, and writes the creative teardown that feeds the audit and pitch decks. Use when the user says "competitor benchmark", "who should we benchmark this brand against", "build the competitors page", "Panoramata board for [brand]", or "creative teardown".
---

# Competitor benchmark

Produces three things: a benchmark table, four to six captured reference emails placed in Figma, and a written creative teardown. The audit deck consumes all three across its competitor and creative slides.

Read `${CLAUDE_PLUGIN_ROOT}/references/slide-system.md` and the `mates-brand` skill before building anything.

## Step 1, look for an existing benchmark group before inventing one

Do not start by brainstorming competitors. Panoramata already carries curated benchmark groups by category and a group somebody has maintained beats a set improvised tonight.

1. Open Panoramata and search the category the brand actually sits in: supplements, skincare, coffee, activewear, whatever it is. Check both the public benchmark groups and any boards already in the MATES account.
2. Score each candidate group on three things: does it contain the brand already, does it span the price tiers rather than only the cheap end, and is it being kept current, meaning sends inside the last 30 days.
3. Take the best fit. If the brand is missing from it, add the brand so it appears in the table.
4. Only compose a set from scratch if nothing fits. Record which you did and why in the run log.

## Step 2, composing a set when you have to

Ten to fourteen brands. The mix matters more than the count:

- **Three or four direct rivals** at the same price and the same buyer.
- **Three or four aspirational brands** the client would like to be mistaken for. This tier is where the useful references come from.
- **Three or four volume players** who send hard and discount hard. They set the promotional floor and make the premium tier's restraint legible.
- **One or two adjacent category leaders** who are simply excellent at email.

Sanity check the list against how the brand positions itself, not against its revenue. A brand with medical grade certification and pro athlete founders benchmarks against premium, even if it currently sends like a discounter. That gap is the finding.

## Step 3, pull the benchmark

Use the Panoramata MCP for the numbers if one is connected. Per brand, last 30 days:

| Column | Note |
|---|---|
| Emails sent, 30d | The cadence argument |
| Promotional share | The discounting argument |
| Average email weight, kB | The build quality argument, and the one clients feel |
| Best practice score | Panoramata's own score |
| SMS sends | Usually zero, which is itself the point |

Add a set average row. Put the client's row first and in Medium, then the brand led tier, then the promo led tier, then the average.

**Take images through Chrome, not the MCP.** Image pulls burn MCP credits fast and Chrome gets the same pixels. Open the board in a tab, find the emails worth keeping, and screenshot them.

If there is no Panoramata MCP, drive the whole thing in Chrome. Read the table off the board and transcribe it. Check every number twice: a transposed figure here becomes a slide.

## Step 4, choose the reference emails

Four to six, from the aspirational tier, each earning its place by illustrating exactly one thing the client is not doing. Good ones look like:

- education led content that carries no offer at all
- a value add instead of a discount, a free item with a first order
- product ritual as content, a routine or a challenge rather than a product shot
- a recurring named editorial format that keeps the brand present between offers
- a modular live text build that lands at a fraction of the set's average weight

Write a caption for each naming the brand, the send, and the lesson in under twelve words.

## Step 5, get them into Figma

The images are on disk in the container and Figma upload endpoints are blocked. Follow the chunked base64 recipe in `${CLAUDE_PLUGIN_ROOT}/references/figma-transport.md`, and delegate the chunk pushing to subagents so the base64 never enters the driving context. Downscale each image to under 400 kB first.

## Step 6, build the Competitors page

Per `slide-system.md`. Slides:

1. **The set.** Who is in it, why these brands, over what window.
2. **The table.** Full benchmark, client row first.
3. **What the premium tier ships.** The captured references in a row, each about 380px wide with a 1px `3A3A3A` border and its caption beneath.
4. **The gap, measured.** Three stat tiles from the table: the client's email weight against the set average and the lightest, the best practice score against the leaders, the promotional share against both tiers.
5. **Fix, keep, borrow.** Three columns. Fix is what undercuts the brand. Keep is what is already working and must survive a rebuild. Borrow is what to take from the set, named.

## The teardown, written

Return a written teardown alongside the page. The audit deck needs prose, not just a table. Cover:

- where the brand's positioning actually sits, and whether email matches it
- the specific creative tells that undercut the price point: treatment of buttons and dividers, off palette colour, novelty type doing the work of a type system, flat hierarchy where eyebrow, headline and tag all read at one level
- build quality: weight, image slices against live text, dark mode, accessibility
- cadence and timing against the set, including whether the send time never moves
- what is genuinely good and should be protected

Be specific and be blunt. "The wavy CTAs read cheap at a premium price point" is useful. "Consider refreshing the design" is not.

## Return

The benchmark table as markdown, the chosen references with captions and node ids, the written teardown, and the Panoramata group used or composed with the reason.
