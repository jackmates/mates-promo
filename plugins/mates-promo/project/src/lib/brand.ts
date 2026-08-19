// MATES brand tokens (from the mates-brand skill) translated for video.
export const FONT = "'Neue Haas Grotesk Display'";

export const paper = {
  bg: "#FFFFFF",
  surface: "#F5F5F5",
  border: "#E5E5E5",
  ink: "rgba(0,0,0,1)",
  ink70: "rgba(0,0,0,0.70)",
  ink45: "rgba(0,0,0,0.45)",
  ink20: "rgba(0,0,0,0.20)",
  accent: "#CA2A4A",
};

export const cover = {
  bg: "#1A1A1A",
  surface: "#242424",
  border: "rgba(255,255,255,0.12)",
  ink: "rgba(255,255,255,1)",
  ink70: "rgba(255,255,255,0.70)",
  ink45: "rgba(255,255,255,0.55)",
  ink20: "rgba(255,255,255,0.25)",
  accent: "#E85A78",
};

export const theme = (t: "paper" | "cover" | undefined) => (t === "cover" ? cover : paper);

/** Stage grey behind email cards in grid and trio scenes (one token, change here). */
export const STAGE = "#E3E3E3";

/** Black overlay strength on the intro background email. */
export const INTRO_OVERLAY = 0.75;

// 8px base unit; video margins
export const MARGIN = 96;

export const logo = {
  lightColor: "brand/MatesLogo_LightColor_1000w.png", // dark backgrounds
  darkColor: "brand/MatesLogo_DarkColor_1000w.png", // light backgrounds
  white: "brand/MatesLogo_White_1000w.png",
  black: "brand/MatesLogo_Black_1000w.png",
};
