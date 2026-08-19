# Which number to trust, and what it means

Every figure in the audit and the pitch comes from one analysis file. These are the rules that file is built on. Break them and the two decks drift apart, which is the failure mode that costs credibility in the room.

## Source of truth, by number

| Number | Use | Not |
|---|---|---|
| Subscriber counts, list growth, sign ups, unsubscribes | Hiro Analytics | The Klaviyo API, which returns different figures |
| Attributed revenue, campaign and flow revenue, rates | Hiro Analytics, because it matches what the client sees in the Klaviyo interface | |
| Account structure: flows, forms, segments, drafts, tags, integrations | Klaviyo API | Hiro, which does not expose structure |
| Store revenue, orders, AOV, blended attribution | Triple Whale, or GA if there is no Triple Whale | |
| Competitor send volume, weight, promo share, best practice score | Panoramata | |

Hiro reports in the account currency even where the metadata says dollars. Confirm the currency once with the client and label every figure.

If a Triple Whale or GA MCP is unavailable on the plan tier, drive Chrome instead and read the numbers off the dashboard. Note in the run log that the figure was read from a screen rather than an API.

## What the metrics actually mean

**Click rate is unique clicks divided by delivered.** It is not clicks divided by opens. Do not let a low click rate get explained away as an artefact of inflated opens: the denominator is deliveries, so open inflation cannot touch it. Click to open rate is the ratio that opens distort, and it is the one to avoid quoting.

**Open rates are inflated and unreliable.** Apple Mail Privacy Protection and bot link scanners push reported opens to 55 to 75% against an industry median near 30.5%. Treat clicks, orders and revenue as the reliable signals and say so in the method slide. Bot link scanners also inflate clicks slightly, which makes a failing click rate worse than it reads, not better.

**Attribution needs both lenses.** Klaviyo credits recurring subscription orders to email when a flow touched the customer. Most brands filter those out in Triple Whale, so the client's own number will be lower than yours. Compute both:

- the Klaviyo lens, as reported
- the honest lens, with the recurring order flow stripped out

Show both, name the gap, and say which one you would manage against. On fourfive that was 16.5% against roughly 11%, and volunteering it was worth more than the two points it cost.

## Thresholds

| Metric | Healthy | Note |
|---|---|---|
| Click rate | 1.2% or better | Below this, flag |
| Unsubscribe rate | 0.30% or lower | |
| Spam complaints | 0.010% or lower | Marginal fails still matter before peak season |
| Bounce rate | 1.0% or lower | |

## Klaviyo 2026 benchmark set, 183,000 brands

| Cut | Open | Click | Placed order |
|---|---|---|---|
| Health and beauty, campaigns | 30.5% | 1.24% | |
| Health and beauty, flows | | 4.8% | |
| All ecommerce, campaigns | | 1.69% | 0.16% |
| All ecommerce, flows | | 5.58% | 2.11% |

Flows produce about 41% of email revenue from 5.3% of sends across the dataset. A brand whose flows carry 78% of revenue does not have strong flows, it has weak campaigns. Say it that way round.

Swap the vertical cut to match the brand. Keep the all ecommerce row as a sanity check.

## Windows

- **Reporting window:** the last 30 days, compared month on month and year on year.
- **Detail window:** the last 90 days for flow and campaign tables, against the prior 90.
- **Trend:** the last 13 full months. Exclude the current part month from trend tables and say so in the caption, otherwise the final column reads as a collapse.

State the exact dates on the method slide. Every subsequent number inherits them.

## The analysis file

Write one markdown file, `analysis_notes.md`, before any slide is built. Headline, then one section per finding, then what is working, then benchmarks, then the sized opportunity map, then the RAG scorecard. Every deliverable reconciles against it.

When the pitch deck is built, diff it against this file line by line. On the fourfive run that pass caught four drifts, including a claim about traffic nobody had verified and a send count that contradicted the audit.
