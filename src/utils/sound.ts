import { MusicTrackId } from '../types/game';

export const MUSIC_TRACKS: { id: MusicTrackId; label: string; src: string }[] = [
  { id: 'sawano', label: 'Hiroyuki Sawano', src: '/music/sawano.mp3' },
  { id: 'fukasawa', label: 'Hideyuki Fukasawa', src: '/music/fukasawa.mp3' },
  { id: 'sagisu', label: 'Shiro Sagisu', src: '/music/sagisu.webm' },
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private soundEnabled = true;
  private musicEnabled = false;
  private musicTrack: MusicTrackId = 'sawano';
  private bgmAudio: HTMLAudioElement | null = null;
  private unlockListenerAttached = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private attachUnlockListener() {
    if (this.unlockListenerAttached || typeof window === 'undefined') return;
    this.unlockListenerAttached = true;

    const resumeOnInteraction = () => {
      if (this.musicEnabled && this.bgmAudio && this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {});
      }
      if (!this.bgmAudio || !this.bgmAudio.paused) {
        window.removeEventListener('pointerdown', resumeOnInteraction);
        window.removeEventListener('keydown', resumeOnInteraction);
        this.unlockListenerAttached = false;
      }
    };

    window.addEventListener('pointerdown', resumeOnInteraction, { passive: true });
    window.addEventListener('keydown', resumeOnInteraction, { passive: true });
  }

  public setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
  }

  public setMusicTrack(track: MusicTrackId) {
    if (this.musicTrack === track) return;
    this.musicTrack = track;
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio.src = '';
      this.bgmAudio = null;
    }
    if (this.musicEnabled) {
      this.startMusic();
    }
  }

  public setMusicEnabled(enabled: boolean) {
    if (this.musicEnabled === enabled) {
      if (enabled && (!this.bgmAudio || this.bgmAudio.paused)) {
        this.startMusic();
      }
      return;
    }
    this.musicEnabled = enabled;
    if (enabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    slideTo?: number
  ) {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  public playTap() {
    this.playTone(540, 0.06, 'triangle', 0.08, 720);
  }

  public playLockIn() {
    this.playTone(320, 0.14, 'sawtooth', 0.1, 880);
    setTimeout(() => this.playTone(960, 0.12, 'triangle', 0.1), 70);
  }

  public playTick(urgent = false) {
    this.playTone(
      urgent ? 980 : 620,
      urgent ? 0.09 : 0.05,
      urgent ? 'square' : 'sine',
      urgent ? 0.08 : 0.04
    );
  }

  public playTimeout() {
    this.playTone(220, 0.25, 'sawtooth', 0.13, 110);
  }

  public playFlip() {
    this.playTone(260, 0.18, 'triangle', 0.1, 640);
    setTimeout(() => this.playTone(760, 0.22, 'sine', 0.11, 1180), 90);
  }

  public playRevealImpact(isRare = false) {
    this.playTone(140, 0.32, 'sawtooth', 0.16, 55);
    if (isRare) {
      setTimeout(() => this.playTone(523.25, 0.2, 'triangle', 0.12), 60);
      setTimeout(() => this.playTone(783.99, 0.28, 'triangle', 0.12), 140);
      setTimeout(() => this.playTone(1046.5, 0.35, 'sine', 0.12), 230);
    }
  }

  public playCrit() {
    this.playTone(880, 0.12, 'sawtooth', 0.14, 1760);
    setTimeout(() => this.playTone(1320, 0.2, 'square', 0.11, 440), 80);
  }

  public playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.26, 'triangle', 0.12), i * 100);
    });
  }

  public playLose() {
    const notes = [392, 349.23, 311.13, 261.63];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.28, 'sawtooth', 0.09), i * 120);
    });
  }

  public startMusic() {
    if (!this.musicEnabled || typeof window === 'undefined') return;
    const trackDef = MUSIC_TRACKS.find((t) => t.id === this.musicTrack) ?? MUSIC_TRACKS[0];

    if (!this.bgmAudio) {
      const audio = new Audio(trackDef.src);
      audio.loop = true;
      audio.volume = 0.45;
      audio.preload = 'auto';
      // Guarantee seamless repeat even on browsers/codecs where loop attribute can stall
      audio.addEventListener('ended', () => {
        if (!this.musicEnabled) return;
        audio.currentTime = 0;
        audio.play().catch(() => {});
      });
      this.bgmAudio = audio;
    }

    if (this.bgmAudio.paused) {
      this.bgmAudio.play().catch(() => {
        this.attachUnlockListener();
      });
    }
  }

  public stopMusic() {
    if (this.bgmAudio) {
      this.bgmAudio.pause();
    }
  }
}

export const soundEngine = new SoundEngine();
