import { useOrbiStore, type AudioTake } from './store';
import type { WorldId } from '../data/journey';
import chaptersData from '../data/narration.chapters.json';

interface CueItem {
  chapter: WorldId;
  text: string;
  start: number;
  end: number;
}

interface ChapterBound {
  id: WorldId;
  start: number;
  end: number;
}

interface CuesManifest {
  audio: string;
  duration: number;
  mode: string;
  cues: CueItem[];
  chapters: ChapterBound[];
}

class VoiceControllerEngine {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private dataArray: Uint8Array<ArrayBuffer> | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;

  private activeWorld: WorldId | null = null;
  private activeTake: AudioTake = 'take-1';
  private manifestCache = new Map<AudioTake, CuesManifest>();
  private rafId: number | null = null;
  private fadeTimer: number | null = null;
  private unlocked = false;

  public unlock() {
    if (this.unlocked) return;
    this.unlocked = true;

    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.crossOrigin = 'anonymous';
      this.audioEl.preload = 'auto';
    }

    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx && !this.audioCtx) {
        this.audioCtx = new Ctx();
        this.analyser = this.audioCtx.createAnalyser();
        this.analyser.fftSize = 256;
        this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);

        this.sourceNode = this.audioCtx.createMediaElementSource(this.audioEl);
        this.sourceNode.connect(this.analyser);
        this.analyser.connect(this.audioCtx.destination);
      }
      if (this.audioCtx?.state === 'suspended') {
        void this.audioCtx.resume();
      }
    } catch {
      // Fallback: audio still plays even if WebAudio analyser is restricted
    }

    this.startLoop();
    void this.loadManifest(useOrbiStore.getState().audioTake);
  }

  private async loadManifest(take: AudioTake): Promise<CuesManifest | null> {
    if (this.manifestCache.has(take)) {
      return this.manifestCache.get(take)!;
    }
    try {
      const res = await fetch(`/audio/${take}/narration.cues.json`);
      if (!res.ok) return null;
      const json = (await res.json()) as CuesManifest;
      this.manifestCache.set(take, json);
      return json;
    } catch {
      return null;
    }
  }

  public async playWorldChapter(world: WorldId, forceRestart = false) {
    const store = useOrbiStore.getState();
    if (!store.entered || !this.unlocked || !this.audioEl) return;

    const take = store.audioTake;
    if (!forceRestart && this.activeWorld === world && this.activeTake === take) {
      return;
    }

    this.activeWorld = world;
    this.activeTake = take;

    await this.loadManifest(take);
    const src = `/audio/${take}/chapter-${world}.mp3`;

    if (this.fadeTimer) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }

    // 400ms fade out if currently playing, then 300ms fade in
    if (!this.audioEl.paused && this.audioEl.currentTime > 0) {
      await this.fadeVolume(this.audioEl.volume, 0, 220);
    }

    this.audioEl.src = src;
    this.audioEl.currentTime = 0;
    this.audioEl.muted = store.muted;
    this.audioEl.volume = 0;

    if (!store.paused) {
      try {
        await this.audioEl.play();
        void this.fadeVolume(0, 1, 300);
      } catch {
        // Ignore autoplay interruption
      }
    }
  }

  private fadeVolume(from: number, to: number, durationMs: number): Promise<void> {
    return new Promise((resolve) => {
      if (!this.audioEl) {
        resolve();
        return;
      }
      const steps = 12;
      const stepTime = Math.max(10, durationMs / steps);
      let current = 0;
      const timer = window.setInterval(() => {
        current++;
        const t = Math.min(1, current / steps);
        if (this.audioEl) {
          this.audioEl.volume = Math.max(0, Math.min(1, from + (to - from) * t));
        }
        if (current >= steps) {
          window.clearInterval(timer);
          resolve();
        }
      }, stepTime);
      this.fadeTimer = timer;
    });
  }

  public syncControls() {
    if (!this.audioEl) return;
    const { paused, muted, entered } = useOrbiStore.getState();
    this.audioEl.muted = muted;

    if (!entered) return;
    if (paused && !this.audioEl.paused) {
      this.audioEl.pause();
      useOrbiStore.getState().setJawOpen(0, false);
    } else if (!paused && this.audioEl.paused && this.audioEl.src && !this.audioEl.ended) {
      void this.audioEl.play().catch(() => {});
    }
  }

  public replayChapter() {
    if (!this.activeWorld) return;
    void this.playWorldChapter(this.activeWorld, true);
  }

  private startLoop() {
    if (this.rafId !== null) return;
    const tick = () => {
      this.updateFrame();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private updateFrame() {
    const store = useOrbiStore.getState();
    if (!store.entered || !this.audioEl) return;

    // 1. Amplitude -> jawOpen lip-sync
    if (this.analyser && this.dataArray && !this.audioEl.paused && !store.paused && !store.muted) {
      this.analyser.getByteTimeDomainData(this.dataArray);
      let sum = 0;
      for (let i = 0; i < this.dataArray.length; i++) {
        const v = (this.dataArray[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / this.dataArray.length);
      const targetJaw = Math.min(1, rms * 4.5);
      const smoothed = store.jawOpen * 0.65 + targetJaw * 0.35;
      store.setJawOpen(smoothed, smoothed > 0.06);
    } else if (store.jawOpen > 0.01) {
      store.setJawOpen(0, false);
    }

    // 2. Subtitle sync
    const world = store.activeWorld;
    const manifest = this.manifestCache.get(store.audioTake);
    const chapterObj = chaptersData.find((c) => c.id === world);
    const langLines =
      store.subtitleLanguage === 'hi' ? chapterObj?.linesHi : chapterObj?.linesEn;

    if (world === 'learning' && store.activePlanetIndex >= 0 && langLines) {
      // Per-planet subtitle in Learning Galaxy (cue index 1..6 maps to planets 0..5)
      const lineIdx = Math.min(langLines.length - 1, store.activePlanetIndex + 1);
      const text = langLines[lineIdx] || '';
      if (store.currentSubtitle !== text) {
        store.setCurrentSubtitle(text);
      }
      return;
    }

    if (manifest && this.activeWorld === world) {
      const bound = manifest.chapters.find((c) => c.id === world);
      const chapterCues = manifest.cues.filter((c) => c.chapter === world);
      if (bound && chapterCues.length > 0) {
        const localTime = bound.start + (this.audioEl.currentTime || 0);
        const matchIdx = chapterCues.findIndex(
          (c) => localTime >= c.start && localTime <= c.end
        );
        if (matchIdx >= 0) {
          const text =
            (langLines && langLines[matchIdx]) || chapterCues[matchIdx].text;
          if (store.currentSubtitle !== text) {
            store.setCurrentSubtitle(text);
          }
          return;
        }
      }
    }

    // Fallback: first line of chapter while audio is starting
    if (langLines && langLines.length > 0 && !this.audioEl.paused) {
      if (store.currentSubtitle !== langLines[0]) {
        store.setCurrentSubtitle(langLines[0]);
      }
    } else if (this.audioEl.ended && store.currentSubtitle !== '') {
      store.setCurrentSubtitle('');
    }
  }
}

export const voiceController = new VoiceControllerEngine();
