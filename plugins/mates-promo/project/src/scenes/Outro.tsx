import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import type { OutroScene } from "../lib/types";
import { cover, logo, FONT } from "../lib/brand";
import { easeOutQuint, progress } from "../lib/motion";

/** Logo and URL, centred, present from the first frame (the transition brings them in). */
export const Outro: React.FC<{ scene: OutroScene; fpb: number; frames?: number }> = ({ scene, frames }) => {
  const frame = useCurrentFrame();
  const { durationInFrames: vcFrames } = useVideoConfig();
  const durationInFrames = frames ?? vcFrames;
  const out = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const settle = easeOutQuint(progress(frame, 0, 16));
  return (
    <AbsoluteFill style={{ background: cover.bg, alignItems: "center", justifyContent: "center", opacity: out }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 44, transform: `translateY(${(1 - settle) * 16}px)` }}>
        <Img src={staticFile(logo.lightColor)} style={{ height: 120 }} />
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 40, letterSpacing: "-0.01em", color: cover.ink, lineHeight: 1 }}>{scene.kicker}</div>
      </div>
    </AbsoluteFill>
  );
};
