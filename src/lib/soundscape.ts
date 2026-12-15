"use client";

type CueName = "glass" | "brass" | "water" | "swell" | "impact" | "drip";
type Scene = "film" | "hero";

type ToneOptions = {
  type?: OscillatorType;
  gain?: number;
  attack?: number;
  decay?: number;
  endFrequency?: number;
  pan?: number;
  delay?: number;
  lowpass?: number;
};

class VesperaSoundscape {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private reverbIn: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private bed: GainNode | null = null;
  private heroBed: GainNode | null = null;
  private enabled = false;
  private scene: Scene = "film";
  private lastDrip = 0;
  private visibilityBound = false;

  isEnabled() {
    return this.enabled;
  }

  async toggle() {
    return this.setEnabled(!this.enabled);
  }

  async setEnabled(on: boolean) {
    if (on === this.enabled) return on;

    if (!on) {
      this.enabled = false;
      if (this.ctx && this.master) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(0, now, 0.35);
      }
      return false;
    }

    const ctx = this.createContext();
    if (!ctx) return false;

    try {
      await ctx.resume();
    } catch {
      return false;
    }

    this.enabled = true;
    const now = ctx.currentTime;
    this.master?.gain.cancelScheduledValues(now);
    this.master?.gain.setTargetAtTime(0.55, now, 0.5);
    this.setScene(this.scene);

    return true;
  }

  setScene(scene: Scene) {
    this.scene = scene;
    if (!this.ctx || !this.heroBed) return;

    const now = this.ctx.currentTime;
    const gain = this.heroBed.gain;
    gain.cancelScheduledValues(now);
    gain.setTargetAtTime(scene === "hero" ? 1 : 0, now, 0.9);
  }

  reveal() {
    this.setScene("hero");
    this.cue("swell");
    window.setTimeout(() => this.cue("impact"), 900);
  }

  startFilm() {
    this.setScene("film");
  }

  pointerDrip() {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastDrip < 450) return;
    this.lastDrip = now;
    this.cue("drip");
  }

  cue(name: CueName) {
    const ctx = this.ctx;
    if (!this.enabled || !ctx || !this.master || !this.reverbIn) return;

    const now = ctx.currentTime;

    switch (name) {
      case "glass": {
        const partials = [
          { frequency: 1174.66, gain: 0.02, decay: 2.6, pan: -0.35, delay: 0 },
          { frequency: 1567.98, gain: 0.014, decay: 2.1, pan: 0.25, delay: 0.06 },
          { frequency: 2093.0, gain: 0.01, decay: 1.6, pan: 0.4, delay: 0.14 },
          { frequency: 2637.02, gain: 0.006, decay: 1.2, pan: -0.15, delay: 0.22 },
        ];
        partials.forEach((partial) => {
          this.tone(ctx, partial.frequency, {
            type: "sine",
            gain: partial.gain,
            attack: 0.012,
            decay: partial.decay,
            pan: partial.pan,
            delay: partial.delay,
          });
        });
        break;
      }
      case "brass": {
        this.tone(ctx, 146.83, {
          type: "sawtooth",
          gain: 0.022,
          attack: 0.12,
          decay: 2.2,
          pan: -0.15,
          lowpass: 560,
        });
        this.tone(ctx, 220, {
          type: "triangle",
          gain: 0.018,
          attack: 0.16,
          decay: 1.9,
          pan: 0.2,
          lowpass: 820,
        });
        this.tone(ctx, 587.33, {
          type: "sine",
          gain: 0.007,
          attack: 0.05,
          decay: 1.4,
          pan: 0.3,
          delay: 0.1,
        });
        break;
      }
      case "water": {
        this.tone(ctx, 760, {
          type: "sine",
          gain: 0.028,
          attack: 0.008,
          decay: 0.55,
          endFrequency: 360,
          pan: 0.1,
        });
        this.noiseBurst(ctx, {
          duration: 0.28,
          gain: 0.02,
          filterType: "bandpass",
          frequency: 980,
          q: 1.1,
        });
        break;
      }
      case "swell": {
        const source = ctx.createBufferSource();
        if (!this.noise) break;
        source.buffer = this.noise;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(180, now);
        filter.frequency.exponentialRampToValueAtTime(2600, now + 2.4);
        filter.Q.value = 0.7;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.055, now + 2.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.master);
        gain.connect(this.reverbIn);
        source.start(now);
        source.stop(now + 3.3);

        this.tone(ctx, 38, {
          type: "sine",
          gain: 0.04,
          attack: 1.6,
          decay: 1.8,
          endFrequency: 58,
        });
        break;
      }
      case "impact": {
        this.tone(ctx, 72, {
          type: "sine",
          gain: 0.055,
          attack: 0.015,
          decay: 1.6,
          endFrequency: 36,
        });
        this.noiseBurst(ctx, {
          duration: 0.5,
          gain: 0.03,
          filterType: "lowpass",
          frequency: 220,
          q: 0.6,
        });
        break;
      }
      case "drip": {
        this.tone(ctx, 1380, {
          type: "sine",
          gain: 0.012,
          attack: 0.004,
          decay: 0.22,
          endFrequency: 620,
          pan: Math.random() * 0.7 - 0.35,
        });
        break;
      }
    }
  }

  async dispose() {
    this.enabled = false;
    const ctx = this.ctx;
    this.ctx = null;
    this.master = null;
    this.reverbIn = null;
    this.noise = null;
    this.bed = null;
    this.heroBed = null;
    if (ctx) {
      try {
        await ctx.close();
      } catch {
        // Already closed.
      }
    }
  }

  private createContext() {
    if (this.ctx) return this.ctx;

    const Ctor =
      window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;

    const ctx = new Ctor();
    const master = ctx.createGain();
    master.gain.value = 0;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 24;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.02;
    compressor.release.value = 0.3;

    master.connect(compressor);
    compressor.connect(ctx.destination);

    const convolver = ctx.createConvolver();
    convolver.buffer = this.makeImpulse(ctx, 2.8, 2.4);
    const wet = ctx.createGain();
    wet.gain.value = 0.34;
    const reverbIn = ctx.createGain();
    reverbIn.gain.value = 1;
    reverbIn.connect(convolver);
    convolver.connect(wet);
    wet.connect(master);

    this.ctx = ctx;
    this.master = master;
    this.reverbIn = reverbIn;
    this.noise = this.makeNoise(ctx);
    this.buildBed(ctx);
    this.bindVisibility();

    return ctx;
  }

  private bindVisibility() {
    if (this.visibilityBound) return;
    this.visibilityBound = true;
    document.addEventListener("visibilitychange", () => {
      const ctx = this.ctx;
      if (!ctx) return;
      if (document.hidden) {
        void ctx.suspend();
      } else if (this.enabled) {
        void ctx.resume();
      }
    });
  }

  private buildBed(ctx: AudioContext) {
    if (!this.master || !this.noise) return;

    const bed = ctx.createGain();
    bed.gain.value = 1;
    bed.connect(this.master);
    this.bed = bed;

    const subFilter = ctx.createBiquadFilter();
    subFilter.type = "lowpass";
    subFilter.frequency.value = 150;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.05;
    subFilter.connect(subGain);
    subGain.connect(bed);

    const subA = ctx.createOscillator();
    subA.type = "sine";
    subA.frequency.value = 55;
    subA.connect(subFilter);

    const subB = ctx.createOscillator();
    subB.type = "sine";
    subB.frequency.value = 82.4;
    subB.detune.value = 5;
    subB.connect(subFilter);

    const swells = ctx.createOscillator();
    swells.frequency.value = 0.055;
    const swellDepth = ctx.createGain();
    swellDepth.gain.value = 0.014;
    swells.connect(swellDepth);
    swellDepth.connect(subGain.gain);

    subA.start();
    subB.start();
    swells.start();

    const air = ctx.createBufferSource();
    air.buffer = this.noise;
    air.loop = true;
    const airFilter = ctx.createBiquadFilter();
    airFilter.type = "lowpass";
    airFilter.frequency.value = 340;
    airFilter.Q.value = 0.6;
    const airGain = ctx.createGain();
    airGain.gain.value = 0.1;
    air.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(bed);
    air.start();

    const hiss = ctx.createBufferSource();
    hiss.buffer = this.noise;
    hiss.loop = true;
    const hissFilter = ctx.createBiquadFilter();
    hissFilter.type = "bandpass";
    hissFilter.frequency.value = 2400;
    hissFilter.Q.value = 0.7;
    const hissGain = ctx.createGain();
    hissGain.gain.value = 0.01;
    hiss.connect(hissFilter);
    hissFilter.connect(hissGain);
    hissGain.connect(bed);
    hiss.start();

    const hissMove = ctx.createOscillator();
    hissMove.frequency.value = 0.04;
    const hissDepth = ctx.createGain();
    hissDepth.gain.value = 0.004;
    hissMove.connect(hissDepth);
    hissDepth.connect(hissGain.gain);
    hissMove.start();

    const heroBed = ctx.createGain();
    heroBed.gain.value = this.scene === "hero" ? 1 : 0;
    heroBed.connect(this.master);
    this.heroBed = heroBed;

    const heroWater = ctx.createBufferSource();
    heroWater.buffer = this.noise;
    heroWater.loop = true;
    const heroWaterFilter = ctx.createBiquadFilter();
    heroWaterFilter.type = "bandpass";
    heroWaterFilter.frequency.value = 720;
    heroWaterFilter.Q.value = 0.55;
    const heroWaterGain = ctx.createGain();
    heroWaterGain.gain.value = 0.045;
    heroWater.connect(heroWaterFilter);
    heroWaterFilter.connect(heroWaterGain);
    heroWaterGain.connect(heroBed);
    heroWater.start();

    const heroMove = ctx.createOscillator();
    heroMove.frequency.value = 0.07;
    const heroMoveDepth = ctx.createGain();
    heroMoveDepth.gain.value = 0.012;
    heroMove.connect(heroMoveDepth);
    heroMoveDepth.connect(heroWaterGain.gain);
    heroMove.start();

    const warmth = ctx.createOscillator();
    warmth.type = "triangle";
    warmth.frequency.value = 110;
    const warmthGain = ctx.createGain();
    warmthGain.gain.value = 0.018;
    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = "lowpass";
    warmthFilter.frequency.value = 320;
    warmth.connect(warmthFilter);
    warmthFilter.connect(warmthGain);
    warmthGain.connect(heroBed);
    warmth.start();
  }

  private tone(ctx: AudioContext, frequency: number, options: ToneOptions) {
    if (!this.master || !this.reverbIn) return;

    const now = ctx.currentTime + (options.delay ?? 0);
    const attack = options.attack ?? 0.01;
    const decay = options.decay ?? 1.5;
    const peak = options.gain ?? 0.02;

    const oscillator = ctx.createOscillator();
    oscillator.type = options.type ?? "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    if (options.endFrequency) {
      oscillator.frequency.exponentialRampToValueAtTime(
        Math.max(options.endFrequency, 20),
        now + attack + decay
      );
    }

    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(peak, now + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + attack + decay);

    let lastNode: AudioNode = oscillator;

    if (options.lowpass) {
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = options.lowpass;
      filter.Q.value = 0.7;
      lastNode.connect(filter);
      lastNode = filter;
    }

    lastNode.connect(envelope);

    if (options.pan !== undefined && typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.value = options.pan;
      envelope.connect(panner);
      panner.connect(this.master);
      panner.connect(this.reverbIn);
    } else {
      envelope.connect(this.master);
      envelope.connect(this.reverbIn);
    }

    oscillator.start(now);
    oscillator.stop(now + attack + decay + 0.15);
  }

  private noiseBurst(
    ctx: AudioContext,
    options: {
      duration: number;
      gain: number;
      filterType: BiquadFilterType;
      frequency: number;
      q: number;
    }
  ) {
    if (!this.master || !this.reverbIn || !this.noise) return;

    const now = ctx.currentTime;
    const source = ctx.createBufferSource();
    source.buffer = this.noise;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = options.filterType;
    filter.frequency.value = options.frequency;
    filter.Q.value = options.q;

    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(options.gain, now + 0.01);
    envelope.gain.exponentialRampToValueAtTime(
      0.0001,
      now + options.duration
    );

    source.connect(filter);
    filter.connect(envelope);
    envelope.connect(this.master);
    envelope.connect(this.reverbIn);
    source.start(now);
    source.stop(now + options.duration + 0.1);
  }

  private makeNoise(ctx: AudioContext) {
    const seconds = 4;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;

    for (let i = 0; i < data.length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
    }

    return buffer;
  }

  private makeImpulse(ctx: AudioContext, seconds: number, decay: number) {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let channel = 0; channel < 2; channel += 1) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** decay;
      }
    }

    return buffer;
  }
}

export const vesperaSound = new VesperaSoundscape();
