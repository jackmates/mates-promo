import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

const family = "Neue Haas Grotesk Display";

const weights: Array<[string, string]> = [
  ["300", "fonts/HaasGrotDisp-45Light.otf"],
  ["400", "fonts/HaasGrotDisp-55Roman.otf"],
  ["500", "fonts/HaasGrotDisp-65Medium.otf"],
  ["700", "fonts/HaasGrotDisp-75Bold.otf"],
  ["900", "fonts/HaasGrotDisp-95Black.otf"],
];

let started: Promise<unknown> | null = null;

/**
 * Load the brand fonts once per page. Called from inside the composition
 * components (not at module level) so the composition-listing page never
 * opens a font handle it does not clear.
 */
export const ensureFonts = () => {
  if (!started) {
    started = Promise.all(
      weights.map(([weight, file]) => loadFont({ family, url: staticFile(file), weight, format: "opentype" }))
    );
  }
  return started;
};
