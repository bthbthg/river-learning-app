// RIVER Lyria Music Service - Backward-compatible Bridge to unified MusicService
import {
  musicService,
  SoundAsset,
  RIVER_SOUND_LIBRARY,
  MusicPlayerState as UnifiedState,
} from './MusicService';

export type MusicContext = 'Focus' | 'Study' | 'Discovery' | 'Reflection' | 'Completion';

export interface MusicTrack {
  trackId: string;
  title: string;
  context: MusicContext;
  description: string;
  instrumentation: string;
  duration: string;
  durationSeconds: number;
  provider: 'lyria' | 'ambient-synth';
  model: 'lyria-3-pro-preview' | 'lyria-3-clip-preview';
  promptVersion: string;
  moodDescriptor: string;
  sensoryLevel: 'ultra-calm' | 'gentle' | 'curious';
  createdAt: string;
  chords: number[][];
  baseWave: OscillatorType;
  filterCutoff: number;
  tempoBpm: number;
}

export interface MusicPlayerState {
  enabled: boolean;
  isPlaying: boolean;
  activeTrack: MusicTrack | null;
  activeContext: MusicContext;
  musicVolume: number;
  effectsVolume: number;
  voiceVolume: number;
  muted: boolean;
  reducedSensory: boolean;
  autoContextEnabled: boolean;
  isDucked: boolean;
}

// Convert SoundAsset to legacy MusicTrack
function assetToTrack(asset: SoundAsset): MusicTrack {
  let ctx: MusicContext = 'Study';
  if (asset.family === 'nature') ctx = 'Reflection';
  else if (asset.id.includes('late-afternoon') || asset.id.includes('quiet-desk')) ctx = 'Focus';
  else if (asset.id.includes('after-school') || asset.id.includes('night-bus')) ctx = 'Study';
  else if (asset.family === 'hybrid') ctx = 'Discovery';
  else if (asset.family === 'completion') ctx = 'Completion';

  return {
    trackId: asset.id,
    title: asset.title,
    context: ctx,
    description: asset.description,
    instrumentation: asset.instrumentation,
    duration: asset.duration,
    durationSeconds: asset.durationSeconds,
    provider: 'lyria',
    model: 'lyria-3-pro-preview',
    promptVersion: asset.promptVersion,
    moodDescriptor: asset.moodDescriptor,
    sensoryLevel: asset.sensoryLevel,
    createdAt: '2026-08-28',
    chords: asset.chords,
    baseWave: asset.baseWave,
    filterCutoff: asset.filterCutoff,
    tempoBpm: asset.tempoBpm,
  };
}

export const LYRIA_MUSIC_LIBRARY: MusicTrack[] = RIVER_SOUND_LIBRARY.map(assetToTrack);

export const LYRIA_MUSIC_PRESETS: Record<MusicContext, MusicTrack> = {
  Focus: LYRIA_MUSIC_LIBRARY[0],
  Study: LYRIA_MUSIC_LIBRARY[1],
  Discovery: LYRIA_MUSIC_LIBRARY[10],
  Reflection: LYRIA_MUSIC_LIBRARY[5],
  Completion: LYRIA_MUSIC_LIBRARY[14],
};

class LyriaMusicServiceBridge {
  public getState(): MusicPlayerState {
    const s = musicService.getState();
    const track = assetToTrack(s.activeAsset);
    return {
      enabled: s.musicEnabled,
      isPlaying: s.isPlaying,
      activeTrack: track,
      activeContext: track.context,
      musicVolume: s.musicVolume,
      effectsVolume: s.effectsVolume,
      voiceVolume: s.voiceVolume,
      muted: s.isMuted || !s.musicEnabled,
      reducedSensory: s.reducedSensory,
      autoContextEnabled: s.autoContextEnabled,
      isDucked: s.isDucked,
    };
  }

  public subscribe(fn: (state: MusicPlayerState) => void): () => void {
    return musicService.subscribe(() => {
      fn(this.getState());
    });
  }

  public setContext(context: MusicContext) {
    if (context === 'Reflection') {
      const nat = RIVER_SOUND_LIBRARY.find((a) => a.family === 'nature');
      if (nat) musicService.selectTrack(nat);
    } else {
      const lof = RIVER_SOUND_LIBRARY.find((a) => a.family === 'lofi');
      if (lof) musicService.selectTrack(lof);
    }
  }

  public selectTrack(track: MusicTrack) {
    const found = RIVER_SOUND_LIBRARY.find((a) => a.id === track.trackId);
    if (found) musicService.selectTrack(found);
  }

  public setMusicVolume(val: number) {
    musicService.setMusicVolume(val);
  }

  public setEffectsVolume(val: number) {
    musicService.setEffectsVolume(val);
  }

  public setVoiceVolume(val: number) {
    musicService.setVoiceVolume(val);
  }

  public toggleMute() {
    musicService.toggleMute();
  }

  public setReducedSensory(enabled: boolean) {
    musicService.setReducedSensory(enabled);
  }

  public setAutoContext(enabled: boolean) {
    musicService.setAutoContext(enabled);
  }

  public onRouteContext(context: MusicContext) {
    musicService.onRouteContext(context);
  }

  public play(targetTrack?: MusicTrack | MusicContext) {
    if (typeof targetTrack === 'string') {
      this.setContext(targetTrack);
      musicService.play();
    } else if (targetTrack) {
      this.selectTrack(targetTrack);
      musicService.play();
    } else {
      musicService.play();
    }
  }

  public pause() {
    musicService.pause();
  }

  public resume() {
    musicService.resume();
  }

  public stop() {
    musicService.stop();
  }

  public previousTrack() {
    musicService.previousTrack();
  }

  public nextTrack() {
    musicService.nextTrack();
  }

  public duckMusic(duckRatio = 0.28, rampMs = 350) {
    musicService.duckMusic(duckRatio, rampMs);
  }

  public unduckMusic(rampMs = 600) {
    musicService.unduckMusic(rampMs);
  }

  public playCompletionCue(cueType: 'Small Spark' | 'Soft Landing' = 'Small Spark') {
    musicService.playCompletionCue(cueType);
  }
}

export const lyriaMusicService = new LyriaMusicServiceBridge();
