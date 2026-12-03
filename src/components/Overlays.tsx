import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, PALETTE, sec } from "../theme";
import { lerp } from "../helpers";

/** Title Card wajib 0-3 detik di bagian atas layar. */
export const TitleCard: React.FC<{ episodeLabel?: string; title: string }> = ({
  episodeLabel = "EPISODE HARI INI",
  title,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame > sec(3.4)) return null;

  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 180 } });
  const exit = lerp(frame, [sec(2.6), sec(3.2)], [1, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 195,
        left: 60,
        right: 60,
        zIndex: 90,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: exit,
        transform: `translateY(${(1 - pop) * -80}px) scale(${0.85 + 0.15 * pop})`,
      }}
    >
      <div
        style={{
          backgroundColor: "#F9A825",
          color: "#2D2424",
          fontFamily: FONT,
          fontSize: 30,
          fontWeight: 900,
          letterSpacing: 2,
          padding: "10px 28px",
          borderRadius: 999,
          border: "4px solid #FFFFFF",
          boxShadow: "0 10px 24px rgba(0,0,0,0.18)",
          marginBottom: -14,
          zIndex: 2,
        }}
      >
        {episodeLabel}
      </div>
      <div
        style={{
          backgroundColor: "#FFFFFF",
          color: PALETTE.ink,
          fontFamily: FONT,
          fontSize: 54,
          fontWeight: 900,
          textAlign: "center",
          padding: "28px 42px 24px",
          borderRadius: 32,
          border: "5px solid #2D2424",
          boxShadow: "0 14px 0 #2D2424",
        }}
      >
        {title}
      </div>
    </div>
  );
};

/** Pill status di bagian atas (Ekspektasi vs Realita) yang selalu menjaga konteks cerita. */
export const ModeBadge: React.FC<{ isChaos: boolean; isWarmEnd: boolean }> = ({
  isChaos,
  isWarmEnd,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < sec(3.1)) return null;

  const enter = spring({ frame: frame - sec(3.1), fps, config: { damping: 12 } });
  const bg = isWarmEnd ? "#F9A825" : isChaos ? "#FF5252" : "#4CAF50";
  const label = isWarmEnd
    ? "HASIL AKHIR 💛"
    : isChaos
    ? "REALITA ⚡"
    : "EKSPEKTASI ✨";

  return (
    <div
      style={{
        position: "absolute",
        top: 195,
        left: "50%",
        zIndex: 70,
        transform: `translateX(-50%) scale(${enter})`,
        backgroundColor: bg,
        color: isWarmEnd ? "#2D2424" : "#FFFFFF",
        fontFamily: FONT,
        fontSize: 34,
        fontWeight: 900,
        letterSpacing: 1.5,
        padding: "12px 34px",
        borderRadius: 999,
        border: "4px solid #FFFFFF",
        boxShadow: "0 10px 22px rgba(0,0,0,0.18)",
      }}
    >
      {label}
    </div>
  );
};

/** End Card wajib 3 detik terakhir. */
export const EndCard: React.FC<{ nextEpisode: string }> = ({ nextEpisode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 180 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 295,
        left: 70,
        right: 70,
        zIndex: 95,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${0.8 + 0.2 * pop})`,
        opacity: pop,
      }}
    >
      <div
        style={{
          backgroundColor: "#2D2424",
          color: "#FFFFFF",
          borderRadius: 34,
          padding: "28px 36px",
          border: "5px solid #F9A825",
          boxShadow: "0 18px 40px rgba(0,0,0,0.32)",
          textAlign: "center",
          fontFamily: FONT,
          width: "100%",
        }}
      >
        <div style={{ fontSize: 28, color: "#FFD54F", fontWeight: 800, letterSpacing: 1 }}>
          EPISODE BERIKUTNYA
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, marginTop: 8 }}>{nextEpisode}</div>
        <div
          style={{
            marginTop: 18,
            display: "inline-block",
            backgroundColor: "#E84393",
            color: "#FFFFFF",
            fontSize: 32,
            fontWeight: 900,
            padding: "10px 28px",
            borderRadius: 999,
          }}
        >
          Follow untuk lanjutannya 👆
        </div>
      </div>
    </div>
  );
};
