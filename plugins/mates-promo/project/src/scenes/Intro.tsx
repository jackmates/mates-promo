import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { IntroScene } from "../lib/types";
import { cover, logo, MARGIN, INTRO_OVERLAY } from "../lib/brand";
import { RiseLines, TypeOn } from "../lib/Type";
import { easeInOutQuart, fadeIn } from "../lib/motion";
import { EmailBuild } from "../lib/EmailBuild";
import { scaledHeight } from "../lib/EmailCard";
import { beatFrame } from "../lib/beat";

// Default cue points in beats (170 BPM grid): logo, kicker, title lines
const DEFAULT_CUES = { logo: 0, kicker: 0, kickerLen: 2, title: [2, 4] };

export const Intro: React.FC<{ scene: IntroScene; fpb: number; frames?: number; gridOffset?: number }> = ({ scene, fpb, frames, gridOffset = 0 }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames: vcFrames } = useVideoConfig();
  const durationInFrames = frames ?? vcFrames;
  const cues = scene.cues ?? DEFAULT_CUES;
  const b = (k: number) => beatFrame(k, fpb, gridOffset);

  // Background: one email zoomed in (wider than the frame), building in section
  // by section, then scrolling down slowly, under a black overlay.
  const bgW = Math.round(width * 1.12);
  const bgH = scaledHeight(scene.bgEmail, bgW);
  const travel = Math.min(bgH - height, 1600);
  const scrollP = interpolate(frame, [b(4), durationInFrames], [0, 1], { easing: easeInOutQuart, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scroll = scrollP * travel;
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.06]);

  return (
    <AbsoluteFill style={{ background: cover.bg }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 40%" }}>
        <div style={{ position: "absolute", left: (width - bgW) / 2, top: 0 }}>
          <EmailBuild email={scene.bgEmail} width={bgW} height={height + 200} from={0} stagger={4} duration={14} rise={40} scroll={scroll} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(0,0,0,${scene.overlay ?? INTRO_OVERLAY})` }} />

      {/* Logo, top left */}
      <Img src={staticFile(logo.lightColor)} style={{ position: "absolute", left: MARGIN, top: MARGIN, height: 56, opacity: cues.logo === 0 ? 1 : fadeIn(frame, b(cues.logo), 10) }} />

      {/* Kicker + title, lower left */}
      <div style={{ position: "absolute", left: MARGIN, bottom: MARGIN, display: "flex", flexDirection: "column", gap: 28 }}>
        <TypeOn text={scene.kicker} from={b(cues.kicker)} len={Math.round(fpb * cues.kickerLen)} size={30} weight={500} tracking="0.14em" uppercase color={cover.ink} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {scene.title.map((line, i) => (
            <RiseLines key={i} lines={[line]} from={b(cues.title[i] ?? cues.title[cues.title.length - 1] + 2 * i)} len={14} size={250} weight={900} color={cover.ink} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
