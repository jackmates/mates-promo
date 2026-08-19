import React from "react";
import { Img, staticFile } from "remotion";
import type { EmailAsset } from "./types";

/**
 * A flat email card: the JPG at a given width, cropped to an optional height,
 * with an internal scroll offset (px, positive = scrolled down) so the email
 * can move inside its own frame.
 */
export const EmailCard: React.FC<{
  email: EmailAsset;
  width: number;
  height?: number; // crop height; default = natural scaled height
  scroll?: number; // px scrolled inside the card
  border?: string;
  style?: React.CSSProperties;
}> = ({ email, width, height, scroll = 0, border = "1px solid rgba(0,0,0,0.08)", style }) => {
  const natural = (email.height / email.width) * width;
  const h = height ?? natural;
  // keep the scroll inside the image so we never show empty space
  const maxScroll = Math.max(0, natural - h);
  const s = Math.min(maxScroll, Math.max(0, scroll));
  return (
    <div style={{ width, height: h, overflow: "hidden", background: "#fff", border, boxSizing: "border-box", position: "relative", ...style }}>
      <Img
        src={staticFile(email.src)}
        style={{ width, height: natural, display: "block", transform: `translateY(${-s}px)`, willChange: "transform" }}
      />
    </div>
  );
};

export const scaledHeight = (email: EmailAsset, width: number) => (email.height / email.width) * width;
