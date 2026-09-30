'use client';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('desi_sound_muted');
      this.isMuted = stored === 'true';
    }
  }

  private initCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (typeof window !== 'undefined') {
      localStorage.setItem('desi_sound_muted', String(this.isMuted));
    }
    if (!this.isMuted) {
      this.playLatch();
    }
    return this.isMuted;
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    if (typeof window !== 'undefined') {
      localStorage.setItem('desi_sound_muted', String(this.isMuted));
    }
  }

  // 1. Brass suitcase latch snap & wooden creak
  public playSuitcaseOpen() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const t = ctx.currentTime;

    // Brass snap
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(800, t);
    osc1.frequency.exponentialRampToValueAtTime(140, t + 0.08);
    gain1.gain.setValueAtTime(0.4, t);
    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(t);
    osc1.stop(t + 0.1);

    // Deep wood resonance
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(120, t + 0.05);
    osc2.frequency.exponentialRampToValueAtTime(45, t + 0.4);
    gain2.gain.setValueAtTime(0.5, t + 0.05);
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(t + 0.05);
    osc2.stop(t + 0.45);

    // Shimmer / dust release
    this.playPaper();
  }

  // 2. Brass Latch Click
  public playLatch() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1200, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.04);
    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.05);
  }

  // 3. Paper Rustle (Filtered noise burst)
  public playPaper() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 0.15;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, ctx.currentTime);
    filter.Q.setValueAtTime(2, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.stop(ctx.currentTime + 0.15);
  }

  // 4. Cassette Player Click & Whir
  public playCassette() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Heavy mechanical button press
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(350, t);
    osc.frequency.exponentialRampToValueAtTime(90, t + 0.08);
    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);

    // Motor whir
    const oscMotor = ctx.createOscillator();
    const motorGain = ctx.createGain();
    oscMotor.type = 'sawtooth';
    oscMotor.frequency.setValueAtTime(220, t + 0.08);
    oscMotor.frequency.linearRampToValueAtTime(260, t + 0.35);
    motorGain.gain.setValueAtTime(0.08, t + 0.08);
    motorGain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    oscMotor.connect(motorGain);
    motorGain.connect(ctx.destination);
    oscMotor.start(t + 0.08);
    oscMotor.stop(t + 0.4);
  }

  // 5. Radio Static / Tuning Sweep
  public playRadio() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const bufferSize = ctx.sampleRate * 0.25;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.exponentialRampToValueAtTime(3200, t + 0.2);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(t);
    noise.stop(t + 0.25);

    // Subtle station chime at the end
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(523.25, t + 0.18); // C5
    chimeGain.gain.setValueAtTime(0.15, t + 0.18);
    chimeGain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    chime.connect(chimeGain);
    chimeGain.connect(ctx.destination);
    chime.start(t + 0.18);
    chime.stop(t + 0.45);
  }

  // 6. Indian Horn ("Po-po-po!")
  public playHorn() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    [0, 0.12].forEach((offset) => {
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const gain = ctx.createGain();

      oscA.type = 'sawtooth';
      oscB.type = 'square';
      oscA.frequency.setValueAtTime(440, t + offset);
      oscB.frequency.setValueAtTime(466, t + offset);

      gain.gain.setValueAtTime(0.18, t + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.09);

      oscA.connect(gain);
      oscB.connect(gain);
      gain.connect(ctx.destination);

      oscA.start(t + offset);
      oscB.start(t + offset);
      oscA.stop(t + offset + 0.09);
      oscB.stop(t + offset + 0.09);
    });
  }

  // 7. Glass/Lac Bangles Chime
  public playBangles() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const freqs = [1860, 2400, 3100, 3900];
    freqs.forEach((f, idx) => {
      const delay = idx * 0.035;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t + delay);
      gain.gain.setValueAtTime(0.15, t + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.18);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t + delay);
      osc.stop(t + delay + 0.18);
    });
  }

  // 8. Hot Chai Steam Sizzle
  public playChai() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const bufferSize = ctx.sampleRate * 0.35;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(3200, t);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(t);
    noise.stop(t + 0.35);
  }

  // 9. Heavy Rubber Stamp "THUD"
  public playStamp() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, t);
    osc.frequency.exponentialRampToValueAtTime(35, t + 0.12);
    gain.gain.setValueAtTime(0.6, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.14);
  }

  // 10. Brass Lever Pull & Spring Ratchet
  public playLever() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    for (let i = 0; i < 4; i++) {
      const offset = i * 0.04;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300 + i * 80, t + offset);
      osc.frequency.exponentialRampToValueAtTime(100, t + offset + 0.03);
      gain.gain.setValueAtTime(0.2, t + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.035);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t + offset);
      osc.stop(t + offset + 0.035);
    }
  }

  // 11. Camera Shutter Click
  public playCamera() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    [0, 0.07].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(950, t + offset);
      osc.frequency.exponentialRampToValueAtTime(200, t + offset + 0.025);
      gain.gain.setValueAtTime(0.3, t + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t + offset);
      osc.stop(t + offset + 0.03);
    });
  }

  // 12. Chaos Fanfare
  public playChaos() {
    if (this.isMuted) return;
    const ctx = this.initCtx();
    if (!ctx) return;
    this.playHorn();
    setTimeout(() => this.playBangles(), 120);
    setTimeout(() => this.playRadio(), 240);
  }
}

export const sound = typeof window !== 'undefined' ? new SoundEngine() : ({} as SoundEngine);
