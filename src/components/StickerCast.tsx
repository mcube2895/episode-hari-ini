import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPEAKER_COLORS } from "../theme";

export type Role = "ayah" | "ibu" | "anak";
export type Mood = "idle" | "talk" | "happy" | "shock" | "dash" | "sigh";

const ROLE_META: Record<Role, { file: string; label: string; color: string }> = {
  ayah: { file: "characters/ayah.png", label: "Ayah", color: SPEAKER_COLORS.Ayah },
  ibu: { file: "characters/ibu.png", label: "Ibu", color: SPEAKER_COLORS.Ibu },
  anak: { file: "characters/anak.png", label: "Adik", color: SPEAKER_COLORS.Anak },
};

type Props = {
  role: Role;
  x: number;
  y: number;
  width?: number;
  mood?: Mood;
  speaking?: boolean;
  dimmed?: boolean;
  flipX?: boolean;
  enterDelay?: number;
  bubble?: string;
  zIndex?: number;
};

/** Karakter stiker keluarga (PNG transparan) dengan animasi bicara & ekspresi. */
export const StickerCast: React.FC<Props> = ({
  role,
  x,
  y,
  width = 370,
  mood = "idle",
  speaking = false,
  dimmed = false,
  flipX = false,
  enterDelay = 0,
  bubble,
  zIndex = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = ROLE_META[role];

  const pop = spring({
    frame: Math.max(0, frame - enterDelay),
    fps,
    config: { damping: 11, stiffness: 170 },
  });

  // Gerakan sesuai mood & status bicara
  const talkBounce = speaking ? Math.abs(Math.sin(frame * 0.48)) * -14 : 0;
  const idleBob = Math.sin(frame * 0.1 + (role === "anak" ? 2 : 0)) * 5;
  const shockShake = mood === "shock" ? Math.sin(frame * 1.9) * 10 : 0;
  const dashTilt = mood === "dash" ? Math.sin(frame * 0.7) * 9 : 0;
  const happyJump = mood === "happy" ? Math.abs(Math.sin(frame * 0.32)) * -18 : 0;
  const sighDrop = mood === "sigh" ? Math.sin(frame * 0.08) * 6 : 0;

  const baseScale = speaking ? 1.07 : dimmed ? 0.92 : 1;
  const scale = pop * baseScale;
  const opacity = dimmed ? 0.76 : 1;
  const rotate =
    dashTilt +
    (mood === "shock" ? Math.sin(frame * 1.5) * 4 : 0) +
    (speaking ? Math.sin(frame * 0.28) * 2.2 : 0);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        zIndex: speaking ? zIndex + 20 : zIndex,
        opacity,
        transform: `translate(${shockShake}px, ${talkBounce + idleBob + happyJump + sighDrop}px) scale(${scale}) rotate(${rotate}deg)`,
        transformOrigin: "50% 90%",
      }}
    >
      {/* Bubble reaksi lucu di atas kepala */}
      {bubble && (
        <div
          style={{
            position: "absolute",
            top: -78,
            left: "50%",
            transform: `translateX(-50%) scale(${0.92 + 0.08 * Math.sin(frame * 0.35)})`,
            backgroundColor: "#FFFFFF",
            color: "#2D2424",
            border: `4px solid ${meta.color}`,
            borderRadius: 999,
            padding: "10px 26px",
            fontFamily: FONT,
            fontSize: 34,
            fontWeight: 900,
            whiteSpace: "nowrap",
            boxShadow: "0 10px 24px rgba(0,0,0,0.16)",
          }}
        >
          {bubble}
        </div>
      )}

      <Img
        src={staticFile(meta.file)}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          transform: flipX ? "scaleX(-1)" : undefined,
          filter: speaking
            ? `drop-shadow(0 16px 28px rgba(0,0,0,0.22)) drop-shadow(0 0 18px ${meta.color}66)`
            : "drop-shadow(0 12px 20px rgba(0,0,0,0.18))",
        }}
      />

      {/* Badge nama kecil saat sedang bicara */}
      {speaking && (
        <div
          style={{
            position: "absolute",
            bottom: -14,
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: meta.color,
            color: "#FFFFFF",
            fontFamily: FONT,
            fontSize: 26,
            fontWeight: 900,
            padding: "6px 22px",
            borderRadius: 999,
            border: "3px solid #FFFFFF",
            boxShadow: "0 6px 14px rgba(0,0,0,0.2)",
            letterSpacing: 0.6,
          }}
        >
          {meta.label}
        </div>
      )}
    </div>
  );
};
