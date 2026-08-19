import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { SplitScene } from "../lib/types";
import { cover, MARGIN } from "../lib/brand";
import { EmailBuild } from "../lib/EmailBuild";
import { RiseLines, Kicker } from "../lib/Type";
import { beatFrame } from "../lib/beat";

/**
 * Split screen. Left half: the email fills the panel edge to edge, no scroll,
 * and what is visible builds in section by section. Right half: either a
 * super blurred copy of the same email or its dominant colour, with the brand
 * name rising in.
 */
export const Split: React.FC<{ scene: SplitScene; fpb: number; frames?: number; gridOffset?: number }> = ({ scene, fpb, frames, gridOffset = 0 }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames: vcFrames } = useVideoConfig();
  const durationInFrames = frames ?? vcFrames;
  const half = width / 2;
  const variant = scene.variant ?? "blur";
  const nameAt = beatFrame(scene.nameBeat ?? 2, fpb, gridOffset);

  // very slow push so the frame is never dead still
  const push = interpolate(frame, [0, durationInFrames], [1, 1.02]);

  // brand name size to fit the right panel
  const words = scene.text.toUpperCase().split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  const maxW = half - MARGIN * 2;
  const size = Math.min(200, Math.floor(maxW / (longest * 0.66)));

  const dominant = scene.email.dominant ?? "#1A1A1A";
  const lum = scene.email.dominantLum ?? 0.1;
  const textColor = lum > 0.5 ? "#000" : "#fff";
  const kickerColor = lum > 0.5 ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.6)";

  return (
    <AbsoluteFill style={{ background: cover.bg }}>
      {/* right panel background */}
      <div style={{ position: "absolute", left: half, top: 0, width: half, height, overflow: "hidden", background: variant === "colour" ? dominant : cover.bg }}>
        {variant === "blur" && (
          <>
            <Img
              src={staticFile(scene.email.src)}
              style={{
                position: "absolute",
                left: -half * 0.15,
                top: -height * 0.15,
                width: half * 1.3,
                filter: "blur(70px) saturate(1.25) brightness(0.6)",
                transform: `scale(1.1)`,
                transformOrigin: "50% 0%",
              }}
            />
            <AbsoluteFill style={{ background: "rgba(0,0,0,0.25)" }} />
          </>
        )}
      </div>

      {/* left panel: full bleed email that builds in */}
      <div style={{ position: "absolute", left: 0, top: 0, width: half, height, overflow: "hidden" }}>
        <div style={{ transform: `scale(${push})`, transformOrigin: "50% 0%" }}>
          <EmailBuild email={scene.email} width={half} height={height} from={0} stagger={4} duration={12} />
        </div>
      </div>

      {/* brand name */}
      <div style={{ position: "absolute", left: half + MARGIN, bottom: MARGIN, display: "flex", flexDirection: "column", gap: 24 }}>
        {scene.kicker && <Kicker text={scene.kicker} from={nameAt - 4} color={variant === "colour" ? kickerColor : cover.ink45} />}
        <RiseLines lines={words} from={nameAt} stagger={5} len={14} size={size} weight={900} color={variant === "colour" ? textColor : cover.ink} />
      </div>
    </AbsoluteFill>
  );
};
