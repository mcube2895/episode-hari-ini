import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPEAKER_COLORS, Speaker } from "../theme";
import { lerp } from "../helpers";

export type CaptionLine = {
  from: number;
  duration: number;
  speaker: Speaker;
  text: string;
};

/** Caption dialog warna sesuai speaker + highlight per kata, aman di safe-zone TikTok/Reels. */
export const DialogueCaption: React.FC<{ lines: CaptionLine[] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const current = lines.find((l) => frame >= l.from && frame < l.from + l.duration);
  if (!current) return null;

  const local = frame - current.from;
  const words = current.text.split(" ");
  const readEnd = Math.max(12, current.duration * 0.78);
  const activeWord = Math.min(
    words.length - 1,
    Math.floor(lerp(local, [3, readEnd], [0, words.length]))
  );

  const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 200 } });
  const fadeOut = lerp(local, [current.duration - 6, current.duration], [1, 0]);
  const accent = SPEAKER_COLORS[current.speaker];
  const isNarator = current.speaker === "Narator";

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 120, // aman dari tombol like/komentar di kanan TikTok/Reels
        bottom: 350, // aman dari caption & bar audio di bawah
        zIndex: 80,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: fadeOut,
        transform: `translateY(${(1 - pop) * 34}px) scale(${0.92 + 0.08 * pop})`,
      }}
    >
      {/* Speaker pill */}
      {!isNarator && (
        <div
          style={{
            marginBottom: 12,
            backgroundColor: accent,
            color: "#FFFFFF",
            fontFamily: FONT,
            fontSize: 28,
            fontWeight: 900,
            padding: "6px 24px",
            borderRadius: 999,
            border: "3px solid #FFFFFF",
            boxShadow: "0 6px 16px rgba(0,0,0,0.22)",
          }}
        >
          {current.speaker.toUpperCase()}
        </div>
      )}

      {/* Kotak teks dialog */}
      <div
        style={{
          backgroundColor: isNarator ? "rgba(32, 26, 26, 0.88)" : "rgba(255, 255, 255, 0.95)",
          border: `5px solid ${isNarator ? "#FFFFFF" : accent}`,
          borderRadius: 30,
          padding: "22px 32px",
          textAlign: "center",
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 48,
          lineHeight: 1.24,
          boxShadow: "0 16px 36px rgba(0,0,0,0.2)",
          maxWidth: 880,
        }}
      >
        {words.map((word, idx) => {
          const isCurrent = idx === activeWord;
          const spoken = idx <= activeWord;
          const color = isNarator
            ? isCurrent
              ? "#FFD54F"
              : spoken
              ? "#FFFFFF"
              : "#9E9E9E"
            : isCurrent
            ? accent
            : spoken
            ? "#2D2424"
            : "#A89F9F";
          return (
            <span
              key={idx}
              style={{
                display: "inline-block",
                marginRight: 12,
                color,
                transform: `scale(${isCurrent ? 1.08 : 1})`,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
