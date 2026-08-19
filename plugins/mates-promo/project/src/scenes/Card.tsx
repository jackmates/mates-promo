import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { CardScene } from "../lib/types";
import { cover, FONT, MARGIN } from "../lib/brand";
import { RiseLines, Kicker } from "../lib/Type";
import { easeOutQuint, progress } from "../lib/motion";

/** Black explainer card: kicker, big title lower left, label/value rows on the right. */
export const Card: React.FC<{ scene: CardScene; fpb: number }> = ({ scene }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: cover.bg }}>
      <div style={{ position: "absolute", left: MARGIN, bottom: MARGIN, display: "flex", flexDirection: "column", gap: 24 }}>
        {scene.kicker && <Kicker text={scene.kicker} from={0} color={cover.ink45} />}
        <RiseLines lines={[scene.title]} from={2} len={14} size={170} weight={900} color={cover.ink} />
      </div>
      <div style={{ position: "absolute", left: 1040, top: MARGIN + 40, width: 1920 - 1040 - MARGIN, display: "flex", flexDirection: "column" }}>
        {scene.rows.map((r, i) => {
          const p = easeOutQuint(progress(frame, 6 + i * 4, 12));
          return (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "240px 1fr",
                gap: 32,
                padding: "22px 0",
                borderBottom: `1px solid ${cover.border}`,
                opacity: p,
                transform: `translateY(${(1 - p) * 14}px)`,
                fontFamily: FONT,
              }}
            >
              <div style={{ fontWeight: 500, fontSize: 20, letterSpacing: "0.1em", textTransform: "uppercase", color: cover.ink45, paddingTop: 6 }}>{r.k}</div>
              <div style={{ fontWeight: 500, fontSize: 30, lineHeight: 1.3, color: cover.ink }}>{r.v}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
