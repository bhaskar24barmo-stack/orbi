# 05. Voice, Subtitles and Mascot Speech

## What you were given
`assets/audio/take-1.mp3`, `take-2.mp3`, `take-3.mp3`: three complete continuous narrations (about 143 s, 142 s, 134 s).
They were originally named AUD-20261221-WA0014/15/16. They are alternative takes of the narration, so only ONE is used.
The owner chooses the final take (and states its language: English or Hindi). Until chosen, use take-1 so work can continue.

## Pipeline (agent must implement)
1. Pick the script that matches the chosen take: `voice/script-en.txt` or `voice/script-hi.txt`
   (lines grouped by `# chapter:` = one per world).
2. Generate cues: `python3 tools/make_cues.py assets/audio/take-N.mp3 voice/script-XX.txt out/cues.json`.
   This gives ESTIMATED line timings. Refine with speech alignment (whisper word timestamps) so each line start is
   accurate to about 0.1 s, write the refined values back to cues.json, then listen to every chapter boundary and
   adjust by ear. Chapter cut points must fall in a pause between sentences, never mid-word.
3. Cut chapters: `python3 tools/split_audio.py assets/audio/take-N.mp3 out/cues.json public/audio`
   gives `chapter-portal|learning|lab|projects|tools|future.mp3` and `narration.cues.json` (needs ffmpeg).
4. `VoiceController` loads the chapter for the active world and plays it. Subtitles read from narration.cues.json
   (line text + start/end relative to the chapter).

## Behaviour
- Audio starts only after the user clicks "Enter the universe" (browser autoplay rule; on iOS unlock inside the tap).
- Scroll controls WHICH chapter is active; audio plays in real time (it does not scrub with scroll speed).
  Entering a world starts its chapter with a 300 ms crossfade from the previous one. If the user scrolls on before the
  chapter finishes, fade it out over 400 ms and start the next. If they scroll back, restart that chapter from its top.
- For the six planets in the Learning Galaxy, the chapter's per-planet lines are shown as subtitles when the camera is
  at that planet (use cue index to planet index, so a fast scroller still sees the right label).
- Controls: Pause/Resume (also pauses Orbi's speak animation), Sound on/off, Subtitles on/off (default ON), Replay chapter.
- Pause/Resume must freeze audio, subtitles and auto idle drift but still allow manual scroll.
- Lip-sync: connect the audio element to a WebAudio AnalyserNode; map smoothed RMS amplitude to the `jawOpen` morph
  (and a small head bob). When not speaking, jawOpen = 0 and the clip returns to idle.
- Mascot cues: chapter start = `wave` (portal) or `speak`; lines naming a planet/station/project = `point` at it;
  chapter end of the whole journey = `thumbsup`.
- Optional extra reaction sounds (hover "ooh") are NOT included in the supplied files. Add silent visual reactions only,
  unless the owner provides reaction clips later (file names react-hover/click/pause/resume).
- Replaceable system: chapters, cues and file names live in data; swapping to a new voice or language means replacing the
  MP3s and cues.json. Support a language switch (EN / HI) if both languages are provided: `/audio/en/` and `/audio/hi/`.

## Security
No ElevenLabs/TTS key anywhere in client code or repo. All audio is static.

## Accessibility
Subtitles are real DOM text (selectable, high contrast, max 2 lines). Transcript available in the menu.
