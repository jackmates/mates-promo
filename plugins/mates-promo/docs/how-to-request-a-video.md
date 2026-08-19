# How to request a monthly wrap up video

Send Claude three things: **the email links, the titles, and the music.** That is a complete brief. Everything else has a sensible default, and you only add lines when you want to override one.

---

## Simple prompt

This is the minimum that works. Copy it, swap the links and text, attach your track.

> Make the September wrap up video.
>
> **Emails**
>
> ShaktiMat
> - https://www.figma.com/design/FILE?node-id=1-1323
> - https://www.figma.com/design/FILE?node-id=1-1395
>
> Henri-Lloyd
> - https://www.figma.com/design/FILE?node-id=1-1505
>
> **Titles**
> - Main title: SEPTEMBER ROUNDUP
> - End card: www.matesincorporated.com
>
> **Music:** attached.

Claude picks the scene order, the templates for each brand's email count, the transitions, and the split panel look, then confirms its choices with the first render.

---

## Advanced prompt

Every default overridden. Use as much or as little of this as you need; one instruction per line.

> Make the September wrap up video.
>
> **Emails**
>
> ShaktiMat
> - https://www.figma.com/design/FILE?node-id=1-1323
> - https://www.figma.com/design/FILE?node-id=1-1395
>
> Henri-Lloyd
> - https://www.figma.com/design/FILE?node-id=1-1505
> - https://www.figma.com/design/FILE?node-id=1-1696
>
> Drake's
> - https://www.figma.com/design/FILE?node-id=1-2285
>
> **Titles**
> - Intro kicker: MATES INCORPORATED
> - Main title: SEPTEMBER then ROUNDUP, on two lines
> - End card: www.matesincorporated.com
>
> **Music:** attached. Cut everything to its bars and land the first grid on the drop.
>
> **Intro:** use the ShaktiMat hero email as the background.
>
> **Order:** ShaktiMat, Henri-Lloyd, Drake's. Open on the full grid of every email, close on the Drake's grid before the end card.
>
> **Per brand:**
> - ShaktiMat: split with the blurred panel, then trio as scroll
> - Henri-Lloyd: split with the colour panel (use the navy), then trio as build
> - Drake's (one email): split, then solo in perspective
>
> **Transitions:** zoom into the grids, wipe into the splits, push into the trios, dip into the end card. Nothing longer than half a second.
>
> **Timing:** under 30 seconds. If something has to lose time, shorten the trios, not the splits.
>
> **Deliver:** the MP4 plus a frame strip of every scene.

---

## Supplying the Figma files

Select the email frame on the canvas and copy its link with Cmd+L. A selected frame puts the node id in the URL automatically, which is what Claude needs. One link per email, grouped under the brand name spelt the way it should appear on screen. Nothing needs exporting.

## Supplying the music

Attach the file (MP3 or WAV) to the message. Tracks come from Artlist or Epidemic Sound; logins are in Bitwarden. No track in mind? Say "pick something and show me the beat analysis" and you will get options before anything is cut. The track must be licensed before the video is published.

## What you get back

A 1080p 16:9 MP4, usually within minutes. Reply with plain language notes ("intro faster", "swap the hero email", "less zoom on the grid") for a new render. Nothing is final until you say so.
