import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import type { PlacedScene, Scene, Timeline } from "./lib/types";
import { framesPerBeat, placeScenes } from "./lib/beat";
import { Intro } from "./scenes/Intro";
import { Grid } from "./scenes/Grid";
import { Split } from "./scenes/Split";
import { Trio } from "./scenes/Trio";
import { Outro } from "./scenes/Outro";
import { Mosaic } from "./scenes/Mosaic";
import { Solo } from "./scenes/Solo";
import { Card } from "./scenes/Card";
import { DEFAULT_TRANSITION_FRAMES, isOverlap, TransitionIn } from "./fx/Transitions";
import { ensureFonts } from "./lib/fonts";
import { FONT } from "./lib/brand";

export const SceneView: React.FC<{ scene: Scene; fpb: number; frames?: number; gridOffset?: number }> = ({ scene, fpb, frames, gridOffset = 0 }) => {
  ensureFonts();
  switch (scene.type) {
    case "intro":
      return <Intro scene={scene} fpb={fpb} frames={frames} gridOffset={gridOffset} />;
    case "grid":
      return <Grid scene={scene} fpb={fpb} />;
    case "split":
      return <Split scene={scene} fpb={fpb} frames={frames} gridOffset={gridOffset} />;
    case "trio":
      return <Trio scene={scene} fpb={fpb} frames={frames} />;
    case "mosaic":
      return <Mosaic scene={scene} fpb={fpb} />;
    case "solo":
      return <Solo scene={scene} fpb={fpb} frames={frames} />;
    case "card":
      return <Card scene={scene} fpb={fpb} />;
    case "outro":
      return <Outro scene={scene} fpb={fpb} frames={frames} />;
    default:
      return null;
  }
};

const Label: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 24, top: 24, padding: "12px 20px", background: "#CA2A4A", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 44, letterSpacing: "0.08em", textTransform: "uppercase" }}>
    {text}
  </div>
);

const WithTransition: React.FC<{ p: PlacedScene; prev?: PlacedScene; fpb: number; showLabels?: boolean }> = ({ p, prev, fpb, showLabels }) => {
  const body = <SceneView scene={p.scene} fpb={fpb} frames={p.durationInFrames} gridOffset={p.gridOffset} />;
  const kind = p.scene.inTransition ?? "cut";
  const len = p.scene.transitionFrames ?? DEFAULT_TRANSITION_FRAMES[kind];
  const label = showLabels ? <Label text={p.scene.label ?? kind} /> : null;

  if (isOverlap(kind) && prev) {
    const outgoing = (
      <Sequence from={-prev.durationInFrames} durationInFrames={prev.durationInFrames + len} layout="none">
        <SceneView scene={prev.scene} fpb={fpb} frames={prev.durationInFrames} />
      </Sequence>
    );
    return (
      <AbsoluteFill>
        <TransitionIn kind={kind} len={len} outgoing={outgoing}>
          {body}
        </TransitionIn>
        {label}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      {body}
      {label}
    </AbsoluteFill>
  );
};

export const Roundup: React.FC<{ timeline: Timeline; showLabels?: boolean }> = ({ timeline, showLabels }) => {
  ensureFonts();
  const placed = placeScenes(timeline);
  const fpb = framesPerBeat(timeline.fps, timeline.bpm);
  return (
    <AbsoluteFill style={{ background: "#1A1A1A" }}>
      {timeline.audio && <Audio src={staticFile(timeline.audio)} />}
      {placed.map((p, i) => (
        <Sequence key={p.index} from={p.from} durationInFrames={p.durationInFrames} name={`${p.index} ${p.scene.type}`}>
          <WithTransition p={p} prev={placed[i - 1]} fpb={fpb} showLabels={showLabels} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
