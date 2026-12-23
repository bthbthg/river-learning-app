// RIVER Music Service - Single Source of Truth
// Pure Lo-fi, Natural Soundscapes, Subtle Hybrids & Completion Cues
// Grounded in Google Lyria Sound Architecture and Web Audio API Synthesis

export type MusicMode = 'none' | 'lofi' | 'nature' | 'hybrid';
export type AudioFamily = 'lofi' | 'nature' | 'hybrid' | 'completion';
export type SensoryVolumeLevel = 'very-low' | 'low' | 'normal';

export interface SoundAsset {
  id: string;
  title: string;
  family: AudioFamily;
  categoryName: string;
  description: string;
  instrumentation: string;
  duration: string;
  durationSeconds: number;
  promptVersion: string;
  moodDescriptor: string;
  sensoryLevel: 'ultra-calm' | 'gentle' | 'curious';
  // Synthesis parameters
  chords: number[][]; // Hz
  baseWave: OscillatorType;
  filterCutoff: number; // Hz
  tempoBpm: number;
  noiseType?: 'stream' | 'rain' | 'ocean' | 'wind' | 'forest' | 'night';
  noiseGainRatio?: number;
}

// RIVER 16-Asset Curated Sound Library
export const RIVER_SOUND_LIBRARY: SoundAsset[] = [
  // --- A. LO-FI / INSTRUMENTAL (5 Tracks) ---
  {
    id: 'lofi-late-afternoon',
    title: 'Late Afternoon',
    family: 'lofi',
    categoryName: 'Lo-fi Instrumental',
    description: 'Phím Rhodes ấm áp kết hợp guitar muted và tiếng gõ êm dịu, mang bầu không khí bàn học buổi xế chiều.',
    instrumentation: 'Warm Rhodes keys · Muted percussion · Gentle sub-bass',
    duration: '8:00',
    durationSeconds: 480,
    promptVersion: 'lyria-lofi-v3.1',
    moodDescriptor: 'Nắng chiều xiên qua khung cửa sổ · Yên tĩnh và ấm áp',
    sensoryLevel: 'ultra-calm',
    chords: [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 369.99], // Gmaj7
      [164.81, 220.00, 246.94, 329.63], // Em7
      [146.83, 220.00, 261.63, 329.63], // Dm9
    ],
    baseWave: 'triangle',
    filterCutoff: 750,
    tempoBpm: 60,
  },
  {
    id: 'lofi-window-light',
    title: 'Window Light',
    family: 'lofi',
    categoryName: 'Lo-fi Instrumental',
    description: 'Tiếng đàn felt piano nỉ và dải âm analogue mộc mạc, giữ nhịp học tập bền bỉ và tập trung.',
    instrumentation: 'Felt piano · Analog tape texture · Soft bass',
    duration: '9:00',
    durationSeconds: 540,
    promptVersion: 'lyria-lofi-v3.2',
    moodDescriptor: 'Ánh sáng sớm · Bàn học ngăn nắp',
    sensoryLevel: 'ultra-calm',
    chords: [
      [130.81, 164.81, 196.00, 246.94], // Cmaj7
      [146.83, 174.61, 220.00, 261.63], // Dm7
      [164.81, 196.00, 246.94, 293.66], // Em7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
    ],
    baseWave: 'sine',
    filterCutoff: 680,
    tempoBpm: 56,
  },
  {
    id: 'lofi-after-school',
    title: 'After School',
    family: 'lofi',
    categoryName: 'Lo-fi Instrumental',
    description: 'Âm sắc guitar mộc và hợp âm hoài niệm nhẹ nhàng sau những giờ học trên lớp.',
    instrumentation: 'Acoustic guitar · Soft Rhodes · Low density bass',
    duration: '10:00',
    durationSeconds: 600,
    promptVersion: 'lyria-lofi-v3.0',
    moodDescriptor: 'Sau giờ tan trường · Thư thái và tự do',
    sensoryLevel: 'gentle',
    chords: [
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [130.81, 196.00, 261.63, 329.63], // Cmaj7
      [196.00, 246.94, 293.66, 349.23], // G7
    ],
    baseWave: 'triangle',
    filterCutoff: 820,
    tempoBpm: 64,
  },
  {
    id: 'lofi-night-bus',
    title: 'Night Bus',
    family: 'lofi',
    categoryName: 'Lo-fi Instrumental',
    description: 'Dải synth pad mềm và nhịp gõ muted êm ái như chuyến xe bus đêm lướt qua ánh đèn đường.',
    instrumentation: 'Soft synth pads · Muted beat · Gentle resonance',
    duration: '11:00',
    durationSeconds: 660,
    promptVersion: 'lyria-lofi-v3.3',
    moodDescriptor: 'Chuyến xe đêm · Khoảng không gian riêng',
    sensoryLevel: 'gentle',
    chords: [
      [146.83, 220.00, 293.66, 349.23], // Dm7
      [174.61, 261.63, 329.63, 392.00], // Fmaj7
      [196.00, 246.94, 293.66, 392.00], // G
      [220.00, 261.63, 329.63, 440.00], // Am7
    ],
    baseWave: 'sine',
    filterCutoff: 720,
    tempoBpm: 58,
  },
  {
    id: 'lofi-quiet-desk',
    title: 'Quiet Desk',
    family: 'lofi',
    categoryName: 'Lo-fi Instrumental',
    description: 'Tối giản với từng nốt piano nỉ kéo dài, nâng đỡ khả năng đọc hiểu và suy nghĩ độc lập.',
    instrumentation: 'Minimal piano · Warm sub-bass · Tape warmth',
    duration: '8:30',
    durationSeconds: 510,
    promptVersion: 'lyria-lofi-v3.4',
    moodDescriptor: 'Bàn học đêm khuya · Tập trung sâu',
    sensoryLevel: 'ultra-calm',
    chords: [
      [130.81, 196.00, 261.63, 329.63], // Cmaj7
      [146.83, 220.00, 261.63, 329.63], // Dm9
      [164.81, 246.94, 329.63, 392.00], // Em7
    ],
    baseWave: 'sine',
    filterCutoff: 620,
    tempoBpm: 50,
  },

  // --- B. NATURAL SOUNDSCAPES (5 Scenes) ---
  {
    id: 'nature-stream',
    title: 'Suối nhẹ',
    family: 'nature',
    categoryName: 'Âm thanh tự nhiên',
    description: 'Dòng nước chảy róc rách qua các viên sỏi nhỏ, kết cấu nước liên tục và không gian mở thoáng mát.',
    instrumentation: 'Gentle stream · Soft water flow · Ambient breeze',
    duration: '15:00',
    durationSeconds: 900,
    promptVersion: 'lyria-nature-v2.1',
    moodDescriptor: 'Suối nguồn trong lành · Dòng chảy êm ả',
    sensoryLevel: 'ultra-calm',
    chords: [],
    baseWave: 'sine',
    filterCutoff: 900,
    tempoBpm: 0,
    noiseType: 'stream',
    noiseGainRatio: 0.85,
  },
  {
    id: 'nature-rain-window',
    title: 'Mưa bên cửa sổ',
    family: 'nature',
    categoryName: 'Âm thanh tự nhiên',
    description: 'Tiếng mưa rơi đều đặn trên kính cửa sổ ban đêm, ấm cúng và an yên, không có tiếng sấm hay giật mình.',
    instrumentation: 'Continuous soft rainfall · Window drops · Room warmth',
    duration: '15:00',
    durationSeconds: 900,
    promptVersion: 'lyria-nature-v2.2',
    moodDescriptor: 'Mưa đêm êm đềm · Căn phòng ấm áp',
    sensoryLevel: 'ultra-calm',
    chords: [],
    baseWave: 'sine',
    filterCutoff: 850,
    tempoBpm: 0,
    noiseType: 'rain',
    noiseGainRatio: 0.9,
  },
  {
    id: 'nature-calm-ocean',
    title: 'Biển yên',
    family: 'nature',
    categoryName: 'Âm thanh tự nhiên',
    description: 'Từng đợt sóng biển vỗ nhẹ vào bờ cát mịn theo chu kỳ chậm rãi, giúp nhịp thở trở nên sâu và đều.',
    instrumentation: 'Rhythmic ocean wash · Soft shoreline · Distant air',
    duration: '15:00',
    durationSeconds: 900,
    promptVersion: 'lyria-nature-v2.3',
    moodDescriptor: 'Bờ biển bình minh · Nhịp thở thư thái',
    sensoryLevel: 'ultra-calm',
    chords: [],
    baseWave: 'sine',
    filterCutoff: 800,
    tempoBpm: 0,
    noiseType: 'ocean',
    noiseGainRatio: 0.8,
  },
  {
    id: 'nature-wind-leaves',
    title: 'Gió qua lá',
    family: 'nature',
    categoryName: 'Âm thanh tự nhiên',
    description: 'Làn gió nhẹ len lỏi qua vòm lá cây râm ran trong chiều hạ, mang lại cảm giác thoáng đãng cho trí não.',
    instrumentation: 'Soft wind · Rustling leaves · Gentle forest atmosphere',
    duration: '15:00',
    durationSeconds: 900,
    promptVersion: 'lyria-nature-v2.4',
    moodDescriptor: 'Bóng cây râm mát · Gió thổi thanh lọc',
    sensoryLevel: 'ultra-calm',
    chords: [],
    baseWave: 'sine',
    filterCutoff: 750,
    tempoBpm: 0,
    noiseType: 'wind',
    noiseGainRatio: 0.75,
  },
  {
    id: 'nature-quiet-night',
    title: 'Đêm yên',
    family: 'nature',
    categoryName: 'Âm thanh tự nhiên',
    description: 'Không gian tĩnh lặng ban đêm với tiếng gió thoảng xa xăm, tạo sự yên ả tuyệt đối để đọc sách.',
    instrumentation: 'Night ambience · Very subtle distant air · Pure silence',
    duration: '15:00',
    durationSeconds: 900,
    promptVersion: 'lyria-nature-v2.5',
    moodDescriptor: 'Tĩnh mịch ban đêm · Không gian riêng tư',
    sensoryLevel: 'ultra-calm',
    chords: [],
    baseWave: 'sine',
    filterCutoff: 650,
    tempoBpm: 0,
    noiseType: 'night',
    noiseGainRatio: 0.7,
  },

  // --- C. HYBRIDS: LO-FI + NATURE (4 Tracks) ---
  {
    id: 'hybrid-lofi-stream',
    title: 'Lo-fi + Suối nhẹ',
    family: 'hybrid',
    categoryName: 'Lo-fi & Tự nhiên',
    description: 'Phím Rhodes dịu dàng hòa quyện cùng tiếng dòng suối tự nhiên, kết hợp nhịp điệu và sự tươi mát.',
    instrumentation: 'Rhodes keys · Subtle drums · Natural stream',
    duration: '12:00',
    durationSeconds: 720,
    promptVersion: 'lyria-hybrid-v2.1',
    moodDescriptor: 'Học bài bên dòng suối nhỏ · Trong trẻo',
    sensoryLevel: 'ultra-calm',
    chords: [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [164.81, 220.00, 246.94, 329.63], // Em7
      [146.83, 220.00, 261.63, 329.63], // Dm9
      [130.81, 196.00, 261.63, 329.63], // Cmaj7
    ],
    baseWave: 'triangle',
    filterCutoff: 800,
    tempoBpm: 58,
    noiseType: 'stream',
    noiseGainRatio: 0.35,
  },
  {
    id: 'hybrid-lofi-rain',
    title: 'Lo-fi + Mưa bên cửa sổ',
    family: 'hybrid',
    categoryName: 'Lo-fi & Tự nhiên',
    description: 'Tiếng piano nỉ kết hợp cùng tiếng mưa đêm dịu êm, bầu không khí học tập ấm cúng và thân mật.',
    instrumentation: 'Felt piano · Soft tape texture · Rain on window',
    duration: '12:00',
    durationSeconds: 720,
    promptVersion: 'lyria-hybrid-v2.2',
    moodDescriptor: 'Mưa ngoài hiên · Đèn vàng ấm áp',
    sensoryLevel: 'ultra-calm',
    chords: [
      [130.81, 164.81, 196.00, 246.94], // Cmaj7
      [146.83, 174.61, 220.00, 261.63], // Dm7
      [164.81, 196.00, 246.94, 329.63], // Em7
    ],
    baseWave: 'sine',
    filterCutoff: 700,
    tempoBpm: 54,
    noiseType: 'rain',
    noiseGainRatio: 0.4,
  },
  {
    id: 'hybrid-piano-ocean',
    title: 'Ambient Pad + Biển yên',
    family: 'hybrid',
    categoryName: 'Lo-fi & Tự nhiên',
    description: 'Dải pad rộng mở lơ lửng hòa nhịp cùng từng đợt sóng biển vỗ bờ, mở rộng không gian tư duy.',
    instrumentation: 'Atmospheric pad · Gentle ocean wash · Sub-bass',
    duration: '12:00',
    durationSeconds: 720,
    promptVersion: 'lyria-hybrid-v2.3',
    moodDescriptor: 'Gió biển thênh thang · Tâm trí rộng mở',
    sensoryLevel: 'ultra-calm',
    chords: [
      [220.00, 277.18, 329.63, 440.00], // Amaj7
      [196.00, 246.94, 293.66, 392.00], // Gmaj7
      [164.81, 220.00, 246.94, 329.63], // Em7
    ],
    baseWave: 'sine',
    filterCutoff: 650,
    tempoBpm: 48,
    noiseType: 'ocean',
    noiseGainRatio: 0.35,
  },
  {
    id: 'hybrid-keys-wind',
    title: 'Soft Keys + Gió qua lá',
    family: 'hybrid',
    categoryName: 'Lo-fi & Tự nhiên',
    description: 'Từng nốt piano mộc mạc điểm xuyết trong tiếng gió xào xạc nhẹ, giúp giải tỏa căng thẳng khi học.',
    instrumentation: 'Gentle piano notes · Rustling leaves · Soft breeze',
    duration: '12:00',
    durationSeconds: 720,
    promptVersion: 'lyria-hybrid-v2.4',
    moodDescriptor: 'Gió hè râm mát · Tinh thần thư thái',
    sensoryLevel: 'gentle',
    chords: [
      [146.83, 220.00, 293.66, 349.23], // Dm7
      [174.61, 261.63, 329.63, 392.00], // Fmaj7
      [220.00, 261.63, 329.63, 440.00], // Am7
    ],
    baseWave: 'triangle',
    filterCutoff: 780,
    tempoBpm: 55,
    noiseType: 'wind',
    noiseGainRatio: 0.3,
  },

  // --- D. COMPLETION CUES (2 Cues) ---
  {
    id: 'cue-small-spark',
    title: 'Small Spark',
    family: 'completion',
    categoryName: 'Âm thanh hoàn thành',
    description: 'Âm chuông êm ái nhẹ nhàng chúc mừng khi bạn hoàn thành một câu hỏi hay bước nhỏ.',
    instrumentation: 'Soft resonant chime · Warm resolving tone',
    duration: '0:03',
    durationSeconds: 3,
    promptVersion: 'lyria-cue-v2.1',
    moodDescriptor: 'Thành quả nhỏ · Khích lệ tinh tế',
    sensoryLevel: 'gentle',
    chords: [[261.63, 329.63, 392.00, 523.25]],
    baseWave: 'sine',
    filterCutoff: 1400,
    tempoBpm: 80,
  },
  {
    id: 'cue-soft-landing',
    title: 'Soft Landing',
    family: 'completion',
    categoryName: 'Âm thanh hoàn thành',
    description: 'Chuỗi 3 hợp âm êm ái giải quyết trọn vẹn buổi học hoặc phiên tập trung.',
    instrumentation: '3-chord resolving piano cadence',
    duration: '0:05',
    durationSeconds: 5,
    promptVersion: 'lyria-cue-v2.2',
    moodDescriptor: 'Hoàn thành trọn vẹn · Nhẹ nhõm',
    sensoryLevel: 'gentle',
    chords: [
      [174.61, 220.00, 261.63],
      [196.00, 246.94, 293.66],
      [261.63, 329.63, 392.00, 523.25],
    ],
    baseWave: 'triangle',
    filterCutoff: 1250,
    tempoBpm: 75,
  },
];

export interface PersistentAudioPreferences {
  musicEnabled: boolean;
  musicMode: MusicMode;
  musicFamily: AudioFamily;
  musicSceneId: string;
  musicVolume: number; // 0 to 1
  effectsVolume: number; // 0 to 1
  voiceVolume: number; // 0 to 1
  reducedSensory: boolean;
  sensoryLevel: SensoryVolumeLevel;
  crossfadeEnabled: boolean;
  autoContextEnabled: boolean;
}

export interface MusicPlayerState extends PersistentAudioPreferences {
  isPlaying: boolean;
  activeAsset: SoundAsset;
  isMuted: boolean;
  isDucked: boolean;
  autoplayBlocked: boolean;
}

const STORAGE_KEY = 'river_music_single_truth_v4';

class MusicService {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private noiseGain: GainNode | null = null;
  private duckingGain: GainNode | null = null;
  private effectsGain: GainNode | null = null;
  private lowpassFilter: BiquadFilterNode | null = null;

  // Active audio generators
  private loopTimer: number | null = null;
  private activeOscs: { osc: OscillatorNode; gain: GainNode }[] = [];
  private activeNoiseSource: AudioNode | null = null;

  private state: MusicPlayerState = {
    musicEnabled: true,
    musicMode: 'lofi',
    musicFamily: 'lofi',
    musicSceneId: 'lofi-late-afternoon',
    musicVolume: 0.35,
    effectsVolume: 0.5,
    voiceVolume: 0.8,
    reducedSensory: false,
    sensoryLevel: 'normal',
    crossfadeEnabled: true,
    autoContextEnabled: true,
    isPlaying: false,
    activeAsset: RIVER_SOUND_LIBRARY[0],
    isMuted: false,
    isDucked: false,
    autoplayBlocked: false,
  };

  private listeners: Set<(state: MusicPlayerState) => void> = new Set();

  constructor() {
    this.loadPersistedPreferences();
  }

  private loadPersistedPreferences() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const savedAsset = RIVER_SOUND_LIBRARY.find((a) => a.id === parsed.musicSceneId) || RIVER_SOUND_LIBRARY[0];
        this.state = {
          ...this.state,
          musicEnabled: parsed.musicEnabled !== false,
          musicMode: parsed.musicMode || 'lofi',
          musicFamily: parsed.musicFamily || savedAsset.family,
          musicSceneId: savedAsset.id,
          activeAsset: savedAsset,
          musicVolume: typeof parsed.musicVolume === 'number' ? parsed.musicVolume : 0.35,
          effectsVolume: typeof parsed.effectsVolume === 'number' ? parsed.effectsVolume : 0.5,
          voiceVolume: typeof parsed.voiceVolume === 'number' ? parsed.voiceVolume : 0.8,
          reducedSensory: !!parsed.reducedSensory,
          sensoryLevel: parsed.sensoryLevel || 'normal',
          crossfadeEnabled: parsed.crossfadeEnabled !== false,
          autoContextEnabled: parsed.autoContextEnabled !== false,
        };
      }
    } catch (e) {
      console.warn('Failed to load RIVER music preferences', e);
    }
  }

  private persistPreferences() {
    try {
      const {
        musicEnabled,
        musicMode,
        musicFamily,
        musicSceneId,
        musicVolume,
        effectsVolume,
        voiceVolume,
        reducedSensory,
        sensoryLevel,
        crossfadeEnabled,
        autoContextEnabled,
      } = this.state;
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          musicEnabled,
          musicMode,
          musicFamily,
          musicSceneId,
          musicVolume,
          effectsVolume,
          voiceVolume,
          reducedSensory,
          sensoryLevel,
          crossfadeEnabled,
          autoContextEnabled,
        })
      );
    } catch (e) {}
  }

  public getState(): MusicPlayerState {
    return { ...this.state };
  }

  public subscribe(fn: (state: MusicPlayerState) => void): () => void {
    this.listeners.add(fn);
    fn(this.getState());
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    this.persistPreferences();
    const currentState = this.getState();
    this.listeners.forEach((fn) => fn(currentState));
  }

  // --- Web Audio Graph Initialization ---
  private ensureAudioContext(): boolean {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return false;

      this.ctx = new AudioCtxClass();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.noiseGain = this.ctx.createGain();
      this.duckingGain = this.ctx.createGain();
      this.effectsGain = this.ctx.createGain();
      this.lowpassFilter = this.ctx.createBiquadFilter();

      this.lowpassFilter.type = 'lowpass';
      this.lowpassFilter.frequency.value = 850;

      // Routing:
      // musicGain -> lowpassFilter -> duckingGain -> masterGain -> destination
      // noiseGain -> lowpassFilter
      // effectsGain -> masterGain
      this.musicGain.connect(this.lowpassFilter);
      this.noiseGain.connect(this.lowpassFilter);
      this.lowpassFilter.connect(this.duckingGain);
      this.duckingGain.connect(this.masterGain);
      this.effectsGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.updateGainValues();
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        this.state.autoplayBlocked = true;
        this.notify();
      });
    }

    return true;
  }

  private updateGainValues() {
    if (!this.musicGain || !this.noiseGain || !this.effectsGain || !this.masterGain) return;

    const isMuted = this.state.isMuted || !this.state.musicEnabled || this.state.musicMode === 'none';
    let sensoryFactor = 1.0;
    if (this.state.sensoryLevel === 'very-low') sensoryFactor = 0.35;
    else if (this.state.sensoryLevel === 'low' || this.state.reducedSensory) sensoryFactor = 0.6;

    const targetMusicGain = isMuted ? 0 : this.state.musicVolume * sensoryFactor;
    const targetNoiseGain = isMuted ? 0 : this.state.musicVolume * sensoryFactor;
    const targetEffectsGain = this.state.isMuted ? 0 : this.state.effectsVolume * sensoryFactor;

    if (this.ctx) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
      this.musicGain.gain.linearRampToValueAtTime(targetMusicGain, now + 0.1);

      this.noiseGain.gain.cancelScheduledValues(now);
      this.noiseGain.gain.setValueAtTime(this.noiseGain.gain.value, now);
      this.noiseGain.gain.linearRampToValueAtTime(targetNoiseGain, now + 0.1);

      this.effectsGain.gain.cancelScheduledValues(now);
      this.effectsGain.gain.setValueAtTime(this.effectsGain.gain.value, now);
      this.effectsGain.gain.linearRampToValueAtTime(targetEffectsGain, now + 0.1);
    }
  }

  // --- Voice Ducking when AI tutor speaks ---
  public duckMusic(duckRatio = 0.3, rampMs = 300) {
    this.state.isDucked = true;
    if (this.ctx && this.duckingGain) {
      const now = this.ctx.currentTime;
      this.duckingGain.gain.cancelScheduledValues(now);
      this.duckingGain.gain.setValueAtTime(this.duckingGain.gain.value, now);
      this.duckingGain.gain.linearRampToValueAtTime(duckRatio, now + rampMs / 1000);
    }
    this.notify();
  }

  public unduckMusic(rampMs = 500) {
    this.state.isDucked = false;
    if (this.ctx && this.duckingGain) {
      const now = this.ctx.currentTime;
      this.duckingGain.gain.cancelScheduledValues(now);
      this.duckingGain.gain.setValueAtTime(this.duckingGain.gain.value, now);
      this.duckingGain.gain.linearRampToValueAtTime(1.0, now + rampMs / 1000);
    }
    this.notify();
  }

  // --- Organic Procedural Nature Audio Generator ---
  private startNatureGenerator(noiseType: NonNullable<SoundAsset['noiseType']>, gainRatio = 0.5) {
    if (!this.ctx || !this.noiseGain) return;

    // Stop existing noise generator
    if (this.activeNoiseSource) {
      try {
        (this.activeNoiseSource as any).stop?.();
        this.activeNoiseSource.disconnect();
      } catch (e) {}
      this.activeNoiseSource = null;
    }

    // Generate 4-second pink/brown noise buffer
    const bufferSize = this.ctx.sampleRate * 4;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Pink noise filter algorithm
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter shaping based on nature environment
    const noiseFilter = this.ctx.createBiquadFilter();
    const noiseLfo = this.ctx.createOscillator();
    const noiseLfoGain = this.ctx.createGain();

    if (noiseType === 'stream') {
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 650;
      noiseFilter.Q.value = 1.8;
      noiseLfo.frequency.value = 0.25; // Gentle water ripple
      noiseLfoGain.gain.value = 150;
    } else if (noiseType === 'rain') {
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.value = 1100;
      noiseFilter.Q.value = 0.8;
      noiseLfo.frequency.value = 0.15;
      noiseLfoGain.gain.value = 80;
    } else if (noiseType === 'ocean') {
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.value = 500;
      noiseFilter.Q.value = 1.2;
      noiseLfo.frequency.value = 0.08; // Wave in & out every ~12s
      noiseLfoGain.gain.value = 350;
    } else if (noiseType === 'wind') {
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 420;
      noiseFilter.Q.value = 2.0;
      noiseLfo.frequency.value = 0.1;
      noiseLfoGain.gain.value = 200;
    } else {
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.value = 400;
      noiseFilter.Q.value = 0.7;
      noiseLfo.frequency.value = 0.05;
      noiseLfoGain.gain.value = 50;
    }

    noiseLfo.connect(noiseLfoGain);
    noiseLfoGain.connect(noiseFilter.frequency);

    const specificGain = this.ctx.createGain();
    specificGain.gain.value = gainRatio;

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(specificGain);
    specificGain.connect(this.noiseGain);

    whiteNoise.start();
    noiseLfo.start();

    this.activeNoiseSource = whiteNoise;
  }

  // --- Procedural Harmonious Rhodes / Felt Piano Loop ---
  private startChordSynthesis(asset: SoundAsset) {
    if (!this.ctx || !this.musicGain || !this.lowpassFilter) return;

    this.lowpassFilter.frequency.setValueAtTime(asset.filterCutoff, this.ctx.currentTime);

    // If no chords (pure nature soundscape), only start nature generator
    if (!asset.chords || asset.chords.length === 0) {
      if (asset.noiseType) {
        this.startNatureGenerator(asset.noiseType, asset.noiseGainRatio || 0.8);
      }
      return;
    }

    // If hybrid or nature is present, trigger nature background
    if (asset.noiseType) {
      this.startNatureGenerator(asset.noiseType, asset.noiseGainRatio || 0.35);
    }

    let chordIndex = 0;
    const stepDuration = asset.tempoBpm > 0 ? (60 / asset.tempoBpm) * 4 : 4.0;

    const playNextChord = () => {
      if (!this.ctx || !this.state.isPlaying) return;

      const chord = asset.chords[chordIndex % asset.chords.length];
      chordIndex++;

      const now = this.ctx.currentTime;
      const attack = 0.8;
      const sustainTime = stepDuration * 0.75;
      const release = 1.2;

      chord.forEach((freq, voiceIdx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = asset.baseWave;
        // Subtle micro-tuning for warm analog Rhodes texture
        const detune = (voiceIdx - 1.5) * 4;
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(detune, now);

        // Soft envelope: attack -> sustain -> smooth release
        const voiceVolume = 0.08 / Math.max(1, chord.length);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(voiceVolume, now + attack);
        gain.gain.setValueAtTime(voiceVolume, now + attack + sustainTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + attack + sustainTime + release);

        osc.connect(gain);
        gain.connect(this.musicGain!);

        osc.start(now);
        osc.stop(now + attack + sustainTime + release + 0.1);

        this.activeOscs.push({ osc, gain });

        // Clean up finished oscs
        setTimeout(() => {
          this.activeOscs = this.activeOscs.filter((item) => item.osc !== osc);
        }, (attack + sustainTime + release + 0.2) * 1000);
      });

      this.loopTimer = window.setTimeout(playNextChord, stepDuration * 1000);
    };

    playNextChord();
  }

  private stopPlaybackInternal() {
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }

    if (this.ctx) {
      const now = this.ctx.currentTime;
      this.activeOscs.forEach(({ osc, gain }) => {
        try {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(gain.gain.value, now);
          gain.gain.linearRampToValueAtTime(0.0001, now + 0.3);
          osc.stop(now + 0.35);
        } catch (e) {}
      });
      this.activeOscs = [];

      if (this.activeNoiseSource) {
        try {
          (this.activeNoiseSource as any).stop?.();
          this.activeNoiseSource.disconnect();
        } catch (e) {}
        this.activeNoiseSource = null;
      }
    }
  }

  // --- Public Music Control API ---

  public play(assetOrId?: SoundAsset | string) {
    this.ensureAudioContext();
    if (!this.ctx) return;

    let targetAsset: SoundAsset = this.state.activeAsset;

    if (typeof assetOrId === 'string') {
      const found = RIVER_SOUND_LIBRARY.find((a) => a.id === assetOrId);
      if (found) targetAsset = found;
    } else if (assetOrId) {
      targetAsset = assetOrId;
    }

    this.stopPlaybackInternal();

    this.state.activeAsset = targetAsset;
    this.state.musicSceneId = targetAsset.id;
    this.state.musicFamily = targetAsset.family;
    this.state.musicEnabled = true;
    this.state.isPlaying = true;
    this.state.autoplayBlocked = false;

    this.updateGainValues();
    this.startChordSynthesis(targetAsset);
    this.notify();
  }

  public pause() {
    this.stopPlaybackInternal();
    this.state.isPlaying = false;
    this.notify();
  }

  public resume() {
    if (this.state.activeAsset) {
      this.play(this.state.activeAsset);
    } else {
      this.play(RIVER_SOUND_LIBRARY[0]);
    }
  }

  public stop() {
    this.stopPlaybackInternal();
    this.state.isPlaying = false;
    this.notify();
  }

  public togglePlayPause() {
    if (this.state.isPlaying) {
      this.pause();
    } else {
      this.resume();
    }
  }

  public toggleMute() {
    this.state.isMuted = !this.state.isMuted;
    this.updateGainValues();
    this.notify();
  }

  public setMusicEnabled(enabled: boolean) {
    this.state.musicEnabled = enabled;
    if (!enabled) {
      this.stop();
    }
    this.updateGainValues();
    this.notify();
  }

  public setMusicMode(mode: MusicMode) {
    this.state.musicMode = mode;
    if (mode === 'none') {
      this.stop();
    } else {
      // Pick first track matching the selected family
      const matching = RIVER_SOUND_LIBRARY.find((a) => a.family === mode);
      if (matching) {
        this.selectTrack(matching);
      }
    }
    this.updateGainValues();
    this.notify();
  }

  public selectTrack(asset: SoundAsset) {
    this.state.activeAsset = asset;
    this.state.musicSceneId = asset.id;
    this.state.musicFamily = asset.family;
    if (asset.family === 'lofi') this.state.musicMode = 'lofi';
    else if (asset.family === 'nature') this.state.musicMode = 'nature';
    else if (asset.family === 'hybrid') this.state.musicMode = 'hybrid';

    if (this.state.isPlaying) {
      this.play(asset);
    } else {
      this.notify();
    }
  }

  public setMusicVolume(val: number) {
    this.state.musicVolume = Math.max(0, Math.min(1, val));
    this.updateGainValues();
    this.notify();
  }

  public setEffectsVolume(val: number) {
    this.state.effectsVolume = Math.max(0, Math.min(1, val));
    this.updateGainValues();
    this.notify();
  }

  public setVoiceVolume(val: number) {
    this.state.voiceVolume = Math.max(0, Math.min(1, val));
    this.notify();
  }

  public setReducedSensory(enabled: boolean) {
    this.state.reducedSensory = enabled;
    this.updateGainValues();
    this.notify();
  }

  public setSensoryLevel(level: SensoryVolumeLevel) {
    this.state.sensoryLevel = level;
    this.state.reducedSensory = level !== 'normal';
    this.updateGainValues();
    this.notify();
  }

  public setCrossfade(enabled: boolean) {
    this.state.crossfadeEnabled = enabled;
    this.notify();
  }

  public setAutoContext(enabled: boolean) {
    this.state.autoContextEnabled = enabled;
    this.notify();
  }

  public nextTrack() {
    const list = RIVER_SOUND_LIBRARY.filter((a) => a.family !== 'completion');
    const currentIndex = list.findIndex((a) => a.id === this.state.activeAsset.id);
    const nextIndex = (currentIndex + 1) % list.length;
    this.selectTrack(list[nextIndex]);
  }

  public previousTrack() {
    const list = RIVER_SOUND_LIBRARY.filter((a) => a.family !== 'completion');
    const currentIndex = list.findIndex((a) => a.id === this.state.activeAsset.id);
    const prevIndex = (currentIndex - 1 + list.length) % list.length;
    this.selectTrack(list[prevIndex]);
  }

  // --- Contextual Route Hook (gentle, unobtrusive) ---
  public onRouteContext(contextName: 'Focus' | 'Study' | 'Discovery' | 'Reflection' | 'PersonalTime' | 'Completion') {
    if (!this.state.autoContextEnabled || !this.state.isPlaying) return;

    if (contextName === 'PersonalTime') {
      // Recommend Nature soundscape for personal recovery
      const natureTrack = RIVER_SOUND_LIBRARY.find((a) => a.family === 'nature');
      if (natureTrack && this.state.activeAsset.family !== 'nature') {
        this.selectTrack(natureTrack);
      }
    } else if (contextName === 'Focus') {
      const focusTrack = RIVER_SOUND_LIBRARY.find((a) => a.id === 'lofi-late-afternoon') || RIVER_SOUND_LIBRARY[0];
      if (focusTrack && this.state.activeAsset.id !== focusTrack.id) {
        this.selectTrack(focusTrack);
      }
    }
  }

  // --- Completion Sound Cue (non-intrusive, gentle positive chime) ---
  public playCompletionCue(cueName: 'Small Spark' | 'Soft Landing' = 'Small Spark') {
    this.ensureAudioContext();
    if (!this.ctx || this.state.isMuted || this.state.effectsVolume <= 0) return;

    const cueAsset = RIVER_SOUND_LIBRARY.find((a) => a.family === 'completion' && a.title.includes(cueName)) || RIVER_SOUND_LIBRARY[14];
    if (!cueAsset) return;

    const now = this.ctx.currentTime;
    cueAsset.chords.forEach((chord, chordIdx) => {
      chord.forEach((freq) => {
        if (!this.ctx || !this.effectsGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = cueAsset.baseWave;
        osc.frequency.setValueAtTime(freq, now + chordIdx * 0.18);

        const targetVol = (0.12 * this.state.effectsVolume) / chord.length;
        gain.gain.setValueAtTime(0.0001, now + chordIdx * 0.18);
        gain.gain.linearRampToValueAtTime(targetVol, now + chordIdx * 0.18 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + chordIdx * 0.18 + 0.8);

        osc.connect(gain);
        gain.connect(this.effectsGain);

        osc.start(now + chordIdx * 0.18);
        osc.stop(now + chordIdx * 0.18 + 0.85);
      });
    });
  }
}

// Single instance across the entire RIVER application
export const musicService = new MusicService();
