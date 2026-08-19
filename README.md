# mates-promo

The MATES plugin: one install that carries the team's Claude tools. Home to the brand system, the email audit pipeline, and the monthly wrap up video, with room for whatever gets built next.

## Tools inside

**mates-brand**: the MATES design system for every visual deliverable (HTML, docx, pptx, xlsx). Tokens, type roles, logo rules, writing rules.

**email audit** (five skills): `email-audit-file` runs a complete email opportunity audit in Figma end to end; `email-competitor-benchmark`, `email-audit-data`, `email-audit-deck` and `email-pitch-deck` are its stages and can run alone.

**monthly-wrap-up-video**: builds the monthly beat cut email showcase from Figma email frames with Remotion. Brief it with email links, titles, and a track; see [how to request a video](plugins/mates-promo/docs/how-to-request-a-video.md) and the [options video](plugins/mates-promo/docs/monthly-wrap-up-options.mp4).

## Install

In Claude Code:

```
/plugin marketplace add jackmates/mates-promo
/plugin install mates-promo@mates-promo
```

In the Claude desktop app, add the marketplace in Settings, then install from the plugin browser.

## Updates

Installed copies point at this repo and pick up whatever is on main shortly after each Claude Code startup. Push a change and the team has it; `/plugin update mates-promo` forces a check.

## Fonts

Neue Haas Grotesk Display is licensed type and is not committed here (the repo is public). MATES accounts carry the OTFs in the synced mates-brand skill; the video skill copies them from there at run time. Without them, renders fall back to Helvetica and are not for delivery.

## Adding a tool

Add a folder under `plugins/mates-promo/skills/<tool-name>/` containing a `SKILL.md`: YAML frontmatter with `name` and a `description` that says when to use it (the description is what makes Claude pick it up), then the instructions. Bundle any assets in the folder and reference them via `${CLAUDE_PLUGIN_ROOT}`. Keep licensed material out of the repo. Commit to main and the whole team has it on their next session. If you are unsure how to write the skill, ask Claude to draft it: describe what the tool does, paste an example of a good run, and ask for a SKILL.md in the mates-promo format.
