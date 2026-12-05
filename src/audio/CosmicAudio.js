/**
 * Procedural Web Audio celestial glass-harp & harmonic voice synthesizer for Project MOTE.
 * Zero external audio assets. Off by default until the visitor enables Sound.
 */
export class CosmicAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.analyser = null;
    this.analyserBins = null;
    this.ambientGain = null;
    this.enabled = false;
    this.oscNodes = [];
    this.lastPetChime = 0;
    this.pulseEnergy = 0;
    this.smoothEnergy = 0;
  }

  toggle() {
    if (this.enabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.enabled;
  }

  enable() {
    if (this.enabled) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.78;
      this.analyserBins = new Uint8Array(this.analyser.frequencyBinCount);

      this.master.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this._startAmbientPad();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(0.24, now, 0.45);
    this.enabled = true;
    this.playJoyChime(0.65);
  }

  disable() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(0.0001, now, 0.25);
    this.enabled = false;
  }

  _startAmbientPad() {
    // Serene Lydian shimmer chord (F3, C4, G4, A4) filtered through warm lowpass
    const freqs = [174.61, 261.63, 392.0, 440.0];
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 680;
    filter.Q.value = 1.2;

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.22;
    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.master);

    for (const f of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const g = this.ctx.createGain();
      g.gain.value = 0.16;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      this.oscNodes.push(osc);
    }
  }

  /** Ethereal glass-harp ascending arpeggio when MOTE hops or is clicked */
  playJoyChime(volume = 0.8) {
    this.pulseEnergy = Math.min(1.0, this.pulseEnergy + 0.85 * volume);
    if (!this.enabled || !this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]; // C5 E5 G5 B5 D6
    const now = this.ctx.currentTime;

    notes.forEach((freq, i) => {
      const t = now + i * 0.065;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2.0, t);

      const overGain = this.ctx.createGain();
      overGain.gain.value = 0.14;

      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(0.22 * volume, t + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);

      osc.connect(env);
      overtone.connect(overGain);
      overGain.connect(env);
      env.connect(this.master);

      osc.start(t);
      overtone.start(t);
      osc.stop(t + 1.2);
      overtone.stop(t + 1.2);
    });
  }

  /** Soft two-note robotic celesta chirp when switching animation poses */
  playPoseChime() {
    this.pulseEnergy = Math.min(1.0, this.pulseEnergy + 0.48);
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    [659.25, 880.0].forEach((freq, i) => {
      const t = now + i * 0.075;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      osc.connect(env);
      env.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }

  /** Soft crystal sparkle note when petting MOTE's translucent hood */
  playPetSparkle() {
    this.pulseEnergy = Math.min(1.0, this.pulseEnergy + 0.28);
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastPetChime < 0.16) return;
    this.lastPetChime = now;

    const pentatonic = [587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)];

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    osc.connect(env);
    env.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  /** Smooth 0..1 audio-reactive resonance signal driving cheek/amber LEDs & gentle voice shimmer */
  getEnergy(dt = 0.016) {
    let liveLevel = 0;
    if (this.enabled && this.analyser && this.analyserBins) {
      this.analyser.getByteFrequencyData(this.analyserBins);
      let sum = 0;
      for (let i = 0; i < 24; i++) sum += this.analyserBins[i];
      liveLevel = Math.min(1.0, (sum / (24 * 255)) * 2.4);
    }
    this.pulseEnergy *= Math.exp(-dt * 2.6);
    const target = Math.max(liveLevel, this.pulseEnergy);
    this.smoothEnergy += (target - this.smoothEnergy) * Math.min(1.0, dt * 12.0);
    return this.smoothEnergy;
  }
}
