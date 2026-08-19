import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import type { GridScene } from "../lib/types";
import { STAGE, cover } from "../lib/brand";
import { EmailCard, scaledHeight } from "../lib/EmailCard";

/**
 * Slanted grid of email columns. Alternate columns move in opposite directions
 * at constant, slightly different speeds, and every column loops seamlessly
 * from however many emails it is given.
 */
export const Grid: React.FC<{ scene: GridScene; fpb: number }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const emails = scene.emails;
  const n = emails.length;
  const cols = n >= 6 ? 6 : 5;
  const colW = 300;
  const gap = 44;
  const slant = scene.slant ?? -8;
  const bg = scene.theme === "cover" ? cover.bg : STAGE;

  const totalW = cols * colW + (cols - 1) * gap;
  const left = (width - totalW) / 2;

  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `rotate(${slant}deg) scale(1.32)`, transformOrigin: "50% 50%" }}>
        {Array.from({ length: cols }).map((_, c) => {
          const dir = c % 2 === 0 ? 1 : -1; // 1 = content moves up
          const speed = 7 + ((c * 7) % 5) * 1.4; // px per frame, constant per column
          const list = Array.from({ length: Math.max(n, 3) }).map((__, i) => emails[(i + c * 2) % n]);
          const heights = list.map((e) => scaledHeight(e, colW) + gap);
          const period = heights.reduce((a, b) => a + b, 0);
          const offset = (((frame * speed) * dir) % period + period) % period;
          const phase = (c * period * 0.37) % period;
          let y = -offset - phase;
          const items: React.ReactNode[] = [];
          for (let rep = 0; rep < 3; rep++) {
            list.forEach((e, i) => {
              const top = y;
              y += heights[i];
              if (top > height + 600 || top + heights[i] < -600) return;
              items.push(
                <div key={`${rep}-${i}`} style={{ position: "absolute", top, left: 0 }}>
                  <EmailCard email={e} width={colW} />
                </div>
              );
            });
          }
          return (
            <div key={c} style={{ position: "absolute", left: left + c * (colW + gap), top: -400, width: colW, height: height + 800 }}>
              {items}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
