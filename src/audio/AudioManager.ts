import { AUDIO_ASSETS, type BgmKey, type SfxKey } from '../data/assets';

export type AmbienceKey = 'sfx_stream_loop' | 'sfx_rain_loop' | null;

interface VolumeState {
  bgmVolume: number;
  sfxVolume: number;
  muted: boolean;
}

const SKIP_BLIP_RE = /[\s\u3000，。！？、；：「」『』（）—…·,.!?;:'"()\-]/;
const BGM_FADE_OUT_MS = 280;
const BGM_FADE_IN_MS = 340;
const BLIP_THROTTLE_MS = 70;

class AudioManagerImpl {
  private volumes: VolumeState = { bgmVolume: 0.45, sfxVolume: 0.65, muted: false };
  private unlocked = false;
  private currentBgmKey: BgmKey | null = null;
  private currentBgmEl: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private fadingBgmEls = new Set<HTMLAudioElement>();

  private currentAmbienceKey: AmbienceKey = null;
  private currentAmbienceEl: HTMLAudioElement | null = null;
  private ambFadeTimer: number | null = null;
  private fadingAmbEls = new Set<HTMLAudioElement>();

  private sfxCache = new Map<SfxKey, HTMLAudioElement>();
  private audioCtx: AudioContext | null = null;
  private sfxBuffers = new Map<SfxKey, AudioBuffer>();
  private sfxLoading = new Map<SfxKey, Promise<AudioBuffer | null>>();
  private lastBlipAt = 0;

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.audioCtx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {
        // ignore resume block until next gesture
      });
    }
    return this.audioCtx;
  }

  private loadSfxBuffer(key: SfxKey): Promise<AudioBuffer | null> {
    const cached = this.sfxBuffers.get(key);
    if (cached) return Promise.resolve(cached);
    const inFlight = this.sfxLoading.get(key);
    if (inFlight) return inFlight;

    const ctx = this.ensureAudioContext();
    const src = AUDIO_ASSETS.sfx[key];
    if (!ctx || !src) return Promise.resolve(null);

    const promise = fetch(src)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((arr) => ctx.decodeAudioData(arr))
      .then((decoded) => {
        this.sfxBuffers.set(key, decoded);
        this.sfxLoading.delete(key);
        return decoded;
      })
      .catch(() => {
        this.sfxLoading.delete(key);
        return null;
      });

    this.sfxLoading.set(key, promise);
    return promise;
  }

  private initUnlockListeners() {
    if (this.unlocked || typeof window === 'undefined') return;
    const unlock = () => {
      if (this.unlocked) return;
      this.unlocked = true;
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('touchend', unlock, true);
      window.removeEventListener('keydown', unlock, true);
      this.ensureAudioContext();
      void this.loadSfxBuffer('sfx_text_blip');
      void this.loadSfxBuffer('sfx_ui_click');
      void this.loadSfxBuffer('sfx_ui_hover');
      if (this.currentBgmKey) {
        this.startBgmElement(this.currentBgmKey, false);
      }
      if (this.currentAmbienceKey) {
        this.startAmbienceElement(this.currentAmbienceKey);
      }
    };
    window.addEventListener('pointerdown', unlock, true);
    window.addEventListener('touchend', unlock, true);
    window.addEventListener('keydown', unlock, true);
  }

  constructor() {
    this.initUnlockListeners();
  }

  private targetBgmVolume(): number {
    return this.volumes.muted ? 0 : Math.max(0, Math.min(1, this.volumes.bgmVolume));
  }

  private targetSfxVolume(): number {
    return this.volumes.muted ? 0 : Math.max(0, Math.min(1, this.volumes.sfxVolume));
  }

  setVolumes(patch: Partial<VolumeState>) {
    this.volumes = { ...this.volumes, ...patch };
    if (this.currentBgmEl) {
      this.currentBgmEl.volume = this.targetBgmVolume();
    }
    if (this.currentAmbienceEl) {
      this.currentAmbienceEl.volume = this.targetSfxVolume() * 0.42;
    }
  }

  private disposeAudio(el: HTMLAudioElement | null) {
    if (!el) return;
    try {
      el.pause();
      el.currentTime = 0;
      el.src = '';
      el.load();
    } catch {
      // ignore teardown errors on already-released elements
    }
  }

  private clearFade() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    for (const el of this.fadingBgmEls) {
      this.disposeAudio(el);
    }
    this.fadingBgmEls.clear();
  }

  private clearAmbFade() {
    if (this.ambFadeTimer !== null) {
      window.clearInterval(this.ambFadeTimer);
      this.ambFadeTimer = null;
    }
    for (const el of this.fadingAmbEls) {
      this.disposeAudio(el);
    }
    this.fadingAmbEls.clear();
  }

  private startBgmElement(key: BgmKey, smooth: boolean) {
    const src = AUDIO_ASSETS.bgm[key];
    if (!src) return;

    const prevEl = this.currentBgmEl;
    this.currentBgmEl = null;
    // Dispose any prior in-flight fading BGM tracks immediately so nothing is orphaned
    this.clearFade();

    const beginFadeIn = (fadeInMs: number) => {
      if (this.currentBgmKey !== key) return;
      const nextEl = new Audio(src);
      nextEl.loop = key !== 'bgm_bad_end';
      nextEl.preload = 'auto';
      const target = this.targetBgmVolume();
      nextEl.volume = fadeInMs > 0 ? 0 : target;
      this.currentBgmEl = nextEl;
      nextEl.play().catch(() => {
        // Autoplay blocked until next gesture
      });

      if (fadeInMs <= 0) return;

      const steps = 12;
      const stepMs = Math.max(16, Math.round(fadeInMs / steps));
      let step = 0;

      this.fadeTimer = window.setInterval(() => {
        if (this.currentBgmEl !== nextEl) {
          this.clearFade();
          return;
        }
        step += 1;
        const ratio = Math.min(1, step / steps);
        nextEl.volume = Math.min(1, this.targetBgmVolume() * ratio);
        if (ratio >= 1) {
          this.clearFade();
        }
      }, stepMs);
    };

    if (!smooth || !prevEl) {
      this.disposeAudio(prevEl);
      beginFadeIn(0);
      return;
    }

    // Sequential fade-out of the previous track, then dispose, then fade-in the new track
    this.fadingBgmEls.add(prevEl);
    const prevStartVol = prevEl.volume;
    const steps = 10;
    const stepMs = Math.max(16, Math.round(BGM_FADE_OUT_MS / steps));
    let step = 0;

    this.fadeTimer = window.setInterval(() => {
      step += 1;
      const ratio = Math.min(1, step / steps);
      prevEl.volume = Math.max(0, prevStartVol * (1 - ratio));
      if (ratio >= 1) {
        if (this.fadeTimer !== null) {
          window.clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
        this.disposeAudio(prevEl);
        this.fadingBgmEls.delete(prevEl);
        beginFadeIn(BGM_FADE_IN_MS);
      }
    }, stepMs);
  }

  playBgm(key: BgmKey | null) {
    if (key === this.currentBgmKey && (this.currentBgmEl || !this.unlocked || key === null)) {
      return;
    }
    this.currentBgmKey = key;

    if (!key) {
      const prevEl = this.currentBgmEl;
      this.currentBgmEl = null;
      this.clearFade();
      if (!prevEl) return;

      this.fadingBgmEls.add(prevEl);
      const startVol = prevEl.volume;
      const steps = 10;
      const stepMs = Math.max(16, Math.round(BGM_FADE_OUT_MS / steps));
      let step = 0;
      this.fadeTimer = window.setInterval(() => {
        step += 1;
        const ratio = Math.min(1, step / steps);
        prevEl.volume = Math.max(0, startVol * (1 - ratio));
        if (ratio >= 1) {
          this.clearFade();
        }
      }, stepMs);
      return;
    }

    if (!this.unlocked) {
      return;
    }
    this.startBgmElement(key, true);
  }

  fadeOutAll(durationMs = 520) {
    const prevBgm = this.currentBgmEl;
    const prevAmb = this.currentAmbienceEl;
    this.currentBgmKey = null;
    this.currentBgmEl = null;
    this.currentAmbienceKey = null;
    this.currentAmbienceEl = null;

    this.clearFade();
    this.clearAmbFade();

    if (!prevBgm && !prevAmb) return;

    if (prevBgm) {
      this.fadingBgmEls.add(prevBgm);
      const bgmStart = prevBgm.volume;
      const steps = 12;
      const stepMs = Math.max(16, Math.round(durationMs / steps));
      let step = 0;

      this.fadeTimer = window.setInterval(() => {
        step += 1;
        const ratio = Math.min(1, step / steps);
        prevBgm.volume = Math.max(0, bgmStart * (1 - ratio));
        if (ratio >= 1) {
          this.clearFade();
        }
      }, stepMs);
    }

    if (prevAmb) {
      this.fadingAmbEls.add(prevAmb);
      const ambStart = prevAmb.volume;
      const steps = 12;
      const stepMs = Math.max(16, Math.round(durationMs / steps));
      let step = 0;

      this.ambFadeTimer = window.setInterval(() => {
        step += 1;
        const ratio = Math.min(1, step / steps);
        prevAmb.volume = Math.max(0, ambStart * (1 - ratio));
        if (ratio >= 1) {
          this.clearAmbFade();
        }
      }, stepMs);
    }
  }

  playBgmFadeIn(key: BgmKey | null, durationMs = 580) {
    if (!key) {
      this.playBgm(null);
      return;
    }
    this.currentBgmKey = key;
    if (!this.unlocked) return;

    const prevEl = this.currentBgmEl;
    this.currentBgmEl = null;
    this.clearFade();
    this.disposeAudio(prevEl);

    const src = AUDIO_ASSETS.bgm[key];
    if (!src) return;
    const nextEl = new Audio(src);
    nextEl.loop = key !== 'bgm_bad_end';
    nextEl.preload = 'auto';
    nextEl.volume = 0;
    this.currentBgmEl = nextEl;
    nextEl.play().catch(() => {
      // Autoplay blocked until next gesture
    });

    const steps = 14;
    const stepMs = Math.max(16, Math.round(durationMs / steps));
    let step = 0;

    this.fadeTimer = window.setInterval(() => {
      if (this.currentBgmEl !== nextEl) {
        this.clearFade();
        return;
      }
      step += 1;
      const ratio = Math.min(1, step / steps);
      nextEl.volume = Math.min(1, this.targetBgmVolume() * ratio);
      if (ratio >= 1) {
        this.clearFade();
      }
    }, stepMs);
  }

  private startAmbienceElement(key: Exclude<AmbienceKey, null>) {
    const src = AUDIO_ASSETS.sfx[key];
    if (!src) return;
    const prevEl = this.currentAmbienceEl;
    this.currentAmbienceEl = null;
    this.clearAmbFade();

    const nextEl = new Audio(src);
    nextEl.loop = true;
    nextEl.preload = 'auto';
    nextEl.volume = 0;
    this.currentAmbienceEl = nextEl;

    if (prevEl) this.fadingAmbEls.add(prevEl);

    nextEl.play().catch(() => {
      // ignore autoplay block
    });

    const steps = 12;
    const prevVol = prevEl ? prevEl.volume : 0;
    let step = 0;
    this.ambFadeTimer = window.setInterval(() => {
      if (this.currentAmbienceEl !== nextEl) {
        this.clearAmbFade();
        return;
      }
      step += 1;
      const ratio = Math.min(1, step / steps);
      if (prevEl) prevEl.volume = Math.max(0, prevVol * (1 - ratio));
      nextEl.volume = this.targetSfxVolume() * 0.42 * ratio;
      if (ratio >= 1) {
        this.clearAmbFade();
      }
    }, 50);
  }

  playAmbience(key: AmbienceKey) {
    if (key === this.currentAmbienceKey && (this.currentAmbienceEl || !this.unlocked || key === null)) {
      return;
    }
    this.currentAmbienceKey = key;

    if (!key) {
      const prevEl = this.currentAmbienceEl;
      this.currentAmbienceEl = null;
      this.clearAmbFade();
      if (prevEl) {
        this.fadingAmbEls.add(prevEl);
        const startVol = prevEl.volume;
        let step = 0;
        this.ambFadeTimer = window.setInterval(() => {
          step += 1;
          const ratio = Math.min(1, step / 10);
          prevEl.volume = Math.max(0, startVol * (1 - ratio));
          if (ratio >= 1) {
            this.clearAmbFade();
          }
        }, 45);
      }
      return;
    }

    if (!this.unlocked) return;
    this.startAmbienceElement(key);
  }

  playSfx(key: SfxKey, volumeScale = 1) {
    if (!this.unlocked || this.volumes.muted) return;
    const src = AUDIO_ASSETS.sfx[key];
    if (!src) return;
    const vol = Math.max(0, Math.min(1, this.targetSfxVolume() * volumeScale));
    if (vol <= 0.001) return;

    const ctx = this.ensureAudioContext();
    const buffer = this.sfxBuffers.get(key);
    if (ctx && buffer) {
      try {
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        gain.gain.value = vol;
        source.connect(gain);
        gain.connect(ctx.destination);
        source.start(0);
        return;
      } catch {
        // fall through to HTMLAudioElement fallback
      }
    } else {
      void this.loadSfxBuffer(key);
      if (key === 'sfx_text_blip') {
        // Avoid cloneNode micro-stutters while the initial blip buffer decodes
        return;
      }
    }

    let base = this.sfxCache.get(key);
    if (!base) {
      base = new Audio(src);
      base.preload = 'auto';
      this.sfxCache.set(key, base);
    }
    const clone = base.cloneNode(true) as HTMLAudioElement;
    clone.volume = vol;
    clone.play().catch(() => {
      // ignore playback interruption
    });
  }

  playTextBlip(char: string) {
    if (!this.unlocked || this.volumes.muted) return;
    if (!char || SKIP_BLIP_RE.test(char)) return;
    const now = performance.now();
    if (now - this.lastBlipAt < BLIP_THROTTLE_MS) return;
    this.lastBlipAt = now;
    this.playSfx('sfx_text_blip', 0.22);
  }
}

export const audioManager = new AudioManagerImpl();
