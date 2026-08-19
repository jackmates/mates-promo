# Pull checklist

Work top to bottom. Tick each line into the analysis file as you go so a killed session can resume.

## Hiro Analytics

Find the brand with `list_clients` and keep the `client_id`. Then:

- [ ] `get_client_performance` for the reporting window, plus the month on month and year on year comparators. Attributed revenue, store revenue, percent attributed, campaign revenue, flow revenue.
- [ ] `get_client_performance` month by month across 13 months for the trend series.
- [ ] `get_campaigns` for the reporting window and the 90 day window. Sends, deliveries, open, click, unsubscribe, spam, orders, revenue, revenue per recipient, first time against repeat.
- [ ] `get_flows` and `get_flow_messages` for 90 days against the prior 90. Revenue, deliveries, revenue per recipient, change.
- [ ] `get_list_growth` across 13 months. Sign ups, unsubscribes, net.
- [ ] `get_form_performance` and `list_forms`. Views, submits, submit rate, by form.
- [ ] `get_ab_tests` for the last six months.
- [ ] `get_segment_trends` if segments are being used at all.

Hiro reports in the account currency even where the metadata says dollars. Label everything.

## Klaviyo API, structure only

- [ ] `get_flows`, every flow with status, created date, updated date, trigger, tags. Count live against draft. Group drafts by naming convention: prefixes usually reveal which agency built them and when.
- [ ] `get_flow_actions` on anything live and material, to see the real shape rather than the name.
- [ ] `get_forms`, status and type. Popups against embeds. A live estate that is all embeds and no popups explains a sign up collapse on its own.
- [ ] `get_segments` and `get_lists`. Look for ad hoc per campaign resend segments piling up.
- [ ] `get_metrics`. This is the goldmine. Every integration writing events into the account shows up here. Recharge lifecycle events, prediction events from tools like Relo or Blueprint, quiz platforms, review platforms, referral platforms, back in stock. Cross reference against the flows: an event that arrives and triggers nothing is a named opportunity.
- [ ] `get_sending_domains`, dedicated domain and DKIM status.
- [ ] `get_tags`, often the only trace of who built what.

## Store side

- [ ] Triple Whale `get-shop-info`, then store revenue, orders and AOV for every window. If the MCP is blocked by plan tier, drive Chrome to the dashboard.
- [ ] Ask, or infer from the data, how the client filters email attribution in their own reporting. Most subscription brands exclude recurring orders. You need their filter to reconcile your number against theirs.
- [ ] GA only if there is no Triple Whale.

## Subscription platform

- [ ] Which lifecycle events reach Klaviyo: upcoming charge, charge failed, SKU swap, frequency change, cancellation, reactivation.
- [ ] Which of them trigger a live flow, and which trigger nothing.
- [ ] Sample around 100 recent cancellations. Is a reason captured. Has any save flow ever fired against them. On fourfive the exit survey captured reasons perfectly well and nothing had ever acted on one, which is a sharper finding than a missing survey.
- [ ] Dunning. A failed payment flow is pure margin and is almost always absent.

## Cross checks before writing

- [ ] Do flow revenue and campaign revenue sum to attributed revenue.
- [ ] Does the monthly trend sum to the annual figure.
- [ ] Does the biggest single flow's revenue reconcile with the attribution lens you are about to quote.
- [ ] Is any single flow large enough to distort the whole picture. If one flow is a third or more of attributed revenue, it needs its own honesty note.
- [ ] Are open rates over 45%. If so, they are inflated and the deck must say so before quoting any of them.
