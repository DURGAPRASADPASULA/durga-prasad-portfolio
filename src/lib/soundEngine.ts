"use client";

export type KeySoundVariant = "display" | "body" | "accent";

class AgentSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private lastTypeAt = 0;
  private lastScanAt = 0;
  private lastSnapAt = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined" || this.muted) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (!this.noiseBuffer && this.ctx) {
      const sampleRate = this.ctx.sampleRate;
      const len = Math.floor(sampleRate * 0.04);
      const buf = this.ctx.createBuffer(1, len, sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.24));
      }
      this.noiseBuffer = buf;
    }
    return this.ctx;
  }

  public unlock() {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  }

  public setMuted(mute: boolean) {
    this.muted = mute;
  }

  public isMuted() {
    return this.muted;
  }

  public isReady() {
    return Boolean(this.ctx && this.ctx.state === "running");
  }

  /** 1-to-1 mechanical keystroke synced to each character step */
  public playTypeKey(variant: KeySoundVariant = "body") {
    if (this.muted) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTypeAt < 20) return;
    this.lastTypeAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const t = ctx.currentTime;
    const isDisplay = variant === "display";
    const isAccent = variant === "accent";

    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      const centerFreq = isDisplay
        ? 1450 + Math.random() * 450
        : isAccent
        ? 2300 + Math.random() * 600
        : 1900 + Math.random() * 750;
      filter.frequency.setValueAtTime(centerFreq, t);
      filter.Q.setValueAtTime(2.6, t);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(isDisplay ? 0.08 : 0.055, t);
      nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.024);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(t);
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    const basePitch = isDisplay ? 175 : isAccent ? 320 : 225;
    osc.frequency.setValueAtTime(basePitch + Math.random() * 50, t);
    osc.frequency.exponentialRampToValueAtTime(85, t + 0.03);

    gain.gain.setValueAtTime(isDisplay ? 0.055 : 0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.032);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.035);
  }

  /** Crisp wireframe bounding-box snap sound */
  public playFrameSnap() {
    if (this.muted) return;
    const nowMs = performance.now();
    if (nowMs - this.lastSnapAt < 90) return;
    this.lastSnapAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(980, t);
    osc.frequency.exponentialRampToValueAtTime(520, t + 0.045);

    gain.gain.setValueAtTime(0.032, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.048);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.052);
  }

  /** Soft futuristic laser-scan pulse synced to portrait reveal % */
  public playScanPulse(progressPct: number) {
    if (this.muted) return;
    const nowMs = performance.now();
    if (nowMs - this.lastScanAt < 65) return;
    this.lastScanAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    const freq = 300 + (progressPct / 100) * 420;
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.025, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  /** Subtle radar tick while BootLoader spins */
  public playBootTick() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(480, t);

    gain.gain.setValueAtTime(0.022, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.05);
  }

  /** Sleek UI button / tab / modal tactile tap */
  public playUiClick() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(640, t);
    osc.frequency.exponentialRampToValueAtTime(360, t + 0.035);

    gain.gain.setValueAtTime(0.055, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.042);
  }

  /** Warm harmonic chime on completion / copy / boot */
  public playChime(kind: "complete" | "boot" = "complete") {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const notes = kind === "boot" ? [392, 523.25, 659.25] : [523.25, 783.99];
    const base = ctx.currentTime;

    notes.forEach((freq, i) => {
      const start = base + i * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.048, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  }
}

export const soundEngine = new AgentSoundEngine();
