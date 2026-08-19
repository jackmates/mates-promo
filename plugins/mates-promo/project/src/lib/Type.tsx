import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { FONT } from "./brand";
import { easeOutQuint, progress, riseY } from "./motion";

/** Heavy display word that rises through a mask. One line per word. */
export const RiseLines: React.FC<{
  lines: string[];
  from: number; // first line starts at this local frame
  stagger?: number; // frames between lines
  len?: number; // rise duration
  size: number; // px
  weight?: number;
  color?: string;
  lineHeight?: number;
  tracking?: string;
  align?: "left" | "center";
}> = ({ lines, from, stagger = 4, len = 14, size, weight = 900, color = "#fff", lineHeight = 0.9, tracking = "-0.03em", align = "left" }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start" }}>
      {lines.map((line, i) => {
        const y = riseY(frame, from + i * stagger, len);
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: size * 0.06, marginBottom: -size * 0.06 }}>
            <div
              style={{
                fontFamily: FONT,
                fontWeight: weight,
                fontSize: size,
                lineHeight,
                letterSpacing: tracking,
                color,
                transform: `translateY(${y}%)`,
                whiteSpace: "nowrap",
              }}
            >
              {line}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Character by character reveal, last character drops in from below (reference mechanic). */
export const TypeOn: React.FC<{
  text: string;
  from: number;
  len: number; // frames for the whole reveal
  size: number;
  weight?: number;
  color?: string;
  tracking?: string;
  uppercase?: boolean;
}> = ({ text, from, len, size, weight = 500, color = "#fff", tracking = "0.08em", uppercase = false }) => {
  const frame = useCurrentFrame();
  const chars = Array.from(uppercase ? text.toUpperCase() : text);
  const p = progress(frame, from, len);
  const shown = Math.floor(p * chars.length + 1e-6);
  const perChar = len / chars.length;
  const sinceLast = frame - (from + (shown - 1) * perChar); // frames since last char appeared
  return (
    <div style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, letterSpacing: tracking, color, whiteSpace: "pre", lineHeight: 1 }}>
      {chars.map((c, i) => {
        if (i >= shown) return null;
        const isLast = i === shown - 1 && p < 1;
        const drop = isLast ? interpolate(Math.min(sinceLast, perChar) / Math.max(perChar, 1), [0, 1], [0.35, 0], { easing: easeOutQuint }) : 0;
        return (
          <span key={i} style={{ display: "inline-block", transform: `translateY(${drop}em)` }}>
            {c}
          </span>
        );
      })}
    </div>
  );
};

/** Label style kicker (uppercase, tracked) that fades/rises */
export const Kicker: React.FC<{ text: string; from: number; size?: number; color?: string }> = ({ text, from, size = 26, color = "#fff" }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, from, 10);
  return (
    <div
      style={{
        fontFamily: FONT,
        fontWeight: 500,
        fontSize: size,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color,
        opacity: p,
        transform: `translateY(${(1 - p) * 12}px)`,
      }}
    >
      {text}
    </div>
  );
};
