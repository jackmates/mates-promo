import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import type { EmailAsset, EmailSection } from "./types";
import { easeOutQuint, progress } from "./motion";

/**
 * Turn the Figma sections into contiguous top-to-bottom bands (units are 720px
 * design units). Sections are sorted by y, any uncovered gap becomes its own
 * band, the tail is covered, and very tall bands are split so the build has
 * rhythm. Whatever the Figma layer order, nothing is ever left out.
 */
export const buildBands = (email: EmailAsset, maxUnit = 640): EmailSection[] => {
  const designH = (email.height / email.width) * 720;
  const src = (email.sections ?? []).filter((s) => s.height > 2).slice().sort((a, b) => a.y - b.y);
  const contiguous: EmailSection[] = [];
  let cursor = 0;
  for (const sec of src) {
    const y0 = Math.max(sec.y, cursor);
    if (y0 > cursor + 2) contiguous.push({ y: cursor, height: y0 - cursor, name: "gap" });
    const end = Math.max(sec.y + sec.height, y0);
    if (end > y0 + 2) contiguous.push({ ...sec, y: y0, height: end - y0 });
    cursor = Math.max(cursor, end);
  }
  if (cursor < designH - 2) contiguous.push({ y: cursor, height: designH - cursor, name: "tail" });
  if (contiguous.length === 0) {
    for (let y = 0; y < designH; y += 600) contiguous.push({ y, height: Math.min(600, designH - y) });
  }
  const out: EmailSection[] = [];
  for (const s of contiguous) {
    if (s.height <= maxUnit) {
      out.push(s);
    } else {
      const parts = Math.ceil(s.height / maxUnit);
      const h = s.height / parts;
      for (let i = 0; i < parts; i++) out.push({ y: s.y + i * h, height: h, name: s.name });
    }
  }
  return out;
};

/**
 * The email "builds": its sections appear one after another from the top,
 * each revealed top to bottom with a small rise. Only the bands that intersect
 * the visible crop are rendered. Band edges are snapped to whole pixels and
 * overlap by one pixel so no hairline shows between sections.
 */
export const EmailBuild: React.FC<{
  email: EmailAsset;
  width: number; // rendered width in px
  height: number; // visible crop in px
  from?: number; // local frame the build starts
  stagger?: number; // frames between bands
  duration?: number; // reveal frames per band
  rise?: number; // px
  scroll?: number; // px scrolled inside (optional)
  style?: React.CSSProperties;
}> = ({ email, width, height, from = 0, stagger = 4, duration = 12, rise = 28, scroll = 0, style }) => {
  const frame = useCurrentFrame();
  const scale = width / 720;
  const natural = Math.round((email.height / email.width) * width);
  const bands = buildBands(email);
  const s = Math.round(scroll);
  const done = frame >= from + (bands.length - 1) * stagger + duration;
  if (done) {
    // build complete: draw the whole email as one layer so nothing can be missing
    return (
      <div style={{ position: "relative", width, height, overflow: "hidden", background: "#fff", ...style }}>
        <Img src={staticFile(email.src)} style={{ position: "absolute", left: 0, top: -s, width, height: natural, display: "block" }} />
      </div>
    );
  }
  return (
    <div style={{ position: "relative", width, height, overflow: "hidden", background: "#fff", ...style }}>
      {bands.map((b, i) => {
        const top = Math.round(b.y * scale);
        const bottom = Math.round((b.y + b.height) * scale) + 1; // 1px overlap with the next band
        const h = bottom - top;
        const vTop = top - s;
        if (vTop > height || vTop + h < 0) return null;
        const p = progress(frame, from + i * stagger, duration);
        const e = easeOutQuint(p);
        if (p <= 0) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              top: vTop,
              width,
              height: h,
              overflow: "hidden",
              clipPath: `inset(0 0 ${(1 - e) * 100}% 0)`,
              transform: `translateY(${Math.round((1 - e) * rise)}px)`,
              opacity: Math.min(1, p * 2),
            }}
          >
            <Img src={staticFile(email.src)} style={{ position: "absolute", left: 0, top: -top, width, height: natural, display: "block" }} />
          </div>
        );
      })}
    </div>
  );
};
