import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EP01_SCENES, EP01_TOTAL_FRAMES, sec } from "../theme";
import { lerp, sceneFade } from "../helpers";
import { StickerCast } from "../components/StickerCast";
import { CaptionLine, DialogueCaption } from "../components/DialogueCaption";
import { EndCard, ModeBadge, TitleCard } from "../components/Overlays";
import { KitchenChaosBg, LivingRoomBg } from "../components/RoomProps";

const CAPTIONS: CaptionLine[] = [
  { from: sec(0.8), duration: sec(3.8), speaker: "Narator", text: "Ekspektasi: main tenang 30 menit..." },
  { from: sec(5.5), duration: sec(4.2), speaker: "Ibu", text: "Akhirnya bisa duduk sebentar sambil ngopi..." },
  { from: sec(10.8), duration: sec(3.4), speaker: "Anak", text: "Ba-ba-ba! Hihihi!" },
  { from: sec(15.8), duration: sec(3.6), speaker: "Narator", text: "Realita: tiga detik kemudian..." },
  { from: sec(20.0), duration: sec(4.6), speaker: "Ibu", text: "Eh, eh! Mau ke mana, Dek?! Jangan ke dapur!" },
  { from: sec(25.2), duration: sec(3.8), speaker: "Anak", text: "Hihihi! Da-da-da!" },
  { from: sec(31.0), duration: sec(5.0), speaker: "Ayah", text: "Yah... itu laci terakhir yang belum dikunci!" },
  { from: sec(36.8), duration: sec(4.2), speaker: "Ibu", text: "Baru juga dua detik ditinggal ngopi, Yah!" },
  { from: sec(41.6), duration: sec(3.0), speaker: "Anak", text: "Hahaha! Ba-ba-ba!" },
  { from: sec(45.8), duration: sec(4.2), speaker: "Narator", text: "Kita kalah... tapi bahagia." },
];

const VOICE_CLIPS: { file: string; from: number; volume?: number }[] = [
  { file: "audio/s1_narator.mp3", from: sec(0.8), volume: 1.0 },
  { file: "audio/s2_ibu.mp3", from: sec(5.5), volume: 1.0 },
  { file: "audio/s2_anak_babble.mp3", from: sec(10.8), volume: 0.95 },
  { file: "audio/s3_narator.mp3", from: sec(15.8), volume: 1.0 },
  { file: "audio/s3_ibu.mp3", from: sec(20.0), volume: 1.0 },
  { file: "audio/s3_anak_giggle.mp3", from: sec(25.2), volume: 0.95 },
  { file: "audio/s4_ayah.mp3", from: sec(31.0), volume: 1.0 },
  { file: "audio/s4_ibu.mp3", from: sec(36.8), volume: 1.0 },
  { file: "audio/s4_anak_laugh.mp3", from: sec(41.6), volume: 0.95 },
  { file: "audio/s5_narator.mp3", from: sec(45.8), volume: 1.0 },
  { file: "audio/s5_anak_laugh.mp3", from: sec(50.0), volume: 0.9 },
];

const SFX_CLIPS: { file: string; from: number; volume: number }[] = [
  { file: "audio/sfx_pop.wav", from: sec(0.1), volume: 0.35 },
  { file: "audio/sfx_sip.wav", from: sec(9.8), volume: 0.45 },
  { file: "audio/sfx_scratch.wav", from: sec(15.0), volume: 0.55 },
  { file: "audio/sfx_boing.wav", from: sec(16.6), volume: 0.45 },
  { file: "audio/sfx_clatter.wav", from: sec(30.8), volume: 0.55 },
  { file: "audio/sfx_clatter.wav", from: sec(32.5), volume: 0.45 },
  { file: "audio/sfx_pop.wav", from: sec(51.8), volume: 0.4 },
];

/** Scene 1 (0-5s): Playmat rapi, Anak duduk manis. */
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = lerp(frame, [0, EP01_SCENES.s1.duration], [1, 1.05]);
  return (
    <AbsoluteFill
      style={{
        opacity: sceneFade(frame, EP01_SCENES.s1.duration, 6),
        transform: `scale(${zoom})`,
      }}
    >
      <LivingRoomBg />
      <StickerCast role="anak" x={340} y={880} width={390} mood="happy" bubble="✨ Anteng!" />
    </AbsoluteFill>
  );
};

/** Scene 2 (5-15s): Ibu santai ngopi, Anak asyik main balok & babbling. */
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const globalFrame = EP01_SCENES.s2.from + frame;
  const ibuTalk = globalFrame >= sec(5.5) && globalFrame < sec(9.7);
  const anakTalk = globalFrame >= sec(10.8) && globalFrame < sec(14.2);

  return (
    <AbsoluteFill style={{ opacity: sceneFade(frame, EP01_SCENES.s2.duration, 6) }}>
      <LivingRoomBg showCoffee />
      <StickerCast
        role="ibu"
        x={555}
        y={695}
        width={380}
        mood={ibuTalk ? "talk" : "idle"}
        speaking={ibuTalk}
        dimmed={anakTalk}
        bubble={globalFrame >= sec(9.6) && globalFrame < sec(11.0) ? "☕ Ahhh..." : undefined}
      />
      <StickerCast
        role="anak"
        x={120}
        y={920}
        width={370}
        mood={anakTalk ? "happy" : "idle"}
        speaking={anakTalk}
        dimmed={ibuTalk}
        bubble={anakTalk ? "Ba-ba-ba! 🎵" : undefined}
      />
    </AbsoluteFill>
  );
};

/** Scene 3 (15-30s): PLOT TWIST! Anak meluncur cepat ke laci dapur, Ibu kaget. */
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const globalFrame = EP01_SCENES.s3.from + frame;

  // Efek getar kamera pas record scratch (detik 15.0-15.6)
  const shakeX = frame < 18 ? Math.sin(frame * 2.5) * 18 : 0;
  const shakeY = frame < 18 ? Math.cos(frame * 2.1) * 12 : 0;

  // Anak meluncur dari kiri menuju laci tengah
  const anakX = lerp(frame, [20, 170], [40, 390]);
  const anakY = lerp(frame, [20, 170], [1040, 885]);
  const ibuTalk = globalFrame >= sec(20.0) && globalFrame < sec(24.6);
  const anakTalk = globalFrame >= sec(25.2) && globalFrame < sec(29.0);

  return (
    <AbsoluteFill
      style={{
        opacity: sceneFade(frame, EP01_SCENES.s3.duration, 6),
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      <KitchenChaosBg drawerOpenProgress={lerp(frame, [160, 220], [0, 0.25])} />
      <StickerCast
        role="ibu"
        x={560}
        y={640}
        width={370}
        mood="shock"
        speaking={ibuTalk}
        dimmed={anakTalk}
        enterDelay={18}
        bubble={frame > 25 ? "😱 EH! JANGAN!" : undefined}
      />
      <StickerCast
        role="anak"
        x={anakX}
        y={anakY}
        width={340}
        mood="dash"
        speaking={anakTalk}
        bubble={anakTalk ? "Hihihi! 💨" : "🎯 Laci!"}
      />
    </AbsoluteFill>
  );
};

/** Scene 4 (30-45s): Laci dapur terbuka lebar, isi berhamburan! Ayah & Ibu panik. */
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = EP01_SCENES.s4.from + frame;

  const drawerOpen = spring({ frame, fps, config: { damping: 10, stiffness: 120 } });
  const ayahTalk = globalFrame >= sec(31.0) && globalFrame < sec(36.0);
  const ibuTalk = globalFrame >= sec(36.8) && globalFrame < sec(41.0);
  const anakTalk = globalFrame >= sec(41.6) && globalFrame < sec(44.6);

  return (
    <AbsoluteFill style={{ opacity: sceneFade(frame, EP01_SCENES.s4.duration, 6) }}>
      <KitchenChaosBg drawerOpenProgress={drawerOpen} spillStartFrame={18} />
      <StickerCast
        role="ayah"
        x={45}
        y={645}
        width={345}
        mood={ayahTalk ? "shock" : "sigh"}
        speaking={ayahTalk}
        dimmed={ibuTalk || anakTalk}
        bubble={ayahTalk ? "😅 Lupa dikunci!" : undefined}
      />
      <StickerCast
        role="ibu"
        x={645}
        y={655}
        width={345}
        mood={ibuTalk ? "shock" : "sigh"}
        speaking={ibuTalk}
        dimmed={ayahTalk || anakTalk}
        enterDelay={10}
        bubble={ibuTalk ? "☕ Baru 2 detik!" : undefined}
      />
      <StickerCast
        role="anak"
        x={355}
        y={920}
        width={345}
        mood="happy"
        speaking={anakTalk}
        zIndex={40}
        bubble={anakTalk ? "Hahaha! 🎉" : "✨ Harta karun!"}
      />
    </AbsoluteFill>
  );
};

/** Scene 5 (45-55s): Ayah & Ibu pasrah tapi hangat, Anak tertawa ceria + End Card. */
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const globalFrame = EP01_SCENES.s5.from + frame;
  const anakLaugh = globalFrame >= sec(50.0);

  return (
    <AbsoluteFill style={{ opacity: Math.min(1, lerp(frame, [0, 8], [0, 1])) }}>
      <KitchenChaosBg drawerOpenProgress={1} spillStartFrame={-999} calmMode />
      <StickerCast
        role="ayah"
        x={75}
        y={685}
        width={365}
        mood="sigh"
        bubble="💛 Pasrah..."
      />
      <StickerCast
        role="ibu"
        x={600}
        y={690}
        width={365}
        mood="sigh"
        bubble="💛 Gemes!"
      />
      <StickerCast
        role="anak"
        x={345}
        y={935}
        width={370}
        mood="happy"
        speaking={anakLaugh}
        zIndex={40}
        bubble="Hihihi! 💛"
      />
    </AbsoluteFill>
  );
};

export const Ep01MainTenang: React.FC = () => {
  const frame = useCurrentFrame();
  const isChaos = frame >= EP01_SCENES.s3.from && frame < EP01_SCENES.s5.from;
  const isWarmEnd = frame >= EP01_SCENES.s5.from;

  // Auto-ducking volume musik background: mengecil saat ada yang bicara, fade-out 1 detik di akhir
  const bgmVolume = (f: number) => {
    const endFade = lerp(f, [EP01_TOTAL_FRAMES - 30, EP01_TOTAL_FRAMES], [1, 0]);
    const isSpeaking = CAPTIONS.some((c) => f >= c.from && f < c.from + c.duration);
    return (isSpeaking ? 0.13 : 0.25) * endFade;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFF8EE" }}>
      {/* Musik latar 2 mood (lembut -> komedi -> hangat) */}
      <Audio src={staticFile("audio/bgm_ep01.wav")} volume={bgmVolume} />

      {/* Suara dialog Ayah, Ibu, Narator, dan celoteh/tawa Anak */}
      {VOICE_CLIPS.map((v) => (
        <Sequence key={v.file} from={v.from}>
          <Audio src={staticFile(v.file)} volume={v.volume ?? 1} />
        </Sequence>
      ))}

      {/* Efek suara komedi */}
      {SFX_CLIPS.map((s, idx) => (
        <Sequence key={`${s.file}-${idx}`} from={s.from}>
          <Audio src={staticFile(s.file)} volume={s.volume} />
        </Sequence>
      ))}

      {/* 5 Scene Utama */}
      <Sequence from={EP01_SCENES.s1.from} durationInFrames={EP01_SCENES.s1.duration}>
        <Scene1 />
      </Sequence>
      <Sequence from={EP01_SCENES.s2.from} durationInFrames={EP01_SCENES.s2.duration}>
        <Scene2 />
      </Sequence>
      <Sequence from={EP01_SCENES.s3.from} durationInFrames={EP01_SCENES.s3.duration}>
        <Scene3 />
      </Sequence>
      <Sequence from={EP01_SCENES.s4.from} durationInFrames={EP01_SCENES.s4.duration}>
        <Scene4 />
      </Sequence>
      <Sequence from={EP01_SCENES.s5.from} durationInFrames={EP01_SCENES.s5.duration}>
        <Scene5 />
      </Sequence>

      {/* Overlay Title Card, Mode Badge, Caption Dialog, dan End Card */}
      <TitleCard title="Main Tenang vs Realita" />
      <ModeBadge isChaos={isChaos} isWarmEnd={isWarmEnd} />
      <DialogueCaption lines={CAPTIONS} />

      <Sequence from={sec(51.8)} durationInFrames={sec(3.2)}>
        <EndCard nextEpisode="Bodyguard Level Dewa" />
      </Sequence>
    </AbsoluteFill>
  );
};
