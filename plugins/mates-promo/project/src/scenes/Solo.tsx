import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { SoloScene } from "../lib/types";
import { STAGE, cover, paper, MARGIN } from "../lib/brand";
import { EmailBuild } from "../lib/EmailBuild";
import { scaledHeight } from "../lib/EmailCard";
import { Kicker } from "../lib/Type";
import { easeInOutQuart } from "../lib/motion";

/**
 * One email, large, laid on a tilted stage in perspective. It builds in, then
 * the camera eases out while the whole email travels up the screen. Nothing is
 * masked: the email is drawn at full height and only the frame edge crops it.
 */
export const Solo: React.FC<{ scene: SoloScene; fpb: number; frames?: number }> = ({ scene, frames }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames: vcFrames } = useVideoConfig();
  const durationInFrames = frames ?? vcFrames;
  const bg = scene.theme === "cover" ? cover.bg : STAGE;
  const cardW = 1040;
  const natural = Math.round(scaledHeight(scene.email, cardW));
  const zoom = interpolate(frame, [0, durationInFrames], [1.12, 1.0]);
  const travel = interpolate(frame, [12, durationInFrames], [0, 460], { easing: easeInOutQuart, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden", perspective: 2200 }}>
      <div
        style={{
          position: "absolute",
          left: (width - cardW) / 2,
          top: 120 - travel,
          transform: `rotateX(14deg) rotateY(-10deg) rotateZ(2deg) scale(${zoom})`,
          transformOrigin: `50% ${30 + (travel / Math.max(1, natural)) * 100}%`,
          transformStyle: "preserve-3d",
        }}
      >
        <EmailBuild email={scene.email} width={cardW} height={natural} from={0} stagger={4} duration={12} style={{ border: "1px solid rgba(0,0,0,0.08)", boxSizing: "border-box" }} />
      </div>
      {scene.text && (
        <div style={{ position: "absolute", left: MARGIN, top: MARGIN - 48 }}>
          <Kicker text={scene.text} from={6} color={paper.ink45} size={22} />
        </div>
      )}
    </AbsoluteFill>
  );
};
