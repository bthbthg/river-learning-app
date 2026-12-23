// RIVER Audio Service - Unified proxy to MusicService (Single Source of Truth)
import { musicService, MusicMode as ServiceMusicMode } from './MusicService';

export type MusicMode = 'none' | 'ambient' | 'lofi' | 'calm' | 'energetic';

export interface AudioPreferences {
  musicMode: MusicMode;
  musicVolume: number;
  voiceVolume: number;
  effectsVolume: number;
  muted: boolean;
}

class AudioServiceProxy {
  public subscribe(fn: (prefs: AudioPreferences, isPlaying: boolean) => void) {
    return musicService.subscribe((state) => {
      const mappedMode: MusicMode = state.musicMode === 'none' ? 'none' : 'lofi';
      fn(
        {
          musicMode: mappedMode,
          musicVolume: state.musicVolume,
          voiceVolume: state.voiceVolume,
          effectsVolume: state.effectsVolume,
          muted: state.isMuted || !state.musicEnabled,
        },
        state.isPlaying
      );
    });
  }

  public setMode(mode: MusicMode) {
    if (mode === 'none') {
      musicService.setMusicMode('none');
    } else {
      musicService.setMusicMode('lofi');
    }
  }

  public playMusic(mode: MusicMode = 'lofi') {
    if (mode === 'none') {
      musicService.stop();
    } else {
      musicService.play();
    }
  }

  public stopMusic() {
    musicService.stop();
  }

  public setMusicVolume(val: number) {
    musicService.setMusicVolume(val);
  }

  public setVoiceVolume(val: number) {
    musicService.setVoiceVolume(val);
  }

  public setEffectsVolume(val: number) {
    musicService.setEffectsVolume(val);
  }

  public toggleMute() {
    musicService.toggleMute();
  }

  public playSoundEffect(type: 'tap' | 'correct' | 'incorrect' | 'complete' | 'transition') {
    if (type === 'correct' || type === 'complete') {
      musicService.playCompletionCue('Small Spark');
    } else if (type === 'transition') {
      musicService.playCompletionCue('Soft Landing');
    }
  }

  public playClickSound() {
    try {
      const service: any = musicService;
      if (service.ensureAudioContext()) {
        const ctx = service.ctx;
        if (ctx && !service.state.isMuted && service.state.effectsVolume > 0) {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(600, now);
          osc.frequency.exponentialRampToValueAtTime(100, now + 0.05);
          gain.gain.setValueAtTime(0.005 * service.state.effectsVolume, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
          osc.connect(gain);
          gain.connect(service.effectsGain || ctx.destination);
          osc.start(now);
          osc.stop(now + 0.06);
        }
      }
    } catch (e) {
      console.warn('Click sound play failed:', e);
    }
  }

  public playSuccessSound() {
    musicService.playCompletionCue('Small Spark');
  }

  public playErrorSound() {
    try {
      const service: any = musicService;
      if (service.ensureAudioContext()) {
        const ctx = service.ctx;
        if (ctx && !service.state.isMuted && service.state.effectsVolume > 0) {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.linearRampToValueAtTime(160, now + 0.25);
          gain.gain.setValueAtTime(0.02 * service.state.effectsVolume, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
          osc.connect(gain);
          gain.connect(service.effectsGain || ctx.destination);
          osc.start(now);
          osc.stop(now + 0.26);
        }
      }
    } catch (e) {
      console.warn('Error sound play failed:', e);
    }
  }

  public playChime(frequencies: number[] = [440, 554.37, 659.25]) {
    musicService.playCompletionCue('Small Spark');
  }
}

export const audioService = new AudioServiceProxy();
