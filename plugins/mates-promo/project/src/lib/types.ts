export type EmailSection = { nodeId?: string; name?: string; y: number; height: number };

export type EmailAsset = {
  id: string;
  brand: string; // slug
  brandName: string; // display
  src: string; // path relative to public/, e.g. "emails/shaktimat-1.jpg"
  width: number;
  height: number;
  accent?: string;
  /** top level Figma sections in 720px design units (y, height) */
  sections?: EmailSection[];
  /** dominant colours sampled from the top of the email */
  palette?: string[];
  dominant?: string;
  dominantLum?: number;
};

export type TransitionKind =
  | "cut"
  | "wipe" // ink bar wipes the new scene in, left to right
  | "push" // new scene pushes the old one out to the left
  | "zoom" // old scene zooms through, new scene settles from 1.1x
  | "dip" // dip to black
  | "slice" // staggered horizontal bars reveal the new scene
  | "blurfade"; // cross dissolve with blur

export type SceneBase = {
  /** length in beats on the track grid */
  beats: number;
  /** transition into this scene */
  inTransition?: TransitionKind;
  /** transition length in frames for the overlapping kinds */
  transitionFrames?: number;
  /** optional on-screen label (test renders only) */
  label?: string;
};

export type IntroScene = SceneBase & {
  type: "intro";
  kicker: string; // "MATES INCORPORATED"
  title: string[]; // ["AUGUST", "ROUNDUP"]
  bgEmail: EmailAsset;
  overlay?: number; // 0..1 black overlay, default 0.75
  /** cue points in beats from the scene start */
  cues?: { logo: number; kicker: number; kickerLen: number; title: number[] };
};

export type GridScene = SceneBase & {
  type: "grid";
  emails: EmailAsset[];
  title?: string;
  theme?: "paper" | "cover";
  slant?: number; // degrees
};

export type SplitScene = SceneBase & {
  type: "split";
  email: EmailAsset;
  text: string; // brand name
  kicker?: string;
  /** right panel treatment */
  variant?: "blur" | "colour";
  /** beat the brand name rises on */
  nameBeat?: number;
};

export type TrioScene = SceneBase & {
  type: "trio";
  emails: EmailAsset[]; // 1 to 4
  text?: string;
  theme?: "paper" | "cover";
  /** "scroll": outer cards scroll one way, middle the other. "build": all cards build in, then drift. */
  motion?: "scroll" | "build";
};

/** One email cut into its sections and tiled as a scrolling masonry grid */
export type MosaicScene = SceneBase & {
  type: "mosaic";
  email: EmailAsset;
  cols?: number;
  slant?: number;
  theme?: "paper" | "cover";
};

/** One email, large, on a tilted stage: builds in, slow zoom and drift */
export type SoloScene = SceneBase & {
  type: "solo";
  email: EmailAsset;
  text?: string;
  theme?: "paper" | "cover";
};

/** Black explainer card: a title and label/value rows (used for the template catalogue) */
export type CardScene = SceneBase & {
  type: "card";
  kicker?: string;
  title: string;
  rows: Array<{ k: string; v: string }>;
};

export type OutroScene = SceneBase & {
  type: "outro";
  kicker: string;
  title?: string;
};

export type Scene = IntroScene | GridScene | SplitScene | TrioScene | MosaicScene | SoloScene | CardScene | OutroScene;

export type Timeline = {
  fps: number;
  bpm: number;
  scenes: Scene[];
  audio?: string; // public path to the track
  /** optional offset in seconds of the first beat in the track */
  beatOffset?: number;
};

export type PlacedScene = {
  scene: Scene;
  from: number; // frame
  durationInFrames: number;
  index: number;
  /** frames between the scene start and beat 0 of the scene on the grid */
  gridOffset: number;
};
