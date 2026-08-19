import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { TrioScene } from "../lib/types";
import { STAGE, cover, paper, MARGIN } from "../lib/brand";
import { EmailCard, scaledHeight } from "../lib/EmailCard";
import { EmailBuild } from "../lib/EmailBuild";
import { easeOutQuint, progress } from "../lib/motion";
import { Kicker } from "../lib/Type";

/**
 * 1 to 4 emails side by side. Two motion modes, never mixed:
 *   scroll: staggered slide up entrance, then the outer cards scroll one way
 *           and the middle card(s) the other way, constant speed
 *   build:  every card builds in section by section (staggered), then the
 *           group drifts: slow push in and a little parallax between cards
 */
export const Trio: React.FC<{ scene: TrioScene; fpb: number; frames?: number }> = ({ scene, frames }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames: vcFrames } = useVideoConfig();
  const durationInFrames = frames ?? vcFrames;
  const bg = scene.theme === "cover" ? cover.bg : STAGE;
  const mode = scene.motion ?? "scroll";
  const emails = scene.emails.slice(0, 4);
  const n = emails.length;
  const gap = 48;
  const cardW = n === 1 ? 760 : n === 2 ? 560 : n === 3 ? 460 : 380;
  const cardH = height - MARGIN * 2;
  const totalW = n * cardW + (n - 1) * gap;
  const left = (width - totalW) / 2;
  const push = interpolate(frame, [0, durationInFrames], [1, 1.04]);
  const t = frame / Math.max(1, durationInFrames);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 55%" }}>
        {emails.map((e, i) => {
          const natural = scaledHeight(e, cardW);
          const maxScroll = Math.max(0, natural - cardH);
          const isMiddle = n >= 3 ? i === Math.floor(n / 2) || (n === 4 && i === 1) : i === 1;

          if (mode === "build") {
            const start = i * 6;
            const drift = (i % 2 === 0 ? -1 : 1) * 18 * t;
            return (
              <div key={e.id} style={{ position: "absolute", left: left + i * (cardW + gap), top: MARGIN, transform: `translateY(${drift}px)` }}>
                <EmailBuild email={e} width={cardW} height={cardH} from={start} stagger={5} duration={14} rise={24} style={{ border: "1px solid rgba(0,0,0,0.08)", boxSizing: "border-box" }} />
              </div>
            );
          }

          // scroll mode
          const start = i * 3;
          const p = easeOutQuint(progress(frame, start, 12));
          const dy = 380 * (1 - p);
          const speed = 2.4;
          const scroll = isMiddle
            ? Math.max(0, Math.min(maxScroll, 820) - Math.max(0, frame - 10) * speed) // middle moves towards the top
            : Math.min(maxScroll, 10 + Math.max(0, frame - 10) * speed); // outer cards move down the email
          return (
            <div key={e.id} style={{ position: "absolute", left: left + i * (cardW + gap), top: MARGIN, transform: `translateY(${dy}px)` }}>
              <EmailCard email={e} width={cardW} height={cardH} scroll={scroll} />
            </div>
          );
        })}
      </AbsoluteFill>
      {scene.text && (
        <div style={{ position: "absolute", left: MARGIN, top: MARGIN - 48 }}>
          <Kicker text={scene.text} from={6} color={paper.ink45} size={22} />
        </div>
      )}
    </AbsoluteFill>
  );
};
