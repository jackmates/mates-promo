---
name: monthly-wrap-up-video
description: "Build the MATES monthly wrap up video (beat cut email showcase) from Figma email frames, cut to the beats of an audio track, rendered with Remotion at 1920x1080. Use when the user asks to 'make the [month] roundup video', 'build a roundup', 'make an email showcase video', 'cut our emails to a track', or provides Figma email frame links plus a music track and title text. Also use for edits to an existing roundup ('intro faster', 'swap the hero email', 're-render with a new track')."
---

# MATES roundup video

A Remotion 4 project (bundled at `${CLAUDE_PLUGIN_ROOT}/project`) that turns email designs from Figma into a beat cut showcase video in the MATES brand system. Output is 16:9, 1920x1080, H.264.

## The brief to collect

Ask for anything missing, in one message: the month; Figma frame links grouped by brand (one link per email, node id in the URL); title text (intro kicker, main title, end card line); the audio track as an attached MP3 or WAV. The track is optional: when none is attached, do not ask for one; run the track selection step below instead. Everything else defaults. `docs/how-to-request-a-video.md` (one level up from this skill) has a simple and an advanced example prompt; point users to it.

## Track selection (when no track is provided)

Full sound rules live in `references/music-style.md` (this skill's folder). The short version:

1. **Estimate the video length.** Count the scenes the timeline will have (intro + full grid + split and trio/grid per brand by the count rules + end card) and estimate 3 to 5 seconds per scene. A ten email, three brand roundup is about 9 scenes, so roughly 27 to 45 seconds.
2. **Search the connected music libraries.** Epidemic Sound is the primary (search via its MCP tools); check Artlist too if a music search connection is available (the Artlist AI generation MCP has no music search, so usually Epidemic only). Default prompt is the showreel sound: big room festival energy. Epidemic recipe: genre slugs `big-room-house`, `edm`, `bass-house`; moods `euphoric`, `restless`, `epic`; vocal type "no vocals" or "vocal presence", never "lead vocals"; the track must hit hard early or have a clear drop the edit can start on. Prefer short punchy tracks: filter duration to at least the target length and sort by duration ascending so candidates stay close to the video's length rather than three minute album cuts. If the user names a different vibe or tier, use the tiers in `references/music-style.md` instead of the default.
3. **Offer 3 candidates and wait.** Present exactly three tracks with title, artist, bpm, duration, and a playable preview link (the `lqmp3Url`) plus the Epidemic page link. Do not start the edit until the user picks one (or asks for a re-roll).
4. **License before publish.** Once picked, download the track through the Epidemic connection so the account licence attaches. Never render a deliverable with preview-only audio.

## Setup (once per session)

1. Copy `${CLAUDE_PLUGIN_ROOT}/project` to a working directory. Run `npm install`.
2. Fonts are not bundled (licensed type). Copy the Neue Haas OTFs from the mates-brand skill into `public/fonts/`: HaasGrotDisp-45Light, 55Roman, 65Medium, 75Bold, 95Black. The mates-brand skill folder contains them under `fonts/`. If unavailable, warn the user that renders fall back to Helvetica and should not ship.
3. In a cloud sandbox, `remotion.config.ts` points at the preinstalled headless shell. On a Mac, delete the `setBrowserExecutable` line; Remotion downloads its own browser. Set concurrency to the machine's cores minus one.

## Pipeline

1. **Emails from Figma.** For each link, use the Figma MCP: `get_metadata` on the parent to map brands and email frames with their top level sections (name, y, height in 720px units), then `get_screenshot` (maxDimension tall enough for full height) or `download_assets` per frame. Flatten PNGs to JPG on white. Write `public/emails/manifest.json`: id, brand, brandName, src, width, height, sections, and a palette (quantize the top 900px, weight by saturation, store `dominant` and `dominantLum`). The bundled manifest shows the exact shape.
2. **Beat grid from the track.** Copy the track to `public/audio/`. Use librosa (`pip install librosa --break-system-packages`): onset strength, then grid search BPM and phase against the strong onsets (the tempo that maximises onset energy on the grid, not just `beat_track`). Record bpm, beatOffset (first beat in seconds), and the big hits (top onsets) for scene boundaries.
3. **Timeline.** Author `src/timelines/<month>.ts` following `august.ts`: scenes with `beats` lengths so every boundary is a bar line and the loudest hits land on scene starts (grid on the drop, splits on hits, end card on the biggest late hit). Count rules per brand: 3 or more emails means split then trio (motion "scroll" or "build") or grid; 2 means split then duo (trio template); 1 means split then solo. Transitions available: wipe, push, zoom, dip, blurfade, slice, cut. House defaults: zoom into grids, wipe into splits, push into trios, dip into the end card.
4. **Render and QA.** `npx remotion render src/index.ts Roundup out/<month>.mp4 --crf=16 --timeout=120000`. Extract a contact sheet with ffmpeg and read it before delivering: check no email content is missing, no hairlines, titles on their cues, transitions correct. Deliver the MP4, note that the edit re-flows if the track changes.

## Rules that must hold (learned in review)

- Constant speeds on image motion; never a pulse of fast slow fast.
- Intro elements present from frame one or within the first bar; overlay 75%.
- Split: email fills the left half edge to edge, no padding, no internal scroll; visible sections build in; right panel is the blurred email or its dominant colour.
- Trio: one motion idea per scene, "scroll" (outer cards one way, middle the other) or "build", never mixed.
- Solo: the email is never masked; it travels up the screen whole.
- Email content must never be missing from a render (the section builder sorts, fills gaps, and draws the full image once built; do not bypass it).
- End card: logo static, URL line in 75 Bold, both present from the first frame.
- MATES brand throughout: Neue Haas, ink opacities, stage grey #E3E3E3, no radii, no shadows, no em or en dashes in any copy.
- The track must be licensed before the video is published; warn if it came from a template preview.
