import manifest from "../../public/emails/manifest.json";
import type { EmailAsset, Timeline } from "../lib/types";

const emails = manifest as EmailAsset[];
const by = (brand: string) => emails.filter((e) => e.brand === brand);
const shakti = by("shaktimat");
const henri = by("henri-lloyd");
const hh = by("helly-hansen");

// Grid fitted to the Green Sport track: 170 BPM pulse, first beat at 0.07 s.
// Bars are 4 beats (1.41 s); the drop lands on beat 14 (5.01 s), big hits on
// 10.66, 16.31, 19.13 and 24.78 s, all of which are scene boundaries below.
export const august: Timeline = {
  fps: 30,
  bpm: 170,
  beatOffset: 0.07,
  audio: "audio/green-sport.mp3",
  scenes: [
    { type: "intro", beats: 14, kicker: "MATES INCORPORATED", title: ["AUGUST", "ROUNDUP"], bgEmail: shakti[0], cues: { logo: 0, kicker: 0, kickerLen: 2, title: [2, 4] } },
    { type: "grid", beats: 8, emails, inTransition: "zoom" },
    { type: "split", beats: 8, email: shakti[0], text: "SHAKTIMAT", kicker: "August 2026", variant: "blur", inTransition: "wipe" },
    { type: "trio", beats: 8, emails: shakti, inTransition: "push", motion: "scroll" },
    { type: "split", beats: 8, email: henri[0], text: "HENRI-LLOYD", kicker: "August 2026", variant: "colour", inTransition: "wipe" },
    { type: "trio", beats: 8, emails: henri, inTransition: "push", motion: "build" },
    { type: "split", beats: 8, email: hh[0], text: "HELLY HANSEN", kicker: "August 2026", variant: "blur", inTransition: "blurfade" },
    { type: "grid", beats: 8, emails: hh, inTransition: "zoom" },
    { type: "outro", beats: 6, kicker: "www.matesincorporated.com", inTransition: "dip", transitionFrames: 8 },
  ],
};

// Transition sampler: the same split/trio pair through every transition kind,
// alternating the two right panel treatments for the split.
const kinds = ["wipe", "push", "zoom", "dip", "slice", "blurfade", "cut"] as const;
export const sampler: Timeline = {
  fps: 30,
  bpm: 170,
  scenes: kinds.flatMap((k, i) => [
    { type: "split" as const, beats: 4, email: henri[i % 3], text: "HENRI-LLOYD", kicker: "August 2026", variant: (i % 2 === 0 ? "blur" : "colour") as "blur" | "colour", inTransition: k },
    { type: "trio" as const, beats: 4, emails: shakti, inTransition: k },
  ]),
};

// Count rules (agreed with Jack):
//   2 emails  -> trio as a duo, scroll or build
//   1 email   -> split, then solo in perspective (or the grid with column offsets)
//   mosaic and single card build are off the menu
// ShaktiMat count test: duo in both modes, then the approved single email options.
export const shaktiTest: Timeline = {
  fps: 30,
  bpm: 170,
  beatOffset: 0.07,
  audio: "audio/green-sport.mp3",
  scenes: [
    { type: "split", beats: 8, email: shakti[0], text: "SHAKTIMAT", kicker: "August 2026", variant: "blur", label: "split" },
    { type: "trio", beats: 8, emails: shakti.slice(0, 2), inTransition: "push", motion: "scroll", label: "2 emails: duo, scroll" },
    { type: "trio", beats: 8, emails: shakti.slice(1, 3), inTransition: "push", motion: "build", label: "2 emails: duo, build" },
    { type: "grid", beats: 8, emails: [shakti[0]], inTransition: "zoom", label: "1 email: grid, columns offset" },
    { type: "solo", beats: 8, email: shakti[0], inTransition: "blurfade", label: "1 email: solo in perspective" },
  ],
};

// Template catalogue: a black explainer card, then the template in action.
const card = (n: number, title: string, rows: Array<{ k: string; v: string }>, inTransition?: "dip" | "cut", kicker?: string) => ({
  type: "card" as const,
  beats: 10,
  kicker: kicker ?? `Template ${String(n).padStart(2, "0")} of 07`,
  title,
  rows,
  inTransition: inTransition ?? "dip",
  transitionFrames: 8,
});
const TRANSITIONS: Array<{ k: "wipe" | "push" | "zoom" | "dip" | "blurfade" | "slice" | "cut"; len: string; use: string; notes: string }> = [
  { k: "wipe", len: "12 frames, 0.4 s", use: "In use", notes: "An ink bar wipes the new scene in from the left" },
  { k: "push", len: "12 frames, 0.4 s", use: "In use", notes: "The new scene pushes the old one out to the left" },
  { k: "zoom", len: "14 frames, 0.5 s", use: "In use", notes: "The old scene zooms through, the new one settles from 1.1x" },
  { k: "dip", len: "12 frames, 0.4 s (8 into the outro)", use: "In use", notes: "Dip to black and back" },
  { k: "blurfade", len: "14 frames, 0.5 s", use: "In use", notes: "Cross dissolve through a blur" },
  { k: "slice", len: "12 frames, 0.4 s", use: "Off the menu", notes: "Six horizontal bars reveal the new scene, alternating sides" },
  { k: "cut", len: "0", use: "In use", notes: "Hard cut on the beat" },
];
const TRANSITION_CATALOGUE = TRANSITIONS.flatMap((tr, i) => [
  card(i + 1, tr.k, [
    { k: "Length", v: tr.len },
    { k: "Status", v: tr.use },
    { k: "Text", v: "None" },
    { k: "Notes", v: tr.notes },
  ], "dip", `Transition ${String(i + 1).padStart(2, "0")} of ${TRANSITIONS.length}`),
  { type: "split" as const, beats: 5, email: hh[i % 4], text: "HELLY HANSEN", kicker: "August 2026", variant: (i % 2 === 0 ? "blur" : "colour") as "blur" | "colour", inTransition: "cut" as const },
  { type: "trio" as const, beats: 7, emails: henri, motion: (i % 2 === 0 ? "scroll" : "build") as "scroll" | "build", inTransition: tr.k, label: tr.k },
]);

export const catalogue: Timeline = {
  fps: 30,
  bpm: 170,
  beatOffset: 0.07,
  scenes: [
    card(1, "Intro", [
      { k: "Length", v: "4 to 6 s (one or two bars)" },
      { k: "Figma", v: "1 email frame, used as the background" },
      { k: "Text", v: "Kicker up to 24 characters. Title 1 or 2 lines, up to 8 characters per line" },
      { k: "Notes", v: "Builds in, scrolls under a 75% black overlay. Logo from frame one" },
    ], "cut"),
    { type: "intro", beats: 14, kicker: "MATES INCORPORATED", title: ["AUGUST", "ROUNDUP"], bgEmail: shakti[0], cues: { logo: 0, kicker: 0, kickerLen: 2, title: [2, 4] }, inTransition: "dip", transitionFrames: 8 },

    card(2, "Grid", [
      { k: "Length", v: "2 to 4 s" },
      { k: "Figma", v: "1 to 12 email frames (one email works, columns offset)" },
      { k: "Text", v: "None" },
      { k: "Notes", v: "Slanted columns, alternate directions, constant speed, loops" },
    ]),
    { type: "grid", beats: 8, emails, inTransition: "zoom" },

    card(3, "Split", [
      { k: "Length", v: "2 to 4 s" },
      { k: "Figma", v: "1 email frame" },
      { k: "Text", v: "Brand name, up to 12 characters per line, 2 lines. Kicker up to 16 characters" },
      { k: "Notes", v: "Email fills the left half and builds in. Right half: blurred email or its colour" },
    ]),
    { type: "split", beats: 8, email: shakti[0], text: "SHAKTIMAT", kicker: "August 2026", variant: "blur", inTransition: "wipe" },
    { type: "split", beats: 6, email: henri[0], text: "HENRI-LLOYD", kicker: "August 2026", variant: "colour", inTransition: "push" },

    card(4, "Trio scroll", [
      { k: "Length", v: "2 to 4 s" },
      { k: "Figma", v: "2 to 4 email frames (2 makes a duo)" },
      { k: "Text", v: "Optional label, up to 20 characters" },
      { k: "Notes", v: "Outer cards scroll one way, middle the other, constant speed" },
    ]),
    { type: "trio", beats: 8, emails: shakti, motion: "scroll", inTransition: "push" },

    card(5, "Trio build", [
      { k: "Length", v: "2 to 4 s" },
      { k: "Figma", v: "2 to 4 email frames (2 makes a duo)" },
      { k: "Text", v: "Optional label, up to 20 characters" },
      { k: "Notes", v: "Every card builds in section by section, then drifts" },
    ]),
    { type: "trio", beats: 8, emails: henri, motion: "build", inTransition: "push" },

    card(6, "Solo", [
      { k: "Length", v: "2 to 4 s" },
      { k: "Figma", v: "1 email frame" },
      { k: "Text", v: "Optional label, up to 20 characters" },
      { k: "Notes", v: "One email large in perspective, builds in, slow zoom out. The single email answer" },
    ]),
    { type: "solo", beats: 8, email: shakti[0], inTransition: "blurfade" },

    card(7, "Outro", [
      { k: "Length", v: "2 to 3 s" },
      { k: "Figma", v: "None" },
      { k: "Text", v: "One line, up to 30 characters (the URL)" },
      { k: "Notes", v: "Logo and line present from the first frame" },
    ]),
    { type: "outro", beats: 6, kicker: "www.matesincorporated.com", inTransition: "dip", transitionFrames: 8 },

    // one card and one demo per transition, same style as the templates
    ...TRANSITION_CATALOGUE,
  ],
};

export const allEmails = emails;
