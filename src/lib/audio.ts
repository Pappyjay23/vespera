"use client";

type AudioGraph = {
  context: AudioContext;
  master: GainNode;
  droneGain: GainNode;
  droneSources: OscillatorNode[];
  noiseBed: AudioBufferSourceNode | null;
};

class VesperaAudio {
  private graph: AudioGraph | null = null;
  private enabled = false;
  private noiseBuffer: AudioBuffer | null = null;

  private createNoiseBuffer(context: AudioContext) {
    if (this.noiseBuffer) return this.noiseBuffer;

    const length = Math.floor(context.sampleRate * 2);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);

    for (let index = 0; index < length; index += 1) {
      data[index] = Math.random() * 2 - 1;
    }

    this.noiseBuffer = buffer;
    return buffer;
  }

  private buildGraph() {
    if (this.graph) return this.graph;

    const context = new AudioContext();
    const master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);

    const droneGain = context.createGain();
    droneGain.gain.value = 0;
    droneGain.connect(master);

    const droneFilter = context.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 220;
    droneFilter.Q.value = 0.4;
    droneFilter.connect(droneGain);

    const droneSources: OscillatorNode[] = [];
    const droneFrequencies = [55, 82.5, 110];

    droneFrequencies.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index === 1 ? -4 : index === 2 ? 3 : 0;

      const gain = context.createGain();
      gain.gain.value = index === 0 ? 0.16 : index === 1 ? 0.06 : 0.035;
      oscillator.connect(gain);
      gain.connect(droneFilter);
      oscillator.start();
      droneSources.push(oscillator);
    });

    const breath = context.createGain();
    breath.gain.value = 0.024;
    breath.connect(droneFilter);

    const noiseBed = context.createBufferSource();
    noiseBed.buffer = this.createNoiseBuffer(context);
    noiseBed.loop = true;

    const noiseFilter = context.createBiquadFilter();
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.value = 360;

    noiseBed.connect(noiseFilter);
    noiseFilter.connect(breath);
    noiseBed.start();

    const lfo = context.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.055;

    const lfoGain = context.createGain();
    lfoGain.gain.value = 0.018;

    const lfoTarget = context.createGain();
    lfoTarget.gain.value = 0.042;
    lfo.connect(lfoGain);
    lfoGain.connect(lfoTarget.gain);
    lfoTarget.connect(droneGain.gain);
    lfo.start();

    this.graph = {
      context,
      master,
      droneGain,
      droneSources,
      noiseBed,
    };

    return this.graph;
  }

  async setEnabled(enabled: boolean) {
    this.enabled = enabled;

    if (!enabled) {
      if (!this.graph) return;
      const { context, master } = this.graph;
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setTargetAtTime(0, context.currentTime, 0.18);
      return;
    }

    const graph = this.buildGraph();
    const { context, master } = graph;

    if (context.state === "suspended") {
      await context.resume();
    }

    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(0.7, context.currentTime, 0.6);

    graph.droneGain.gain.cancelScheduledValues(context.currentTime);
    graph.droneGain.gain.setTargetAtTime(0.62, context.currentTime, 1.2);
  }

  async toggle() {
    await this.setEnabled(!this.enabled);
    return this.enabled;
  }

  private playMist() {
    if (!this.graph || !this.enabled) return;

    const { context, master } = this.graph;
    const now = context.currentTime;
    const buffer = this.createNoiseBuffer(context);

    const source = context.createBufferSource();
    source.buffer = buffer;

    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1500, now);
    filter.frequency.exponentialRampToValueAtTime(3600, now + 0.14);
    filter.Q.value = 0.7;

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    source.start(now);
    source.stop(now + 1.5);

    const air = context.createBufferSource();
    air.buffer = buffer;

    const airFilter = context.createBiquadFilter();
    airFilter.type = "highpass";
    airFilter.frequency.value = 5200;

    const airGain = context.createGain();
    airGain.gain.setValueAtTime(0.0001, now);
    airGain.gain.exponentialRampToValueAtTime(0.022, now + 0.02);
    airGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    air.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(master);

    air.start(now);
    air.stop(now + 1);
  }

  private playSwell() {
    if (!this.graph || !this.enabled) return;

    const { context, master } = this.graph;
    const now = context.currentTime;

    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.linearRampToValueAtTime(980, now + 0.8);
    filter.frequency.linearRampToValueAtTime(480, now + 4.2);

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.036, now + 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

    filter.connect(gain);
    gain.connect(master);

    [110, 164.81, 220, 277.18].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = index % 2 === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 2 - 3;

      const voiceGain = context.createGain();
      voiceGain.gain.value = index === 0 ? 0.34 : 0.12;
      oscillator.connect(voiceGain);
      voiceGain.connect(filter);
      oscillator.start(now);
      oscillator.stop(now + 4.5);
    });
  }

  atomize() {
    this.playMist();
    this.playSwell();
  }

  async dispose() {
    this.enabled = false;
    if (!this.graph) return;

    const { context, droneSources, noiseBed } = this.graph;
    droneSources.forEach((source) => {
      try {
        source.stop();
      } catch {
        // Oscillator may already be stopped.
      }
    });
    try {
      noiseBed?.stop();
    } catch {
      // Buffer source may already be stopped.
    }

    await context.close().catch(() => undefined);
    this.graph = null;
    this.noiseBuffer = null;
  }
}

export const vesperaAudio = new VesperaAudio();
