#!/usr/bin/env python3
"""
Voice-Over Sync & Audio Ducking Script
Usage:
    python3 _Code/sync_voiceover.py <path_to_voice_recording> [output_mp4]

Cleans and normalizes Yatharth's recorded voice-over, ducks the soft ambient music
automatically whenever voice is active, and muxes into the final 1080p MP4 video.
"""

import os
import shutil
import subprocess
import sys

DURATION_SEC = 245


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: python3 _Code/sync_voiceover.py <voice_audio_file> [output_mp4]")
        sys.exit(1)

    voice_path = os.path.abspath(sys.argv[1])
    if not os.path.exists(voice_path):
        print(f"Error: Voice file not found: {voice_path}")
        sys.exit(1)

    code_dir = os.path.dirname(os.path.abspath(__file__))
    root_dir = os.path.dirname(code_dir)

    silent_video = os.path.join(code_dir, "build", "video_silent.mp4")
    fallback_video = os.path.join(root_dir, "Matrices_E25B070548_Video.mp4")
    video_in = silent_video if os.path.exists(silent_video) else fallback_video

    music_in = os.path.join(code_dir, "assets", "soft_ambient_4min.wav")
    output_mp4 = (
        os.path.abspath(sys.argv[2])
        if len(sys.argv) >= 3
        else os.path.join(root_dir, "Matrices_E25B070548_Video.mp4")
    )

    if not os.path.exists(video_in):
        print(f"Error: Video file not found: {video_in}")
        sys.exit(1)
    if not os.path.exists(music_in):
        print(f"Error: Music track not found: {music_in}")
        sys.exit(1)
    if shutil.which("ffmpeg") is None:
        print("Error: ffmpeg is not installed or not on PATH.")
        sys.exit(1)

    temp_out = output_mp4 + ".tmp.mp4"

    # 1. High-pass filter + gentle denoise + dynamic compression + -16 LUFS loudnorm on voice
    # 2. Keep soft ambient music low (~0.32) and duck via sidechaincompress while speaking
    # 3. Mix voice + ducked music together at 44.1 kHz stereo, exact 245s duration
    filter_complex = (
        f"[1:a]aresample=44100,aformat=channel_layouts=stereo,"
        f"highpass=f=85,lowpass=f=12000,afftdn=nf=-25,"
        f"acompressor=threshold=-28dB:ratio=3:attack=15:release=200:makeup=6dB,"
        f"loudnorm=I=-16:TP=-1.5:LRA=9,apad=whole_dur={DURATION_SEC}[voice_clean];"
        f"[voice_clean]asplit=2[voice_sc][voice_mix];"
        f"[2:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.32[music_low];"
        f"[music_low][voice_sc]sidechaincompress=threshold=0.02:ratio=5:attack=40:release=350[music_ducked];"
        f"[voice_mix][music_ducked]amix=inputs=2:duration=longest:normalize=0,atrim=0:{DURATION_SEC}[aout]"
    )

    cmd = [
        "ffmpeg",
        "-y",
        "-i", video_in,
        "-i", voice_path,
        "-i", music_in,
        "-filter_complex", filter_complex,
        "-map", "0:v:0",
        "-map", "[aout]",
        "-c:v", "copy",
        "-c:a", "aac",
        "-b:a", "192k",
        "-movflags", "+faststart",
        "-t", str(DURATION_SEC),
        temp_out,
    ]

    print("Syncing voice-over with soft background music...")
    res = subprocess.run(cmd, check=False)
    if res.returncode != 0:
        print("FFmpeg failed while syncing audio.")
        if os.path.exists(temp_out):
            os.remove(temp_out)
        sys.exit(res.returncode)

    os.replace(temp_out, output_mp4)
    print(f"Done! Final synced video saved to: {output_mp4}")


if __name__ == "__main__":
    main()
