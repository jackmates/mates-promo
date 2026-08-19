import React from "react";
import { Composition } from "remotion";
import { Roundup, SceneView } from "./Sequencer";
import { august, sampler, shaktiTest, catalogue } from "./timelines/august";
import { framesPerBeat, totalFrames } from "./lib/beat";

const fps = august.fps;
const fpb = framesPerBeat(fps, august.bpm);
const beats = (n: number) => Math.round(n * fpb);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Roundup" component={Roundup} durationInFrames={totalFrames(august)} fps={fps} width={1920} height={1080} defaultProps={{ timeline: august }} />
      <Composition id="TransitionSampler" component={Roundup} durationInFrames={totalFrames(sampler)} fps={fps} width={1920} height={1080} defaultProps={{ timeline: sampler, showLabels: true }} />
      <Composition id="ShaktiTest" component={Roundup} durationInFrames={totalFrames(shaktiTest)} fps={fps} width={1920} height={1080} defaultProps={{ timeline: shaktiTest, showLabels: true }} />
      <Composition id="Catalogue" component={Roundup} durationInFrames={totalFrames(catalogue)} fps={fps} width={1920} height={1080} defaultProps={{ timeline: catalogue }} />
      {august.scenes.map((scene, i) => (
        <Composition
          key={i}
          id={`S${i}-${scene.type}`}
          component={SceneView}
          durationInFrames={beats(scene.beats)}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{ scene, fpb, frames: beats(scene.beats) }}
        />
      ))}
    </>
  );
};
