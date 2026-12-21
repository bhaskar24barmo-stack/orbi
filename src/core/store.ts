import { create } from 'zustand';
import type { WorldId } from '../data/journey';
import type { LearningPath } from '../data/learningPaths';
import type { CreationStation } from '../data/creationStations';
import type { ProjectShowcase } from '../data/projects';
import type { ToolDestination } from '../data/tools';

export type QualityTier = 'high' | 'mid' | 'lite';
export type OrbiClip = 'idle' | 'float' | 'walk' | 'point' | 'speak' | 'react' | 'thumbsup' | 'wave';
export type AudioTake = 'take-1' | 'take-2' | 'take-3';
export type SubtitleLanguage = 'en' | 'hi';

export type ActiveModal =
  | { type: 'lesson'; path: LearningPath; initialLessonId?: string }
  | { type: 'station'; station: CreationStation }
  | { type: 'project'; project: ProjectShowcase }
  | { type: 'tool'; tool: ToolDestination }
  | null;

interface OrbiState {
  // Boot & experience lifecycle
  assetsLoaded: boolean;
  loadProgress: number;
  entered: boolean;
  portalOpening: boolean;
  inLandingMode: boolean;

  // Master scroll & world state
  progress: number;
  activeWorld: WorldId;
  activePlanetIndex: number;
  idleSeconds: number;

  // Audio & subtitles
  paused: boolean;
  muted: boolean;
  subtitlesOn: boolean;
  audioTake: AudioTake;
  subtitleLanguage: SubtitleLanguage;
  currentSubtitle: string;
  jawOpen: number;
  isSpeaking: boolean;

  // Mascot & interactions
  orbiClip: OrbiClip;
  orbiTarget: [number, number, number] | null;
  hoveredLabel: string | null;
  cursorInteractive: boolean;

  // UI overlays & accessibility
  activeModal: ActiveModal;
  menuOpen: boolean;
  qualityTier: QualityTier;
  reducedMotion: boolean;
  webglSupported: boolean;
  savedScrollProgress: number | null;

  // Actions
  setLoadProgress: (v: number) => void;
  setAssetsLoaded: (v: boolean) => void;
  enterUniverse: () => void;
  setPortalOpening: (v: boolean) => void;
  setInLandingMode: (v: boolean) => void;
  setProgress: (p: number) => void;
  setActiveWorld: (w: WorldId) => void;
  setActivePlanetIndex: (i: number) => void;
  setIdleSeconds: (s: number) => void;
  togglePaused: () => void;
  setPaused: (v: boolean) => void;
  toggleMuted: () => void;
  toggleSubtitles: () => void;
  setAudioTake: (take: AudioTake) => void;
  setSubtitleLanguage: (lang: SubtitleLanguage) => void;
  setCurrentSubtitle: (text: string) => void;
  setJawOpen: (v: number, speaking?: boolean) => void;
  setOrbiClip: (clip: OrbiClip) => void;
  setOrbiTarget: (target: [number, number, number] | null) => void;
  setHoveredLabel: (label: string | null, interactive?: boolean) => void;
  openModal: (modal: ActiveModal) => void;
  closeModal: () => void;
  setMenuOpen: (v: boolean) => void;
  setQualityTier: (tier: QualityTier) => void;
  setReducedMotion: (v: boolean) => void;
  setWebglSupported: (v: boolean) => void;
}

export const useOrbiStore = create<OrbiState>((set, get) => ({
  assetsLoaded: false,
  loadProgress: 0,
  entered: false,
  portalOpening: false,
  inLandingMode: false,

  progress: 0,
  activeWorld: 'portal',
  activePlanetIndex: -1,
  idleSeconds: 0,

  paused: false,
  muted: false,
  subtitlesOn: true,
  audioTake: 'take-1',
  subtitleLanguage: 'en',
  currentSubtitle: '',
  jawOpen: 0,
  isSpeaking: false,

  orbiClip: 'idle',
  orbiTarget: null,
  hoveredLabel: null,
  cursorInteractive: false,

  activeModal: null,
  menuOpen: false,
  qualityTier: 'high',
  reducedMotion: false,
  webglSupported: true,
  savedScrollProgress: null,

  setLoadProgress: (loadProgress) => set({ loadProgress }),
  setAssetsLoaded: (assetsLoaded) => set({ assetsLoaded }),
  enterUniverse: () => set({ entered: true, portalOpening: true }),
  setPortalOpening: (portalOpening) => set({ portalOpening }),
  setInLandingMode: (inLandingMode) => set({ inLandingMode }),
  setProgress: (progress) => set({ progress }),
  setActiveWorld: (activeWorld) => set({ activeWorld }),
  setActivePlanetIndex: (activePlanetIndex) => set({ activePlanetIndex }),
  setIdleSeconds: (idleSeconds) => set({ idleSeconds }),
  togglePaused: () => set((s) => ({ paused: !s.paused })),
  setPaused: (paused) => set({ paused }),
  toggleMuted: () => set((s) => ({ muted: !s.muted })),
  toggleSubtitles: () => set((s) => ({ subtitlesOn: !s.subtitlesOn })),
  setAudioTake: (audioTake) => set({ audioTake }),
  setSubtitleLanguage: (subtitleLanguage) => set({ subtitleLanguage }),
  setCurrentSubtitle: (currentSubtitle) => set({ currentSubtitle }),
  setJawOpen: (jawOpen, speaking) =>
    set({ jawOpen, isSpeaking: speaking ?? jawOpen > 0.05 }),
  setOrbiClip: (orbiClip) => set({ orbiClip }),
  setOrbiTarget: (orbiTarget) => set({ orbiTarget }),
  setHoveredLabel: (hoveredLabel, interactive = false) =>
    set({ hoveredLabel, cursorInteractive: interactive }),
  openModal: (activeModal) =>
    set({
      activeModal,
      savedScrollProgress: get().progress,
    }),
  closeModal: () =>
    set({
      activeModal: null,
      savedScrollProgress: null,
    }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
}));
