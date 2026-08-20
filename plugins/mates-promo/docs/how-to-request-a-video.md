# How to request a monthly wrap up video

Send Claude two things: **the email links and the titles.** That is a complete brief. Music is optional: attach a track if you have one, and if you do not, Claude searches Epidemic Sound (and Artlist where a music connection is available) and offers three preview links in the showreel big room festival sound, sized to the video's length, before anything is cut. Everything else has a sensible default, and you only add lines when you want to override one.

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
> **Music:** attached. (Or leave this line out and Claude offers three tracks to pick from.)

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

Attach the file (MP3 or WAV) to the message, or leave it out entirely. With no track attached, Claude estimates the video's length from the scene count (3 to 5 seconds per scene), searches Epidemic Sound (and Artlist where a music connection is available) for short tracks in that range with the default showreel big room festival vibe, and sends back three preview links to pick from before the edit is built. Ask for a re-roll or a different vibe (calmer, darker, more percussive) if none land. Tracks come from Artlist or Epidemic Sound; logins are in Bitwarden. The track must be licensed before the video is published.

## What you get back

A 1080p 16:9 MP4, usually within minutes. Reply with plain language notes ("intro faster", "swap the hero email", "less zoom on the grid") for a new render. Nothing is final until you say so.
