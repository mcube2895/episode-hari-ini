export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);

// Episode 1: "Main Tenang vs Realita" (55 detik = 1650 frames)
export const EP01_SCENES = {
  s1: { from: sec(0), duration: sec(5) },    // 0-5s: Ekspektasi playmat rapi
  s2: { from: sec(5), duration: sec(10) },   // 5-15s: Ibu santai ngopi, Anak main balok
  s3: { from: sec(15), duration: sec(15) },  // 15-30s: Realita! Anak melesat ke laci dapur
  s4: { from: sec(30), duration: sec(15) },  // 30-45s: Laci dapur dibongkar habis
  s5: { from: sec(45), duration: sec(10) },  // 45-55s: Pasrah tapi bahagia + End Card
};

export const EP01_TOTAL_FRAMES = sec(55);

export const FONT =
  "'Nunito', 'Poppins', 'Quicksand', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

export type Speaker = "Ayah" | "Ibu" | "Narator" | "Anak";

export const SPEAKER_COLORS: Record<Speaker, string> = {
  Ayah: "#2E86DE",
  Ibu: "#E84393",
  Narator: "#FFFFFF",
  Anak: "#F9A825",
};

export const PALETTE = {
  creamBg: "#FFF8EE",
  warmPeach: "#FFE8D6",
  softMint: "#E2F5EA",
  chaosBg: "#FFF1E6",
  chaosRed: "#FF5252",
  chaosAmber: "#FFB300",
  warmSunset: "#FFF3D9",
  ink: "#2D2424",
  wood: "#C98A55",
  woodDark: "#9E6334",
};
