---
name: email-audit-data
description: Pulls and reconciles every number for a MATES email audit into one analysis file, from Klaviyo, Hiro Analytics and Triple Whale or Google Analytics. Use when the user says "pull the audit numbers", "run the data for [brand]", "build the analysis file", "what do the numbers say for [brand]", or before building any audit or pitch slide. Produces analysis_notes.md, the single source of truth both decks reconcile against.
---

# Audit data

One output: `analysis_notes.md`. Every slide in both decks comes from it and nothing goes in a deck that is not in it first.

Read `${CLAUDE_PLUGIN_ROOT}/references/metric-rules.md` before the first call. It settles which tool owns which number and it is not negotiable.

## Windows

Fix these once and state them in the file header:

- reporting window, the last 30 days, with the month on month and year on year comparators
- detail window, the last 90 days against the prior 90
- trend, the last 13 full months, current part month excluded
- currency, confirmed with the client

## What to pull

Work through `references/pull-checklist.md`. In short:

**Hiro Analytics** for revenue, attribution share, list growth, campaign and flow performance, form performance, and the monthly trend. This matches what the client sees in their own Klaviyo interface, which is what stops an argument in the room.

**Klaviyo API** for structure only: every flow with its status and creation date, every form with its status, segments, tags, integrations, sending domains, and the A/B test history. Structure is where the findings hide. On fourfive it surfaced 66 draft flows across three agency generations, a Black Friday suite built and never launched, and two abandonment flows running live on overlapping triggers.

**Triple Whale or GA** for store revenue, orders and AOV, so email can be expressed as a share of the business rather than in isolation. If the MCP is blocked by plan tier, drive Chrome.

**Subscription platform**, usually Recharge, through whatever is reachable. Which lifecycle events are flowing into Klaviyo and which of them nothing acts on. Sample cancellations to see whether reasons are being captured and whether any save flow has ever fired.

## The five questions the audit answers

Structure the analysis around these. If a finding does not serve one, it is trivia.

1. **Is email keeping pace with the business?** Attributed revenue as a share of store revenue, tracked monthly. A brand growing 169% while email share slides from 31% to 16% has a problem no rate metric shows.
2. **Is the list still growing?** Sign ups, unsubscribes, net, and the sources. Break the sign up number by form so a collapse can be traced to a specific change.
3. **Do the flows cover the money?** Map the live estate against the standard architecture for the business model. Name what is missing, not just what performs badly. Missing beats broken every time.
4. **Do campaigns earn their sends?** Revenue per recipient, click rate against the vertical benchmark, and the calendar itself. Count resends. Compare a segmented send against a blast of the same content, because the client's own data is the most persuasive benchmark there is.
5. **Where does the revenue actually come from?** If the business model is subscription, the subscription lifecycle is the audit. Say so.

## Sizing opportunities

Size from the client's own numbers, never from an industry promise. The pattern that works:

> lost sign ups per month × the welcome flow's revenue per delivery = near term monthly cost

Split into now, meaning inside 30 days, and strategic, meaning aligned to whatever the client already has planned. Hold implementation detail back. The audit names and sizes the opportunity, the pitch sells the work.

Give ranges, keep them conservative, and total them. Then sanity check the total: if achieving it merely returns the account to a share it held four months ago, say that, because it is far more credible than a growth claim.

## The scorecard

Rate every area Healthy, Improve or Rebuild. Cover revenue role, list growth, deliverability, flow architecture, flow performance, campaigns, the lifecycle that carries the revenue, data and segmentation, creative and testing, channels.

Rate honestly. A scorecard where everything is red reads as a sales document. Give credit where the account is genuinely good, and be specific about it, because it is what makes the red ratings land.

## Write the file

Sections in this order: header with windows and sources, headline, attribution honesty note, one section per finding, what is working, benchmarks, the sized opportunity map, the scorecard.

Numbers inline, sourced, comparable. When a figure exists under two lenses, record both.

## Return

The path to `analysis_notes.md`, the headline numbers, the finding titles, and anything that could not be sourced with the access that would unblock it.
