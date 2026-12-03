"""Generate semua audio Episode 1 (Suara AI Ayah, Ibu, celoteh/tawa Anak, Musik 2-mood, dan SFX).
Jalan otomatis di GitHub Actions sebelum `remotion render` — 100% gratis, tanpa API key.
"""
import asyncio
import math
import random
import struct
import wave
from pathlib import Path
import edge_tts

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "audio"
OUT_DIR.mkdir(parents=True, exist_ok=True)

SR = 44100

VOICE_LINES = [
    # (filename, voice, rate, pitch, text)
    ("s1_narator.mp3", "id-ID-ArdiNeural", "+8%", "+0Hz", "Ekspektasi: main tenang tiga puluh menit."),
    ("s2_ibu.mp3", "id-ID-GadisNeural", "+6%", "+2Hz", "Akhirnya bisa duduk sebentar sambil ngopi."),
    ("s2_anak_babble.mp3", "id-ID-GadisNeural", "+22%", "+55Hz", "Ba ba ba! Hihihi! Ma ma!"),
    ("s3_narator.mp3", "id-ID-ArdiNeural", "+10%", "+0Hz", "Realita: tiga detik kemudian!"),
    ("s3_ibu.mp3", "id-ID-GadisNeural", "+12%", "+8Hz", "Eh, eh! Mau ke mana, Dek?! Jangan ke dapur!"),
    ("s3_anak_giggle.mp3", "id-ID-GadisNeural", "+25%", "+60Hz", "Hihihi! Aaah! Da da da!"),
    ("s4_ayah.mp3", "id-ID-ArdiNeural", "+8%", "+2Hz", "Yah, itu laci terakhir yang belum sempat dikunci!"),
    ("s4_ibu.mp3", "id-ID-GadisNeural", "+10%", "+4Hz", "Baru juga dua detik ditinggal ngopi, Yah!"),
    ("s4_anak_laugh.mp3", "id-ID-GadisNeural", "+24%", "+58Hz", "Hahaha! Hihihi! Ba ba ba!"),
    ("s5_narator.mp3", "id-ID-ArdiNeural", "+2%", "-2Hz", "Kita kalah... tapi bahagia."),
    ("s5_anak_laugh.mp3", "id-ID-GadisNeural", "+20%", "+62Hz", "Hihihihi! Mama! Papa!"),
]


async def generate_voices():
    for fname, voice, rate, pitch, text in VOICE_LINES:
        dest = OUT_DIR / fname
        if dest.exists() and dest.stat().st_size > 1000:
            print(f"Cached voice: {dest.name}")
            continue
        for attempt in range(1, 5):
            try:
                comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
                await comm.save(str(dest))
                print(f"Generated voice: {dest.name}")
                await asyncio.sleep(0.4)
                break
            except Exception as err:
                print(f"Retry {attempt}/4 for {fname}: {err}")
                if attempt == 4:
                    raise
                await asyncio.sleep(1.5 * attempt)


def write_wav(path: Path, samples: list[float]):
    with wave.open(str(path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        buf = bytearray()
        for s in samples:
            val = max(-1.0, min(1.0, s))
            buf += struct.pack("<h", int(val * 32767))
        wf.writeframes(buf)
    print(f"Generated wav: {path.name}")


def gen_bgm_ep01(duration_sec: float = 55.0):
    """Musik 2-mood: 0-15s piano lembut, 15-45s komedi pizzicato ceria, 45-55s piano hangat."""
    n = int(SR * duration_sec)
    out = [0.0] * n

    # Nada piano lembut (C4, E4, G4, A4, F4, D4, B3)
    chords_calm = [
        [261.63, 329.63, 392.00],  # C
        [196.00, 246.94, 293.66],  # G
        [220.00, 261.63, 329.63],  # Am
        [174.61, 220.00, 261.63],  # F
    ]
    # Melodi komedi pizzicato (staccato ceria)
    comedy_notes = [523.25, 659.25, 587.33, 783.99, 659.25, 523.25, 440.00, 587.33]

    def add_note(start_s: float, dur_s: float, freq: float, amp: float, pluck: bool = False):
        i0 = int(start_s * SR)
        length = int(dur_s * SR)
        for k in range(length):
            idx = i0 + k
            if idx >= n:
                break
            t = k / SR
            attack = min(1.0, t / 0.012)
            decay = math.exp(-t * (10.0 if pluck else 2.2))
            env = attack * decay
            sig = math.sin(2 * math.pi * freq * t) + 0.25 * math.sin(4 * math.pi * freq * t)
            if pluck:
                sig += 0.12 * math.sin(6 * math.pi * freq * t)
            out[idx] += sig * amp * env

    # Bagian 1: 0-15s Piano Lembut
    for beat in range(15):
        chord = chords_calm[(beat // 2) % len(chords_calm)]
        for j, f in enumerate(chord):
            add_note(beat + j * 0.14, 1.3, f, 0.16, pluck=False)

    # Bagian 2: 15-45s Komedi Pizzicato Cepat
    t = 15.2
    step = 0
    while t < 44.8:
        freq = comedy_notes[step % len(comedy_notes)]
        bass = 130.81 if (step // 4) % 2 == 0 else 196.00
        add_note(t, 0.22, freq, 0.22, pluck=True)
        if step % 2 == 0:
            add_note(t, 0.28, bass, 0.20, pluck=True)
        t += 0.26
        step += 1

    # Bagian 3: 45-55s Piano Hangat Penutup
    for beat in range(10):
        chord = chords_calm[(beat // 2) % len(chords_calm)]
        for j, f in enumerate(chord):
            add_note(45.0 + beat + j * 0.12, 1.6, f, 0.18, pluck=False)

    write_wav(OUT_DIR / "bgm_ep01.wav", out)


def gen_sfx():
    # 1. Pop lembut
    n = int(SR * 0.18)
    pop = [
        math.sin(2 * math.pi * (320 + 680 * (i / n)) * (i / SR)) * math.exp(-(i / SR) * 26) * 0.7
        for i in range(n)
    ]
    write_wav(OUT_DIR / "sfx_pop.wav", pop)

    # 2. Sip kopi lembut
    n = int(SR * 0.45)
    random.seed(7)
    sip = []
    for i in range(n):
        t = i / SR
        env = math.sin(math.pi * (i / n)) * 0.35
        noise = (random.random() * 2 - 1) * 0.45 + math.sin(2 * math.pi * (420 + 260 * t) * t) * 0.3
        sip.append(noise * env)
    write_wav(OUT_DIR / "sfx_sip.wav", sip)

    # 3. Record scratch komedi
    n = int(SR * 0.42)
    scratch = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 1400 * math.exp(-t * 4.5) + 180 * math.sin(t * 45)
        phase += 2 * math.pi * max(90, freq) / SR
        env = (1 - i / n) * 0.75
        scratch.append((math.sin(phase) + 0.3 * math.sin(2.5 * phase)) * env)
    write_wav(OUT_DIR / "sfx_scratch.wav", scratch)

    # 4. Boing lucu
    n = int(SR * 0.55)
    boing = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 190 + 280 * (1 - math.exp(-t * 8)) + 35 * math.sin(t * 36)
        phase += 2 * math.pi * freq / SR
        boing.append(math.sin(phase) * math.exp(-t * 4.5) * 0.75)
    write_wav(OUT_DIR / "sfx_boing.wav", boing)

    # 5. Clatter barang dapur jatuh
    n = int(SR * 0.85)
    clatter = [0.0] * n
    random.seed(42)
    for hit_t, base_f in [(0.0, 620), (0.12, 880), (0.24, 510), (0.38, 1040), (0.52, 740)]:
        i0 = int(hit_t * SR)
        for k in range(int(0.28 * SR)):
            idx = i0 + k
            if idx >= n:
                break
            t = k / SR
            env = math.exp(-t * 16)
            metal = (
                math.sin(2 * math.pi * base_f * t)
                + 0.6 * math.sin(2 * math.pi * base_f * 1.47 * t)
                + 0.4 * (random.random() * 2 - 1) * math.exp(-t * 40)
            )
            clatter[idx] += metal * env * 0.35
    write_wav(OUT_DIR / "sfx_clatter.wav", clatter)


if __name__ == "__main__":
    asyncio.run(generate_voices())
    gen_bgm_ep01()
    gen_sfx()
    print("All Episode 1 audio assets ready!")
