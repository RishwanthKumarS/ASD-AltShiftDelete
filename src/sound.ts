type SfxId =
  | 'key_a'
  | 'key_s'
  | 'key_d'
  | 'word_correct'
  | 'time_warning'
  | 'time_up'
  | 'level_up'
  | 'game_over'
  | 'game_win'
  | 'menu_hover'
  | 'menu_select';

type MusicTrackId =
  | 'menu_theme'
  | 'game_theme'
  | 'tension'
  | 'victory';

const PITCH_RANGES: Partial<Record<SfxId, [number, number]>> = {
  key_a:        [0.88, 1.12],
  key_s:        [0.88, 1.12],
  key_d:        [0.88, 1.12],
  menu_hover:   [0.95, 1.05],
  menu_select:  [0.95, 1.05],
  word_correct: [0.97, 1.03],
  level_up:     [0.97, 1.03],
  game_over:    [1.0,  1.0],
  game_win:     [1.0,  1.0],
  time_up:      [1.0,  1.0],
  time_warning: [1.0,  1.0],
};

class SoundManager {
  private enabled: boolean = true;
  private musicEnabled: boolean = true;
  private _sfxVolume: number = 0.7;
  private _musicVolume: number = 0.3;

  private audioContext: AudioContext | null = null;
  private sfxBufferCache: Map<string, AudioBuffer> = new Map();

  private currentMusic: HTMLAudioElement | null = null;
  private currentTrack: MusicTrackId | null = null;

  // --- Audio context ---
  private getAudioContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new AudioContext();
    }
    return this.audioContext;
  }

  resumeAudio(): void {
    this.audioContext?.resume();
  }

  // --- SFX ---
  private async loadBuffer(id: SfxId): Promise<AudioBuffer | null> {
    const cached = this.sfxBufferCache.get(id);
    if (cached) return cached;
    try {
      const ctx = this.getAudioContext();
      const response = await fetch(`/sounds/sfx/${id}.wav`);
      if (!response.ok) return null;
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
      this.sfxBufferCache.set(id, audioBuffer);
      return audioBuffer;
    } catch {
      return null;
    }
  }

  playSfx(id: SfxId): void {
    if (!this.enabled) return;
    this.loadBuffer(id).then(buffer => {
      if (!buffer) return;
      const ctx = this.getAudioContext();
      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const [min, max] = PITCH_RANGES[id] ?? [0.92, 1.08];
      source.playbackRate.value = min + Math.random() * (max - min);

      const gainNode = ctx.createGain();
      gainNode.gain.value = this._sfxVolume;

      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      source.start(0);
    });
  }

  // --- Music ---
  playMusic(track: MusicTrackId): void {
    if (!this.musicEnabled) return;
    if (this.currentTrack === track) return; // already playing, don't restart

    this.stopMusic();

    this.currentMusic = new Audio(`/sounds/music/${track}.ogg`);
    this.currentMusic.volume = this._musicVolume;
    this.currentMusic.loop = true;
    this.currentMusic.play().catch(() => {
      // Autoplay blocked — will play after first user interaction via resumeAudio()
    });
    this.currentTrack = track;
  }

  stopMusic(): void {
    if (this.currentMusic) {
      this.currentMusic.pause();
      this.currentMusic.currentTime = 0;
      this.currentMusic = null;
    }
    this.currentTrack = null;
  }

  // --- Settings ---
  setSfxEnabled(val: boolean): void { this.enabled = val; }
  setMusicEnabled(val: boolean): void { this.musicEnabled = val; }
  setSfxVolume(val: number): void { this._sfxVolume = Math.max(0, Math.min(1, val)); }
  setMusicVolume(val: number): void { this._musicVolume = Math.max(0, Math.min(1, val)); }
  isSfxEnabled(): boolean { return this.enabled; }
  isMusicEnabled(): boolean { return this.musicEnabled; }
}

export const sound = new SoundManager();