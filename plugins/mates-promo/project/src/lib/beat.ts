import type { PlacedScene, Timeline } from "./types";

/** frames per beat (float) */
export const framesPerBeat = (fps: number, bpm: number) => (fps * 60) / bpm;

/**
 * Place scenes back to back on the beat grid. Start frames are rounded from
 * exact beat times so drift never accumulates. The first scene always starts
 * at frame 0 and absorbs the grid offset (the time before the first beat).
 */
export const placeScenes = (tl: Timeline): PlacedScene[] => {
  const fpb = framesPerBeat(tl.fps, tl.bpm);
  const offsetFrames = (tl.beatOffset ?? 0) * tl.fps;
  let beatCursor = 0;
  const placed: PlacedScene[] = [];
  tl.scenes.forEach((scene, index) => {
    const startBeat = beatCursor;
    const endBeat = beatCursor + scene.beats;
    const exactFrom = offsetFrames + startBeat * fpb;
    const from = index === 0 ? 0 : Math.round(exactFrom);
    const to = Math.round(offsetFrames + endBeat * fpb);
    placed.push({ scene, from, durationInFrames: to - from, index, gridOffset: exactFrom - from });
    beatCursor = endBeat;
  });
  return placed;
};

export const totalFrames = (tl: Timeline) => {
  const p = placeScenes(tl);
  const last = p[p.length - 1];
  return last ? last.from + last.durationInFrames : 0;
};

/** local frame of beat k inside a scene (k can be fractional) */
export const beatFrame = (k: number, fpb: number, gridOffset = 0) => Math.round(gridOffset + k * fpb);
