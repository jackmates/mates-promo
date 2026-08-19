# MATES on the web

Applies to every browser-rendered deliverable: Cowork artifacts, dashboards, report pages, status pages, trackers, microsites, internal tools, email mockups. Single-file HTML with inlined CSS unless the project dictates otherwise.

## Fonts

Embed the real typeface. The bundled subsets are ~16KB each, so embedding all three weights costs ~65KB base64: cheap, always worth it for anything client-facing or persisted. Generate the `@font-face` block from the skill directory:

```bash
python3 - <<'PY'
import base64, pathlib
d = pathlib.Path("fonts/web")  # path to this skill's fonts/web directory
for f, w in [("HaasGrotDisp-45Light.woff2", 300),
             ("HaasGrotDisp-55Roman.woff2", 400),
             ("HaasGrotDisp-65Medium.woff2", 500)]:
    b = base64.b64encode((d / f).read_bytes()).decode()
    print(f"@font-face{{font-family:'Neue Haas Grotesk Display Pro';"
          f"font-weight:{w};font-style:normal;font-display:swap;"
          f"src:url(data:font/woff2;base64,{b}) format('woff2');}}")
PY
```

Paste the output at the top of the `<style>` block. For throwaway internal scratch pages the fallback stack alone is acceptable. The subsets cover Latin plus punctuation and keep `kern`, `liga`, and `tnum`; if the content needs other scripts, fall back to the stack rather than shipping broken glyphs.

Map emphasis to real weights so the browser never fakes a bold:

```css
b, strong, h1, h2, h3, h4, th { font-weight: 500; }  /* 65 Medium */
```

## Page skeleton

```html
<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1A1A1A" media="(prefers-color-scheme: dark)">
<title>Deliverable title</title>
<style>
/* @font-face blocks here (generated above) */

:root {
  --font: 'Neue Haas Grotesk Display Pro', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --bg: #FFFFFF;
  --surface: #F5F5F5;
  --border: #E5E5E5;
  --ink: rgba(0,0,0,1);
  --ink-70: rgba(0,0,0,.70);
  --ink-45: rgba(0,0,0,.45);
  --ink-20: rgba(0,0,0,.20);
  --ink-8: rgba(0,0,0,.08);
  --accent: #CA2A4A;        /* delete both accent lines if the deliverable stays mono */
  --accent-ink: #CA2A4A;    /* accent shade that is AA-safe as text on --bg */
  --pos: #27500A;           /* semantic deltas: positive text/marks */
  --pos-tint: #EAF3DE;
  --neg: #791F1F;           /* semantic deltas: negative text/marks */
  --neg-tint: #FCEBEB;
  --unit: 8px;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1A1A1A;
    --surface: #242424;
    --border: rgba(255,255,255,.12);
    --ink: rgba(255,255,255,1);
    --ink-70: rgba(255,255,255,.70);
    --ink-45: rgba(255,255,255,.55);
    --ink-20: rgba(255,255,255,.25);
    --ink-8: rgba(255,255,255,.08);
    --accent-ink: #E85A78;
    --pos: #A6D284;
    --pos-tint: rgba(166,210,132,.16);
    --neg: #F09A96;
    --neg-tint: rgba(240,110,105,.16);
  }
}
html { color-scheme: light dark; }
* { box-sizing: border-box; margin: 0; }
body {
  font-family: var(--font); font-weight: 400; font-size: 16px; line-height: 1.6;
  background: var(--bg); color: var(--ink);
  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
}
.wrap { max-width: 1120px; margin: 0 auto; padding: 0 16px; }
@media (min-width: 768px) { .wrap { padding: 0 32px; } }
p, li { max-width: 62ch; }
h1, h2, h3 { letter-spacing: -0.02em; text-wrap: balance; color: var(--ink); }
h1 { font-size: clamp(2.5rem, 6vw, 4.5rem); line-height: 1.02; } /* Display */
h2 { font-size: clamp(1.75rem, 3.5vw, 2.5rem); line-height: 1.1; } /* H1 role */
h3 { font-size: 1.25rem; line-height: 1.25; letter-spacing: -0.01em; } /* H3 role */
.label {
  font-size: 11px; font-weight: 500; letter-spacing: 0.08em;
  text-transform: uppercase; color: var(--ink-45);
}
.small { font-size: 14px; color: var(--ink-45); }
section { padding: 64px 0; }
@media (min-width: 768px) { section { padding: 96px 0; } }
table { border-collapse: collapse; font-variant-numeric: tabular-nums; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }
</style>
</head>
```

Dark mode is not optional: it is the Cover theme and comes free with the tokens above. Never hardcode `#000`/`#fff` in components; always the variables.

## Components

**Header.** One logo appearance, small. In a single-file deliverable embed the logo PNGs as data URLs (`base64 -w0 assets/logos/MatesLogo_DarkColor_1000w.png`; the files are 2 to 17KB). Swap the logo per theme with `<picture>`:

```html
<header style="border-bottom:1px solid var(--border);">
  <div class="wrap" style="display:flex;align-items:center;justify-content:space-between;height:64px;">
    <picture>
      <source srcset="mates-logo-light.png" media="(prefers-color-scheme: dark)">
      <img src="mates-logo-dark.png" alt="MATES" style="height:20px;width:auto;">
    </picture>
    <span class="label">Performance report · Q3 2026</span>
  </div>
</header>
```

**Cover block.** The web translation of the dark document cover: kicker label, Display title low in the block, meta line. Use for report pages; skip for dense internal tools.

```html
<section style="background:#1A1A1A;color:#fff;padding:0;">
  <div class="wrap" style="min-height:60vh;display:flex;flex-direction:column;justify-content:flex-end;padding-top:96px;padding-bottom:64px;">
    <span class="label" style="color:rgba(255,255,255,.55);">01 · Strategy audit</span>
    <h1 style="color:#fff;margin-top:24px;max-width:16ch;">Retention is the growth channel</h1>
    <p style="color:rgba(255,255,255,.70);margin-top:16px;">Client name · August 2026</p>
  </div>
</section>
```

The cover keeps literal Cover-theme values on purpose: it stays dark in both modes.

**Section opener.** Number the sections; the kicker does the wayfinding:

```html
<section style="border-top:1px solid var(--border);">
  <div class="wrap">
    <span class="label">02 · Findings</span>
    <h2 style="margin-top:16px;">What the data says</h2>
    ...
  </div>
</section>
```

**Stat block.** One hero number per row of attention. 45 Light, tabular:

```html
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:32px;">
  <div>
    <div style="font-weight:300;font-size:clamp(3.5rem,8vw,7rem);line-height:1;font-variant-numeric:tabular-nums;">38%</div>
    <div class="label" style="margin-top:12px;">Repeat purchase rate</div>
    <p class="small" style="margin-top:4px;">Up from 31% in Q2</p>
  </div>
</div>
```

**Card.**

```html
<div style="background:var(--surface);border:1px solid var(--border);padding:32px;">
  <span class="label">Category</span>
  <h3 style="margin-top:16px;">Card title</h3>
  <p style="margin-top:8px;color:var(--ink-70);font-size:14px;">Supporting copy.</p>
</div>
```

A featured card may take a 2px accent top border (`border-top:2px solid var(--accent)`), nothing more.

**Table.** Label-style headers, horizontal hairlines only, numbers right-aligned and tabular:

```html
<table style="width:100%;font-size:14px;">
  <thead>
    <tr style="border-bottom:1px solid var(--border);">
      <th class="label" style="text-align:left;padding:12px 24px 12px 0;">Channel</th>
      <th class="label" style="text-align:right;padding:12px 0;">Revenue</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:14px 24px 14px 0;">Email</td>
      <td style="padding:14px 0;text-align:right;">£124,300</td>
    </tr>
  </tbody>
</table>
```

Wide tables get a scroll wrapper: `<div style="overflow-x:auto;"><table style="min-width:640px;...">`.

**Buttons.** Rectilinear, Label-adjacent type. Primary is ink; accent only when the accent is on and this is THE call to action:

```html
<a href="#" style="display:inline-block;background:var(--ink);color:var(--bg);padding:14px 28px;font-size:14px;font-weight:500;letter-spacing:0.02em;text-decoration:none;">Primary action</a>
<a href="#" style="display:inline-block;border:1px solid var(--border);color:var(--ink-70);padding:13px 28px;font-size:14px;font-weight:500;text-decoration:none;">Secondary</a>
```

Minimum touch target 44px tall on mobile.

**Badge.** `<span class="label" style="background:var(--surface);padding:4px 8px;">Draft</span>`. Featured badge: accent at 10% background with `color:var(--accent-ink)`.

**Delta badge.** For signed change values only (vs prior period, vs last year). Green up, red down, neutral when the change is under 2%, always signed, rectilinear:

```html
<span class="label" style="background:var(--pos-tint);color:var(--pos);padding:4px 8px;">+18%</span>
<span class="label" style="background:var(--neg-tint);color:var(--neg);padding:4px 8px;">-5.9%</span>
<span class="label" style="background:var(--surface);color:var(--ink-45);padding:4px 8px;">+0.4%</span>
```

Use these in stat blocks (next to the number, not instead of it) and in table change columns. For metrics where up is bad (unsubscribe rate, costs), colour by whether the movement is good; the sign stays visible either way. Never place a delta badge and the crimson accent in the same table or chart.

**Ghost numeral.** The one sanctioned decoration, for covers and section dividers:

```html
<div style="position:absolute;top:0;right:0;font-weight:300;font-size:clamp(12rem,28vw,24rem);line-height:.8;color:var(--ink-8);user-select:none;pointer-events:none;">02</div>
```

**Footer.** Hairline top border, mono logo variant or wordmark small, meta line in `.small`. This is the second and last permitted logo appearance if the header had none.

## Charts

The `dataviz` skill governs chart construction; this brand layer overrides its palette and type. Series colours: the key series in `var(--accent)` (if the accent is on, otherwise ink), remaining series in ink at .70/.45/.25. Signed data (deltas, above/below target, waterfall steps, diverging bars) uses the semantic pair instead: `var(--pos)` and `var(--neg)` as solid marks, and then the crimson accent stays out of that chart entirely. Axis text: `.small` size, `var(--ink-45)`, tabular figures. Gridlines: `var(--border)`, horizontal only. No chart borders, no legends when direct labelling fits, and never a rainbow of default library colours.

## Responsive rules

Mobile first. Every layout works at 320px and at 1440px.

- Grids collapse: `grid-template-columns:repeat(auto-fit,minmax(220px,1fr))` or explicit media queries at 640/768/1024px.
- Section padding drops to 64px, wrap padding to 16px on mobile (the skeleton does this).
- Display type uses `clamp()`, already in the skeleton. Never one fixed size for all viewports.
- Tables scroll horizontally rather than break the page.
- Hover states never carry information that touch users cannot reach.

## Pre-ship (web specifics)

Check `references/applying.md` for the full checklist. The web-only items: fonts embedded and rendering (not Arial fallback in a client deliverable), both colour schemes checked, `color-scheme` meta present, no horizontal scroll at 320px, tabular numbers in tables and stats, focus rings visible, one logo appearance.
