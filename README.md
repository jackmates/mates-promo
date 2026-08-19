# mates-promo

Claude plugin marketplace for MATES promo production tools.

## Tools inside

**monthly wrap up video**: builds the monthly beat cut email showcase from Figma email frames with Remotion, in the MATES brand system. Brief it with email links, titles, and a track; see [how to request a video](plugins/mates-promo/docs/how-to-request-a-video.md). A video of every template and transition: [monthly-wrap-up-options.mp4](plugins/mates-promo/docs/monthly-wrap-up-options.mp4).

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

Neue Haas Grotesk Display is licensed type and is not committed here. The skill copies the OTFs from the mates-brand skill (on MATES accounts) at run time. Without them, renders fall back to Helvetica and are not for delivery.

## Adding a tool

Add a folder under `plugins/mates-promo/skills/<tool-name>/` with a `SKILL.md` (frontmatter name and description, then the instructions), plus any bundled assets referenced via `${CLAUDE_PLUGIN_ROOT}`. Commit to main and everyone has it.
