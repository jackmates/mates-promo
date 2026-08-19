import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { TransitionKind } from "../lib/types";
import { easeInOutQuart, easeOutQuint, progress } from "../lib/motion";

export const DEFAULT_TRANSITION_FRAMES: Record<TransitionKind, number> = {
  cut: 0,
  wipe: 12,
  push: 12,
  zoom: 14,
  dip: 12,
  slice: 12,
  blurfade: 14,
};

export const OVERLAP_KINDS: TransitionKind[] = ["wipe", "push", "zoom", "dip", "slice", "blurfade"];
export const isOverlap = (k: TransitionKind | undefined) => !!k && OVERLAP_KINDS.includes(k);

/**
 * Overlapping transition rendered inside the incoming scene's Sequence.
 * `outgoing` is the previous scene, time shifted so it keeps playing past its
 * own end; `children` is the incoming scene.
 */
export const TransitionIn: React.FC<{
  kind: TransitionKind;
  len: number;
  outgoing: React.ReactNode;
  children: React.ReactNode;
}> = ({ kind, len, outgoing, children }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, 0, len);
  if (p >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const e = easeInOutQuart(p);

  switch (kind) {
    case "wipe": {
      const edge = e * 100;
      return (
        <AbsoluteFill>
          <AbsoluteFill>{outgoing}</AbsoluteFill>
          <AbsoluteFill style={{ clipPath: `inset(0 ${100 - edge}% 0 0)` }}>{children}</AbsoluteFill>
          <div style={{ position: "absolute", top: 0, bottom: 0, left: `calc(${edge}% - 10px)`, width: 10, background: "#1A1A1A", opacity: p < 0.98 ? 1 : 0 }} />
        </AbsoluteFill>
      );
    }
    case "push":
      return (
        <AbsoluteFill>
          <AbsoluteFill style={{ transform: `translateX(${-e * 100}%)` }}>{outgoing}</AbsoluteFill>
          <AbsoluteFill style={{ transform: `translateX(${(1 - e) * 100}%)` }}>{children}</AbsoluteFill>
        </AbsoluteFill>
      );
    case "zoom": {
      const ez = easeOutQuint(p);
      return (
        <AbsoluteFill style={{ background: "#1A1A1A" }}>
          <AbsoluteFill style={{ transform: `scale(${1 + ez * 0.5})`, opacity: 1 - ez, transformOrigin: "50% 50%" }}>{outgoing}</AbsoluteFill>
          <AbsoluteFill style={{ transform: `scale(${1.12 - ez * 0.12})`, opacity: Math.min(1, p * 1.6), transformOrigin: "50% 50%" }}>{children}</AbsoluteFill>
        </AbsoluteFill>
      );
    }
    case "dip": {
      if (p < 0.5) {
        return (
          <AbsoluteFill>
            <AbsoluteFill>{outgoing}</AbsoluteFill>
            <AbsoluteFill style={{ background: "#000", opacity: p * 2 }} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <AbsoluteFill>{children}</AbsoluteFill>
          <AbsoluteFill style={{ background: "#000", opacity: 1 - (p - 0.5) * 2 }} />
        </AbsoluteFill>
      );
    }
    case "slice": {
      const N = 6;
      return (
        <AbsoluteFill>
          <AbsoluteFill>{outgoing}</AbsoluteFill>
          {Array.from({ length: N }).map((_, i) => {
            const pi = easeInOutQuart(progress(frame, i * 1.5, len - (N - 1) * 1.5));
            const top = (i / N) * 100;
            const h = 100 / N;
            const fromLeft = i % 2 === 0;
            const clip = fromLeft
              ? `inset(${top}% ${(1 - pi) * 100}% ${100 - top - h}% 0)`
              : `inset(${top}% 0 ${100 - top - h}% ${(1 - pi) * 100}%)`;
            return (
              <AbsoluteFill key={i} style={{ clipPath: clip }}>
                {children}
              </AbsoluteFill>
            );
          })}
        </AbsoluteFill>
      );
    }
    case "blurfade":
      return (
        <AbsoluteFill style={{ background: "#1A1A1A" }}>
          <AbsoluteFill style={{ filter: `blur(${e * 18}px)`, opacity: 1 - e }}>{outgoing}</AbsoluteFill>
          <AbsoluteFill style={{ filter: `blur(${(1 - e) * 18}px)`, opacity: e }}>{children}</AbsoluteFill>
        </AbsoluteFill>
      );
    default:
      return <AbsoluteFill>{children}</AbsoluteFill>;
  }
};
