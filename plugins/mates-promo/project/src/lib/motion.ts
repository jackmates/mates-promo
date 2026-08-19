import { Easing, interpolate } from "remotion";

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** 0..1 progress of a window [from, from+len] in frames, clamped */
export const progress = (frame: number, from: number, len: number) =>
  clamp01((frame - from) / Math.max(1, len));

export const easeOutExpo = Easing.out(Easing.exp);
export const easeOutQuint = Easing.out(Easing.poly(5));
export const easeInOutQuart = Easing.inOut(Easing.poly(4));
export const easeOutBack = Easing.out(Easing.back(1.4));

/** Rise through a mask: returns translateY in % (110 -> 0) */
export const riseY = (frame: number, from: number, len = 12, easing = easeOutQuint) =>
  interpolate(progress(frame, from, len), [0, 1], [110, 0], { easing });

/** Slide up entrance in px */
export const slideUp = (frame: number, from: number, len = 10, distance = 140) =>
  interpolate(progress(frame, from, len), [0, 1], [distance, 0], { easing: easeOutQuint });

export const fadeIn = (frame: number, from: number, len = 8) =>
  interpolate(progress(frame, from, len), [0, 1], [0, 1]);

/** Slow drift, 0..1 linear over the scene */
export const linear = (frame: number, total: number) => clamp01(frame / Math.max(1, total));

/**
 * Flick scroll physics: a series of impulses (at frames) each adding velocity,
 * with exponential friction. Returns offset in px at `frame`.
 */
export const flickOffset = (
  frame: number,
  impulses: Array<{ at: number; v: number }>,
  friction = 0.9
) => {
  let off = 0;
  for (const imp of impulses) {
    if (frame < imp.at) continue;
    const n = frame - imp.at;
    // sum of geometric series v * (1 - f^n) / (1 - f)
    off += (imp.v * (1 - Math.pow(friction, n))) / (1 - friction);
  }
  return off;
};

/** Seamless loop helper: position of item i in a column moving at speed px/frame */
export const loopPos = (frame: number, speed: number, period: number) => {
  const raw = (frame * speed) % period;
  return raw < 0 ? raw + period : raw;
};
