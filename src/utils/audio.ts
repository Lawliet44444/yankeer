class SoundEffects {
  private ctx: AudioContext | null = null;
  private rainNoiseNode: AudioBufferSourceNode | null = null;
  private rainFilterNode: BiquadFilterNode | null = null;
  private rainGainNode: GainNode | null = null;
  private rainTimer: number | null = null;
  private isAmbientPlaying = false;

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private createPinkNoiseBuffer(ctx: AudioContext, durationSeconds: number = 5): AudioBuffer {
    const bufferSize = ctx.sampleRate * durationSeconds;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      data[i] *= 0.11; // scale to comfortable volume
      b6 = white * 0.115926;
    }
    return buffer;
  }

  private triggerRaindrop() {
    if (!this.ctx || !this.isAmbientPlaying) return;
    try {
      const now = this.ctx.currentTime;
      const duration = 0.015 + Math.random() * 0.025;
      const osc = this.ctx.createOscillator();
      const dropGain = this.ctx.createGain();
      
      osc.type = 'sine';
      const startFreq = 1200 + Math.random() * 1800;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(250, now + duration);

      const dropVol = 0.004 + Math.random() * 0.012;
      dropGain.gain.setValueAtTime(dropVol, now);
      dropGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(dropGain);
      dropGain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // ignore
    }
  }

  playChime() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(1046.5, this.ctx.currentTime + 0.3); // C6
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.5);
    } catch {
      // Audio not permitted or supported silently ignored
    }
  }

  playPop() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.09);
    } catch {
      // ignore
    }
  }

  playSheepBaa() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // Primary tone oscillators for rich cute vocal timbre
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Formant filter to mimic vocal tract (cute vowel "mie~" sound)
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1300, now);
      filter.frequency.linearRampToValueAtTime(1750, now + 0.1);
      filter.frequency.linearRampToValueAtTime(1150, now + 0.42);
      filter.Q.value = 3.2;

      // Cute higher-pitched baby lamb fundamental frequency (~450 Hz)
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';

      osc1.frequency.setValueAtTime(390, now);
      osc1.frequency.exponentialRampToValueAtTime(510, now + 0.08); // cute upward pitch inflection
      osc1.frequency.linearRampToValueAtTime(440, now + 0.42);

      osc2.frequency.setValueAtTime(393, now);
      osc2.frequency.exponentialRampToValueAtTime(514, now + 0.08);
      osc2.frequency.linearRampToValueAtTime(443, now + 0.42);

      // Rapid vibrato LFO for natural sheep bleat wobble (13.5 Hz)
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(13.5, now);
      lfoGain.gain.setValueAtTime(22, now); // vibrato depth
      lfo.connect(osc1.frequency);
      lfo.connect(osc2.frequency);
      lfo.start(now);
      lfo.stop(now + 0.45);

      // Volume envelope: soft attack, cheerful bleat, gentle decay
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.05);
      gain.gain.setValueAtTime(0.22, now + 0.28);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      // Connect audio chain
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.45);
      osc2.stop(now + 0.45);
    } catch {
      // ignore
    }
  }

  playWaterDrop() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, this.ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.12);
    } catch {
      // ignore
    }
  }

  toggleAmbientPasture(): boolean {
    try {
      this.initCtx();
      if (!this.ctx) return false;

      if (this.isAmbientPlaying) {
        if (this.rainGainNode) {
          this.rainGainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.8);
          setTimeout(() => {
            this.rainNoiseNode?.stop();
            this.rainNoiseNode?.disconnect();
            this.rainNoiseNode = null;
          }, 800);
        }
        if (this.rainTimer) {
          window.clearInterval(this.rainTimer);
          this.rainTimer = null;
        }
        this.isAmbientPlaying = false;
        return false;
      } else {
        // Continuous pink noise buffer for ambient rain
        const rainBuffer = this.createPinkNoiseBuffer(this.ctx, 5);
        this.rainNoiseNode = this.ctx.createBufferSource();
        this.rainNoiseNode.buffer = rainBuffer;
        this.rainNoiseNode.loop = true;

        // Lowpass filter for cozy rain atmosphere
        this.rainFilterNode = this.ctx.createBiquadFilter();
        this.rainFilterNode.type = 'lowpass';
        this.rainFilterNode.frequency.setValueAtTime(950, this.ctx.currentTime);

        // Gentle swell LFO
        const lfo = this.ctx.createOscillator();
        lfo.frequency.value = 0.12;
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 200;
        lfo.connect(lfoGain);
        lfoGain.connect(this.rainFilterNode.frequency);
        lfo.start();

        // Volume gain
        this.rainGainNode = this.ctx.createGain();
        this.rainGainNode.gain.setValueAtTime(0.001, this.ctx.currentTime);
        this.rainGainNode.gain.linearRampToValueAtTime(0.07, this.ctx.currentTime + 1.2);

        this.rainNoiseNode.connect(this.rainFilterNode);
        this.rainFilterNode.connect(this.rainGainNode);
        this.rainGainNode.connect(this.ctx.destination);

        this.rainNoiseNode.start();
        this.isAmbientPlaying = true;

        // Periodic subtle raindrop clicks
        this.rainTimer = window.setInterval(() => {
          if (Math.random() > 0.35) {
            this.triggerRaindrop();
          }
        }, 90);

        return true;
      }
    } catch {
      return false;
    }
  }

  getIsAmbientPlaying() {
    return this.isAmbientPlaying;
  }
}

export const sounds = new SoundEffects();
