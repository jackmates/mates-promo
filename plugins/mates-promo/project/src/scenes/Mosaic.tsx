import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { MosaicScene } from "../lib/types";
import { STAGE, cover } from "../lib/brand";
import { buildBands } from "../lib/EmailBuild";

/**
 * One email, cut into its sections, tiled into scrolling masonry columns.
 * Columns alternate direction and loop, so a single email reads as a wall of
 * modules rather than one repeated card.
 */
export const Mosaic: React.FC<{ scene: MosaicScene; fpb: number }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const bg = scene.theme === "cover" ? cover.bg : STAGE;
  const cols = scene.cols ?? 4;
  const gap = 40;
  const tileW = 400;
  const slant = scene.slant ?? -6;
  const email = scene.email;
  const scale = tileW / 720;
  const natural = Math.round((email.height / email.width) * tileW);
  // tiles: sections with a minimum height so tiny bands don't look like slivers
  const bands = buildBands(email, 520).filter((b) => b.height >= 60);
  const tiles = bands.map((b) => ({ top: Math.round(b.y * scale), h: Math.round(b.height * scale) }));
  const totalW = cols * tileW + (cols - 1) * gap;
  const left = (width - totalW) / 2;

  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `rotate(${slant}deg) scale(1.28)`, transformOrigin: "50% 50%" }}>
        {Array.from({ length: cols }).map((_, c) => {
          // round robin distribution, offset per column so neighbours differ
          const mine = tiles.filter((_, i) => i % cols === (c * 1) % cols);
          const list = mine.length ? mine : tiles;
          const heights = list.map((t) => t.h + gap);
          const period = heights.reduce((a, b) => a + b, 0);
          const dir = c % 2 === 0 ? 1 : -1;
          const speed = 6 + ((c * 5) % 4) * 1.3;
          const offset = (((frame * speed) * dir) % period + period) % period;
          const phase = (c * period * 0.41) % period;
          let y = -offset - phase;
          const items: React.ReactNode[] = [];
          for (let rep = 0; rep < 3; rep++) {
            list.forEach((t, i) => {
              const top = y;
              y += heights[i];
              if (top > height + 500 || top + heights[i] < -500) return;
              items.push(
                <div key={`${rep}-${i}`} style={{ position: "absolute", top, left: 0, width: tileW, height: t.h, overflow: "hidden", background: "#fff", border: "1px solid rgba(0,0,0,0.08)", boxSizing: "border-box" }}>
                  <Img src={staticFile(email.src)} style={{ position: "absolute", left: 0, top: -t.top, width: tileW, height: natural, display: "block" }} />
                </div>
              );
            });
          }
          return (
            <div key={c} style={{ position: "absolute", left: left + c * (tileW + gap), top: -400, width: tileW, height: height + 800 }}>
              {items}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
