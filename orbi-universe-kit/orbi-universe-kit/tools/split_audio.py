#!/usr/bin/env python3
"""
Cut one narration take into per-world chapter MP3s using cues.json from make_cues.py.
Usage: python3 tools/split_audio.py assets/audio/take-1.mp3 out/cues.json public/audio
Writes public/audio/chapter-portal.mp3 ... chapter-future.mp3 (+ copies cues.json as narration.cues.json).
Needs ffmpeg. Adds a 120 ms fade in/out so chapters start and stop cleanly when scroll pauses them.
"""
import json, subprocess, sys, os, shutil
audio, cues, outdir = sys.argv[1:4]
data = json.load(open(cues, encoding="utf-8")); os.makedirs(outdir, exist_ok=True)
for c in data["chapters"]:
    dur = c["end"] - c["start"]
    dst = os.path.join(outdir, f'chapter-{c["id"]}.mp3')
    subprocess.check_call(["ffmpeg","-y","-v","error","-ss",str(max(0,c["start"]-0.08)),"-t",str(dur+0.16),"-i",audio,
        "-af",f"afade=t=in:d=0.12,afade=t=out:st={max(0,dur-0.04):.2f}:d=0.12","-b:a","128k",dst])
    print("wrote", dst)
shutil.copy(cues, os.path.join(outdir, "narration.cues.json"))
