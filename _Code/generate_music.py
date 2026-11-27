#!/usr/bin/env python3
"""
Procedural Soft Ambient Background Music Generator (4:00 / 240 seconds)
Generates an original, royalty-free warm felt-piano & soft pad track
for Yatharth Jaiswal's M3 Animation Video ("Matrices & Matrix Operations").

Pure Python standard library implementation (no external audio packages needed).
"""

import array
import math
import os
import wave

SAMPLE_RATE = 44100
DURATION_SEC = 245.0
TOTAL_SAMPLES = int(SAMPLE_RATE * DURATION_SEC)

# Precompute high-precision sine lookup table for fast synthesis
TABLE_SIZE = 8192
SIN_TABLE = [math.sin(2.0 * math.pi * i / TABLE_SIZE) for i in range(TABLE_SIZE)]


def fast_sin(phase: float) -> float:
    """Fast wavetable sine lookup where phase is in cycles [0..1)."""
    idx = int((phase % 1.0) * TABLE_SIZE)
    return SIN_TABLE[idx]


def midi_to_freq(midi: int) -> float:
    return 440.0 * (2.0 ** ((midi - 69) / 12.0))


def generate_ambient_track(output_path: str) -> None:
    os.makedirs(os.path.dirname(output_path), exist_ok=True)

    # 64 BPM -> 1 beat = 0.9375s, 1 bar (4 beats) = 3.75s, 64 bars = 240.0s
    beat_sec = 60.0 / 64.0
    bar_sec = 4.0 * beat_sec  # 3.75s

    # Warm, calm chord progression in C major / A minor (MIDI note numbers)
    # Each chord holds for 2 bars (7.5s) -> 8 chords = 60s, repeated 4 times = 240s
    progression = [
        # (pad_notes, arpeggio_notes)
        ([48, 55, 60, 64, 67], [60, 64, 67, 71, 74, 71, 67, 64]),  # Cmaj9
        ([45, 52, 57, 60, 64], [57, 60, 64, 67, 71, 67, 64, 60]),  # Am9
        ([41, 48, 53, 57, 60], [53, 57, 60, 64, 67, 64, 60, 57]),  # Fmaj9
        ([43, 50, 55, 59, 62], [55, 59, 62, 64, 67, 64, 62, 59]),  # G6
        ([48, 55, 60, 64, 67], [64, 67, 71, 72, 74, 72, 71, 67]),  # Cmaj9 (variation)
        ([40, 47, 52, 55, 59], [55, 59, 62, 64, 67, 64, 62, 59]),  # Em7
        ([41, 48, 53, 57, 60], [57, 60, 64, 65, 69, 65, 64, 60]),  # Fmaj9 (lift)
        ([43, 50, 55, 59, 62], [55, 59, 62, 67, 62, 59, 55, 50]),  # G6 (resolve)
    ]

    left_buf = [0.0] * TOTAL_SAMPLES
    right_buf = [0.0] * TOTAL_SAMPLES

    chord_dur = 2.0 * bar_sec  # 7.5 seconds per chord
    total_chords = int(round(DURATION_SEC / chord_dur))  # 32 chords

    print(f"Synthesizing {DURATION_SEC:.0f}s ambient track ({total_chords} chord blocks)...")

    for c_idx in range(total_chords):
        pad_notes, arp_notes = progression[c_idx % len(progression)]
        t_start = c_idx * chord_dur
        s_start = int(t_start * SAMPLE_RATE)
        s_end = min(TOTAL_SAMPLES, int((t_start + chord_dur) * SAMPLE_RATE))
        block_len = s_end - s_start

        # 1) Warm slow-breathing pad chord
        for n_i, midi in enumerate(pad_notes):
            freq = midi_to_freq(midi)
            # Subtle stereo spread across chord voices
            pan = 0.25 + 0.5 * (n_i / max(1, len(pad_notes) - 1))
            gain_l = math.cos(pan * math.pi * 0.5) * 0.055
            gain_r = math.sin(pan * math.pi * 0.5) * 0.055
            f1 = freq
            f2 = freq * 1.0018  # Gentle chorus detune
            inv_sr = 1.0 / SAMPLE_RATE

            for k in range(block_len):
                dt = k * inv_sr
                # Smooth bell-shaped envelope over the 7.5s chord block
                env = math.sin(math.pi * (k / block_len)) ** 0.75
                val = 0.65 * fast_sin(dt * f1) + 0.35 * fast_sin(dt * f2)
                # Tiny warm 2nd harmonic
                val += 0.08 * fast_sin(dt * f1 * 2.0)
                idx = s_start + k
                left_buf[idx] += val * env * gain_l
                right_buf[idx] += val * env * gain_r

        # 2) Gentle felt-piano arpeggio (8 eighth-note plucks over 2 bars = 1 per beat)
        note_step = chord_dur / len(arp_notes)  # ~0.9375s per note
        note_tail = 3.2  # seconds decay
        for a_i, midi in enumerate(arp_notes):
            # Subtle velocity variation
            vel = 0.085 if a_i % 4 == 0 else 0.060
            freq = midi_to_freq(midi)
            pan = 0.35 + 0.30 * ((a_i % 3) / 2.0)
            gain_l = math.cos(pan * math.pi * 0.5) * vel
            gain_r = math.sin(pan * math.pi * 0.5) * vel

            n_start = int((t_start + a_i * note_step) * SAMPLE_RATE)
            n_end = min(TOTAL_SAMPLES, int((t_start + a_i * note_step + note_tail) * SAMPLE_RATE))
            inv_sr = 1.0 / SAMPLE_RATE

            for idx in range(n_start, n_end):
                dt = (idx - n_start) * inv_sr
                # Felt-piano envelope: soft 18ms attack + smooth exponential decay
                attack = 1.0 - math.exp(-dt * 120.0)
                decay = math.exp(-dt * 1.65)
                env = attack * decay
                # Warm tone: fundamental + soft 2nd + faint 3rd harmonic
                tone = (
                    0.82 * fast_sin(dt * freq)
                    + 0.14 * fast_sin(dt * freq * 2.0) * math.exp(-dt * 2.5)
                    + 0.04 * fast_sin(dt * freq * 3.0) * math.exp(-dt * 4.0)
                )
                left_buf[idx] += tone * env * gain_l
                right_buf[idx] += tone * env * gain_r

    # Apply global fade-in (3.0s) and fade-out (4.5s) + gentle normalization
    fade_in_samples = int(3.0 * SAMPLE_RATE)
    fade_out_samples = int(4.5 * SAMPLE_RATE)

    peak = 1e-9
    for i in range(TOTAL_SAMPLES):
        env = 1.0
        if i < fade_in_samples:
            env = i / fade_in_samples
        elif i >= TOTAL_SAMPLES - fade_out_samples:
            env = (TOTAL_SAMPLES - i) / fade_out_samples
        left_buf[i] *= env
        right_buf[i] *= env
        peak = max(peak, abs(left_buf[i]), abs(right_buf[i]))

    # Normalize to soft background level (-16 dBFS peak -> ~0.16)
    target_peak = 0.16
    scale = (target_peak / peak) * 32767.0

    interleaved = array.array("h", [0] * (TOTAL_SAMPLES * 2))
    for i in range(TOTAL_SAMPLES):
        l_val = max(-32767, min(32767, int(left_buf[i] * scale)))
        r_val = max(-32767, min(32767, int(right_buf[i] * scale)))
        interleaved[2 * i] = l_val
        interleaved[2 * i + 1] = r_val

    with wave.open(output_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(interleaved.tobytes())

    size_mb = os.path.getsize(output_path) / (1024 * 1024)
    print(f"Saved {output_path} ({size_mb:.2f} MB, {DURATION_SEC:.1f}s)")


if __name__ == "__main__":
    out = os.path.join(
        os.path.dirname(os.path.abspath(__file__)),
        "assets",
        "soft_ambient_4min.wav",
    )
    generate_ambient_track(out)
