import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PALETTE } from "../theme";
import { lerp } from "../helpers";

/** Latar ruang tengah pastel hangat + playmat + balok warna-warni. */
export const LivingRoomBg: React.FC<{ showCoffee?: boolean }> = ({ showCoffee = false }) => {
  const frame = useCurrentFrame();
  const steamOffset = (frame * 1.4) % 40;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="wallWarm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7E9" />
          <stop offset="100%" stopColor="#FFE9D2" />
        </linearGradient>
      </defs>
      {/* Dinding & lantai */}
      <rect width="1080" height="1180" fill="url(#wallWarm)" />
      <rect y="1180" width="1080" height="740" fill="#F2D3B1" />
      <rect y="1172" width="1080" height="16" fill="#E3BC93" />

      {/* Jendela hangat */}
      <rect x="110" y="340" width="320" height="360" rx="28" fill="#D8F3FF" stroke="#FFFFFF" strokeWidth="16" />
      <line x1="270" y1="340" x2="270" y2="700" stroke="#FFFFFF" strokeWidth="12" />
      <line x1="110" y1="520" x2="430" y2="520" stroke="#FFFFFF" strokeWidth="12" />
      {/* Awan lucu di luar jendela */}
      <circle cx={190 + Math.sin(frame * 0.03) * 14} cy="430" r="34" fill="#FFFFFF" opacity="0.9" />
      <circle cx={225 + Math.sin(frame * 0.03) * 14} cy="422" r="42" fill="#FFFFFF" opacity="0.9" />
      <circle cx={260 + Math.sin(frame * 0.03) * 14} cy="432" r="30" fill="#FFFFFF" opacity="0.9" />

      {/* Sofa minimalis pastel */}
      <rect x="490" y="810" width="520" height="280" rx="46" fill="#E6B89C" stroke="#2D2424" strokeWidth="6" />
      <rect x="460" y="920" width="90" height="200" rx="34" fill="#D9A384" stroke="#2D2424" strokeWidth="6" />
      <rect x="950" y="920" width="90" height="200" rx="34" fill="#D9A384" stroke="#2D2424" strokeWidth="6" />
      <rect x="530" y="1000" width="440" height="120" rx="28" fill="#F0C8AE" stroke="#2D2424" strokeWidth="6" />

      {/* Playmat rapi di lantai */}
      <ellipse cx="520" cy="1370" rx="430" ry="150" fill="#B8EBD0" stroke="#7CCFA4" strokeWidth="10" />
      <ellipse cx="520" cy="1370" rx="360" ry="110" fill="#D4F5E3" />

      {/* Mainan balok warna-warni */}
      <g transform={`translate(170, ${1315 + Math.sin(frame * 0.12) * 4})`}>
        <rect width="74" height="74" rx="14" fill="#FF7675" stroke="#2D2424" strokeWidth="5" />
        <rect x="86" y="16" width="74" height="74" rx="14" fill="#74B9FF" stroke="#2D2424" strokeWidth="5" />
        <rect x="42" y="-66" width="74" height="74" rx="14" fill="#FDCB6E" stroke="#2D2424" strokeWidth="5" />
      </g>

      {/* Cangkir kopi hangat Ibu (di Scene 2) */}
      {showCoffee && (
        <g transform="translate(805, 895)">
          <path
            d={`M18 ${-10 - steamOffset * 0.4} Q28 ${-28 - steamOffset * 0.4} 18 ${-44 - steamOffset * 0.4}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            opacity={1 - steamOffset / 40}
          />
          <path
            d={`M42 ${-16 - steamOffset * 0.4} Q52 ${-34 - steamOffset * 0.4} 42 ${-50 - steamOffset * 0.4}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            opacity={1 - steamOffset / 40}
          />
          <rect x="0" y="0" width="66" height="62" rx="14" fill="#FFFFFF" stroke="#2D2424" strokeWidth="5" />
          <path d="M66 14 Q90 14 90 32 Q90 50 66 50" fill="none" stroke="#2D2424" strokeWidth="6" />
          <rect x="8" y="8" width="50" height="14" rx="6" fill="#6F4E37" />
        </g>
      )}
    </svg>
  );
};

/** Dapur dengan laci terbuka & barang-barang berhamburan keluar (Scene 3, 4, 5). */
export const KitchenChaosBg: React.FC<{
  drawerOpenProgress: number; // 0..1
  spillStartFrame?: number;
  calmMode?: boolean;
}> = ({ drawerOpenProgress, spillStartFrame = 9999, calmMode = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { label: "🥄", x0: 460, y0: 980, dx: -250, dy: 270, rot: -55, delay: 0 },
    { label: "🍳", x0: 520, y0: 980, dx: 240, dy: 250, rot: 45, delay: 8 },
    { label: "🥣", x0: 500, y0: 980, dx: -140, dy: 340, rot: -25, delay: 16 },
    { label: "🥡", x0: 540, y0: 980, dx: 130, dy: 350, rot: 35, delay: 24 },
    { label: "🧂", x0: 480, y0: 980, dx: -310, dy: 360, rot: -70, delay: 32 },
    { label: "🍴", x0: 560, y0: 980, dx: 310, dy: 330, rot: 65, delay: 40 },
    { label: "🫖", x0: 510, y0: 980, dx: 10, dy: 380, rot: 18, delay: 48 },
  ];

  const drawerSlide = drawerOpenProgress * 115;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <rect width="1080" height="1180" fill={calmMode ? "#FFF4DF" : "#FFEFE2"} />
        {/* Pola ubin dapur */}
        <pattern id="tiles" width="90" height="90" patternUnits="userSpaceOnUse">
          <rect width="90" height="90" fill="none" stroke="rgba(45,36,36,0.06)" strokeWidth="2" />
        </pattern>
        <rect width="1080" height="1180" fill="url(#tiles)" />
        <rect y="1180" width="1080" height="740" fill="#EBD0B3" />

        {/* Garis aksi komik saat kacau */}
        {!calmMode && (
          <g opacity={0.18 + 0.08 * Math.sin(frame * 0.4)}>
            {[0, 30, 60, 120, 150, 210, 240, 300, 330].map((deg) => (
              <line
                key={deg}
                x1="540"
                y1="960"
                x2={540 + Math.cos((deg * Math.PI) / 180) * 900}
                y2={960 + Math.sin((deg * Math.PI) / 180) * 900}
                stroke={PALETTE.chaosAmber}
                strokeWidth="12"
              />
            ))}
          </g>
        )}

        {/* Meja kabinet dapur */}
        <rect x="130" y="690" width="820" height="490" rx="22" fill="#F4D7B6" stroke="#2D2424" strokeWidth="7" />
        <rect x="110" y="660" width="860" height="52" rx="14" fill={PALETTE.wood} stroke="#2D2424" strokeWidth="7" />

        {/* Laci kiri (terkunci) */}
        <rect x="170" y="750" width="230" height="150" rx="14" fill="#FFF8EE" stroke="#2D2424" strokeWidth="6" />
        <text x="285" y="845" textAnchor="middle" fontSize="54">🔒</text>

        {/* Laci kanan (terkunci) */}
        <rect x="680" y="750" width="230" height="150" rx="14" fill="#FFF8EE" stroke="#2D2424" strokeWidth="6" />
        <text x="795" y="845" textAnchor="middle" fontSize="54">🔒</text>

        {/* Laci TENGAH — yang belum dikunci! */}
        <rect x="425" y="750" width="230" height="150" rx="14" fill="#3B2B23" stroke="#2D2424" strokeWidth="6" />
        <g transform={`translate(0, ${drawerSlide})`}>
          <rect x="425" y="750" width="230" height="150" rx="14" fill="#FFD166" stroke="#2D2424" strokeWidth="7" />
          <rect x="505" y="812" width="70" height="18" rx="9" fill="#2D2424" />
        </g>
      </svg>

      {/* Barang dapur berhamburan keluar */}
      {items.map((it, idx) => {
        const local = frame - (spillStartFrame + it.delay);
        if (local < 0) return null;
        const p = spring({ frame: local, fps, config: { damping: 10, stiffness: 120 } });
        const arcY = Math.sin(Math.min(1, p) * Math.PI) * -170;
        const x = it.x0 + it.dx * p;
        const y = it.y0 + it.dy * p + arcY;
        const rot = it.rot * p;
        const scale = lerp(local, [0, 8], [0.2, 1]);
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: x,
              top: y,
              fontSize: 92,
              transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`,
              filter: "drop-shadow(0 10px 12px rgba(0,0,0,0.22))",
              zIndex: 30,
            }}
          >
            {it.label}
          </div>
        );
      })}
    </div>
  );
};
