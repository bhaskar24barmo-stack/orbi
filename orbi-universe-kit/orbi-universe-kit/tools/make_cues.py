#!/usr/bin/env python3
"""
Build subtitle cues + chapter boundaries for one narration take.

Usage:
  python3 tools/make_cues.py assets/audio/take-1.mp3 voice/script-en.txt out/cues.json

Default mode ESTIMATES timing by distributing the audio duration over the script lines in proportion to
their length (after trimming leading/trailing silence). Estimates drift by a second or two.
Estimated timings are only a starting point. For exact sync, have the agent run speech alignment
(for example openai-whisper word timestamps, pip install openai-whisper) and overwrite the start/end values
in cues.json, then listen and nudge chapter starts by ear before running split_audio.py.
"""
import json, subprocess, sys, re, os

def duration(path):
    out = subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",path])
    return float(out.strip())

def speech_bounds(path, total):
    """Trim leading/trailing silence using ffmpeg silencedetect."""
    p = subprocess.run(["ffmpeg","-i",path,"-af","silencedetect=noise=-38dB:d=0.35","-f","null","-"],
                       capture_output=True, text=True)
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", p.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", p.stderr)]
    start = ends[0] if starts and starts[0] < 0.05 and ends else 0.0
    end = starts[-1] if starts and starts[-1] > total - 1.5 else total
    return start, end

def parse_script(path):
    chapters, cur = [], None
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if not line: continue
        if line.startswith("# chapter:"):
            cur = {"id": line.split(":",1)[1].strip(), "lines": []}
            chapters.append(cur)
        elif cur is not None:
            cur["lines"].append(line)
    return chapters

def estimate(chapters, t0, t1):
    weights = []
    for c in chapters:
        for l in c["lines"]:
            weights.append(len(re.sub(r"\s+","",l)) + 6)   # +6 ~ natural pause between lines
    total_w = sum(weights); t = t0; i = 0; cues = []
    for c in chapters:
        for l in c["lines"]:
            d = (t1 - t0) * weights[i] / total_w
            cues.append({"chapter": c["id"], "text": l, "start": round(t,2), "end": round(t+d,2)})
            t += d; i += 1
    return cues

def main():
    if len(sys.argv) < 4: print(__doc__); sys.exit(1)
    audio, script, out = sys.argv[1:4]
    total = duration(audio); t0, t1 = speech_bounds(audio, total)
    chapters = parse_script(script)
    cues = estimate(chapters, t0, t1); mode = "estimated"
    result = {"audio": os.path.basename(audio), "duration": round(total,2), "mode": mode, "cues": cues, "chapters": []}
    for c in chapters:
        cc = [x for x in cues if x["chapter"] == c["id"]]
        result["chapters"].append({"id": c["id"], "start": cc[0]["start"], "end": cc[-1]["end"]})
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    json.dump(result, open(out,"w",encoding="utf-8"), ensure_ascii=False, indent=2)
    print("wrote", out, "mode:", mode)
    for c in result["chapters"]: print(f'  {c["id"]:9s} {c["start"]:7.2f} -> {c["end"]:7.2f}')
main()
