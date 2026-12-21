#!/usr/bin/env python3
"""
Pure-Python MP3 frame-level chapter splitter & cue generator (no ffmpeg required).
Splits take-1.mp3, take-2.mp3, take-3.mp3 into public/audio/take-{1,2,3}/chapter-*.mp3
and writes narration.cues.json for each take.
"""
import json
import os
import re
import sys

BITRATES_V1_L3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0]
BITRATES_V2_L3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
SAMPLE_RATES = {
    3: [44100, 48000, 32000],  # MPEG 1
    2: [22050, 24000, 16000],  # MPEG 2
    0: [11025, 12000, 8000],   # MPEG 2.5
}

def skip_id3v2(data: bytes) -> int:
    if len(data) >= 10 and data[:3] == b"ID3":
        size = (
            ((data[6] & 0x7F) << 21)
            | ((data[7] & 0x7F) << 14)
            | ((data[8] & 0x7F) << 7)
            | (data[9] & 0x7F)
        )
        return 10 + size
    return 0

def parse_mp3_frames(data: bytes):
    pos = skip_id3v2(data)
    frames = []
    t = 0.0
    n = len(data)
    while pos + 4 <= n:
        if data[pos] != 0xFF or (data[pos + 1] & 0xE0) != 0xE0:
            pos += 1
            continue
        b1, b2, b3 = data[pos + 1], data[pos + 2], data[pos + 3]
        ver = (b1 >> 3) & 0x03
        layer = (b1 >> 1) & 0x03
        br_idx = (b2 >> 4) & 0x0F
        sr_idx = (b2 >> 2) & 0x03
        pad = (b2 >> 1) & 0x01
        if ver == 1 or layer != 1 or br_idx in (0, 15) or sr_idx == 3:
            pos += 1
            continue
        sr = SAMPLE_RATES[ver][sr_idx]
        if ver == 3:
            br = BITRATES_V1_L3[br_idx] * 1000
            samples = 1152
            frame_len = (144 * br) // sr + pad
        else:
            br = BITRATES_V2_L3[br_idx] * 1000
            samples = 576
            frame_len = (72 * br) // sr + pad
        if frame_len <= 0 or pos + frame_len > n:
            break
        dur = samples / sr
        frames.append((pos, pos + frame_len, t, t + dur))
        t += dur
        pos += frame_len
    return frames, t

def parse_script(path: str):
    chapters, cur = [], None
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            if line.startswith("# chapter:"):
                cur = {"id": line.split(":", 1)[1].strip(), "lines": []}
                chapters.append(cur)
            elif cur is not None:
                cur["lines"].append(line)
    return chapters

def build_cues(chapters, total_dur: float):
    t0 = 0.25
    t1 = max(t0 + 1.0, total_dur - 0.35)
    weights = [len(re.sub(r"\s+", "", l)) + 6 for c in chapters for l in c["lines"]]
    total_w = sum(weights)
    t = t0
    i = 0
    cues = []
    for c in chapters:
        for l in c["lines"]:
            d = (t1 - t0) * weights[i] / total_w
            cues.append({"chapter": c["id"], "text": l, "start": round(t, 2), "end": round(t + d, 2)})
            t += d
            i += 1
    bounds = []
    for c in chapters:
        cc = [x for x in cues if x["chapter"] == c["id"]]
        bounds.append({"id": c["id"], "start": cc[0]["start"], "end": cc[-1]["end"]})
    return cues, bounds

def process_take(audio_path: str, script_path: str, out_dir: str):
    with open(audio_path, "rb") as f:
        data = f.read()
    frames, total_dur = parse_mp3_frames(data)
    if not frames:
        raise RuntimeError(f"No MP3 frames parsed in {audio_path}")

    chapters = parse_script(script_path)
    cues, bounds = build_cues(chapters, total_dur)

    os.makedirs(out_dir, exist_ok=True)
    for b in bounds:
        start_t, end_t = b["start"], b["end"]
        slice_frames = [fr for fr in frames if fr[3] >= start_t and fr[2] <= end_t]
        if not slice_frames:
            slice_frames = [frames[0]]
        byte_start = slice_frames[0][0]
        byte_end = slice_frames[-1][1]
        dst = os.path.join(out_dir, f'chapter-{b["id"]}.mp3')
        with open(dst, "wb") as out_f:
            out_f.write(data[byte_start:byte_end])
        print(f"wrote {dst} ({b['start']:.2f}s -> {b['end']:.2f}s)")

    manifest = {
        "audio": os.path.basename(audio_path),
        "duration": round(total_dur, 2),
        "mode": "estimated",
        "cues": cues,
        "chapters": bounds,
    }
    manifest_path = os.path.join(out_dir, "narration.cues.json")
    with open(manifest_path, "w", encoding="utf-8") as mf:
        json.dump(manifest, mf, ensure_ascii=False, indent=2)
    print(f"wrote {manifest_path}")

def main():
    kit = os.path.join("orbi-universe-kit", "orbi-universe-kit")
    script = os.path.join(kit, "voice", "script-en.txt")
    for take in ["take-1", "take-2", "take-3"]:
        audio = os.path.join(kit, "assets", "audio", f"{take}.mp3")
        out_dir = os.path.join("public", "audio", take)
        process_take(audio, script, out_dir)

if __name__ == "__main__":
    main()
